function Ap(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Cl = { exports: {} }, es = {}, Tl = { exports: {} }, Ue = {};
var Wd;
function Pp() {
  if (Wd) return Ue;
  Wd = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.provider"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function j(T) {
    return T === null || typeof T != "object" ? null : (T = g && T[g] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var E = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, S = {};
  function N(T, w, ee) {
    this.props = T, this.context = w, this.refs = S, this.updater = ee || E;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(T, w) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, w, "setState");
  }, N.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function D() {
  }
  D.prototype = N.prototype;
  function A(T, w, ee) {
    this.props = T, this.context = w, this.refs = S, this.updater = ee || E;
  }
  var V = A.prototype = new D();
  V.constructor = A, b(V, N.prototype), V.isPureReactComponent = !0;
  var B = Array.isArray, z = Object.prototype.hasOwnProperty, Z = { current: null }, $ = { key: !0, ref: !0, __self: !0, __source: !0 };
  function P(T, w, ee) {
    var ve, _e = {}, H = null, ie = null;
    if (w != null) for (ve in w.ref !== void 0 && (ie = w.ref), w.key !== void 0 && (H = "" + w.key), w) z.call(w, ve) && !$.hasOwnProperty(ve) && (_e[ve] = w[ve]);
    var be = arguments.length - 2;
    if (be === 1) _e.children = ee;
    else if (1 < be) {
      for (var De = Array(be), ne = 0; ne < be; ne++) De[ne] = arguments[ne + 2];
      _e.children = De;
    }
    if (T && T.defaultProps) for (ve in be = T.defaultProps, be) _e[ve] === void 0 && (_e[ve] = be[ve]);
    return { $$typeof: r, type: T, key: H, ref: ie, props: _e, _owner: Z.current };
  }
  function K(T, w) {
    return { $$typeof: r, type: T.type, key: w, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function W(T) {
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
  function re(T, w, ee, ve, _e) {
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
    if (ie) return ie = T, _e = _e(ie), T = ve === "" ? "." + X(ie, 0) : ve, B(_e) ? (ee = "", T != null && (ee = T.replace(Te, "$&/") + "/"), re(_e, w, ee, "", function(ne) {
      return ne;
    })) : _e != null && (W(_e) && (_e = K(_e, ee + (!_e.key || ie && ie.key === _e.key ? "" : ("" + _e.key).replace(Te, "$&/") + "/") + T)), w.push(_e)), 1;
    if (ie = 0, ve = ve === "" ? "." : ve + ":", B(T)) for (var be = 0; be < T.length; be++) {
      H = T[be];
      var De = ve + X(H, be);
      ie += re(H, w, ee, De, _e);
    }
    else if (De = j(T), typeof De == "function") for (T = De.call(T), be = 0; !(H = T.next()).done; ) H = H.value, De = ve + X(H, be++), ie += re(H, w, ee, De, _e);
    else if (H === "object") throw w = String(T), Error("Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function U(T, w, ee) {
    if (T == null) return T;
    var ve = [], _e = 0;
    return re(T, ve, "", "", function(H) {
      return w.call(ee, H, _e++);
    }), ve;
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
  return Ue.Children = { map: U, forEach: function(T, w, ee) {
    U(T, function() {
      w.apply(this, arguments);
    }, ee);
  }, count: function(T) {
    var w = 0;
    return U(T, function() {
      w++;
    }), w;
  }, toArray: function(T) {
    return U(T, function(w) {
      return w;
    }) || [];
  }, only: function(T) {
    if (!W(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Ue.Component = N, Ue.Fragment = o, Ue.Profiler = c, Ue.PureComponent = A, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Ue.act = J, Ue.cloneElement = function(T, w, ee) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var ve = b({}, T.props), _e = T.key, H = T.ref, ie = T._owner;
    if (w != null) {
      if (w.ref !== void 0 && (H = w.ref, ie = Z.current), w.key !== void 0 && (_e = "" + w.key), T.type && T.type.defaultProps) var be = T.type.defaultProps;
      for (De in w) z.call(w, De) && !$.hasOwnProperty(De) && (ve[De] = w[De] === void 0 && be !== void 0 ? be[De] : w[De]);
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
    return T = { $$typeof: h, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: f, _context: T }, T.Consumer = T;
  }, Ue.createElement = P, Ue.createFactory = function(T) {
    var w = P.bind(null, T);
    return w.type = T, w;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Ue.isValidElement = W, Ue.lazy = function(T) {
    return { $$typeof: v, _payload: { _status: -1, _result: T }, _init: de };
  }, Ue.memo = function(T, w) {
    return { $$typeof: y, type: T, compare: w === void 0 ? null : w };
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
var Gd;
function mu() {
  return Gd || (Gd = 1, Tl.exports = Pp()), Tl.exports;
}
var Qd;
function Lp() {
  if (Qd) return es;
  Qd = 1;
  var r = mu(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function h(m, k, y) {
    var v, g = {}, j = null, E = null;
    y !== void 0 && (j = "" + y), k.key !== void 0 && (j = "" + k.key), k.ref !== void 0 && (E = k.ref);
    for (v in k) u.call(k, v) && !f.hasOwnProperty(v) && (g[v] = k[v]);
    if (m && m.defaultProps) for (v in k = m.defaultProps, k) g[v] === void 0 && (g[v] = k[v]);
    return { $$typeof: i, type: m, key: j, ref: E, props: g, _owner: c.current };
  }
  return es.Fragment = o, es.jsx = h, es.jsxs = h, es;
}
var Yd;
function Rp() {
  return Yd || (Yd = 1, Cl.exports = Lp()), Cl.exports;
}
var a = Rp(), _ = mu(), Ea = {}, Ml = { exports: {} }, Jt = {}, bl = { exports: {} }, _l = {};
var Jd;
function Op() {
  return Jd || (Jd = 1, (function(r) {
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
          var ve = 2 * (T + 1) - 1, _e = Q[ve], H = ve + 1, ie = Q[H];
          if (0 > c(_e, J)) H < w && 0 > c(ie, _e) ? (Q[T] = ie, Q[H] = J, T = H) : (Q[T] = _e, Q[ve] = J, T = ve);
          else if (H < w && 0 > c(ie, J)) Q[T] = ie, Q[H] = J, T = H;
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
      var h = Date, m = h.now();
      r.unstable_now = function() {
        return h.now() - m;
      };
    }
    var k = [], y = [], v = 1, g = null, j = 3, E = !1, b = !1, S = !1, N = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, A = typeof setImmediate < "u" ? setImmediate : null;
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
      if (S = !1, V(Q), !b) if (o(k) !== null) b = !0, de(z);
      else {
        var le = o(y);
        le !== null && ce(B, le.startTime - Q);
      }
    }
    function z(Q, le) {
      b = !1, S && (S = !1, D(P), P = -1), E = !0;
      var J = j;
      try {
        for (V(le), g = o(k); g !== null && (!(g.expirationTime > le) || Q && !me()); ) {
          var T = g.callback;
          if (typeof T == "function") {
            g.callback = null, j = g.priorityLevel;
            var w = T(g.expirationTime <= le);
            le = r.unstable_now(), typeof w == "function" ? g.callback = w : g === o(k) && u(k), V(le);
          } else u(k);
          g = o(k);
        }
        if (g !== null) var ee = !0;
        else {
          var ve = o(y);
          ve !== null && ce(B, ve.startTime - le), ee = !1;
        }
        return ee;
      } finally {
        g = null, j = J, E = !1;
      }
    }
    var Z = !1, $ = null, P = -1, K = 5, W = -1;
    function me() {
      return !(r.unstable_now() - W < K);
    }
    function Te() {
      if ($ !== null) {
        var Q = r.unstable_now();
        W = Q;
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
      b || E || (b = !0, de(z));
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
      return w = J + w, Q = { id: v++, callback: le, priorityLevel: Q, startTime: J, expirationTime: w, sortIndex: -1 }, J > T ? (Q.sortIndex = J, i(y, Q), o(k) === null && Q === o(y) && (S ? (D(P), P = -1) : S = !0, ce(B, J - T))) : (Q.sortIndex = w, i(k, Q), b || E || (b = !0, de(z))), Q;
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
  })(_l)), _l;
}
var Xd;
function $p() {
  return Xd || (Xd = 1, bl.exports = Op()), bl.exports;
}
var Zd;
function Ip() {
  if (Zd) return Jt;
  Zd = 1;
  var r = mu(), i = $p();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), c = {};
  function f(e, t) {
    h(e, t), h(e + "Capture", t);
  }
  function h(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function j(e) {
    return k.call(g, e) ? !0 : k.call(v, e) ? !1 : y.test(e) ? g[e] = !0 : (v[e] = !0, !1);
  }
  function E(e, t, n, s) {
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
    if (t === null || typeof t > "u" || E(e, t, n, s)) return !0;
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
  function S(e, t, n, s, l, d, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = d, this.removeEmptyString = p;
  }
  var N = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    N[e] = new S(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    N[t] = new S(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    N[e] = new S(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    N[e] = new S(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    N[e] = new S(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    N[e] = new S(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    N[e] = new S(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    N[e] = new S(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    N[e] = new S(e, 5, !1, e.toLowerCase(), null, !1, !1);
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
    N[t] = new S(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, A);
    N[t] = new S(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, A);
    N[t] = new S(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    N[e] = new S(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), N.xlinkHref = new S("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    N[e] = new S(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function V(e, t, n, s) {
    var l = N.hasOwnProperty(t) ? N[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, s) && (n = null), s || l === null ? j(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, s = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var B = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, z = /* @__PURE__ */ Symbol.for("react.element"), Z = /* @__PURE__ */ Symbol.for("react.portal"), $ = /* @__PURE__ */ Symbol.for("react.fragment"), P = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), W = /* @__PURE__ */ Symbol.for("react.provider"), me = /* @__PURE__ */ Symbol.for("react.context"), Te = /* @__PURE__ */ Symbol.for("react.forward_ref"), X = /* @__PURE__ */ Symbol.for("react.suspense"), re = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), de = /* @__PURE__ */ Symbol.for("react.lazy"), ce = /* @__PURE__ */ Symbol.for("react.offscreen"), Q = Symbol.iterator;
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
`), p = l.length - 1, x = d.length - 1; 1 <= p && 0 <= x && l[p] !== d[x]; ) x--;
        for (; 1 <= p && 0 <= x; p--, x--) if (l[p] !== d[x]) {
          if (p !== 1 || x !== 1)
            do
              if (p--, x--, 0 > x || l[p] !== d[x]) {
                var C = `
` + l[p].replace(" at new ", " at ");
                return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
              }
            while (1 <= p && 0 <= x);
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
      case W:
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
    t = t.checked, t != null && V(e, "checked", t, !1);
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
  function Ge(e, t, n, s) {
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
  function Mn(e) {
    if (e = Dr(e)) {
      if (typeof Tn != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Ds(t), Tn(e.stateNode, e.type, t));
    }
  }
  function mi(e) {
    nn ? Bt ? Bt.push(e) : Bt = [e] : nn = e;
  }
  function kr() {
    if (nn) {
      var e = nn, t = Bt;
      if (Bt = nn = null, Mn(e), t) for (e = 0; e < t.length; e++) Mn(t[e]);
    }
  }
  function ms(e, t) {
    return e(t);
  }
  function yr() {
  }
  var pi = !1;
  function Oi(e, t, n) {
    if (pi) return e(t, n);
    pi = !0;
    try {
      return ms(e, t, n);
    } finally {
      pi = !1, (nn !== null || Bt !== null) && (yr(), kr());
    }
  }
  function vi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Ds(n);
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
  function lt(e, t, n, s, l, d, p, x, C) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var kt = !1, Ut = null, fn = !1, zn = null, gr = { onError: function(e) {
    kt = !0, Ut = e;
  } };
  function xr(e, t, n, s, l, d, p, x, C) {
    kt = !1, Ut = null, lt.apply(gr, arguments);
  }
  function ps(e, t, n, s, l, d, p, x, C) {
    if (xr.apply(this, arguments), kt) {
      if (kt) {
        var F = Ut;
        kt = !1, Ut = null;
      } else throw Error(o(198));
      fn || (fn = !0, zn = F);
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
  function $i(e) {
    if (bn(e) !== e) throw Error(o(188));
  }
  function vs(e) {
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
          if (d === n) return $i(l), e;
          if (d === s) return $i(l), t;
          d = d.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) n = l, s = d;
      else {
        for (var p = !1, x = l.child; x; ) {
          if (x === n) {
            p = !0, n = l, s = d;
            break;
          }
          if (x === s) {
            p = !0, s = l, n = d;
            break;
          }
          x = x.sibling;
        }
        if (!p) {
          for (x = d.child; x; ) {
            if (x === n) {
              p = !0, n = d, s = l;
              break;
            }
            if (x === s) {
              p = !0, s = d, n = l;
              break;
            }
            x = x.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (n.alternate !== s) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function ks(e) {
    return e = vs(e), e !== null ? ys(e) : null;
  }
  function ys(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ys(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var At = i.unstable_scheduleCallback, gs = i.unstable_cancelCallback, xs = i.unstable_shouldYield, Ha = i.unstable_requestPaint, ft = i.unstable_now, Kn = i.unstable_getCurrentPriorityLevel, xn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, ke = i.unstable_NormalPriority, Xe = i.unstable_LowPriority, xt = i.unstable_IdlePriority, nt = null, Nt = null;
  function hn(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
      Nt.onCommitFiberRoot(nt, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var jt = Math.clz32 ? Math.clz32 : Yh, Gh = Math.log, Qh = Math.LN2;
  function Yh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Gh(e) / Qh | 0) | 0;
  }
  var js = 64, ws = 4194304;
  function jr(e) {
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
      var x = p & ~l;
      x !== 0 ? s = jr(x) : (d &= p, d !== 0 && (s = jr(d)));
    } else p = n & ~l, p !== 0 ? s = jr(p) : d !== 0 && (s = jr(d));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, d = t & -t, l >= d || l === 16 && (d & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) n = 31 - jt(t), l = 1 << n, s |= e[n], t &= ~l;
    return s;
  }
  function Jh(e, t) {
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
  function Xh(e, t) {
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, d = e.pendingLanes; 0 < d; ) {
      var p = 31 - jt(d), x = 1 << p, C = l[p];
      C === -1 ? ((x & n) === 0 || (x & s) !== 0) && (l[p] = Jh(x, t)) : C <= t && (e.expiredLanes |= x), d &= ~x;
    }
  }
  function Wa(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Su() {
    var e = js;
    return js <<= 1, (js & 4194240) === 0 && (js = 64), e;
  }
  function Ga(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function wr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - jt(t), e[t] = n;
  }
  function Zh(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - jt(n), d = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, n &= ~d;
    }
  }
  function Qa(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var s = 31 - jt(n), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), n &= ~l;
    }
  }
  var et = 0;
  function Eu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Nu, Ya, Cu, Tu, Mu, Ja = !1, Es = [], Un = null, Hn = null, Wn = null, Sr = /* @__PURE__ */ new Map(), Er = /* @__PURE__ */ new Map(), Gn = [], qh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function bu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Un = null;
        break;
      case "dragenter":
      case "dragleave":
        Hn = null;
        break;
      case "mouseover":
      case "mouseout":
        Wn = null;
        break;
      case "pointerover":
      case "pointerout":
        Sr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Er.delete(t.pointerId);
    }
  }
  function Nr(e, t, n, s, l, d) {
    return e === null || e.nativeEvent !== d ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: d, targetContainers: [l] }, t !== null && (t = Dr(t), t !== null && Ya(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function em(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return Un = Nr(Un, e, t, n, s, l), !0;
      case "dragenter":
        return Hn = Nr(Hn, e, t, n, s, l), !0;
      case "mouseover":
        return Wn = Nr(Wn, e, t, n, s, l), !0;
      case "pointerover":
        var d = l.pointerId;
        return Sr.set(d, Nr(Sr.get(d) || null, e, t, n, s, l)), !0;
      case "gotpointercapture":
        return d = l.pointerId, Er.set(d, Nr(Er.get(d) || null, e, t, n, s, l)), !0;
    }
    return !1;
  }
  function _u(e) {
    var t = ki(e.target);
    if (t !== null) {
      var n = bn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Vn(n), t !== null) {
            e.blockedOn = t, Mu(e.priority, function() {
              Cu(n);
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
      var n = Za(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        vt = s, n.target.dispatchEvent(s), vt = null;
      } else return t = Dr(n), t !== null && Ya(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Au(e, t, n) {
    Ns(e) && n.delete(t);
  }
  function tm() {
    Ja = !1, Un !== null && Ns(Un) && (Un = null), Hn !== null && Ns(Hn) && (Hn = null), Wn !== null && Ns(Wn) && (Wn = null), Sr.forEach(Au), Er.forEach(Au);
  }
  function Cr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ja || (Ja = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, tm)));
  }
  function Tr(e) {
    function t(l) {
      return Cr(l, e);
    }
    if (0 < Es.length) {
      Cr(Es[0], e);
      for (var n = 1; n < Es.length; n++) {
        var s = Es[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Un !== null && Cr(Un, e), Hn !== null && Cr(Hn, e), Wn !== null && Cr(Wn, e), Sr.forEach(t), Er.forEach(t), n = 0; n < Gn.length; n++) s = Gn[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < Gn.length && (n = Gn[0], n.blockedOn === null); ) _u(n), n.blockedOn === null && Gn.shift();
  }
  var Ii = B.ReactCurrentBatchConfig, Cs = !0;
  function nm(e, t, n, s) {
    var l = et, d = Ii.transition;
    Ii.transition = null;
    try {
      et = 1, Xa(e, t, n, s);
    } finally {
      et = l, Ii.transition = d;
    }
  }
  function im(e, t, n, s) {
    var l = et, d = Ii.transition;
    Ii.transition = null;
    try {
      et = 4, Xa(e, t, n, s);
    } finally {
      et = l, Ii.transition = d;
    }
  }
  function Xa(e, t, n, s) {
    if (Cs) {
      var l = Za(e, t, n, s);
      if (l === null) vo(e, t, s, Ts, n), bu(e, s);
      else if (em(l, e, t, n, s)) s.stopPropagation();
      else if (bu(e, s), t & 4 && -1 < qh.indexOf(e)) {
        for (; l !== null; ) {
          var d = Dr(l);
          if (d !== null && Nu(d), d = Za(e, t, n, s), d === null && vo(e, t, s, Ts, n), d === l) break;
          l = d;
        }
        l !== null && s.stopPropagation();
      } else vo(e, t, s, null, n);
    }
  }
  var Ts = null;
  function Za(e, t, n, s) {
    if (Ts = null, e = Et(s), e = ki(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Vn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ts = e, null;
  }
  function Pu(e) {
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
  var Qn = null, qa = null, Ms = null;
  function Lu() {
    if (Ms) return Ms;
    var e, t = qa, n = t.length, s, l = "value" in Qn ? Qn.value : Qn.textContent, d = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var p = n - e;
    for (s = 1; s <= p && t[n - s] === l[d - s]; s++) ;
    return Ms = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function bs(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function _s() {
    return !0;
  }
  function Ru() {
    return !1;
  }
  function Xt(e) {
    function t(n, s, l, d, p) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = d, this.target = p, this.currentTarget = null;
      for (var x in e) e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(d) : d[x]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? _s : Ru, this.isPropagationStopped = Ru, this;
    }
    return J(t.prototype, { preventDefault: function() {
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
  }, defaultPrevented: 0, isTrusted: 0 }, eo = Xt(Fi), Mr = J({}, Fi, { view: 0, detail: 0 }), rm = Xt(Mr), to, no, br, As = J({}, Mr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ro, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== br && (br && e.type === "mousemove" ? (to = e.screenX - br.screenX, no = e.screenY - br.screenY) : no = to = 0, br = e), to);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : no;
  } }), Ou = Xt(As), sm = J({}, As, { dataTransfer: 0 }), am = Xt(sm), om = J({}, Mr, { relatedTarget: 0 }), io = Xt(om), lm = J({}, Fi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), um = Xt(lm), cm = J({}, Fi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), dm = Xt(cm), fm = J({}, Fi, { data: 0 }), $u = Xt(fm), hm = {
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
  }, mm = {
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
  }, pm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function vm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = pm[e]) ? !!t[e] : !1;
  }
  function ro() {
    return vm;
  }
  var km = J({}, Mr, { key: function(e) {
    if (e.key) {
      var t = hm[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = bs(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? mm[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ro, charCode: function(e) {
    return e.type === "keypress" ? bs(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? bs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), ym = Xt(km), gm = J({}, As, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Iu = Xt(gm), xm = J({}, Mr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ro }), jm = Xt(xm), wm = J({}, Fi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Sm = Xt(wm), Em = J({}, As, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Nm = Xt(Em), Cm = [9, 13, 27, 32], so = m && "CompositionEvent" in window, _r = null;
  m && "documentMode" in document && (_r = document.documentMode);
  var Tm = m && "TextEvent" in window && !_r, Fu = m && (!so || _r && 8 < _r && 11 >= _r), Du = " ", Bu = !1;
  function zu(e, t) {
    switch (e) {
      case "keyup":
        return Cm.indexOf(t.keyCode) !== -1;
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
  function Vu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Di = !1;
  function Mm(e, t) {
    switch (e) {
      case "compositionend":
        return Vu(t);
      case "keypress":
        return t.which !== 32 ? null : (Bu = !0, Du);
      case "textInput":
        return e = t.data, e === Du && Bu ? null : e;
      default:
        return null;
    }
  }
  function bm(e, t) {
    if (Di) return e === "compositionend" || !so && zu(e, t) ? (e = Lu(), Ms = qa = Qn = null, Di = !1, e) : null;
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
        return Fu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var _m = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Ku(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!_m[e.type] : t === "textarea";
  }
  function Uu(e, t, n, s) {
    mi(s), t = $s(t, "onChange"), 0 < t.length && (n = new eo("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
  }
  var Ar = null, Pr = null;
  function Am(e) {
    lc(e, 0);
  }
  function Ps(e) {
    var t = Ui(e);
    if (oe(t)) return e;
  }
  function Pm(e, t) {
    if (e === "change") return t;
  }
  var Hu = !1;
  if (m) {
    var ao;
    if (m) {
      var oo = "oninput" in document;
      if (!oo) {
        var Wu = document.createElement("div");
        Wu.setAttribute("oninput", "return;"), oo = typeof Wu.oninput == "function";
      }
      ao = oo;
    } else ao = !1;
    Hu = ao && (!document.documentMode || 9 < document.documentMode);
  }
  function Gu() {
    Ar && (Ar.detachEvent("onpropertychange", Qu), Pr = Ar = null);
  }
  function Qu(e) {
    if (e.propertyName === "value" && Ps(Pr)) {
      var t = [];
      Uu(t, Pr, e, Et(e)), Oi(Am, t);
    }
  }
  function Lm(e, t, n) {
    e === "focusin" ? (Gu(), Ar = t, Pr = n, Ar.attachEvent("onpropertychange", Qu)) : e === "focusout" && Gu();
  }
  function Rm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ps(Pr);
  }
  function Om(e, t) {
    if (e === "click") return Ps(t);
  }
  function $m(e, t) {
    if (e === "input" || e === "change") return Ps(t);
  }
  function Im(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mn = typeof Object.is == "function" ? Object.is : Im;
  function Lr(e, t) {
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
  function Yu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ju(e, t) {
    var n = Yu(e);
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
      n = Yu(n);
    }
  }
  function Xu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Xu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Zu() {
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
  function lo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Fm(e) {
    var t = Zu(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Xu(n.ownerDocument.documentElement, n)) {
      if (s !== null && lo(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, d = Math.min(s.start, l);
          s = s.end === void 0 ? d : Math.min(s.end, l), !e.extend && d > s && (l = s, s = d, d = l), l = Ju(n, d);
          var p = Ju(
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
  var Dm = m && "documentMode" in document && 11 >= document.documentMode, Bi = null, uo = null, Rr = null, co = !1;
  function qu(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    co || Bi == null || Bi !== we(s) || (s = Bi, "selectionStart" in s && lo(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Rr && Lr(Rr, s) || (Rr = s, s = $s(uo, "onSelect"), 0 < s.length && (t = new eo("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Bi)));
  }
  function Ls(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var zi = { animationend: Ls("Animation", "AnimationEnd"), animationiteration: Ls("Animation", "AnimationIteration"), animationstart: Ls("Animation", "AnimationStart"), transitionend: Ls("Transition", "TransitionEnd") }, fo = {}, ec = {};
  m && (ec = document.createElement("div").style, "AnimationEvent" in window || (delete zi.animationend.animation, delete zi.animationiteration.animation, delete zi.animationstart.animation), "TransitionEvent" in window || delete zi.transitionend.transition);
  function Rs(e) {
    if (fo[e]) return fo[e];
    if (!zi[e]) return e;
    var t = zi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ec) return fo[e] = t[n];
    return e;
  }
  var tc = Rs("animationend"), nc = Rs("animationiteration"), ic = Rs("animationstart"), rc = Rs("transitionend"), sc = /* @__PURE__ */ new Map(), ac = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Yn(e, t) {
    sc.set(e, t), f(t, [e]);
  }
  for (var ho = 0; ho < ac.length; ho++) {
    var mo = ac[ho], Bm = mo.toLowerCase(), zm = mo[0].toUpperCase() + mo.slice(1);
    Yn(Bm, "on" + zm);
  }
  Yn(tc, "onAnimationEnd"), Yn(nc, "onAnimationIteration"), Yn(ic, "onAnimationStart"), Yn("dblclick", "onDoubleClick"), Yn("focusin", "onFocus"), Yn("focusout", "onBlur"), Yn(rc, "onTransitionEnd"), h("onMouseEnter", ["mouseout", "mouseover"]), h("onMouseLeave", ["mouseout", "mouseover"]), h("onPointerEnter", ["pointerout", "pointerover"]), h("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Or = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Vm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Or));
  function oc(e, t, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, ps(s, t, void 0, e), e.currentTarget = null;
  }
  function lc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], l = s.event;
      s = s.listeners;
      e: {
        var d = void 0;
        if (t) for (var p = s.length - 1; 0 <= p; p--) {
          var x = s[p], C = x.instance, F = x.currentTarget;
          if (x = x.listener, C !== d && l.isPropagationStopped()) break e;
          oc(l, x, F), d = C;
        }
        else for (p = 0; p < s.length; p++) {
          if (x = s[p], C = x.instance, F = x.currentTarget, x = x.listener, C !== d && l.isPropagationStopped()) break e;
          oc(l, x, F), d = C;
        }
      }
    }
    if (fn) throw e = zn, fn = !1, zn = null, e;
  }
  function ut(e, t) {
    var n = t[wo];
    n === void 0 && (n = t[wo] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (uc(t, e, 2, !1), n.add(s));
  }
  function po(e, t, n) {
    var s = 0;
    t && (s |= 4), uc(n, e, s, t);
  }
  var Os = "_reactListening" + Math.random().toString(36).slice(2);
  function $r(e) {
    if (!e[Os]) {
      e[Os] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Vm.has(n) || po(n, !1, e), po(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Os] || (t[Os] = !0, po("selectionchange", !1, t));
    }
  }
  function uc(e, t, n, s) {
    switch (Pu(t)) {
      case 1:
        var l = nm;
        break;
      case 4:
        l = im;
        break;
      default:
        l = Xa;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function vo(e, t, n, s, l) {
    var d = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var p = s.tag;
      if (p === 3 || p === 4) {
        var x = s.stateNode.containerInfo;
        if (x === l || x.nodeType === 8 && x.parentNode === l) break;
        if (p === 4) for (p = s.return; p !== null; ) {
          var C = p.tag;
          if ((C === 3 || C === 4) && (C = p.stateNode.containerInfo, C === l || C.nodeType === 8 && C.parentNode === l)) return;
          p = p.return;
        }
        for (; x !== null; ) {
          if (p = ki(x), p === null) return;
          if (C = p.tag, C === 5 || C === 6) {
            s = d = p;
            continue e;
          }
          x = x.parentNode;
        }
      }
      s = s.return;
    }
    Oi(function() {
      var F = d, Y = Et(n), q = [];
      e: {
        var G = sc.get(e);
        if (G !== void 0) {
          var pe = eo, Ee = e;
          switch (e) {
            case "keypress":
              if (bs(n) === 0) break e;
            case "keydown":
            case "keyup":
              pe = ym;
              break;
            case "focusin":
              Ee = "focus", pe = io;
              break;
            case "focusout":
              Ee = "blur", pe = io;
              break;
            case "beforeblur":
            case "afterblur":
              pe = io;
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
              pe = Ou;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              pe = am;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              pe = jm;
              break;
            case tc:
            case nc:
            case ic:
              pe = um;
              break;
            case rc:
              pe = Sm;
              break;
            case "scroll":
              pe = rm;
              break;
            case "wheel":
              pe = Nm;
              break;
            case "copy":
            case "cut":
            case "paste":
              pe = dm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              pe = Iu;
          }
          var Ce = (t & 4) !== 0, yt = !Ce && e === "scroll", L = Ce ? G !== null ? G + "Capture" : null : G;
          Ce = [];
          for (var M = F, O; M !== null; ) {
            O = M;
            var te = O.stateNode;
            if (O.tag === 5 && te !== null && (O = te, L !== null && (te = vi(M, L), te != null && Ce.push(Ir(M, te, O)))), yt) break;
            M = M.return;
          }
          0 < Ce.length && (G = new pe(G, Ee, null, n, Y), q.push({ event: G, listeners: Ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (G = e === "mouseover" || e === "pointerover", pe = e === "mouseout" || e === "pointerout", G && n !== vt && (Ee = n.relatedTarget || n.fromElement) && (ki(Ee) || Ee[_n])) break e;
          if ((pe || G) && (G = Y.window === Y ? Y : (G = Y.ownerDocument) ? G.defaultView || G.parentWindow : window, pe ? (Ee = n.relatedTarget || n.toElement, pe = F, Ee = Ee ? ki(Ee) : null, Ee !== null && (yt = bn(Ee), Ee !== yt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (pe = null, Ee = F), pe !== Ee)) {
            if (Ce = Ou, te = "onMouseLeave", L = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = Iu, te = "onPointerLeave", L = "onPointerEnter", M = "pointer"), yt = pe == null ? G : Ui(pe), O = Ee == null ? G : Ui(Ee), G = new Ce(te, M + "leave", pe, n, Y), G.target = yt, G.relatedTarget = O, te = null, ki(Y) === F && (Ce = new Ce(L, M + "enter", Ee, n, Y), Ce.target = O, Ce.relatedTarget = yt, te = Ce), yt = te, pe && Ee) t: {
              for (Ce = pe, L = Ee, M = 0, O = Ce; O; O = Vi(O)) M++;
              for (O = 0, te = L; te; te = Vi(te)) O++;
              for (; 0 < M - O; ) Ce = Vi(Ce), M--;
              for (; 0 < O - M; ) L = Vi(L), O--;
              for (; M--; ) {
                if (Ce === L || L !== null && Ce === L.alternate) break t;
                Ce = Vi(Ce), L = Vi(L);
              }
              Ce = null;
            }
            else Ce = null;
            pe !== null && cc(q, G, pe, Ce, !1), Ee !== null && yt !== null && cc(q, yt, Ee, Ce, !0);
          }
        }
        e: {
          if (G = F ? Ui(F) : window, pe = G.nodeName && G.nodeName.toLowerCase(), pe === "select" || pe === "input" && G.type === "file") var Me = Pm;
          else if (Ku(G)) if (Hu) Me = $m;
          else {
            Me = Rm;
            var Le = Lm;
          }
          else (pe = G.nodeName) && pe.toLowerCase() === "input" && (G.type === "checkbox" || G.type === "radio") && (Me = Om);
          if (Me && (Me = Me(e, F))) {
            Uu(q, Me, n, Y);
            break e;
          }
          Le && Le(e, G, F), e === "focusout" && (Le = G._wrapperState) && Le.controlled && G.type === "number" && Pe(G, "number", G.value);
        }
        switch (Le = F ? Ui(F) : window, e) {
          case "focusin":
            (Ku(Le) || Le.contentEditable === "true") && (Bi = Le, uo = F, Rr = null);
            break;
          case "focusout":
            Rr = uo = Bi = null;
            break;
          case "mousedown":
            co = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            co = !1, qu(q, n, Y);
            break;
          case "selectionchange":
            if (Dm) break;
          case "keydown":
          case "keyup":
            qu(q, n, Y);
        }
        var Re;
        if (so) e: {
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
        else Di ? zu(e, n) && (Ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ie = "onCompositionStart");
        Ie && (Fu && n.locale !== "ko" && (Di || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && Di && (Re = Lu()) : (Qn = Y, qa = "value" in Qn ? Qn.value : Qn.textContent, Di = !0)), Le = $s(F, Ie), 0 < Le.length && (Ie = new $u(Ie, e, null, n, Y), q.push({ event: Ie, listeners: Le }), Re ? Ie.data = Re : (Re = Vu(n), Re !== null && (Ie.data = Re)))), (Re = Tm ? Mm(e, n) : bm(e, n)) && (F = $s(F, "onBeforeInput"), 0 < F.length && (Y = new $u("onBeforeInput", "beforeinput", null, n, Y), q.push({ event: Y, listeners: F }), Y.data = Re));
      }
      lc(q, t);
    });
  }
  function Ir(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function $s(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e, d = l.stateNode;
      l.tag === 5 && d !== null && (l = d, d = vi(e, n), d != null && s.unshift(Ir(e, d, l)), d = vi(e, t), d != null && s.push(Ir(e, d, l))), e = e.return;
    }
    return s;
  }
  function Vi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function cc(e, t, n, s, l) {
    for (var d = t._reactName, p = []; n !== null && n !== s; ) {
      var x = n, C = x.alternate, F = x.stateNode;
      if (C !== null && C === s) break;
      x.tag === 5 && F !== null && (x = F, l ? (C = vi(n, d), C != null && p.unshift(Ir(n, C, x))) : l || (C = vi(n, d), C != null && p.push(Ir(n, C, x)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Km = /\r\n?/g, Um = /\u0000|\uFFFD/g;
  function dc(e) {
    return (typeof e == "string" ? e : "" + e).replace(Km, `
`).replace(Um, "");
  }
  function Is(e, t, n) {
    if (t = dc(t), dc(e) !== t && n) throw Error(o(425));
  }
  function Fs() {
  }
  var ko = null, yo = null;
  function go(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var xo = typeof setTimeout == "function" ? setTimeout : void 0, Hm = typeof clearTimeout == "function" ? clearTimeout : void 0, fc = typeof Promise == "function" ? Promise : void 0, Wm = typeof queueMicrotask == "function" ? queueMicrotask : typeof fc < "u" ? function(e) {
    return fc.resolve(null).then(e).catch(Gm);
  } : xo;
  function Gm(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function jo(e, t) {
    var n = t, s = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (s === 0) {
          e.removeChild(l), Tr(t);
          return;
        }
        s--;
      } else n !== "$" && n !== "$?" && n !== "$!" || s++;
      n = l;
    } while (n);
    Tr(t);
  }
  function Jn(e) {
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
  function hc(e) {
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
  var Ki = Math.random().toString(36).slice(2), jn = "__reactFiber$" + Ki, Fr = "__reactProps$" + Ki, _n = "__reactContainer$" + Ki, wo = "__reactEvents$" + Ki, Qm = "__reactListeners$" + Ki, Ym = "__reactHandles$" + Ki;
  function ki(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = hc(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = hc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Dr(e) {
    return e = e[jn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ui(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ds(e) {
    return e[Fr] || null;
  }
  var So = [], Hi = -1;
  function Xn(e) {
    return { current: e };
  }
  function ct(e) {
    0 > Hi || (e.current = So[Hi], So[Hi] = null, Hi--);
  }
  function ot(e, t) {
    Hi++, So[Hi] = e.current, e.current = t;
  }
  var Zn = {}, $t = Xn(Zn), Ht = Xn(!1), yi = Zn;
  function Wi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Zn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, d;
    for (d in n) l[d] = t[d];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Wt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Bs() {
    ct(Ht), ct($t);
  }
  function mc(e, t, n) {
    if ($t.current !== Zn) throw Error(o(168));
    ot($t, t), ot(Ht, n);
  }
  function pc(e, t, n) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, ie(e) || "Unknown", l));
    return J({}, n, s);
  }
  function zs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Zn, yi = $t.current, ot($t, e), ot(Ht, Ht.current), !0;
  }
  function vc(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = pc(e, t, yi), s.__reactInternalMemoizedMergedChildContext = e, ct(Ht), ct($t), ot($t, e)) : ct(Ht), ot(Ht, n);
  }
  var An = null, Vs = !1, Eo = !1;
  function kc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function Jm(e) {
    Vs = !0, kc(e);
  }
  function qn() {
    if (!Eo && An !== null) {
      Eo = !0;
      var e = 0, t = et;
      try {
        var n = An;
        for (et = 1; e < n.length; e++) {
          var s = n[e];
          do
            s = s(!0);
          while (s !== null);
        }
        An = null, Vs = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), At(xn, qn), l;
      } finally {
        et = t, Eo = !1;
      }
    }
    return null;
  }
  var Gi = [], Qi = 0, Ks = null, Us = 0, rn = [], sn = 0, gi = null, Pn = 1, Ln = "";
  function xi(e, t) {
    Gi[Qi++] = Us, Gi[Qi++] = Ks, Ks = e, Us = t;
  }
  function yc(e, t, n) {
    rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = gi, gi = e;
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
  function No(e) {
    e.return !== null && (xi(e, 1), yc(e, 1, 0));
  }
  function Co(e) {
    for (; e === Ks; ) Ks = Gi[--Qi], Gi[Qi] = null, Us = Gi[--Qi], Gi[Qi] = null;
    for (; e === gi; ) gi = rn[--sn], rn[sn] = null, Ln = rn[--sn], rn[sn] = null, Pn = rn[--sn], rn[sn] = null;
  }
  var Zt = null, qt = null, dt = !1, pn = null;
  function gc(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function xc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = Jn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = gi !== null ? { id: Pn, overflow: Ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = un(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Zt = e, qt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function To(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Mo(e) {
    if (dt) {
      var t = qt;
      if (t) {
        var n = t;
        if (!xc(e, t)) {
          if (To(e)) throw Error(o(418));
          t = Jn(n.nextSibling);
          var s = Zt;
          t && xc(e, t) ? gc(s, n) : (e.flags = e.flags & -4097 | 2, dt = !1, Zt = e);
        }
      } else {
        if (To(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, dt = !1, Zt = e;
      }
    }
  }
  function jc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Zt = e;
  }
  function Hs(e) {
    if (e !== Zt) return !1;
    if (!dt) return jc(e), dt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !go(e.type, e.memoizedProps)), t && (t = qt)) {
      if (To(e)) throw wc(), Error(o(418));
      for (; t; ) gc(e, t), t = Jn(t.nextSibling);
    }
    if (jc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                qt = Jn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        qt = null;
      }
    } else qt = Zt ? Jn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function wc() {
    for (var e = qt; e; ) e = Jn(e.nextSibling);
  }
  function Yi() {
    qt = Zt = null, dt = !1;
  }
  function bo(e) {
    pn === null ? pn = [e] : pn.push(e);
  }
  var Xm = B.ReactCurrentBatchConfig;
  function Br(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, d = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === d ? t.ref : (t = function(p) {
          var x = l.refs;
          p === null ? delete x[d] : x[d] = p;
        }, t._stringRef = d, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Ws(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Sc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ec(e) {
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
      return L = oi(L, M), L.index = 0, L.sibling = null, L;
    }
    function d(L, M, O) {
      return L.index = O, e ? (O = L.alternate, O !== null ? (O = O.index, O < M ? (L.flags |= 2, M) : O) : (L.flags |= 2, M)) : (L.flags |= 1048576, M);
    }
    function p(L) {
      return e && L.alternate === null && (L.flags |= 2), L;
    }
    function x(L, M, O, te) {
      return M === null || M.tag !== 6 ? (M = xl(O, L.mode, te), M.return = L, M) : (M = l(M, O), M.return = L, M);
    }
    function C(L, M, O, te) {
      var Me = O.type;
      return Me === $ ? Y(L, M, O.props.children, te, O.key) : M !== null && (M.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && Sc(Me) === M.type) ? (te = l(M, O.props), te.ref = Br(L, M, O), te.return = L, te) : (te = va(O.type, O.key, O.props, null, L.mode, te), te.ref = Br(L, M, O), te.return = L, te);
    }
    function F(L, M, O, te) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== O.containerInfo || M.stateNode.implementation !== O.implementation ? (M = jl(O, L.mode, te), M.return = L, M) : (M = l(M, O.children || []), M.return = L, M);
    }
    function Y(L, M, O, te, Me) {
      return M === null || M.tag !== 7 ? (M = Mi(O, L.mode, te, Me), M.return = L, M) : (M = l(M, O), M.return = L, M);
    }
    function q(L, M, O) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = xl("" + M, L.mode, O), M.return = L, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case z:
            return O = va(M.type, M.key, M.props, null, L.mode, O), O.ref = Br(L, null, M), O.return = L, O;
          case Z:
            return M = jl(M, L.mode, O), M.return = L, M;
          case de:
            var te = M._init;
            return q(L, te(M._payload), O);
        }
        if (Be(M) || le(M)) return M = Mi(M, L.mode, O, null), M.return = L, M;
        Ws(L, M);
      }
      return null;
    }
    function G(L, M, O, te) {
      var Me = M !== null ? M.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number") return Me !== null ? null : x(L, M, "" + O, te);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            return O.key === Me ? C(L, M, O, te) : null;
          case Z:
            return O.key === Me ? F(L, M, O, te) : null;
          case de:
            return Me = O._init, G(
              L,
              M,
              Me(O._payload),
              te
            );
        }
        if (Be(O) || le(O)) return Me !== null ? null : Y(L, M, O, te, null);
        Ws(L, O);
      }
      return null;
    }
    function pe(L, M, O, te, Me) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return L = L.get(O) || null, x(M, L, "" + te, Me);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case z:
            return L = L.get(te.key === null ? O : te.key) || null, C(M, L, te, Me);
          case Z:
            return L = L.get(te.key === null ? O : te.key) || null, F(M, L, te, Me);
          case de:
            var Le = te._init;
            return pe(L, M, O, Le(te._payload), Me);
        }
        if (Be(te) || le(te)) return L = L.get(O) || null, Y(M, L, te, Me, null);
        Ws(M, te);
      }
      return null;
    }
    function Ee(L, M, O, te) {
      for (var Me = null, Le = null, Re = M, Ie = M = 0, Mt = null; Re !== null && Ie < O.length; Ie++) {
        Re.index > Ie ? (Mt = Re, Re = null) : Mt = Re.sibling;
        var Ze = G(L, Re, O[Ie], te);
        if (Ze === null) {
          Re === null && (Re = Mt);
          break;
        }
        e && Re && Ze.alternate === null && t(L, Re), M = d(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze, Re = Mt;
      }
      if (Ie === O.length) return n(L, Re), dt && xi(L, Ie), Me;
      if (Re === null) {
        for (; Ie < O.length; Ie++) Re = q(L, O[Ie], te), Re !== null && (M = d(Re, M, Ie), Le === null ? Me = Re : Le.sibling = Re, Le = Re);
        return dt && xi(L, Ie), Me;
      }
      for (Re = s(L, Re); Ie < O.length; Ie++) Mt = pe(Re, L, Ie, O[Ie], te), Mt !== null && (e && Mt.alternate !== null && Re.delete(Mt.key === null ? Ie : Mt.key), M = d(Mt, M, Ie), Le === null ? Me = Mt : Le.sibling = Mt, Le = Mt);
      return e && Re.forEach(function(li) {
        return t(L, li);
      }), dt && xi(L, Ie), Me;
    }
    function Ce(L, M, O, te) {
      var Me = le(O);
      if (typeof Me != "function") throw Error(o(150));
      if (O = Me.call(O), O == null) throw Error(o(151));
      for (var Le = Me = null, Re = M, Ie = M = 0, Mt = null, Ze = O.next(); Re !== null && !Ze.done; Ie++, Ze = O.next()) {
        Re.index > Ie ? (Mt = Re, Re = null) : Mt = Re.sibling;
        var li = G(L, Re, Ze.value, te);
        if (li === null) {
          Re === null && (Re = Mt);
          break;
        }
        e && Re && li.alternate === null && t(L, Re), M = d(li, M, Ie), Le === null ? Me = li : Le.sibling = li, Le = li, Re = Mt;
      }
      if (Ze.done) return n(
        L,
        Re
      ), dt && xi(L, Ie), Me;
      if (Re === null) {
        for (; !Ze.done; Ie++, Ze = O.next()) Ze = q(L, Ze.value, te), Ze !== null && (M = d(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze);
        return dt && xi(L, Ie), Me;
      }
      for (Re = s(L, Re); !Ze.done; Ie++, Ze = O.next()) Ze = pe(Re, L, Ie, Ze.value, te), Ze !== null && (e && Ze.alternate !== null && Re.delete(Ze.key === null ? Ie : Ze.key), M = d(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze);
      return e && Re.forEach(function(_p) {
        return t(L, _p);
      }), dt && xi(L, Ie), Me;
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
                  } else if (Le.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && Sc(Me) === Le.type) {
                    n(L, Le.sibling), M = l(Le, O.props), M.ref = Br(L, Le, O), M.return = L, L = M;
                    break e;
                  }
                  n(L, Le);
                  break;
                } else t(L, Le);
                Le = Le.sibling;
              }
              O.type === $ ? (M = Mi(O.props.children, L.mode, te, O.key), M.return = L, L = M) : (te = va(O.type, O.key, O.props, null, L.mode, te), te.ref = Br(L, M, O), te.return = L, L = te);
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
              M = jl(O, L.mode, te), M.return = L, L = M;
            }
            return p(L);
          case de:
            return Le = O._init, yt(L, M, Le(O._payload), te);
        }
        if (Be(O)) return Ee(L, M, O, te);
        if (le(O)) return Ce(L, M, O, te);
        Ws(L, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" ? (O = "" + O, M !== null && M.tag === 6 ? (n(L, M.sibling), M = l(M, O), M.return = L, L = M) : (n(L, M), M = xl(O, L.mode, te), M.return = L, L = M), p(L)) : n(L, M);
    }
    return yt;
  }
  var Ji = Ec(!0), Nc = Ec(!1), Gs = Xn(null), Qs = null, Xi = null, _o = null;
  function Ao() {
    _o = Xi = Qs = null;
  }
  function Po(e) {
    var t = Gs.current;
    ct(Gs), e._currentValue = t;
  }
  function Lo(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Zi(e, t) {
    Qs = e, _o = Xi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Gt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (_o !== e) if (e = { context: e, memoizedValue: t, next: null }, Xi === null) {
      if (Qs === null) throw Error(o(308));
      Xi = e, Qs.dependencies = { lanes: 0, firstContext: e };
    } else Xi = Xi.next = e;
    return t;
  }
  var ji = null;
  function Ro(e) {
    ji === null ? ji = [e] : ji.push(e);
  }
  function Cc(e, t, n, s) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Ro(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, s);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ei = !1;
  function Oo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Tc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ti(e, t, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (Qe & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Rn(e, n);
    }
    return l = s.interleaved, l === null ? (t.next = t, Ro(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Rn(e, n);
  }
  function Ys(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Qa(e, n);
    }
  }
  function Mc(e, t) {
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
  function Js(e, t, n, s) {
    var l = e.updateQueue;
    ei = !1;
    var d = l.firstBaseUpdate, p = l.lastBaseUpdate, x = l.shared.pending;
    if (x !== null) {
      l.shared.pending = null;
      var C = x, F = C.next;
      C.next = null, p === null ? d = F : p.next = F, p = C;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, x = Y.lastBaseUpdate, x !== p && (x === null ? Y.firstBaseUpdate = F : x.next = F, Y.lastBaseUpdate = C));
    }
    if (d !== null) {
      var q = l.baseState;
      p = 0, Y = F = C = null, x = d;
      do {
        var G = x.lane, pe = x.eventTime;
        if ((s & G) === G) {
          Y !== null && (Y = Y.next = {
            eventTime: pe,
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          });
          e: {
            var Ee = e, Ce = x;
            switch (G = t, pe = n, Ce.tag) {
              case 1:
                if (Ee = Ce.payload, typeof Ee == "function") {
                  q = Ee.call(pe, q, G);
                  break e;
                }
                q = Ee;
                break e;
              case 3:
                Ee.flags = Ee.flags & -65537 | 128;
              case 0:
                if (Ee = Ce.payload, G = typeof Ee == "function" ? Ee.call(pe, q, G) : Ee, G == null) break e;
                q = J({}, q, G);
                break e;
              case 2:
                ei = !0;
            }
          }
          x.callback !== null && x.lane !== 0 && (e.flags |= 64, G = l.effects, G === null ? l.effects = [x] : G.push(x));
        } else pe = { eventTime: pe, lane: G, tag: x.tag, payload: x.payload, callback: x.callback, next: null }, Y === null ? (F = Y = pe, C = q) : Y = Y.next = pe, p |= G;
        if (x = x.next, x === null) {
          if (x = l.shared.pending, x === null) break;
          G = x, x = G.next, G.next = null, l.lastBaseUpdate = G, l.shared.pending = null;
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
  function bc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = n, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var zr = {}, wn = Xn(zr), Vr = Xn(zr), Kr = Xn(zr);
  function wi(e) {
    if (e === zr) throw Error(o(174));
    return e;
  }
  function $o(e, t) {
    switch (ot(Kr, t), ot(Vr, e), ot(wn, zr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ve(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ve(t, e);
    }
    ct(wn), ot(wn, t);
  }
  function qi() {
    ct(wn), ct(Vr), ct(Kr);
  }
  function _c(e) {
    wi(Kr.current);
    var t = wi(wn.current), n = Ve(t, e.type);
    t !== n && (ot(Vr, e), ot(wn, n));
  }
  function Io(e) {
    Vr.current === e && (ct(wn), ct(Vr));
  }
  var ht = Xn(0);
  function Xs(e) {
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
  var Fo = [];
  function Do() {
    for (var e = 0; e < Fo.length; e++) Fo[e]._workInProgressVersionPrimary = null;
    Fo.length = 0;
  }
  var Zs = B.ReactCurrentDispatcher, Bo = B.ReactCurrentBatchConfig, Si = 0, mt = null, wt = null, Ct = null, qs = !1, Ur = !1, Hr = 0, Zm = 0;
  function It() {
    throw Error(o(321));
  }
  function zo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!mn(e[n], t[n])) return !1;
    return !0;
  }
  function Vo(e, t, n, s, l, d) {
    if (Si = d, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Zs.current = e === null || e.memoizedState === null ? np : ip, e = n(s, l), Ur) {
      d = 0;
      do {
        if (Ur = !1, Hr = 0, 25 <= d) throw Error(o(301));
        d += 1, Ct = wt = null, t.updateQueue = null, Zs.current = rp, e = n(s, l);
      } while (Ur);
    }
    if (Zs.current = na, t = wt !== null && wt.next !== null, Si = 0, Ct = wt = mt = null, qs = !1, t) throw Error(o(300));
    return e;
  }
  function Ko() {
    var e = Hr !== 0;
    return Hr = 0, e;
  }
  function Sn() {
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
  function Wr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Uo(e) {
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
      var x = p = null, C = null, F = d;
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
          C === null ? (x = C = q, p = s) : C = C.next = q, mt.lanes |= Y, Ei |= Y;
        }
        F = F.next;
      } while (F !== null && F !== d);
      C === null ? p = s : C.next = x, mn(s, t.memoizedState) || (Gt = !0), t.memoizedState = s, t.baseState = p, t.baseQueue = C, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        d = l.lane, mt.lanes |= d, Ei |= d, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Ho(e) {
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
      mn(d, t.memoizedState) || (Gt = !0), t.memoizedState = d, t.baseQueue === null && (t.baseState = d), n.lastRenderedState = d;
    }
    return [d, s];
  }
  function Ac() {
  }
  function Pc(e, t) {
    var n = mt, s = on(), l = t(), d = !mn(s.memoizedState, l);
    if (d && (s.memoizedState = l, Gt = !0), s = s.queue, Wo(Oc.bind(null, n, s, e), [e]), s.getSnapshot !== t || d || Ct !== null && Ct.memoizedState.tag & 1) {
      if (n.flags |= 2048, Gr(9, Rc.bind(null, n, s, l, t), void 0, null), Tt === null) throw Error(o(349));
      (Si & 30) !== 0 || Lc(n, t, l);
    }
    return l;
  }
  function Lc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Rc(e, t, n, s) {
    t.value = n, t.getSnapshot = s, $c(t) && Ic(e);
  }
  function Oc(e, t, n) {
    return n(function() {
      $c(t) && Ic(e);
    });
  }
  function $c(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !mn(e, n);
    } catch {
      return !0;
    }
  }
  function Ic(e) {
    var t = Rn(e, 1);
    t !== null && gn(t, e, 1, -1);
  }
  function Fc(e) {
    var t = Sn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Wr, lastRenderedState: e }, t.queue = e, e = e.dispatch = tp.bind(null, mt, e), [t.memoizedState, e];
  }
  function Gr(e, t, n, s) {
    return e = { tag: e, create: t, destroy: n, deps: s, next: null }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function Dc() {
    return on().memoizedState;
  }
  function ea(e, t, n, s) {
    var l = Sn();
    mt.flags |= e, l.memoizedState = Gr(1 | t, n, void 0, s === void 0 ? null : s);
  }
  function ta(e, t, n, s) {
    var l = on();
    s = s === void 0 ? null : s;
    var d = void 0;
    if (wt !== null) {
      var p = wt.memoizedState;
      if (d = p.destroy, s !== null && zo(s, p.deps)) {
        l.memoizedState = Gr(t, n, d, s);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = Gr(1 | t, n, d, s);
  }
  function Bc(e, t) {
    return ea(8390656, 8, e, t);
  }
  function Wo(e, t) {
    return ta(2048, 8, e, t);
  }
  function zc(e, t) {
    return ta(4, 2, e, t);
  }
  function Vc(e, t) {
    return ta(4, 4, e, t);
  }
  function Kc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Uc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ta(4, 4, Kc.bind(null, t, e), n);
  }
  function Go() {
  }
  function Hc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && zo(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function Wc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && zo(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Gc(e, t, n) {
    return (Si & 21) === 0 ? (e.baseState && (e.baseState = !1, Gt = !0), e.memoizedState = n) : (mn(n, t) || (n = Su(), mt.lanes |= n, Ei |= n, e.baseState = !0), t);
  }
  function qm(e, t) {
    var n = et;
    et = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = Bo.transition;
    Bo.transition = {};
    try {
      e(!1), t();
    } finally {
      et = n, Bo.transition = s;
    }
  }
  function Qc() {
    return on().memoizedState;
  }
  function ep(e, t, n) {
    var s = si(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, Yc(e)) Jc(t, n);
    else if (n = Cc(e, t, n, s), n !== null) {
      var l = Vt();
      gn(n, e, s, l), Xc(n, t, s);
    }
  }
  function tp(e, t, n) {
    var s = si(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Yc(e)) Jc(t, l);
    else {
      var d = e.alternate;
      if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = t.lastRenderedReducer, d !== null)) try {
        var p = t.lastRenderedState, x = d(p, n);
        if (l.hasEagerState = !0, l.eagerState = x, mn(x, p)) {
          var C = t.interleaved;
          C === null ? (l.next = l, Ro(t)) : (l.next = C.next, C.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Cc(e, t, l, s), n !== null && (l = Vt(), gn(n, e, s, l), Xc(n, t, s));
    }
  }
  function Yc(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function Jc(e, t) {
    Ur = qs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Xc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Qa(e, n);
    }
  }
  var na = { readContext: an, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, np = { readContext: an, useCallback: function(e, t) {
    return Sn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: Bc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ea(
      4194308,
      4,
      Kc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ea(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ea(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Sn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var s = Sn();
    return t = n !== void 0 ? n(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = ep.bind(null, mt, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = Sn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Fc, useDebugValue: Go, useDeferredValue: function(e) {
    return Sn().memoizedState = e;
  }, useTransition: function() {
    var e = Fc(!1), t = e[0];
    return e = qm.bind(null, e[1]), Sn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var s = mt, l = Sn();
    if (dt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Tt === null) throw Error(o(349));
      (Si & 30) !== 0 || Lc(s, t, n);
    }
    l.memoizedState = n;
    var d = { value: n, getSnapshot: t };
    return l.queue = d, Bc(Oc.bind(
      null,
      s,
      d,
      e
    ), [e]), s.flags |= 2048, Gr(9, Rc.bind(null, s, d, n, t), void 0, null), n;
  }, useId: function() {
    var e = Sn(), t = Tt.identifierPrefix;
    if (dt) {
      var n = Ln, s = Pn;
      n = (s & ~(1 << 32 - jt(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Hr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Zm++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, ip = {
    readContext: an,
    useCallback: Hc,
    useContext: an,
    useEffect: Wo,
    useImperativeHandle: Uc,
    useInsertionEffect: zc,
    useLayoutEffect: Vc,
    useMemo: Wc,
    useReducer: Uo,
    useRef: Dc,
    useState: function() {
      return Uo(Wr);
    },
    useDebugValue: Go,
    useDeferredValue: function(e) {
      var t = on();
      return Gc(t, wt.memoizedState, e);
    },
    useTransition: function() {
      var e = Uo(Wr)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: Ac,
    useSyncExternalStore: Pc,
    useId: Qc,
    unstable_isNewReconciler: !1
  }, rp = { readContext: an, useCallback: Hc, useContext: an, useEffect: Wo, useImperativeHandle: Uc, useInsertionEffect: zc, useLayoutEffect: Vc, useMemo: Wc, useReducer: Ho, useRef: Dc, useState: function() {
    return Ho(Wr);
  }, useDebugValue: Go, useDeferredValue: function(e) {
    var t = on();
    return wt === null ? t.memoizedState = e : Gc(t, wt.memoizedState, e);
  }, useTransition: function() {
    var e = Ho(Wr)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: Ac, useSyncExternalStore: Pc, useId: Qc, unstable_isNewReconciler: !1 };
  function vn(e, t) {
    if (e && e.defaultProps) {
      t = J({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Qo(e, t, n, s) {
    t = e.memoizedState, n = n(s, t), n = n == null ? t : J({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ia = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = si(e), d = On(s, l);
    d.payload = t, n != null && (d.callback = n), t = ti(e, d, l), t !== null && (gn(t, e, l, s), Ys(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = si(e), d = On(s, l);
    d.tag = 1, d.payload = t, n != null && (d.callback = n), t = ti(e, d, l), t !== null && (gn(t, e, l, s), Ys(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Vt(), s = si(e), l = On(n, s);
    l.tag = 2, t != null && (l.callback = t), t = ti(e, l, s), t !== null && (gn(t, e, s, n), Ys(t, e, s));
  } };
  function Zc(e, t, n, s, l, d, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, d, p) : t.prototype && t.prototype.isPureReactComponent ? !Lr(n, s) || !Lr(l, d) : !0;
  }
  function qc(e, t, n) {
    var s = !1, l = Zn, d = t.contextType;
    return typeof d == "object" && d !== null ? d = an(d) : (l = Wt(t) ? yi : $t.current, s = t.contextTypes, d = (s = s != null) ? Wi(e, l) : Zn), t = new t(n, d), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ia, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = d), t;
  }
  function ed(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && ia.enqueueReplaceState(t, t.state, null);
  }
  function Yo(e, t, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Oo(e);
    var d = t.contextType;
    typeof d == "object" && d !== null ? l.context = an(d) : (d = Wt(t) ? yi : $t.current, l.context = Wi(e, d)), l.state = e.memoizedState, d = t.getDerivedStateFromProps, typeof d == "function" && (Qo(e, t, d, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ia.enqueueReplaceState(l, l.state, null), Js(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function er(e, t) {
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
  function Jo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Xo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var sp = typeof WeakMap == "function" ? WeakMap : Map;
  function td(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var s = t.value;
    return n.callback = function() {
      ca || (ca = !0, fl = s), Xo(e, t);
    }, n;
  }
  function nd(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      n.payload = function() {
        return s(l);
      }, n.callback = function() {
        Xo(e, t);
      };
    }
    var d = e.stateNode;
    return d !== null && typeof d.componentDidCatch == "function" && (n.callback = function() {
      Xo(e, t), typeof s != "function" && (ii === null ? ii = /* @__PURE__ */ new Set([this]) : ii.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function id(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new sp();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(n) || (l.add(n), e = gp.bind(null, e, t, n), t.then(e, e));
  }
  function rd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function sd(e, t, n, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ti(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var ap = B.ReactCurrentOwner, Gt = !1;
  function zt(e, t, n, s) {
    t.child = e === null ? Nc(t, null, n, s) : Ji(t, e.child, n, s);
  }
  function ad(e, t, n, s, l) {
    n = n.render;
    var d = t.ref;
    return Zi(t, l), s = Vo(e, t, n, s, d, l), n = Ko(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && n && No(t), t.flags |= 1, zt(e, t, s, l), t.child);
  }
  function od(e, t, n, s, l) {
    if (e === null) {
      var d = n.type;
      return typeof d == "function" && !gl(d) && d.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = d, ld(e, t, d, s, l)) : (e = va(n.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (d = e.child, (e.lanes & l) === 0) {
      var p = d.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Lr, n(p, s) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = oi(d, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ld(e, t, n, s, l) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (Lr(d, s) && e.ref === t.ref) if (Gt = !1, t.pendingProps = s = d, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Gt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return Zo(e, t, n, s, l);
  }
  function ud(e, t, n) {
    var s = t.pendingProps, l = s.children, d = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ot(nr, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = d !== null ? d.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ot(nr, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = d !== null ? d.baseLanes : n, ot(nr, en), en |= s;
    }
    else d !== null ? (s = d.baseLanes | n, t.memoizedState = null) : s = n, ot(nr, en), en |= s;
    return zt(e, t, l, n), t.child;
  }
  function cd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Zo(e, t, n, s, l) {
    var d = Wt(n) ? yi : $t.current;
    return d = Wi(t, d), Zi(t, l), n = Vo(e, t, n, s, d, l), s = Ko(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && s && No(t), t.flags |= 1, zt(e, t, n, l), t.child);
  }
  function dd(e, t, n, s, l) {
    if (Wt(n)) {
      var d = !0;
      zs(t);
    } else d = !1;
    if (Zi(t, l), t.stateNode === null) sa(e, t), qc(t, n, s), Yo(t, n, s, l), s = !0;
    else if (e === null) {
      var p = t.stateNode, x = t.memoizedProps;
      p.props = x;
      var C = p.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = an(F) : (F = Wt(n) ? yi : $t.current, F = Wi(t, F));
      var Y = n.getDerivedStateFromProps, q = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      q || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (x !== s || C !== F) && ed(t, p, s, F), ei = !1;
      var G = t.memoizedState;
      p.state = G, Js(t, s, p, l), C = t.memoizedState, x !== s || G !== C || Ht.current || ei ? (typeof Y == "function" && (Qo(t, n, Y, s), C = t.memoizedState), (x = ei || Zc(t, n, x, s, G, C, F)) ? (q || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = C), p.props = s, p.state = C, p.context = F, s = x) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      p = t.stateNode, Tc(e, t), x = t.memoizedProps, F = t.type === t.elementType ? x : vn(t.type, x), p.props = F, q = t.pendingProps, G = p.context, C = n.contextType, typeof C == "object" && C !== null ? C = an(C) : (C = Wt(n) ? yi : $t.current, C = Wi(t, C));
      var pe = n.getDerivedStateFromProps;
      (Y = typeof pe == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (x !== q || G !== C) && ed(t, p, s, C), ei = !1, G = t.memoizedState, p.state = G, Js(t, s, p, l);
      var Ee = t.memoizedState;
      x !== q || G !== Ee || Ht.current || ei ? (typeof pe == "function" && (Qo(t, n, pe, s), Ee = t.memoizedState), (F = ei || Zc(t, n, F, s, G, Ee, C) || !1) ? (Y || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(s, Ee, C), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(s, Ee, C)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Ee), p.props = s, p.state = Ee, p.context = C, s = F) : (typeof p.componentDidUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return qo(e, t, n, s, d, l);
  }
  function qo(e, t, n, s, l, d) {
    cd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!s && !p) return l && vc(t, n, !1), $n(e, t, d);
    s = t.stateNode, ap.current = t;
    var x = p && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && p ? (t.child = Ji(t, e.child, null, d), t.child = Ji(t, null, x, d)) : zt(e, t, x, d), t.memoizedState = s.state, l && vc(t, n, !0), t.child;
  }
  function fd(e) {
    var t = e.stateNode;
    t.pendingContext ? mc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && mc(e, t.context, !1), $o(e, t.containerInfo);
  }
  function hd(e, t, n, s, l) {
    return Yi(), bo(l), t.flags |= 256, zt(e, t, n, s), t.child;
  }
  var el = { dehydrated: null, treeContext: null, retryLane: 0 };
  function tl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function md(e, t, n) {
    var s = t.pendingProps, l = ht.current, d = !1, p = (t.flags & 128) !== 0, x;
    if ((x = p) || (x = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), x ? (d = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ot(ht, l & 1), e === null)
      return Mo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = s.children, e = s.fallback, d ? (s = t.mode, d = t.child, p = { mode: "hidden", children: p }, (s & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = p) : d = ka(p, s, 0, null), e = Mi(e, s, n, null), d.return = t, e.return = t, d.sibling = e, t.child = d, t.child.memoizedState = tl(n), t.memoizedState = el, e) : nl(t, p));
    if (l = e.memoizedState, l !== null && (x = l.dehydrated, x !== null)) return op(e, t, p, s, x, l, n);
    if (d) {
      d = s.fallback, p = t.mode, l = e.child, x = l.sibling;
      var C = { mode: "hidden", children: s.children };
      return (p & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = C, t.deletions = null) : (s = oi(l, C), s.subtreeFlags = l.subtreeFlags & 14680064), x !== null ? d = oi(x, d) : (d = Mi(d, p, n, null), d.flags |= 2), d.return = t, s.return = t, s.sibling = d, t.child = s, s = d, d = t.child, p = e.child.memoizedState, p = p === null ? tl(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, d.memoizedState = p, d.childLanes = e.childLanes & ~n, t.memoizedState = el, s;
    }
    return d = e.child, e = d.sibling, s = oi(d, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function nl(e, t) {
    return t = ka({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ra(e, t, n, s) {
    return s !== null && bo(s), Ji(t, e.child, null, n), e = nl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function op(e, t, n, s, l, d, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = Jo(Error(o(422))), ra(e, t, p, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (d = s.fallback, l = t.mode, s = ka({ mode: "visible", children: s.children }, l, 0, null), d = Mi(d, l, p, null), d.flags |= 2, s.return = t, d.return = t, s.sibling = d, t.child = s, (t.mode & 1) !== 0 && Ji(t, e.child, null, p), t.child.memoizedState = tl(p), t.memoizedState = el, d);
    if ((t.mode & 1) === 0) return ra(e, t, p, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var x = s.dgst;
      return s = x, d = Error(o(419)), s = Jo(d, s, void 0), ra(e, t, p, s);
    }
    if (x = (p & e.childLanes) !== 0, Gt || x) {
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
      return yl(), s = Jo(Error(o(421))), ra(e, t, p, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = xp.bind(null, e), l._reactRetry = t, null) : (e = d.treeContext, qt = Jn(l.nextSibling), Zt = t, dt = !0, pn = null, e !== null && (rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = gi, Pn = e.id, Ln = e.overflow, gi = t), t = nl(t, s.children), t.flags |= 4096, t);
  }
  function pd(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), Lo(e.return, t, n);
  }
  function il(e, t, n, s, l) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = s, d.tail = n, d.tailMode = l);
  }
  function vd(e, t, n) {
    var s = t.pendingProps, l = s.revealOrder, d = s.tail;
    if (zt(e, t, s.children, n), s = ht.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && pd(e, n, t);
        else if (e.tag === 19) pd(e, n, t);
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
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Xs(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), il(t, !1, l, n, d);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Xs(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        il(t, !0, n, null, d);
        break;
      case "together":
        il(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function sa(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function $n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Ei |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = oi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = oi(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function lp(e, t, n) {
    switch (t.tag) {
      case 3:
        fd(t), Yi();
        break;
      case 5:
        _c(t);
        break;
      case 1:
        Wt(t.type) && zs(t);
        break;
      case 4:
        $o(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        ot(Gs, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (ot(ht, ht.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? md(e, t, n) : (ot(ht, ht.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        ot(ht, ht.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return vd(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ot(ht, ht.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, ud(e, t, n);
    }
    return $n(e, t, n);
  }
  var kd, rl, yd, gd;
  kd = function(e, t) {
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
  }, rl = function() {
  }, yd = function(e, t, n, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, wi(wn.current);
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
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Fs);
      }
      Oe(n, s);
      var p;
      n = null;
      for (F in l) if (!s.hasOwnProperty(F) && l.hasOwnProperty(F) && l[F] != null) if (F === "style") {
        var x = l[F];
        for (p in x) x.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (c.hasOwnProperty(F) ? d || (d = []) : (d = d || []).push(F, null));
      for (F in s) {
        var C = s[F];
        if (x = l?.[F], s.hasOwnProperty(F) && C !== x && (C != null || x != null)) if (F === "style") if (x) {
          for (p in x) !x.hasOwnProperty(p) || C && C.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in C) C.hasOwnProperty(p) && x[p] !== C[p] && (n || (n = {}), n[p] = C[p]);
        } else n || (d || (d = []), d.push(
          F,
          n
        )), n = C;
        else F === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, x = x ? x.__html : void 0, C != null && x !== C && (d = d || []).push(F, C)) : F === "children" ? typeof C != "string" && typeof C != "number" || (d = d || []).push(F, "" + C) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (c.hasOwnProperty(F) ? (C != null && F === "onScroll" && ut("scroll", e), d || x === C || (d = [])) : (d = d || []).push(F, C));
      }
      n && (d = d || []).push("style", n);
      var F = d;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, gd = function(e, t, n, s) {
    n !== s && (t.flags |= 4);
  };
  function Qr(e, t) {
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
  function up(e, t, n) {
    var s = t.pendingProps;
    switch (Co(t), t.tag) {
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
        return Wt(t.type) && Bs(), Ft(t), null;
      case 3:
        return s = t.stateNode, qi(), ct(Ht), ct($t), Do(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (Hs(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pn !== null && (pl(pn), pn = null))), rl(e, t), Ft(t), null;
      case 5:
        Io(t);
        var l = wi(Kr.current);
        if (n = t.type, e !== null && t.stateNode != null) yd(e, t, n, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return Ft(t), null;
          }
          if (e = wi(wn.current), Hs(t)) {
            s = t.stateNode, n = t.type;
            var d = t.memoizedProps;
            switch (s[jn] = t, s[Fr] = d, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < Or.length; l++) ut(Or[l], s);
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
              var x = d[p];
              p === "children" ? typeof x == "string" ? s.textContent !== x && (d.suppressHydrationWarning !== !0 && Is(s.textContent, x, e), l = ["children", x]) : typeof x == "number" && s.textContent !== "" + x && (d.suppressHydrationWarning !== !0 && Is(
                s.textContent,
                x,
                e
              ), l = ["children", "" + x]) : c.hasOwnProperty(p) && x != null && p === "onScroll" && ut("scroll", s);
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
                typeof d.onClick == "function" && (s.onclick = Fs);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = at(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = p.createElement(n, { is: s.is }) : (e = p.createElement(n), n === "select" && (p = e, s.multiple ? p.multiple = !0 : s.size && (p.size = s.size))) : e = p.createElementNS(e, n), e[jn] = t, e[Fr] = s, kd(e, t, !1, !1), t.stateNode = e;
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
                  for (l = 0; l < Or.length; l++) ut(Or[l], e);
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
              Oe(n, l), x = l;
              for (d in x) if (x.hasOwnProperty(d)) {
                var C = x[d];
                d === "style" ? he(e, C) : d === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, C != null && _t(e, C)) : d === "children" ? typeof C == "string" ? (n !== "textarea" || C !== "") && I(e, C) : typeof C == "number" && I(e, "" + C) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (c.hasOwnProperty(d) ? C != null && d === "onScroll" && ut("scroll", e) : C != null && V(e, d, C, p));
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
                  e.multiple = !!s.multiple, d = s.value, d != null ? Ge(e, !!s.multiple, d, !1) : s.defaultValue != null && Ge(
                    e,
                    !!s.multiple,
                    s.defaultValue,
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
        if (e && t.stateNode != null) gd(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (n = wi(Kr.current), wi(wn.current), Hs(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[jn] = t, (d = s.nodeValue !== n) && (e = Zt, e !== null)) switch (e.tag) {
              case 3:
                Is(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Is(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            d && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[jn] = t, t.stateNode = s;
        }
        return Ft(t), null;
      case 13:
        if (ct(ht), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (dt && qt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) wc(), Yi(), t.flags |= 98560, d = !1;
          else if (d = Hs(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(o(318));
              if (d = t.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(o(317));
              d[jn] = t;
            } else Yi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), d = !1;
          } else pn !== null && (pl(pn), pn = null), d = !0;
          if (!d) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ht.current & 1) !== 0 ? St === 0 && (St = 3) : yl())), t.updateQueue !== null && (t.flags |= 4), Ft(t), null);
      case 4:
        return qi(), rl(e, t), e === null && $r(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return Po(t.type._context), Ft(t), null;
      case 17:
        return Wt(t.type) && Bs(), Ft(t), null;
      case 19:
        if (ct(ht), d = t.memoizedState, d === null) return Ft(t), null;
        if (s = (t.flags & 128) !== 0, p = d.rendering, p === null) if (s) Qr(d, !1);
        else {
          if (St !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Xs(e), p !== null) {
              for (t.flags |= 128, Qr(d, !1), s = p.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) d = n, e = s, d.flags &= 14680066, p = d.alternate, p === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = p.childLanes, d.lanes = p.lanes, d.child = p.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = p.memoizedProps, d.memoizedState = p.memoizedState, d.updateQueue = p.updateQueue, d.type = p.type, e = p.dependencies, d.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ot(ht, ht.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          d.tail !== null && ft() > ir && (t.flags |= 128, s = !0, Qr(d, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = Xs(p), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Qr(d, !0), d.tail === null && d.tailMode === "hidden" && !p.alternate && !dt) return Ft(t), null;
          } else 2 * ft() - d.renderingStartTime > ir && n !== 1073741824 && (t.flags |= 128, s = !0, Qr(d, !1), t.lanes = 4194304);
          d.isBackwards ? (p.sibling = t.child, t.child = p) : (n = d.last, n !== null ? n.sibling = p : t.child = p, d.last = p);
        }
        return d.tail !== null ? (t = d.tail, d.rendering = t, d.tail = t.sibling, d.renderingStartTime = ft(), t.sibling = null, n = ht.current, ot(ht, s ? n & 1 | 2 : n & 1), t) : (Ft(t), null);
      case 22:
      case 23:
        return kl(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function cp(e, t) {
    switch (Co(t), t.tag) {
      case 1:
        return Wt(t.type) && Bs(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return qi(), ct(Ht), ct($t), Do(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Io(t), null;
      case 13:
        if (ct(ht), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Yi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ct(ht), null;
      case 4:
        return qi(), null;
      case 10:
        return Po(t.type._context), null;
      case 22:
      case 23:
        return kl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var aa = !1, Dt = !1, dp = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function tr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      pt(e, t, s);
    }
    else n.current = null;
  }
  function sl(e, t, n) {
    try {
      n();
    } catch (s) {
      pt(e, t, s);
    }
  }
  var xd = !1;
  function fp(e, t) {
    if (ko = Cs, e = Zu(), lo(e)) {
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
          var p = 0, x = -1, C = -1, F = 0, Y = 0, q = e, G = null;
          t: for (; ; ) {
            for (var pe; q !== n || l !== 0 && q.nodeType !== 3 || (x = p + l), q !== d || s !== 0 && q.nodeType !== 3 || (C = p + s), q.nodeType === 3 && (p += q.nodeValue.length), (pe = q.firstChild) !== null; )
              G = q, q = pe;
            for (; ; ) {
              if (q === e) break t;
              if (G === n && ++F === l && (x = p), G === d && ++Y === s && (C = p), (pe = q.nextSibling) !== null) break;
              q = G, G = q.parentNode;
            }
            q = pe;
          }
          n = x === -1 || C === -1 ? null : { start: x, end: C };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (yo = { focusedElem: e, selectionRange: n }, Cs = !1, je = t; je !== null; ) if (t = je, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, je = e;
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
    return Ee = xd, xd = !1, Ee;
  }
  function Yr(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var d = l.destroy;
          l.destroy = void 0, d !== void 0 && sl(t, n, d);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function oa(e, t) {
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
  function al(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function jd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, jd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[Fr], delete t[wo], delete t[Qm], delete t[Ym])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function wd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Sd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || wd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ol(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Fs));
    else if (s !== 4 && (e = e.child, e !== null)) for (ol(e, t, n), e = e.sibling; e !== null; ) ol(e, t, n), e = e.sibling;
  }
  function ll(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (ll(e, t, n), e = e.sibling; e !== null; ) ll(e, t, n), e = e.sibling;
  }
  var Pt = null, kn = !1;
  function ni(e, t, n) {
    for (n = n.child; n !== null; ) Ed(e, t, n), n = n.sibling;
  }
  function Ed(e, t, n) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function") try {
      Nt.onCommitFiberUnmount(nt, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Dt || tr(n, t);
      case 6:
        var s = Pt, l = kn;
        Pt = null, ni(e, t, n), Pt = s, kn = l, Pt !== null && (kn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pt.removeChild(n.stateNode));
        break;
      case 18:
        Pt !== null && (kn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? jo(e.parentNode, n) : e.nodeType === 1 && jo(e, n), Tr(e)) : jo(Pt, n.stateNode));
        break;
      case 4:
        s = Pt, l = kn, Pt = n.stateNode.containerInfo, kn = !0, ni(e, t, n), Pt = s, kn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Dt && (s = n.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var d = l, p = d.destroy;
            d = d.tag, p !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && sl(n, t, p), l = l.next;
          } while (l !== s);
        }
        ni(e, t, n);
        break;
      case 1:
        if (!Dt && (tr(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (x) {
          pt(n, t, x);
        }
        ni(e, t, n);
        break;
      case 21:
        ni(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Dt = (s = Dt) || n.memoizedState !== null, ni(e, t, n), Dt = s) : ni(e, t, n);
        break;
      default:
        ni(e, t, n);
    }
  }
  function Nd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new dp()), t.forEach(function(s) {
        var l = jp.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(l, l));
      });
    }
  }
  function yn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var s = 0; s < n.length; s++) {
      var l = n[s];
      try {
        var d = e, p = t, x = p;
        e: for (; x !== null; ) {
          switch (x.tag) {
            case 5:
              Pt = x.stateNode, kn = !1;
              break e;
            case 3:
              Pt = x.stateNode.containerInfo, kn = !0;
              break e;
            case 4:
              Pt = x.stateNode.containerInfo, kn = !0;
              break e;
          }
          x = x.return;
        }
        if (Pt === null) throw Error(o(160));
        Ed(d, p, l), Pt = null, kn = !1;
        var C = l.alternate;
        C !== null && (C.return = null), l.return = null;
      } catch (F) {
        pt(l, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Cd(t, e), t = t.sibling;
  }
  function Cd(e, t) {
    var n = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (yn(t, e), En(e), s & 4) {
          try {
            Yr(3, e, e.return), oa(3, e);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
          try {
            Yr(5, e, e.return);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 1:
        yn(t, e), En(e), s & 512 && n !== null && tr(n, n.return);
        break;
      case 5:
        if (yn(t, e), En(e), s & 512 && n !== null && tr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            I(l, "");
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var d = e.memoizedProps, p = n !== null ? n.memoizedProps : d, x = e.type, C = e.updateQueue;
          if (e.updateQueue = null, C !== null) try {
            x === "input" && d.type === "radio" && d.name != null && ge(l, d), tt(x, p);
            var F = tt(x, d);
            for (p = 0; p < C.length; p += 2) {
              var Y = C[p], q = C[p + 1];
              Y === "style" ? he(l, q) : Y === "dangerouslySetInnerHTML" ? _t(l, q) : Y === "children" ? I(l, q) : V(l, Y, q, F);
            }
            switch (x) {
              case "input":
                Se(l, d);
                break;
              case "textarea":
                st(l, d);
                break;
              case "select":
                var G = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!d.multiple;
                var pe = d.value;
                pe != null ? Ge(l, !!d.multiple, pe, !1) : G !== !!d.multiple && (d.defaultValue != null ? Ge(
                  l,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : Ge(l, !!d.multiple, d.multiple ? [] : "", !1));
            }
            l[Fr] = d;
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
          Tr(t.containerInfo);
        } catch (Ce) {
          pt(e, e.return, Ce);
        }
        break;
      case 4:
        yn(t, e), En(e);
        break;
      case 13:
        yn(t, e), En(e), l = e.child, l.flags & 8192 && (d = l.memoizedState !== null, l.stateNode.isHidden = d, !d || l.alternate !== null && l.alternate.memoizedState !== null || (dl = ft())), s & 4 && Nd(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Dt = (F = Dt) || Y, yn(t, e), Dt = F) : yn(t, e), En(e), s & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !Y && (e.mode & 1) !== 0) for (je = e, Y = e.child; Y !== null; ) {
            for (q = je = Y; je !== null; ) {
              switch (G = je, pe = G.child, G.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Yr(4, G, G.return);
                  break;
                case 1:
                  tr(G, G.return);
                  var Ee = G.stateNode;
                  if (typeof Ee.componentWillUnmount == "function") {
                    s = G, n = G.return;
                    try {
                      t = s, Ee.props = t.memoizedProps, Ee.state = t.memoizedState, Ee.componentWillUnmount();
                    } catch (Ce) {
                      pt(s, n, Ce);
                    }
                  }
                  break;
                case 5:
                  tr(G, G.return);
                  break;
                case 22:
                  if (G.memoizedState !== null) {
                    bd(q);
                    continue;
                  }
              }
              pe !== null ? (pe.return = G, je = pe) : bd(q);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, q = e; ; ) {
            if (q.tag === 5) {
              if (Y === null) {
                Y = q;
                try {
                  l = q.stateNode, F ? (d = l.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (x = q.stateNode, C = q.memoizedProps.style, p = C != null && C.hasOwnProperty("display") ? C.display : null, x.style.display = ue("display", p));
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
        yn(t, e), En(e), s & 4 && Nd(e);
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
            if (wd(n)) {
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
            var d = Sd(e);
            ll(e, d, l);
            break;
          case 3:
          case 4:
            var p = s.stateNode.containerInfo, x = Sd(e);
            ol(e, x, p);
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
  function hp(e, t, n) {
    je = e, Td(e);
  }
  function Td(e, t, n) {
    for (var s = (e.mode & 1) !== 0; je !== null; ) {
      var l = je, d = l.child;
      if (l.tag === 22 && s) {
        var p = l.memoizedState !== null || aa;
        if (!p) {
          var x = l.alternate, C = x !== null && x.memoizedState !== null || Dt;
          x = aa;
          var F = Dt;
          if (aa = p, (Dt = C) && !F) for (je = l; je !== null; ) p = je, C = p.child, p.tag === 22 && p.memoizedState !== null ? _d(l) : C !== null ? (C.return = p, je = C) : _d(l);
          for (; d !== null; ) je = d, Td(d), d = d.sibling;
          je = l, aa = x, Dt = F;
        }
        Md(e);
      } else (l.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = l, je = d) : Md(e);
    }
  }
  function Md(e) {
    for (; je !== null; ) {
      var t = je;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Dt || oa(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Dt) if (n === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : vn(t.type, n.memoizedProps);
                s.componentDidUpdate(l, n.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var d = t.updateQueue;
              d !== null && bc(t, d, s);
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
                bc(t, p, n);
              }
              break;
            case 5:
              var x = t.stateNode;
              if (n === null && t.flags & 4) {
                n = x;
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
                    q !== null && Tr(q);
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
          Dt || t.flags & 512 && al(t);
        } catch (G) {
          pt(t, t.return, G);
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
  function bd(e) {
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
  function _d(e) {
    for (; je !== null; ) {
      var t = je;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              oa(4, t);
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
              al(t);
            } catch (C) {
              pt(t, d, C);
            }
            break;
          case 5:
            var p = t.return;
            try {
              al(t);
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
      var x = t.sibling;
      if (x !== null) {
        x.return = t.return, je = x;
        break;
      }
      je = t.return;
    }
  }
  var mp = Math.ceil, la = B.ReactCurrentDispatcher, ul = B.ReactCurrentOwner, ln = B.ReactCurrentBatchConfig, Qe = 0, Tt = null, gt = null, Lt = 0, en = 0, nr = Xn(0), St = 0, Jr = null, Ei = 0, ua = 0, cl = 0, Xr = null, Qt = null, dl = 0, ir = 1 / 0, In = null, ca = !1, fl = null, ii = null, da = !1, ri = null, fa = 0, Zr = 0, hl = null, ha = -1, ma = 0;
  function Vt() {
    return (Qe & 6) !== 0 ? ft() : ha !== -1 ? ha : ha = ft();
  }
  function si(e) {
    return (e.mode & 1) === 0 ? 1 : (Qe & 2) !== 0 && Lt !== 0 ? Lt & -Lt : Xm.transition !== null ? (ma === 0 && (ma = Su()), ma) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Pu(e.type)), e);
  }
  function gn(e, t, n, s) {
    if (50 < Zr) throw Zr = 0, hl = null, Error(o(185));
    wr(e, n, s), ((Qe & 2) === 0 || e !== Tt) && (e === Tt && ((Qe & 2) === 0 && (ua |= n), St === 4 && ai(e, Lt)), Yt(e, s), n === 1 && Qe === 0 && (t.mode & 1) === 0 && (ir = ft() + 500, Vs && qn()));
  }
  function Yt(e, t) {
    var n = e.callbackNode;
    Xh(e, t);
    var s = Ss(e, e === Tt ? Lt : 0);
    if (s === 0) n !== null && gs(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (n != null && gs(n), t === 1) e.tag === 0 ? Jm(Pd.bind(null, e)) : kc(Pd.bind(null, e)), Wm(function() {
        (Qe & 6) === 0 && qn();
      }), n = null;
      else {
        switch (Eu(s)) {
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
        n = Bd(n, Ad.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Ad(e, t) {
    if (ha = -1, ma = 0, (Qe & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (rr() && e.callbackNode !== n) return null;
    var s = Ss(e, e === Tt ? Lt : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = pa(e, s);
    else {
      t = s;
      var l = Qe;
      Qe |= 2;
      var d = Rd();
      (Tt !== e || Lt !== t) && (In = null, ir = ft() + 500, Ci(e, t));
      do
        try {
          kp();
          break;
        } catch (x) {
          Ld(e, x);
        }
      while (!0);
      Ao(), la.current = d, Qe = l, gt !== null ? t = 0 : (Tt = null, Lt = 0, t = St);
    }
    if (t !== 0) {
      if (t === 2 && (l = Wa(e), l !== 0 && (s = l, t = ml(e, l))), t === 1) throw n = Jr, Ci(e, 0), ai(e, s), Yt(e, ft()), n;
      if (t === 6) ai(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !pp(l) && (t = pa(e, s), t === 2 && (d = Wa(e), d !== 0 && (s = d, t = ml(e, d))), t === 1)) throw n = Jr, Ci(e, 0), ai(e, s), Yt(e, ft()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ti(e, Qt, In);
            break;
          case 3:
            if (ai(e, s), (s & 130023424) === s && (t = dl + 500 - ft(), 10 < t)) {
              if (Ss(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                Vt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = xo(Ti.bind(null, e, Qt, In), t);
              break;
            }
            Ti(e, Qt, In);
            break;
          case 4:
            if (ai(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var p = 31 - jt(s);
              d = 1 << p, p = t[p], p > l && (l = p), s &= ~d;
            }
            if (s = l, s = ft() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * mp(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = xo(Ti.bind(null, e, Qt, In), s);
              break;
            }
            Ti(e, Qt, In);
            break;
          case 5:
            Ti(e, Qt, In);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Yt(e, ft()), e.callbackNode === n ? Ad.bind(null, e) : null;
  }
  function ml(e, t) {
    var n = Xr;
    return e.current.memoizedState.isDehydrated && (Ci(e, t).flags |= 256), e = pa(e, t), e !== 2 && (t = Qt, Qt = n, t !== null && pl(t)), e;
  }
  function pl(e) {
    Qt === null ? Qt = e : Qt.push.apply(Qt, e);
  }
  function pp(e) {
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
  function ai(e, t) {
    for (t &= ~cl, t &= ~ua, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - jt(t), s = 1 << n;
      e[n] = -1, t &= ~s;
    }
  }
  function Pd(e) {
    if ((Qe & 6) !== 0) throw Error(o(327));
    rr();
    var t = Ss(e, 0);
    if ((t & 1) === 0) return Yt(e, ft()), null;
    var n = pa(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = Wa(e);
      s !== 0 && (t = s, n = ml(e, s));
    }
    if (n === 1) throw n = Jr, Ci(e, 0), ai(e, t), Yt(e, ft()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ti(e, Qt, In), Yt(e, ft()), null;
  }
  function vl(e, t) {
    var n = Qe;
    Qe |= 1;
    try {
      return e(t);
    } finally {
      Qe = n, Qe === 0 && (ir = ft() + 500, Vs && qn());
    }
  }
  function Ni(e) {
    ri !== null && ri.tag === 0 && (Qe & 6) === 0 && rr();
    var t = Qe;
    Qe |= 1;
    var n = ln.transition, s = et;
    try {
      if (ln.transition = null, et = 1, e) return e();
    } finally {
      et = s, ln.transition = n, Qe = t, (Qe & 6) === 0 && qn();
    }
  }
  function kl() {
    en = nr.current, ct(nr);
  }
  function Ci(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Hm(n)), gt !== null) for (n = gt.return; n !== null; ) {
      var s = n;
      switch (Co(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Bs();
          break;
        case 3:
          qi(), ct(Ht), ct($t), Do();
          break;
        case 5:
          Io(s);
          break;
        case 4:
          qi();
          break;
        case 13:
          ct(ht);
          break;
        case 19:
          ct(ht);
          break;
        case 10:
          Po(s.type._context);
          break;
        case 22:
        case 23:
          kl();
      }
      n = n.return;
    }
    if (Tt = e, gt = e = oi(e.current, null), Lt = en = t, St = 0, Jr = null, cl = ua = Ei = 0, Qt = Xr = null, ji !== null) {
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
  function Ld(e, t) {
    do {
      var n = gt;
      try {
        if (Ao(), Zs.current = na, qs) {
          for (var s = mt.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          qs = !1;
        }
        if (Si = 0, Ct = wt = mt = null, Ur = !1, Hr = 0, ul.current = null, n === null || n.return === null) {
          St = 1, Jr = t, gt = null;
          break;
        }
        e: {
          var d = e, p = n.return, x = n, C = t;
          if (t = Lt, x.flags |= 32768, C !== null && typeof C == "object" && typeof C.then == "function") {
            var F = C, Y = x, q = Y.tag;
            if ((Y.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
              var G = Y.alternate;
              G ? (Y.updateQueue = G.updateQueue, Y.memoizedState = G.memoizedState, Y.lanes = G.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var pe = rd(p);
            if (pe !== null) {
              pe.flags &= -257, sd(pe, p, x, d, t), pe.mode & 1 && id(d, F, t), t = pe, C = F;
              var Ee = t.updateQueue;
              if (Ee === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(C), t.updateQueue = Ce;
              } else Ee.add(C);
              break e;
            } else {
              if ((t & 1) === 0) {
                id(d, F, t), yl();
                break e;
              }
              C = Error(o(426));
            }
          } else if (dt && x.mode & 1) {
            var yt = rd(p);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), sd(yt, p, x, d, t), bo(er(C, x));
              break e;
            }
          }
          d = C = er(C, x), St !== 4 && (St = 2), Xr === null ? Xr = [d] : Xr.push(d), d = p;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, t &= -t, d.lanes |= t;
                var L = td(d, C, t);
                Mc(d, L);
                break e;
              case 1:
                x = C;
                var M = d.type, O = d.stateNode;
                if ((d.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || O !== null && typeof O.componentDidCatch == "function" && (ii === null || !ii.has(O)))) {
                  d.flags |= 65536, t &= -t, d.lanes |= t;
                  var te = nd(d, x, t);
                  Mc(d, te);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        $d(n);
      } catch (Me) {
        t = Me, gt === n && n !== null && (gt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Rd() {
    var e = la.current;
    return la.current = na, e === null ? na : e;
  }
  function yl() {
    (St === 0 || St === 3 || St === 2) && (St = 4), Tt === null || (Ei & 268435455) === 0 && (ua & 268435455) === 0 || ai(Tt, Lt);
  }
  function pa(e, t) {
    var n = Qe;
    Qe |= 2;
    var s = Rd();
    (Tt !== e || Lt !== t) && (In = null, Ci(e, t));
    do
      try {
        vp();
        break;
      } catch (l) {
        Ld(e, l);
      }
    while (!0);
    if (Ao(), Qe = n, la.current = s, gt !== null) throw Error(o(261));
    return Tt = null, Lt = 0, St;
  }
  function vp() {
    for (; gt !== null; ) Od(gt);
  }
  function kp() {
    for (; gt !== null && !xs(); ) Od(gt);
  }
  function Od(e) {
    var t = Dd(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? $d(e) : gt = t, ul.current = null;
  }
  function $d(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = up(n, t, en), n !== null) {
          gt = n;
          return;
        }
      } else {
        if (n = cp(n, t), n !== null) {
          n.flags &= 32767, gt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          St = 6, gt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        gt = t;
        return;
      }
      gt = t = e;
    } while (t !== null);
    St === 0 && (St = 5);
  }
  function Ti(e, t, n) {
    var s = et, l = ln.transition;
    try {
      ln.transition = null, et = 1, yp(e, t, n, s);
    } finally {
      ln.transition = l, et = s;
    }
    return null;
  }
  function yp(e, t, n, s) {
    do
      rr();
    while (ri !== null);
    if ((Qe & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var d = n.lanes | n.childLanes;
    if (Zh(e, d), e === Tt && (gt = Tt = null, Lt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || da || (da = !0, Bd(ke, function() {
      return rr(), null;
    })), d = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || d) {
      d = ln.transition, ln.transition = null;
      var p = et;
      et = 1;
      var x = Qe;
      Qe |= 4, ul.current = null, fp(e, n), Cd(n, e), Fm(yo), Cs = !!ko, yo = ko = null, e.current = n, hp(n), Ha(), Qe = x, et = p, ln.transition = d;
    } else e.current = n;
    if (da && (da = !1, ri = e, fa = l), d = e.pendingLanes, d === 0 && (ii = null), hn(n.stateNode), Yt(e, ft()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (ca) throw ca = !1, e = fl, fl = null, e;
    return (fa & 1) !== 0 && e.tag !== 0 && rr(), d = e.pendingLanes, (d & 1) !== 0 ? e === hl ? Zr++ : (Zr = 0, hl = e) : Zr = 0, qn(), null;
  }
  function rr() {
    if (ri !== null) {
      var e = Eu(fa), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, ri === null) var s = !1;
        else {
          if (e = ri, ri = null, fa = 0, (Qe & 6) !== 0) throw Error(o(331));
          var l = Qe;
          for (Qe |= 4, je = e.current; je !== null; ) {
            var d = je, p = d.child;
            if ((je.flags & 16) !== 0) {
              var x = d.deletions;
              if (x !== null) {
                for (var C = 0; C < x.length; C++) {
                  var F = x[C];
                  for (je = F; je !== null; ) {
                    var Y = je;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Yr(8, Y, d);
                    }
                    var q = Y.child;
                    if (q !== null) q.return = Y, je = q;
                    else for (; je !== null; ) {
                      Y = je;
                      var G = Y.sibling, pe = Y.return;
                      if (jd(Y), Y === F) {
                        je = null;
                        break;
                      }
                      if (G !== null) {
                        G.return = pe, je = G;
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
                  Yr(9, d, d.return);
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
              if (x = je, (x.flags & 2048) !== 0) try {
                switch (x.tag) {
                  case 0:
                  case 11:
                  case 15:
                    oa(9, x);
                }
              } catch (Me) {
                pt(x, x.return, Me);
              }
              if (x === p) {
                je = null;
                break e;
              }
              var te = x.sibling;
              if (te !== null) {
                te.return = x.return, je = te;
                break e;
              }
              je = x.return;
            }
          }
          if (Qe = l, qn(), Nt && typeof Nt.onPostCommitFiberRoot == "function") try {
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
  function Id(e, t, n) {
    t = er(n, t), t = td(e, t, 1), e = ti(e, t, 1), t = Vt(), e !== null && (wr(e, 1, t), Yt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) Id(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Id(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ii === null || !ii.has(s))) {
          e = er(n, e), e = nd(t, e, 1), t = ti(t, e, 1), e = Vt(), t !== null && (wr(t, 1, e), Yt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function gp(e, t, n) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = Vt(), e.pingedLanes |= e.suspendedLanes & n, Tt === e && (Lt & n) === n && (St === 4 || St === 3 && (Lt & 130023424) === Lt && 500 > ft() - dl ? Ci(e, 0) : cl |= n), Yt(e, t);
  }
  function Fd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ws, ws <<= 1, (ws & 130023424) === 0 && (ws = 4194304)));
    var n = Vt();
    e = Rn(e, t), e !== null && (wr(e, t, n), Yt(e, n));
  }
  function xp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Fd(e, n);
  }
  function jp(e, t) {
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
    s !== null && s.delete(t), Fd(e, n);
  }
  var Dd;
  Dd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Gt = !1, lp(e, t, n);
      Gt = (e.flags & 131072) !== 0;
    }
    else Gt = !1, dt && (t.flags & 1048576) !== 0 && yc(t, Us, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        sa(e, t), e = t.pendingProps;
        var l = Wi(t, $t.current);
        Zi(t, n), l = Vo(null, t, s, e, l, n);
        var d = Ko();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Wt(s) ? (d = !0, zs(t)) : d = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Oo(t), l.updater = ia, t.stateNode = l, l._reactInternals = t, Yo(t, s, e, n), t = qo(null, t, s, !0, d, n)) : (t.tag = 0, dt && d && No(t), zt(null, t, l, n), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (sa(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = Sp(s), e = vn(s, e), l) {
            case 0:
              t = Zo(null, t, s, e, n);
              break e;
            case 1:
              t = dd(null, t, s, e, n);
              break e;
            case 11:
              t = ad(null, t, s, e, n);
              break e;
            case 14:
              t = od(null, t, s, vn(s.type, e), n);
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), Zo(e, t, s, l, n);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), dd(e, t, s, l, n);
      case 3:
        e: {
          if (fd(t), e === null) throw Error(o(387));
          s = t.pendingProps, d = t.memoizedState, l = d.element, Tc(e, t), Js(t, s, null, n);
          var p = t.memoizedState;
          if (s = p.element, d.isDehydrated) if (d = { element: s, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = d, t.memoizedState = d, t.flags & 256) {
            l = er(Error(o(423)), t), t = hd(e, t, s, n, l);
            break e;
          } else if (s !== l) {
            l = er(Error(o(424)), t), t = hd(e, t, s, n, l);
            break e;
          } else for (qt = Jn(t.stateNode.containerInfo.firstChild), Zt = t, dt = !0, pn = null, n = Nc(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Yi(), s === l) {
              t = $n(e, t, n);
              break e;
            }
            zt(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return _c(t), e === null && Mo(t), s = t.type, l = t.pendingProps, d = e !== null ? e.memoizedProps : null, p = l.children, go(s, l) ? p = null : d !== null && go(s, d) && (t.flags |= 32), cd(e, t), zt(e, t, p, n), t.child;
      case 6:
        return e === null && Mo(t), null;
      case 13:
        return md(e, t, n);
      case 4:
        return $o(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = Ji(t, null, s, n) : zt(e, t, s, n), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), ad(e, t, s, l, n);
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
            var x = d.dependencies;
            if (x !== null) {
              p = d.child;
              for (var C = x.firstContext; C !== null; ) {
                if (C.context === s) {
                  if (d.tag === 1) {
                    C = On(-1, n & -n), C.tag = 2;
                    var F = d.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var Y = F.pending;
                      Y === null ? C.next = C : (C.next = Y.next, Y.next = C), F.pending = C;
                    }
                  }
                  d.lanes |= n, C = d.alternate, C !== null && (C.lanes |= n), Lo(
                    d.return,
                    n,
                    t
                  ), x.lanes |= n;
                  break;
                }
                C = C.next;
              }
            } else if (d.tag === 10) p = d.type === t.type ? null : d.child;
            else if (d.tag === 18) {
              if (p = d.return, p === null) throw Error(o(341));
              p.lanes |= n, x = p.alternate, x !== null && (x.lanes |= n), Lo(p, n, t), p = d.sibling;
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
        return l = t.type, s = t.pendingProps.children, Zi(t, n), l = an(l), s = s(l), t.flags |= 1, zt(e, t, s, n), t.child;
      case 14:
        return s = t.type, l = vn(s, t.pendingProps), l = vn(s.type, l), od(e, t, s, l, n);
      case 15:
        return ld(e, t, t.type, t.pendingProps, n);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), sa(e, t), t.tag = 1, Wt(s) ? (e = !0, zs(t)) : e = !1, Zi(t, n), qc(t, s, l), Yo(t, s, l, n), qo(null, t, s, !0, e, n);
      case 19:
        return vd(e, t, n);
      case 22:
        return ud(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Bd(e, t) {
    return At(e, t);
  }
  function wp(e, t, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, s) {
    return new wp(e, t, n, s);
  }
  function gl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Sp(e) {
    if (typeof e == "function") return gl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Te) return 11;
      if (e === U) return 14;
    }
    return 2;
  }
  function oi(e, t) {
    var n = e.alternate;
    return n === null ? (n = un(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function va(e, t, n, s, l, d) {
    var p = 2;
    if (s = e, typeof e == "function") gl(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case $:
        return Mi(n.children, l, d, t);
      case P:
        p = 8, l |= 8;
        break;
      case K:
        return e = un(12, n, t, l | 2), e.elementType = K, e.lanes = d, e;
      case X:
        return e = un(13, n, t, l), e.elementType = X, e.lanes = d, e;
      case re:
        return e = un(19, n, t, l), e.elementType = re, e.lanes = d, e;
      case ce:
        return ka(n, l, d, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case W:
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
  function Mi(e, t, n, s) {
    return e = un(7, e, s, t), e.lanes = n, e;
  }
  function ka(e, t, n, s) {
    return e = un(22, e, s, t), e.elementType = ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function xl(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function jl(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Ep(e, t, n, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ga(0), this.expirationTimes = Ga(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ga(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function wl(e, t, n, s, l, d, p, x, C) {
    return e = new Ep(e, t, n, x, C), t === 1 ? (t = 1, d === !0 && (t |= 8)) : t = 0, d = un(3, null, null, t), e.current = d, d.stateNode = e, d.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Oo(d), e;
  }
  function Np(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Z, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function zd(e) {
    if (!e) return Zn;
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
            if (Wt(t.type)) {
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
      if (Wt(n)) return pc(e, n, t);
    }
    return t;
  }
  function Vd(e, t, n, s, l, d, p, x, C) {
    return e = wl(n, s, !0, e, l, d, p, x, C), e.context = zd(null), n = e.current, s = Vt(), l = si(n), d = On(s, l), d.callback = t ?? null, ti(n, d, l), e.current.lanes = l, wr(e, l, s), Yt(e, s), e;
  }
  function ya(e, t, n, s) {
    var l = t.current, d = Vt(), p = si(l);
    return n = zd(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(d, p), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = ti(l, t, p), e !== null && (gn(e, l, p, d), Ys(e, l, p)), p;
  }
  function ga(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Kd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Sl(e, t) {
    Kd(e, t), (e = e.alternate) && Kd(e, t);
  }
  function Cp() {
    return null;
  }
  var Ud = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function El(e) {
    this._internalRoot = e;
  }
  xa.prototype.render = El.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ya(e, t, null, null);
  }, xa.prototype.unmount = El.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ni(function() {
        ya(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function xa(e) {
    this._internalRoot = e;
  }
  xa.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Tu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Gn.length && t !== 0 && t < Gn[n].priority; n++) ;
      Gn.splice(n, 0, e), n === 0 && _u(e);
    }
  };
  function Nl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ja(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Hd() {
  }
  function Tp(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var d = s;
        s = function() {
          var F = ga(p);
          d.call(F);
        };
      }
      var p = Vd(t, s, e, 0, null, !1, !1, "", Hd);
      return e._reactRootContainer = p, e[_n] = p.current, $r(e.nodeType === 8 ? e.parentNode : e), Ni(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var x = s;
      s = function() {
        var F = ga(C);
        x.call(F);
      };
    }
    var C = wl(e, 0, !1, null, null, !1, !1, "", Hd);
    return e._reactRootContainer = C, e[_n] = C.current, $r(e.nodeType === 8 ? e.parentNode : e), Ni(function() {
      ya(t, C, n, s);
    }), C;
  }
  function wa(e, t, n, s, l) {
    var d = n._reactRootContainer;
    if (d) {
      var p = d;
      if (typeof l == "function") {
        var x = l;
        l = function() {
          var C = ga(p);
          x.call(C);
        };
      }
      ya(t, p, e, l);
    } else p = Tp(n, t, e, l, s);
    return ga(p);
  }
  Nu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = jr(t.pendingLanes);
          n !== 0 && (Qa(t, n | 1), Yt(t, ft()), (Qe & 6) === 0 && (ir = ft() + 500, qn()));
        }
        break;
      case 13:
        Ni(function() {
          var s = Rn(e, 1);
          if (s !== null) {
            var l = Vt();
            gn(s, e, 1, l);
          }
        }), Sl(e, 1);
    }
  }, Ya = function(e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = Vt();
        gn(t, e, 134217728, n);
      }
      Sl(e, 134217728);
    }
  }, Cu = function(e) {
    if (e.tag === 13) {
      var t = si(e), n = Rn(e, t);
      if (n !== null) {
        var s = Vt();
        gn(n, e, t, s);
      }
      Sl(e, t);
    }
  }, Tu = function() {
    return et;
  }, Mu = function(e, t) {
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
              var l = Ds(s);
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
        t = n.value, t != null && Ge(e, !!n.multiple, t, !1);
    }
  }, ms = vl, yr = Ni;
  var Mp = { usingClientEntryPoint: !1, Events: [Dr, Ui, Ds, mi, kr, vl] }, qr = { findFiberByHostInstance: ki, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, bp = { bundleType: qr.bundleType, version: qr.version, rendererPackageName: qr.rendererPackageName, rendererConfig: qr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ks(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: qr.findFiberByHostInstance || Cp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Sa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Sa.isDisabled && Sa.supportsFiber) try {
      nt = Sa.inject(bp), Nt = Sa;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Mp, Jt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Nl(t)) throw Error(o(200));
    return Np(e, t, null, n);
  }, Jt.createRoot = function(e, t) {
    if (!Nl(e)) throw Error(o(299));
    var n = !1, s = "", l = Ud;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = wl(e, 1, !1, null, null, n, !1, s, l), e[_n] = t.current, $r(e.nodeType === 8 ? e.parentNode : e), new El(t);
  }, Jt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = ks(t), e = e === null ? null : e.stateNode, e;
  }, Jt.flushSync = function(e) {
    return Ni(e);
  }, Jt.hydrate = function(e, t, n) {
    if (!ja(t)) throw Error(o(200));
    return wa(null, e, t, !0, n);
  }, Jt.hydrateRoot = function(e, t, n) {
    if (!Nl(e)) throw Error(o(405));
    var s = n != null && n.hydratedSources || null, l = !1, d = "", p = Ud;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (d = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = Vd(t, null, e, 1, n ?? null, l, !1, d, p), e[_n] = t.current, $r(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new xa(t);
  }, Jt.render = function(e, t, n) {
    if (!ja(t)) throw Error(o(200));
    return wa(null, e, t, !1, n);
  }, Jt.unmountComponentAtNode = function(e) {
    if (!ja(e)) throw Error(o(40));
    return e._reactRootContainer ? (Ni(function() {
      wa(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Jt.unstable_batchedUpdates = vl, Jt.unstable_renderSubtreeIntoContainer = function(e, t, n, s) {
    if (!ja(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return wa(e, t, n, !1, s);
  }, Jt.version = "18.3.1-next-f1338f8080-20240426", Jt;
}
var qd;
function Fp() {
  if (qd) return Ml.exports;
  qd = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), Ml.exports = Ip(), Ml.exports;
}
var ef;
function Dp() {
  if (ef) return Ea;
  ef = 1;
  var r = Fp();
  return Ea.createRoot = r.createRoot, Ea.hydrateRoot = r.hydrateRoot, Ea;
}
var Bp = Dp();
const zp = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), f = { pentatonic: 15, "3nps": 17 }, h = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], y = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], j = {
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
  }, b = 0, S = E.rail, N = 42, D = 54, A = 34, V = 11, B = (b + S) / 2, z = N + (u.length - 1) * A + 30, Z = (ne) => S + ne * D, $ = (ne) => ne === 0 ? B : Z(ne) - D / 2, P = (ne) => N + ne * A;
  let K = 0;
  function W({ count: ne, cell: ae, row: oe, firstY: we, dimmed: Ae = [] }) {
    const ye = E.rail, ge = ye + ne * ae, Se = we - oe * 0.46, $e = we + oe * 5.46, Pe = (Fe) => ye + (Fe - 0.5) * ae, Be = "neck-" + ++K;
    let Ge = `<defs><linearGradient id="${Be}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${E.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Be}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${E.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${ye}" y="${Se}" width="${ne * ae}" height="${$e - Se}" rx="3" fill="url(#${Be}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Fe = 1; Fe <= ne; Fe++) {
      const Je = ye + Fe * ae, st = Fe % 12 === 0;
      Ge += `<text x="${Pe(Fe)}" y="${Se - 10}" fill="${st ? "#e7c78e" : "#afc1c9"}" font-size="${st ? 13 : 12}" font-weight="${st ? 750 : 550}" text-anchor="middle">${Fe}</text>
        <line x1="${Je}" y1="${Se}" x2="${Je}" y2="${$e}" stroke="${E.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ge += `<rect x="${ye}" y="${Se}" width="4" height="${$e - Se}" rx="1.5" fill="url(#${Be}-nut)"/>`;
    for (const Fe of E.markers.filter((Je) => Je <= ne))
      for (const Je of Fe % 12 ? [2.5] : [1.5, 3.5])
        Ge += `<circle cx="${Pe(Fe)}" cy="${we + Je * oe}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Fe, Je) => {
      const st = we + Je * oe;
      Ge += `<line x1="${ye}" x2="${ge}" y1="${st}" y2="${st}" stroke="${E.string}" stroke-width="${1 + Je * 0.32}" opacity="${Ae[Je] ? ".35" : 0.49 + Je * 0.06}"/>`;
    }), Ge;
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
    return ye + Pe < 0 && (Pe += 12), ge + Pe > f.pentatonic && (Pe -= 12), {
      strings: Ae.map((Be) => Be.map((Ge) => Ge + Pe)),
      start: ye + Pe,
      end: ge + Pe
    };
  }
  function re(ne, ae, oe) {
    const we = oe[ae], Ae = (ne + we - c % 12 + 12) % 12, ye = c + Ae - we, ge = u.map((Se, $e) => {
      const Pe = ae + (u.length - 1 - $e) * 3;
      return [Pe, Pe + 1, Pe + 2].map((Be) => {
        const Ge = Math.floor(Be / oe.length), Fe = oe[Be % oe.length];
        return ye + Fe + 12 * Ge - Se;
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
              const Pe = [ge.fret, Se.fret, $e.fret], Be = Math.min(...Pe), Ge = Math.max(...Pe);
              if (Ge - Be > 3) continue;
              const Fe = Array(u.length).fill(null);
              Fe.splice(ye, 3, ...Pe), Ae.push({ strings: Fe, low: Be, high: Ge });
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
    let we = null;
    return ve.forEach(({ string: Ae, openPC: ye, shapes: ge }) => {
      const Se = ge[ae];
      if (!Se) return;
      let $e = (ne - ye + 12) % 12;
      if ($e + Math.min(...Se.filter((Ge) => Ge !== null)) < 0 && ($e += 12), we && we.fret <= $e) return;
      const Pe = Se.map((Ge) => Ge === null ? null : $e + Ge), Be = $e > 0 && Se.at(-1) === 0 ? { fret: $e, from: Ae, to: Se.length - 1 } : null;
      we = { fret: $e, frets: Pe, barre: Be };
    }), we && { frets: we.frets, barre: we.barre };
  }
  function H(ne, { frets: ae, barre: oe }, we) {
    const Pe = [...u].reverse(), Be = ae.filter((Ve) => Ve > 0), Fe = !Be.length || Math.max(...Be) <= 4 && (ae.includes(0) || Math.min(...Be) === 1) ? 1 : Math.min(...Be), Je = (Ve) => 24 + Ve * 14, st = (Ve) => 30 + (Ve - Fe) * 18 + 18 / 2, Ot = 102;
    let at = '<svg class="chord-svg" viewBox="0 0 108 ' + (Ot + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + we + "-ote paksusta kielestä ohueen: " + ae.map((Ve) => Ve ?? "x").join(" ") + '">';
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
    targets: Ge = !1,
    muteFret: Fe = null
  } = {}) {
    const st = Z(oe) + 2, Ot = ye ? 680 : Math.ceil(st * 0.64), at = we.flatMap((ue) => ue.positions), Ve = {};
    ae.base.forEach(([ue, he]) => Ve[(ne + ue) % 12] = { deg: he, added: !1 }), ae.add.forEach(([ue, he]) => Ve[(ne + ue) % 12] = { deg: he, added: !0 });
    const it = u.map((ue, he) => !!Se && Se[he] === null), _t = !!Se && Fe !== null, I = y.filter((ue, he) => it[he]).reverse(), fe = Pe + ". " + oe + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (I.length ? " Soittamatta jäävät kielet: " + I.join(", ") + "." : "");
    let se = '<svg viewBox="0 0 ' + st + " " + z + '" style="min-width:' + Ot + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ge ? "group" : "img") + '" aria-label="' + fe + '">';
    if (se += W({
      count: oe,
      cell: D,
      row: A,
      firstY: N,
      dimmed: it.map((ue) => ue && !_t)
    }), we.forEach(({ number: ue, positions: he }) => {
      he.forEach((xe) => {
        const Oe = xe.partial ? "box-highlight box-partial" : "box-highlight";
        se += '<g class="' + Oe + '" data-box="' + ue + '" aria-hidden="true">';
        const tt = xe.strings.find((Et) => Et.length), vt = ($(tt[0]) + $(tt.at(-1))) / 2;
        se += '<text class="box-number" x="' + vt + '" y="' + (z - 2) + '">' + ue + "</text>", xe.strings.forEach((Et, Tn) => {
          if (!Et.length) return;
          const nn = $(Et[0]) - 16, Bt = $(Et.at(-1)) - $(Et[0]) + 32;
          se += '<rect class="box-band" x="' + nn + '" y="' + (P(Tn) - 14) + '" width="' + Bt + '" height="28" rx="14"/>';
        }), se += "</g>";
      });
    }), u.forEach((ue, he) => {
      const xe = P(he);
      it[he] && !_t ? se += '<text class="muted-mark" x="' + B + '" y="' + (xe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : it[he] && Fe === 0 || (se += '<line x1="' + (b + 4) + '" y1="' + xe + '" x2="' + (S - 4) + '" y2="' + xe + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), se += '<text x="7" y="' + (xe + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[he] + "</text>";
    }), Se && $e && $e.fret >= 1 && $e.fret <= oe) {
      const ue = P($e.from), he = P($e.to), xe = Math.min(ue, he) - 6, Oe = Math.max(ue, he) + 6;
      se += '<rect class="barre-indicator" x="' + ($($e.fret) - 7) + '" y="' + xe + '" width="14" height="' + (Oe - xe) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ge && (se += '<g class="fret-targets">', u.forEach((ue, he) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = xe ? y[he] + "-kieli, " + xe + ". nauha" : "vapaa " + y[he] + "-kieli", tt = xe ? D : S;
        se += '<rect class="fret-target" role="button" tabindex="0" data-string="' + he + '" data-fret="' + xe + '" data-midi="' + (ue + xe) + '" aria-label="' + Oe + '" x="' + ($(xe) - tt / 2) + '" y="' + (P(he) - A / 2) + '" width="' + tt + '" height="' + A + '" fill="transparent"/>';
      }
    }), se += "</g>"), (Be ?? []).forEach(({ string: ue, fret: he, label: xe, kind: Oe }) => {
      se += '<g class="octave-note octave-' + Oe + '">', se += '<circle cx="' + $(he) + '" cy="' + P(ue) + '" r="' + V + '"/>', se += '<text x="' + $(he) + '" y="' + (P(ue) + 3.5) + '" font-size="' + (xe.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + xe + "</text>", se += "</g>";
    }), Se && (se += '<g class="grip-notes">'), (Be ? [] : u).forEach((ue, he) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = (ue + xe) % 12;
        if (!(Oe in Ve) || Se && Se[he] !== xe || Ae && !at.some(({ strings: Bt }) => {
          const Mn = Bt[he];
          return Mn.length > 0 && xe >= Mn[0] && xe <= Mn.at(-1);
        })) continue;
        const tt = Ve[Oe], vt = tt.deg === "1", Et = tt.added ? "#f0a13c" : vt ? "#4b2fd6" : "#6d4aff", Tn = tt.added ? "#1a1430" : "#fff";
        tt.deg === ge && (se += '<circle class="focus-note" cx="' + $(xe) + '" cy="' + P(he) + '" r="14.5"/>');
        const nn = Se ? ' data-string="' + (he + 1) + '" data-fret="' + xe + '" data-degree="' + tt.deg + '"' : "";
        se += "<circle" + nn + ' cx="' + $(xe) + '" cy="' + P(he) + '" r="' + V + '" fill="' + Et + '" stroke="' + (vt ? "#fff" : "#1a1430") + '" stroke-width="' + (vt ? 2.5 : 1) + '"/>', se += '<text x="' + $(xe) + '" y="' + (P(he) + 3.5) + '" font-size="' + (tt.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Tn + '" text-anchor="middle">' + tt.deg + "</text>";
      }
    }), Se && (se += "</g>"), _t && it.forEach((ue, he) => {
      if (!ue) return;
      const xe = $(Fe), Oe = P(he);
      se += '<g class="muted-mark grip-mute" data-string="' + (he + 1) + '" data-fret="' + Fe + '">', se += '<circle cx="' + xe + '" cy="' + Oe + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', se += '<text x="' + xe + '" y="' + (Oe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', se += "</g>";
    }), se += "</svg>", se;
  }
  return {
    neckStyle: E,
    neckSurface: W,
    STRING_NAMES: k,
    CHROM: r,
    OPEN_PITCHES: u,
    PENT_MAJ: g,
    SCALES: j,
    noteName: me,
    scaleNotes: Te,
    scaleTriads: T,
    triadGrips: w,
    chordGrip: _e,
    renderChordDiagram: H,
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
globalThis.MusicMapFretboard = zp;
function Al(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function Vp(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function Kp(r) {
  const i = Vp(r), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ke = globalThis.MusicMapFretboard, Ye = (r) => (r % 12 + 12) % 12, Up = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Hp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (r, i = !1, o = !1) => (i ? Hp : Up)[Ye(r)] + (o ? Math.floor(r / 12) - 1 : ""), di = (r) => Ke.CHROM[Ye(r)], as = (r, i, o) => Ke.noteName(Ye(r), i, o);
function Wp(r, i) {
  const o = Math.floor(r / 12) - 1;
  return i[0] === "B" && Ye(r) < 2 ? o - 1 : i[0] === "C" && Ye(r) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], pu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Xf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], Gp = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Pi = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, We = (r, i) => ({ string: r, fret: i, midi: Ke.OPEN_PITCHES[r] + i });
function pr(r, i, o) {
  return [...r].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (c, f) => We(u, i + f)));
}
const qe = (r) => `${r.string}:${r.fret}`, Ai = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Zf = (r, i) => i === "maj" ? `${di(r)}-duurisointu` : i === "min" ? `${di(r)}-mollisointu` : `${di(r)}7-sointu`, os = [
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
], tf = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function qf(r, i) {
  const o = tf[i] ?? tf.E, u = Ye(r - o.root);
  return o.frets.flatMap((c, f) => c === null ? [] : [We(f, c + u)]);
}
const Ql = "writes", eh = "writeRevision", th = "writeId", nh = 2e3, $a = 2e3, Qp = 5e3;
let bi;
function Yp() {
  if (bi) return bi;
  const r = new Promise((i, o) => {
    let u = !0;
    const c = () => {
      u = !1, clearTimeout(h);
    }, f = (k) => {
      c(), o(new Error(k));
    }, h = setTimeout(() => f("Selaintietokanta ei vastannut."), $a), m = () => f("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      k.onupgradeneeded = () => {
        u ? k.result.createObjectStore(Ql) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const y = k.result;
        if (!u) {
          y.close();
          return;
        }
        c(), y.onversionchange = y.onclose = () => {
          y.close(), bi === r && (bi = void 0);
        }, i(y);
      }, k.onerror = k.onblocked = m;
    } catch {
      m();
    }
  });
  return bi = r, r.catch(() => {
    bi === r && (bi = void 0);
  }), r;
}
function ar(r) {
  try {
    const i = JSON.parse(r ?? "null"), o = i?.[eh];
    return {
      version: i?.version,
      id: i?.[th],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function Jp(r, i, o) {
  return i === void 0 ? r : { ...r, [eh]: i, [th]: o };
}
function Xp(r) {
  return r ? "revision" in r ? { last: { ...r, version: ar(r.raw ?? null).version } } : r : {};
}
function Ia(r, i) {
  return r.revision === i.revision && r.id === i.id;
}
function Dn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Ma(r, i, o, u) {
  return new Promise((c, f) => {
    const h = o - Date.now();
    if (h <= 0) {
      f(Dn());
      return;
    }
    const m = r.transaction(Ql, "readwrite", { durability: "strict" });
    let k = !0, y;
    const v = () => {
      k = !1, clearTimeout(j);
    }, g = (E) => {
      if (k) {
        v();
        try {
          m.abort();
        } catch {
        }
        f(E);
      }
    }, j = setTimeout(() => g(Dn()), h);
    m.oncomplete = () => {
      k && (v(), c(y));
    }, m.onabort = () => {
      k && (v(), f(m.error ?? Dn()));
    };
    try {
      const E = m.objectStore(Ql), b = E.get(i);
      b.onsuccess = () => {
        if (k) {
          if (Date.now() >= o) {
            g(Dn());
            return;
          }
          try {
            y = u(Xp(b.result), E);
          } catch (S) {
            g(S);
          }
        }
      };
    } catch (E) {
      g(E);
    }
  });
}
function Zp(r) {
  return { revision: r.revision, id: r.id, version: r.version, writtenAt: r.writtenAt };
}
function qp(r, i, o) {
  setTimeout(() => {
    Ma(r, i, Date.now() + $a, (u, c) => {
      u.last && Ia(u.last, o) && c.put({ ...u, last: Zp(u.last) }, i);
    }).catch(() => {
    });
  }, nh);
}
function nf(r, i) {
  if (!i) return r;
  if (r === null) return;
  const o = ar(r);
  if (!(o.revision === void 0 ? r === i.predecessor : o.revision < i.revision || o.revision === i.revision && !Ia(i, o))) return r;
  if (o.version !== i.version) return;
  const c = Date.now() - i.writtenAt;
  if (i.raw !== void 0 && c >= 0 && c <= nh) return i.raw;
}
async function ev(r, i, o, u) {
  const c = Date.now() + $a, f = crypto.randomUUID();
  let h;
  for (; !h; )
    h = await Ma(r, i, c, (k, y) => {
      const v = o(), g = ar(v);
      let j = k.last;
      if (k.intent) {
        if (!Ia(k.intent, g)) return;
        j = { ...k.intent, version: g.version, writtenAt: Date.now() };
      }
      const E = nf(v, j);
      if (E === void 0) return;
      const b = Math.max(j?.revision ?? 0, ar(E).revision ?? 0) + 1;
      if (!Number.isSafeInteger(b)) throw Dn();
      const S = { revision: b, id: f };
      return y.put({ last: j, intent: S }, i), S;
    }), h || await new Promise((k) => setTimeout(k, 25));
  let m = !1;
  try {
    const k = await Ma(r, i, c, (y, v) => {
      if (y.intent?.id !== h.id) throw Dn();
      const g = o(), j = nf(g, y.last);
      if (j === void 0) throw Dn();
      const E = ar(j);
      if ((E.revision ?? 0) >= h.revision) throw Dn();
      m = !0;
      const b = u(j, h.revision, h.id);
      if (b === void 0) {
        v.put({ last: y.last }, i);
        return;
      }
      const S = ar(b);
      if (!Ia(h, S)) throw Dn();
      const N = j !== g ? y.last?.predecessor : E.revision === void 0 ? g ?? void 0 : void 0, D = { ...h, raw: b, predecessor: N, version: S.version, writtenAt: Date.now() };
      return v.put({ last: D }, i), D;
    });
    k && qp(r, i, k);
  } catch (k) {
    throw m || Ma(r, i, Date.now() + $a, (y, v) => {
      y.intent?.id === h.id && v.put({ last: y.last }, i);
    }).catch(() => {
    }), k;
  }
}
async function tv(r, i, o, u) {
  async function c() {
    await ev(await Yp(), r, i, o);
  }
  if (!u) return c();
  const f = new AbortController();
  let h = !1, m;
  try {
    await new Promise((k, y) => {
      m = setTimeout(() => {
        y(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), f.abort();
      }, Qp), u.request(r, { signal: f.signal }, () => {
        if (!f.signal.aborted)
          return h = !0, clearTimeout(m), c().then(k, y);
      }).catch(y);
    });
  } catch (k) {
    if (clearTimeout(m), h || f.signal.aborted) throw k;
    await c();
  }
}
const ba = {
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
}, Va = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, ui = (r, i, o, u) => typeof r == "number" && Number.isFinite(r) ? Math.max(i, Math.min(o, r)) : u, Nn = (r, i, o) => i.includes(r) ? r : o;
function ls(r) {
  const i = { ...ba };
  i.mode = Nn(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, u) => o - u) : i.strings, i.strings.length || (i.strings = [...ba.strings]), i.min = Math.round(ui(r.min, 0, 24, i.min)), i.max = Math.round(ui(r.max, i.min, 24, Math.max(i.min, i.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[o] == "boolean" && (i[o] = r[o]);
  return i.check = Nn(r.check, ["class", "pitch"], i.check), i.input = Nn(r.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : i.rounds, i.root = Math.round(ui(r.root, 0, 11, i.root)), i.scale = typeof r.scale == "string" && Object.hasOwn(Ke.SCALES, r.scale) ? r.scale : i.scale, i.box = Math.round(ui(r.box, 0, 5, i.box)), i.order = Nn(r.order, ["random", "up", "down"], i.order), i.chord = Nn(r.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = Nn(r.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = Nn(r.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, u) => o - u) : i.intervals, i.intervals.length || (i.intervals = [...ba.intervals]), i.direction = Nn(r.direction, ["up", "down", "both"], i.direction), i.hints = Nn(r.hints, ["off", "always", "fade"], i.hints), i.activity = Nn(r.activity, ["play", "degree"], i.activity), i.minRms = ui(r.minRms, 1e-3, 0.15, i.minRms), i.clarity = ui(r.clarity, 0.85, 0.99, i.clarity), i.stability = ui(r.stability, 120, 800, i.stability), i.cents = ui(r.cents, 10, 45, i.cents), i.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", i;
}
function nv(r, i) {
  const o = new URLSearchParams(r), u = { ...i };
  for (const [c, f] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(c) && Object.assign(u, { [f]: o.get(c) });
  for (const [c, f] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(c) && (u[f] = Number(o.get(c)));
  o.has("kielet") && (u.strings = o.get("kielet").split(",").map((c) => Number(c) - 1)), o.has("intervallit") && (u.intervals = o.get("intervallit").split(",").map(Number));
  for (const [c, f] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(c) && (u[f] = o.get(c) === "1");
  if (o.has("toonikka")) {
    const c = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), f = c.charAt(0).toUpperCase() + c.slice(1), h = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(Ke.CHROM.indexOf(f), h.indexOf(f), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(f));
    m >= 0 && (u.root = m);
  }
  return ls(u);
}
function iv(r) {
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
const Li = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Bn = (r) => r.mode === "scale" && r.order !== "random", ih = (r) => ["note", "degree"].includes(Li(r)) ? "class" : Bn(r) ? "pitch" : r.check, Na = (r) => Li(r) === "mic", Pl = "musiikin-kartta:harjoittelu", rh = 3, Yl = () => ({ version: rh, settings: { ...ba }, stats: {}, recent: [], sessions: [] }), sh = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, dn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function rv(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => dn(r[i])) && r.correct <= r.attempts && (r.errors === void 0 || dn(r.errors)) && (r.ema === void 0 || dn(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || dn(r.emaMs));
}
function sv(r) {
  return !!r && typeof r.id == "string" && dn(r.count) && dn(r.first) && r.first <= r.count && dn(r.ms) && dn(r.at) && (r.solo === void 0 || dn(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || dn(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function rf(r) {
  if (!r) return Yl();
  const i = JSON.parse(r);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((h) => !rv(h))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((h) => !h || typeof h.id != "string" || !dn(h.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((h) => !sv(h)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = ls(i.settings ?? {}), c = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (u.hints = "off");
  const f = {
    version: rh,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([h, m]) => [h, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (f.notice = "hints-default"), dn(i.replacedAt) && (f.replacedAt = i.replacedAt), f;
}
const sf = 2500, av = 8e3, af = 0.3, us = (r) => r.ema ?? r.correct / r.attempts, cs = (r) => r.emaMs ?? r.totalMs / r.attempts;
function vu(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (cs(r) - sf) / (av - sf)));
  return us(r) * 0.65 + i * 0.35;
}
function ov(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - vu(r)) * 3;
}
class of {
  constructor(i, o) {
    this.storage = i, this.locks = o, this.refresh();
  }
  storage;
  locks;
  data = Yl();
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
      return this.storage?.getItem(Pl) ?? null;
    } catch {
      return this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.", this.saved;
    }
  }
  refresh(i = this.current()) {
    if (this.writable)
      try {
        i !== this.saved && (this.data = rf(i), this.saved = i);
      } catch {
        this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.";
      }
  }
  save(i, o) {
    if (this.writable)
      try {
        if (!this.storage) throw new Error("Ei tallennusta");
        const u = JSON.stringify(Jp(this.data, i, o));
        return this.storage.setItem(Pl, u), this.saved = u, this.warning = "", u;
      } catch {
        this.warning = "Selaintallennus ei onnistu. Tämän käynnin tulokset säilyvät vain sivun aukiolon ajan. Voit ladata varmuuskopion.";
      }
  }
  edit(i) {
    const o = (u, c, f) => {
      this.refresh(u);
      const h = i() === !1 ? void 0 : this.save(c, f);
      return this.listeners.forEach((m) => m()), h;
    };
    if (!this.storage || !this.locks && typeof window > "u") {
      o(this.current());
      return;
    }
    return tv(Pl, () => this.current(), o, this.locks).catch(() => {
      this.warning = "Selaintallennusta ei voitu vahvistaa. Tarkista harjoitustulokset ennen sivulta poistumista.", this.listeners.forEach((u) => u());
    });
  }
  settings(i, o = this.data.settings) {
    const u = Object.keys(i).filter((f) => JSON.stringify(i[f]) !== JSON.stringify(o[f])), c = Object.fromEntries(u.map((f) => [f, i[f]]));
    return this.edit(() => {
      this.data.settings = ls({ ...this.data.settings, ...c });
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
      const u = sh(i), c = this.data.stats[u] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, f = Number(i.first), h = {
        attempts: c.attempts + 1,
        correct: c.correct + f,
        errors: c.errors + i.errors,
        totalMs: c.totalMs + i.ms,
        lastSeen: i.at,
        ema: c.attempts ? us(c) + af * (f - us(c)) : f,
        emaMs: c.attempts ? cs(c) + af * (i.ms - cs(c)) : i.ms
      };
      Object.defineProperty(this.data.stats, u, { value: h, writable: !0, configurable: !0, enumerable: !0 }), this.data.recent = [...this.data.recent, i].slice(-500), this.putSession(o?.(this.data.replacedAt));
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
    const o = rf(i);
    return this.edit(() => {
      this.data = { ...o, replacedAt: Date.now() }, this.writable = !0, this.warning = "";
    });
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    return this.edit(() => {
      this.data = { ...Yl(), settings: this.data.settings, replacedAt: Date.now() }, this.writable = !0;
    });
  }
}
const lv = 4e3, lf = 12, uv = 1500;
function cv(r, i) {
  const o = r.left + r.stickyLeft, u = r.right;
  let c = 0;
  if (i.left < o ? c = i.left - o - lf : i.right > u && (c = i.right - u + lf), c === 0) return null;
  const f = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + c));
  return Math.abs(f - r.scrollLeft) < 1 ? null : f;
}
function dv(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function ah(r, i, o, { stickySelector: u, enabled: c = !0, playback: f } = {}) {
  const h = _.useRef(0), m = _.useRef(!1), k = _.useRef(""), y = _.useRef(0), v = _.useRef(f);
  _.useEffect(() => {
    const g = r.current;
    if (!g || !c) return;
    const j = () => {
      h.current = Date.now() + lv;
    }, E = () => {
      m.current = !0, j();
    }, b = () => {
      m.current && (m.current = !1, j());
    }, S = (N) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(N.key) && j();
    };
    return g.addEventListener("pointerdown", E, { passive: !0 }), g.addEventListener("touchstart", E, { passive: !0 }), g.addEventListener("wheel", j, { passive: !0 }), g.addEventListener("keydown", S), window.addEventListener("pointerup", b, { passive: !0 }), window.addEventListener("pointercancel", b, { passive: !0 }), window.addEventListener("touchend", b, { passive: !0 }), window.addEventListener("touchcancel", b, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", E), g.removeEventListener("touchstart", E), g.removeEventListener("wheel", j), g.removeEventListener("keydown", S), window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), window.removeEventListener("touchend", b), window.removeEventListener("touchcancel", b);
    };
  }, [r, c]), _.useLayoutEffect(() => {
    const g = f !== void 0 && !!f && f !== v.current;
    v.current = f, g && !m.current && (h.current = 0);
  }, [f]), _.useLayoutEffect(() => {
    f === void 0 && k.current === "" && o !== "" && Date.now() - y.current > uv && !m.current && (h.current = 0), k.current !== "" && o === "" && (y.current = Date.now()), k.current = o;
    const g = r.current;
    if (!g || !c || !o || m.current || Date.now() < h.current) return;
    const j = g.querySelector(i);
    if (!j || u && j.closest(u)) return;
    const E = g.getBoundingClientRect(), b = j.getBoundingClientRect(), S = u ? g.querySelector(u) : null, N = S && getComputedStyle(S).position === "sticky" ? S.getBoundingClientRect().width : 0, D = {
      left: E.left,
      right: E.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: N
    }, A = cv(D, b);
    if (A === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || dv(D, b);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: A, behavior: B ? "auto" : "smooth" }) : g.scrollLeft = A;
  }, [r, i, o, u, c, f]);
}
const fv = new Set(Ke.neckStyle.markers), hv = Ke.STRING_NAMES;
function Jl({ string: r }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: hv[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const oh = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), mv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function lh({ min: r, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - r + 1 }, (o, u) => {
      const c = r + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : fv.has(c) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function fi({ area: r, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: c, caption: f = "Otelauta", follow: h = "hints", playback: m }) {
  const { strings: k, min: y, max: v } = r, g = Math.max(1, y), j = Math.max(0, v - g + 1), E = _.useMemo(() => {
    if (!j) return "";
    const P = 46, K = Ke.neckStyle.rail + (g - 1) * P, W = Ke.neckSurface({ count: v, cell: P, row: P, firstY: P / 2 }), me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${K} 0 ${j * P} ${6 * P}" preserveAspectRatio="none">${W}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(me)}")`;
  }, [g, j, v]), b = { "--cols": j, "--neck-surface": E }, [S, N] = _.useState({ string: Math.min(...k), fret: y }), D = _.useRef(null), A = new Map(i.map((P) => [qe(P), P])), V = i.map((P) => `${qe(P)}${P.kind}`).join(",");
  _.useEffect(() => {
    if (h !== "hints") return;
    const P = D.current, K = P?.querySelector(".target, .anchor");
    P && K && !K.matches("th.open-fret") && (P.scrollLeft += K.getBoundingClientRect().left - P.getBoundingClientRect().left - P.clientWidth / 2 + K.clientWidth / 2);
  }, [V, h]), _.useEffect(() => {
    h === "playing" && D.current && (D.current.scrollLeft = 0);
  }, [h, y, v]);
  const B = i.find((P) => P.kind === "playing");
  ah(D, ".playing", B ? qe(B) : "", { stickySelector: "tbody th", enabled: h === "playing", playback: m });
  const [z, Z] = _.useState({ left: !1, right: !1 });
  _.useEffect(() => {
    const P = D.current;
    if (!P) return;
    const K = () => {
      const me = P.scrollLeft > 2, Te = P.scrollLeft + P.clientWidth < P.scrollWidth - 2;
      Z((X) => X.left === me && X.right === Te ? X : { left: me, right: Te });
    };
    K(), P.addEventListener("scroll", K, { passive: !0 });
    const W = typeof ResizeObserver > "u" ? null : new ResizeObserver(K);
    return W?.observe(P), () => {
      P.removeEventListener("scroll", K), W?.disconnect();
    };
  }, [V, y, v]);
  const $ = k.includes(S.string) && S.fret >= y && S.fret <= v ? S : { string: Math.min(...k), fret: y };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (z.left ? " more-left" : "") + (z.right ? " more-right" : ""), children: [
    (z.left || z.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      z.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      z.left && z.right ? "molemmilla puolilla" : z.right ? "oikealla" : "vasemmalla",
      z.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: D, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: b, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        f,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(lh, { min: g, max: v }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((P, K) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(K) ? "" : "unused", style: oh(K), children: [
        y > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${tn[K]}${o.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(Jl, { string: K }),
          o.includes(K) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        pr([K], y, v).map((W) => {
          const me = A.get(qe(W)), Te = `${tn[K]}-kieli, ${Pi(W.fret)}`, X = W.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(X, { scope: W.fret === 0 ? "row" : void 0, className: `${W.fret === 0 ? "open-fret " : ""}${me ? me.kind === "answer" ? "target" : me.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": K,
              "data-fret": W.fret,
              tabIndex: $.string === K && $.fret === W.fret ? 0 : -1,
              onFocus: () => N(W),
              onKeyDown: (re) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(re.key)) return;
                re.preventDefault();
                const U = [...k].sort((le, J) => le - J), de = U.indexOf(K), ce = re.key === "ArrowUp" ? U[Math.max(0, de - 1)] : re.key === "ArrowDown" ? U[Math.min(U.length - 1, de + 1)] : K, Q = re.key === "Home" ? y : re.key === "End" ? v : Math.max(y, Math.min(v, W.fret + (re.key === "ArrowRight" ? 1 : re.key === "ArrowLeft" ? -1 : 0)));
                re.currentTarget.closest("table")?.querySelector(`button[data-string="${ce}"][data-fret="${Q}"]`)?.focus();
              },
              disabled: u || !k.includes(K),
              "aria-label": Te + (me ? `, ${mv[me.kind]}${me.label ? " " + me.label : ""}` : ""),
              onClick: () => c?.(W),
              children: [
                W.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(Jl, { string: K }),
                  o.includes(K) && " ×"
                ] }),
                me ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: me.label || "●" }) : null
              ]
            }
          ) }, W.fret);
        })
      ] }, K)) })
    ] }) })
  ] });
}
function pv({ area: r, stats: i, input: o, check: u, flats: c }) {
  const { strings: f, min: h, max: m } = r, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - h + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(lh, { min: h, max: m }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((y, v) => /* @__PURE__ */ a.jsxs("tr", { className: f.includes(v) ? "" : "unused", style: oh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${tn[v]}`, children: /* @__PURE__ */ a.jsx(Jl, { string: v }) }),
      pr([v], h, m).map((g) => {
        const j = Object.hasOwn(i, k + qe(g)) ? i[k + qe(g)] : void 0, E = vu(j), b = E === null ? "unseen" : j.attempts < 3 ? "few" : E >= 0.8 ? "strong" : E >= 0.5 ? "growing" : "weak", S = `${tn[v]}-kieli, ${Pi(g.fret)}, ${ze(g.midi, c)}`, N = j ? `${Math.round(E * 100)} %, ${j.correct}/${j.attempts} heti oikein, viime aikoina ${Math.round(us(j) * 100)} % ja ${(cs(j) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${b}`, title: `${S}: ${N}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: E === null ? "·" : j.attempts < 3 ? "?" : Math.round(E * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            S,
            ": ",
            N
          ] })
        ] }, g.fret);
      })
    ] }, v)) })
  ] }) });
}
const vv = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Ka = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Ai[r.mode === "caged" ? "maj" : r.chord].tones, uh = (r) => Ke.fingeringBoxes(r.root, Ke.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Ri(r) {
  if (r.mode === "caged") {
    const i = qf(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = uh(r);
    return { strings: r.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function kv(r) {
  const i = Ri(r);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function fs(r) {
  const i = Ri(r), o = pr(i.strings, i.min, i.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((f) => r.accidentals || ![1, 3, 6, 8, 10].includes(Ye(f.midi)));
  if (r.mode === "caged") {
    const f = new Set(qf(r.root, r.shape).map(qe));
    return o.filter((h) => f.has(qe(h)));
  }
  if (r.mode === "interval") return o;
  const u = o.filter((f) => Ka(r).some(([h]) => Ye(f.midi - r.root) === h));
  if (r.mode !== "scale" || !r.box) return u;
  const c = uh(r);
  return u.filter((f) => {
    const h = c.strings[f.string];
    return h.length > 0 && f.fret >= h[0] && f.fret <= h.at(-1);
  });
}
function ch(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((u) => r.intervals.map((c) => ({
    iv: c,
    direction: u,
    pairs: i.flatMap((f) => i.filter((h) => h.midi === f.midi + (u === "down" ? -c : c)).map((h) => ({ reference: f, target: h })))
  }))).filter((u) => u.pairs.length);
}
function yv(r) {
  const i = Ka(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(r.chordTone));
}
function Xl(r) {
  const i = fs(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = yv(r).filter(([c]) => !i.some((f) => Ye(f.midi - r.root) === c));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, c]) => c + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !ch(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Bn(r) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function gv(r, i) {
  const o = [...new Map([...i].sort((u, c) => u.midi - c.midi || u.string - c.string).map((u) => [u.midi, u])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function dh(r) {
  return Bn(r) ? new Set(fs(r).map((i) => i.midi)).size : r.rounds;
}
function xv(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function sr(r, i, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((h, m) => h + m, 0), c = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return r[Math.floor(c * r.length)];
  let f = c * u;
  for (let h = 0; h < r.length; h++)
    if (f -= i[h], f < 0) return r[h];
  return r.at(-1);
}
const uf = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function _i(r, i) {
  const o = r.filter((u) => !i(u));
  return o.length ? o : r;
}
function jv(r, i, o = {}, u, c = Math.random) {
  const f = Xl(r);
  if (f) throw new Error(f);
  const h = ih(r), m = Li(r), k = h === "pitch", y = ($) => r.weak ? ov(o[sh({ input: m, check: h, hint: !1, item: $ })]) : 1, v = ($) => sr($, $.map(() => 1), c), g = fs(r), j = { check: h, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const $ = _i(g, (W) => !!u && qe(W) === qe(u.position)), P = sr($, $.map((W) => y(`notes:${qe(W)}`)), c), K = ze(P.midi, r.flats, k);
    return {
      ...j,
      position: P,
      midi: P.midi,
      name: K,
      item: `notes:${qe(P)}`,
      prompt: `Etsi ${K} ${pu[P.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const $ = (me) => `ear-note:${Ye(me.midi)}${r.reference ? ":ref" : ""}`, P = _i(g, (me) => !!u && Ye(me.midi) === Ye(u.midi)), K = sr(P, P.map((me) => y($(me))), c), W = r.reference ? 57 + 12 * Math.round((K.midi - 57) / 12) : void 0;
    return {
      ...j,
      position: K,
      midi: K.midi,
      name: ze(K.midi, r.flats),
      item: $(K),
      choices: "note",
      reference: W,
      sound: W === void 0 ? [K.midi] : [W, K.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const $ = _i(g, (K) => !!u && K.midi === u.midi), P = sr($, $.map((K) => y(`repeat:${K.midi}`)), c);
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
    const $ = _i(ch(r, g), (W) => u?.interval === W.iv && u?.direction === W.direction), P = sr($, $.map((W) => y(`interval:${W.iv}:${W.direction}`)), c), K = v(_i(P.pairs, (W) => u?.reference === W.reference.midi));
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
  const E = Ka(r);
  let b, S = 0;
  if (Bn(r)) {
    const $ = gv(r, g);
    S = $.length, b = $[i % $.length];
  } else {
    const $ = E.filter(([W]) => g.some((me) => Ye(me.midi - r.root) === W)), P = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [E[i % E.length]] : E.filter(([, W]) => W.endsWith(r.chordTone)) : _i($, ([W]) => u?.interval === W), [K] = sr(P, P.map(([W]) => y(uf(r, W))), c);
    b = v(_i(g.filter((W) => Ye(W.midi - r.root) === K), (W) => !!u && qe(W) === qe(u.position)));
  }
  const N = Ye(b.midi - r.root), D = E.find(([$]) => $ === N)[1], A = as(r.root, N, D), V = k ? A + Wp(b.midi, A) : A, B = r.mode === "scale" ? `${di(r.root)}-${Ke.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${di(r.root)}-duurisointu, ${r.shape}-muoto` : Zf(r.root, r.chord), z = r.mode !== "caged" && r.activity === "degree", Z = z ? `${B}: mikä aste on ${A}?` : S ? `${B} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % S + 1}/${S}: ${D}. aste (${V}).` : `${B}: etsi ${D}. aste${k ? ` (${V})` : ""}.`;
  return {
    ...j,
    position: b,
    midi: b.midi,
    name: V,
    item: uf(r, N),
    prompt: Z,
    degree: D,
    interval: N,
    choices: z ? "degree" : "position"
  };
}
function Zl(r, i, o) {
  return Number.isInteger(i) && (o === "class" ? Ye(r) === Ye(i) : r === i);
}
function fh(r, i, o) {
  return Zl(i.midi, o.midi, i.check) ? r.mode === "notes" ? o.string === i.position.string : vv(r) ? fs(r).some((u) => qe(u) === qe(o)) : !0 : !1;
}
function wv(r, i) {
  const o = Ri(r);
  return pr(o.strings, o.min, o.max).filter((u) => fh(r, i, u));
}
const Rt = (r, i, o) => ({ ...r, label: i, kind: o }), Sv = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function Ev(r, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, c = Ri(r), f = pr(c.strings, c.min, c.max), h = wv(r, i);
  if (r.mode === "notes") {
    if (u) return { marks: h.map((D) => Rt(D, i.name, "answer")), text: `${i.name} on ${Xf[i.position.string]}: ${Pi(i.position.fret)}.` };
    const S = f.find((D) => D.string === i.position.string), N = ze(S.midi, r.flats);
    return {
      marks: [Rt(S, N, "anchor")],
      text: `Apupiste: ${Gp[S.string]} ${S.fret === 0 ? "vapaa sävel" : S.fret + ". nauhan sävel"} on ${N}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return u ? { marks: [Rt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Rt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${Pi(i.position.fret)}.` };
  if (r.mode === "repeat")
    return u ? { marks: h.map((S) => Rt(S, ze(S.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${pu[i.position.string]}.` };
  if (r.mode === "interval") {
    const S = ze(i.reference, r.flats, !0), N = f.filter((D) => D.midi === i.reference).map((D) => Rt(D, S, "anchor"));
    return u ? {
      marks: [...N, ...h.map((D) => Rt(D, ze(D.midi, r.flats, !0), "answer"))],
      text: `${Sv(os[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${S} → ${i.name}.`
    } : { marks: N, text: `Alkusävel ${S} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = fs(r), k = Ka(r), y = (S) => k.find(([N]) => N === Ye(S.midi - r.root))?.[1] ?? "", v = as(r.root, i.interval, i.degree), g = m.filter((S) => Ye(S.midi - r.root) === 0), j = (S) => h.some((N) => qe(N) === qe(S)), E = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return u ? { marks: m.map((S) => Rt(S, y(S), j(S) ? "answer" : "shape")), text: E } : { marks: m.map((S) => Rt(S, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const b = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const S = m.filter((N) => Ye(N.midi) === Ye(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : g).map((N) => Rt(N, "1", "anchor")), ...S.map((N) => Rt(N, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: S.map((N) => Rt(N, v, "shape")), text: `Katso ${b} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((N) => Rt(N, "1", "anchor")), ...S.map((N) => Rt(N, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...g.filter((S) => !j(S)).map((S) => Rt(S, "1", "anchor")), ...h.map((S) => Rt(S, i.degree, "answer"))], text: E } : i.interval === 0 ? { marks: [], text: `1. aste on ${b} perussävel ${di(r.root)}.` } : { marks: g.map((S) => Rt(S, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class Nv {
  constructor(i, o, u, c = () => performance.now(), f = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = c, this.random = f, this.total = dh(i);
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
      this.question = jv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = xv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
    if (!(o === "degree" ? i === f.interval : o === "note" ? Zl(f.midi, i, "class") : o === "board" ? !!u && fh(this.settings, f, u) : Zl(f.midi, i, f.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = o === "board" ? u : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${qe(m)}` : f.item,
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
    return m ? k.position = qe(m) : this.settings.mode === "notes" && (k.position = qe(f.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function ql(r) {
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
const eu = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], ur = (r) => eu.find(([i]) => i === r)?.[1] ?? r;
function Kt({ label: r, children: i }) {
  const o = _.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: r }),
    _.cloneElement(i, { id: o })
  ] });
}
function cf({ legend: r, name: i, value: o, options: u, onChange: c, disabled: f }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: f, children: [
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
function df(r) {
  const i = Ri(r), o = dh(r), u = Li(r), c = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", f = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, h = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${Va[r.hints].title} · ${c} · ${Bn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${f}${h}`;
}
function ff({ s: r, change: i, locked: o, problem: u }) {
  const c = _.useId(), f = (v, g) => i({ ...r, [v]: g }), h = Ri(r), m = Li(r) === "note" || Li(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), y = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: r.mode, onChange: (v) => f("mode", v.target.value), children: eu.map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: eu.find(([v]) => v === r.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: r.root, onChange: (v) => f("root", Number(v.target.value)), children: Ke.CHROM.map((v, g) => /* @__PURE__ */ a.jsx("option", { value: g, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: r.scale, onChange: (v) => f("scale", v.target.value), children: Object.entries(Ke.SCALES).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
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
        /* @__PURE__ */ a.jsx(Kt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: r.chord, onChange: (v) => f("chord", v.target.value), children: Object.entries(Ai).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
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
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (g) => f("intervals", g.target.checked ? [...r.intervals, v] : r.intervals.filter((j) => j !== v)) }),
        os[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Kt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: r.direction, onChange: (v) => f("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      cf,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: r.hints,
        onChange: (v) => f("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Va[v] }))
      }
    ),
    m ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(cf, { legend: "Vastaustapa", name: `${c}-input`, value: r.input, onChange: (v) => f("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: r.rounds, disabled: Bn(r), onChange: (v) => f("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ a.jsx(Kt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Bn(r) ? "pitch" : r.check, disabled: Bn(r), onChange: (v) => f("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(r.flats), onChange: (v) => f("flats", v.target.value === "true"), children: [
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
          /* @__PURE__ */ a.jsx(Kt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => f("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Kt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => f("max", Number(v.target.value)) }) })
        ] })
      ] }),
      h.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: tn.map((v, g) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.strings.includes(g), onChange: (j) => f("strings", j.target.checked ? [...r.strings, g] : r.strings.filter((E) => E !== g)) }),
          g + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        y && /* @__PURE__ */ a.jsxs("label", { children: [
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
const hf = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function Cv(r) {
  return r && Object.hasOwn(hf, r) ? hf[r] : null;
}
const Tv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function Mv({ onSelect: r }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: Tv.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(i.id), children: [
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
function bv({ onBack: r, onNotes: i }) {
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
const _v = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, tu = 100, hh = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function ku(r) {
  if (r === null || r.trim() === "") return tu;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : tu;
}
function Av() {
  try {
    return ku(localStorage.getItem(hh));
  } catch {
    return tu;
  }
}
function Pv(r) {
  try {
    localStorage.setItem(hh, String(ku(String(r))));
  } catch {
  }
}
function Ll(r, i, o = !0) {
  return o ? _v[r] * ku(String(i)) / 100 : 0;
}
function mh(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const ph = 0.12, Lv = 2e3, vh = 3, mf = 1e-3, Rv = ph, pf = 1500, Ov = 4e3;
function kh(r) {
  return r.readyState >= vh && !r.seeking;
}
function yh(r) {
  return r.every(kh);
}
function $v(r) {
  let i = 0;
  for (const o of r)
    if (!kh(o))
      try {
        const u = o.play();
        o.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function Iv(r, i, o, u = {
  set: (c, f) => setTimeout(c, f),
  clear: (c) => clearTimeout(c)
}) {
  return new Promise((c) => {
    const f = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let h = !1, m = null;
    const k = u.set(() => y("aikakatkaisu"), i);
    function y(j) {
      if (!h) {
        h = !0, u.clear(k), m !== null && u.clear(m);
        for (const E of r) for (const b of f) E.removeEventListener(b, v);
        c(j);
      }
    }
    function v() {
      o() ? y("ohitettu") : r.some((j) => j.error) ? y("virhe") : yh(r) && y("valmis");
    }
    const g = () => {
      v(), h || (m = u.set(g, 50));
    };
    for (const j of r) for (const E of f) j.addEventListener(E, v);
    v(), h || (m = u.set(g, 50));
  });
}
function Fv(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= ph || r.seeking || r.readyState < vh ? !1 : r.msSinceLastFix >= Lv;
}
const Dv = 1.5, Bv = 0.4, zv = 0.5;
let nu = null, Vv = null;
function Kv(r) {
  return nu !== null ? nu : (Vv ??= mh()) ? 0 : Bv;
}
class gh {
  constructor(i = Kv()) {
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
  align(i, o, u = !1, c = performance.now(), f = mf) {
    if (o.readyState < 1 || i.readyState < 1 || !u && (o.paused || i.paused) || !u && c < this.holdUntil) return !1;
    const h = o.currentTime - i.currentTime, m = Math.abs(h), k = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, y = this.lastFix.get(o);
    if (!Fv({
      drift: m,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: y === void 0 ? 1 / 0 : c - y
    }, u)) return !1;
    const v = !i.paused;
    !u && v && y !== void 0 && (this.latency = Math.min(Dv, Math.max(0, this.latency - zv * h)), nu = this.latency);
    let g = i.currentTime + (v ? this.latency : 0);
    if (Number.isFinite(o.duration) && (g = Math.min(g, Math.max(0, o.duration - 0.05))), Math.abs(o.currentTime - g) < Math.max(f, mf)) return !1;
    try {
      o.currentTime = g;
    } catch {
      return !1;
    }
    return v ? this.lastFix.set(o, c) : this.lastFix.delete(o), !0;
  }
}
function Uv(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function Hv(r = Uv(), i = () => mh()) {
  return r ? "webaudio" : i() ? "element" : "webaudio";
}
function Wv(r = globalThis.navigator) {
  const i = r?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const Gv = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class Qv {
  constructor(i = Gv, o = globalThis.navigator) {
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
        Wv(this.nav);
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
const Yv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Jv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function vf(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function xh() {
  const r = _.useRef(null), i = _.useRef(null), [o, u] = _.useState(!1), [c, f] = _.useState(!1), [h, m] = _.useState(!1), [k, y] = _.useState(0), [v, g] = _.useState(0), [j, E] = _.useState(""), b = _.useRef(new gh());
  function S(B = !1) {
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
      E(""), z.muted = !c, z.volume = 0.55, B.volume = 0.75, S(!0);
      try {
        await Promise.all(c ? [B.play(), z.play()] : [B.play()]), S(), u(!0);
      } catch {
        N(), E("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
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
      y(B);
    }
  }
  function V(B) {
    const z = r.current, Z = i.current;
    if (f(B), !!Z) {
      if (Z.muted = !B, !B) {
        Z.pause();
        return;
      }
      !z || !o || (S(!0), Z.play().catch(() => E("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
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
        vf(k),
        " / ",
        vf(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: Yv,
        loop: h,
        onLoadedMetadata: (B) => g(B.currentTarget.duration),
        onTimeUpdate: (B) => {
          y(B.currentTarget.currentTime), B.currentTarget.paused || S();
        },
        onEnded: () => {
          r.current?.loop || (i.current?.pause(), u(!1), y(v));
        },
        onPause: () => {
          i.current?.pause(), u(!1);
        },
        onError: () => E("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: Jv,
        muted: !0,
        loop: h,
        onLoadedMetadata: () => {
          const B = r.current, z = i.current;
          B?.duration && z?.duration && Math.abs(B.duration - z.duration) > 0.15 && E("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => E("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    j && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: j }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Xv = /audio\s*session|category/i, Zv = /fully active|not active|inactive|focus|detached/i;
function jh(r, i = globalThis.navigator) {
  const o = r;
  if (o?.name !== "InvalidStateError" || !wh(i)) return !1;
  const u = typeof o.message == "string" ? o.message : "";
  return Xv.test(u) ? !0 : !Zv.test(u);
}
function wh(r) {
  return r?.audioSession;
}
function iu(r, i) {
  try {
    return r.type = i, !0;
  } catch {
    return !1;
  }
}
function Sh(r) {
  try {
    return r.type;
  } catch {
    return "";
  }
}
let Fa = null;
function kf(r) {
  r.ended || (r.ended = !0, Fa === r && (Fa = null), r.page?.removeEventListener?.("pagehide", r.leave), Sh(r.session) === r.expected && iu(r.session, !r.previous || r.previous === "play-and-record" ? "auto" : r.previous));
}
function qv(r = globalThis.navigator, i = globalThis) {
  const o = wh(r);
  if (!o) {
    let h = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      h = !0;
    }, get released() {
      return h;
    } };
  }
  let u = Fa;
  if (!u || u.ended || u.session !== o) {
    const h = { session: o, page: i, previous: Sh(o), expected: "", holders: 0, ended: !1, leave: () => kf(h) };
    i?.addEventListener?.("pagehide", h.leave), u = Fa = h;
  }
  const c = u;
  c.holders++, iu(o, "auto") && (c.expected = "auto");
  let f = !1;
  return {
    retryWithPlayAndRecord: () => f || c.ended || !iu(o, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      f || (f = !0, !c.ended && --c.holders <= 0 && kf(c));
    },
    get released() {
      return f || c.ended;
    }
  };
}
const ek = 4e3;
class Rl extends Error {
  name = "MicSetupError";
}
async function tk(r, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Rl("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, u = qv();
  let c;
  try {
    c = await nk(o, u);
  } catch (h) {
    throw u.release(), h;
  }
  if (u.released)
    throw c.getTracks().forEach((h) => h.stop()), new Rl("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let f;
  try {
    if (f = i ? i() : new AudioContext(), f.state !== "running") {
      let v;
      await Promise.race([
        f.resume(),
        new Promise((g, j) => {
          v = setTimeout(() => j(new Rl("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), ek);
        })
      ]).finally(() => clearTimeout(v));
    }
    const h = f.createMediaStreamSource(c), m = f, k = c.getAudioTracks?.()[0] ?? c.getTracks()[0], y = k?.getSettings?.() ?? {};
    return {
      context: f,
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
    throw c.getTracks().forEach((m) => m.stop()), i || await f?.close().catch(() => {
    }), u.release(), h;
  }
}
async function nk(r, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(r);
  } catch (o) {
    if (!jh(o) || !i.retryWithPlayAndRecord()) throw o;
    return navigator.mediaDevices.getUserMedia(r);
  }
}
async function ik() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Ol, yf;
function rk() {
  if (yf) return Ol;
  yf = 1;
  function r(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var o = new Array(this.size * 2), u = 0; u < o.length; u += 2) {
      const y = Math.PI * u / this.size;
      o[u] = Math.cos(y), o[u + 1] = -Math.sin(y);
    }
    this.table = o;
    for (var c = 0, f = 1; this.size > f; f <<= 1)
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
  return Ol = r, r.prototype.fromComplexArray = function(o, u) {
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
    var o = this._out, u = this._csize, c = this._width, f = 1 << c, h = u / f << 1, m, k, y = this._bitrev;
    if (h === 4)
      for (m = 0, k = 0; m < u; m += h, k++) {
        const N = y[k];
        this._singleTransform2(m, N, f);
      }
    else
      for (m = 0, k = 0; m < u; m += h, k++) {
        const N = y[k];
        this._singleTransform4(m, N, f);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      h = u / f << 1;
      var j = h >>> 2;
      for (m = 0; m < u; m += h)
        for (var E = m + j, b = m, S = 0; b < E; b += 2, S += f) {
          const N = b, D = N + j, A = D + j, V = A + j, B = o[N], z = o[N + 1], Z = o[D], $ = o[D + 1], P = o[A], K = o[A + 1], W = o[V], me = o[V + 1], Te = B, X = z, re = g[S], U = v * g[S + 1], de = Z * re - $ * U, ce = Z * U + $ * re, Q = g[2 * S], le = v * g[2 * S + 1], J = P * Q - K * le, T = P * le + K * Q, w = g[3 * S], ee = v * g[3 * S + 1], ve = W * w - me * ee, _e = W * ee + me * w, H = Te + J, ie = X + T, be = Te - J, De = X - T, ne = de + ve, ae = ce + _e, oe = v * (de - ve), we = v * (ce - _e), Ae = H + ne, ye = ie + ae, ge = H - ne, Se = ie - ae, $e = be + we, Pe = De - oe, Be = be - we, Ge = De + oe;
          o[N] = Ae, o[N + 1] = ye, o[D] = $e, o[D + 1] = Pe, o[A] = ge, o[A + 1] = Se, o[V] = Be, o[V + 1] = Ge;
        }
    }
  }, r.prototype._singleTransform2 = function(o, u, c) {
    const f = this._out, h = this._data, m = h[u], k = h[u + 1], y = h[u + c], v = h[u + c + 1], g = m + y, j = k + v, E = m - y, b = k - v;
    f[o] = g, f[o + 1] = j, f[o + 2] = E, f[o + 3] = b;
  }, r.prototype._singleTransform4 = function(o, u, c) {
    const f = this._out, h = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, v = h[u], g = h[u + 1], j = h[u + c], E = h[u + c + 1], b = h[u + k], S = h[u + k + 1], N = h[u + y], D = h[u + y + 1], A = v + b, V = g + S, B = v - b, z = g - S, Z = j + N, $ = E + D, P = m * (j - N), K = m * (E - D), W = A + Z, me = V + $, Te = B + K, X = z - P, re = A - Z, U = V - $, de = B - K, ce = z + P;
    f[o] = W, f[o + 1] = me, f[o + 2] = Te, f[o + 3] = X, f[o + 4] = re, f[o + 5] = U, f[o + 6] = de, f[o + 7] = ce;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, c = this._width, f = 1 << c, h = u / f << 1, m, k, y = this._bitrev;
    if (h === 4)
      for (m = 0, k = 0; m < u; m += h, k++) {
        const xe = y[k];
        this._singleRealTransform2(m, xe >>> 1, f >>> 1);
      }
    else
      for (m = 0, k = 0; m < u; m += h, k++) {
        const xe = y[k];
        this._singleRealTransform4(m, xe >>> 1, f >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      h = u / f << 1;
      var j = h >>> 1, E = j >>> 1, b = E >>> 1;
      for (m = 0; m < u; m += h)
        for (var S = 0, N = 0; S <= b; S += 2, N += f) {
          var D = m + S, A = D + E, V = A + E, B = V + E, z = o[D], Z = o[D + 1], $ = o[A], P = o[A + 1], K = o[V], W = o[V + 1], me = o[B], Te = o[B + 1], X = z, re = Z, U = g[N], de = v * g[N + 1], ce = $ * U - P * de, Q = $ * de + P * U, le = g[2 * N], J = v * g[2 * N + 1], T = K * le - W * J, w = K * J + W * le, ee = g[3 * N], ve = v * g[3 * N + 1], _e = me * ee - Te * ve, H = me * ve + Te * ee, ie = X + T, be = re + w, De = X - T, ne = re - w, ae = ce + _e, oe = Q + H, we = v * (ce - _e), Ae = v * (Q - H), ye = ie + ae, ge = be + oe, Se = De + Ae, $e = ne - we;
          if (o[D] = ye, o[D + 1] = ge, o[A] = Se, o[A + 1] = $e, S === 0) {
            var Pe = ie - ae, Be = be - oe;
            o[V] = Pe, o[V + 1] = Be;
            continue;
          }
          if (S !== b) {
            var Ge = De, Fe = -ne, Je = ie, st = -be, Ot = -v * Ae, at = -v * we, Ve = -v * oe, it = -v * ae, _t = Ge + Ot, I = Fe + at, fe = Je + it, se = st - Ve, ue = m + E - S, he = m + j - S;
            o[ue] = _t, o[ue + 1] = I, o[he] = fe, o[he + 1] = se;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, u, c) {
    const f = this._out, h = this._data, m = h[u], k = h[u + c], y = m + k, v = m - k;
    f[o] = y, f[o + 1] = 0, f[o + 2] = v, f[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, u, c) {
    const f = this._out, h = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, v = h[u], g = h[u + c], j = h[u + k], E = h[u + y], b = v + j, S = v - j, N = g + E, D = m * (g - E), A = b + N, V = S, B = -D, z = b - N, Z = S, $ = D;
    f[o] = A, f[o + 1] = 0, f[o + 2] = V, f[o + 3] = B, f[o + 4] = z, f[o + 5] = 0, f[o + 6] = Z, f[o + 7] = $;
  }, Ol;
}
var sk = rk();
const ak = /* @__PURE__ */ Ap(sk);
class ns {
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
    return new ns(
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
    return new ns(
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
    return new ns(i, (o) => Array(o));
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
    this._inputLength = i, this._fft = new ak(uk(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function ok(r) {
  const i = [];
  let o = !1, u = -1 / 0, c = -1;
  for (let f = 1; f < r.length - 1; f++)
    r[f - 1] <= 0 && r[f] > 0 ? (o = !0, c = f, u = r[f]) : r[f - 1] > 0 && r[f] <= 0 ? (o = !1, c !== -1 && i.push(c)) : o && r[f] > u && (u = r[f], c = f);
  return i;
}
function lk(r, i) {
  const [o, u, c] = [r - 1, r, r + 1], [f, h, m] = [i[o], i[u], i[c]], k = f / 2 - h + m / 2, y = -(f / 2) * (u + c) + h * (o + c) - m / 2 * (o + u), v = f * u * c / 2 - h * o * c + m * o * u / 2, g = -y / (2 * k), j = k * g * g + y * g + v;
  return [g, j];
}
class is {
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
    return new is(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new is(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new is(i, (o) => Array(o));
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
    this._autocorrelator = new ns(i, o), this._nsdfBuffer = o(i);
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
    const u = ok(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const c = Math.max(...u.map((k) => this._nsdfBuffer[k])), f = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * c
    ), [h, m] = lk(
      // @ts-expect-error resultIndex is guaranteed to be defined
      f,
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
function uk(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function ck(r) {
  const i = r * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const dk = 0.05, fk = 1.5;
class hk {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, c = ck(u.sampleRate), f = Math.max(1, Math.min(2, i.channelCount ?? 1));
    f > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(f), i.source.connect(this.splitter));
    for (let h = 0; h < (this.splitter ? f : 1); h++) {
      const m = u.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, h) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(u.sampleRate * dk))), this.detector = is.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new mk();
  onset = new pk();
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
      minFreq: h = 70,
      maxFreq: m = 1450,
      onFrame: k,
      onStableNote: y
    } = this.opts, v = this.analysers.map(($, P) => ($.getFloatTimeDomainData(this.buffers[P]), gf(this.buffers[P], this.buffers[P].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * fk && (this.channel = g);
    const j = this.buffers[this.channel], E = v[this.channel], b = vk(j, j.length - this.shortLength), S = { rms: E, peak: b, channel: this.channel, levels: v }, N = E < u, D = this.onset.feed(E, i, u);
    if (N && gf(j, 0) < u) {
      this.gate.feed(null, i, c, !0, !1), k?.({ ...S, status: "silent" });
      return;
    }
    const [A, V] = this.detector.findPitch(j, this.mic.context.sampleRate);
    if (!isFinite(A) || V < o) {
      this.gate.feed(null, i, c, N, D), k?.({ ...S, status: N ? "silent" : "unclear", clarity: isFinite(V) ? V : 0 });
      return;
    }
    if (A < h || A > m) {
      this.gate.feed(null, i, c, N, D), k?.({ ...S, status: "out-of-range", frequency: A, clarity: V });
      return;
    }
    const { midi: B, cents: z } = Kp(A);
    if (Math.abs(z) > f) {
      this.gate.feed(null, i, c, N, D), k?.({ ...S, status: "off-pitch", frequency: A, clarity: V, midi: B, cents: z });
      return;
    }
    k?.({ ...S, status: "pitch", frequency: A, clarity: V, midi: B, cents: z });
    const Z = this.gate.feed(B, i, c, N, D);
    Z !== null && y?.({ midi: B, frequency: A, cents: z, clarity: V, timestamp: i, heldMs: Z.heldMs });
  }
}
class mk {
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
    const h = o - this.current.since;
    return h < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: h });
  }
}
class pk {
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
function gf(r, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let c = o; c < r.length; c++) u += r[c] * r[c];
  return Math.sqrt(u / Math.max(1, r.length - o));
}
function vk(r, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < r.length; u++) {
    const c = Math.abs(r[u]);
    c > o && (o = c);
  }
  return o;
}
const mr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let or;
function Eh() {
  return (!or || or.state === "closed") && (or = new AudioContext()), or;
}
function kk() {
  const r = or;
  or = void 0, r?.close().catch(() => {
  });
}
const Nh = (r) => r instanceof Error ? r.name : "";
function yk(r) {
  const i = Nh(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : jh(r) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class gk {
  constructor(i = (o) => tk(o, Eh)) {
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
    let f, h = !1;
    try {
      f = await this.opener(i || void 0);
    } catch (m) {
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Nh(m))) throw m;
      f = await this.opener(void 0), h = !0;
    }
    if (c !== this.generation)
      return f.stop(), null;
    this.mic = f;
    try {
      this.loop = new hk(f, { ...o });
      const m = () => {
        this.mic === f && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return f.stream.getTracks().forEach((y) => y.addEventListener("ended", m, { once: !0, signal: k.signal })), f.context.addEventListener?.("statechange", () => {
        f.context.state !== "running" && m();
      }, { signal: k.signal }), this.loop.start(), { label: f.label, deviceId: f.deviceId, channels: f.channelCount, sampleRate: f.context.sampleRate, fallback: h };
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
function Ch(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const xf = (r) => Math.max(0, Math.min(1, (mr(r) + 60) / 60));
function xk(r) {
  const i = [...r].sort((u, c) => u - c), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function $l(r) {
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
function Ua(r) {
  const i = r instanceof Error ? r.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class hs {
  constructor(i = Eh) {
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
    if (await $l(c), u !== this.token) return !1;
    const f = c.createGain();
    f.connect(c.destination), this.master = f;
    const h = Array.from({ length: 12 }, (y, v) => 1 / (v + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...h.map(() => 0)]), new Float32Array([0, ...h]));
    return i.forEach((y, v) => {
      const g = c.createOscillator(), j = c.createGain(), E = c.currentTime + 0.05 + v * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Al(y), j.gain.setValueAtTime(0, E), j.gain.linearRampToValueAtTime(0.22, E + 0.012), j.gain.exponentialRampToValueAtTime(1e-3, E + 0.7), g.connect(j), j.connect(f), g.start(E), g.stop(E + 0.72), o && this.noteTimers.push(setTimeout(() => {
        u === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((y) => {
      this.settle = y, this.timer = setTimeout(() => y(!0), i.length * 800 + 350);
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
    const f = this.token, h = this.provide();
    if (await $l(h), f !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), k = h.createGain();
    k.connect(h.destination), this.master = k;
    const y = Array.from({ length: 12 }, (b, S) => 1 / (S + 1) ** 1.3), v = h.createPeriodicWave?.(
      new Float32Array([0, ...y.map(() => 0)]),
      new Float32Array([0, ...y])
    ), g = h.currentTime + 0.05;
    let j = 0;
    return i.forEach((b, S) => {
      if (!Number.isFinite(b.beat) || b.beat < 0 || !Number.isFinite(b.duration) || b.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const N = g + b.beat * m, D = b.duration * m, A = N + Math.max(0.08, D * 0.94), V = h.createOscillator(), B = h.createGain();
      v ? V.setPeriodicWave(v) : V.type = "triangle", V.frequency.value = Al(b.midi), B.gain.setValueAtTime(0, N), B.gain.linearRampToValueAtTime(0.22, N + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, A - 0.01), V.connect(B), B.connect(k), V.start(N), V.stop(A), u && this.noteTimers.push(setTimeout(() => {
        f === this.token && u(S);
      }, 50 + b.beat * m * 1e3));
      const z = i[S + 1]?.beat ?? 1 / 0;
      c && z > b.beat + b.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        f === this.token && c();
      }, 50 + b.beat * m * 1e3 + D * 1e3)), j = Math.max(j, b.beat + b.duration);
    }), !await new Promise((b) => {
      this.settle = b, this.timer = setTimeout(() => b(!0), 50 + j * m * 1e3 + 150);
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
    if (await $l(f), c !== this.token) return !1;
    const h = f.createGain();
    h.connect(f.destination), this.master = h;
    const m = Array.from({ length: 12 }, (S, N) => 1 / (N + 1) ** 1.3), k = f.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let y = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (S) => {
      c === this.token && Number.isFinite(S) && (y = 60 / Math.max(40, Math.min(140, S)));
    };
    const v = 1.6;
    let g = f.currentTime + 0.05, j = 0;
    const E = [], b = () => {
      if (c === this.token) {
        if (g < f.currentTime - 0.02) {
          const S = Math.ceil((f.currentTime - g) / y);
          g += S * y, j = (j + S) % i.length, E.length = 0;
        }
        for (; g < f.currentTime + v; ) {
          const S = i[j], N = j, D = g, A = f.createOscillator(), V = f.createGain();
          k ? A.setPeriodicWave(k) : A.type = "triangle", A.frequency.value = Al(S), V.gain.setValueAtTime(0, D), V.gain.linearRampToValueAtTime(0.22, D + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, D + y * 0.975), A.connect(V), V.connect(h), A.start(D), A.stop(D + y * 0.985), E.push({ at: D, index: N }), g += y, j = (j + 1) % i.length;
        }
        for (; E.length && E[0].at <= f.currentTime + 0.01; ) {
          const S = E.shift();
          o?.(S.index);
        }
      }
    };
    return b(), this.loopTick = setInterval(b, 25), new Promise((S) => {
      this.settle = S;
    });
  }
}
function hi(r, i) {
  let o = 0;
  const u = i.map(([c, f, h]) => {
    const k = { position: c === null || f === null ? null : We(c, f), beat: o, duration: h };
    return o += h, k;
  });
  return { label: r, events: u, beats: o };
}
function Il(r, ...i) {
  let o = 0;
  const u = i.flatMap((c) => {
    const f = c.events.map((h) => ({ ...h, beat: h.beat + o }));
    return o += c.beats, f;
  });
  return { label: r, events: u, beats: o };
}
const jf = hi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), wf = hi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), jk = hi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), Sf = hi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), Ef = hi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), wk = hi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), Nf = hi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), Cf = hi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Sk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [jf, wf],
    whole: Il("Melodia · A + B + C", jf, wf, jk),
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
    fragments: [Sf, Ef],
    whole: Il("Ukko Nooa · A + B", Sf, Ef),
    bonus: wk,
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
    fragments: [Nf, Cf],
    whole: Il("Siirtymämelodia · A + B", Nf, Cf),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function Ek(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const Tf = ["e", "B", "G", "D", "A", "E"];
function yu({ pieceId: r, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const c = Sk[r], [f, h] = _.useState(i === "fingering" ? "a" : "whole"), [m, k] = _.useState(c.tempo), [y, v] = _.useState(!1), [g, j] = _.useState(!1), [E, b] = _.useState(i !== "memory"), [S, N] = _.useState(!1), [D, A] = _.useState(null), [V, B] = _.useState(""), z = _.useRef(new hs()), Z = _.useRef(0);
  function $() {
    Z.current++, z.current.stop(), N(!1), A(null);
  }
  _.useEffect(() => {
    u && (u.current = $);
    const w = () => {
      document.hidden && $();
    };
    return document.addEventListener("visibilitychange", w), () => {
      document.removeEventListener("visibilitychange", w), Z.current++, z.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const P = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], K = P.find((w) => w.id === f) ?? P[0], W = K.clip, me = Ek(W), Te = D === null ? null : me[D]?.beat ?? null, X = Te === null ? null : W.events.find((w) => w.beat === Te)?.position ?? null, re = _.useRef(null);
  ah(re, ".melody-playing", S && Te !== null ? String(Te) : "", { enabled: y && g, playback: S });
  const U = W.beats / 4, de = [...new Map(W.events.filter((w) => w.position).map((w) => [qe(w.position), w.position])).values()], ce = de.map((w) => w.fret), Q = de.filter((w) => E || X?.string === w.string && X.fret === w.fret).map((w) => ({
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
    if (S) {
      $();
      return;
    }
    o?.();
    const w = ++Z.current;
    z.current.stop(), N(!0), A(null), B("");
    try {
      await z.current.playTimed(me, m, (ee) => {
        w === Z.current && A(ee);
      }, () => {
        w === Z.current && A(null);
      });
    } catch (ee) {
      w === Z.current && B(Ua(ee));
    } finally {
      w === Z.current && (N(!1), A(null));
    }
  }
  function T(w) {
    $(), B(""), h(w);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (w) => {
    const ee = w.currentTarget.open;
    v(ee), ee || $();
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
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: P.map((w) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": K.id === w.id,
          onClick: () => T(w.id),
          children: w.name
        },
        w.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": S, onClick: () => {
          J();
        }, children: S ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: m, onChange: (w) => {
            $(), k(Number(w.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((w, ee) => w - ee).filter((w, ee, ve) => ve.indexOf(w) === ee).map((w) => /* @__PURE__ */ a.jsxs("option", { value: w, children: [
            w,
            " BPM"
          ] }, w)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": g, onClick: () => j((w) => !w), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      V && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: V }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: S && D !== null ? `Nyt soi ${ze(me[D].midi)} · ${Tf[X.string]}-kieli, ${X.fret}. nauha` : S ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(fi, { area: le, marks: Q, disabled: !0, follow: "playing", playback: S, caption: `${c.title}, ${K.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": E,
              onClick: () => b((w) => !w),
              children: E ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: re, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${K.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            W.events.map((w, ee) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: w.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: w.beat % 4 === 0 ? `T${Math.floor(w.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: w.duration === 1 ? "♩" : `${w.duration} iskua` })
            ] }, ee))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: Tf.map((w, ee) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: w }),
            W.events.map((ve, _e) => {
              const H = ve.position?.string === ee, ie = H && Te === ve.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${ve.beat % 4 === 0 ? "bar-start " : ""}${ie ? "melody-playing " : ""}${H && Ye(ve.position.midi) === c.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${w}-kieli, ${ve.position.fret}. nauha, ${ze(ve.position.midi)}` : void 0,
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
const ru = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), Th = [...new Map(ru.flatMap((r) => r.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const c = We(o, u);
  return [qe(c), c];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), Da = [5, 4, 3, 2, 1, 0].flatMap((r) => Th.filter((i) => i.string === r).sort((i, o) => i.fret - o.fret)), su = [
  ...Da,
  ...Da.slice(1, -1).reverse()
], Nk = [...su, Da[0]], Mf = new Set(
  ru[0].positions[0].strings.flatMap((r, i) => r.map((o) => {
    const u = We(i, o);
    return qe(u);
  })).filter((r) => ru[1].positions[0].strings.flatMap((i, o) => i.map((u) => qe(We(o, u)))).includes(r))
), Ck = [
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
], Mh = "musiikin-kartta:skaalapolku:bridge-1-2:v1", bh = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Fl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], bf = (r) => Ye(r) === 9;
function _f() {
  try {
    const r = Number(localStorage.getItem(Mh));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function Tk() {
  try {
    const r = Number(localStorage.getItem(bh));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function Mk({ onBack: r, onPosition: i }) {
  const [o, u] = _.useState(_f), [c, f] = _.useState(_f), [h, m] = _.useState(!1), [k, y] = _.useState("roots"), [v, g] = _.useState(Tk), [j, E] = _.useState(null), [b, S] = _.useState(null), [N, D] = _.useState(""), A = _.useRef(new hs()), V = _.useRef(0), B = _.useRef(null), z = b === null ? null : su[b];
  function Z() {
    B.current?.(), V.current++, A.current.stop(), E(null), S(null);
  }
  _.useEffect(() => {
    const X = () => {
      document.hidden && (V.current++, A.current.stop(), E(null), S(null));
    };
    return document.addEventListener("visibilitychange", X), () => {
      document.removeEventListener("visibilitychange", X), V.current++, A.current.stop();
    };
  }, []);
  async function $(X) {
    B.current?.();
    const re = ++V.current;
    A.current.stop(), S(null), D(""), E(X);
    try {
      X === "transition" ? await A.current.play(Ck.map((U) => U.midi)) : X === "once" ? await A.current.play(Nk.map((U) => U.midi)) : await A.current.loop(su.map((U) => U.midi), (U) => {
        re === V.current && S(U);
      }, v);
    } catch (U) {
      re === V.current && D(Ua(U));
    } finally {
      re === V.current && (E(null), S(null));
    }
  }
  function P(X) {
    const re = Math.max(40, Math.min(140, X));
    g(re), A.current.setLoopTempo(re);
    try {
      localStorage.setItem(bh, String(re));
    } catch {
    }
  }
  function K(X) {
    X > o || (Z(), f(X), m(!1), y("roots"));
  }
  function W() {
    Z();
    const X = Math.min(4, c + 1);
    if (f(X), m(!1), y("roots"), X > o) {
      u(X);
      try {
        localStorage.setItem(Mh, String(X));
      } catch {
      }
    }
  }
  const me = (X, re) => c < 2 || c === 2 && h && Mf.has(re) || c === 3 && (k === "all" || k === "roots" && bf(X)), Te = Th.filter((X) => me(X.midi, qe(X))).map((X) => ({
    ...X,
    label: c < 2 || c === 2 && h || c === 3 && k === "all" ? ze(X.midi) : "A",
    kind: c < 2 && z?.string === X.string && z?.fret === X.fret ? "playing" : bf(X.midi) ? "answer" : Mf.has(qe(X)) ? "anchor" : "shape"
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
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Fl.map((X, re) => /* @__PURE__ */ a.jsxs(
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
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: Fl[c].title }),
        /* @__PURE__ */ a.jsx("span", { children: c === 4 ? "Valmis" : `Harjoitus ${c + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Fl[c].detail }),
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
              Da.length,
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
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "once" ? Z() : void $("once"), children: j === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "transition" ? Z() : void $("transition"), children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        c !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: j === "whole" ? z && c < 2 ? `Nyt soi ${ze(z.midi, !1, !0)} · ${tn[z.string]}-kieli, nauha ${z.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : j === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : j === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        N && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: N }),
        /* @__PURE__ */ a.jsx(
          fi,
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
          c === 2 ? h ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : c === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (c === 1 || c === 2) && /* @__PURE__ */ a.jsx(
          yu,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: Z,
            stopHandleRef: B
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ a.jsx(xh, {}),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: c === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : c === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : c === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: W, children: c === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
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
const rs = "musiikin-kartta:skaalapolku:v1", _a = "musiikin-kartta:skaalapolku:position-2:v1", Dl = "musiikin-kartta:skaalapolku:position-3:v1", Aa = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ba = "musiikin-kartta:skaalapolku:active-position:v1", _h = "musiikin-kartta:skaalapolku:tempo:v1", cr = 75, au = 40, ou = 140;
function bk() {
  try {
    const r = localStorage.getItem(_h);
    if (r === null) return cr;
    const i = Number(r);
    return Number.isInteger(i) && i >= au && i <= ou && i % 5 === 0 ? i : cr;
  } catch {
    return cr;
  }
}
const Bl = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Af = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Cn(r = rs) {
  try {
    const i = Number(localStorage.getItem(r));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function zl() {
  try {
    const r = localStorage.getItem(Ba);
    return r === "3" && Cn(Aa) === 4 ? 3 : Cn(rs) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function _k() {
  try {
    return Cn(_a) === 4 && localStorage.getItem(Ba) === "bridge";
  } catch {
    return !1;
  }
}
function Ak({ onBack: r }) {
  const [i, o] = _.useState(zl), [u, c] = _.useState(_k), [f, h] = _.useState(() => ({
    1: Cn(rs),
    2: Cn(_a),
    3: Cn(Dl)
  })), [m, k] = _.useState(() => Cn(zl() === 3 ? Dl : zl() === 2 ? _a : rs)), y = f[i], [v, g] = _.useState(!1), [j, E] = _.useState("roots"), [b, S] = _.useState(bk), [N, D] = _.useState(null), [A, V] = _.useState(null), [B, z] = _.useState(""), Z = _.useRef(new hs()), $ = _.useRef(0), P = _.useRef(null);
  function K(H) {
    const ie = Math.max(au, Math.min(ou, H));
    S(ie), Z.current.setLoopTempo(ie);
    try {
      localStorage.setItem(_h, String(ie));
    } catch {
    }
  }
  function W() {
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
  const me = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], Te = me.strings.flatMap((H, ie) => H.map((be) => We(ie, be))).sort((H, ie) => H.midi - ie.midi || ie.string - H.string), X = [...Te, ...Te.slice(1, -1).reverse()], re = A === null ? null : X[A], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], de = me.start, ce = me.end, Q = (H) => Ye(H) === 9, le = (H) => m < 2 ? !0 : m === 2 ? v && Q(H) : j === "scale" || j === "roots" && Q(H), J = Te.filter((H) => le(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && j === "scale" ? ze(H.midi) : "A",
    kind: m < 2 && re?.string === H.string && re.fret === H.fret ? "playing" : Q(H.midi) ? "answer" : "shape"
  }));
  async function T(H) {
    P.current?.();
    const ie = ++$.current;
    Z.current.stop(), V(null), z(""), D(H);
    try {
      H === "phrase" ? await Z.current.play(U) : await Z.current.loop(X.map((be) => be.midi), (be) => {
        ie === $.current && V(be);
      }, m === 2 ? b : cr);
    } catch (be) {
      ie === $.current && z(Ua(be));
    } finally {
      ie === $.current && (D(null), V(null));
    }
  }
  function w() {
    W();
    const H = Math.min(4, m + 1);
    if (k(H), g(!1), E("roots"), H > y) {
      h((be) => ({ ...be, [i]: H }));
      const ie = i === 1 ? rs : i === 2 ? _a : Dl;
      try {
        localStorage.setItem(ie, String(H));
      } catch {
      }
    }
  }
  function ee(H) {
    H > y || (W(), k(H), g(!1), E("roots"));
  }
  function ve(H) {
    if (!(H === 2 && f[1] < 4) && !(H === 3 && Cn(Aa) < 4)) {
      W(), c(!1), o(H), k(f[H]), g(!1), E("roots"), z("");
      try {
        localStorage.setItem(Ba, String(H));
      } catch {
      }
    }
  }
  function _e() {
    if (!(f[2] < 4)) {
      W(), c(!0), g(!1), z("");
      try {
        localStorage.setItem(Ba, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(Mk, { onBack: r, onPosition: ve }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      W(), r();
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
          disabled: f[1] < 4,
          onClick: () => ve(2),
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
          disabled: Cn(Aa) < 4,
          onClick: () => ve(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: Bl.map((H, ie) => /* @__PURE__ */ a.jsxs(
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
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${i} harjoiteltu` : Bl[m].title }),
        /* @__PURE__ */ a.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Bl[m].detail }),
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
              disabled: b <= au,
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
              disabled: b >= ou,
              onClick: () => K(b + 5),
              children: "+ 5"
            }
          ),
          b !== cr && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => K(cr),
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
              onClick: () => N === "loop" ? W() : void T("loop"),
              children: N === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => N === "phrase" ? W() : void T("phrase"), children: N === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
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
              Af.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: j === H.value,
                    onChange: () => E(H.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: H.label })
              ] }, H.value))
            ] }),
            i !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              T("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(fi, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: N, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? Af.find((H) => H.value === j).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(fi, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: N, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ a.jsx(
          yu,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: W,
            stopHandleRef: P
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ a.jsx(xh, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: w, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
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
        f[1] < 4 ? "🔒 Positio 2" : f[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        f[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Cn(Aa) < 4 ? "🔒 Positio 3" : f[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const Pk = ["ionian", "aeolian"], lr = {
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
}, Ah = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", Ph = "musiikin-kartta:moodipolku:active:v1", Lk = (r) => {
  const i = lr[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, Rk = (r) => [...Lk(r), lr[r].positions[0]], Pf = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Pa(r) {
  try {
    const i = Number(localStorage.getItem(Ah(r)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Lf() {
  try {
    return localStorage.getItem(Ph) === "aeolian" && Pa("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function Ok({ onBack: r }) {
  const [i, o] = _.useState(Lf), [u, c] = _.useState(() => ({
    ionian: Pa("ionian"),
    aeolian: Pa("aeolian")
  })), [f, h] = _.useState(() => Pa(Lf())), [m, k] = _.useState(null), [y, v] = _.useState(null), [g, j] = _.useState(!1), [E, b] = _.useState("roots"), [S, N] = _.useState(""), [D, A] = _.useState(null), [V, B] = _.useState(null), z = _.useRef(new hs()), Z = _.useRef(0), $ = _.useRef(null), P = lr[i], K = Rk(i), W = m === "scale" && y !== null ? K[y] : null;
  function me() {
    $.current?.(), Z.current++, z.current.stop(), k(null), v(null);
  }
  _.useEffect(() => {
    const w = () => {
      document.hidden && (Z.current++, z.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", w), () => {
      document.removeEventListener("visibilitychange", w), Z.current++, z.current.stop();
    };
  }, []);
  async function Te(w, ee, ve = !1) {
    $.current?.();
    const _e = ++Z.current;
    z.current.stop(), v(null), N(""), k(w);
    try {
      const H = ve ? await z.current.loop(ee, void 0, 75) : await z.current.play(ee, (ie) => {
        _e === Z.current && w === "scale" && v(ie);
      });
      return _e === Z.current && H;
    } catch (H) {
      return _e === Z.current && N(Ua(H)), !1;
    } finally {
      _e === Z.current && (k(null), v(null));
    }
  }
  function X(w) {
    w > u[i] || (me(), h(w), A(null), B(null), j(!1), b("roots"), N(""));
  }
  function re() {
    me();
    const w = Math.min(5, f + 1);
    if (h(w), A(null), B(null), j(!1), b("roots"), w > u[i]) {
      c((ee) => ({ ...ee, [i]: w }));
      try {
        localStorage.setItem(Ah(i), String(w));
      } catch {
      }
    }
  }
  function U(w) {
    if (!(w === "aeolian" && u.ionian < 5)) {
      me(), o(w), h(u[w]), A(null), B(null), j(!1), b("roots"), N("");
      try {
        localStorage.setItem(Ph, w);
      } catch {
      }
    }
  }
  async function de() {
    me(), B(null), A(null);
    const w = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Te("comparison", lr[w].phrase) && A(w);
  }
  const ce = (w) => Ye(w) === P.tonic, Q = P.positions.filter((w) => f < 2 ? !0 : f === 2 ? g && ce(w.midi) : f === 4 ? E === "all" || E === "roots" && ce(w.midi) : !1).map((w) => ({
    ...w,
    label: f === 2 || f === 4 && E === "roots" ? P.tonicName : ze(w.midi),
    kind: W?.string === w.string && W.fret === w.fret ? "playing" : ce(w.midi) ? "answer" : "shape"
  })), le = [...new Set(P.positions.map((w) => w.string))], J = Math.min(...P.positions.map((w) => w.fret)), T = Math.max(...P.positions.map((w) => w.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      me(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      Pk.indexOf(i) + 1,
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
      Pf.map((w, ee) => /* @__PURE__ */ a.jsxs(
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
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: f === 5 ? "Moodi harjoiteltu" : Pf[f] }),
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
              disabled: m !== null,
              onClick: () => {
                de();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          D !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Te("comparison", lr[D].phrase);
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
            lr[D].tonicName,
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
                checked: E === w,
                onChange: () => b(w)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: ee })
          ] }, w))
        ] })
      ] }),
      f === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j((w) => !w), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      f < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? me() : void Te("scale", K.map((w) => w.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      f === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? me() : void Te("accompaniment", P.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      f < 2 && m === "scale" && W && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        ze(W.midi, !1, !0),
        " · ",
        tn[W.string],
        "-kieli, nauha ",
        W.fret,
        "."
      ] }),
      f !== 3 && f !== 5 && /* @__PURE__ */ a.jsx(
        fi,
        {
          area: { strings: le, min: J, max: T, fixed: "box" },
          marks: Q,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: P.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (f === 1 || f === 2) && /* @__PURE__ */ a.jsx(
        yu,
        {
          pieceId: "nooa",
          stage: f === 1 ? "fingering" : "memory",
          onBeforePlay: me,
          stopHandleRef: $
        },
        `nooa:${f}`
      ),
      S && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: S }),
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
            onClick: () => U("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        i === "aeolian" && /* @__PURE__ */ a.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function $k({ onBack: r }) {
  const [i, o] = _.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(Ak, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(Ok, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const ts = [0, 2, 4, 5, 7, 9, 11], Ca = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function Ik({ onBack: r }) {
  const [i, o] = _.useState(0), [u, c] = _.useState([]), [f, h] = _.useState(!1), [m, k] = _.useState(""), [y, v] = _.useState(0), g = i >= ts.length, j = ts[Math.min(i, ts.length - 1)], E = pr(Ca.strings, Ca.min, Ca.max).filter((z) => Ye(z.midi) === j), b = E.filter((z) => !u.includes(qe(z))), S = b.length === 0 && !g, N = !S && f ? b[0] : void 0, D = [
    ...E.filter((z) => u.includes(qe(z))).map((z) => ({ ...z, kind: "answer", label: ze(z.midi) })),
    ...N ? [{ ...N, kind: "anchor", label: "?" }] : []
  ];
  function A(z) {
    if (g || S) return;
    const Z = qe(z);
    if (Ye(z.midi) !== j) {
      v((K) => K + 1), k(`Valitsit sävelen ${ze(z.midi)}. Etsi ${ze(j)}.`);
      return;
    }
    if (u.includes(Z)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const $ = [...u, Z];
    c($), h(!1);
    const P = E.length - $.length;
    k(P ? `Oikein! ${ze(j)} löytyi ${tn[z.string]}-kieleltä (${Pi(z.fret)}). Vielä ${P}.` : `Löysit kaikki ${E.length} ${ze(j)}-säveltä tällä alueella.`);
  }
  function V() {
    S && (o((z) => z + 1), c([]), h(!1), k(""));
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
          ze(j),
          "-sävelet"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          "Sävel ",
          i + 1,
          " / ",
          ts.length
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
        E.length
      ] }),
      /* @__PURE__ */ a.jsx(
        fi,
        {
          area: Ca,
          marks: D,
          onAnswer: A,
          disabled: S,
          caption: "Otelauta"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: S ? "feedback good" : "feedback info",
          "data-testid": "note-feedback",
          role: "status",
          "aria-live": "polite",
          children: m
        }
      ),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        !S && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": f,
            onClick: () => h((z) => !z),
            children: f ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        S && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: V, children: i === ts.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const Fk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Vl = ["C", "G", "D", "Em"], Rf = ["C", "G", "D", "Em", "Am", "E", "A"], Dk = { min: 0, max: 3, fixed: "" };
function Of(r) {
  const i = [...r];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function Bk({ onBack: r }) {
  const [i, o] = _.useState(4), [u, c] = _.useState(() => Of(Vl)), [f, h] = _.useState(0), [m, k] = _.useState(null), [y, v] = _.useState([]), [g, j] = _.useState(0), E = f >= u.length, b = Fk[u[Math.min(f, u.length - 1)]], S = i === 4 ? Vl : Rf, N = b.frets.flatMap(($, P) => $ === null ? [] : [P]), D = b.frets.flatMap(($, P) => $ === null ? [P] : []), A = { ...Dk, strings: N }, V = b.frets.flatMap(($, P) => $ === null ? [] : [{
    ...We(P, $),
    kind: $ === 0 ? "anchor" : "shape",
    label: $ === 0 ? "○" : "●"
  }]);
  function B($ = i) {
    o($), c(Of($ === 4 ? Vl : Rf)), h(0), k(null), v([]), j(0);
  }
  function z($) {
    m || E || y.includes($) || ($ === b.name ? k($) : (v((P) => [...P, $]), j((P) => P + 1)));
  }
  function Z() {
    m && (h(($) => $ + 1), k(null), v([]));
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
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: E ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
          f + 1,
          " / ",
          u.length
        ] })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Katso merkityt kielet ja nauhat. Mikä sointu tässä otteessa on?" }),
      /* @__PURE__ */ a.jsx(
        fi,
        {
          area: A,
          marks: V,
          mutedStrings: D,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: S.map(($) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: m === $ ? "right" : y.includes($) ? "wrong" : "",
          disabled: !!m || y.includes($),
          "aria-pressed": m === $,
          onClick: () => z($),
          children: $
        },
        $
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
      m && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Z, children: f === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Ne = (r, i) => ({ first: r, ...i ? { second: i } : {} }), dr = () => [
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("B♭", "F"),
  Ne("Gm"),
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("E♭", "F"),
  Ne("Gm")
], fr = () => [
  Ne("B♭", "F"),
  Ne("Gm", "Dm"),
  Ne("E♭", "F"),
  Ne("Gm", "Dm")
], hr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], Lh = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], zk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: dr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...fr(), Ne("E♭"), { ...Ne("E♭"), passingBass: "F" }],
    lyrics: hr,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Ne("Gm", "F"), Ne("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: dr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...fr(), Ne("E♭"), Ne("F")],
    lyrics: hr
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
    bars: dr(),
    lyrics: Lh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...fr(), Ne("E♭", "F"), Ne("Gm")],
    lyrics: hr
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
], Vk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: dr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...fr(), Ne("E♭"), Ne("E♭")],
    lyrics: hr
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: dr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...fr(), Ne("E♭"), Ne("F")],
    lyrics: hr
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
    bars: dr(),
    lyrics: Lh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...fr(), Ne("B♭", "F"), Ne("Gm"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: hr
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Ne("E♭", "F"), Ne("Gm", "F"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], vr = {
  acoustic: zk,
  normal: Vk
}, Kk = "normal", lu = "yksi-sointu-kaksi-askelta", gu = {
  acoustic: lu + "-akustinen",
  normal: lu + "-normaali"
}, Rh = (r) => r === lu || Object.values(gu).includes(r ?? "");
function Uk(r) {
  const i = Object.entries(gu).find(([, o]) => o === r);
  return i ? i[0] : null;
}
const Hk = (r) => gu[r], $f = (r) => {
  const i = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function xu(r, i = "acoustic") {
  const o = vr[i], u = o[r], c = o[r + 1];
  return c ? (c.start - u.start) / u.bars.length : 240 / 69;
}
function ju(r, i = "acoustic") {
  const o = vr[i], u = Math.max(0, Number.isFinite(r) ? r : 0);
  let c = 0;
  for (let g = 1; g < o.length && !(u < o[g].start); g++)
    c = g;
  const f = o[c];
  let h = 0;
  for (; h + 1 < f.bars.length && u >= ds(c, h + 1, i); )
    h++;
  const m = ds(c, h, i), k = xu(c, i) / 4;
  let y = 1;
  for (; y < 4 && u >= m + y * k; ) y++;
  const v = f.bars[h];
  return {
    section: f,
    sectionIndex: c,
    barIndex: h,
    beat: y,
    chord: v.second && y >= 3 ? v.second : v.first
  };
}
function ds(r, i, o = "acoustic") {
  return vr[o][r].start + xu(r, o) * i;
}
function Wk(r) {
  return vr[r].flatMap((i, o) => i.bars.flatMap((u, c) => {
    const f = ds(o, c, r), h = { section: i, sectionIndex: o, barIndex: c, part: "first", chord: u.first, time: f };
    if (!u.second) return [h];
    const m = xu(o, r) / 2;
    return [h, { ...h, part: "second", chord: u.second, time: f + m }];
  }));
}
function Gk(r, i = "acoustic", o = !1) {
  const u = vr[i], c = ju(r, i), f = c.section.bars[c.barIndex], h = c.beat >= 3 && f.second ? "second" : "first", m = Wk(i), k = m.findIndex((E) => E.sectionIndex === c.sectionIndex && E.barIndex === c.barIndex && E.part === h), v = [
    ...m.slice(k + 1).map((E) => ({ ...E, wrapped: !1 })),
    ...o ? m.slice(0, k + 1).map((E) => ({ ...E, wrapped: !0 })) : []
  ].find((E) => E.chord !== c.chord) ?? null;
  let g = null;
  const j = c.sectionIndex === u.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!j || o)) {
    const E = j ? 0 : c.sectionIndex + 1, b = u[E], S = b.bars[0].first;
    g = {
      section: b,
      sectionIndex: E,
      firstChord: S,
      wrapped: j,
      continues: S === (f.second ?? f.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function Qk(r) {
  const i = r.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), u = i.reduce((m, k) => m + o(k), 0);
  let c = 0, f = 1 / 0, h = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(u - 2 * h);
    (k < f || k === f && h >= u - h) && (c = m, f = k), m < i.length && (h += o(i[m]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const uu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], Oh = "musiikin-kartta:kappale-sointuvihjeet:v1", La = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, If = {
  showChords: !0,
  level: 0,
  fadeOrder: La
};
function Ta(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function Ff(r) {
  if (!r) return { ...If, fadeOrder: { ...La } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, c = { ...La }, f = o.fadeOrder;
    if (f && typeof f == "object") {
      const h = f;
      for (const m of uu)
        [1, 2, 3, 4].includes(h[m]) && (c[m] = h[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: c
    };
  } catch {
    return { ...If, fadeOrder: { ...La } };
  }
}
function Yk() {
  try {
    return Ff(localStorage.getItem(Oh));
  } catch {
    return Ff(null);
  }
}
const Jk = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Xk(r) {
  const i = Jk.exec(r.trim());
  if (!i) return r;
  const [, o, , u = "", c = ""] = i;
  return o + "5" + u + c;
}
const Zk = (r, i) => i === "power" ? Xk(r) : r, qk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], ey = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function ty({ version: r, position: i, loop: o = !1, onSeek: u }) {
  const [c, f] = _.useState(Yk), [h, m] = _.useState(null), [k, y] = _.useState(!1), [v, g] = _.useState("full"), j = (U) => Zk(U, v), E = vr[r], b = ju(i, r), { section: S, sectionIndex: N, barIndex: D, beat: A, chord: V } = b, B = A >= 3 && S.bars[D].second ? "second" : "first", z = (U, de, ce) => `${r}:${U}:${de}:${ce}`, Z = (U, de) => z(S.id, U, de), $ = Z(D, B), P = Ta(V, c), K = P && h === $, W = (U, de, ce) => !Ta(U, c) || h === Z(de, ce), me = c.showChords && c.level === 0, Te = uu.filter((U) => Ta(U, c)).length, { nextSection: X } = Gk(i, r, o), re = !!X && Ta(X.firstChord, c);
  return _.useEffect(() => {
    m(null);
  }, [$]), _.useEffect(() => {
    try {
      localStorage.setItem(Oh, JSON.stringify(c));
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
              f((de) => ({ ...de, showChords: U.target.checked })), m(null);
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
              f((ce) => ({ ...ce, level: de })), m(null);
            },
            children: qk.map((U) => /* @__PURE__ */ a.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Te === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Te}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: uu.map((U) => /* @__PURE__ */ a.jsxs("label", { children: [
        U,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": U + ": piilotusvaihe",
            value: c.fadeOrder[U],
            onChange: (de) => {
              const ce = Number(de.target.value);
              f((Q) => ({ ...Q, fadeOrder: { ...Q.fadeOrder, [U]: ce } })), m(null);
            },
            children: ey.map((de) => /* @__PURE__ */ a.jsx("option", { value: de.value, children: de.label }, de.value))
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
            value: S.id,
            onChange: (U) => {
              const de = E.find((ce) => ce.id === U.target.value);
              de && u(de.start);
            },
            children: E.map((U) => /* @__PURE__ */ a.jsxs("option", { value: U.id, children: [
              $f(U.start),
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
            S.title,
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
          /* @__PURE__ */ a.jsx("strong", { children: re ? "?" : j(X.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": S.title + ": tahdit", children: S.bars.map((U, de) => {
      const ce = de === D, Q = ce && (A < 3 || !U.second), le = ce && A >= 3 && !!U.second, J = W(U.first, de, "first"), T = U.second ? W(U.second, de, "second") : !1, w = (J ? j(U.first) : "sointu piilossa") + (U.second ? " " + (T ? j(U.second) : "sointu piilossa") : "") + (me && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (me && U.possibleChord ? " (" + j(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (ce ? " active" : ""),
          "aria-pressed": ce,
          "aria-label": "Tahti " + (de + 1) + ": " + w + ". Siirry kohtaan " + $f(ds(N, de, r)),
          onClick: () => u(ds(N, de, r)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              de + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: Q && J ? "now" : "", children: J ? j(U.first) : "?" }),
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
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: Qk(E).map((U, de) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: U.map((ce) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ a.jsx("h5", { children: ce.title }),
        ce.lyrics?.map((Q, le) => /* @__PURE__ */ a.jsx("p", { children: Q }, le))
      ] }, ce.id)) }, de)) }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : S.lyrics && /* @__PURE__ */ a.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ a.jsxs("h4", { children: [
        S.title,
        ": sanat"
      ] }),
      S.lyrics.map((U, de) => /* @__PURE__ */ a.jsx("p", { children: U }, de))
    ] }),
    me && S.note && /* @__PURE__ */ a.jsx("p", { className: "song-chord-note", children: S.note })
  ] });
}
const za = 7, ny = { name: "bluesasteikko", base: Ke.SCALES.mp.base, add: [[6, "♭5"]] }, Kl = [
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
    scale: ny,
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
function iy(r) {
  return Ke.scaleNotes(r).map(([i, o]) => Ke.noteName(za, i, o));
}
const $h = (r) => r === "pentatonic" ? 5 : 7;
function ry(r, i, o) {
  const u = i.filter((m) => m >= 1 && m <= $h(r.system)), c = Ke.fingeringBoxes(za, r.scale, r.system, u, o);
  if (r.id !== "blues") return c;
  const f = r.scale.add.map(([m]) => (za + m) % 12), h = (m, k) => k >= 0 && k <= o && f.includes((Ke.OPEN_PITCHES[m] + k) % 12);
  return c.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const y = k.strings.map((g, j) => {
      if (!g.length) return g;
      const E = g[g.length - 1];
      return h(j, E + 1) ? [...g.slice(0, -1), E + 1] : g;
    }), v = y.flat();
    return { ...k, strings: y, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const Df = 17;
function sy({ open: r }) {
  const [i, o] = _.useState("mp"), [u, c] = _.useState({ pentatonic: [], "3nps": [] }), [f, h] = _.useState(!1), [m, k] = _.useState(!1), y = _.useRef(null), v = Kl.find((N) => N.id === i) ?? Kl[0], g = u[v.system], j = ry(v, g, Df), E = j.some((N) => N.positions.length > 0), b = Ke.renderBoard(za, v.scale, Df, {
    automatic: !0,
    boxes: j,
    onlyBoxNotes: E && f,
    label: v.title + (g.length ? ", " + g.map((N) => "boksi " + N).join(", ") : "")
  });
  _.useEffect(() => {
    const N = y.current;
    !N || !r || j.length === 1 && Ke.revealPositions(N, ".box-highlight");
  }, [b, r]);
  function S(N, D) {
    c((A) => ({ ...A, [v.system]: D ? [...A[v.system], N].sort((V, B) => V - B) : A[v.system].filter((V) => V !== N) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (N) => o(N.target.value), children: Kl.map((N) => /* @__PURE__ */ a.jsx("option", { value: N.id, children: N.title }, N.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: iy(v.scale).join(" · ") })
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
      /* @__PURE__ */ a.jsx("summary", { onClick: (N) => {
        N.preventDefault(), k((D) => !D);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: $h(v.system) }, (N, D) => D + 1).map((N) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": N, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: N,
            checked: g.includes(N),
            onChange: (D) => S(N, D.target.checked)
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
            checked: E && f,
            disabled: !E,
            onChange: (N) => h(N.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: E ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const bt = ["backing", "guitar", "vocals"], ay = 0.05, oy = 5e-3;
function ly(r) {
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
const ci = 1152, uy = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], cy = [44100, 48e3, 32e3];
function Ra(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, c = 0, f = i;
  for (; f + 4 <= r.length && r[f] === 255 && (r[f + 1] & 224) === 224; ) {
    const E = r[f + 1], b = r[f + 2], S = r[f + 3];
    if ((E >> 3 & 3) !== 3 || (E >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const N = uy[b >> 4 & 15] * 1e3, D = cy[b >> 2 & 3];
    if (!N || !D) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${f}`);
    const A = Math.floor(144 * N / D) + (b >> 1 & 1);
    if (f + A > r.length) break;
    if (!u)
      u = D, c = (S >> 6 & 3) === 3 ? 1 : 2;
    else if (D !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(f), f += A;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let h = 0, m = 0, k = 0;
  const y = o[0] + 4 + (c === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(y, y + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const E = r[y + 7], b = y + 8 + (E & 1 ? 4 : 0) + (E & 2 ? 4 : 0) + (E & 4 ? 100 : 0) + (E & 8 ? 4 : 0), S = r.subarray(b, b + 4);
    if (b + 24 <= o[1] && S.length === 4 && [...S].every((N) => N >= 32 && N < 127)) {
      const N = b + 21;
      h = r[N] << 4 | r[N + 1] >> 4, m = (r[N + 1] & 15) << 8 | r[N + 2];
    }
  }
  const g = Uint32Array.from(o.slice(k)), j = Math.max(0, g.length * ci - h - m);
  return { sampleRate: u, channels: c, frameOffsets: g, dataEnd: f, delay: h, padding: m, length: j };
}
const Ih = 2, dy = 1;
function Ul(r, i, o, u = 0) {
  const c = i + r.delay, f = c + o, h = r.frameOffsets.length, m = Math.max(0, Math.floor(c / ci) - Ih), k = Math.min(h, Math.ceil(f / ci) + dy + Math.ceil(u / ci));
  return { firstFrame: m, endFrame: k, skip: c - m * ci + u };
}
const fy = [[100, 160], [1e3, 1060], [3e3, 3060]], ss = 2048, Fn = (Ih + 1) * ci;
function Fh(r) {
  if (r.length < Fn + ss) return !1;
  let i = 0;
  for (let o = Fn; o < Fn + ss; o++) i += r[o] * r[o];
  return i >= 1e-6;
}
function hy(r, i, o, u, c = 1700) {
  if (!Fh(i)) return null;
  const f = u * ci - o.delay;
  let h = null, m = 1 / 0;
  for (let y = 0; y <= c; y++) {
    const v = f - y;
    if (v + Fn < 0 || v + Fn + ss > r.length) continue;
    let g = 0;
    for (let j = Fn; j < Fn + ss && g < m; j += 8) g = Math.max(g, Math.abs(i[j] - r[v + j]));
    g < m && (m = g, h = y);
  }
  if (h === null) return null;
  let k = 0;
  for (let y = Fn; y < Fn + ss; y++) k = Math.max(k, Math.abs(i[y] - r[f - h + y]));
  return k <= 1e-4 ? h : null;
}
function Hl(r, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[o.firstFrame], u);
}
function my(r, i) {
  let o;
  try {
    o = Ra(r);
  } catch {
    return null;
  }
  const u = o.frameOffsets;
  if (u.length < 3) return null;
  const c = u[0], f = u[1] - c;
  for (let k = 2; k < u.length; k++) if (u[k] - u[k - 1] !== f) return null;
  const h = Math.floor((i - c) / f);
  if (h < u.length || c + h * f !== i) return null;
  const m = new Uint32Array(h);
  for (let k = 0; k < h; k++) m[k] = c + k * f;
  return { ...o, frameOffsets: m, dataEnd: i, length: Math.max(0, h * ci - o.delay - o.padding) };
}
function py(r) {
  return r.length < 10 ? null : (r[0] === 73 && r[1] === 68 && r[2] === 51 ? 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class vy {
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
          o?.removeEventListener("abort", h), u();
        },
        reject: (m) => {
          o?.removeEventListener("abort", h), c(m);
        }
      }, h = () => {
        this.waiters = this.waiters.filter((m) => m !== f), f.reject(o.reason);
      };
      this.waiters.push(f), o?.addEventListener("abort", h, { once: !0 });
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
const Bf = 16, ky = 0.8;
function yy(r, i) {
  if (r.done) return !0;
  const o = r.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], c = (r.total - u) / i, f = u + c * Bf + 4 * (o.frameOffsets[1] - u);
  if (r.received < f) return !1;
  const h = r.rate();
  if (h === null) return !1;
  const m = r.total - ky * h * Math.max(0, i - Bf);
  return r.received >= m;
}
const gy = 10, zf = 4, xy = 6, jy = 400, wy = 256, Sy = 480;
class Vf extends Error {
}
class Kf extends Error {
}
const Dh = (r, i) => i ? Dh(i, r % i) : r, Uf = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class Wl {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((f, h) => fetch(f, h)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((f, h) => setInterval(f, h)), this.clearIntervalImpl = o.clearInterval ?? ((f) => clearInterval(f)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((f) => new Promise((h) => setTimeout(h, f)));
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
      const h = {};
      if (this.progressive) {
        const j = await this.loadProgressive(i, u, f);
        if (!c()) return "peruttu";
        Object.assign(h, j);
      } else {
        const j = await Promise.all(bt.map(async (E) => {
          const b = await this.fetchImpl(i[E], { signal: u.signal });
          if (!b.ok) throw new Error(`${E}: HTTP ${b.status}`);
          const S = new Uint8Array(await b.arrayBuffer());
          return this.record("ladattu", { track: E, bytes: S.byteLength, kesto: Math.round(this.now() - f) }), S;
        }));
        if (!c()) return "peruttu";
        bt.forEach((E, b) => {
          h[E] = { bytes: j[b], layout: Ra(j[b]) };
        }), this.setState("puretaan");
      }
      if (new Set(bt.map((j) => h[j].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = h.backing.layout.sampleRate, y = Math.max(...bt.map((j) => h[j].layout.channels));
      (k !== this.rate || y !== this.channels) && (this.slots = []), this.rate = k, this.channels = y;
      const v = this.grid;
      if (v > Sy) throw new Kf(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...bt.map((j) => h[j].layout.length)) / v) * v, this.data = h, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(h, c), !c()) return "peruttu";
      const g = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((j) => yy(j, this.duration)); ) {
          const j = this.streams.find((E) => E.error);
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
    } catch (h) {
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = h instanceof Error ? h.message : String(h), this.errorKind = h instanceof Vf ? "kalibrointi" : h instanceof Kf ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    }, jy), this.pump(), !0;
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
    const u = this.context.currentTime * this.context.sampleRate, c = o.items.findIndex((f, h) => h > 0 && f.timelineStart === 0 && f.frame > u);
    if (c > 0) {
      const f = o.items.splice(c);
      for (const h of f) this.stopItem(h);
      o.nextFrame = f[0].frame, o.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, o) {
    const u = this.levels[i].gain;
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, oy) : u.value = o;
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
    const f = Ul(c.layout, o, u, this.decoderDelay ?? 0);
    await c.ready?.(Uf(c.layout, f.endFrame));
    const h = await this.decoder().decodeAudioData(Hl(c.bytes, c.layout, f).buffer);
    return Array.from({ length: h.numberOfChannels }, (m, k) => h.getChannelData(k).slice(f.skip, f.skip + u));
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
    const h = await Promise.all(bt.map(async (m) => {
      const k = await this.fetchImpl(i[m], { signal: c.signal });
      if (!k.ok) throw new Error(`${m}: HTTP ${k.status}`);
      const y = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(y) || y <= 0) {
        const E = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: E.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [m, { bytes: E, layout: Ra(E) }];
      }
      const v = new vy(y, this.now);
      f.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: m, bytes: y, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const g = Math.min(y, py(v.bytes.subarray(0, v.received)) ?? y);
      await v.waitForBytes(g), this.record("ensitavut", { track: m, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let j = my(v.bytes.subarray(0, Math.max(g, v.received)), y);
      if (j || (this.record("virta-ei-ennustetta", { track: m }), await v.waitForBytes(y), j = Ra(v.bytes)), v.useLayout(j), v.error) throw v.error;
      return [m, { bytes: v.bytes, layout: j, ready: (E, b) => v.waitForBytes(E, b), has: (E) => v.has(E) }];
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
    for (const h of bt) {
      const m = i[h].layout.frameOffsets.length, k = fy.filter(([, y]) => m > y + 2);
      if (!k.length && m >= 16) {
        const y = Math.max(4, Math.floor(m / 3));
        k.push([y, Math.min(m - 2, y + 60)]);
      }
      for (const [y, v] of k) f.push([h, y, v]);
    }
    f.sort((h, m) => h[2] - m[2]);
    for (const [h, m, k] of f) {
      const { bytes: y, layout: v } = i[h];
      if (await i[h].ready?.(v.frameOffsets[k]), !o()) return;
      const g = await u.decodeAudioData(Hl(y, v, { firstFrame: m, endFrame: k }).buffer);
      if (!o()) return;
      if (!Fh(g.getChannelData(0))) {
        c.push(`${h}@${m}: hiljainen`);
        continue;
      }
      const j = await u.decodeAudioData(y.slice(0, v.frameOffsets[k]).buffer);
      if (!o()) return;
      const E = hy(j.getChannelData(0), g.getChannelData(0), v, m);
      if (E !== null) {
        this.decoderDelay = E, this.record("kalibroitu", { track: h, kehys: m, dekooderiviive: E });
        return;
      }
      c.push(`${h}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new Vf("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / Dh(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(gy * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), o = i.find((u) => !u.ready || u.gen !== this.gen);
    if (o) return o;
    if (i.length && this.slots.length >= zf) return i.reduce((u, c) => u.used <= c.used ? u : c);
    if (this.slots.length < zf) {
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
    const o = this.gen, u = this.slots.find((y) => y.ready && y.gen === o && i >= y.start && i < y.start + y.length);
    if (u)
      return u.used = ++this.useCounter, Promise.resolve(u);
    const c = this.pending.find((y) => y.gen === o && i >= y.start && i < y.start + y.length);
    if (c) return c.promise;
    const f = this.data, h = this.freeSlot();
    if (!h || !f) return Promise.resolve(null);
    const m = Math.min(this.segmentLength, this.length - i), k = { gen: o, start: i, length: m, promise: Promise.resolve(null) };
    return k.promise = this.fill(h, f, o, i, m).finally(() => {
      this.pending = this.pending.filter((y) => y !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, o, u, c, f) {
    Object.assign(i, { gen: u, start: c, length: f, ready: !1, filling: !0 });
    const h = this.now();
    try {
      const m = this.decoder(), k = this.missingBytes(o, c, f);
      if (k)
        try {
          await k();
        } catch (v) {
          if (u !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw v;
        }
      const y = await Promise.all(bt.map(async (v) => {
        const { bytes: g, layout: j } = o[v], E = Ul(j, c, f, this.decoderDelay ?? 0), b = await m.decodeAudioData(Hl(g, j, E).buffer);
        return { track: v, buffer: b, plan: E };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: g, plan: j } of y) {
        const E = i.buffers[v];
        for (let b = 0; b < E.numberOfChannels; b++) {
          const S = g.getChannelData(Math.min(b, g.numberOfChannels - 1)).subarray(j.skip, j.skip + f);
          E.copyToChannel(S, b, 0), S.length < f && (E.copyToChannel(new Float32Array(f - S.length), b, S.length), this.record("pala-lyhyt", { track: v, start: c, puuttuu: f - S.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: f / this.rate, kesto: Math.round(this.now() - h) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const c = bt.map((f) => Uf(i[f].layout, Ul(i[f].layout, o, u, this.decoderDelay ?? 0).endFrame));
    return bt.every((f, h) => i[f].has?.(c[h]) ?? !0) ? null : (f) => Promise.all(bt.map((h, m) => i[h].ready?.(c[m], f)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, o) {
    const u = this.data, c = this.gen, f = (k) => k.gen === c && o >= k.start && o < k.start + k.length;
    if (!u || this.slots.some((k) => k.ready && f(k)) || this.pending.some(f)) return !1;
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
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= xy) return;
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
    const c = this.context.sampleRate, f = u - o.start, h = o.length - f, m = Math.ceil((this.context.currentTime + ay) * c);
    let k = i.nextFrame ?? m;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * c) + wy && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * c - i.nextFrame) / c * 1e3) }), k = m);
    const y = k / c, v = Math.round(h * c / this.rate), g = bt.map((E) => {
      const b = this.context.createBufferSource();
      return b.buffer = o.buffers[E], b.connect(this.inputs[E]), b.start(y, f / this.rate), b.stop((k + v) / c), b;
    }), j = { slot: o, frame: k, timelineStart: u, length: h, sources: g, done: !1 };
    o.users++, g[0].onended = () => this.finished(i, j), i.items.push(j), i.items.length === 1 ? this.record("soitto", { when: y, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: y, offset: u / this.rate, pituus: h / this.rate }), i.nextFrame = k + v, i.nextTimeline = u + h;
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
const Ey = 250, Ny = 1e3, Bh = 0.5, Cy = 2e3, Ty = 4e3;
class My {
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
  status(i = Ey) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const c = this.samples[u], f = o.wall - c.wall;
      if (f < i) continue;
      return (o.context - c.context) * 1e3 < Bh * f ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function cu(r, i, o) {
  return new Promise((u, c) => {
    const f = setTimeout(() => c(new Error(`${o}: aikaraja ${i} ms`)), i);
    r.then((h) => {
      clearTimeout(f), u(h);
    }, (h) => {
      clearTimeout(f), c(h);
    });
  });
}
async function by(r, i = Ty) {
  try {
    await cu(r.resume(), i, "resume");
  } catch {
  }
}
async function _y(r, i = Cy) {
  try {
    return r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof r.suspend == "function" && r.state === "running" && await cu(r.suspend(), i, "suspend"), r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await cu(r.resume(), i, "resume"), r.state !== "running" ? { ok: !1, reason: `tila ${r.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", c = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${c}` : c };
  }
}
async function Ay(r, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (c) => new Promise((f) => setTimeout(f, c))
} = {}) {
  const c = r(), f = o();
  await u(i);
  const h = (r() - c) * 1e3, m = o() - f;
  return h >= Bh * Math.max(i, m);
}
const Py = 2e3, Gl = { visible: !1, text: "", percent: null, announce: "" };
function Ly(r) {
  return r.complete ? 100 : r.total ? Math.min(99, Math.floor(r.received / r.total * 100)) : null;
}
class Ry {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), Gl;
    if (!i.complete) {
      this.doneUntil = 0;
      const c = Ly(i);
      if (c === null && o === "ladataan") return Gl;
      this.sawIncomplete = !0;
      const f = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, c === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: f } : { visible: !0, text: `Ladattu ${c} %`, percent: c, announce: f };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + Py, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : Gl;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const Oy = { visible: !1, text: "", percent: null, announce: "" }, $y = 1e3;
function Iy({ read: r, state: i }) {
  const o = _.useRef(new Ry()), [u, c] = _.useState(Oy), f = _.useRef(r);
  f.current = r, _.useEffect(() => {
    const m = setInterval(() => {
      const k = f.current(), y = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      c((v) => v.visible === y.visible && v.text === y.text && v.percent === y.percent && (y.announce === "" || v.announce === y.announce) && (y.visible || v.announce === "") ? v : { ...y, announce: y.visible ? y.announce || v.announce : "" });
    }, $y);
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
const Fy = _.memo(Iy, (r, i) => r.state === i.state), wu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), Dy = wu.get("soitin") === "vanha", cn = !Dy, zh = cn && typeof navigator < "u" && navigator.webdriver === !0, By = zh && wu.get("naytetaajuus") === "44100" ? 44100 : 48e3, zy = cn && wu.get("lataus") !== "koko";
function Vy() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const Ky = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let Vh = null;
function Uy() {
  return Uk(new URLSearchParams(location.search).get("kappale")) ?? Vh ?? Kk;
}
function Hy(r) {
  Vh = r;
  const i = new URL(location.href);
  Rh(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", Hk(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const Wy = {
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
}, Hf = 1e-3;
function Wf(r, i) {
  try {
    r.currentTime = i;
  } catch {
  }
}
function Gf(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Gy({ onBack: r }) {
  const i = _.useRef(null), o = _.useRef(null), u = _.useRef(null), c = _.useRef(0), f = _.useRef(new gh()), h = _.useRef(null), m = _.useRef(null), k = _.useRef(0), y = _.useRef(new My()), v = _.useRef(!1), g = _.useRef(!1), j = _.useRef(!1), [E, b] = _.useState(""), [S, N] = _.useState(!1), [D, A] = _.useState("tyhja"), [V, B] = _.useState(!1), [z, Z] = _.useState(Uy), $ = Wy[z], [P, K] = _.useState(!1), [W, me] = _.useState(!0), [Te, X] = _.useState(!0), [re, U] = _.useState(!1), [de, ce] = _.useState(!1), [Q, le] = _.useState(!1), [J, T] = _.useState(Av), [w] = _.useState(() => Hv()), ee = _.useRef(null), [ve, _e] = _.useState(""), [H, ie] = _.useState(0), [be, De] = _.useState(0), [ne, ae] = _.useState("");
  function oe(I = !1, fe, se) {
    const ue = i.current;
    if (ue)
      for (const he of [o.current, u.current])
        he && (!fe || he === fe) && f.current.align(ue, he, I, void 0, se);
  }
  function we() {
    return [
      ["backing", i.current, !0],
      ["guitar", o.current, W],
      ["vocals", u.current, Te]
    ];
  }
  function Ae(I = J, fe) {
    if (cn) {
      const se = m.current?.player;
      if (se) for (const [ue, , he] of we()) se.setLevel(ue, Ll(ue, I, fe?.[ue] ?? he));
      return;
    }
    for (const [se, ue, he] of we()) {
      if (!ue) continue;
      const xe = Ll(se, I, fe?.[se] ?? he);
      if (w === "webaudio" && ee.current?.routed(ue))
        ee.current.setLevel(ue, xe);
      else
        try {
          ue.volume = Ll(se, I);
        } catch {
        }
    }
  }
  function ye(I) {
    T(I), Pv(I), Ae(I);
  }
  function ge() {
    if (cn) {
      const I = m.current?.player;
      I?.playing && ie(I.pause());
    }
    c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), K(!1);
  }
  function Se(I) {
    if (I !== z) {
      cn && (k.current++, m.current?.player.release()), h.current = null, ge();
      for (const fe of [i.current, o.current, u.current])
        if (fe)
          try {
            fe.currentTime = 0;
          } catch {
          }
      ie(0), De(0), ae(""), N(!1), b(""), Z(I), Hy(I);
    }
  }
  function $e(I) {
    if (cn) {
      const ue = m.current?.player, he = Math.max(0, Math.min(I, be > 0 ? be : I));
      ie(he), ue?.state === "valmis" ? (h.current = null, ue.seek(he)) : h.current = he;
      return;
    }
    const fe = i.current;
    if (!fe || !Number.isFinite(I)) return;
    const se = Math.max(0, Math.min(I, Number.isFinite(fe.duration) ? fe.duration : I));
    h.current = se, ie(se), Wf(fe, se);
  }
  function Pe(I) {
    const fe = h.current;
    if (fe === null || I !== i.current || I.seeking) return;
    const se = Number.isFinite(I.duration) ? Math.min(fe, I.duration) : fe;
    if (se !== fe && (h.current = se, ie(se)), Math.abs(I.currentTime - se) < Hf) return;
    const ue = I.seekable;
    for (let he = 0; he < ue.length; he++)
      if (ue.start(he) <= se && se <= ue.end(he)) {
        Wf(I, se);
        return;
      }
  }
  function Be(I) {
    if (I !== i.current) return;
    const fe = h.current;
    if (fe === null)
      ie(I.currentTime);
    else if (I.readyState >= 1 && !I.seeking && Math.abs(I.currentTime - fe) < Hf) {
      h.current = null, oe(!0);
      return;
    }
    I.paused || oe();
  }
  function Ge() {
    if (m.current) return m.current;
    try {
      const I = ly({ sampleRate: By }), fe = new Wl(I, { progressive: zy });
      return fe.onStateChange = A, fe.onWaitingChange = B, fe.onError = (se) => {
        const ue = fe.position();
        h.current = ue, K(!1), ie(ue), ae(`Toisto keskeytyi (${se}). Paina Soita uudelleen.`);
      }, fe.onEnded = () => {
        K(!1), ie(fe.duration);
      }, I.onstatechange = () => {
        I.state === "interrupted" && (j.current = !0), I.state !== "running" && fe.playing && (ie(fe.pause()), K(!1));
      }, y.current.reset(), v.current = !1, m.current = { context: I, player: fe }, j.current = !1, Ae(), fe.setLoop(re), zh && (window.__kappaleD1 = { context: I, player: fe }), m.current;
    } catch (I) {
      return ae("Web Audio ei ole käytettävissä tässä selaimessa. " + (I instanceof Error ? I.message : "")), N(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const I = m.current;
    m.current = null, I && (I.context.onstatechange = null, I.player.dispose(), I.context.close().catch(() => {
    })), y.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function Je(I, fe) {
    g.current = !0, b("Palautetaan ääntä…");
    try {
      const se = await _y(I), ue = se.ok && await Ay(() => I.currentTime);
      if (fe !== k.current) return !1;
      if (y.current.reset(), ue)
        return v.current = !1, !0;
      if (se.reason?.startsWith("NotAllowedError"))
        return ae("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const he = h.current ?? m.current?.player.position() ?? 0;
      return Fe(), h.current = he, ie(he), A("tyhja"), ae("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, b("");
    }
  }
  function st() {
    const I = m.current?.player, fe = h.current ?? (I?.state === "valmis" ? I.position() : H);
    Fe(), h.current = fe > 0 ? fe : null, ie(fe), A("tyhja");
  }
  async function Ot() {
    if (g.current) return;
    b("");
    const I = m.current?.player;
    if (I && (I.state === "ladataan" || I.state === "puretaan")) {
      k.current++, I.cancel();
      return;
    }
    j.current && m.current && !P && st();
    const fe = Ge();
    if (!fe) return;
    const { context: se, player: ue } = fe;
    if (P) {
      ie(ue.pause()), K(!1);
      return;
    }
    const he = se.state === "running" ? Promise.resolve() : by(se);
    ae(""), N(!1);
    const xe = ++k.current;
    if (ue.state !== "valmis") {
      const tt = await ue.load({ backing: $.backing, guitar: $.guitar, vocals: $.vocals });
      if (xe !== k.current) return;
      if (tt === "virhe") {
        const vt = ue instanceof Wl ? ue.errorKind : "lataus", Et = vt === "kalibrointi" || vt === "naytetaajuus";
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
    if (v.current || y.current.status() === "stalled") {
      if (!await Je(se, xe) || xe !== k.current) return;
      if (j.current) {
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
    const I = i.current, fe = o.current, se = u.current;
    if (!I || !fe || !se) return;
    if (P) {
      ge();
      return;
    }
    ae("");
    const ue = h.current ?? I.currentTime;
    if (Number.isFinite(I.duration) && ue >= I.duration - 0.05 && $e(0), Pe(I), w === "webaudio") {
      const Oe = ee.current ??= new Qv(), tt = Oe.unlock() && [I, fe, se].map((vt) => Oe.route(vt)).every(Boolean);
      _e(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Ae(), fe.muted = !W, se.muted = !Te, oe(!0, void 0, Rv);
    const he = ++c.current;
    W || fe.pause(), Te || se.pause();
    const xe = [I, ...W ? [fe] : [], ...Te ? [se] : []];
    if (!yh(xe)) {
      $v(xe);
      const Oe = await Iv(xe, Ov, () => he !== c.current);
      if (Oe === "ohitettu" || he !== c.current) return;
      if (Oe === "virhe") {
        ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (f.current.hold(performance.now() + pf), await Promise.all(xe.map((Oe) => Oe.play())), he !== c.current) return;
      if (f.current.hold(performance.now() + pf), oe(), K(!0), w === "webaudio" && ee.current?.routed(I)) {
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
  function it(I) {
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
    const I = y.current, fe = () => {
      I.reset(), document.hidden && m.current && (j.current = !0);
    };
    document.addEventListener("visibilitychange", fe);
    const se = Ky(), ue = () => {
      se?.state === "interrupted" && m.current && (j.current = !0);
    };
    se?.addEventListener?.("statechange", ue);
    const he = setInterval(() => {
      const xe = m.current;
      if (!xe || document.hidden || xe.context.state !== "running" || g.current) {
        I.reset();
        return;
      }
      I.sample(xe.context.currentTime, performance.now()), !(!xe.player.playing || I.status(Ny) !== "stalled") && (v.current = !0, ie(xe.player.pause()), K(!1), ae("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(he), document.removeEventListener("visibilitychange", fe), se?.removeEventListener?.("statechange", ue);
    };
  }, []), _.useEffect(() => {
    Ae();
  }, [z]), _.useEffect(() => {
    m.current?.player.setLoop(re);
  }, [re]), _.useEffect(() => {
    if (!cn || !P) return;
    let I = 0, fe = "", se = 0;
    const ue = () => {
      const he = m.current?.player;
      if (he?.playing) {
        const xe = he.audiblePosition(), Oe = ju(xe, z), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
        (tt !== fe || vt - se > 250) && (fe = tt, se = vt, ie(xe));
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
          Gf(H),
          " / ",
          Gf(be)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: W,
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
        S && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          " ",
          /* @__PURE__ */ a.jsx("a", { href: Vy(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      E && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: E }),
      cn && V && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(Fy, { state: D, read: () => {
        const I = m.current?.player;
        return I instanceof Wl ? { status: I.downloadStatus, state: I.state } : null;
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
              I.currentTarget !== i.current || I.currentTarget.loop || (h.current = null, o.current?.pause(), u.current?.pause(), K(!1), ie(I.currentTarget.duration));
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
            muted: !W,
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
        I.preventDefault(), ce((fe) => !fe);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(ty, { version: z, position: H, loop: re, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), le((fe) => !fe);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(sy, { open: Q })
    ] })
  ] });
}
const du = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Oa = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), Kh = (r) => {
  const i = Math.round(r);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, fu = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function Qy(r, i, o, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${fu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function Uh({ frame: r, threshold: i }) {
  const o = r?.rms ?? 0, u = mr(o), c = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${c}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${Oa(Math.max(-60, u), 0)} desibeliä${o >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${xf(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${xf(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function Yy({ mic: r, frame: i, heard: o, s: u, now: c }) {
  const f = Ch(r.phase, i), h = o && c - o.at < 1500 ? o : null, m = f === "pitch" || f === "untuned" || h ? h ? `Kuulen: ${ze(h.midi, u.flats, !0)} · ${Kh(h.cents)} senttiä${h.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : f === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : f === "silent" ? "Kuuntelen… soita sävel" : du[f];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${f}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ a.jsx(Uh, { frame: i, threshold: u.minRms })
  ] });
}
function Jy({ mic: r, frame: i, heard: o, accepted: u, now: c, s: f, change: h, devices: m, locked: k, calibrating: y, calibration: v, onTest: g, onStop: j, onCalibrate: E }) {
  const b = _.useId(), S = Ch(r.phase, i), N = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", D = r.phase === "on", A = o && c - o.at < 1500 ? o : null, V = A && (S === "pitch" || S === "untuned"), B = D && (i?.peak ?? 0) >= 0.98, z = r.phase === "error" ? [] : Qy(S, f, r.info, B), Z = !f.device || m.some((P) => P.deviceId === f.device), $ = (P, K) => h({ ...f, [P]: K });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${b}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: f.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${S}`, "data-testid": "mic-state", "data-reading": S, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : du[S],
      S === "pitch" && A ? ` ${ze(A.midi, f.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${fu(r.info)}.` : r.phase === "error" ? r.error : du[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    D && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          fu(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(Uh, { frame: i, threshold: f.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Oa(Math.max(-60, mr(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: A ? ze(A.midi, f.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: A ? `${Oa(A.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: A ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          Kh(A.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${A.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, A.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: A ? `${Math.round(A.clarity * 100)} %` : i?.clarity !== void 0 && S === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(f.clarity * 100)} %` : "–" })
      ] })
    ] }),
    D && u && c - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      ze(u.midi, f.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    z.length > 0 && D && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: z.map((P) => /* @__PURE__ */ a.jsx("li", { children: P }, P)) }),
    r.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      N ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: j, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: f.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      N && D && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: y, onClick: E, children: y ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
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
              m.map((P, K) => /* @__PURE__ */ a.jsx("option", { value: P.deviceId, children: P.label || `Äänitulo ${K + 1}` }, P.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-rms`, children: [
              "Äänikynnys · ",
              Oa(mr(f.minRms), 0),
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
          m.length ? "Valitse äänikortin soitintulo, jos kitara on kytketty siihen." : "Laitteet näkyvät luettelossa, kun olet sallinut mikrofonin kerran.",
          " Oletusarvot sopivat useimmille. Jos hiljaiset sävelet eivät rekisteröidy, laske äänikynnystä. Jos taustamelu häiritsee, mittaa taustakohina testin aikana."
        ] })
      ] })
    ] })
  ] });
}
const Xy = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Ai[r.mode === "caged" ? "maj" : r.chord].tones, Qf = (r, i) => Xy(r).find(([o]) => o === i)?.[1], Hh = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Zy = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function qy(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function eg(r, i, o, u, c) {
  return i.choices === "degree" ? `Oikein! ${as(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : Hh(r) ? `Oikein! ${i.degree}. aste on ${as(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${ze(i.reference, r.flats, !0)} → ${i.name} on ${os[i.interval]} ${Zy(i)}.` : r.mode === "notes" ? o === "board" && c ? `Oikein! ${ze(c.midi, r.flats)} on ${Xf[c.string]}: ${Pi(c.fret)}.` : `Oikein! Soitit sävelen ${ze(u, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function tg(r, i, o, u, c) {
  if (o === "note") return `Ei ${ze(u, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${Qf(r, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const f = Ye(c.midi) === Ye(i.midi);
  if (r.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${tn[c.string]}-kieli. Etsi sävel ${pu[i.position.string]}.` : f ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(c.midi, r.flats)}. Etsi ${i.name}.`;
  if (Hh(r)) {
    const h = Ye(c.midi - r.root), m = Qf(r, h), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? f && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : f ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${as(r.root, h, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(c.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return f ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(c.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function ng(r, i, o) {
  const u = ze(o, r.flats, !0);
  return Ye(o) === Ye(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function Wh(r, i = !1) {
  const o = r.split(":"), u = (h) => Number(o[h]), c = (...h) => h.every((m) => Number.isInteger(u(m))), f = (h, m) => tn[h] ? `${tn[h]}-kieli, ${Pi(m)}` : null;
  switch (o[0]) {
    case "notes":
      return c(1, 2) ? f(u(1), u(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${ze(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && c(1) ? `Kuule ja toista: ${ze(u(1), i, !0)}` : c(1, 2) && f(u(1), u(2)) ? `Kuule ja toista: ${f(u(1), u(2))}` : null;
    case "interval":
      return c(1) && os[u(1)] ? `${os[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const h = o[2];
      if (!c(1, 3) || !Ai[h]) return null;
      const m = Ai[h].tones.find(([k]) => k === u(3))?.[1];
      return m ? `${Zf(u(1), h)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const h = Ke.SCALES[o[2]];
      if (!c(1) || !h) return null;
      const m = `${di(u(1))}-${h.name}`;
      if (o.length === 5 && c(3)) {
        const k = Ke.scaleNotes(h).find(([y]) => y === u(3))?.[1];
        return k ? `${m}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && f(u(3), u(4)) ? `${m}: ${f(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const h = `${di(u(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && c(3)) {
        const m = Ai.maj.tones.find(([k]) => k === u(3))?.[1];
        return m ? `${h}: ${m}. aste` : null;
      }
      return c(3, 4) && f(u(3), u(4)) ? `${h}: ${f(u(3), u(4))}` : null;
    }
    default:
      return null;
  }
}
function Yf(r) {
  return Object.entries(r).flatMap(([i, o]) => {
    const [u, c, f, ...h] = i.split(":");
    return !h.length || !["solo", "guided"].includes(f) ? [] : [{ key: i, input: u, check: c, guided: f === "guided", item: h.join(":"), mode: h[0], stat: o }];
  });
}
const hu = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", ig = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function rg(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${ur(r.mode)}${r.hints ? ` · ${Va[r.hints].title}` : ""} · ${i} · keskimäärin ${hu(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function sg({ store: r, s: i, locked: o, changed: u }) {
  const [c, f] = _.useState(""), h = _.useRef(null), { recent: m, sessions: k, stats: y } = r.data, v = Li(i), g = ih(i), j = [...new Set(m.map((A) => A.mode))].map((A) => {
    const V = m.filter((B) => B.mode === A);
    return { mode: A, ...ql(V), last: Math.max(...V.map((B) => B.at)) };
  }).sort((A, V) => V.last - A.last), E = Yf(y).filter((A) => !A.guided && A.mode === i.mode && A.input === v && A.check === g && A.stat.attempts >= 3).map((A) => ({ ...A, score: vu(A.stat), text: Wh(A.item, i.flats) })).filter((A) => A.text && A.score < 0.8).sort((A, V) => A.score - V.score).slice(0, 5), b = Yf(y).reduce((A, V) => A + V.stat.attempts, 0);
  function S() {
    const A = new Blob([JSON.stringify(r.data, null, 2)], { type: "application/json" }), V = URL.createObjectURL(A), B = document.createElement("a");
    B.href = V, B.download = "musiikin-kartta-harjoittelu.json", B.click(), setTimeout(() => URL.revokeObjectURL(V), 1e3);
  }
  async function N(A) {
    if (A)
      try {
        const V = await A.text();
        if (b && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await r.restore(V), f(r.warning ? "" : "Varmuuskopio palautettu."), u();
      } catch {
        f("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        h.current && (h.current.value = "");
      }
  }
  async function D() {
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
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: ur(A.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: A.count }),
          /* @__PURE__ */ a.jsx("td", { children: A.solo ? `${A.soloFirst}/${A.solo} · ${Math.round(A.soloFirst / A.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: A.guided }),
          /* @__PURE__ */ a.jsx("td", { children: hu(A.ms / A.count) })
        ] }, A.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    E.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        ur(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: E.map((A) => /* @__PURE__ */ a.jsxs("li", { children: [
        A.text,
        " · viime aikoina ",
        Math.round(us(A.stat) * 100),
        " % heti oikein · ",
        hu(cs(A.stat))
      ] }, A.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: b ? `Harjoituksessa ${ur(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        ig[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(pv, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: y, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      k.length ? /* @__PURE__ */ a.jsx("ul", { children: k.slice(-10).reverse().map((A) => /* @__PURE__ */ a.jsx("li", { children: rg(A) }, A.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Tulokset ovat vain tämän selaimen muistissa. Lataa varmuuskopio, jos haluat siirtää ne toiseen selaimeen tai säilyttää ne selaintietojen tyhjennyksen yli." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: S, children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => h.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: h, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (A) => {
          N(A.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !b, onClick: D, children: "Poista harjoitustulokset" })
      ] }),
      c && /* @__PURE__ */ a.jsx("p", { role: "status", children: c })
    ] }),
    r.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: r.warning })
  ] });
}
function ag() {
  try {
    return new of(localStorage, navigator.locks);
  } catch {
    return new of();
  }
}
const Jf = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), og = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", lg = [0, 2, 4, 5, 7, 9, 11];
function ug(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function cg() {
  const [r] = _.useState(ag), [i, o] = _.useState(() => nv(location.search, r.data.settings)), [, u] = _.useReducer((R) => R + 1, 0);
  _.useEffect(() => r.subscribe(u), [r]);
  const c = _.useRef(null), f = _.useRef(new gk()), h = _.useRef(new hs()), m = _.useRef(0), k = _.useRef(), y = _.useRef(), v = _.useRef(null), g = _.useRef(0), j = _.useRef(null), E = _.useRef(i);
  E.current = i;
  const [b, S] = _.useState({ phase: "off", purpose: "none" }), N = _.useRef(b), D = (R) => {
    N.current = R, S(R);
  }, [A, V] = _.useState(null), [B, z] = _.useState(null), [Z, $] = _.useState(null), [P, K] = _.useState(0), [W, me] = _.useState([]), [Te, X] = _.useState(!1), [re, U] = _.useState(!1), [de, ce] = _.useState(""), [Q, le] = _.useState("info"), [J, T] = _.useState(""), [w, ee] = _.useState(0), [ve, _e] = _.useState([]), [H, ie] = _.useState([]), [be, De] = _.useState(null), [ne, ae] = _.useState(!1), [oe, we] = _.useState(""), [Ae, ye] = _.useState(""), [ge, Se] = _.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : Rh(R.get("kappale")) ? "songs" : Cv(R.get("polku"));
  }), [$e, Pe] = _.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.get("polku") === "otelauta" && R.get("harjoitus") === "savelten-etsinta";
  });
  function Be() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), Pe(!0);
  }
  function Ge() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), Pe(!1);
  }
  function Fe() {
    Se(null), Pe(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Je = () => {
    ik().then(me).catch(() => {
    });
  };
  function st() {
    clearTimeout(y.current), v.current = null, ae(!1);
  }
  function Ot() {
    V(null), z(null), $(null);
  }
  function at() {
    f.current.stop(), st(), D({ phase: "off", purpose: "none" }), Ot();
  }
  async function Ve(R) {
    if (f.current.active && N.current.phase === "on")
      return st(), D({ ...N.current, purpose: R }), f.current.rearm(), !0;
    D({ phase: "requesting", purpose: R }), Ot();
    try {
      const ke = await f.current.start(E.current.device, {
        ...Jf(E.current),
        onFrame: (Xe) => fe.current.frame(Xe),
        onStableNote: (Xe) => fe.current.stable(Xe)
      }, () => fe.current.lost());
      return ke ? (D({ phase: "on", purpose: R, info: ke }), Je(), !0) : !1;
    } catch (ke) {
      return D({ phase: "error", purpose: "none", error: yk(ke) }), !1;
    }
  }
  function it(R) {
    v.current?.push(R.rms);
    const ke = performance.now();
    ke - g.current < 66 || (g.current = ke, V(R), K(ke), R.midi !== void 0 && R.frequency !== void 0 && z({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: ke }));
  }
  function _t(R) {
    N.current.purpose === "test" ? $(R) : N.current.purpose === "round" && Bt(R.midi, "mic", void 0, R.heldMs);
  }
  function I() {
    const R = N.current.purpose === "round";
    st(), Ot(), D({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const ke = c.current;
    R && ke && ["active", "feedback", "paused"].includes(ke.phase) && (Oe(), U(!1), ke.pause(), T("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const fe = _.useRef({ frame: it, stable: _t, lost: I });
  fe.current = { frame: it, stable: _t, lost: I };
  function se(R) {
    const ke = ls(R), Xe = ke.device !== E.current.device;
    r.settings(ke, E.current), E.current = ke, o(ke), T(""), f.current.active && (Xe && N.current.purpose === "test" ? (at(), Ve("test")) : f.current.setOptions(Jf(ke)));
  }
  function ue(R) {
    ye(""), c.current = null, Pe(!1), Se(R);
  }
  function he() {
    we(""), Ve("test");
  }
  function xe() {
    N.current.phase !== "on" || N.current.purpose !== "test" || (st(), v.current = [], ae(!0), we("Mitataan taustakohinaa kolme sekuntia. Älä soita."), y.current = setTimeout(() => {
      const R = v.current ?? [];
      if (st(), R.length < 10) {
        we("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: ke, noise: Xe, loud: xt } = xk(R);
      se({ ...E.current, minRms: ke }), we(`Taustakohina on ${Math.round(mr(Xe))} dB ja äänikynnys nyt ${Math.round(mr(ke))} dB. ${xt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    m.current++, clearTimeout(k.current), h.current.stop();
  }
  function tt(R, ke) {
    const Xe = [...R.results], xt = Date.now();
    return (nt) => {
      const Nt = nt === void 0 ? Xe : Xe.filter((jt) => jt.at > nt);
      if (!Nt.length) return null;
      const hn = ql(Nt);
      return {
        id: R.id,
        mode: R.settings.mode,
        count: hn.count,
        first: hn.first,
        ms: hn.ms,
        solo: hn.solo,
        soloFirst: hn.soloFirst,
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
    R.pause(), f.current.pause(), U(!0), le("info"), ce("Kuuntele…"), u();
    try {
      await h.current.play(R.question.sound);
    } catch {
      ke === m.current && T("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    ke !== m.current || c.current !== R || (R.resume(), f.current.resume(), U(!1), ce(""), u());
  }
  async function Et(R) {
    _e([]), ie([]), De(null), T(""), ee(R.hintLevel), f.current.rearm(), le("info"), ce(""), u(), R.question?.sound.length && await vt(R);
  }
  async function Tn() {
    const R = E.current, ke = Xl(R);
    if (ke) {
      T(ke);
      return;
    }
    Oe();
    const Xe = m.current;
    if (T(""), we(""), ye(""), Na(R)) {
      X(!0);
      const nt = await Ve("round");
      if (Xe !== m.current) return;
      if (X(!1), !nt) {
        T("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else N.current.phase !== "off" && at();
    const xt = new Nv(
      R,
      () => r.data.stats,
      (nt) => {
        r.record(nt, tt(xt, !1));
      }
    );
    try {
      xt.start();
    } catch (nt) {
      N.current.purpose === "round" && at(), T(nt instanceof Error ? nt.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = xt, requestAnimationFrame(() => j.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Et(xt);
  }
  function nn() {
    Oe(), X(!1), at();
  }
  function Bt(R, ke, Xe, xt = 0) {
    const nt = c.current, Nt = nt?.question;
    if (!nt || !Nt || nt.phase !== "active") return;
    const hn = nt.answer(R, ke, Xe, xt);
    if (hn !== "ignored") {
      if (hn === "candidate")
        De(R), le("bad"), ce(ng(nt.settings, Nt, R));
      else if (hn === "wrong")
        Xe ? _e((jt) => [...jt, Xe]) : ie((jt) => [...jt, R]), le("bad"), ce(tg(nt.settings, Nt, ke, R, Xe));
      else if (De(null), le("good"), ce(eg(nt.settings, Nt, ke, R, Xe)), nt.settings.advance) {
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
        mi(!1), T(ke instanceof Error ? ke.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (R.phase === "done") {
        mi(!0);
        return;
      }
      await Et(R);
    }
  }
  function mi(R = !1) {
    Oe(), U(!1), X(!1), (N.current.purpose === "round" || N.current.phase === "requesting") && at();
    const ke = c.current, Xe = m.current;
    ke?.stop(), De(null), ee(0), _e([]), ie([]), T("");
    const xt = () => {
      Xe === m.current && (ye(R ? "complete" : "stopped"), le("info"), ce(""), u());
    }, nt = ke && r.session(tt(ke, R));
    nt ? nt.then(xt) : xt();
  }
  function kr() {
    const R = c.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    Oe(), U(!1), R.pause();
    const ke = N.current.purpose === "round";
    ke && at(), le("info"), ce(`Harjoitus on tauolla.${ke ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function ms() {
    const R = c.current;
    if (!R || R.phase !== "paused" || re) return;
    Oe();
    const ke = m.current;
    if (T(""), Na(R.settings)) {
      X(!0);
      const Xe = await Ve("round");
      if (ke !== m.current) return;
      if (X(!1), !Xe) {
        T("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), le("info"), ce(""), u(), R.phase === "active" && (f.current.rearm(), R.question?.sound.length && await vt(R));
  }
  function yr(R) {
    const ke = c.current;
    !ke || ke.phase !== "active" || (ke.useHint(R), ee(R), u());
  }
  const pi = _.useRef({ hidden: () => {
  }, restored: () => {
  } });
  pi.current = {
    hidden: () => {
      const R = c.current;
      R && ["active", "feedback"].includes(R.phase) || re ? kr() : N.current.phase !== "off" && N.current.phase !== "error" && (Oe(), X(!1), at());
    },
    restored: () => {
      X(!1), U(!1), D({ phase: "off", purpose: "none" }), Ot(), u();
    }
  }, _.useEffect(() => {
    Je();
    const R = () => Je();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const ke = () => {
      m.current++, clearTimeout(k.current), clearTimeout(y.current), f.current.stop(), h.current.stop(), kk(), c.current?.pause();
    }, Xe = () => {
      document.hidden && pi.current.hidden();
    }, xt = (nt) => {
      nt.persisted && pi.current.restored();
    };
    return document.addEventListener("visibilitychange", Xe), window.addEventListener("pagehide", ke), window.addEventListener("pageshow", xt), () => {
      ke(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Xe), window.removeEventListener("pagehide", ke), window.removeEventListener("pageshow", xt);
    };
  }, []);
  const Oi = _.useRef(null), vi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${re}`;
  _.useEffect(() => {
    const R = c.current, ke = j.current, Xe = document.activeElement;
    !R || !ke || !(Xe === document.body || ke.contains(Xe)) || (R.phase === "feedback" ? Oi.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !re && (Xe === document.body || Xe === Oi.current) && ke.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [vi]);
  const He = c.current, rt = !!He && ["active", "paused", "feedback"].includes(He.phase), lt = rt ? He.settings : i, kt = rt ? He.question : void 0, Ut = !!kt && !!He?.answered, fn = rt && He.phase === "paused" && !re && !Ut, zn = rt && He.phase === "active" && !re, gr = rt ? null : Xl(i), xr = rt || Te, ps = Ri(lt), bn = kv(lt), Vn = kt && !Ut ? w : 0, $i = kt ? Ev(lt, kt, Ut ? 2 : Vn) : { marks: [], text: "" }, vs = [...new Map([...$i.marks, ...Ut ? [] : ve.map((R) => ({ ...R, label: ze(R.midi, lt.flats), kind: "wrong" }))].map((R) => [qe(R), R])).values()], ks = rt && Na(lt), ys = !!kt && !fn && (kt.choices === "position" || vs.length > 0), At = He ? ql(He.results) : null, gs = !He || lt.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", xs = He && !rt ? He.results.filter((R) => R.errors > 0 || R.hint) : [], [Ha, ft] = ug(lt), Kn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
    Kn,
    xn,
    /* @__PURE__ */ a.jsx(Mv, { onSelect: ue })
  ] }) : !rt && ge === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    xn,
    /* @__PURE__ */ a.jsx($k, { onBack: Fe })
  ] }) : !rt && ge === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    xn,
    $e ? /* @__PURE__ */ a.jsx(Ik, { onBack: Ge }) : /* @__PURE__ */ a.jsx(bv, { onBack: Fe, onNotes: Be })
  ] }) : !rt && ge === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    xn,
    /* @__PURE__ */ a.jsx(Bk, { onBack: Fe })
  ] }) : !rt && ge === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    xn,
    /* @__PURE__ */ a.jsx(Gy, { onBack: Fe })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    xn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: Ha, children: [
      "Lue tämän harjoituksen teoria: ",
      ft,
      " →"
    ] }) }),
    ge !== "legacy" && /* @__PURE__ */ a.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
        rt && mi(), Fe();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ a.jsx("h2", { children: ge === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ a.jsx("p", { children: ge === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    rt ? /* @__PURE__ */ a.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ a.jsx("strong", { children: ur(lt.mode) }),
      " · ",
      df(lt)
    ] }) : ge === "legacy" ? /* @__PURE__ */ a.jsx(ff, { s: i, change: se, locked: xr, problem: gr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(ff, { s: i, change: se, locked: xr, problem: gr })
    ] }),
    !rt && (ge === "legacy" || Na(i)) && /* @__PURE__ */ a.jsx(
      Jy,
      {
        mic: b,
        frame: A,
        heard: B,
        accepted: Z,
        now: P,
        s: i,
        change: se,
        devices: W,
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
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: ur(lt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: rt ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${Va[lt.hints].title}${gs}${He.phase === "paused" && !re ? " · tauolla" : ""}` : Ae === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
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
              /* @__PURE__ */ a.jsx("dd", { children: og(At.ms / At.count) })
            ] })
          ] }),
          At.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          xs.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(xs.map((R) => Wh(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: df(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Te ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: nn, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !!gr, onClick: () => {
          Tn();
        }, children: He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      rt && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: fn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: fn ? "Kysymys palaa näkyviin, kun jatkat." : re ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : qy(lt, kt) }),
        He.hintLevel > 0 && !Ut && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: lt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        ks && /* @__PURE__ */ a.jsx(Yy, { mic: b, frame: A, heard: B, s: lt, now: P }),
        kt.choices === "note" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (lt.accidentals ? Array.from({ length: 12 }, (R, ke) => ke) : lg).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.midi % 12 ? "right" : "", disabled: !zn || H.includes(R), onClick: () => Bt(R, "note"), children: ze(R, lt.flats) }, R)) }),
        kt.choices === "degree" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (lt.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[lt.scale]) : Ai[lt.chord].tones).map(([R, ke]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.interval ? "right" : "", disabled: !zn || H.includes(R), onClick: () => Bt(R, "degree"), children: ke }, R)) }),
        ys && /* @__PURE__ */ a.jsx(
          fi,
          {
            area: bn,
            marks: vs,
            disabled: !zn || kt.choices !== "position" || lt.input === "mic",
            onAnswer: (R) => Bt(R.midi, "board", R),
            caption: ps.fixed === "shape" ? `${lt.shape}-muodon alue` : ps.fixed === "box" ? `Boksin ${lt.box} alue` : "Otelauta"
          }
        ),
        !Ut && !fn && Vn > 0 && $i.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: $i.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${Q}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: de }),
        be !== null && He.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), ce("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Oi, onClick: () => {
            Mn();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Ut && !re && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Vn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => yr(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Vn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => yr(2), children: "Näytä vastaus" }),
            Vn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(0), children: "Piilota vihje" })
          ] }),
          kt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !zn, onClick: () => {
            vt(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !re ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Te, onClick: () => {
            ms();
          }, children: Te ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: kr, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => mi(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && lt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: At?.count ? `Vastattu ${At.count} · itsenäisesti heti oikein ${At.soloFirst}/${At.solo}${At.guided ? ` · vihjeen kanssa ${At.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !rt && J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J })
    ] }),
    !rt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Ke.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: iv(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(sg, { store: r, s: i, locked: xr, changed: () => {
        const R = ls(r.data.settings);
        E.current = R, o(R), u();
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
Bp.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(cg, {}));
//# sourceMappingURL=app.js.map
