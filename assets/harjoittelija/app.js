function Yp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Fl = { exports: {} }, os = {}, Dl = { exports: {} }, Ue = {};
var lh;
function Jp() {
  if (lh) return Ue;
  lh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), f = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function j(T) {
    return T === null || typeof T != "object" ? null : (T = g && T[g] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var S = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, N = {};
  function w(T, E, ee) {
    this.props = T, this.context = E, this.refs = N, this.updater = ee || S;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(T, E) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, E, "setState");
  }, w.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function I() {
  }
  I.prototype = w.prototype;
  function B(T, E, ee) {
    this.props = T, this.context = E, this.refs = N, this.updater = ee || S;
  }
  var P = B.prototype = new I();
  P.constructor = B, b(P, w.prototype), P.isPureReactComponent = !0;
  var z = Array.isArray, V = Object.prototype.hasOwnProperty, X = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function A(T, E, ee) {
    var ke, _e = {}, H = null, ie = null;
    if (E != null) for (ke in E.ref !== void 0 && (ie = E.ref), E.key !== void 0 && (H = "" + E.key), E) V.call(E, ke) && !O.hasOwnProperty(ke) && (_e[ke] = E[ke]);
    var Me = arguments.length - 2;
    if (Me === 1) _e.children = ee;
    else if (1 < Me) {
      for (var De = Array(Me), ne = 0; ne < Me; ne++) De[ne] = arguments[ne + 2];
      _e.children = De;
    }
    if (T && T.defaultProps) for (ke in Me = T.defaultProps, Me) _e[ke] === void 0 && (_e[ke] = Me[ke]);
    return { $$typeof: r, type: T, key: H, ref: ie, props: _e, _owner: X.current };
  }
  function K(T, E) {
    return { $$typeof: r, type: T.type, key: E, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function W(T) {
    return typeof T == "object" && T !== null && T.$$typeof === r;
  }
  function me(T) {
    var E = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ee) {
      return E[ee];
    });
  }
  var Te = /\/+/g;
  function q(T, E) {
    return typeof T == "object" && T !== null && T.key != null ? me("" + T.key) : E.toString(36);
  }
  function re(T, E, ee, ke, _e) {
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
    if (ie) return ie = T, _e = _e(ie), T = ke === "" ? "." + q(ie, 0) : ke, z(_e) ? (ee = "", T != null && (ee = T.replace(Te, "$&/") + "/"), re(_e, E, ee, "", function(ne) {
      return ne;
    })) : _e != null && (W(_e) && (_e = K(_e, ee + (!_e.key || ie && ie.key === _e.key ? "" : ("" + _e.key).replace(Te, "$&/") + "/") + T)), E.push(_e)), 1;
    if (ie = 0, ke = ke === "" ? "." : ke + ":", z(T)) for (var Me = 0; Me < T.length; Me++) {
      H = T[Me];
      var De = ke + q(H, Me);
      ie += re(H, E, ee, De, _e);
    }
    else if (De = j(T), typeof De == "function") for (T = De.call(T), Me = 0; !(H = T.next()).done; ) H = H.value, De = ke + q(H, Me++), ie += re(H, E, ee, De, _e);
    else if (H === "object") throw E = String(T), Error("Objects are not valid as a React child (found: " + (E === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : E) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function U(T, E, ee) {
    if (T == null) return T;
    var ke = [], _e = 0;
    return re(T, ke, "", "", function(H) {
      return E.call(ee, H, _e++);
    }), ke;
  }
  function de(T) {
    if (T._status === -1) {
      var E = T._result;
      E = E(), E.then(function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ee);
      }, function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ee);
      }), T._status === -1 && (T._status = 0, T._result = E);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var ce = { current: null }, Q = { transition: null }, le = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: Q, ReactCurrentOwner: X };
  function J() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ue.Children = { map: U, forEach: function(T, E, ee) {
    U(T, function() {
      E.apply(this, arguments);
    }, ee);
  }, count: function(T) {
    var E = 0;
    return U(T, function() {
      E++;
    }), E;
  }, toArray: function(T) {
    return U(T, function(E) {
      return E;
    }) || [];
  }, only: function(T) {
    if (!W(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Ue.Component = w, Ue.Fragment = o, Ue.Profiler = c, Ue.PureComponent = B, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Ue.act = J, Ue.cloneElement = function(T, E, ee) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var ke = b({}, T.props), _e = T.key, H = T.ref, ie = T._owner;
    if (E != null) {
      if (E.ref !== void 0 && (H = E.ref, ie = X.current), E.key !== void 0 && (_e = "" + E.key), T.type && T.type.defaultProps) var Me = T.type.defaultProps;
      for (De in E) V.call(E, De) && !O.hasOwnProperty(De) && (ke[De] = E[De] === void 0 && Me !== void 0 ? Me[De] : E[De]);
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
    return T = { $$typeof: f, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: d, _context: T }, T.Consumer = T;
  }, Ue.createElement = A, Ue.createFactory = function(T) {
    var E = A.bind(null, T);
    return E.type = T, E;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Ue.isValidElement = W, Ue.lazy = function(T) {
    return { $$typeof: v, _payload: { _status: -1, _result: T }, _init: de };
  }, Ue.memo = function(T, E) {
    return { $$typeof: y, type: T, compare: E === void 0 ? null : E };
  }, Ue.startTransition = function(T) {
    var E = Q.transition;
    Q.transition = {};
    try {
      T();
    } finally {
      Q.transition = E;
    }
  }, Ue.unstable_act = J, Ue.useCallback = function(T, E) {
    return ce.current.useCallback(T, E);
  }, Ue.useContext = function(T) {
    return ce.current.useContext(T);
  }, Ue.useDebugValue = function() {
  }, Ue.useDeferredValue = function(T) {
    return ce.current.useDeferredValue(T);
  }, Ue.useEffect = function(T, E) {
    return ce.current.useEffect(T, E);
  }, Ue.useId = function() {
    return ce.current.useId();
  }, Ue.useImperativeHandle = function(T, E, ee) {
    return ce.current.useImperativeHandle(T, E, ee);
  }, Ue.useInsertionEffect = function(T, E) {
    return ce.current.useInsertionEffect(T, E);
  }, Ue.useLayoutEffect = function(T, E) {
    return ce.current.useLayoutEffect(T, E);
  }, Ue.useMemo = function(T, E) {
    return ce.current.useMemo(T, E);
  }, Ue.useReducer = function(T, E, ee) {
    return ce.current.useReducer(T, E, ee);
  }, Ue.useRef = function(T) {
    return ce.current.useRef(T);
  }, Ue.useState = function(T) {
    return ce.current.useState(T);
  }, Ue.useSyncExternalStore = function(T, E, ee) {
    return ce.current.useSyncExternalStore(T, E, ee);
  }, Ue.useTransition = function() {
    return ce.current.useTransition();
  }, Ue.version = "18.3.1", Ue;
}
var uh;
function bu() {
  return uh || (uh = 1, Dl.exports = Jp()), Dl.exports;
}
var ch;
function Xp() {
  if (ch) return os;
  ch = 1;
  var r = bu(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(m, k, y) {
    var v, g = {}, j = null, S = null;
    y !== void 0 && (j = "" + y), k.key !== void 0 && (j = "" + k.key), k.ref !== void 0 && (S = k.ref);
    for (v in k) u.call(k, v) && !d.hasOwnProperty(v) && (g[v] = k[v]);
    if (m && m.defaultProps) for (v in k = m.defaultProps, k) g[v] === void 0 && (g[v] = k[v]);
    return { $$typeof: i, type: m, key: j, ref: S, props: g, _owner: c.current };
  }
  return os.Fragment = o, os.jsx = f, os.jsxs = f, os;
}
var dh;
function qp() {
  return dh || (dh = 1, Fl.exports = Xp()), Fl.exports;
}
var a = qp(), _ = bu(), Ra = {}, Bl = { exports: {} }, Jt = {}, zl = { exports: {} }, Vl = {};
var hh;
function Zp() {
  return hh || (hh = 1, (function(r) {
    function i(Q, le) {
      var J = Q.length;
      Q.push(le);
      e: for (; 0 < J; ) {
        var T = J - 1 >>> 1, E = Q[T];
        if (0 < c(E, le)) Q[T] = le, Q[J] = E, J = T;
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
        e: for (var T = 0, E = Q.length, ee = E >>> 1; T < ee; ) {
          var ke = 2 * (T + 1) - 1, _e = Q[ke], H = ke + 1, ie = Q[H];
          if (0 > c(_e, J)) H < E && 0 > c(ie, _e) ? (Q[T] = ie, Q[H] = J, T = H) : (Q[T] = _e, Q[ke] = J, T = ke);
          else if (H < E && 0 > c(ie, J)) Q[T] = ie, Q[H] = J, T = H;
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
      var f = Date, m = f.now();
      r.unstable_now = function() {
        return f.now() - m;
      };
    }
    var k = [], y = [], v = 1, g = null, j = 3, S = !1, b = !1, N = !1, w = typeof setTimeout == "function" ? setTimeout : null, I = typeof clearTimeout == "function" ? clearTimeout : null, B = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function P(Q) {
      for (var le = o(y); le !== null; ) {
        if (le.callback === null) u(y);
        else if (le.startTime <= Q) u(y), le.sortIndex = le.expirationTime, i(k, le);
        else break;
        le = o(y);
      }
    }
    function z(Q) {
      if (N = !1, P(Q), !b) if (o(k) !== null) b = !0, de(V);
      else {
        var le = o(y);
        le !== null && ce(z, le.startTime - Q);
      }
    }
    function V(Q, le) {
      b = !1, N && (N = !1, I(A), A = -1), S = !0;
      var J = j;
      try {
        for (P(le), g = o(k); g !== null && (!(g.expirationTime > le) || Q && !me()); ) {
          var T = g.callback;
          if (typeof T == "function") {
            g.callback = null, j = g.priorityLevel;
            var E = T(g.expirationTime <= le);
            le = r.unstable_now(), typeof E == "function" ? g.callback = E : g === o(k) && u(k), P(le);
          } else u(k);
          g = o(k);
        }
        if (g !== null) var ee = !0;
        else {
          var ke = o(y);
          ke !== null && ce(z, ke.startTime - le), ee = !1;
        }
        return ee;
      } finally {
        g = null, j = J, S = !1;
      }
    }
    var X = !1, O = null, A = -1, K = 5, W = -1;
    function me() {
      return !(r.unstable_now() - W < K);
    }
    function Te() {
      if (O !== null) {
        var Q = r.unstable_now();
        W = Q;
        var le = !0;
        try {
          le = O(!0, Q);
        } finally {
          le ? q() : (X = !1, O = null);
        }
      } else X = !1;
    }
    var q;
    if (typeof B == "function") q = function() {
      B(Te);
    };
    else if (typeof MessageChannel < "u") {
      var re = new MessageChannel(), U = re.port2;
      re.port1.onmessage = Te, q = function() {
        U.postMessage(null);
      };
    } else q = function() {
      w(Te, 0);
    };
    function de(Q) {
      O = Q, X || (X = !0, q());
    }
    function ce(Q, le) {
      A = w(function() {
        Q(r.unstable_now());
      }, le);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, r.unstable_continueExecution = function() {
      b || S || (b = !0, de(V));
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
          var E = -1;
          break;
        case 2:
          E = 250;
          break;
        case 5:
          E = 1073741823;
          break;
        case 4:
          E = 1e4;
          break;
        default:
          E = 5e3;
      }
      return E = J + E, Q = { id: v++, callback: le, priorityLevel: Q, startTime: J, expirationTime: E, sortIndex: -1 }, J > T ? (Q.sortIndex = J, i(y, Q), o(k) === null && Q === o(y) && (N ? (I(A), A = -1) : N = !0, ce(z, J - T))) : (Q.sortIndex = E, i(k, Q), b || S || (b = !0, de(V))), Q;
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
  })(Vl)), Vl;
}
var fh;
function ev() {
  return fh || (fh = 1, zl.exports = Zp()), zl.exports;
}
var mh;
function tv() {
  if (mh) return Jt;
  mh = 1;
  var r = bu(), i = ev();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), c = {};
  function d(e, t) {
    f(e, t), f(e + "Capture", t);
  }
  function f(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function j(e) {
    return k.call(g, e) ? !0 : k.call(v, e) ? !1 : y.test(e) ? g[e] = !0 : (v[e] = !0, !1);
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
  function N(e, t, n, s, l, h, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = h, this.removeEmptyString = p;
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
  var I = /[\-:]([a-z])/g;
  function B(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      I,
      B
    );
    w[t] = new N(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(I, B);
    w[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(I, B);
    w[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    w[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), w.xlinkHref = new N("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    w[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function P(e, t, n, s) {
    var l = w.hasOwnProperty(t) ? w[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, s) && (n = null), s || l === null ? j(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, s = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var z = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, V = /* @__PURE__ */ Symbol.for("react.element"), X = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.fragment"), A = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), W = /* @__PURE__ */ Symbol.for("react.provider"), me = /* @__PURE__ */ Symbol.for("react.context"), Te = /* @__PURE__ */ Symbol.for("react.forward_ref"), q = /* @__PURE__ */ Symbol.for("react.suspense"), re = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), de = /* @__PURE__ */ Symbol.for("react.lazy"), ce = /* @__PURE__ */ Symbol.for("react.offscreen"), Q = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var J = Object.assign, T;
  function E(e) {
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
`), h = s.stack.split(`
`), p = l.length - 1, x = h.length - 1; 1 <= p && 0 <= x && l[p] !== h[x]; ) x--;
        for (; 1 <= p && 0 <= x; p--, x--) if (l[p] !== h[x]) {
          if (p !== 1 || x !== 1)
            do
              if (p--, x--, 0 > x || l[p] !== h[x]) {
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
    return (e = e ? e.displayName || e.name : "") ? E(e) : "";
  }
  function _e(e) {
    switch (e.tag) {
      case 5:
        return E(e.type);
      case 16:
        return E("Lazy");
      case 13:
        return E("Suspense");
      case 19:
        return E("SuspenseList");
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
      case O:
        return "Fragment";
      case X:
        return "Portal";
      case K:
        return "Profiler";
      case A:
        return "StrictMode";
      case q:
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
  function ne(e) {
    var t = De(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), s = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, h = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(p) {
        s = "" + p, h.call(this, p);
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
    t = t.checked, t != null && P(e, "checked", t, !1);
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
  function Ge(e, t, n, s) {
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
  var je = J({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Oe(e, t) {
    if (t) {
      if (je[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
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
    if (e = Wr(e)) {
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
  function lt(e, t, n, s, l, h, p, x, C) {
    var D = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, D);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var kt = !1, Ut = null, hn = !1, zn = null, Cr = { onError: function(e) {
    kt = !0, Ut = e;
  } };
  function Tr(e, t, n, s, l, h, p, x, C) {
    kt = !1, Ut = null, lt.apply(Cr, arguments);
  }
  function Ns(e, t, n, s, l, h, p, x, C) {
    if (Tr.apply(this, arguments), kt) {
      if (kt) {
        var D = Ut;
        kt = !1, Ut = null;
      } else throw Error(o(198));
      hn || (hn = !0, zn = D);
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
      var h = l.alternate;
      if (h === null) {
        if (s = l.return, s !== null) {
          n = s;
          continue;
        }
        break;
      }
      if (l.child === h.child) {
        for (h = l.child; h; ) {
          if (h === n) return zi(l), e;
          if (h === s) return zi(l), t;
          h = h.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) n = l, s = h;
      else {
        for (var p = !1, x = l.child; x; ) {
          if (x === n) {
            p = !0, n = l, s = h;
            break;
          }
          if (x === s) {
            p = !0, s = l, n = h;
            break;
          }
          x = x.sibling;
        }
        if (!p) {
          for (x = h.child; x; ) {
            if (x === n) {
              p = !0, n = h, s = l;
              break;
            }
            if (x === s) {
              p = !0, s = h, n = l;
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
  var At = i.unstable_scheduleCallback, Ms = i.unstable_cancelCallback, _s = i.unstable_shouldYield, io = i.unstable_requestPaint, ht = i.unstable_now, Kn = i.unstable_getCurrentPriorityLevel, gn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, pe = i.unstable_NormalPriority, qe = i.unstable_LowPriority, xt = i.unstable_IdlePriority, rt = null, Nt = null;
  function Un(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
      Nt.onCommitFiberRoot(rt, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var gt = Math.clz32 ? Math.clz32 : fm, gi = Math.log, Vi = Math.LN2;
  function fm(e) {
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
    var s = 0, l = e.suspendedLanes, h = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var x = p & ~l;
      x !== 0 ? s = br(x) : (h &= p, h !== 0 && (s = br(h)));
    } else p = n & ~l, p !== 0 ? s = br(p) : h !== 0 && (s = br(h));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, h = t & -t, l >= h || l === 16 && (h & 4194240) !== 0)) return t;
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
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
      var p = 31 - gt(h), x = 1 << p, C = l[p];
      C === -1 ? ((x & n) === 0 || (x & s) !== 0) && (l[p] = mm(x, t)) : C <= t && (e.expiredLanes |= x), h &= ~x;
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
      var l = 31 - gt(n), h = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, n &= ~h;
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
  var zu, oo, Vu, Ku, Uu, lo = !1, Rs = [], Hn = null, Wn = null, Gn = null, _r = /* @__PURE__ */ new Map(), Ar = /* @__PURE__ */ new Map(), Qn = [], km = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Hu(e, t) {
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
        _r.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ar.delete(t.pointerId);
    }
  }
  function Pr(e, t, n, s, l, h) {
    return e === null || e.nativeEvent !== h ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: h, targetContainers: [l] }, t !== null && (t = Wr(t), t !== null && oo(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function ym(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return Hn = Pr(Hn, e, t, n, s, l), !0;
      case "dragenter":
        return Wn = Pr(Wn, e, t, n, s, l), !0;
      case "mouseover":
        return Gn = Pr(Gn, e, t, n, s, l), !0;
      case "pointerover":
        var h = l.pointerId;
        return _r.set(h, Pr(_r.get(h) || null, e, t, n, s, l)), !0;
      case "gotpointercapture":
        return h = l.pointerId, Ar.set(h, Pr(Ar.get(h) || null, e, t, n, s, l)), !0;
    }
    return !1;
  }
  function Wu(e) {
    var t = ji(e.target);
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
      } else return t = Wr(n), t !== null && oo(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Gu(e, t, n) {
    Os(e) && n.delete(t);
  }
  function gm() {
    lo = !1, Hn !== null && Os(Hn) && (Hn = null), Wn !== null && Os(Wn) && (Wn = null), Gn !== null && Os(Gn) && (Gn = null), _r.forEach(Gu), Ar.forEach(Gu);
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
    for (Hn !== null && Lr(Hn, e), Wn !== null && Lr(Wn, e), Gn !== null && Lr(Gn, e), _r.forEach(t), Ar.forEach(t), n = 0; n < Qn.length; n++) s = Qn[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < Qn.length && (n = Qn[0], n.blockedOn === null); ) Wu(n), n.blockedOn === null && Qn.shift();
  }
  var Ki = z.ReactCurrentBatchConfig, $s = !0;
  function jm(e, t, n, s) {
    var l = et, h = Ki.transition;
    Ki.transition = null;
    try {
      et = 1, uo(e, t, n, s);
    } finally {
      et = l, Ki.transition = h;
    }
  }
  function xm(e, t, n, s) {
    var l = et, h = Ki.transition;
    Ki.transition = null;
    try {
      et = 4, uo(e, t, n, s);
    } finally {
      et = l, Ki.transition = h;
    }
  }
  function uo(e, t, n, s) {
    if ($s) {
      var l = co(e, t, n, s);
      if (l === null) bo(e, t, s, Is, n), Hu(e, s);
      else if (ym(l, e, t, n, s)) s.stopPropagation();
      else if (Hu(e, s), t & 4 && -1 < km.indexOf(e)) {
        for (; l !== null; ) {
          var h = Wr(l);
          if (h !== null && zu(h), h = co(e, t, n, s), h === null && bo(e, t, s, Is, n), h === l) break;
          l = h;
        }
        l !== null && s.stopPropagation();
      } else bo(e, t, s, null, n);
    }
  }
  var Is = null;
  function co(e, t, n, s) {
    if (Is = null, e = Et(s), e = ji(e), e !== null) if (t = Mn(e), t === null) e = null;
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
          case qe:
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
  var Yn = null, ho = null, Fs = null;
  function Yu() {
    if (Fs) return Fs;
    var e, t = ho, n = t.length, s, l = "value" in Yn ? Yn.value : Yn.textContent, h = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var p = n - e;
    for (s = 1; s <= p && t[n - s] === l[h - s]; s++) ;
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
    function t(n, s, l, h, p) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = h, this.target = p, this.currentTarget = null;
      for (var x in e) e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(h) : h[x]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Bs : Ju, this.isPropagationStopped = Ju, this;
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
  }, defaultPrevented: 0, isTrusted: 0 }, fo = Xt(Ui), Or = J({}, Ui, { view: 0, detail: 0 }), wm = Xt(Or), mo, po, $r, zs = J({}, Or, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ko, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== $r && ($r && e.type === "mousemove" ? (mo = e.screenX - $r.screenX, po = e.screenY - $r.screenY) : po = mo = 0, $r = e), mo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : po;
  } }), Xu = Xt(zs), Sm = J({}, zs, { dataTransfer: 0 }), Em = Xt(Sm), Nm = J({}, Or, { relatedTarget: 0 }), vo = Xt(Nm), Cm = J({}, Ui, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Tm = Xt(Cm), bm = J({}, Ui, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Mm = Xt(bm), _m = J({}, Ui, { data: 0 }), qu = Xt(_m), Am = {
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
  } }), $m = Xt(Om), Im = J({}, zs, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Zu = Xt(Im), Fm = J({}, Or, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ko }), Dm = Xt(Fm), Bm = J({}, Ui, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), zm = Xt(Bm), Vm = J({}, zs, {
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
  function Wm(e, t) {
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
  function Gm(e, t) {
    if (Hi) return e === "compositionend" || !yo && ic(e, t) ? (e = Yu(), Fs = ho = Yn = null, Hi = !1, e) : null;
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
    vi(s), t = Ws(t, "onChange"), 0 < t.length && (n = new fo("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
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
      var jo = "oninput" in document;
      if (!jo) {
        var lc = document.createElement("div");
        lc.setAttribute("oninput", "return;"), jo = typeof lc.oninput == "function";
      }
      go = jo;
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
  function qm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Vs(Dr);
  }
  function Zm(e, t) {
    if (e === "click") return Vs(t);
  }
  function ep(e, t) {
    if (e === "input" || e === "change") return Vs(t);
  }
  function tp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var fn = typeof Object.is == "function" ? Object.is : tp;
  function Br(e, t) {
    if (fn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), s = Object.keys(t);
    if (n.length !== s.length) return !1;
    for (s = 0; s < n.length; s++) {
      var l = n[s];
      if (!k.call(t, l) || !fn(e[l], t[l])) return !1;
    }
    return !0;
  }
  function dc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function hc(e, t) {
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
  function fc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? fc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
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
  function xo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function np(e) {
    var t = mc(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && fc(n.ownerDocument.documentElement, n)) {
      if (s !== null && xo(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, h = Math.min(s.start, l);
          s = s.end === void 0 ? h : Math.min(s.end, l), !e.extend && h > s && (l = s, s = h, h = l), l = hc(n, h);
          var p = hc(
            n,
            s
          );
          l && p && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), h > s ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var ip = m && "documentMode" in document && 11 >= document.documentMode, Wi = null, wo = null, zr = null, So = !1;
  function pc(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    So || Wi == null || Wi !== we(s) || (s = Wi, "selectionStart" in s && xo(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), zr && Br(zr, s) || (zr = s, s = Ws(wo, "onSelect"), 0 < s.length && (t = new fo("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Wi)));
  }
  function Ks(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Gi = { animationend: Ks("Animation", "AnimationEnd"), animationiteration: Ks("Animation", "AnimationIteration"), animationstart: Ks("Animation", "AnimationStart"), transitionend: Ks("Transition", "TransitionEnd") }, Eo = {}, vc = {};
  m && (vc = document.createElement("div").style, "AnimationEvent" in window || (delete Gi.animationend.animation, delete Gi.animationiteration.animation, delete Gi.animationstart.animation), "TransitionEvent" in window || delete Gi.transitionend.transition);
  function Us(e) {
    if (Eo[e]) return Eo[e];
    if (!Gi[e]) return e;
    var t = Gi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in vc) return Eo[e] = t[n];
    return e;
  }
  var kc = Us("animationend"), yc = Us("animationiteration"), gc = Us("animationstart"), jc = Us("transitionend"), xc = /* @__PURE__ */ new Map(), wc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Jn(e, t) {
    xc.set(e, t), d(t, [e]);
  }
  for (var No = 0; No < wc.length; No++) {
    var Co = wc[No], rp = Co.toLowerCase(), sp = Co[0].toUpperCase() + Co.slice(1);
    Jn(rp, "on" + sp);
  }
  Jn(kc, "onAnimationEnd"), Jn(yc, "onAnimationIteration"), Jn(gc, "onAnimationStart"), Jn("dblclick", "onDoubleClick"), Jn("focusin", "onFocus"), Jn("focusout", "onBlur"), Jn(jc, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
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
        var h = void 0;
        if (t) for (var p = s.length - 1; 0 <= p; p--) {
          var x = s[p], C = x.instance, D = x.currentTarget;
          if (x = x.listener, C !== h && l.isPropagationStopped()) break e;
          Sc(l, x, D), h = C;
        }
        else for (p = 0; p < s.length; p++) {
          if (x = s[p], C = x.instance, D = x.currentTarget, x = x.listener, C !== h && l.isPropagationStopped()) break e;
          Sc(l, x, D), h = C;
        }
      }
    }
    if (hn) throw e = zn, hn = !1, zn = null, e;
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
        var l = jm;
        break;
      case 4:
        l = xm;
        break;
      default:
        l = uo;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function bo(e, t, n, s, l) {
    var h = s;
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
          if (p = ji(x), p === null) return;
          if (C = p.tag, C === 5 || C === 6) {
            s = h = p;
            continue e;
          }
          x = x.parentNode;
        }
      }
      s = s.return;
    }
    Bi(function() {
      var D = h, Y = Et(n), Z = [];
      e: {
        var G = xc.get(e);
        if (G !== void 0) {
          var ve = fo, Ee = e;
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
            case jc:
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
              ve = Zu;
          }
          var Ce = (t & 4) !== 0, yt = !Ce && e === "scroll", L = Ce ? G !== null ? G + "Capture" : null : G;
          Ce = [];
          for (var M = D, $; M !== null; ) {
            $ = M;
            var te = $.stateNode;
            if ($.tag === 5 && te !== null && ($ = te, L !== null && (te = yi(M, L), te != null && Ce.push(Ur(M, te, $)))), yt) break;
            M = M.return;
          }
          0 < Ce.length && (G = new ve(G, Ee, null, n, Y), Z.push({ event: G, listeners: Ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (G = e === "mouseover" || e === "pointerover", ve = e === "mouseout" || e === "pointerout", G && n !== vt && (Ee = n.relatedTarget || n.fromElement) && (ji(Ee) || Ee[_n])) break e;
          if ((ve || G) && (G = Y.window === Y ? Y : (G = Y.ownerDocument) ? G.defaultView || G.parentWindow : window, ve ? (Ee = n.relatedTarget || n.toElement, ve = D, Ee = Ee ? ji(Ee) : null, Ee !== null && (yt = Mn(Ee), Ee !== yt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (ve = null, Ee = D), ve !== Ee)) {
            if (Ce = Xu, te = "onMouseLeave", L = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = Zu, te = "onPointerLeave", L = "onPointerEnter", M = "pointer"), yt = ve == null ? G : Ji(ve), $ = Ee == null ? G : Ji(Ee), G = new Ce(te, M + "leave", ve, n, Y), G.target = yt, G.relatedTarget = $, te = null, ji(Y) === D && (Ce = new Ce(L, M + "enter", Ee, n, Y), Ce.target = $, Ce.relatedTarget = yt, te = Ce), yt = te, ve && Ee) t: {
              for (Ce = ve, L = Ee, M = 0, $ = Ce; $; $ = Qi($)) M++;
              for ($ = 0, te = L; te; te = Qi(te)) $++;
              for (; 0 < M - $; ) Ce = Qi(Ce), M--;
              for (; 0 < $ - M; ) L = Qi(L), $--;
              for (; M--; ) {
                if (Ce === L || L !== null && Ce === L.alternate) break t;
                Ce = Qi(Ce), L = Qi(L);
              }
              Ce = null;
            }
            else Ce = null;
            ve !== null && Cc(Z, G, ve, Ce, !1), Ee !== null && yt !== null && Cc(Z, yt, Ee, Ce, !0);
          }
        }
        e: {
          if (G = D ? Ji(D) : window, ve = G.nodeName && G.nodeName.toLowerCase(), ve === "select" || ve === "input" && G.type === "file") var be = Jm;
          else if (sc(G)) if (oc) be = ep;
          else {
            be = qm;
            var Le = Xm;
          }
          else (ve = G.nodeName) && ve.toLowerCase() === "input" && (G.type === "checkbox" || G.type === "radio") && (be = Zm);
          if (be && (be = be(e, D))) {
            ac(Z, be, n, Y);
            break e;
          }
          Le && Le(e, G, D), e === "focusout" && (Le = G._wrapperState) && Le.controlled && G.type === "number" && Pe(G, "number", G.value);
        }
        switch (Le = D ? Ji(D) : window, e) {
          case "focusin":
            (sc(Le) || Le.contentEditable === "true") && (Wi = Le, wo = D, zr = null);
            break;
          case "focusout":
            zr = wo = Wi = null;
            break;
          case "mousedown":
            So = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            So = !1, pc(Z, n, Y);
            break;
          case "selectionchange":
            if (ip) break;
          case "keydown":
          case "keyup":
            pc(Z, n, Y);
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
        Ie && (ec && n.locale !== "ko" && (Hi || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && Hi && (Re = Yu()) : (Yn = Y, ho = "value" in Yn ? Yn.value : Yn.textContent, Hi = !0)), Le = Ws(D, Ie), 0 < Le.length && (Ie = new qu(Ie, e, null, n, Y), Z.push({ event: Ie, listeners: Le }), Re ? Ie.data = Re : (Re = rc(n), Re !== null && (Ie.data = Re)))), (Re = Hm ? Wm(e, n) : Gm(e, n)) && (D = Ws(D, "onBeforeInput"), 0 < D.length && (Y = new qu("onBeforeInput", "beforeinput", null, n, Y), Z.push({ event: Y, listeners: D }), Y.data = Re));
      }
      Ec(Z, t);
    });
  }
  function Ur(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ws(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e, h = l.stateNode;
      l.tag === 5 && h !== null && (l = h, h = yi(e, n), h != null && s.unshift(Ur(e, h, l)), h = yi(e, t), h != null && s.push(Ur(e, h, l))), e = e.return;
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
    for (var h = t._reactName, p = []; n !== null && n !== s; ) {
      var x = n, C = x.alternate, D = x.stateNode;
      if (C !== null && C === s) break;
      x.tag === 5 && D !== null && (x = D, l ? (C = yi(n, h), C != null && p.unshift(Ur(n, C, x))) : l || (C = yi(n, h), C != null && p.push(Ur(n, C, x)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var op = /\r\n?/g, lp = /\u0000|\uFFFD/g;
  function Tc(e) {
    return (typeof e == "string" ? e : "" + e).replace(op, `
`).replace(lp, "");
  }
  function Gs(e, t, n) {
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
  var Yi = Math.random().toString(36).slice(2), jn = "__reactFiber$" + Yi, Hr = "__reactProps$" + Yi, _n = "__reactContainer$" + Yi, Ro = "__reactEvents$" + Yi, hp = "__reactListeners$" + Yi, fp = "__reactHandles$" + Yi;
  function ji(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Mc(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = Mc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Wr(e) {
    return e = e[jn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ji(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ys(e) {
    return e[Hr] || null;
  }
  var Oo = [], Xi = -1;
  function qn(e) {
    return { current: e };
  }
  function ct(e) {
    0 > Xi || (e.current = Oo[Xi], Oo[Xi] = null, Xi--);
  }
  function ot(e, t) {
    Xi++, Oo[Xi] = e.current, e.current = t;
  }
  var Zn = {}, $t = qn(Zn), Ht = qn(!1), xi = Zn;
  function qi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Zn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, h;
    for (h in n) l[h] = t[h];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Wt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Js() {
    ct(Ht), ct($t);
  }
  function _c(e, t, n) {
    if ($t.current !== Zn) throw Error(o(168));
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
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Zn, xi = $t.current, ot($t, e), ot(Ht, Ht.current), !0;
  }
  function Pc(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = Ac(e, t, xi), s.__reactInternalMemoizedMergedChildContext = e, ct(Ht), ct($t), ot($t, e)) : ct(Ht), ot(Ht, n);
  }
  var An = null, qs = !1, $o = !1;
  function Lc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function mp(e) {
    qs = !0, Lc(e);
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
        An = null, qs = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), At(gn, ei), l;
      } finally {
        et = t, $o = !1;
      }
    }
    return null;
  }
  var Zi = [], er = 0, Zs = null, ea = 0, rn = [], sn = 0, wi = null, Pn = 1, Ln = "";
  function Si(e, t) {
    Zi[er++] = ea, Zi[er++] = Zs, Zs = e, ea = t;
  }
  function Rc(e, t, n) {
    rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = wi, wi = e;
    var s = Pn;
    e = Ln;
    var l = 32 - gt(s) - 1;
    s &= ~(1 << l), n += 1;
    var h = 32 - gt(t) + l;
    if (30 < h) {
      var p = l - l % 5;
      h = (s & (1 << p) - 1).toString(32), s >>= p, l -= p, Pn = 1 << 32 - gt(t) + l | n << l | s, Ln = h + e;
    } else Pn = 1 << h | n << l | s, Ln = e;
  }
  function Io(e) {
    e.return !== null && (Si(e, 1), Rc(e, 1, 0));
  }
  function Fo(e) {
    for (; e === Zs; ) Zs = Zi[--er], Zi[er] = null, ea = Zi[--er], Zi[er] = null;
    for (; e === wi; ) wi = rn[--sn], rn[sn] = null, Ln = rn[--sn], rn[sn] = null, Pn = rn[--sn], rn[sn] = null;
  }
  var qt = null, Zt = null, dt = !1, mn = null;
  function Oc(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function $c(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, qt = e, Zt = Xn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, qt = e, Zt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = wi !== null ? { id: Pn, overflow: Ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = un(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, qt = e, Zt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Do(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Bo(e) {
    if (dt) {
      var t = Zt;
      if (t) {
        var n = t;
        if (!$c(e, t)) {
          if (Do(e)) throw Error(o(418));
          t = Xn(n.nextSibling);
          var s = qt;
          t && $c(e, t) ? Oc(s, n) : (e.flags = e.flags & -4097 | 2, dt = !1, qt = e);
        }
      } else {
        if (Do(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, dt = !1, qt = e;
      }
    }
  }
  function Ic(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    qt = e;
  }
  function ta(e) {
    if (e !== qt) return !1;
    if (!dt) return Ic(e), dt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ao(e.type, e.memoizedProps)), t && (t = Zt)) {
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
                Zt = Xn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Zt = null;
      }
    } else Zt = qt ? Xn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Fc() {
    for (var e = Zt; e; ) e = Xn(e.nextSibling);
  }
  function tr() {
    Zt = qt = null, dt = !1;
  }
  function zo(e) {
    mn === null ? mn = [e] : mn.push(e);
  }
  var pp = z.ReactCurrentBatchConfig;
  function Gr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, h = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === h ? t.ref : (t = function(p) {
          var x = l.refs;
          p === null ? delete x[h] : x[h] = p;
        }, t._stringRef = h, t);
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
      return L = li(L, M), L.index = 0, L.sibling = null, L;
    }
    function h(L, M, $) {
      return L.index = $, e ? ($ = L.alternate, $ !== null ? ($ = $.index, $ < M ? (L.flags |= 2, M) : $) : (L.flags |= 2, M)) : (L.flags |= 1048576, M);
    }
    function p(L) {
      return e && L.alternate === null && (L.flags |= 2), L;
    }
    function x(L, M, $, te) {
      return M === null || M.tag !== 6 ? (M = Pl($, L.mode, te), M.return = L, M) : (M = l(M, $), M.return = L, M);
    }
    function C(L, M, $, te) {
      var be = $.type;
      return be === O ? Y(L, M, $.props.children, te, $.key) : M !== null && (M.elementType === be || typeof be == "object" && be !== null && be.$$typeof === de && Dc(be) === M.type) ? (te = l(M, $.props), te.ref = Gr(L, M, $), te.return = L, te) : (te = Ca($.type, $.key, $.props, null, L.mode, te), te.ref = Gr(L, M, $), te.return = L, te);
    }
    function D(L, M, $, te) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== $.containerInfo || M.stateNode.implementation !== $.implementation ? (M = Ll($, L.mode, te), M.return = L, M) : (M = l(M, $.children || []), M.return = L, M);
    }
    function Y(L, M, $, te, be) {
      return M === null || M.tag !== 7 ? (M = Ai($, L.mode, te, be), M.return = L, M) : (M = l(M, $), M.return = L, M);
    }
    function Z(L, M, $) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = Pl("" + M, L.mode, $), M.return = L, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case V:
            return $ = Ca(M.type, M.key, M.props, null, L.mode, $), $.ref = Gr(L, null, M), $.return = L, $;
          case X:
            return M = Ll(M, L.mode, $), M.return = L, M;
          case de:
            var te = M._init;
            return Z(L, te(M._payload), $);
        }
        if (Be(M) || le(M)) return M = Ai(M, L.mode, $, null), M.return = L, M;
        na(L, M);
      }
      return null;
    }
    function G(L, M, $, te) {
      var be = M !== null ? M.key : null;
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return be !== null ? null : x(L, M, "" + $, te);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case V:
            return $.key === be ? C(L, M, $, te) : null;
          case X:
            return $.key === be ? D(L, M, $, te) : null;
          case de:
            return be = $._init, G(
              L,
              M,
              be($._payload),
              te
            );
        }
        if (Be($) || le($)) return be !== null ? null : Y(L, M, $, te, null);
        na(L, $);
      }
      return null;
    }
    function ve(L, M, $, te, be) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return L = L.get($) || null, x(M, L, "" + te, be);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case V:
            return L = L.get(te.key === null ? $ : te.key) || null, C(M, L, te, be);
          case X:
            return L = L.get(te.key === null ? $ : te.key) || null, D(M, L, te, be);
          case de:
            var Le = te._init;
            return ve(L, M, $, Le(te._payload), be);
        }
        if (Be(te) || le(te)) return L = L.get($) || null, Y(M, L, te, be, null);
        na(M, te);
      }
      return null;
    }
    function Ee(L, M, $, te) {
      for (var be = null, Le = null, Re = M, Ie = M = 0, bt = null; Re !== null && Ie < $.length; Ie++) {
        Re.index > Ie ? (bt = Re, Re = null) : bt = Re.sibling;
        var Xe = G(L, Re, $[Ie], te);
        if (Xe === null) {
          Re === null && (Re = bt);
          break;
        }
        e && Re && Xe.alternate === null && t(L, Re), M = h(Xe, M, Ie), Le === null ? be = Xe : Le.sibling = Xe, Le = Xe, Re = bt;
      }
      if (Ie === $.length) return n(L, Re), dt && Si(L, Ie), be;
      if (Re === null) {
        for (; Ie < $.length; Ie++) Re = Z(L, $[Ie], te), Re !== null && (M = h(Re, M, Ie), Le === null ? be = Re : Le.sibling = Re, Le = Re);
        return dt && Si(L, Ie), be;
      }
      for (Re = s(L, Re); Ie < $.length; Ie++) bt = ve(Re, L, Ie, $[Ie], te), bt !== null && (e && bt.alternate !== null && Re.delete(bt.key === null ? Ie : bt.key), M = h(bt, M, Ie), Le === null ? be = bt : Le.sibling = bt, Le = bt);
      return e && Re.forEach(function(ui) {
        return t(L, ui);
      }), dt && Si(L, Ie), be;
    }
    function Ce(L, M, $, te) {
      var be = le($);
      if (typeof be != "function") throw Error(o(150));
      if ($ = be.call($), $ == null) throw Error(o(151));
      for (var Le = be = null, Re = M, Ie = M = 0, bt = null, Xe = $.next(); Re !== null && !Xe.done; Ie++, Xe = $.next()) {
        Re.index > Ie ? (bt = Re, Re = null) : bt = Re.sibling;
        var ui = G(L, Re, Xe.value, te);
        if (ui === null) {
          Re === null && (Re = bt);
          break;
        }
        e && Re && ui.alternate === null && t(L, Re), M = h(ui, M, Ie), Le === null ? be = ui : Le.sibling = ui, Le = ui, Re = bt;
      }
      if (Xe.done) return n(
        L,
        Re
      ), dt && Si(L, Ie), be;
      if (Re === null) {
        for (; !Xe.done; Ie++, Xe = $.next()) Xe = Z(L, Xe.value, te), Xe !== null && (M = h(Xe, M, Ie), Le === null ? be = Xe : Le.sibling = Xe, Le = Xe);
        return dt && Si(L, Ie), be;
      }
      for (Re = s(L, Re); !Xe.done; Ie++, Xe = $.next()) Xe = ve(Re, L, Ie, Xe.value, te), Xe !== null && (e && Xe.alternate !== null && Re.delete(Xe.key === null ? Ie : Xe.key), M = h(Xe, M, Ie), Le === null ? be = Xe : Le.sibling = Xe, Le = Xe);
      return e && Re.forEach(function(Qp) {
        return t(L, Qp);
      }), dt && Si(L, Ie), be;
    }
    function yt(L, M, $, te) {
      if (typeof $ == "object" && $ !== null && $.type === O && $.key === null && ($ = $.props.children), typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case V:
            e: {
              for (var be = $.key, Le = M; Le !== null; ) {
                if (Le.key === be) {
                  if (be = $.type, be === O) {
                    if (Le.tag === 7) {
                      n(L, Le.sibling), M = l(Le, $.props.children), M.return = L, L = M;
                      break e;
                    }
                  } else if (Le.elementType === be || typeof be == "object" && be !== null && be.$$typeof === de && Dc(be) === Le.type) {
                    n(L, Le.sibling), M = l(Le, $.props), M.ref = Gr(L, Le, $), M.return = L, L = M;
                    break e;
                  }
                  n(L, Le);
                  break;
                } else t(L, Le);
                Le = Le.sibling;
              }
              $.type === O ? (M = Ai($.props.children, L.mode, te, $.key), M.return = L, L = M) : (te = Ca($.type, $.key, $.props, null, L.mode, te), te.ref = Gr(L, M, $), te.return = L, L = te);
            }
            return p(L);
          case X:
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
              M = Ll($, L.mode, te), M.return = L, L = M;
            }
            return p(L);
          case de:
            return Le = $._init, yt(L, M, Le($._payload), te);
        }
        if (Be($)) return Ee(L, M, $, te);
        if (le($)) return Ce(L, M, $, te);
        na(L, $);
      }
      return typeof $ == "string" && $ !== "" || typeof $ == "number" ? ($ = "" + $, M !== null && M.tag === 6 ? (n(L, M.sibling), M = l(M, $), M.return = L, L = M) : (n(L, M), M = Pl($, L.mode, te), M.return = L, L = M), p(L)) : n(L, M);
    }
    return yt;
  }
  var nr = Bc(!0), zc = Bc(!1), ia = qn(null), ra = null, ir = null, Vo = null;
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
    ra = e, Vo = ir = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Gt = !0), e.firstContext = null);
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
  function Wo(e) {
    Ei === null ? Ei = [e] : Ei.push(e);
  }
  function Vc(e, t, n, s) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Wo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, s);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ti = !1;
  function Go(e) {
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
    return l = s.interleaved, l === null ? (t.next = t, Wo(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Rn(e, n);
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
      var l = null, h = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          h === null ? l = h = p : h = h.next = p, n = n.next;
        } while (n !== null);
        h === null ? l = h = t : h = h.next = t;
      } else l = h = t;
      n = { baseState: s.baseState, firstBaseUpdate: l, lastBaseUpdate: h, shared: s.shared, effects: s.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function aa(e, t, n, s) {
    var l = e.updateQueue;
    ti = !1;
    var h = l.firstBaseUpdate, p = l.lastBaseUpdate, x = l.shared.pending;
    if (x !== null) {
      l.shared.pending = null;
      var C = x, D = C.next;
      C.next = null, p === null ? h = D : p.next = D, p = C;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, x = Y.lastBaseUpdate, x !== p && (x === null ? Y.firstBaseUpdate = D : x.next = D, Y.lastBaseUpdate = C));
    }
    if (h !== null) {
      var Z = l.baseState;
      p = 0, Y = D = C = null, x = h;
      do {
        var G = x.lane, ve = x.eventTime;
        if ((s & G) === G) {
          Y !== null && (Y = Y.next = {
            eventTime: ve,
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          });
          e: {
            var Ee = e, Ce = x;
            switch (G = t, ve = n, Ce.tag) {
              case 1:
                if (Ee = Ce.payload, typeof Ee == "function") {
                  Z = Ee.call(ve, Z, G);
                  break e;
                }
                Z = Ee;
                break e;
              case 3:
                Ee.flags = Ee.flags & -65537 | 128;
              case 0:
                if (Ee = Ce.payload, G = typeof Ee == "function" ? Ee.call(ve, Z, G) : Ee, G == null) break e;
                Z = J({}, Z, G);
                break e;
              case 2:
                ti = !0;
            }
          }
          x.callback !== null && x.lane !== 0 && (e.flags |= 64, G = l.effects, G === null ? l.effects = [x] : G.push(x));
        } else ve = { eventTime: ve, lane: G, tag: x.tag, payload: x.payload, callback: x.callback, next: null }, Y === null ? (D = Y = ve, C = Z) : Y = Y.next = ve, p |= G;
        if (x = x.next, x === null) {
          if (x = l.shared.pending, x === null) break;
          G = x, x = G.next, G.next = null, l.lastBaseUpdate = G, l.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (C = Z), l.baseState = C, l.firstBaseUpdate = D, l.lastBaseUpdate = Y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else h === null && (l.shared.lanes = 0);
      Ti |= p, e.lanes = p, e.memoizedState = Z;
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
  var Qr = {}, xn = qn(Qr), Yr = qn(Qr), Jr = qn(Qr);
  function Ni(e) {
    if (e === Qr) throw Error(o(174));
    return e;
  }
  function Qo(e, t) {
    switch (ot(Jr, t), ot(Yr, e), ot(xn, Qr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ve(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ve(t, e);
    }
    ct(xn), ot(xn, t);
  }
  function sr() {
    ct(xn), ct(Yr), ct(Jr);
  }
  function Wc(e) {
    Ni(Jr.current);
    var t = Ni(xn.current), n = Ve(t, e.type);
    t !== n && (ot(Yr, e), ot(xn, n));
  }
  function Yo(e) {
    Yr.current === e && (ct(xn), ct(Yr));
  }
  var ft = qn(0);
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
  var la = z.ReactCurrentDispatcher, qo = z.ReactCurrentBatchConfig, Ci = 0, mt = null, wt = null, Ct = null, ua = !1, Xr = !1, qr = 0, vp = 0;
  function It() {
    throw Error(o(321));
  }
  function Zo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
    return !0;
  }
  function el(e, t, n, s, l, h) {
    if (Ci = h, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, la.current = e === null || e.memoizedState === null ? jp : xp, e = n(s, l), Xr) {
      h = 0;
      do {
        if (Xr = !1, qr = 0, 25 <= h) throw Error(o(301));
        h += 1, Ct = wt = null, t.updateQueue = null, la.current = wp, e = n(s, l);
      } while (Xr);
    }
    if (la.current = ha, t = wt !== null && wt.next !== null, Ci = 0, Ct = wt = mt = null, ua = !1, t) throw Error(o(300));
    return e;
  }
  function tl() {
    var e = qr !== 0;
    return qr = 0, e;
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
  function Zr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function nl(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = wt, l = s.baseQueue, h = n.pending;
    if (h !== null) {
      if (l !== null) {
        var p = l.next;
        l.next = h.next, h.next = p;
      }
      s.baseQueue = l = h, n.pending = null;
    }
    if (l !== null) {
      h = l.next, s = s.baseState;
      var x = p = null, C = null, D = h;
      do {
        var Y = D.lane;
        if ((Ci & Y) === Y) C !== null && (C = C.next = { lane: 0, action: D.action, hasEagerState: D.hasEagerState, eagerState: D.eagerState, next: null }), s = D.hasEagerState ? D.eagerState : e(s, D.action);
        else {
          var Z = {
            lane: Y,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          };
          C === null ? (x = C = Z, p = s) : C = C.next = Z, mt.lanes |= Y, Ti |= Y;
        }
        D = D.next;
      } while (D !== null && D !== h);
      C === null ? p = s : C.next = x, fn(s, t.memoizedState) || (Gt = !0), t.memoizedState = s, t.baseState = p, t.baseQueue = C, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        h = l.lane, mt.lanes |= h, Ti |= h, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function il(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = n.dispatch, l = n.pending, h = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var p = l = l.next;
      do
        h = e(h, p.action), p = p.next;
      while (p !== l);
      fn(h, t.memoizedState) || (Gt = !0), t.memoizedState = h, t.baseQueue === null && (t.baseState = h), n.lastRenderedState = h;
    }
    return [h, s];
  }
  function Gc() {
  }
  function Qc(e, t) {
    var n = mt, s = on(), l = t(), h = !fn(s.memoizedState, l);
    if (h && (s.memoizedState = l, Gt = !0), s = s.queue, rl(Xc.bind(null, n, s, e), [e]), s.getSnapshot !== t || h || Ct !== null && Ct.memoizedState.tag & 1) {
      if (n.flags |= 2048, es(9, Jc.bind(null, n, s, l, t), void 0, null), Tt === null) throw Error(o(349));
      (Ci & 30) !== 0 || Yc(n, t, l);
    }
    return l;
  }
  function Yc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Jc(e, t, n, s) {
    t.value = n, t.getSnapshot = s, qc(t) && Zc(e);
  }
  function Xc(e, t, n) {
    return n(function() {
      qc(t) && Zc(e);
    });
  }
  function qc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !fn(e, n);
    } catch {
      return !0;
    }
  }
  function Zc(e) {
    var t = Rn(e, 1);
    t !== null && yn(t, e, 1, -1);
  }
  function ed(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Zr, lastRenderedState: e }, t.queue = e, e = e.dispatch = gp.bind(null, mt, e), [t.memoizedState, e];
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
    var h = void 0;
    if (wt !== null) {
      var p = wt.memoizedState;
      if (h = p.destroy, s !== null && Zo(s, p.deps)) {
        l.memoizedState = es(t, n, h, s);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = es(1 | t, n, h, s);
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
    return s !== null && t !== null && Zo(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function ld(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Zo(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function ud(e, t, n) {
    return (Ci & 21) === 0 ? (e.baseState && (e.baseState = !1, Gt = !0), e.memoizedState = n) : (fn(n, t) || (n = Du(), mt.lanes |= n, Ti |= n, e.baseState = !0), t);
  }
  function kp(e, t) {
    var n = et;
    et = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = qo.transition;
    qo.transition = {};
    try {
      e(!1), t();
    } finally {
      et = n, qo.transition = s;
    }
  }
  function cd() {
    return on().memoizedState;
  }
  function yp(e, t, n) {
    var s = ai(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, dd(e)) hd(t, n);
    else if (n = Vc(e, t, n, s), n !== null) {
      var l = Vt();
      yn(n, e, s, l), fd(n, t, s);
    }
  }
  function gp(e, t, n) {
    var s = ai(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (dd(e)) hd(t, l);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer, h !== null)) try {
        var p = t.lastRenderedState, x = h(p, n);
        if (l.hasEagerState = !0, l.eagerState = x, fn(x, p)) {
          var C = t.interleaved;
          C === null ? (l.next = l, Wo(t)) : (l.next = C.next, C.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Vc(e, t, l, s), n !== null && (l = Vt(), yn(n, e, s, l), fd(n, t, s));
    }
  }
  function dd(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function hd(e, t) {
    Xr = ua = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function fd(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, ao(e, n);
    }
  }
  var ha = { readContext: an, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, jp = { readContext: an, useCallback: function(e, t) {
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
    var h = { value: n, getSnapshot: t };
    return l.queue = h, nd(Xc.bind(
      null,
      s,
      h,
      e
    ), [e]), s.flags |= 2048, es(9, Jc.bind(null, s, h, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = Tt.identifierPrefix;
    if (dt) {
      var n = Ln, s = Pn;
      n = (s & ~(1 << 32 - gt(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = qr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = vp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, xp = {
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
      return nl(Zr);
    },
    useDebugValue: sl,
    useDeferredValue: function(e) {
      var t = on();
      return ud(t, wt.memoizedState, e);
    },
    useTransition: function() {
      var e = nl(Zr)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: Gc,
    useSyncExternalStore: Qc,
    useId: cd,
    unstable_isNewReconciler: !1
  }, wp = { readContext: an, useCallback: od, useContext: an, useEffect: rl, useImperativeHandle: ad, useInsertionEffect: id, useLayoutEffect: rd, useMemo: ld, useReducer: il, useRef: td, useState: function() {
    return il(Zr);
  }, useDebugValue: sl, useDeferredValue: function(e) {
    var t = on();
    return wt === null ? t.memoizedState = e : ud(t, wt.memoizedState, e);
  }, useTransition: function() {
    var e = il(Zr)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: Gc, useSyncExternalStore: Qc, useId: cd, unstable_isNewReconciler: !1 };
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
  var fa = { isMounted: function(e) {
    return (e = e._reactInternals) ? Mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ai(e), h = On(s, l);
    h.payload = t, n != null && (h.callback = n), t = ni(e, h, l), t !== null && (yn(t, e, l, s), sa(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ai(e), h = On(s, l);
    h.tag = 1, h.payload = t, n != null && (h.callback = n), t = ni(e, h, l), t !== null && (yn(t, e, l, s), sa(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Vt(), s = ai(e), l = On(n, s);
    l.tag = 2, t != null && (l.callback = t), t = ni(e, l, s), t !== null && (yn(t, e, s, n), sa(t, e, s));
  } };
  function md(e, t, n, s, l, h, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, h, p) : t.prototype && t.prototype.isPureReactComponent ? !Br(n, s) || !Br(l, h) : !0;
  }
  function pd(e, t, n) {
    var s = !1, l = Zn, h = t.contextType;
    return typeof h == "object" && h !== null ? h = an(h) : (l = Wt(t) ? xi : $t.current, s = t.contextTypes, h = (s = s != null) ? qi(e, l) : Zn), t = new t(n, h), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = fa, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = h), t;
  }
  function vd(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && fa.enqueueReplaceState(t, t.state, null);
  }
  function ol(e, t, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Go(e);
    var h = t.contextType;
    typeof h == "object" && h !== null ? l.context = an(h) : (h = Wt(t) ? xi : $t.current, l.context = qi(e, h)), l.state = e.memoizedState, h = t.getDerivedStateFromProps, typeof h == "function" && (al(e, t, h, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && fa.enqueueReplaceState(l, l.state, null), aa(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function ar(e, t) {
    try {
      var n = "", s = t;
      do
        n += _e(s), s = s.return;
      while (s);
      var l = n;
    } catch (h) {
      l = `
Error generating stack: ` + h.message + `
` + h.stack;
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
      ja || (ja = !0, El = s), ul(e, t);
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
    var h = e.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (n.callback = function() {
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
  function jd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function xd(e, t, n, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ni(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Ep = z.ReactCurrentOwner, Gt = !1;
  function zt(e, t, n, s) {
    t.child = e === null ? zc(t, null, n, s) : nr(t, e.child, n, s);
  }
  function wd(e, t, n, s, l) {
    n = n.render;
    var h = t.ref;
    return rr(t, l), s = el(e, t, n, s, h, l), n = tl(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && n && Io(t), t.flags |= 1, zt(e, t, s, l), t.child);
  }
  function Sd(e, t, n, s, l) {
    if (e === null) {
      var h = n.type;
      return typeof h == "function" && !Al(h) && h.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = h, Ed(e, t, h, s, l)) : (e = Ca(n.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (h = e.child, (e.lanes & l) === 0) {
      var p = h.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Br, n(p, s) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = li(h, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ed(e, t, n, s, l) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (Br(h, s) && e.ref === t.ref) if (Gt = !1, t.pendingProps = s = h, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Gt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return cl(e, t, n, s, l);
  }
  function Nd(e, t, n) {
    var s = t.pendingProps, l = s.children, h = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ot(lr, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = h !== null ? h.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ot(lr, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = h !== null ? h.baseLanes : n, ot(lr, en), en |= s;
    }
    else h !== null ? (s = h.baseLanes | n, t.memoizedState = null) : s = n, ot(lr, en), en |= s;
    return zt(e, t, l, n), t.child;
  }
  function Cd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function cl(e, t, n, s, l) {
    var h = Wt(n) ? xi : $t.current;
    return h = qi(t, h), rr(t, l), n = el(e, t, n, s, h, l), s = tl(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && s && Io(t), t.flags |= 1, zt(e, t, n, l), t.child);
  }
  function Td(e, t, n, s, l) {
    if (Wt(n)) {
      var h = !0;
      Xs(t);
    } else h = !1;
    if (rr(t, l), t.stateNode === null) pa(e, t), pd(t, n, s), ol(t, n, s, l), s = !0;
    else if (e === null) {
      var p = t.stateNode, x = t.memoizedProps;
      p.props = x;
      var C = p.context, D = n.contextType;
      typeof D == "object" && D !== null ? D = an(D) : (D = Wt(n) ? xi : $t.current, D = qi(t, D));
      var Y = n.getDerivedStateFromProps, Z = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      Z || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (x !== s || C !== D) && vd(t, p, s, D), ti = !1;
      var G = t.memoizedState;
      p.state = G, aa(t, s, p, l), C = t.memoizedState, x !== s || G !== C || Ht.current || ti ? (typeof Y == "function" && (al(t, n, Y, s), C = t.memoizedState), (x = ti || md(t, n, x, s, G, C, D)) ? (Z || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = C), p.props = s, p.state = C, p.context = D, s = x) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      p = t.stateNode, Kc(e, t), x = t.memoizedProps, D = t.type === t.elementType ? x : pn(t.type, x), p.props = D, Z = t.pendingProps, G = p.context, C = n.contextType, typeof C == "object" && C !== null ? C = an(C) : (C = Wt(n) ? xi : $t.current, C = qi(t, C));
      var ve = n.getDerivedStateFromProps;
      (Y = typeof ve == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (x !== Z || G !== C) && vd(t, p, s, C), ti = !1, G = t.memoizedState, p.state = G, aa(t, s, p, l);
      var Ee = t.memoizedState;
      x !== Z || G !== Ee || Ht.current || ti ? (typeof ve == "function" && (al(t, n, ve, s), Ee = t.memoizedState), (D = ti || md(t, n, D, s, G, Ee, C) || !1) ? (Y || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(s, Ee, C), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(s, Ee, C)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Ee), p.props = s, p.state = Ee, p.context = C, s = D) : (typeof p.componentDidUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return dl(e, t, n, s, h, l);
  }
  function dl(e, t, n, s, l, h) {
    Cd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!s && !p) return l && Pc(t, n, !1), $n(e, t, h);
    s = t.stateNode, Ep.current = t;
    var x = p && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && p ? (t.child = nr(t, e.child, null, h), t.child = nr(t, null, x, h)) : zt(e, t, x, h), t.memoizedState = s.state, l && Pc(t, n, !0), t.child;
  }
  function bd(e) {
    var t = e.stateNode;
    t.pendingContext ? _c(e, t.pendingContext, t.pendingContext !== t.context) : t.context && _c(e, t.context, !1), Qo(e, t.containerInfo);
  }
  function Md(e, t, n, s, l) {
    return tr(), zo(l), t.flags |= 256, zt(e, t, n, s), t.child;
  }
  var hl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function fl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function _d(e, t, n) {
    var s = t.pendingProps, l = ft.current, h = !1, p = (t.flags & 128) !== 0, x;
    if ((x = p) || (x = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), x ? (h = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ot(ft, l & 1), e === null)
      return Bo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = s.children, e = s.fallback, h ? (s = t.mode, h = t.child, p = { mode: "hidden", children: p }, (s & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = p) : h = Ta(p, s, 0, null), e = Ai(e, s, n, null), h.return = t, e.return = t, h.sibling = e, t.child = h, t.child.memoizedState = fl(n), t.memoizedState = hl, e) : ml(t, p));
    if (l = e.memoizedState, l !== null && (x = l.dehydrated, x !== null)) return Np(e, t, p, s, x, l, n);
    if (h) {
      h = s.fallback, p = t.mode, l = e.child, x = l.sibling;
      var C = { mode: "hidden", children: s.children };
      return (p & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = C, t.deletions = null) : (s = li(l, C), s.subtreeFlags = l.subtreeFlags & 14680064), x !== null ? h = li(x, h) : (h = Ai(h, p, n, null), h.flags |= 2), h.return = t, s.return = t, s.sibling = h, t.child = s, s = h, h = t.child, p = e.child.memoizedState, p = p === null ? fl(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, h.memoizedState = p, h.childLanes = e.childLanes & ~n, t.memoizedState = hl, s;
    }
    return h = e.child, e = h.sibling, s = li(h, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function ml(e, t) {
    return t = Ta({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ma(e, t, n, s) {
    return s !== null && zo(s), nr(t, e.child, null, n), e = ml(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Np(e, t, n, s, l, h, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = ll(Error(o(422))), ma(e, t, p, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (h = s.fallback, l = t.mode, s = Ta({ mode: "visible", children: s.children }, l, 0, null), h = Ai(h, l, p, null), h.flags |= 2, s.return = t, h.return = t, s.sibling = h, t.child = s, (t.mode & 1) !== 0 && nr(t, e.child, null, p), t.child.memoizedState = fl(p), t.memoizedState = hl, h);
    if ((t.mode & 1) === 0) return ma(e, t, p, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var x = s.dgst;
      return s = x, h = Error(o(419)), s = ll(h, s, void 0), ma(e, t, p, s);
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
        l = (l & (s.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== h.retryLane && (h.retryLane = l, Rn(e, l), yn(s, e, l, -1));
      }
      return _l(), s = ll(Error(o(421))), ma(e, t, p, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Fp.bind(null, e), l._reactRetry = t, null) : (e = h.treeContext, Zt = Xn(l.nextSibling), qt = t, dt = !0, mn = null, e !== null && (rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = wi, Pn = e.id, Ln = e.overflow, wi = t), t = ml(t, s.children), t.flags |= 4096, t);
  }
  function Ad(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), Ho(e.return, t, n);
  }
  function pl(e, t, n, s, l) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = s, h.tail = n, h.tailMode = l);
  }
  function Pd(e, t, n) {
    var s = t.pendingProps, l = s.revealOrder, h = s.tail;
    if (zt(e, t, s.children, n), s = ft.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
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
    if (ot(ft, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && oa(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), pl(t, !1, l, n, h);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && oa(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        pl(t, !0, n, null, h);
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
        Wc(t);
        break;
      case 1:
        Wt(t.type) && Xs(t);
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
          return s.dehydrated !== null ? (ot(ft, ft.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? _d(e, t, n) : (ot(ft, ft.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        ot(ft, ft.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return Pd(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ot(ft, ft.current), s) break;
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
      e = t.stateNode, Ni(xn.current);
      var h = null;
      switch (n) {
        case "input":
          l = Ae(e, l), s = Ae(e, s), h = [];
          break;
        case "select":
          l = J({}, l, { value: void 0 }), s = J({}, s, { value: void 0 }), h = [];
          break;
        case "textarea":
          l = Fe(e, l), s = Fe(e, s), h = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Qs);
      }
      Oe(n, s);
      var p;
      n = null;
      for (D in l) if (!s.hasOwnProperty(D) && l.hasOwnProperty(D) && l[D] != null) if (D === "style") {
        var x = l[D];
        for (p in x) x.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else D !== "dangerouslySetInnerHTML" && D !== "children" && D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && D !== "autoFocus" && (c.hasOwnProperty(D) ? h || (h = []) : (h = h || []).push(D, null));
      for (D in s) {
        var C = s[D];
        if (x = l?.[D], s.hasOwnProperty(D) && C !== x && (C != null || x != null)) if (D === "style") if (x) {
          for (p in x) !x.hasOwnProperty(p) || C && C.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in C) C.hasOwnProperty(p) && x[p] !== C[p] && (n || (n = {}), n[p] = C[p]);
        } else n || (h || (h = []), h.push(
          D,
          n
        )), n = C;
        else D === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, x = x ? x.__html : void 0, C != null && x !== C && (h = h || []).push(D, C)) : D === "children" ? typeof C != "string" && typeof C != "number" || (h = h || []).push(D, "" + C) : D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && (c.hasOwnProperty(D) ? (C != null && D === "onScroll" && ut("scroll", e), h || x === C || (h = [])) : (h = h || []).push(D, C));
      }
      n && (h = h || []).push("style", n);
      var D = h;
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
        return Wt(t.type) && Js(), Ft(t), null;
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
          if (e = Ni(xn.current), ta(t)) {
            s = t.stateNode, n = t.type;
            var h = t.memoizedProps;
            switch (s[jn] = t, s[Hr] = h, e = (t.mode & 1) !== 0, n) {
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
                ye(s, h), ut("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!h.multiple }, ut("invalid", s);
                break;
              case "textarea":
                Je(s, h), ut("invalid", s);
            }
            Oe(n, h), l = null;
            for (var p in h) if (h.hasOwnProperty(p)) {
              var x = h[p];
              p === "children" ? typeof x == "string" ? s.textContent !== x && (h.suppressHydrationWarning !== !0 && Gs(s.textContent, x, e), l = ["children", x]) : typeof x == "number" && s.textContent !== "" + x && (h.suppressHydrationWarning !== !0 && Gs(
                s.textContent,
                x,
                e
              ), l = ["children", "" + x]) : c.hasOwnProperty(p) && x != null && p === "onScroll" && ut("scroll", s);
            }
            switch (n) {
              case "input":
                ae(s), $e(s, h, !0);
                break;
              case "textarea":
                ae(s), Ot(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (s.onclick = Qs);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = at(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = p.createElement(n, { is: s.is }) : (e = p.createElement(n), n === "select" && (p = e, s.multiple ? p.multiple = !0 : s.size && (p.size = s.size))) : e = p.createElementNS(e, n), e[jn] = t, e[Hr] = s, Ld(e, t, !1, !1), t.stateNode = e;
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
              Oe(n, l), x = l;
              for (h in x) if (x.hasOwnProperty(h)) {
                var C = x[h];
                h === "style" ? fe(e, C) : h === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, C != null && _t(e, C)) : h === "children" ? typeof C == "string" ? (n !== "textarea" || C !== "") && F(e, C) : typeof C == "number" && F(e, "" + C) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (c.hasOwnProperty(h) ? C != null && h === "onScroll" && ut("scroll", e) : C != null && P(e, h, C, p));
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
                  e.multiple = !!s.multiple, h = s.value, h != null ? Ge(e, !!s.multiple, h, !1) : s.defaultValue != null && Ge(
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
          if (n = Ni(Jr.current), Ni(xn.current), ta(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[jn] = t, (h = s.nodeValue !== n) && (e = qt, e !== null)) switch (e.tag) {
              case 3:
                Gs(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Gs(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            h && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[jn] = t, t.stateNode = s;
        }
        return Ft(t), null;
      case 13:
        if (ct(ft), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (dt && Zt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Fc(), tr(), t.flags |= 98560, h = !1;
          else if (h = ta(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!h) throw Error(o(318));
              if (h = t.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(o(317));
              h[jn] = t;
            } else tr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), h = !1;
          } else mn !== null && (Tl(mn), mn = null), h = !0;
          if (!h) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ft.current & 1) !== 0 ? St === 0 && (St = 3) : _l())), t.updateQueue !== null && (t.flags |= 4), Ft(t), null);
      case 4:
        return sr(), vl(e, t), e === null && Kr(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return Uo(t.type._context), Ft(t), null;
      case 17:
        return Wt(t.type) && Js(), Ft(t), null;
      case 19:
        if (ct(ft), h = t.memoizedState, h === null) return Ft(t), null;
        if (s = (t.flags & 128) !== 0, p = h.rendering, p === null) if (s) ts(h, !1);
        else {
          if (St !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = oa(e), p !== null) {
              for (t.flags |= 128, ts(h, !1), s = p.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) h = n, e = s, h.flags &= 14680066, p = h.alternate, p === null ? (h.childLanes = 0, h.lanes = e, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = p.childLanes, h.lanes = p.lanes, h.child = p.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = p.memoizedProps, h.memoizedState = p.memoizedState, h.updateQueue = p.updateQueue, h.type = p.type, e = p.dependencies, h.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ot(ft, ft.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          h.tail !== null && ht() > ur && (t.flags |= 128, s = !0, ts(h, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = oa(p), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ts(h, !0), h.tail === null && h.tailMode === "hidden" && !p.alternate && !dt) return Ft(t), null;
          } else 2 * ht() - h.renderingStartTime > ur && n !== 1073741824 && (t.flags |= 128, s = !0, ts(h, !1), t.lanes = 4194304);
          h.isBackwards ? (p.sibling = t.child, t.child = p) : (n = h.last, n !== null ? n.sibling = p : t.child = p, h.last = p);
        }
        return h.tail !== null ? (t = h.tail, h.rendering = t, h.tail = t.sibling, h.renderingStartTime = ht(), t.sibling = null, n = ft.current, ot(ft, s ? n & 1 | 2 : n & 1), t) : (Ft(t), null);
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
        return Wt(t.type) && Js(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return sr(), ct(Ht), ct($t), Xo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Yo(t), null;
      case 13:
        if (ct(ft), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          tr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ct(ft), null;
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
  var va = !1, Dt = !1, Mp = typeof WeakSet == "function" ? WeakSet : Set, xe = null;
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
    if (Mo = $s, e = mc(), xo(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var s = n.getSelection && n.getSelection();
        if (s && s.rangeCount !== 0) {
          n = s.anchorNode;
          var l = s.anchorOffset, h = s.focusNode;
          s = s.focusOffset;
          try {
            n.nodeType, h.nodeType;
          } catch {
            n = null;
            break e;
          }
          var p = 0, x = -1, C = -1, D = 0, Y = 0, Z = e, G = null;
          t: for (; ; ) {
            for (var ve; Z !== n || l !== 0 && Z.nodeType !== 3 || (x = p + l), Z !== h || s !== 0 && Z.nodeType !== 3 || (C = p + s), Z.nodeType === 3 && (p += Z.nodeValue.length), (ve = Z.firstChild) !== null; )
              G = Z, Z = ve;
            for (; ; ) {
              if (Z === e) break t;
              if (G === n && ++D === l && (x = p), G === h && ++Y === s && (C = p), (ve = Z.nextSibling) !== null) break;
              Z = G, G = Z.parentNode;
            }
            Z = ve;
          }
          n = x === -1 || C === -1 ? null : { start: x, end: C };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (_o = { focusedElem: e, selectionRange: n }, $s = !1, xe = t; xe !== null; ) if (t = xe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, xe = e;
    else for (; xe !== null; ) {
      t = xe;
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
        e.return = t.return, xe = e;
        break;
      }
      xe = t.return;
    }
    return Ee = $d, $d = !1, Ee;
  }
  function ns(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var h = l.destroy;
          l.destroy = void 0, h !== void 0 && kl(t, n, h);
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
    t !== null && (e.alternate = null, Id(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[Hr], delete t[Ro], delete t[hp], delete t[fp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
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
  function jl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (jl(e, t, n), e = e.sibling; e !== null; ) jl(e, t, n), e = e.sibling;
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
            var h = l, p = h.destroy;
            h = h.tag, p !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && kl(n, t, p), l = l.next;
          } while (l !== s);
        }
        ii(e, t, n);
        break;
      case 1:
        if (!Dt && (or(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (x) {
          pt(n, t, x);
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
        var h = e, p = t, x = p;
        e: for (; x !== null; ) {
          switch (x.tag) {
            case 5:
              Pt = x.stateNode, vn = !1;
              break e;
            case 3:
              Pt = x.stateNode.containerInfo, vn = !0;
              break e;
            case 4:
              Pt = x.stateNode.containerInfo, vn = !0;
              break e;
          }
          x = x.return;
        }
        if (Pt === null) throw Error(o(160));
        Bd(h, p, l), Pt = null, vn = !1;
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
          var h = e.memoizedProps, p = n !== null ? n.memoizedProps : h, x = e.type, C = e.updateQueue;
          if (e.updateQueue = null, C !== null) try {
            x === "input" && h.type === "radio" && h.name != null && ge(l, h), tt(x, p);
            var D = tt(x, h);
            for (p = 0; p < C.length; p += 2) {
              var Y = C[p], Z = C[p + 1];
              Y === "style" ? fe(l, Z) : Y === "dangerouslySetInnerHTML" ? _t(l, Z) : Y === "children" ? F(l, Z) : P(l, Y, Z, D);
            }
            switch (x) {
              case "input":
                Se(l, h);
                break;
              case "textarea":
                st(l, h);
                break;
              case "select":
                var G = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!h.multiple;
                var ve = h.value;
                ve != null ? Ge(l, !!h.multiple, ve, !1) : G !== !!h.multiple && (h.defaultValue != null ? Ge(
                  l,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : Ge(l, !!h.multiple, h.multiple ? [] : "", !1));
            }
            l[Hr] = h;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 6:
        if (kn(t, e), Sn(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, h = e.memoizedProps;
          try {
            l.nodeValue = h;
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
        kn(t, e), Sn(e), l = e.child, l.flags & 8192 && (h = l.memoizedState !== null, l.stateNode.isHidden = h, !h || l.alternate !== null && l.alternate.memoizedState !== null || (Sl = ht())), s & 4 && zd(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Dt = (D = Dt) || Y, kn(t, e), Dt = D) : kn(t, e), Sn(e), s & 8192) {
          if (D = e.memoizedState !== null, (e.stateNode.isHidden = D) && !Y && (e.mode & 1) !== 0) for (xe = e, Y = e.child; Y !== null; ) {
            for (Z = xe = Y; xe !== null; ) {
              switch (G = xe, ve = G.child, G.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ns(4, G, G.return);
                  break;
                case 1:
                  or(G, G.return);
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
                  or(G, G.return);
                  break;
                case 22:
                  if (G.memoizedState !== null) {
                    Hd(Z);
                    continue;
                  }
              }
              ve !== null ? (ve.return = G, xe = ve) : Hd(Z);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, Z = e; ; ) {
            if (Z.tag === 5) {
              if (Y === null) {
                Y = Z;
                try {
                  l = Z.stateNode, D ? (h = l.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (x = Z.stateNode, C = Z.memoizedProps.style, p = C != null && C.hasOwnProperty("display") ? C.display : null, x.style.display = ue("display", p));
                } catch (Ce) {
                  pt(e, e.return, Ce);
                }
              }
            } else if (Z.tag === 6) {
              if (Y === null) try {
                Z.stateNode.nodeValue = D ? "" : Z.memoizedProps;
              } catch (Ce) {
                pt(e, e.return, Ce);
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
            var h = Dd(e);
            jl(e, h, l);
            break;
          case 3:
          case 4:
            var p = s.stateNode.containerInfo, x = Dd(e);
            gl(e, x, p);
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
    xe = e, Kd(e);
  }
  function Kd(e, t, n) {
    for (var s = (e.mode & 1) !== 0; xe !== null; ) {
      var l = xe, h = l.child;
      if (l.tag === 22 && s) {
        var p = l.memoizedState !== null || va;
        if (!p) {
          var x = l.alternate, C = x !== null && x.memoizedState !== null || Dt;
          x = va;
          var D = Dt;
          if (va = p, (Dt = C) && !D) for (xe = l; xe !== null; ) p = xe, C = p.child, p.tag === 22 && p.memoizedState !== null ? Wd(l) : C !== null ? (C.return = p, xe = C) : Wd(l);
          for (; h !== null; ) xe = h, Kd(h), h = h.sibling;
          xe = l, va = x, Dt = D;
        }
        Ud(e);
      } else (l.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = l, xe = h) : Ud(e);
    }
  }
  function Ud(e) {
    for (; xe !== null; ) {
      var t = xe;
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
              var h = t.updateQueue;
              h !== null && Hc(t, h, s);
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
                var D = t.alternate;
                if (D !== null) {
                  var Y = D.memoizedState;
                  if (Y !== null) {
                    var Z = Y.dehydrated;
                    Z !== null && Rr(Z);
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
        } catch (G) {
          pt(t, t.return, G);
        }
      }
      if (t === e) {
        xe = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, xe = n;
        break;
      }
      xe = t.return;
    }
  }
  function Hd(e) {
    for (; xe !== null; ) {
      var t = xe;
      if (t === e) {
        xe = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, xe = n;
        break;
      }
      xe = t.return;
    }
  }
  function Wd(e) {
    for (; xe !== null; ) {
      var t = xe;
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
            var h = t.return;
            try {
              yl(t);
            } catch (C) {
              pt(t, h, C);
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
        xe = null;
        break;
      }
      var x = t.sibling;
      if (x !== null) {
        x.return = t.return, xe = x;
        break;
      }
      xe = t.return;
    }
  }
  var Pp = Math.ceil, ya = z.ReactCurrentDispatcher, xl = z.ReactCurrentOwner, ln = z.ReactCurrentBatchConfig, Qe = 0, Tt = null, jt = null, Lt = 0, en = 0, lr = qn(0), St = 0, is = null, Ti = 0, ga = 0, wl = 0, rs = null, Qt = null, Sl = 0, ur = 1 / 0, In = null, ja = !1, El = null, ri = null, xa = !1, si = null, wa = 0, ss = 0, Nl = null, Sa = -1, Ea = 0;
  function Vt() {
    return (Qe & 6) !== 0 ? ht() : Sa !== -1 ? Sa : Sa = ht();
  }
  function ai(e) {
    return (e.mode & 1) === 0 ? 1 : (Qe & 2) !== 0 && Lt !== 0 ? Lt & -Lt : pp.transition !== null ? (Ea === 0 && (Ea = Du()), Ea) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Qu(e.type)), e);
  }
  function yn(e, t, n, s) {
    if (50 < ss) throw ss = 0, Nl = null, Error(o(185));
    Mr(e, n, s), ((Qe & 2) === 0 || e !== Tt) && (e === Tt && ((Qe & 2) === 0 && (ga |= n), St === 4 && oi(e, Lt)), Yt(e, s), n === 1 && Qe === 0 && (t.mode & 1) === 0 && (ur = ht() + 500, qs && ei()));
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
            n = xt;
            break;
          default:
            n = pe;
        }
        n = nh(n, Gd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Gd(e, t) {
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
      var h = Jd();
      (Tt !== e || Lt !== t) && (In = null, ur = ht() + 500, Mi(e, t));
      do
        try {
          Op();
          break;
        } catch (x) {
          Yd(e, x);
        }
      while (!0);
      Ko(), ya.current = h, Qe = l, jt !== null ? t = 0 : (Tt = null, Lt = 0, t = St);
    }
    if (t !== 0) {
      if (t === 2 && (l = ro(e), l !== 0 && (s = l, t = Cl(e, l))), t === 1) throw n = is, Mi(e, 0), oi(e, s), Yt(e, ht()), n;
      if (t === 6) oi(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !Lp(l) && (t = Na(e, s), t === 2 && (h = ro(e), h !== 0 && (s = h, t = Cl(e, h))), t === 1)) throw n = is, Mi(e, 0), oi(e, s), Yt(e, ht()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            _i(e, Qt, In);
            break;
          case 3:
            if (oi(e, s), (s & 130023424) === s && (t = Sl + 500 - ht(), 10 < t)) {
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
              h = 1 << p, p = t[p], p > l && (l = p), s &= ~h;
            }
            if (s = l, s = ht() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * Pp(s / 1960)) - s, 10 < s) {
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
    return Yt(e, ht()), e.callbackNode === n ? Gd.bind(null, e) : null;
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
          var l = n[s], h = l.getSnapshot;
          l = l.value;
          try {
            if (!fn(h(), l)) return !1;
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
    if ((t & 1) === 0) return Yt(e, ht()), null;
    var n = Na(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = ro(e);
      s !== 0 && (t = s, n = Cl(e, s));
    }
    if (n === 1) throw n = is, Mi(e, 0), oi(e, t), Yt(e, ht()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, _i(e, Qt, In), Yt(e, ht()), null;
  }
  function bl(e, t) {
    var n = Qe;
    Qe |= 1;
    try {
      return e(t);
    } finally {
      Qe = n, Qe === 0 && (ur = ht() + 500, qs && ei());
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
    if (n !== -1 && (e.timeoutHandle = -1, up(n)), jt !== null) for (n = jt.return; n !== null; ) {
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
          ct(ft);
          break;
        case 19:
          ct(ft);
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
    if (Tt = e, jt = e = li(e.current, null), Lt = en = t, St = 0, is = null, wl = ga = Ti = 0, Qt = rs = null, Ei !== null) {
      for (t = 0; t < Ei.length; t++) if (n = Ei[t], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var l = s.next, h = n.pending;
        if (h !== null) {
          var p = h.next;
          h.next = l, s.next = p;
        }
        n.pending = s;
      }
      Ei = null;
    }
    return e;
  }
  function Yd(e, t) {
    do {
      var n = jt;
      try {
        if (Ko(), la.current = ha, ua) {
          for (var s = mt.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          ua = !1;
        }
        if (Ci = 0, Ct = wt = mt = null, Xr = !1, qr = 0, xl.current = null, n === null || n.return === null) {
          St = 1, is = t, jt = null;
          break;
        }
        e: {
          var h = e, p = n.return, x = n, C = t;
          if (t = Lt, x.flags |= 32768, C !== null && typeof C == "object" && typeof C.then == "function") {
            var D = C, Y = x, Z = Y.tag;
            if ((Y.mode & 1) === 0 && (Z === 0 || Z === 11 || Z === 15)) {
              var G = Y.alternate;
              G ? (Y.updateQueue = G.updateQueue, Y.memoizedState = G.memoizedState, Y.lanes = G.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var ve = jd(p);
            if (ve !== null) {
              ve.flags &= -257, xd(ve, p, x, h, t), ve.mode & 1 && gd(h, D, t), t = ve, C = D;
              var Ee = t.updateQueue;
              if (Ee === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(C), t.updateQueue = Ce;
              } else Ee.add(C);
              break e;
            } else {
              if ((t & 1) === 0) {
                gd(h, D, t), _l();
                break e;
              }
              C = Error(o(426));
            }
          } else if (dt && x.mode & 1) {
            var yt = jd(p);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), xd(yt, p, x, h, t), zo(ar(C, x));
              break e;
            }
          }
          h = C = ar(C, x), St !== 4 && (St = 2), rs === null ? rs = [h] : rs.push(h), h = p;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, t &= -t, h.lanes |= t;
                var L = kd(h, C, t);
                Uc(h, L);
                break e;
              case 1:
                x = C;
                var M = h.type, $ = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || $ !== null && typeof $.componentDidCatch == "function" && (ri === null || !ri.has($)))) {
                  h.flags |= 65536, t &= -t, h.lanes |= t;
                  var te = yd(h, x, t);
                  Uc(h, te);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        qd(n);
      } catch (be) {
        t = be, jt === n && n !== null && (jt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Jd() {
    var e = ya.current;
    return ya.current = ha, e === null ? ha : e;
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
    if (Ko(), Qe = n, ya.current = s, jt !== null) throw Error(o(261));
    return Tt = null, Lt = 0, St;
  }
  function Rp() {
    for (; jt !== null; ) Xd(jt);
  }
  function Op() {
    for (; jt !== null && !_s(); ) Xd(jt);
  }
  function Xd(e) {
    var t = th(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? qd(e) : jt = t, xl.current = null;
  }
  function qd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Tp(n, t, en), n !== null) {
          jt = n;
          return;
        }
      } else {
        if (n = bp(n, t), n !== null) {
          n.flags &= 32767, jt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          St = 6, jt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        jt = t;
        return;
      }
      jt = t = e;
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
    var h = n.lanes | n.childLanes;
    if (vm(e, h), e === Tt && (jt = Tt = null, Lt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || xa || (xa = !0, nh(pe, function() {
      return cr(), null;
    })), h = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || h) {
      h = ln.transition, ln.transition = null;
      var p = et;
      et = 1;
      var x = Qe;
      Qe |= 4, xl.current = null, _p(e, n), Vd(n, e), np(_o), $s = !!Mo, _o = Mo = null, e.current = n, Ap(n), io(), Qe = x, et = p, ln.transition = h;
    } else e.current = n;
    if (xa && (xa = !1, si = e, wa = l), h = e.pendingLanes, h === 0 && (ri = null), Un(n.stateNode), Yt(e, ht()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (ja) throw ja = !1, e = El, El = null, e;
    return (wa & 1) !== 0 && e.tag !== 0 && cr(), h = e.pendingLanes, (h & 1) !== 0 ? e === Nl ? ss++ : (ss = 0, Nl = e) : ss = 0, ei(), null;
  }
  function cr() {
    if (si !== null) {
      var e = Bu(wa), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, si === null) var s = !1;
        else {
          if (e = si, si = null, wa = 0, (Qe & 6) !== 0) throw Error(o(331));
          var l = Qe;
          for (Qe |= 4, xe = e.current; xe !== null; ) {
            var h = xe, p = h.child;
            if ((xe.flags & 16) !== 0) {
              var x = h.deletions;
              if (x !== null) {
                for (var C = 0; C < x.length; C++) {
                  var D = x[C];
                  for (xe = D; xe !== null; ) {
                    var Y = xe;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ns(8, Y, h);
                    }
                    var Z = Y.child;
                    if (Z !== null) Z.return = Y, xe = Z;
                    else for (; xe !== null; ) {
                      Y = xe;
                      var G = Y.sibling, ve = Y.return;
                      if (Id(Y), Y === D) {
                        xe = null;
                        break;
                      }
                      if (G !== null) {
                        G.return = ve, xe = G;
                        break;
                      }
                      xe = ve;
                    }
                  }
                }
                var Ee = h.alternate;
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
                xe = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && p !== null) p.return = h, xe = p;
            else e: for (; xe !== null; ) {
              if (h = xe, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  ns(9, h, h.return);
              }
              var L = h.sibling;
              if (L !== null) {
                L.return = h.return, xe = L;
                break e;
              }
              xe = h.return;
            }
          }
          var M = e.current;
          for (xe = M; xe !== null; ) {
            p = xe;
            var $ = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && $ !== null) $.return = p, xe = $;
            else e: for (p = M; xe !== null; ) {
              if (x = xe, (x.flags & 2048) !== 0) try {
                switch (x.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ka(9, x);
                }
              } catch (be) {
                pt(x, x.return, be);
              }
              if (x === p) {
                xe = null;
                break e;
              }
              var te = x.sibling;
              if (te !== null) {
                te.return = x.return, xe = te;
                break e;
              }
              xe = x.return;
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
  function Zd(e, t, n) {
    t = ar(n, t), t = kd(e, t, 1), e = ni(e, t, 1), t = Vt(), e !== null && (Mr(e, 1, t), Yt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) Zd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Zd(t, e, n);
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
    s !== null && s.delete(t), t = Vt(), e.pingedLanes |= e.suspendedLanes & n, Tt === e && (Lt & n) === n && (St === 4 || St === 3 && (Lt & 130023424) === Lt && 500 > ht() - Sl ? Mi(e, 0) : wl |= n), Yt(e, t);
  }
  function eh(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ps, Ps <<= 1, (Ps & 130023424) === 0 && (Ps = 4194304)));
    var n = Vt();
    e = Rn(e, t), e !== null && (Mr(e, t, n), Yt(e, n));
  }
  function Fp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), eh(e, n);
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
    s !== null && s.delete(t), eh(e, n);
  }
  var th;
  th = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Gt = !1, Cp(e, t, n);
      Gt = (e.flags & 131072) !== 0;
    }
    else Gt = !1, dt && (t.flags & 1048576) !== 0 && Rc(t, ea, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        pa(e, t), e = t.pendingProps;
        var l = qi(t, $t.current);
        rr(t, n), l = el(null, t, s, e, l, n);
        var h = tl();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Wt(s) ? (h = !0, Xs(t)) : h = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Go(t), l.updater = fa, t.stateNode = l, l._reactInternals = t, ol(t, s, e, n), t = dl(null, t, s, !0, h, n)) : (t.tag = 0, dt && h && Io(t), zt(null, t, l, n), t = t.child), t;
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
          s = t.pendingProps, h = t.memoizedState, l = h.element, Kc(e, t), aa(t, s, null, n);
          var p = t.memoizedState;
          if (s = p.element, h.isDehydrated) if (h = { element: s, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = h, t.memoizedState = h, t.flags & 256) {
            l = ar(Error(o(423)), t), t = Md(e, t, s, n, l);
            break e;
          } else if (s !== l) {
            l = ar(Error(o(424)), t), t = Md(e, t, s, n, l);
            break e;
          } else for (Zt = Xn(t.stateNode.containerInfo.firstChild), qt = t, dt = !0, mn = null, n = zc(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return Wc(t), e === null && Bo(t), s = t.type, l = t.pendingProps, h = e !== null ? e.memoizedProps : null, p = l.children, Ao(s, l) ? p = null : h !== null && Ao(s, h) && (t.flags |= 32), Cd(e, t), zt(e, t, p, n), t.child;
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
          if (s = t.type._context, l = t.pendingProps, h = t.memoizedProps, p = l.value, ot(ia, s._currentValue), s._currentValue = p, h !== null) if (fn(h.value, p)) {
            if (h.children === l.children && !Ht.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (h = t.child, h !== null && (h.return = t); h !== null; ) {
            var x = h.dependencies;
            if (x !== null) {
              p = h.child;
              for (var C = x.firstContext; C !== null; ) {
                if (C.context === s) {
                  if (h.tag === 1) {
                    C = On(-1, n & -n), C.tag = 2;
                    var D = h.updateQueue;
                    if (D !== null) {
                      D = D.shared;
                      var Y = D.pending;
                      Y === null ? C.next = C : (C.next = Y.next, Y.next = C), D.pending = C;
                    }
                  }
                  h.lanes |= n, C = h.alternate, C !== null && (C.lanes |= n), Ho(
                    h.return,
                    n,
                    t
                  ), x.lanes |= n;
                  break;
                }
                C = C.next;
              }
            } else if (h.tag === 10) p = h.type === t.type ? null : h.child;
            else if (h.tag === 18) {
              if (p = h.return, p === null) throw Error(o(341));
              p.lanes |= n, x = p.alternate, x !== null && (x.lanes |= n), Ho(p, n, t), p = h.sibling;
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : pn(s, l), pa(e, t), t.tag = 1, Wt(s) ? (e = !0, Xs(t)) : e = !1, rr(t, n), pd(t, s, l), ol(t, s, l, n), dl(null, t, s, !0, e, n);
      case 19:
        return Pd(e, t, n);
      case 22:
        return Nd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function nh(e, t) {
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
  function Ca(e, t, n, s, l, h) {
    var p = 2;
    if (s = e, typeof e == "function") Al(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case O:
        return Ai(n.children, l, h, t);
      case A:
        p = 8, l |= 8;
        break;
      case K:
        return e = un(12, n, t, l | 2), e.elementType = K, e.lanes = h, e;
      case q:
        return e = un(13, n, t, l), e.elementType = q, e.lanes = h, e;
      case re:
        return e = un(19, n, t, l), e.elementType = re, e.lanes = h, e;
      case ce:
        return Ta(n, l, h, t);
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
    return t = un(p, n, t, l), t.elementType = e, t.type = s, t.lanes = h, t;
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
  function Rl(e, t, n, s, l, h, p, x, C) {
    return e = new Vp(e, t, n, x, C), t === 1 ? (t = 1, h === !0 && (t |= 8)) : t = 0, h = un(3, null, null, t), e.current = h, h.stateNode = e, h.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Go(h), e;
  }
  function Kp(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: X, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function ih(e) {
    if (!e) return Zn;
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
      if (Wt(n)) return Ac(e, n, t);
    }
    return t;
  }
  function rh(e, t, n, s, l, h, p, x, C) {
    return e = Rl(n, s, !0, e, l, h, p, x, C), e.context = ih(null), n = e.current, s = Vt(), l = ai(n), h = On(s, l), h.callback = t ?? null, ni(n, h, l), e.current.lanes = l, Mr(e, l, s), Yt(e, s), e;
  }
  function ba(e, t, n, s) {
    var l = t.current, h = Vt(), p = ai(l);
    return n = ih(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(h, p), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = ni(l, t, p), e !== null && (yn(e, l, p, h), sa(e, l, p)), p;
  }
  function Ma(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function sh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ol(e, t) {
    sh(e, t), (e = e.alternate) && sh(e, t);
  }
  function Up() {
    return null;
  }
  var ah = typeof reportError == "function" ? reportError : function(e) {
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
      Qn.splice(n, 0, e), n === 0 && Wu(e);
    }
  };
  function Il(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Aa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function oh() {
  }
  function Hp(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var h = s;
        s = function() {
          var D = Ma(p);
          h.call(D);
        };
      }
      var p = rh(t, s, e, 0, null, !1, !1, "", oh);
      return e._reactRootContainer = p, e[_n] = p.current, Kr(e.nodeType === 8 ? e.parentNode : e), bi(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var x = s;
      s = function() {
        var D = Ma(C);
        x.call(D);
      };
    }
    var C = Rl(e, 0, !1, null, null, !1, !1, "", oh);
    return e._reactRootContainer = C, e[_n] = C.current, Kr(e.nodeType === 8 ? e.parentNode : e), bi(function() {
      ba(t, C, n, s);
    }), C;
  }
  function Pa(e, t, n, s, l) {
    var h = n._reactRootContainer;
    if (h) {
      var p = h;
      if (typeof l == "function") {
        var x = l;
        l = function() {
          var C = Ma(p);
          x.call(C);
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
          n !== 0 && (ao(t, n | 1), Yt(t, ht()), (Qe & 6) === 0 && (ur = ht() + 500, ei()));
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
        t = n.value, t != null && Ge(e, !!n.multiple, t, !1);
    }
  }, Es = bl, Nr = bi;
  var Wp = { usingClientEntryPoint: !1, Events: [Wr, Ji, Ys, vi, Er, bl] }, as = { findFiberByHostInstance: ji, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Gp = { bundleType: as.bundleType, version: as.version, rendererPackageName: as.rendererPackageName, rendererConfig: as.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: z.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ts(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: as.findFiberByHostInstance || Up, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var La = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!La.isDisabled && La.supportsFiber) try {
      rt = La.inject(Gp), Nt = La;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Wp, Jt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Il(t)) throw Error(o(200));
    return Kp(e, t, null, n);
  }, Jt.createRoot = function(e, t) {
    if (!Il(e)) throw Error(o(299));
    var n = !1, s = "", l = ah;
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
    var s = n != null && n.hydratedSources || null, l = !1, h = "", p = ah;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (h = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = rh(t, null, e, 1, n ?? null, l, !1, h, p), e[_n] = t.current, Kr(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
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
var ph;
function nv() {
  if (ph) return Bl.exports;
  ph = 1;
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
var vh;
function iv() {
  if (vh) return Ra;
  vh = 1;
  var r = nv();
  return Ra.createRoot = r.createRoot, Ra.hydrateRoot = r.hydrateRoot, Ra;
}
var rv = iv();
const sv = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), d = { pentatonic: 15, "3nps": 17 }, f = 7, m = [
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
  }, S = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, b = 0, N = S.rail, w = 42, I = 54, B = 34, P = 11, z = (b + N) / 2, V = w + (u.length - 1) * B + 30, X = (ne) => N + ne * I, O = (ne) => ne === 0 ? z : X(ne) - I / 2, A = (ne) => w + ne * B;
  let K = 0;
  function W({ count: ne, cell: ae, row: oe, firstY: we, dimmed: Ae = [] }) {
    const ye = S.rail, ge = ye + ne * ae, Se = we - oe * 0.46, $e = we + oe * 5.46, Pe = (Fe) => ye + (Fe - 0.5) * ae, Be = "neck-" + ++K;
    let Ge = `<defs><linearGradient id="${Be}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${S.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Be}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${S.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${ye}" y="${Se}" width="${ne * ae}" height="${$e - Se}" rx="3" fill="url(#${Be}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Fe = 1; Fe <= ne; Fe++) {
      const Je = ye + Fe * ae, st = Fe % 12 === 0;
      Ge += `<text x="${Pe(Fe)}" y="${Se - 10}" fill="${st ? "#e7c78e" : "#afc1c9"}" font-size="${st ? 13 : 12}" font-weight="${st ? 750 : 550}" text-anchor="middle">${Fe}</text>
        <line x1="${Je}" y1="${Se}" x2="${Je}" y2="${$e}" stroke="${S.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ge += `<rect x="${ye}" y="${Se}" width="4" height="${$e - Se}" rx="1.5" fill="url(#${Be}-nut)"/>`;
    for (const Fe of S.markers.filter((Je) => Je <= ne))
      for (const Je of Fe % 12 ? [2.5] : [1.5, 3.5])
        Ge += `<circle cx="${Pe(Fe)}" cy="${we + Je * oe}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Fe, Je) => {
      const st = we + Je * oe;
      Ge += `<line x1="${ye}" x2="${ge}" y1="${st}" y2="${st}" stroke="${S.string}" stroke-width="${1 + Je * 0.32}" opacity="${Ae[Je] ? ".35" : 0.49 + Je * 0.06}"/>`;
    }), Ge;
  }
  function me(ne, ae, oe) {
    const we = i.indexOf(r[ne][0]) + Number(oe.slice(-1)) - 1, Ae = we % i.length, ye = o[Ae] + 12 * Math.floor(we / i.length), ge = ne + ae - ye;
    return i[Ae] + (ge < 0 ? "♭" : "♯").repeat(Math.abs(ge));
  }
  function Te(ne) {
    return [...ne.base, ...ne.add].sort((ae, oe) => ae[0] - oe[0]);
  }
  function q(ne, ae, oe) {
    const we = ae + (oe ? 1 : 0), Ae = m[we % m.length], ye = Math.min(...Ae.map(([Be]) => Be)), ge = Math.max(...Ae.map(([, Be]) => Be));
    let Pe = (ne - c % 12 + 12) % 12 - (oe ? 8 : 5) + 12 * Math.floor(we / m.length);
    return ye + Pe < 0 && (Pe += 12), ge + Pe > d.pentatonic && (Pe -= 12), {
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
    return Te(ne).length === f;
  }
  function ce(ne, ae, oe) {
    const we = de(ae);
    ne.querySelector('[value="3nps"]').disabled = !we, ne.value = we ? oe ?? "3nps" : "pentatonic";
  }
  function Q(ne, ae, oe, we, Ae) {
    const ye = Te(ae).map(([ge]) => ge);
    return we.map((ge) => {
      const Se = ge - 1, $e = oe === "3nps" ? re(ne, Se, ye) : q(ne, Se, ae.base === g), Pe = Ae === void 0 ? [$e] : U($e, Ae);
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
    const oe = ne === "3nps" ? f : m.length;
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
  function E(ne, ae) {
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
    targets: Ge = !1,
    muteFret: Fe = null
  } = {}) {
    const st = X(oe) + 2, Ot = ye ? 680 : Math.ceil(st * 0.64), at = we.flatMap((ue) => ue.positions), Ve = {};
    ae.base.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !1 }), ae.add.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !0 });
    const nt = u.map((ue, fe) => !!Se && Se[fe] === null), _t = !!Se && Fe !== null, F = y.filter((ue, fe) => nt[fe]).reverse(), he = Pe + ". " + oe + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (F.length ? " Soittamatta jäävät kielet: " + F.join(", ") + "." : "");
    let se = '<svg viewBox="0 0 ' + st + " " + V + '" style="min-width:' + Ot + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ge ? "group" : "img") + '" aria-label="' + he + '">';
    if (se += W({
      count: oe,
      cell: I,
      row: B,
      firstY: w,
      dimmed: nt.map((ue) => ue && !_t)
    }), we.forEach(({ number: ue, positions: fe }) => {
      fe.forEach((je) => {
        const Oe = je.partial ? "box-highlight box-partial" : "box-highlight";
        se += '<g class="' + Oe + '" data-box="' + ue + '" aria-hidden="true">';
        const tt = je.strings.find((Et) => Et.length), vt = (O(tt[0]) + O(tt.at(-1))) / 2;
        se += '<text class="box-number" x="' + vt + '" y="' + (V - 2) + '">' + ue + "</text>", je.strings.forEach((Et, Tn) => {
          if (!Et.length) return;
          const nn = O(Et[0]) - 16, Bt = O(Et.at(-1)) - O(Et[0]) + 32;
          se += '<rect class="box-band" x="' + nn + '" y="' + (A(Tn) - 14) + '" width="' + Bt + '" height="28" rx="14"/>';
        }), se += "</g>";
      });
    }), u.forEach((ue, fe) => {
      const je = A(fe);
      nt[fe] && !_t ? se += '<text class="muted-mark" x="' + z + '" y="' + (je + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : nt[fe] && Fe === 0 || (se += '<line x1="' + (b + 4) + '" y1="' + je + '" x2="' + (N - 4) + '" y2="' + je + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), se += '<text x="7" y="' + (je + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[fe] + "</text>";
    }), Se && $e && $e.fret >= 1 && $e.fret <= oe) {
      const ue = A($e.from), fe = A($e.to), je = Math.min(ue, fe) - 6, Oe = Math.max(ue, fe) + 6;
      se += '<rect class="barre-indicator" x="' + (O($e.fret) - 7) + '" y="' + je + '" width="14" height="' + (Oe - je) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ge && (se += '<g class="fret-targets">', u.forEach((ue, fe) => {
      for (let je = 0; je <= oe; je++) {
        const Oe = je ? y[fe] + "-kieli, " + je + ". nauha" : "vapaa " + y[fe] + "-kieli", tt = je ? I : N;
        se += '<rect class="fret-target" role="button" tabindex="0" data-string="' + fe + '" data-fret="' + je + '" data-midi="' + (ue + je) + '" aria-label="' + Oe + '" x="' + (O(je) - tt / 2) + '" y="' + (A(fe) - B / 2) + '" width="' + tt + '" height="' + B + '" fill="transparent"/>';
      }
    }), se += "</g>"), (Be ?? []).forEach(({ string: ue, fret: fe, label: je, kind: Oe }) => {
      se += '<g class="octave-note octave-' + Oe + '">', se += '<circle cx="' + O(fe) + '" cy="' + A(ue) + '" r="' + P + '"/>', se += '<text x="' + O(fe) + '" y="' + (A(ue) + 3.5) + '" font-size="' + (je.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + je + "</text>", se += "</g>";
    }), Se && (se += '<g class="grip-notes">'), (Be ? [] : u).forEach((ue, fe) => {
      for (let je = 0; je <= oe; je++) {
        const Oe = (ue + je) % 12;
        if (!(Oe in Ve) || Se && Se[fe] !== je || Ae && !at.some(({ strings: Bt }) => {
          const bn = Bt[fe];
          return bn.length > 0 && je >= bn[0] && je <= bn.at(-1);
        })) continue;
        const tt = Ve[Oe], vt = tt.deg === "1", Et = tt.added ? "#f0a13c" : vt ? "#4b2fd6" : "#6d4aff", Tn = tt.added ? "#1a1430" : "#fff";
        tt.deg === ge && (se += '<circle class="focus-note" cx="' + O(je) + '" cy="' + A(fe) + '" r="14.5"/>');
        const nn = Se ? ' data-string="' + (fe + 1) + '" data-fret="' + je + '" data-degree="' + tt.deg + '"' : "";
        se += "<circle" + nn + ' cx="' + O(je) + '" cy="' + A(fe) + '" r="' + P + '" fill="' + Et + '" stroke="' + (vt ? "#fff" : "#1a1430") + '" stroke-width="' + (vt ? 2.5 : 1) + '"/>', se += '<text x="' + O(je) + '" y="' + (A(fe) + 3.5) + '" font-size="' + (tt.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Tn + '" text-anchor="middle">' + tt.deg + "</text>";
      }
    }), Se && (se += "</g>"), _t && nt.forEach((ue, fe) => {
      if (!ue) return;
      const je = O(Fe), Oe = A(fe);
      se += '<g class="muted-mark grip-mute" data-string="' + (fe + 1) + '" data-fret="' + Fe + '">', se += '<circle cx="' + je + '" cy="' + Oe + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', se += '<text x="' + je + '" y="' + (Oe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', se += "</g>";
    }), se += "</svg>", se;
  }
  return {
    neckStyle: S,
    neckSurface: W,
    STRING_NAMES: k,
    CHROM: r,
    OPEN_PITCHES: u,
    PENT_MAJ: g,
    SCALES: j,
    noteName: me,
    scaleNotes: Te,
    scaleTriads: T,
    triadGrips: E,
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
const Ke = globalThis.MusicMapFretboard, Ye = (r) => (r % 12 + 12) % 12, lv = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], uv = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (r, i = !1, o = !1) => (i ? uv : lv)[Ye(r)] + (o ? Math.floor(r / 12) - 1 : ""), hi = (r) => Ke.CHROM[Ye(r)], ms = (r, i, o) => Ke.noteName(Ye(r), i, o);
function cv(r, i) {
  const o = Math.floor(r / 12) - 1;
  return i[0] === "B" && Ye(r) < 2 ? o - 1 : i[0] === "C" && Ye(r) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], Mu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], hf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], dv = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], $i = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, We = (r, i) => ({ string: r, fret: i, midi: Ke.OPEN_PITCHES[r] + i });
function wr(r, i, o) {
  return [...r].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (c, d) => We(u, i + d)));
}
const Ze = (r) => `${r.string}:${r.fret}`, Oi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, ff = (r, i) => i === "maj" ? `${hi(r)}-duurisointu` : i === "min" ? `${hi(r)}-mollisointu` : `${hi(r)}7-sointu`, ps = [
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
], kh = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function mf(r, i) {
  const o = kh[i] ?? kh.E, u = Ye(r - o.root);
  return o.frets.flatMap((c, d) => c === null ? [] : [We(d, c + u)]);
}
const ou = "writes", pf = "writeRevision", vf = "writeId", Ii = 2e3, hv = 5e3, kf = 2e3;
let Pi;
function js() {
  if (Pi) return Pi;
  const r = new Promise((i, o) => {
    let u = !0;
    const c = () => {
      u = !1, clearTimeout(f);
    }, d = (k) => {
      c(), o(new Error(k));
    }, f = setTimeout(() => d("Selaintietokanta ei vastannut."), Ii), m = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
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
const fv = new Uint32Array([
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
  const i = new TextEncoder().encode(r), o = i.length + 9 + 63 >>> 6, u = new Uint32Array(o * 16);
  for (let m = 0; m < i.length; m++) u[m >>> 2] |= i[m] << 24 - (m & 3) * 8;
  u[i.length >>> 2] |= 128 << 24 - (i.length & 3) * 8;
  const c = i.length * 8;
  u[o * 16 - 1] = c >>> 0, u[o * 16 - 2] = Math.floor(c / 4294967296);
  const d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), f = new Uint32Array(64);
  for (let m = 0; m < o; m++) {
    for (let w = 0; w < 16; w++) f[w] = u[m * 16 + w];
    for (let w = 16; w < 64; w++) {
      const I = f[w - 15], B = f[w - 2];
      f[w] = f[w - 16] + ((I >>> 7 | I << 25) ^ (I >>> 18 | I << 14) ^ I >>> 3) + f[w - 7] + ((B >>> 17 | B << 15) ^ (B >>> 19 | B << 13) ^ B >>> 10);
    }
    let k = d[0], y = d[1], v = d[2], g = d[3], j = d[4], S = d[5], b = d[6], N = d[7];
    for (let w = 0; w < 64; w++) {
      const I = N + ((j >>> 6 | j << 26) ^ (j >>> 11 | j << 21) ^ (j >>> 25 | j << 7)) + (j & S ^ ~j & b) + fv[w] + f[w] | 0, B = ((k >>> 2 | k << 30) ^ (k >>> 13 | k << 19) ^ (k >>> 22 | k << 10)) + (k & y ^ k & v ^ y & v) | 0;
      N = b, b = S, S = j, j = g + I | 0, g = v, v = y, y = k, k = I + B | 0;
    }
    d[0] += k, d[1] += y, d[2] += v, d[3] += g, d[4] += j, d[5] += S, d[6] += b, d[7] += N;
  }
  return Array.from(d, (m) => m.toString(16).padStart(8, "0")).join("");
}
function pr(r) {
  try {
    const i = JSON.parse(r ?? "null"), o = i?.[pf];
    return {
      version: i?.version,
      id: i?.[vf],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function mv(r, i, o) {
  return i === void 0 ? r : { ...r, [pf]: i, [vf]: o };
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
function qa(r, i, o, u) {
  return new Promise((c, d) => {
    const f = o - Date.now();
    if (f <= 0) {
      d(Cn());
      return;
    }
    const m = r.transaction(ou, "readwrite", { durability: "strict" });
    let k = !0, y;
    const v = () => {
      k = !1, clearTimeout(j);
    }, g = (S) => {
      if (k) {
        v();
        try {
          m.abort();
        } catch {
        }
        d(S);
      }
    }, j = setTimeout(() => g(Cn()), f);
    m.oncomplete = () => {
      k && (v(), c(y));
    }, m.onabort = () => {
      k && (v(), d(m.error ?? Cn()));
    };
    try {
      const S = m.objectStore(ou), b = S.get(i);
      b.onsuccess = () => {
        if (k) {
          if (Date.now() >= o) {
            g(Cn());
            return;
          }
          try {
            y = u(pv(b.result), S);
          } catch (N) {
            g(N);
          }
        }
      };
    } catch (S) {
      g(S);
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
  return u && o.add(u), i !== void 0 && o.add(fi(i)), o;
}
function lu(r, i, o, u, c) {
  if (o === i) return { kind: "ajantasainen" };
  if (o === null) return { kind: "puuttuu" };
  const d = fi(o);
  if (vv(r, c).has(d)) return { kind: "vanhempi", digest: d };
  const f = r.kept?.find((k) => k.digest === d);
  if (f) return { kind: f.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: d };
  const m = _u(o, u);
  return { kind: m === "tunnettu" ? "eriava" : m === "tyhja" ? "puuttuu" : m, digest: d };
}
const uu = (r) => r === "eriava" || r === "tuntematon" || r === "rikkinainen";
function Da(r, i, o, u, c) {
  const d = r ?? [];
  return d.some((f) => f.digest === o) ? d : [...d, { digest: o, raw: i, reason: u, at: Date.now(), revision: c }].slice(-3);
}
function Ul(r, ...i) {
  let o = r ?? [];
  for (const u of i)
    u && !o.some((c) => c.digest === u.digest) && (o = [...o, u]);
  return o.slice(-16);
}
function hr(r, i, o, u) {
  const c = {
    raw: o,
    mirrored: i === "ajantasainen",
    mirror: i,
    kept: (r.kept ?? []).map(({ digest: d, reason: f, at: m, raw: k }) => ({ digest: d, reason: f, at: m, bytes: k.length }))
  };
  return r.ambiguous && (c.ambiguous = r.ambiguous), u && (c.unknown = u), c;
}
function Ri(r) {
  const i = {};
  for (const [o, u] of Object.entries(r))
    u !== void 0 && !(Array.isArray(u) && !u.length) && (i[o] = u);
  return i;
}
function yf(r, i, o) {
  const u = pr(i), c = r.intent;
  let d = r.ambiguous;
  const f = Math.max(r.last?.revision ?? 0, c?.revision ?? 0, u.revision ?? 0), m = Date.now() - o >= kf;
  if (c && Fa(c, u)) return { raw: i, floor: f, ambiguous: d };
  if (c) {
    if (!m) return { raw: i, floor: f, ambiguous: d, wait: !0 };
    d = { kind: "aie", revision: c.revision, id: c.id, mirror: i === null ? null : fi(i), at: Date.now() };
  }
  const k = r.last;
  return !k || Fa(k, u) ? { raw: i, floor: f, ambiguous: d } : k.raw !== void 0 && Fa(k, pr(k.raw)) ? { raw: k.raw, floor: f, ambiguous: d, predecessor: k.predecessor, authoritative: !0 } : m ? (d ??= { kind: "kuittaus", revision: k.revision, id: k.id, mirror: i === null ? null : fi(i), at: Date.now() }, { raw: i, floor: f, ambiguous: d }) : { raw: i, floor: f, ambiguous: d, wait: !0 };
}
const gf = /* @__PURE__ */ Symbol("näkyvyysraja");
function jf(r, i) {
  try {
    return r.getItem(i);
  } catch {
    return;
  }
}
function kv(r, i, o, u, c, d, f, m) {
  const k = jf(u, o);
  if (m.forget && k === void 0) throw Cn();
  const y = r.confirmed;
  let { kept: v, known: g, ambiguous: j } = r, S, b;
  if (y) {
    if (S = y.raw, b = y.revision, k !== void 0) {
      const P = lu(r, y.raw, k, m.versions);
      uu(P.kind) && (v = Da(v, k, P.digest, P.kind, y.revision));
    }
    g = Ul(
      g,
      { revision: y.revision, digest: y.digest ?? fi(y.raw) },
      y.predecessor ? { revision: 0, digest: y.predecessor } : void 0
    );
  } else {
    if (k === void 0) throw Cn();
    const P = yf(r, k, f);
    if (P.wait) return gf;
    if ({ raw: S, floor: b, ambiguous: j } = P, P.authoritative) {
      const z = lu(r, S, k, m.versions, P.predecessor);
      uu(z.kind) && (v = Da(v, k, z.digest, z.kind, b));
    }
  }
  const N = S === null ? null : y?.digest ?? fi(S);
  !y && N && (g = Ul(g, { revision: pr(S).revision ?? 0, digest: N }));
  const w = _u(S, m.versions);
  if (m.replace !== void 0 ? m.replace !== N : w === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const I = Math.max(b, pr(S).revision ?? 0, j?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(I)) throw Cn();
  const B = c(S, I, d);
  if (B === void 0) {
    const P = Ri(y ? { ...r, kept: v, known: r.known } : { ...r, intent: j && r.intent ? void 0 : r.intent, ambiguous: j, kept: v });
    return JSON.stringify(P) !== JSON.stringify(Ri(r)) && i.put(P, o), { raw: S };
  }
  if (!Fa({ revision: I, id: d }, pr(B))) throw Cn();
  if (S !== null && (w === "tuntematon" || w === "rikkinainen") && (v = Da(v, S, N, w, b)), m.forget) {
    const P = [...r.kept ?? [], ...v ?? []].filter((z) => z.reason !== "tuntematon");
    g = Ul(g, ...P.map((z) => ({ revision: 0, digest: z.digest }))), v = void 0, j = void 0;
  }
  return i.put(Ri({
    confirmed: { revision: I, id: d, raw: B, predecessor: N, mirrored: !1, digest: fi(B) },
    known: g,
    kept: v,
    ambiguous: j
  }), o), { raw: B };
}
const xf = /* @__PURE__ */ Symbol("julkaise uudelleen");
function yv(r, i, o, u, c, d) {
  const f = r.confirmed, m = jf(u, o);
  if (!f) {
    if (m === void 0) throw Cn();
    const g = yf(r, m, d), S = _u(g.raw, c.versions) === "tuntematon" && g.raw !== null ? { digest: fi(g.raw), where: "tallenne" } : void 0;
    return hr(
      { ...r, ambiguous: g.wait ? r.ambiguous : g.ambiguous },
      g.raw === m ? "ajantasainen" : "odottaa",
      g.raw,
      S
    );
  }
  if (m === void 0) return hr(r, "lukuvirhe", f.raw);
  const k = lu(r, f.raw, m, c.versions), y = c.forget && (k.kind === "eriava" || k.kind === "rikkinainen");
  if (uu(k.kind) && !y && !r.kept?.some((g) => g.digest === k.digest))
    return i.put(Ri({ ...r, kept: Da(r.kept, m, k.digest, k.kind, f.revision) }), o), xf;
  if (k.kind === "tuntematon" && c.replace !== k.digest)
    return hr(r, "tuntematon", f.raw, { digest: k.digest, where: "peili" });
  if (k.kind !== "ajantasainen")
    try {
      u.setItem(o, f.raw);
    } catch {
      return hr(r, "odottaa", f.raw);
    }
  const v = f.mirrored ? r : { ...r, confirmed: { ...f, mirrored: !0 } };
  return v !== r && i.put(Ri(v), o), hr(v, "ajantasainen", f.raw);
}
async function Za(r, i, o, u, c = {}) {
  const d = Date.now();
  for (let f = 0; f < 3; f++) {
    const m = await qa(r, i, u, (k, y) => yv(k, y, i, o, c, d));
    if (m !== xf) return m;
  }
  throw Cn();
}
const gv = (r) => new Promise((i) => setTimeout(i, r));
function jv(r, i, o, u = {}) {
  return xs(r, async () => {
    const c = await js();
    return Za(c, r, i, Date.now() + Ii, { versions: u.versions });
  }, o);
}
function xv(r, i, o, u, c = {}) {
  return xs(r, async () => {
    const d = await js(), f = Date.now();
    let m = f + Ii;
    const k = crypto.randomUUID();
    let y;
    for (; !y; ) {
      const v = await qa(
        d,
        r,
        m,
        (g, j) => kv(g, j, r, i, o, k, f, c)
      );
      v !== gf ? y = v : (m = Math.max(m, f + kf + Ii), await gv(25));
    }
    try {
      return await Za(d, r, i, Math.max(m, Date.now() + 500), c);
    } catch {
      return { ...hr({}, "odottaa", y.raw), unread: !0 };
    }
  }, u);
}
function wv(r, i) {
  return xs(r, async () => {
    const o = await js();
    return qa(o, r, Date.now() + Ii, (u) => ({ copies: u.kept ?? [], ambiguous: u.ambiguous }));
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
  return xs(r, async () => {
    const d = await js(), f = Date.now() + Ii, m = new Set(o.digests);
    return await qa(d, r, f, (k, y) => {
      const v = k.kept?.filter((j) => !m.has(j.digest)), g = k.ambiguous && o.ambiguous && Ev(k.ambiguous, o.ambiguous) ? void 0 : k.ambiguous;
      (v?.length !== k.kept?.length || g !== k.ambiguous) && y.put(Ri({ ...k, kept: v, ambiguous: g }), r);
    }), Za(d, r, i, f, { versions: c.versions });
  }, u);
}
function Cv(r, i, o, u, c = {}) {
  return xs(r, async () => {
    const d = await js();
    return Za(d, r, i, Date.now() + Ii, { versions: c.versions, replace: o });
  }, u);
}
async function xs(r, i, o) {
  if (!o) return i();
  const u = new AbortController();
  let c = !1, d;
  try {
    return await new Promise((f, m) => {
      d = setTimeout(() => {
        m(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, hv), o.request(r, { signal: u.signal }, () => {
        if (!u.signal.aborted)
          return c = !0, clearTimeout(d), i().then(f, m);
      }).catch(m);
    });
  } catch (f) {
    if (clearTimeout(d), c || u.signal.aborted) throw f;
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
function yh(r, i) {
  const o = new URLSearchParams(r), u = { ...i };
  for (const [c, d] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(c) && Object.assign(u, { [d]: o.get(c) });
  for (const [c, d] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(c) && (u[d] = Number(o.get(c)));
  o.has("kielet") && (u.strings = o.get("kielet").split(",").map((c) => Number(c) - 1)), o.has("intervallit") && (u.intervals = o.get("intervallit").split(",").map(Number));
  for (const [c, d] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(c) && (u[d] = o.get(c) === "1");
  if (o.has("toonikka")) {
    const c = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), d = c.charAt(0).toUpperCase() + c.slice(1), f = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(Ke.CHROM.indexOf(d), f.indexOf(d), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(d));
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
const Fi = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Bn = (r) => r.mode === "scale" && r.order !== "random", wf = (r) => ["note", "degree"].includes(Fi(r)) ? "class" : Bn(r) ? "pitch" : r.check, Oa = (r) => Fi(r) === "mic", Fn = "musiikin-kartta:harjoittelu", Au = 3, ls = [1, 2, Au], za = () => ({ version: Au, settings: { ...Ba }, stats: {}, recent: [], sessions: [] }), Sf = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, dn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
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
  if (Object.values(i.stats).some((f) => !bv(f))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((f) => !f || typeof f.id != "string" || !dn(f.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((f) => !Mv(f)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = vs(i.settings ?? {}), c = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (u.hints = "off");
  const d = {
    version: Au,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([f, m]) => [f, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (d.notice = "hints-default"), dn(i.replacedAt) && (d.replacedAt = i.replacedAt), d;
}
const gh = 2500, _v = 8e3, jh = 0.3, ks = (r) => r.ema ?? r.correct / r.attempts, ys = (r) => r.emaMs ?? r.totalMs / r.attempts;
function Pu(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (ys(r) - gh) / (_v - gh)));
  return ks(r) * 0.65 + i * 0.35;
}
function Av(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - Pu(r)) * 3;
}
class xh {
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
    for (const [f, m] of this.pending)
      (m.result.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((k) => k.id === f)) && this.pending.delete(f);
    this.warning = o === "ajantasainen" || o === "tuntematon" ? "" : "Tiedot ovat selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
  }
  /** Lukee vahvistetun sisällön. false = lukua ei saatu vahvistettua. */
  async recovered() {
    if (!this.storage) return !1;
    try {
      return this.applyResult(await jv(Fn, this.storage, this.locks, { versions: ls })), !0;
    } catch {
      return this.warn(), !1;
    }
  }
  async recover() {
    await this.recovered();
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
      copies: i.map(({ reason: u, at: c, revision: d, digest: f, raw: m }) => ({ reason: u, at: c, revision: d, digest: f, raw: m })),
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
  edit(i, o, u = !1, c = {}, d) {
    const f = () => {
      const y = o && this.pending.get(o);
      y && (y.failed = !0), this.warn(), d?.();
    }, m = (y, v, g) => {
      let j;
      try {
        j = Hl(y);
      } catch (b) {
        if (!u) throw b;
        let N;
        try {
          N = JSON.parse(y ?? "null")?.version;
        } catch {
        }
        if (N !== void 0 && !ls.includes(N) && c.replace === void 0) throw b;
        j = this.data;
      }
      const S = i(j);
      return S && JSON.stringify(mv(S, v, g));
    };
    if (!this.ordered || !this.storage) {
      try {
        const y = m(this.storage?.getItem(Fn) ?? this.cached);
        y !== void 0 && this.storage ? (this.storage.setItem(Fn, y), this.show(y)) : y !== void 0 && typeof window > "u" ? this.show(y) : !this.storage && typeof window < "u" && f(), o && (this.storage || typeof window > "u") && this.pending.delete(o);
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
        this.applyResult(await xv(Fn, k, m, this.locks, { ...c, versions: ls })), o && this.pending.delete(o);
      } catch {
        f();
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
      const c = Sf(i), d = u.stats[c] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, f = Number(i.first), m = {
        attempts: d.attempts + 1,
        correct: d.correct + f,
        errors: d.errors + i.errors,
        totalMs: d.totalMs + i.ms,
        lastSeen: i.at,
        ema: d.attempts ? ks(d) + jh * (f - ks(d)) : f,
        emaMs: d.attempts ? ys(d) + jh * (i.ms - ys(d)) : i.ms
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
  /**
   * Poistaa tulokset ja tilastot. Asetukset säilyvät. Epäonnistumisen jälkeen vahvistettu sisältö luetaan uudelleen,
   * jotta käyttäjälle ei kerrota tietojen säilyneen, jos nollaus ehti vahvistua (UUSI-01.6, Y1).
   */
  async clearProgress() {
    const i = Date.now();
    let o = !1;
    await this.edit(
      (d) => ({ ...za(), settings: d.settings, replacedAt: i }),
      void 0,
      !0,
      { forget: !0 },
      () => {
        o = !0;
      }
    );
    const u = () => this.evidence.mirror === "odottaa" || this.evidence.mirror === "lukuvirhe";
    if (!o) return this.ordered && u() ? "peili-odottaa" : "poistettu";
    if (!this.ordered || !this.storage) return "ei-poistettu";
    let c = !1;
    return this.queue = this.queue.then(async () => {
      c = await this.recovered(), this.notify();
    }), await this.queue, c ? this.data.replacedAt !== i ? "ei-poistettu" : u() ? "peili-odottaa" : "poistettu" : "epavarma";
  }
}
const Pv = 4e3, wh = 12, Lv = 1500;
function Rv(r, i) {
  const o = r.left + r.stickyLeft, u = r.right;
  let c = 0;
  if (i.left < o ? c = i.left - o - wh : i.right > u && (c = i.right - u + wh), c === 0) return null;
  const d = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + c));
  return Math.abs(d - r.scrollLeft) < 1 ? null : d;
}
function Ov(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function Ef(r, i, o, { stickySelector: u, enabled: c = !0, playback: d } = {}) {
  const f = _.useRef(0), m = _.useRef(!1), k = _.useRef(""), y = _.useRef(0), v = _.useRef(d);
  _.useEffect(() => {
    const g = r.current;
    if (!g || !c) return;
    const j = () => {
      f.current = Date.now() + Pv;
    }, S = () => {
      m.current = !0, j();
    }, b = () => {
      m.current && (m.current = !1, j());
    }, N = (w) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(w.key) && j();
    };
    return g.addEventListener("pointerdown", S, { passive: !0 }), g.addEventListener("touchstart", S, { passive: !0 }), g.addEventListener("wheel", j, { passive: !0 }), g.addEventListener("keydown", N), window.addEventListener("pointerup", b, { passive: !0 }), window.addEventListener("pointercancel", b, { passive: !0 }), window.addEventListener("touchend", b, { passive: !0 }), window.addEventListener("touchcancel", b, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", S), g.removeEventListener("touchstart", S), g.removeEventListener("wheel", j), g.removeEventListener("keydown", N), window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), window.removeEventListener("touchend", b), window.removeEventListener("touchcancel", b);
    };
  }, [r, c]), _.useLayoutEffect(() => {
    const g = d !== void 0 && !!d && d !== v.current;
    v.current = d, g && !m.current && (f.current = 0);
  }, [d]), _.useLayoutEffect(() => {
    d === void 0 && k.current === "" && o !== "" && Date.now() - y.current > Lv && !m.current && (f.current = 0), k.current !== "" && o === "" && (y.current = Date.now()), k.current = o;
    const g = r.current;
    if (!g || !c || !o || m.current || Date.now() < f.current) return;
    const j = g.querySelector(i);
    if (!j || u && j.closest(u)) return;
    const S = g.getBoundingClientRect(), b = j.getBoundingClientRect(), N = u ? g.querySelector(u) : null, w = N && getComputedStyle(N).position === "sticky" ? N.getBoundingClientRect().width : 0, I = {
      left: S.left,
      right: S.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: w
    }, B = Rv(I, b);
    if (B === null) return;
    const z = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Ov(I, b);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: B, behavior: z ? "auto" : "smooth" }) : g.scrollLeft = B;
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
const Nf = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Fv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Cf({ min: r, max: i }) {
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
function mi({ area: r, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: c, caption: d = "Otelauta", follow: f = "hints", playback: m }) {
  const { strings: k, min: y, max: v } = r, g = Math.max(1, y), j = Math.max(0, v - g + 1), S = _.useMemo(() => {
    if (!j) return "";
    const A = 46, K = Ke.neckStyle.rail + (g - 1) * A, W = Ke.neckSurface({ count: v, cell: A, row: A, firstY: A / 2 }), me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${K} 0 ${j * A} ${6 * A}" preserveAspectRatio="none">${W}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(me)}")`;
  }, [g, j, v]), b = { "--cols": j, "--neck-surface": S }, [N, w] = _.useState({ string: Math.min(...k), fret: y }), I = _.useRef(null), B = new Map(i.map((A) => [Ze(A), A])), P = i.map((A) => `${Ze(A)}${A.kind}`).join(",");
  _.useEffect(() => {
    if (f !== "hints") return;
    const A = I.current, K = A?.querySelector(".target, .anchor");
    A && K && !K.matches("th.open-fret") && (A.scrollLeft += K.getBoundingClientRect().left - A.getBoundingClientRect().left - A.clientWidth / 2 + K.clientWidth / 2);
  }, [P, f]), _.useEffect(() => {
    f === "playing" && I.current && (I.current.scrollLeft = 0);
  }, [f, y, v]);
  const z = i.find((A) => A.kind === "playing");
  Ef(I, ".playing", z ? Ze(z) : "", { stickySelector: "tbody th", enabled: f === "playing", playback: m });
  const [V, X] = _.useState({ left: !1, right: !1 });
  _.useEffect(() => {
    const A = I.current;
    if (!A) return;
    const K = () => {
      const me = A.scrollLeft > 2, Te = A.scrollLeft + A.clientWidth < A.scrollWidth - 2;
      X((q) => q.left === me && q.right === Te ? q : { left: me, right: Te });
    };
    K(), A.addEventListener("scroll", K, { passive: !0 });
    const W = typeof ResizeObserver > "u" ? null : new ResizeObserver(K);
    return W?.observe(A), () => {
      A.removeEventListener("scroll", K), W?.disconnect();
    };
  }, [P, y, v]);
  const O = k.includes(N.string) && N.fret >= y && N.fret <= v ? N : { string: Math.min(...k), fret: y };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (V.left ? " more-left" : "") + (V.right ? " more-right" : ""), children: [
    (V.left || V.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      V.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      V.left && V.right ? "molemmilla puolilla" : V.right ? "oikealla" : "vasemmalla",
      V.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: I, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: b, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(Cf, { min: g, max: v }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((A, K) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(K) ? "" : "unused", style: Nf(K), children: [
        y > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${tn[K]}${o.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(cu, { string: K }),
          o.includes(K) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        wr([K], y, v).map((W) => {
          const me = B.get(Ze(W)), Te = `${tn[K]}-kieli, ${$i(W.fret)}`, q = W.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(q, { scope: W.fret === 0 ? "row" : void 0, className: `${W.fret === 0 ? "open-fret " : ""}${me ? me.kind === "answer" ? "target" : me.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": K,
              "data-fret": W.fret,
              tabIndex: O.string === K && O.fret === W.fret ? 0 : -1,
              onFocus: () => w(W),
              onKeyDown: (re) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(re.key)) return;
                re.preventDefault();
                const U = [...k].sort((le, J) => le - J), de = U.indexOf(K), ce = re.key === "ArrowUp" ? U[Math.max(0, de - 1)] : re.key === "ArrowDown" ? U[Math.min(U.length - 1, de + 1)] : K, Q = re.key === "Home" ? y : re.key === "End" ? v : Math.max(y, Math.min(v, W.fret + (re.key === "ArrowRight" ? 1 : re.key === "ArrowLeft" ? -1 : 0)));
                re.currentTarget.closest("table")?.querySelector(`button[data-string="${ce}"][data-fret="${Q}"]`)?.focus();
              },
              disabled: u || !k.includes(K),
              "aria-label": Te + (me ? `, ${Fv[me.kind]}${me.label ? " " + me.label : ""}` : ""),
              onClick: () => c?.(W),
              children: [
                W.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(cu, { string: K }),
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
function Dv({ area: r, stats: i, input: o, check: u, flats: c }) {
  const { strings: d, min: f, max: m } = r, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - f + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(Cf, { min: f, max: m }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((y, v) => /* @__PURE__ */ a.jsxs("tr", { className: d.includes(v) ? "" : "unused", style: Nf(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${tn[v]}`, children: /* @__PURE__ */ a.jsx(cu, { string: v }) }),
      wr([v], f, m).map((g) => {
        const j = Object.hasOwn(i, k + Ze(g)) ? i[k + Ze(g)] : void 0, S = Pu(j), b = S === null ? "unseen" : j.attempts < 3 ? "few" : S >= 0.8 ? "strong" : S >= 0.5 ? "growing" : "weak", N = `${tn[v]}-kieli, ${$i(g.fret)}, ${ze(g.midi, c)}`, w = j ? `${Math.round(S * 100)} %, ${j.correct}/${j.attempts} heti oikein, viime aikoina ${Math.round(ks(j) * 100)} % ja ${(ys(j) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${b}`, title: `${N}: ${w}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: S === null ? "·" : j.attempts < 3 ? "?" : Math.round(S * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            N,
            ": ",
            w
          ] })
        ] }, g.fret);
      })
    ] }, v)) })
  ] }) });
}
const Bv = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", to = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Oi[r.mode === "caged" ? "maj" : r.chord].tones, Tf = (r) => Ke.fingeringBoxes(r.root, Ke.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Di(r) {
  if (r.mode === "caged") {
    const i = mf(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = Tf(r);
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
    const d = new Set(mf(r.root, r.shape).map(Ze));
    return o.filter((f) => d.has(Ze(f)));
  }
  if (r.mode === "interval") return o;
  const u = o.filter((d) => to(r).some(([f]) => Ye(d.midi - r.root) === f));
  if (r.mode !== "scale" || !r.box) return u;
  const c = Tf(r);
  return u.filter((d) => {
    const f = c.strings[d.string];
    return f.length > 0 && d.fret >= f[0] && d.fret <= f.at(-1);
  });
}
function bf(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((u) => r.intervals.map((c) => ({
    iv: c,
    direction: u,
    pairs: i.flatMap((d) => i.filter((f) => f.midi === d.midi + (u === "down" ? -c : c)).map((f) => ({ reference: d, target: f })))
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
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, c]) => c + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !bf(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Bn(r) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function Kv(r, i) {
  const o = [...new Map([...i].sort((u, c) => u.midi - c.midi || u.string - c.string).map((u) => [u.midi, u])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function Mf(r) {
  return Bn(r) ? new Set(ws(r).map((i) => i.midi)).size : r.rounds;
}
function Uv(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function dr(r, i, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((f, m) => f + m, 0), c = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return r[Math.floor(c * r.length)];
  let d = c * u;
  for (let f = 0; f < r.length; f++)
    if (d -= i[f], d < 0) return r[f];
  return r.at(-1);
}
const Sh = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function Li(r, i) {
  const o = r.filter((u) => !i(u));
  return o.length ? o : r;
}
function Hv(r, i, o = {}, u, c = Math.random) {
  const d = du(r);
  if (d) throw new Error(d);
  const f = wf(r), m = Fi(r), k = f === "pitch", y = (O) => r.weak ? Av(o[Sf({ input: m, check: f, hint: !1, item: O })]) : 1, v = (O) => dr(O, O.map(() => 1), c), g = ws(r), j = { check: f, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const O = Li(g, (W) => !!u && Ze(W) === Ze(u.position)), A = dr(O, O.map((W) => y(`notes:${Ze(W)}`)), c), K = ze(A.midi, r.flats, k);
    return {
      ...j,
      position: A,
      midi: A.midi,
      name: K,
      item: `notes:${Ze(A)}`,
      prompt: `Etsi ${K} ${Mu[A.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const O = (me) => `ear-note:${Ye(me.midi)}${r.reference ? ":ref" : ""}`, A = Li(g, (me) => !!u && Ye(me.midi) === Ye(u.midi)), K = dr(A, A.map((me) => y(O(me))), c), W = r.reference ? 57 + 12 * Math.round((K.midi - 57) / 12) : void 0;
    return {
      ...j,
      position: K,
      midi: K.midi,
      name: ze(K.midi, r.flats),
      item: O(K),
      choices: "note",
      reference: W,
      sound: W === void 0 ? [K.midi] : [W, K.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const O = Li(g, (K) => !!u && K.midi === u.midi), A = dr(O, O.map((K) => y(`repeat:${K.midi}`)), c);
    return {
      ...j,
      position: A,
      midi: A.midi,
      name: ze(A.midi, r.flats, !0),
      item: `repeat:${A.midi}`,
      sound: [A.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (r.mode === "interval") {
    const O = Li(bf(r, g), (W) => u?.interval === W.iv && u?.direction === W.direction), A = dr(O, O.map((W) => y(`interval:${W.iv}:${W.direction}`)), c), K = v(Li(A.pairs, (W) => u?.reference === W.reference.midi));
    return {
      ...j,
      position: K.target,
      midi: K.target.midi,
      name: ze(K.target.midi, r.flats, !0),
      item: `interval:${A.iv}:${A.direction}`,
      interval: A.iv,
      direction: A.direction,
      reference: K.reference.midi,
      sound: [K.reference.midi, K.target.midi],
      prompt: `Kuulet ${A.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${ze(K.reference.midi, r.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const S = to(r);
  let b, N = 0;
  if (Bn(r)) {
    const O = Kv(r, g);
    N = O.length, b = O[i % O.length];
  } else {
    const O = S.filter(([W]) => g.some((me) => Ye(me.midi - r.root) === W)), A = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [S[i % S.length]] : S.filter(([, W]) => W.endsWith(r.chordTone)) : Li(O, ([W]) => u?.interval === W), [K] = dr(A, A.map(([W]) => y(Sh(r, W))), c);
    b = v(Li(g.filter((W) => Ye(W.midi - r.root) === K), (W) => !!u && Ze(W) === Ze(u.position)));
  }
  const w = Ye(b.midi - r.root), I = S.find(([O]) => O === w)[1], B = ms(r.root, w, I), P = k ? B + cv(b.midi, B) : B, z = r.mode === "scale" ? `${hi(r.root)}-${Ke.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${hi(r.root)}-duurisointu, ${r.shape}-muoto` : ff(r.root, r.chord), V = r.mode !== "caged" && r.activity === "degree", X = V ? `${z}: mikä aste on ${B}?` : N ? `${z} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % N + 1}/${N}: ${I}. aste (${P}).` : `${z}: etsi ${I}. aste${k ? ` (${P})` : ""}.`;
  return {
    ...j,
    position: b,
    midi: b.midi,
    name: P,
    item: Sh(r, w),
    prompt: X,
    degree: I,
    interval: w,
    choices: V ? "degree" : "position"
  };
}
function hu(r, i, o) {
  return Number.isInteger(i) && (o === "class" ? Ye(r) === Ye(i) : r === i);
}
function _f(r, i, o) {
  return hu(i.midi, o.midi, i.check) ? r.mode === "notes" ? o.string === i.position.string : Bv(r) ? ws(r).some((u) => Ze(u) === Ze(o)) : !0 : !1;
}
function Wv(r, i) {
  const o = Di(r);
  return wr(o.strings, o.min, o.max).filter((u) => _f(r, i, u));
}
const Rt = (r, i, o) => ({ ...r, label: i, kind: o }), Gv = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function Qv(r, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, c = Di(r), d = wr(c.strings, c.min, c.max), f = Wv(r, i);
  if (r.mode === "notes") {
    if (u) return { marks: f.map((I) => Rt(I, i.name, "answer")), text: `${i.name} on ${hf[i.position.string]}: ${$i(i.position.fret)}.` };
    const N = d.find((I) => I.string === i.position.string), w = ze(N.midi, r.flats);
    return {
      marks: [Rt(N, w, "anchor")],
      text: `Apupiste: ${dv[N.string]} ${N.fret === 0 ? "vapaa sävel" : N.fret + ". nauhan sävel"} on ${w}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return u ? { marks: [Rt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Rt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${$i(i.position.fret)}.` };
  if (r.mode === "repeat")
    return u ? { marks: f.map((N) => Rt(N, ze(N.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${Mu[i.position.string]}.` };
  if (r.mode === "interval") {
    const N = ze(i.reference, r.flats, !0), w = d.filter((I) => I.midi === i.reference).map((I) => Rt(I, N, "anchor"));
    return u ? {
      marks: [...w, ...f.map((I) => Rt(I, ze(I.midi, r.flats, !0), "answer"))],
      text: `${Gv(ps[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${N} → ${i.name}.`
    } : { marks: w, text: `Alkusävel ${N} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = ws(r), k = to(r), y = (N) => k.find(([w]) => w === Ye(N.midi - r.root))?.[1] ?? "", v = ms(r.root, i.interval, i.degree), g = m.filter((N) => Ye(N.midi - r.root) === 0), j = (N) => f.some((w) => Ze(w) === Ze(N)), S = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return u ? { marks: m.map((N) => Rt(N, y(N), j(N) ? "answer" : "shape")), text: S } : { marks: m.map((N) => Rt(N, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const b = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const N = m.filter((w) => Ye(w.midi) === Ye(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : g).map((w) => Rt(w, "1", "anchor")), ...N.map((w) => Rt(w, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: N.map((w) => Rt(w, v, "shape")), text: `Katso ${b} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((w) => Rt(w, "1", "anchor")), ...N.map((w) => Rt(w, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...g.filter((N) => !j(N)).map((N) => Rt(N, "1", "anchor")), ...f.map((N) => Rt(N, i.degree, "answer"))], text: S } : i.interval === 0 ? { marks: [], text: `1. aste on ${b} perussävel ${hi(r.root)}.` } : { marks: g.map((N) => Rt(N, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class Yv {
  constructor(i, o, u, c = () => performance.now(), d = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = c, this.random = d, this.total = Mf(i);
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
    if (!(o === "degree" ? i === d.interval : o === "note" ? hu(d.midi, i, "class") : o === "board" ? !!u && _f(this.settings, d, u) : hu(d.midi, i, d.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = o === "board" ? u : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${Ze(m)}` : d.item,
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
    return m ? k.position = Ze(m) : this.settings.mode === "notes" && (k.position = Ze(d.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function fu(r) {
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
  const o = _.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: r }),
    _.cloneElement(i, { id: o })
  ] });
}
function Eh({ legend: r, name: i, value: o, options: u, onChange: c, disabled: d }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: d, children: [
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
function Nh(r) {
  const i = Di(r), o = Mf(r), u = Fi(r), c = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", d = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, f = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${eo[r.hints].title} · ${c} · ${Bn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${d}${f}`;
}
function Ch({ s: r, change: i, locked: o, problem: u }) {
  const c = _.useId(), d = (v, g) => i({ ...r, [v]: g }), f = Di(r), m = Fi(r) === "note" || Fi(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), y = ["notes", "ear-note", "repeat"].includes(r.mode);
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
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (g) => d("intervals", g.target.checked ? [...r.intervals, v] : r.intervals.filter((j) => j !== v)) }),
        ps[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Kt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: r.direction, onChange: (v) => d("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      Eh,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: r.hints,
        onChange: (v) => d("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...eo[v] }))
      }
    ),
    m ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(Eh, { legend: "Vastaustapa", name: `${c}-input`, value: r.input, onChange: (v) => d("input", v), options: [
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
          /* @__PURE__ */ a.jsx(Kt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => d("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Kt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => d("max", Number(v.target.value)) }) })
        ] })
      ] }),
      f.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: tn.map((v, g) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.strings.includes(g), onChange: (j) => d("strings", j.target.checked ? [...r.strings, g] : r.strings.filter((S) => S !== g)) }),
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
const Th = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function Jv(r) {
  return r && Object.hasOwn(Th, r) ? Th[r] : null;
}
const Xv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function qv({ onSelect: r }) {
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
function Zv({ onBack: r, onNotes: i }) {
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
const ek = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, pu = 100, Af = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function Lu(r) {
  if (r === null || r.trim() === "") return pu;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : pu;
}
function tk() {
  try {
    return Lu(localStorage.getItem(Af));
  } catch {
    return pu;
  }
}
function nk(r) {
  try {
    localStorage.setItem(Af, String(Lu(String(r))));
  } catch {
  }
}
function Wl(r, i, o = !0) {
  return o ? ek[r] * Lu(String(i)) / 100 : 0;
}
function Pf(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Lf = 0.12, ik = 2e3, Rf = 3, bh = 1e-3, rk = Lf, Mh = 1500, sk = 4e3;
function Of(r) {
  return r.readyState >= Rf && !r.seeking;
}
function $f(r) {
  return r.every(Of);
}
function ak(r) {
  let i = 0;
  for (const o of r)
    if (!Of(o))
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
    let f = !1, m = null;
    const k = u.set(() => y("aikakatkaisu"), i);
    function y(j) {
      if (!f) {
        f = !0, u.clear(k), m !== null && u.clear(m);
        for (const S of r) for (const b of d) S.removeEventListener(b, v);
        c(j);
      }
    }
    function v() {
      o() ? y("ohitettu") : r.some((j) => j.error) ? y("virhe") : $f(r) && y("valmis");
    }
    const g = () => {
      v(), f || (m = u.set(g, 50));
    };
    for (const j of r) for (const S of d) j.addEventListener(S, v);
    v(), f || (m = u.set(g, 50));
  });
}
function lk(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= Lf || r.seeking || r.readyState < Rf ? !1 : r.msSinceLastFix >= ik;
}
const uk = 1.5, ck = 0.4, dk = 0.5;
let vu = null, hk = null;
function fk(r) {
  return vu !== null ? vu : (hk ??= Pf()) ? 0 : ck;
}
class If {
  constructor(i = fk()) {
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
  align(i, o, u = !1, c = performance.now(), d = bh) {
    if (o.readyState < 1 || i.readyState < 1 || !u && (o.paused || i.paused) || !u && c < this.holdUntil) return !1;
    const f = o.currentTime - i.currentTime, m = Math.abs(f), k = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, y = this.lastFix.get(o);
    if (!lk({
      drift: m,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: y === void 0 ? 1 / 0 : c - y
    }, u)) return !1;
    const v = !i.paused;
    !u && v && y !== void 0 && (this.latency = Math.min(uk, Math.max(0, this.latency - dk * f)), vu = this.latency);
    let g = i.currentTime + (v ? this.latency : 0);
    if (Number.isFinite(o.duration) && (g = Math.min(g, Math.max(0, o.duration - 0.05))), Math.abs(o.currentTime - g) < Math.max(d, bh)) return !1;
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
function pk(r = mk(), i = () => Pf()) {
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
const gk = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", jk = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function _h(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Ff() {
  const r = _.useRef(null), i = _.useRef(null), [o, u] = _.useState(!1), [c, d] = _.useState(!1), [f, m] = _.useState(!1), [k, y] = _.useState(0), [v, g] = _.useState(0), [j, S] = _.useState(""), b = _.useRef(new If());
  function N(z = !1) {
    const V = r.current, X = i.current;
    !V || !X || !Number.isFinite(V.currentTime) || b.current.align(V, X, z);
  }
  function w() {
    r.current?.pause(), i.current?.pause(), u(!1);
  }
  async function I() {
    const z = r.current, V = i.current;
    if (!(!z || !V)) {
      if (o) {
        w();
        return;
      }
      S(""), V.muted = !c, V.volume = 0.55, z.volume = 0.75, N(!0);
      try {
        await Promise.all(c ? [z.play(), V.play()] : [z.play()]), N(), u(!0);
      } catch {
        w(), S("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function B(z) {
    const V = r.current, X = i.current;
    if (!(!V || !X || !Number.isFinite(z))) {
      V.currentTime = z;
      try {
        X.currentTime = z;
      } catch {
      }
      y(z);
    }
  }
  function P(z) {
    const V = r.current, X = i.current;
    if (d(z), !!X) {
      if (X.muted = !z, !z) {
        X.pause();
        return;
      }
      !V || !o || (N(!0), X.play().catch(() => S("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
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
              onChange: (z) => P(z.target.checked)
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
              onChange: (z) => m(z.target.checked)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ a.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        I();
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
          onChange: (z) => B(Number(z.target.value))
        }
      ),
      /* @__PURE__ */ a.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        _h(k),
        " / ",
        _h(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: gk,
        loop: f,
        onLoadedMetadata: (z) => g(z.currentTarget.duration),
        onTimeUpdate: (z) => {
          y(z.currentTarget.currentTime), z.currentTarget.paused || N();
        },
        onEnded: () => {
          r.current?.loop || (i.current?.pause(), u(!1), y(v));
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
        src: jk,
        muted: !0,
        loop: f,
        onLoadedMetadata: () => {
          const z = r.current, V = i.current;
          z?.duration && V?.duration && Math.abs(z.duration - V.duration) > 0.15 && S("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => S("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    j && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: j }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const xk = /audio\s*session|category/i, wk = /fully active|not active|inactive|focus|detached/i;
function Df(r, i = globalThis.navigator) {
  const o = r;
  if (o?.name !== "InvalidStateError" || !Bf(i)) return !1;
  const u = typeof o.message == "string" ? o.message : "";
  return xk.test(u) ? !0 : !wk.test(u);
}
function Bf(r) {
  return r?.audioSession;
}
function ku(r, i) {
  try {
    return r.type = i, !0;
  } catch {
    return !1;
  }
}
function zf(r) {
  try {
    return r.type;
  } catch {
    return "";
  }
}
let Qa = null;
function Ah(r) {
  r.ended || (r.ended = !0, Qa === r && (Qa = null), r.page?.removeEventListener?.("pagehide", r.leave), zf(r.session) === r.expected && ku(r.session, !r.previous || r.previous === "play-and-record" ? "auto" : r.previous));
}
function Sk(r = globalThis.navigator, i = globalThis) {
  const o = Bf(r);
  if (!o) {
    let f = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      f = !0;
    }, get released() {
      return f;
    } };
  }
  let u = Qa;
  if (!u || u.ended || u.session !== o) {
    const f = { session: o, page: i, previous: zf(o), expected: "", holders: 0, ended: !1, leave: () => Ah(f) };
    i?.addEventListener?.("pagehide", f.leave), u = Qa = f;
  }
  const c = u;
  c.holders++, ku(o, "auto") && (c.expected = "auto");
  let d = !1;
  return {
    retryWithPlayAndRecord: () => d || c.ended || !ku(o, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      d || (d = !0, !c.ended && --c.holders <= 0 && Ah(c));
    },
    get released() {
      return d || c.ended;
    }
  };
}
const Ek = 4e3;
class Gl extends Error {
  name = "MicSetupError";
}
async function Nk(r, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Gl("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  } catch (f) {
    throw u.release(), f;
  }
  if (u.released)
    throw c.getTracks().forEach((f) => f.stop()), new Gl("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let d;
  try {
    if (d = i ? i() : new AudioContext(), d.state !== "running") {
      let v;
      await Promise.race([
        d.resume(),
        new Promise((g, j) => {
          v = setTimeout(() => j(new Gl("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Ek);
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
        }), u.release();
      }
    };
  } catch (f) {
    throw c.getTracks().forEach((m) => m.stop()), i || await d?.close().catch(() => {
    }), u.release(), f;
  }
}
async function Ck(r, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(r);
  } catch (o) {
    if (!Df(o) || !i.retryWithPlayAndRecord()) throw o;
    return navigator.mediaDevices.getUserMedia(r);
  }
}
async function Tk() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Ql, Ph;
function bk() {
  if (Ph) return Ql;
  Ph = 1;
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
    for (var f = 0; f < this._bitrev.length; f++) {
      this._bitrev[f] = 0;
      for (var m = 0; m < this._width; m += 2) {
        var k = this._width - m - 2;
        this._bitrev[f] |= (f >>> m & 3) << k;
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
    var o = this._out, u = this._csize, c = this._width, d = 1 << c, f = u / d << 1, m, k, y = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < u; m += f, k++) {
        const w = y[k];
        this._singleTransform2(m, w, d);
      }
    else
      for (m = 0, k = 0; m < u; m += f, k++) {
        const w = y[k];
        this._singleTransform4(m, w, d);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      f = u / d << 1;
      var j = f >>> 2;
      for (m = 0; m < u; m += f)
        for (var S = m + j, b = m, N = 0; b < S; b += 2, N += d) {
          const w = b, I = w + j, B = I + j, P = B + j, z = o[w], V = o[w + 1], X = o[I], O = o[I + 1], A = o[B], K = o[B + 1], W = o[P], me = o[P + 1], Te = z, q = V, re = g[N], U = v * g[N + 1], de = X * re - O * U, ce = X * U + O * re, Q = g[2 * N], le = v * g[2 * N + 1], J = A * Q - K * le, T = A * le + K * Q, E = g[3 * N], ee = v * g[3 * N + 1], ke = W * E - me * ee, _e = W * ee + me * E, H = Te + J, ie = q + T, Me = Te - J, De = q - T, ne = de + ke, ae = ce + _e, oe = v * (de - ke), we = v * (ce - _e), Ae = H + ne, ye = ie + ae, ge = H - ne, Se = ie - ae, $e = Me + we, Pe = De - oe, Be = Me - we, Ge = De + oe;
          o[w] = Ae, o[w + 1] = ye, o[I] = $e, o[I + 1] = Pe, o[B] = ge, o[B + 1] = Se, o[P] = Be, o[P + 1] = Ge;
        }
    }
  }, r.prototype._singleTransform2 = function(o, u, c) {
    const d = this._out, f = this._data, m = f[u], k = f[u + 1], y = f[u + c], v = f[u + c + 1], g = m + y, j = k + v, S = m - y, b = k - v;
    d[o] = g, d[o + 1] = j, d[o + 2] = S, d[o + 3] = b;
  }, r.prototype._singleTransform4 = function(o, u, c) {
    const d = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, v = f[u], g = f[u + 1], j = f[u + c], S = f[u + c + 1], b = f[u + k], N = f[u + k + 1], w = f[u + y], I = f[u + y + 1], B = v + b, P = g + N, z = v - b, V = g - N, X = j + w, O = S + I, A = m * (j - w), K = m * (S - I), W = B + X, me = P + O, Te = z + K, q = V - A, re = B - X, U = P - O, de = z - K, ce = V + A;
    d[o] = W, d[o + 1] = me, d[o + 2] = Te, d[o + 3] = q, d[o + 4] = re, d[o + 5] = U, d[o + 6] = de, d[o + 7] = ce;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, c = this._width, d = 1 << c, f = u / d << 1, m, k, y = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < u; m += f, k++) {
        const je = y[k];
        this._singleRealTransform2(m, je >>> 1, d >>> 1);
      }
    else
      for (m = 0, k = 0; m < u; m += f, k++) {
        const je = y[k];
        this._singleRealTransform4(m, je >>> 1, d >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      f = u / d << 1;
      var j = f >>> 1, S = j >>> 1, b = S >>> 1;
      for (m = 0; m < u; m += f)
        for (var N = 0, w = 0; N <= b; N += 2, w += d) {
          var I = m + N, B = I + S, P = B + S, z = P + S, V = o[I], X = o[I + 1], O = o[B], A = o[B + 1], K = o[P], W = o[P + 1], me = o[z], Te = o[z + 1], q = V, re = X, U = g[w], de = v * g[w + 1], ce = O * U - A * de, Q = O * de + A * U, le = g[2 * w], J = v * g[2 * w + 1], T = K * le - W * J, E = K * J + W * le, ee = g[3 * w], ke = v * g[3 * w + 1], _e = me * ee - Te * ke, H = me * ke + Te * ee, ie = q + T, Me = re + E, De = q - T, ne = re - E, ae = ce + _e, oe = Q + H, we = v * (ce - _e), Ae = v * (Q - H), ye = ie + ae, ge = Me + oe, Se = De + Ae, $e = ne - we;
          if (o[I] = ye, o[I + 1] = ge, o[B] = Se, o[B + 1] = $e, N === 0) {
            var Pe = ie - ae, Be = Me - oe;
            o[P] = Pe, o[P + 1] = Be;
            continue;
          }
          if (N !== b) {
            var Ge = De, Fe = -ne, Je = ie, st = -Me, Ot = -v * Ae, at = -v * we, Ve = -v * oe, nt = -v * ae, _t = Ge + Ot, F = Fe + at, he = Je + nt, se = st - Ve, ue = m + S - N, fe = m + j - N;
            o[ue] = _t, o[ue + 1] = F, o[fe] = he, o[fe + 1] = se;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, u, c) {
    const d = this._out, f = this._data, m = f[u], k = f[u + c], y = m + k, v = m - k;
    d[o] = y, d[o + 1] = 0, d[o + 2] = v, d[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, u, c) {
    const d = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, v = f[u], g = f[u + c], j = f[u + k], S = f[u + y], b = v + j, N = v - j, w = g + S, I = m * (g - S), B = b + w, P = N, z = -I, V = b - w, X = N, O = I;
    d[o] = B, d[o + 1] = 0, d[o + 2] = P, d[o + 3] = z, d[o + 4] = V, d[o + 5] = 0, d[o + 6] = X, d[o + 7] = O;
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
  const [o, u, c] = [r - 1, r, r + 1], [d, f, m] = [i[o], i[u], i[c]], k = d / 2 - f + m / 2, y = -(d / 2) * (u + c) + f * (o + c) - m / 2 * (o + u), v = d * u * c / 2 - f * o * c + m * o * u / 2, g = -y / (2 * k), j = k * g * g + y * g + v;
  return [g, j];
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
    ), [f, m] = Pk(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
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
    for (let f = 0; f < (this.splitter ? d : 1); f++) {
      const m = u.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, f) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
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
      minFreq: f = 70,
      maxFreq: m = 1450,
      onFrame: k,
      onStableNote: y
    } = this.opts, v = this.analysers.map((O, A) => (O.getFloatTimeDomainData(this.buffers[A]), Lh(this.buffers[A], this.buffers[A].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * $k && (this.channel = g);
    const j = this.buffers[this.channel], S = v[this.channel], b = Bk(j, j.length - this.shortLength), N = { rms: S, peak: b, channel: this.channel, levels: v }, w = S < u, I = this.onset.feed(S, i, u);
    if (w && Lh(j, 0) < u) {
      this.gate.feed(null, i, c, !0, !1), k?.({ ...N, status: "silent" });
      return;
    }
    const [B, P] = this.detector.findPitch(j, this.mic.context.sampleRate);
    if (!isFinite(B) || P < o) {
      this.gate.feed(null, i, c, w, I), k?.({ ...N, status: w ? "silent" : "unclear", clarity: isFinite(P) ? P : 0 });
      return;
    }
    if (B < f || B > m) {
      this.gate.feed(null, i, c, w, I), k?.({ ...N, status: "out-of-range", frequency: B, clarity: P });
      return;
    }
    const { midi: z, cents: V } = ov(B);
    if (Math.abs(V) > d) {
      this.gate.feed(null, i, c, w, I), k?.({ ...N, status: "off-pitch", frequency: B, clarity: P, midi: z, cents: V });
      return;
    }
    k?.({ ...N, status: "pitch", frequency: B, clarity: P, midi: z, cents: V });
    const X = this.gate.feed(z, i, c, w, I);
    X !== null && y?.({ midi: z, frequency: B, cents: V, clarity: P, timestamp: i, heldMs: X.heldMs });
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
    const f = o - this.current.since;
    return f < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: f });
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
function Lh(r, i = 0) {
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
const xr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let fr;
function Vf() {
  return (!fr || fr.state === "closed") && (fr = new AudioContext()), fr;
}
function zk() {
  const r = fr;
  fr = void 0, r?.close().catch(() => {
  });
}
const Kf = (r) => r instanceof Error ? r.name : "";
function Vk(r) {
  const i = Kf(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : Df(r) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Kk {
  constructor(i = (o) => Nk(o, Vf)) {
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
    let d, f = !1;
    try {
      d = await this.opener(i || void 0);
    } catch (m) {
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Kf(m))) throw m;
      d = await this.opener(void 0), f = !0;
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
function Uf(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const Rh = (r) => Math.max(0, Math.min(1, (xr(r) + 60) / 60));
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
  constructor(i = Vf) {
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
    const f = Array.from({ length: 12 }, (y, v) => 1 / (v + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    return i.forEach((y, v) => {
      const g = c.createOscillator(), j = c.createGain(), S = c.currentTime + 0.05 + v * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Kl(y), j.gain.setValueAtTime(0, S), j.gain.linearRampToValueAtTime(0.22, S + 0.012), j.gain.exponentialRampToValueAtTime(1e-3, S + 0.7), g.connect(j), j.connect(d), g.start(S), g.stop(S + 0.72), o && this.noteTimers.push(setTimeout(() => {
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
    const d = this.token, f = this.provide();
    if (await Yl(f), d !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), k = f.createGain();
    k.connect(f.destination), this.master = k;
    const y = Array.from({ length: 12 }, (b, N) => 1 / (N + 1) ** 1.3), v = f.createPeriodicWave?.(
      new Float32Array([0, ...y.map(() => 0)]),
      new Float32Array([0, ...y])
    ), g = f.currentTime + 0.05;
    let j = 0;
    return i.forEach((b, N) => {
      if (!Number.isFinite(b.beat) || b.beat < 0 || !Number.isFinite(b.duration) || b.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const w = g + b.beat * m, I = b.duration * m, B = w + Math.max(0.08, I * 0.94), P = f.createOscillator(), z = f.createGain();
      v ? P.setPeriodicWave(v) : P.type = "triangle", P.frequency.value = Kl(b.midi), z.gain.setValueAtTime(0, w), z.gain.linearRampToValueAtTime(0.22, w + 0.012), z.gain.exponentialRampToValueAtTime(1e-3, B - 0.01), P.connect(z), z.connect(k), P.start(w), P.stop(B), u && this.noteTimers.push(setTimeout(() => {
        d === this.token && u(N);
      }, 50 + b.beat * m * 1e3));
      const V = i[N + 1]?.beat ?? 1 / 0;
      c && V > b.beat + b.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && c();
      }, 50 + b.beat * m * 1e3 + I * 1e3)), j = Math.max(j, b.beat + b.duration);
    }), !await new Promise((b) => {
      this.settle = b, this.timer = setTimeout(() => b(!0), 50 + j * m * 1e3 + 150);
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
    const f = d.createGain();
    f.connect(d.destination), this.master = f;
    const m = Array.from({ length: 12 }, (N, w) => 1 / (w + 1) ** 1.3), k = d.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let y = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (N) => {
      c === this.token && Number.isFinite(N) && (y = 60 / Math.max(40, Math.min(140, N)));
    };
    const v = 1.6;
    let g = d.currentTime + 0.05, j = 0;
    const S = [], b = () => {
      if (c === this.token) {
        if (g < d.currentTime - 0.02) {
          const N = Math.ceil((d.currentTime - g) / y);
          g += N * y, j = (j + N) % i.length, S.length = 0;
        }
        for (; g < d.currentTime + v; ) {
          const N = i[j], w = j, I = g, B = d.createOscillator(), P = d.createGain();
          k ? B.setPeriodicWave(k) : B.type = "triangle", B.frequency.value = Kl(N), P.gain.setValueAtTime(0, I), P.gain.linearRampToValueAtTime(0.22, I + 0.012), P.gain.exponentialRampToValueAtTime(1e-3, I + y * 0.975), B.connect(P), P.connect(f), B.start(I), B.stop(I + y * 0.985), S.push({ at: I, index: w }), g += y, j = (j + 1) % i.length;
        }
        for (; S.length && S[0].at <= d.currentTime + 0.01; ) {
          const N = S.shift();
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
  const u = i.map(([c, d, f]) => {
    const k = { position: c === null || d === null ? null : We(c, d), beat: o, duration: f };
    return o += f, k;
  });
  return { label: r, events: u, beats: o };
}
function Jl(r, ...i) {
  let o = 0;
  const u = i.flatMap((c) => {
    const d = c.events.map((f) => ({ ...f, beat: f.beat + o }));
    return o += c.beats, d;
  });
  return { label: r, events: u, beats: o };
}
const Oh = pi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), $h = pi("B · Vastaus", [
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
]), Ih = pi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), Fh = pi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), Wk = pi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), Dh = pi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), Bh = pi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Gk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [Oh, $h],
    whole: Jl("Melodia · A + B + C", Oh, $h, Hk),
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
    fragments: [Ih, Fh],
    whole: Jl("Ukko Nooa · A + B", Ih, Fh),
    bonus: Wk,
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
    fragments: [Dh, Bh],
    whole: Jl("Siirtymämelodia · A + B", Dh, Bh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function Qk(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const zh = ["e", "B", "G", "D", "A", "E"];
function Ru({ pieceId: r, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const c = Gk[r], [d, f] = _.useState(i === "fingering" ? "a" : "whole"), [m, k] = _.useState(c.tempo), [y, v] = _.useState(!1), [g, j] = _.useState(!1), [S, b] = _.useState(i !== "memory"), [N, w] = _.useState(!1), [I, B] = _.useState(null), [P, z] = _.useState(""), V = _.useRef(new Ss()), X = _.useRef(0);
  function O() {
    X.current++, V.current.stop(), w(!1), B(null);
  }
  _.useEffect(() => {
    u && (u.current = O);
    const E = () => {
      document.hidden && O();
    };
    return document.addEventListener("visibilitychange", E), () => {
      document.removeEventListener("visibilitychange", E), X.current++, V.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const A = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], K = A.find((E) => E.id === d) ?? A[0], W = K.clip, me = Qk(W), Te = I === null ? null : me[I]?.beat ?? null, q = Te === null ? null : W.events.find((E) => E.beat === Te)?.position ?? null, re = _.useRef(null);
  Ef(re, ".melody-playing", N && Te !== null ? String(Te) : "", { enabled: y && g, playback: N });
  const U = W.beats / 4, de = [...new Map(W.events.filter((E) => E.position).map((E) => [Ze(E.position), E.position])).values()], ce = de.map((E) => E.fret), Q = de.filter((E) => S || q?.string === E.string && q.fret === E.fret).map((E) => ({
    ...E,
    label: ze(E.midi),
    kind: q?.string === E.string && q.fret === E.fret ? "playing" : Ye(E.midi) === c.tonic ? "answer" : "shape"
  })), le = {
    strings: [...new Set(de.map((E) => E.string))],
    min: Math.min(...ce),
    max: Math.max(...ce),
    fixed: "box"
  };
  async function J() {
    if (N) {
      O();
      return;
    }
    o?.();
    const E = ++X.current;
    V.current.stop(), w(!0), B(null), z("");
    try {
      await V.current.playTimed(me, m, (ee) => {
        E === X.current && B(ee);
      }, () => {
        E === X.current && B(null);
      });
    } catch (ee) {
      E === X.current && z(no(ee));
    } finally {
      E === X.current && (w(!1), B(null));
    }
  }
  function T(E) {
    O(), z(""), f(E);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (E) => {
    const ee = E.currentTarget.open;
    v(ee), ee || O();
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
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: A.map((E) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": K.id === E.id,
          onClick: () => T(E.id),
          children: E.name
        },
        E.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": N, onClick: () => {
          J();
        }, children: N ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: m, onChange: (E) => {
            O(), k(Number(E.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((E, ee) => E - ee).filter((E, ee, ke) => ke.indexOf(E) === ee).map((E) => /* @__PURE__ */ a.jsxs("option", { value: E, children: [
            E,
            " BPM"
          ] }, E)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": g, onClick: () => j((E) => !E), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      P && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: P }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: N && I !== null ? `Nyt soi ${ze(me[I].midi)} · ${zh[q.string]}-kieli, ${q.fret}. nauha` : N ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(mi, { area: le, marks: Q, disabled: !0, follow: "playing", playback: N, caption: `${c.title}, ${K.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S,
              onClick: () => b((E) => !E),
              children: S ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: re, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${K.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            W.events.map((E, ee) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: E.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: E.beat % 4 === 0 ? `T${Math.floor(E.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: E.duration === 1 ? "♩" : `${E.duration} iskua` })
            ] }, ee))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: zh.map((E, ee) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: E }),
            W.events.map((ke, _e) => {
              const H = ke.position?.string === ee, ie = H && Te === ke.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${ke.beat % 4 === 0 ? "bar-start " : ""}${ie ? "melody-playing " : ""}${H && Ye(ke.position.midi) === c.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${E}-kieli, ${ke.position.fret}. nauha, ${ze(ke.position.midi)}` : void 0,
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
const yu = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), Hf = [...new Map(yu.flatMap((r) => r.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const c = We(o, u);
  return [Ze(c), c];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), Ya = [5, 4, 3, 2, 1, 0].flatMap((r) => Hf.filter((i) => i.string === r).sort((i, o) => i.fret - o.fret)), gu = [
  ...Ya,
  ...Ya.slice(1, -1).reverse()
], Yk = [...gu, Ya[0]], Vh = new Set(
  yu[0].positions[0].strings.flatMap((r, i) => r.map((o) => {
    const u = We(i, o);
    return Ze(u);
  })).filter((r) => yu[1].positions[0].strings.flatMap((i, o) => i.map((u) => Ze(We(o, u)))).includes(r))
), Jk = [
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
], Wf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Gf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Xl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], Kh = (r) => Ye(r) === 9;
function Uh() {
  try {
    const r = Number(localStorage.getItem(Wf));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function Xk() {
  try {
    const r = Number(localStorage.getItem(Gf));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function qk({ onBack: r, onPosition: i }) {
  const [o, u] = _.useState(Uh), [c, d] = _.useState(Uh), [f, m] = _.useState(!1), [k, y] = _.useState("roots"), [v, g] = _.useState(Xk), [j, S] = _.useState(null), [b, N] = _.useState(null), [w, I] = _.useState(""), B = _.useRef(new Ss()), P = _.useRef(0), z = _.useRef(null), V = b === null ? null : gu[b];
  function X() {
    z.current?.(), P.current++, B.current.stop(), S(null), N(null);
  }
  _.useEffect(() => {
    const q = () => {
      document.hidden && (P.current++, B.current.stop(), S(null), N(null));
    };
    return document.addEventListener("visibilitychange", q), () => {
      document.removeEventListener("visibilitychange", q), P.current++, B.current.stop();
    };
  }, []);
  async function O(q) {
    z.current?.();
    const re = ++P.current;
    B.current.stop(), N(null), I(""), S(q);
    try {
      q === "transition" ? await B.current.play(Jk.map((U) => U.midi)) : q === "once" ? await B.current.play(Yk.map((U) => U.midi)) : await B.current.loop(gu.map((U) => U.midi), (U) => {
        re === P.current && N(U);
      }, v);
    } catch (U) {
      re === P.current && I(no(U));
    } finally {
      re === P.current && (S(null), N(null));
    }
  }
  function A(q) {
    const re = Math.max(40, Math.min(140, q));
    g(re), B.current.setLoopTempo(re);
    try {
      localStorage.setItem(Gf, String(re));
    } catch {
    }
  }
  function K(q) {
    q > o || (X(), d(q), m(!1), y("roots"));
  }
  function W() {
    X();
    const q = Math.min(4, c + 1);
    if (d(q), m(!1), y("roots"), q > o) {
      u(q);
      try {
        localStorage.setItem(Wf, String(q));
      } catch {
      }
    }
  }
  const me = (q, re) => c < 2 || c === 2 && f && Vh.has(re) || c === 3 && (k === "all" || k === "roots" && Kh(q)), Te = Hf.filter((q) => me(q.midi, Ze(q))).map((q) => ({
    ...q,
    label: c < 2 || c === 2 && f || c === 3 && k === "all" ? ze(q.midi) : "A",
    kind: c < 2 && V?.string === q.string && V?.fret === q.fret ? "playing" : Kh(q.midi) ? "answer" : Vh.has(Ze(q)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      X(), r();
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
        X(), i(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        X(), i(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => K(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Xl.map((q, re) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: re === c ? "journey-step current" : "journey-step",
        "aria-current": re === c ? "step" : void 0,
        disabled: re > o,
        onClick: () => K(re),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: re > o ? "🔒" : re < o ? "✓" : re + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: q.title })
        ]
      },
      q.title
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
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => A(v - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => A(v + 5), children: "+ 5" }),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        c < 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "whole",
              onClick: () => j === "whole" ? X() : void O("whole"),
              children: j === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "once",
              onClick: () => j === "once" ? X() : void O("once"),
              children: j === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "transition",
              onClick: () => j === "transition" ? X() : void O("transition"),
              children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        c === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": f, onClick: () => m((q) => !q), children: f ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => K(1), children: "← Palaa sormitukseen" })
        ] }),
        c === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
            /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
            [
              { value: "roots", name: "Vain A-pohjasävelet" },
              { value: "all", name: "Molemmat positiot" },
              { value: "none", name: "Ei vihjeitä" }
            ].map((q) => /* @__PURE__ */ a.jsxs("label", { children: [
              /* @__PURE__ */ a.jsx(
                "input",
                {
                  type: "radio",
                  name: "bridge-hints",
                  value: q.value,
                  checked: k === q.value,
                  onChange: () => y(q.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: q.name })
            ] }, q.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "once" ? X() : void O("once"), children: j === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "transition" ? X() : void O("transition"), children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        c !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: j === "whole" ? V && c < 2 ? `Nyt soi ${ze(V.midi, !1, !0)} · ${tn[V.string]}-kieli, nauha ${V.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : j === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : j === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        w && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: w }),
        /* @__PURE__ */ a.jsx(
          mi,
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
          Ru,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: X,
            stopHandleRef: z
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ a.jsx(Ff, {}),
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
const hs = "musiikin-kartta:skaalapolku:v1", Va = "musiikin-kartta:skaalapolku:position-2:v1", ql = "musiikin-kartta:skaalapolku:position-3:v1", Ka = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ja = "musiikin-kartta:skaalapolku:active-position:v1", Qf = "musiikin-kartta:skaalapolku:tempo:v1", kr = 75, ju = 40, xu = 140;
function Zk() {
  try {
    const r = localStorage.getItem(Qf);
    if (r === null) return kr;
    const i = Number(r);
    return Number.isInteger(i) && i >= ju && i <= xu && i % 5 === 0 ? i : kr;
  } catch {
    return kr;
  }
}
const Zl = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Hh = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Nn(r = hs) {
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
    return r === "3" && Nn(Ka) === 4 ? 3 : Nn(hs) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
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
  const [i, o] = _.useState(eu), [u, c] = _.useState(ey), [d, f] = _.useState(() => ({
    1: Nn(hs),
    2: Nn(Va),
    3: Nn(ql)
  })), [m, k] = _.useState(() => Nn(eu() === 3 ? ql : eu() === 2 ? Va : hs)), y = d[i], [v, g] = _.useState(!1), [j, S] = _.useState("roots"), [b, N] = _.useState(Zk), [w, I] = _.useState(null), [B, P] = _.useState(null), [z, V] = _.useState(""), X = _.useRef(new Ss()), O = _.useRef(0), A = _.useRef(null);
  function K(H) {
    const ie = Math.max(ju, Math.min(xu, H));
    N(ie), X.current.setLoopTempo(ie);
    try {
      localStorage.setItem(Qf, String(ie));
    } catch {
    }
  }
  function W() {
    A.current?.(), O.current++, X.current.stop(), I(null), P(null);
  }
  _.useEffect(() => {
    const H = () => {
      document.hidden && (O.current++, X.current.stop(), I(null), P(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), O.current++, X.current.stop();
    };
  }, []);
  const me = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], Te = me.strings.flatMap((H, ie) => H.map((Me) => We(ie, Me))).sort((H, ie) => H.midi - ie.midi || ie.string - H.string), q = [...Te, ...Te.slice(1, -1).reverse()], re = B === null ? null : q[B], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], de = me.start, ce = me.end, Q = (H) => Ye(H) === 9, le = (H) => m < 2 ? !0 : m === 2 ? v && Q(H) : j === "scale" || j === "roots" && Q(H), J = Te.filter((H) => le(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && j === "scale" ? ze(H.midi) : "A",
    kind: m < 2 && re?.string === H.string && re.fret === H.fret ? "playing" : Q(H.midi) ? "answer" : "shape"
  }));
  async function T(H) {
    A.current?.();
    const ie = ++O.current;
    X.current.stop(), P(null), V(""), I(H);
    try {
      H === "phrase" ? await X.current.play(U) : await X.current.loop(q.map((Me) => Me.midi), (Me) => {
        ie === O.current && P(Me);
      }, m === 2 ? b : kr);
    } catch (Me) {
      ie === O.current && V(no(Me));
    } finally {
      ie === O.current && (I(null), P(null));
    }
  }
  function E() {
    W();
    const H = Math.min(4, m + 1);
    if (k(H), g(!1), S("roots"), H > y) {
      f((Me) => ({ ...Me, [i]: H }));
      const ie = i === 1 ? hs : i === 2 ? Va : ql;
      try {
        localStorage.setItem(ie, String(H));
      } catch {
      }
    }
  }
  function ee(H) {
    H > y || (W(), k(H), g(!1), S("roots"));
  }
  function ke(H) {
    if (!(H === 2 && d[1] < 4) && !(H === 3 && Nn(Ka) < 4)) {
      W(), c(!1), o(H), k(d[H]), g(!1), S("roots"), V("");
      try {
        localStorage.setItem(Ja, String(H));
      } catch {
      }
    }
  }
  function _e() {
    if (!(d[2] < 4)) {
      W(), c(!0), g(!1), V("");
      try {
        localStorage.setItem(Ja, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(qk, { onBack: r, onPosition: ke }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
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
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: Zl.map((H, ie) => /* @__PURE__ */ a.jsxs(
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
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${i} harjoiteltu` : Zl[m].title }),
        /* @__PURE__ */ a.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Zl[m].detail }),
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
              disabled: b <= ju,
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
              disabled: b >= xu,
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
              "aria-pressed": w === "loop",
              onClick: () => w === "loop" ? W() : void T("loop"),
              children: w === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => w === "phrase" ? W() : void T("phrase"), children: w === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: w === "loop" ? re && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${ze(re.midi, !1, !0)} · ${tn[re.string]}-kieli, nauha ${re.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        z && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: z }),
        m >= 1 && m <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          m === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Hh.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: j === H.value,
                    onChange: () => S(H.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: H.label })
              ] }, H.value))
            ] }),
            i !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              T("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(mi, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: w, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? Hh.find((H) => H.value === j).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(mi, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: w, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ a.jsx(
          Ru,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: W,
            stopHandleRef: A
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ a.jsx(Ff, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: E, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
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
}, Yf = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", Jf = "musiikin-kartta:moodipolku:active:v1", iy = (r) => {
  const i = mr[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, ry = (r) => [...iy(r), mr[r].positions[0]], Wh = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ua(r) {
  try {
    const i = Number(localStorage.getItem(Yf(r)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Gh() {
  try {
    return localStorage.getItem(Jf) === "aeolian" && Ua("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function sy({ onBack: r }) {
  const [i, o] = _.useState(Gh), [u, c] = _.useState(() => ({
    ionian: Ua("ionian"),
    aeolian: Ua("aeolian")
  })), [d, f] = _.useState(() => Ua(Gh())), [m, k] = _.useState(null), [y, v] = _.useState(null), [g, j] = _.useState(!1), [S, b] = _.useState("roots"), [N, w] = _.useState(""), [I, B] = _.useState(null), [P, z] = _.useState(null), V = _.useRef(new Ss()), X = _.useRef(0), O = _.useRef(null), A = mr[i], K = ry(i), W = m === "scale" && y !== null ? K[y] : null;
  function me() {
    O.current?.(), X.current++, V.current.stop(), k(null), v(null);
  }
  _.useEffect(() => {
    const E = () => {
      document.hidden && (X.current++, V.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", E), () => {
      document.removeEventListener("visibilitychange", E), X.current++, V.current.stop();
    };
  }, []);
  async function Te(E, ee, ke = !1) {
    O.current?.();
    const _e = ++X.current;
    V.current.stop(), v(null), w(""), k(E);
    try {
      const H = ke ? await V.current.loop(ee, void 0, 75) : await V.current.play(ee, (ie) => {
        _e === X.current && E === "scale" && v(ie);
      });
      return _e === X.current && H;
    } catch (H) {
      return _e === X.current && w(no(H)), !1;
    } finally {
      _e === X.current && (k(null), v(null));
    }
  }
  function q(E) {
    E > u[i] || (me(), f(E), B(null), z(null), j(!1), b("roots"), w(""));
  }
  function re() {
    me();
    const E = Math.min(5, d + 1);
    if (f(E), B(null), z(null), j(!1), b("roots"), E > u[i]) {
      c((ee) => ({ ...ee, [i]: E }));
      try {
        localStorage.setItem(Yf(i), String(E));
      } catch {
      }
    }
  }
  function U(E) {
    if (!(E === "aeolian" && u.ionian < 5)) {
      me(), o(E), f(u[E]), B(null), z(null), j(!1), b("roots"), w("");
      try {
        localStorage.setItem(Jf, E);
      } catch {
      }
    }
  }
  async function de() {
    me(), z(null), B(null);
    const E = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Te("comparison", mr[E].phrase) && B(E);
  }
  const ce = (E) => Ye(E) === A.tonic, Q = A.positions.filter((E) => d < 2 ? !0 : d === 2 ? g && ce(E.midi) : d === 4 ? S === "all" || S === "roots" && ce(E.midi) : !1).map((E) => ({
    ...E,
    label: d === 2 || d === 4 && S === "roots" ? A.tonicName : ze(E.midi),
    kind: W?.string === E.string && W.fret === E.fret ? "playing" : ce(E.midi) ? "answer" : "shape"
  })), le = [...new Set(A.positions.map((E) => E.string))], J = Math.min(...A.positions.map((E) => E.fret)), T = Math.max(...A.positions.map((E) => E.fret));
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
      A.title,
      " · ",
      A.alias
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: A.explanation }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: A.noteNames }),
      " · Pohjasävel ",
      A.tonicName,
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
      Wh.map((E, ee) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: d === ee ? "journey-step current" : "journey-step",
          "aria-current": d === ee ? "step" : void 0,
          disabled: ee > u[i],
          onClick: () => q(ee),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ee > u[i] ? "🔒" : ee < u[i] ? "✓" : ee + 1 }),
            /* @__PURE__ */ a.jsx("span", { children: E })
          ]
        },
        E
      )),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: d === 5 ? "journey-step current" : "journey-step",
          disabled: u[i] < 5,
          "aria-current": d === 5 ? "step" : void 0,
          onClick: () => q(5),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: u[i] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ a.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: d === 5 ? "Moodi harjoiteltu" : Wh[d] }),
        /* @__PURE__ */ a.jsx("span", { children: d === 5 ? "Valmis" : "Harjoitus " + (d + 1) + " / 5" })
      ] }),
      d === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Kuuntele asteikko ensin ylös ja sitten alas. Toisto päättyy ",
          A.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          A.contrast
        ] })
      ] }),
      d === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      d === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        A.tonicName,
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
          I !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Te("comparison", mr[I].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        I !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: P !== null || m !== null,
                onClick: () => z("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: P !== null || m !== null,
                onClick: () => z("aeolian"),
                children: "A"
              }
            )
          ] }),
          P !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            P === I ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            mr[I].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Soita ",
          A.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          A.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          A.tonicName,
          "-sävelkeskuksen. Vertaa myöhemmin, miten samat sävelet kuulostavat toisen moodin sointupulssin päällä."
        ] }),
        /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
          /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet" }),
          [
            ["roots", "Vain pohjasävelet"],
            ["all", "Kaikki sävelet"],
            ["none", "Ei vihjeitä"]
          ].map(([E, ee]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: E,
                checked: S === E,
                onChange: () => b(E)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: ee })
          ] }, E))
        ] })
      ] }),
      d === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j((E) => !E), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      d < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? me() : void Te("scale", K.map((E) => E.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      d === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? me() : void Te("accompaniment", A.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      d < 2 && m === "scale" && W && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        ze(W.midi, !1, !0),
        " · ",
        tn[W.string],
        "-kieli, nauha ",
        W.fret,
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
          caption: A.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
        Ru,
        {
          pieceId: "nooa",
          stage: d === 1 ? "fingering" : "memory",
          onBeforePlay: me,
          stopHandleRef: O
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
          A.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => q(2), children: "Kertaa muistiharjoitus" }),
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
  const [i, o] = _.useState(null);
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
  const [i, o] = _.useState(0), [u, c] = _.useState([]), [d, f] = _.useState(!1), [m, k] = _.useState(""), [y, v] = _.useState(0), g = i >= us.length, j = us[Math.min(i, us.length - 1)], S = wr($a.strings, $a.min, $a.max).filter((V) => Ye(V.midi) === j), b = S.filter((V) => !u.includes(Ze(V))), N = b.length === 0 && !g, w = !N && d ? b[0] : void 0, I = [
    ...S.filter((V) => u.includes(Ze(V))).map((V) => ({ ...V, kind: "answer", label: ze(V.midi) })),
    ...w ? [{ ...w, kind: "anchor", label: "?" }] : []
  ];
  function B(V) {
    if (g || N) return;
    const X = Ze(V);
    if (Ye(V.midi) !== j) {
      v((K) => K + 1), k(`Valitsit sävelen ${ze(V.midi)}. Etsi ${ze(j)}.`);
      return;
    }
    if (u.includes(X)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const O = [...u, X];
    c(O), f(!1);
    const A = S.length - O.length;
    k(A ? `Oikein! ${ze(j)} löytyi ${tn[V.string]}-kieleltä (${$i(V.fret)}). Vielä ${A}.` : `Löysit kaikki ${S.length} ${ze(j)}-säveltä tällä alueella.`);
  }
  function P() {
    N && (o((V) => V + 1), c([]), f(!1), k(""));
  }
  function z() {
    o(0), c([]), f(!1), k(""), v(0);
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
          us.length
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
        mi,
        {
          area: $a,
          marks: I,
          onAnswer: B,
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
            onClick: () => f((V) => !V),
            children: d ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        N && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: P, children: i === us.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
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
}, tu = ["C", "G", "D", "Em"], Qh = ["C", "G", "D", "Em", "Am", "E", "A"], uy = { min: 0, max: 3, fixed: "" };
function Yh(r) {
  const i = [...r];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function cy({ onBack: r }) {
  const [i, o] = _.useState(4), [u, c] = _.useState(() => Yh(tu)), [d, f] = _.useState(0), [m, k] = _.useState(null), [y, v] = _.useState([]), [g, j] = _.useState(0), S = d >= u.length, b = ly[u[Math.min(d, u.length - 1)]], N = i === 4 ? tu : Qh, w = b.frets.flatMap((O, A) => O === null ? [] : [A]), I = b.frets.flatMap((O, A) => O === null ? [A] : []), B = { ...uy, strings: w }, P = b.frets.flatMap((O, A) => O === null ? [] : [{
    ...We(A, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function z(O = i) {
    o(O), c(Yh(O === 4 ? tu : Qh)), f(0), k(null), v([]), j(0);
  }
  function V(O) {
    m || S || y.includes(O) || (O === b.name ? k(O) : (v((A) => [...A, O]), j((A) => A + 1)));
  }
  function X() {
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
        g ? `Vääriä valintoja yhteensä ${g}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => z(), children: "Harjoittele uudelleen" }) })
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
          area: B,
          marks: P,
          mutedStrings: I,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: N.map((O) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: m === O ? "right" : y.includes(O) ? "wrong" : "",
          disabled: !!m || y.includes(O),
          "aria-pressed": m === O,
          onClick: () => V(O),
          children: O
        },
        O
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
      m && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: X, children: d === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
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
], jr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], Xf = [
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
    lyrics: jr,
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
    lyrics: jr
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
    lyrics: Xf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...gr(), Ne("E♭", "F"), Ne("Gm")],
    lyrics: jr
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
], hy = [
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
    lyrics: jr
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
    lyrics: jr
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
    lyrics: Xf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...gr(), Ne("B♭", "F"), Ne("Gm"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: jr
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
  normal: hy
}, fy = "normal", wu = "yksi-sointu-kaksi-askelta", Ou = {
  acoustic: wu + "-akustinen",
  normal: wu + "-normaali"
}, qf = (r) => r === wu || Object.values(Ou).includes(r ?? "");
function my(r) {
  const i = Object.entries(Ou).find(([, o]) => o === r);
  return i ? i[0] : null;
}
const py = (r) => Ou[r], Jh = (r) => {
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
  let f = 0;
  for (; f + 1 < d.bars.length && u >= gs(c, f + 1, i); )
    f++;
  const m = gs(c, f, i), k = $u(c, i) / 4;
  let y = 1;
  for (; y < 4 && u >= m + y * k; ) y++;
  const v = d.bars[f];
  return {
    section: d,
    sectionIndex: c,
    barIndex: f,
    beat: y,
    chord: v.second && y >= 3 ? v.second : v.first
  };
}
function gs(r, i, o = "acoustic") {
  return Sr[o][r].start + $u(r, o) * i;
}
function vy(r) {
  return Sr[r].flatMap((i, o) => i.bars.flatMap((u, c) => {
    const d = gs(o, c, r), f = { section: i, sectionIndex: o, barIndex: c, part: "first", chord: u.first, time: d };
    if (!u.second) return [f];
    const m = $u(o, r) / 2;
    return [f, { ...f, part: "second", chord: u.second, time: d + m }];
  }));
}
function ky(r, i = "acoustic", o = !1) {
  const u = Sr[i], c = Iu(r, i), d = c.section.bars[c.barIndex], f = c.beat >= 3 && d.second ? "second" : "first", m = vy(i), k = m.findIndex((S) => S.sectionIndex === c.sectionIndex && S.barIndex === c.barIndex && S.part === f), v = [
    ...m.slice(k + 1).map((S) => ({ ...S, wrapped: !1 })),
    ...o ? m.slice(0, k + 1).map((S) => ({ ...S, wrapped: !0 })) : []
  ].find((S) => S.chord !== c.chord) ?? null;
  let g = null;
  const j = c.sectionIndex === u.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!j || o)) {
    const S = j ? 0 : c.sectionIndex + 1, b = u[S], N = b.bars[0].first;
    g = {
      section: b,
      sectionIndex: S,
      firstChord: N,
      wrapped: j,
      continues: N === (d.second ?? d.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function yy(r) {
  const i = r.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), u = i.reduce((m, k) => m + o(k), 0);
  let c = 0, d = 1 / 0, f = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(u - 2 * f);
    (k < d || k === d && f >= u - f) && (c = m, d = k), m < i.length && (f += o(i[m]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const Su = ["Gm", "F", "B♭", "E♭", "Dm", "C"], Zf = "musiikin-kartta:kappale-sointuvihjeet:v1", Ha = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, Xh = {
  showChords: !0,
  level: 0,
  fadeOrder: Ha
};
function Ia(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function qh(r) {
  if (!r) return { ...Xh, fadeOrder: { ...Ha } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, c = { ...Ha }, d = o.fadeOrder;
    if (d && typeof d == "object") {
      const f = d;
      for (const m of Su)
        [1, 2, 3, 4].includes(f[m]) && (c[m] = f[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: c
    };
  } catch {
    return { ...Xh, fadeOrder: { ...Ha } };
  }
}
function gy() {
  try {
    return qh(localStorage.getItem(Zf));
  } catch {
    return qh(null);
  }
}
const jy = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function xy(r) {
  const i = jy.exec(r.trim());
  if (!i) return r;
  const [, o, , u = "", c = ""] = i;
  return o + "5" + u + c;
}
const wy = (r, i) => i === "power" ? xy(r) : r, Sy = [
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
  const [c, d] = _.useState(gy), [f, m] = _.useState(null), [k, y] = _.useState(!1), [v, g] = _.useState("full"), j = (U) => wy(U, v), S = Sr[r], b = Iu(i, r), { section: N, sectionIndex: w, barIndex: I, beat: B, chord: P } = b, z = B >= 3 && N.bars[I].second ? "second" : "first", V = (U, de, ce) => `${r}:${U}:${de}:${ce}`, X = (U, de) => V(N.id, U, de), O = X(I, z), A = Ia(P, c), K = A && f === O, W = (U, de, ce) => !Ia(U, c) || f === X(de, ce), me = c.showChords && c.level === 0, Te = Su.filter((U) => Ia(U, c)).length, { nextSection: q } = ky(i, r, o), re = !!q && Ia(q.firstChord, c);
  return _.useEffect(() => {
    m(null);
  }, [O]), _.useEffect(() => {
    try {
      localStorage.setItem(Zf, JSON.stringify(c));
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
              const de = S.find((ce) => ce.id === U.target.value);
              de && u(de.start);
            },
            children: S.map((U) => /* @__PURE__ */ a.jsxs("option", { value: U.id, children: [
              Jh(U.start),
              " · ",
              U.title
            ] }, U.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          A && !K ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: A && !K ? "?" : j(P) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            N.title,
            ", tahti ",
            I + 1,
            ", isku ",
            B,
            "/4"
          ] }),
          A && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => m(K ? null : O),
              children: K ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        q && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: re ? "?" : j(q.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": N.title + ": tahdit", children: N.bars.map((U, de) => {
      const ce = de === I, Q = ce && (B < 3 || !U.second), le = ce && B >= 3 && !!U.second, J = W(U.first, de, "first"), T = U.second ? W(U.second, de, "second") : !1, E = (J ? j(U.first) : "sointu piilossa") + (U.second ? " " + (T ? j(U.second) : "sointu piilossa") : "") + (me && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (me && U.possibleChord ? " (" + j(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (ce ? " active" : ""),
          "aria-pressed": ce,
          "aria-label": "Tahti " + (de + 1) + ": " + E + ". Siirry kohtaan " + Jh(gs(w, de, r)),
          onClick: () => u(gs(w, de, r)),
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
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: yy(S).map((U, de) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: U.map((ce) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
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
  const d = r.scale.add.map(([m]) => (Xa + m) % 12), f = (m, k) => k >= 0 && k <= o && d.includes((Ke.OPEN_PITCHES[m] + k) % 12);
  return c.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const y = k.strings.map((g, j) => {
      if (!g.length) return g;
      const S = g[g.length - 1];
      return f(j, S + 1) ? [...g.slice(0, -1), S + 1] : g;
    }), v = y.flat();
    return { ...k, strings: y, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const Zh = 17;
function My({ open: r }) {
  const [i, o] = _.useState("mp"), [u, c] = _.useState({ pentatonic: [], "3nps": [] }), [d, f] = _.useState(!1), [m, k] = _.useState(!1), y = _.useRef(null), v = nu.find((w) => w.id === i) ?? nu[0], g = u[v.system], j = by(v, g, Zh), S = j.some((w) => w.positions.length > 0), b = Ke.renderBoard(Xa, v.scale, Zh, {
    automatic: !0,
    boxes: j,
    onlyBoxNotes: S && d,
    label: v.title + (g.length ? ", " + g.map((w) => "boksi " + w).join(", ") : "")
  });
  _.useEffect(() => {
    const w = y.current;
    !w || !r || j.length === 1 && Ke.revealPositions(w, ".box-highlight");
  }, [b, r]);
  function N(w, I) {
    c((B) => ({ ...B, [v.system]: I ? [...B[v.system], w].sort((P, z) => P - z) : B[v.system].filter((P) => P !== w) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (w) => o(w.target.value), children: nu.map((w) => /* @__PURE__ */ a.jsx("option", { value: w.id, children: w.title }, w.id)) })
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
      /* @__PURE__ */ a.jsx("summary", { onClick: (w) => {
        w.preventDefault(), k((I) => !I);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: em(v.system) }, (w, I) => I + 1).map((w) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": w, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: w,
            checked: g.includes(w),
            onChange: (I) => N(w, I.target.checked)
          }
        ),
        " Boksi ",
        w
      ] }, v.system + w)) }),
      /* @__PURE__ */ a.jsxs("label", { className: "box-toggle box-filter", children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            checked: S && d,
            disabled: !S,
            onChange: (w) => f(w.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: S ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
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
function Wa(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, c = 0, d = i;
  for (; d + 4 <= r.length && r[d] === 255 && (r[d + 1] & 224) === 224; ) {
    const S = r[d + 1], b = r[d + 2], N = r[d + 3];
    if ((S >> 3 & 3) !== 3 || (S >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const w = Ly[b >> 4 & 15] * 1e3, I = Ry[b >> 2 & 3];
    if (!w || !I) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${d}`);
    const B = Math.floor(144 * w / I) + (b >> 1 & 1);
    if (d + B > r.length) break;
    if (!u)
      u = I, c = (N >> 6 & 3) === 3 ? 1 : 2;
    else if (I !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(d), d += B;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let f = 0, m = 0, k = 0;
  const y = o[0] + 4 + (c === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(y, y + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const S = r[y + 7], b = y + 8 + (S & 1 ? 4 : 0) + (S & 2 ? 4 : 0) + (S & 4 ? 100 : 0) + (S & 8 ? 4 : 0), N = r.subarray(b, b + 4);
    if (b + 24 <= o[1] && N.length === 4 && [...N].every((w) => w >= 32 && w < 127)) {
      const w = b + 21;
      f = r[w] << 4 | r[w + 1] >> 4, m = (r[w + 1] & 15) << 8 | r[w + 2];
    }
  }
  const g = Uint32Array.from(o.slice(k)), j = Math.max(0, g.length * di - f - m);
  return { sampleRate: u, channels: c, frameOffsets: g, dataEnd: d, delay: f, padding: m, length: j };
}
const tm = 2, Oy = 1;
function iu(r, i, o, u = 0) {
  const c = i + r.delay, d = c + o, f = r.frameOffsets.length, m = Math.max(0, Math.floor(c / di) - tm), k = Math.min(f, Math.ceil(d / di) + Oy + Math.ceil(u / di));
  return { firstFrame: m, endFrame: k, skip: c - m * di + u };
}
const $y = [[100, 160], [1e3, 1060], [3e3, 3060]], fs = 2048, Dn = (tm + 1) * di;
function nm(r) {
  if (r.length < Dn + fs) return !1;
  let i = 0;
  for (let o = Dn; o < Dn + fs; o++) i += r[o] * r[o];
  return i >= 1e-6;
}
function Iy(r, i, o, u, c = 1700) {
  if (!nm(i)) return null;
  const d = u * di - o.delay;
  let f = null, m = 1 / 0;
  for (let y = 0; y <= c; y++) {
    const v = d - y;
    if (v + Dn < 0 || v + Dn + fs > r.length) continue;
    let g = 0;
    for (let j = Dn; j < Dn + fs && g < m; j += 8) g = Math.max(g, Math.abs(i[j] - r[v + j]));
    g < m && (m = g, f = y);
  }
  if (f === null) return null;
  let k = 0;
  for (let y = Dn; y < Dn + fs; y++) k = Math.max(k, Math.abs(i[y] - r[d - f + y]));
  return k <= 1e-4 ? f : null;
}
function ru(r, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[o.firstFrame], u);
}
function Fy(r, i) {
  let o;
  try {
    o = Wa(r);
  } catch {
    return null;
  }
  const u = o.frameOffsets;
  if (u.length < 3) return null;
  const c = u[0], d = u[1] - c;
  for (let k = 2; k < u.length; k++) if (u[k] - u[k - 1] !== d) return null;
  const f = Math.floor((i - c) / d);
  if (f < u.length || c + f * d !== i) return null;
  const m = new Uint32Array(f);
  for (let k = 0; k < f; k++) m[k] = c + k * d;
  return { ...o, frameOffsets: m, dataEnd: i, length: Math.max(0, f * di - o.delay - o.padding) };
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
          o?.removeEventListener("abort", f), u();
        },
        reject: (m) => {
          o?.removeEventListener("abort", f), c(m);
        }
      }, f = () => {
        this.waiters = this.waiters.filter((m) => m !== d), d.reject(o.reason);
      };
      this.waiters.push(d), o?.addEventListener("abort", f, { once: !0 });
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
const ef = 16, zy = 0.8;
function Vy(r, i) {
  if (r.done) return !0;
  const o = r.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], c = (r.total - u) / i, d = u + c * ef + 4 * (o.frameOffsets[1] - u);
  if (r.received < d) return !1;
  const f = r.rate();
  if (f === null) return !1;
  const m = r.total - zy * f * Math.max(0, i - ef);
  return r.received >= m;
}
const Ky = 10, tf = 4, Uy = 6, Hy = 400, Wy = 256, Gy = 480;
class nf extends Error {
}
class rf extends Error {
}
const im = (r, i) => i ? im(i, r % i) : r, sf = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class su {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((d, f) => fetch(d, f)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((d, f) => setInterval(d, f)), this.clearIntervalImpl = o.clearInterval ?? ((d) => clearInterval(d)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((d) => new Promise((f) => setTimeout(f, d)));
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
      const f = {};
      if (this.progressive) {
        const j = await this.loadProgressive(i, u, d);
        if (!c()) return "peruttu";
        Object.assign(f, j);
      } else {
        const j = await Promise.all(Mt.map(async (S) => {
          const b = await this.fetchImpl(i[S], { signal: u.signal });
          if (!b.ok) throw new Error(`${S}: HTTP ${b.status}`);
          const N = new Uint8Array(await b.arrayBuffer());
          return this.record("ladattu", { track: S, bytes: N.byteLength, kesto: Math.round(this.now() - d) }), N;
        }));
        if (!c()) return "peruttu";
        Mt.forEach((S, b) => {
          f[S] = { bytes: j[b], layout: Wa(j[b]) };
        }), this.setState("puretaan");
      }
      if (new Set(Mt.map((j) => f[j].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = f.backing.layout.sampleRate, y = Math.max(...Mt.map((j) => f[j].layout.channels));
      (k !== this.rate || y !== this.channels) && (this.slots = []), this.rate = k, this.channels = y;
      const v = this.grid;
      if (v > Gy) throw new rf(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...Mt.map((j) => f[j].layout.length)) / v) * v, this.data = f, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(f, c), !c()) return "peruttu";
      const g = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((j) => Vy(j, this.duration)); ) {
          const j = this.streams.find((S) => S.error);
          if (j) throw j.error;
          if (await this.sleep(100), !c()) return "peruttu";
        }
        this.record("alku-valmis", { tavut: this.streams.map((j) => j.received), kesto: Math.round(this.now() - d) });
      }
      return this.controller = null, this.record("valmis", {
        kesto: Math.round(this.now() - d),
        bytes: this.bufferBytes,
        compressed: this.compressedBytes,
        duration: this.duration,
        sampleRate: k
      }), this.setState("valmis"), "valmis";
    } catch (f) {
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = f instanceof Error ? f.message : String(f), this.errorKind = f instanceof nf ? "kalibrointi" : f instanceof rf ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    const u = this.context.currentTime * this.context.sampleRate, c = o.items.findIndex((d, f) => f > 0 && d.timelineStart === 0 && d.frame > u);
    if (c > 0) {
      const d = o.items.splice(c);
      for (const f of d) this.stopItem(f);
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
    for (const f of o.items)
      if (f.frame <= u) c = f;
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
    await c.ready?.(sf(c.layout, d.endFrame));
    const f = await this.decoder().decodeAudioData(ru(c.bytes, c.layout, d).buffer);
    return Array.from({ length: f.numberOfChannels }, (m, k) => f.getChannelData(k).slice(d.skip, d.skip + u));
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
    const f = await Promise.all(Mt.map(async (m) => {
      const k = await this.fetchImpl(i[m], { signal: c.signal });
      if (!k.ok) throw new Error(`${m}: HTTP ${k.status}`);
      const y = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(y) || y <= 0) {
        const S = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: S.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [m, { bytes: S, layout: Wa(S) }];
      }
      const v = new By(y, this.now);
      d.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: m, bytes: y, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const g = Math.min(y, Dy(v.bytes.subarray(0, v.received)) ?? y);
      await v.waitForBytes(g), this.record("ensitavut", { track: m, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let j = Fy(v.bytes.subarray(0, Math.max(g, v.received)), y);
      if (j || (this.record("virta-ei-ennustetta", { track: m }), await v.waitForBytes(y), j = Wa(v.bytes)), v.useLayout(j), v.error) throw v.error;
      return [m, { bytes: v.bytes, layout: j, ready: (S, b) => v.waitForBytes(S, b), has: (S) => v.has(S) }];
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
    for (const f of Mt) {
      const m = i[f].layout.frameOffsets.length, k = $y.filter(([, y]) => m > y + 2);
      if (!k.length && m >= 16) {
        const y = Math.max(4, Math.floor(m / 3));
        k.push([y, Math.min(m - 2, y + 60)]);
      }
      for (const [y, v] of k) d.push([f, y, v]);
    }
    d.sort((f, m) => f[2] - m[2]);
    for (const [f, m, k] of d) {
      const { bytes: y, layout: v } = i[f];
      if (await i[f].ready?.(v.frameOffsets[k]), !o()) return;
      const g = await u.decodeAudioData(ru(y, v, { firstFrame: m, endFrame: k }).buffer);
      if (!o()) return;
      if (!nm(g.getChannelData(0))) {
        c.push(`${f}@${m}: hiljainen`);
        continue;
      }
      const j = await u.decodeAudioData(y.slice(0, v.frameOffsets[k]).buffer);
      if (!o()) return;
      const S = Iy(j.getChannelData(0), g.getChannelData(0), v, m);
      if (S !== null) {
        this.decoderDelay = S, this.record("kalibroitu", { track: f, kehys: m, dekooderiviive: S });
        return;
      }
      c.push(`${f}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new nf("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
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
    if (i.length && this.slots.length >= tf) return i.reduce((u, c) => u.used <= c.used ? u : c);
    if (this.slots.length < tf) {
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
    const d = this.data, f = this.freeSlot();
    if (!f || !d) return Promise.resolve(null);
    const m = Math.min(this.segmentLength, this.length - i), k = { gen: o, start: i, length: m, promise: Promise.resolve(null) };
    return k.promise = this.fill(f, d, o, i, m).finally(() => {
      this.pending = this.pending.filter((y) => y !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, o, u, c, d) {
    Object.assign(i, { gen: u, start: c, length: d, ready: !1, filling: !0 });
    const f = this.now();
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
        const { bytes: g, layout: j } = o[v], S = iu(j, c, d, this.decoderDelay ?? 0), b = await m.decodeAudioData(ru(g, j, S).buffer);
        return { track: v, buffer: b, plan: S };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: g, plan: j } of y) {
        const S = i.buffers[v];
        for (let b = 0; b < S.numberOfChannels; b++) {
          const N = g.getChannelData(Math.min(b, g.numberOfChannels - 1)).subarray(j.skip, j.skip + d);
          S.copyToChannel(N, b, 0), N.length < d && (S.copyToChannel(new Float32Array(d - N.length), b, N.length), this.record("pala-lyhyt", { track: v, start: c, puuttuu: d - N.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: d / this.rate, kesto: Math.round(this.now() - f) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const c = Mt.map((d) => sf(i[d].layout, iu(i[d].layout, o, u, this.decoderDelay ?? 0).endFrame));
    return Mt.every((d, f) => i[d].has?.(c[f]) ?? !0) ? null : (d) => Promise.all(Mt.map((f, m) => i[f].ready?.(c[m], d)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, o) {
    const u = this.data, c = this.gen, d = (k) => k.gen === c && o >= k.start && o < k.start + k.length;
    if (!u || this.slots.some((k) => k.ready && d(k)) || this.pending.some(d)) return !1;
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
    const c = this.context.sampleRate, d = u - o.start, f = o.length - d, m = Math.ceil((this.context.currentTime + _y) * c);
    let k = i.nextFrame ?? m;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * c) + Wy && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * c - i.nextFrame) / c * 1e3) }), k = m);
    const y = k / c, v = Math.round(f * c / this.rate), g = Mt.map((S) => {
      const b = this.context.createBufferSource();
      return b.buffer = o.buffers[S], b.connect(this.inputs[S]), b.start(y, d / this.rate), b.stop((k + v) / c), b;
    }), j = { slot: o, frame: k, timelineStart: u, length: f, sources: g, done: !1 };
    o.users++, g[0].onended = () => this.finished(i, j), i.items.push(j), i.items.length === 1 ? this.record("soitto", { when: y, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: y, offset: u / this.rate, pituus: f / this.rate }), i.nextFrame = k + v, i.nextTimeline = u + f;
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
class qy {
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
    r.then((f) => {
      clearTimeout(d), u(f);
    }, (f) => {
      clearTimeout(d), c(f);
    });
  });
}
async function Zy(r, i = Xy) {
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
  const f = (r() - c) * 1e3, m = o() - d;
  return f >= rm * Math.max(i, m);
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
  const o = _.useRef(new rg()), [u, c] = _.useState(sg), d = _.useRef(r);
  d.current = r, _.useEffect(() => {
    const m = setInterval(() => {
      const k = d.current(), y = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      c((v) => v.visible === y.visible && v.text === y.text && v.percent === y.percent && (y.announce === "" || v.announce === y.announce) && (y.visible || v.announce === "") ? v : { ...y, announce: y.visible ? y.announce || v.announce : "" });
    }, ag);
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
const lg = _.memo(og, (r, i) => r.state === i.state), Fu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), ug = Fu.get("soitin") === "vanha", cn = !ug, sm = cn && typeof navigator < "u" && navigator.webdriver === !0, cg = sm && Fu.get("naytetaajuus") === "44100" ? 44100 : 48e3, dg = cn && Fu.get("lataus") !== "koko";
function hg() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const fg = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let am = null;
function mg() {
  return my(new URLSearchParams(location.search).get("kappale")) ?? am ?? fy;
}
function pg(r) {
  am = r;
  const i = new URL(location.href);
  qf(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", py(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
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
}, af = 1e-3;
function of(r, i) {
  try {
    r.currentTime = i;
  } catch {
  }
}
function lf(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function kg({ onBack: r }) {
  const i = _.useRef(null), o = _.useRef(null), u = _.useRef(null), c = _.useRef(0), d = _.useRef(new If()), f = _.useRef(null), m = _.useRef(null), k = _.useRef(0), y = _.useRef(new qy()), v = _.useRef(!1), g = _.useRef(!1), j = _.useRef(!1), [S, b] = _.useState(""), [N, w] = _.useState(!1), [I, B] = _.useState("tyhja"), [P, z] = _.useState(!1), [V, X] = _.useState(mg), O = vg[V], [A, K] = _.useState(!1), [W, me] = _.useState(!0), [Te, q] = _.useState(!0), [re, U] = _.useState(!1), [de, ce] = _.useState(!1), [Q, le] = _.useState(!1), [J, T] = _.useState(tk), [E] = _.useState(() => pk()), ee = _.useRef(null), [ke, _e] = _.useState(""), [H, ie] = _.useState(0), [Me, De] = _.useState(0), [ne, ae] = _.useState("");
  function oe(F = !1, he, se) {
    const ue = i.current;
    if (ue)
      for (const fe of [o.current, u.current])
        fe && (!he || fe === he) && d.current.align(ue, fe, F, void 0, se);
  }
  function we() {
    return [
      ["backing", i.current, !0],
      ["guitar", o.current, W],
      ["vocals", u.current, Te]
    ];
  }
  function Ae(F = J, he) {
    if (cn) {
      const se = m.current?.player;
      if (se) for (const [ue, , fe] of we()) se.setLevel(ue, Wl(ue, F, he?.[ue] ?? fe));
      return;
    }
    for (const [se, ue, fe] of we()) {
      if (!ue) continue;
      const je = Wl(se, F, he?.[se] ?? fe);
      if (E === "webaudio" && ee.current?.routed(ue))
        ee.current.setLevel(ue, je);
      else
        try {
          ue.volume = Wl(se, F);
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
    if (F !== V) {
      cn && (k.current++, m.current?.player.release()), f.current = null, ge();
      for (const he of [i.current, o.current, u.current])
        if (he)
          try {
            he.currentTime = 0;
          } catch {
          }
      ie(0), De(0), ae(""), w(!1), b(""), X(F), pg(F);
    }
  }
  function $e(F) {
    if (cn) {
      const ue = m.current?.player, fe = Math.max(0, Math.min(F, Me > 0 ? Me : F));
      ie(fe), ue?.state === "valmis" ? (f.current = null, ue.seek(fe)) : f.current = fe;
      return;
    }
    const he = i.current;
    if (!he || !Number.isFinite(F)) return;
    const se = Math.max(0, Math.min(F, Number.isFinite(he.duration) ? he.duration : F));
    f.current = se, ie(se), of(he, se);
  }
  function Pe(F) {
    const he = f.current;
    if (he === null || F !== i.current || F.seeking) return;
    const se = Number.isFinite(F.duration) ? Math.min(he, F.duration) : he;
    if (se !== he && (f.current = se, ie(se)), Math.abs(F.currentTime - se) < af) return;
    const ue = F.seekable;
    for (let fe = 0; fe < ue.length; fe++)
      if (ue.start(fe) <= se && se <= ue.end(fe)) {
        of(F, se);
        return;
      }
  }
  function Be(F) {
    if (F !== i.current) return;
    const he = f.current;
    if (he === null)
      ie(F.currentTime);
    else if (F.readyState >= 1 && !F.seeking && Math.abs(F.currentTime - he) < af) {
      f.current = null, oe(!0);
      return;
    }
    F.paused || oe();
  }
  function Ge() {
    if (m.current) return m.current;
    try {
      const F = Py({ sampleRate: cg }), he = new su(F, { progressive: dg });
      return he.onStateChange = B, he.onWaitingChange = z, he.onError = (se) => {
        const ue = he.position();
        f.current = ue, K(!1), ie(ue), ae(`Toisto keskeytyi (${se}). Paina Soita uudelleen.`);
      }, he.onEnded = () => {
        K(!1), ie(he.duration);
      }, F.onstatechange = () => {
        F.state === "interrupted" && (j.current = !0), F.state !== "running" && he.playing && (ie(he.pause()), K(!1));
      }, y.current.reset(), v.current = !1, m.current = { context: F, player: he }, j.current = !1, Ae(), he.setLoop(re), sm && (window.__kappaleD1 = { context: F, player: he }), m.current;
    } catch (F) {
      return ae("Web Audio ei ole käytettävissä tässä selaimessa. " + (F instanceof Error ? F.message : "")), w(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const F = m.current;
    m.current = null, F && (F.context.onstatechange = null, F.player.dispose(), F.context.close().catch(() => {
    })), y.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function Je(F, he) {
    g.current = !0, b("Palautetaan ääntä…");
    try {
      const se = await eg(F), ue = se.ok && await tg(() => F.currentTime);
      if (he !== k.current) return !1;
      if (y.current.reset(), ue)
        return v.current = !1, !0;
      if (se.reason?.startsWith("NotAllowedError"))
        return ae("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const fe = f.current ?? m.current?.player.position() ?? 0;
      return Fe(), f.current = fe, ie(fe), B("tyhja"), ae("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, b("");
    }
  }
  function st() {
    const F = m.current?.player, he = f.current ?? (F?.state === "valmis" ? F.position() : H);
    Fe(), f.current = he > 0 ? he : null, ie(he), B("tyhja");
  }
  async function Ot() {
    if (g.current) return;
    b("");
    const F = m.current?.player;
    if (F && (F.state === "ladataan" || F.state === "puretaan")) {
      k.current++, F.cancel();
      return;
    }
    j.current && m.current && !A && st();
    const he = Ge();
    if (!he) return;
    const { context: se, player: ue } = he;
    if (A) {
      ie(ue.pause()), K(!1);
      return;
    }
    const fe = se.state === "running" ? Promise.resolve() : Zy(se);
    ae(""), w(!1);
    const je = ++k.current;
    if (ue.state !== "valmis") {
      const tt = await ue.load({ backing: O.backing, guitar: O.guitar, vocals: O.vocals });
      if (je !== k.current) return;
      if (tt === "virhe") {
        const vt = ue instanceof su ? ue.errorKind : "lataus", Et = vt === "kalibrointi" || vt === "naytetaajuus";
        ae(Et ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ue.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), w(Et);
        return;
      }
      if (tt !== "valmis") return;
      De(ue.duration);
    }
    if (await fe, je !== k.current) return;
    if (j.current) {
      b("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (se.state !== "running") {
      ae(`Ääni ei käynnistynyt (Web Audio: ${se.state}). Paina Soita uudelleen.`);
      return;
    }
    if (v.current || y.current.status() === "stalled") {
      if (!await Je(se, je) || je !== k.current) return;
      if (j.current) {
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
  async function at() {
    if (cn) {
      await Ot();
      return;
    }
    const F = i.current, he = o.current, se = u.current;
    if (!F || !he || !se) return;
    if (A) {
      ge();
      return;
    }
    ae("");
    const ue = f.current ?? F.currentTime;
    if (Number.isFinite(F.duration) && ue >= F.duration - 0.05 && $e(0), Pe(F), E === "webaudio") {
      const Oe = ee.current ??= new yk(), tt = Oe.unlock() && [F, he, se].map((vt) => Oe.route(vt)).every(Boolean);
      _e(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Ae(), he.muted = !W, se.muted = !Te, oe(!0, void 0, rk);
    const fe = ++c.current;
    W || he.pause(), Te || se.pause();
    const je = [F, ...W ? [he] : [], ...Te ? [se] : []];
    if (!$f(je)) {
      ak(je);
      const Oe = await ok(je, sk, () => fe !== c.current);
      if (Oe === "ohitettu" || fe !== c.current) return;
      if (Oe === "virhe") {
        ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (d.current.hold(performance.now() + Mh), await Promise.all(je.map((Oe) => Oe.play())), fe !== c.current) return;
      if (d.current.hold(performance.now() + Mh), oe(), K(!0), E === "webaudio" && ee.current?.routed(F)) {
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
  function Ve(F, he, se) {
    if (!F) return;
    if (F.muted = !he, !he) {
      F.pause();
      return;
    }
    !i.current || !A || (oe(!0, F), F.play().catch(() => ae(se + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function nt(F) {
    me(F), Ae(J, { guitar: F }), Ve(o.current, F, "Kitararaita");
  }
  function _t(F) {
    q(F), Ae(J, { vocals: F }), Ve(u.current, F, "Lauluraita");
  }
  return _.useEffect(() => {
    const F = () => {
      document.hidden && ge();
    };
    return document.addEventListener("visibilitychange", F), () => {
      document.removeEventListener("visibilitychange", F), c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), ee.current?.close(), Fe();
    };
  }, []), _.useEffect(() => {
    if (!cn) return;
    const F = y.current, he = () => {
      F.reset(), document.hidden && m.current && (j.current = !0);
    };
    document.addEventListener("visibilitychange", he);
    const se = fg(), ue = () => {
      se?.state === "interrupted" && m.current && (j.current = !0);
    };
    se?.addEventListener?.("statechange", ue);
    const fe = setInterval(() => {
      const je = m.current;
      if (!je || document.hidden || je.context.state !== "running" || g.current) {
        F.reset();
        return;
      }
      F.sample(je.context.currentTime, performance.now()), !(!je.player.playing || F.status(Yy) !== "stalled") && (v.current = !0, ie(je.player.pause()), K(!1), ae("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(fe), document.removeEventListener("visibilitychange", he), se?.removeEventListener?.("statechange", ue);
    };
  }, []), _.useEffect(() => {
    Ae();
  }, [V]), _.useEffect(() => {
    m.current?.player.setLoop(re);
  }, [re]), _.useEffect(() => {
    if (!cn || !A) return;
    let F = 0, he = "", se = 0;
    const ue = () => {
      const fe = m.current?.player;
      if (fe?.playing) {
        const je = fe.audiblePosition(), Oe = Iu(je, V), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
        (tt !== he || vt - se > 250) && (he = tt, se = vt, ie(je));
      }
      F = requestAnimationFrame(ue);
    };
    return F = requestAnimationFrame(ue), () => cancelAnimationFrame(F);
  }, [A, V]), /* @__PURE__ */ a.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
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
          value: V,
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
          O.label,
          " · ",
          O.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          at();
        }, children: A ? "■ Tauko" : I === "ladataan" || I === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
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
          lf(H),
          " / ",
          lf(Me)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: W,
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
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": E, children: [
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
        N && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          " ",
          /* @__PURE__ */ a.jsx("a", { href: hg(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      S && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: S }),
      cn && P && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(lg, { state: I, read: () => {
        const F = m.current?.player;
        return F instanceof su ? { status: F.downloadStatus, state: F.state } : null;
      } }),
      !cn && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: i,
            src: O.backing,
            preload: "metadata",
            loop: re,
            onLoadedMetadata: (F) => {
              F.currentTarget === i.current && (De(F.currentTarget.duration), Pe(F.currentTarget));
            },
            onProgress: (F) => Pe(F.currentTarget),
            onCanPlay: (F) => Pe(F.currentTarget),
            onTimeUpdate: (F) => Be(F.currentTarget),
            onEnded: (F) => {
              F.currentTarget !== i.current || F.currentTarget.loop || (f.current = null, o.current?.pause(), u.current?.pause(), K(!1), ie(F.currentTarget.duration));
            },
            onPause: (F) => {
              F.currentTarget === i.current && K(!1);
            },
            onError: () => ae(O.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          V + "-backing"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: o,
            src: O.guitar,
            preload: "metadata",
            muted: !W,
            loop: re,
            onLoadedMetadata: () => {
              i.current?.paused && oe(!0);
            },
            onError: () => ae(O.label + ": kitararaita puuttuu tai ei lataudu.")
          },
          V + "-guitar"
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
          V + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: de, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (F) => {
        F.preventDefault(), ce((he) => !he);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(Ny, { version: V, position: H, loop: re, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (F) => {
        F.preventDefault(), le((he) => !he);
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
}, Ga = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), om = (r) => {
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
  const o = r?.rms ?? 0, u = xr(o), c = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${c}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${Ga(Math.max(-60, u), 0)} desibeliä${o >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${Rh(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${Rh(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function gg({ mic: r, frame: i, heard: o, s: u, now: c }) {
  const d = Uf(r.phase, i), f = o && c - o.at < 1500 ? o : null, m = d === "pitch" || d === "untuned" || f ? f ? `Kuulen: ${ze(f.midi, u.flats, !0)} · ${om(f.cents)} senttiä${f.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : d === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : d === "silent" ? "Kuuntelen… soita sävel" : Nu[d];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${d}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ a.jsx(lm, { frame: i, threshold: u.minRms })
  ] });
}
function jg({ mic: r, frame: i, heard: o, accepted: u, now: c, s: d, change: f, devices: m, locked: k, calibrating: y, calibration: v, onTest: g, onStop: j, onCalibrate: S }) {
  const b = _.useId(), N = Uf(r.phase, i), w = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", I = r.phase === "on", B = o && c - o.at < 1500 ? o : null, P = B && (N === "pitch" || N === "untuned"), z = I && (i?.peak ?? 0) >= 0.98, V = r.phase === "error" ? [] : yg(N, d, r.info, z), X = !d.device || m.some((A) => A.deviceId === d.device), O = (A, K) => f({ ...d, [A]: K });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${b}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: d.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${N}`, "data-testid": "mic-state", "data-reading": N, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : Nu[N],
      N === "pitch" && B ? ` ${ze(B.midi, d.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${Cu(r.info)}.` : r.phase === "error" ? r.error : Nu[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    I && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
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
            Ga(Math.max(-60, xr(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: P ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: B ? ze(B.midi, d.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: P ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: B ? `${Ga(B.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: P ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: B ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          om(B.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${B.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, B.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: P ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: B ? `${Math.round(B.clarity * 100)} %` : i?.clarity !== void 0 && N === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(d.clarity * 100)} %` : "–" })
      ] })
    ] }),
    I && u && c - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      ze(u.midi, d.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    V.length > 0 && I && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: V.map((A) => /* @__PURE__ */ a.jsx("li", { children: A }, A)) }),
    r.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      w ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: j, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: d.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      w && I && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: y, onClick: S, children: y ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && r.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${b}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${b}-device`, value: d.device, onChange: (A) => O("device", A.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !X && /* @__PURE__ */ a.jsx("option", { value: d.device, children: "Aiemmin valittu laite" }),
              m.map((A, K) => /* @__PURE__ */ a.jsx("option", { value: A.deviceId, children: A.label || `Äänitulo ${K + 1}` }, A.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-rms`, children: [
              "Äänikynnys · ",
              Ga(xr(d.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: d.minRms, onChange: (A) => O("minRms", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(d.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: d.clarity, onChange: (A) => O("clarity", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-stability`, children: [
              "Vakaa sävel vähintään · ",
              d.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-stability`, type: "range", min: "120", max: "800", step: "20", value: d.stability, onChange: (A) => O("stability", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-cents`, children: [
              "Vireen toleranssi · ±",
              d.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-cents`, type: "range", min: "10", max: "45", step: "1", value: d.cents, onChange: (A) => O("cents", Number(A.target.value)) })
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
function xg(r, i) {
  const o = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = r, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function wg({ notice: r, label: i, file: o, actions: u, unknownRemoval: c, disabled: d = !1, changed: f }) {
  const { kept: m, ambiguous: k, unknown: y } = r, v = m.filter((w) => w.reason !== "tuntematon").length, g = m.length - v;
  if (!m.length && !k && !y) return null;
  const j = async () => xg(o, await u.exportEvidence()), S = Sv(r), b = async () => {
    const I = [v === 1 ? "tallessa oleva eriävä kopio" : v > 1 ? `${v} tallessa olevaa eriävää kopiota` : "", k ? `epäselvän tallennuksen merkintä (revisio ${k.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${i}: poistetaanko ${I}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await u.forget(S), f?.());
  }, N = async () => {
    const w = y?.where === "peili" ? "yhteensopivuuskopion" : "tallenteen";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${w} (${i})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${c} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await u.replace?.(), f?.());
  };
  return /* @__PURE__ */ a.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    y && /* @__PURE__ */ a.jsxs("p", { children: [
      y.where === "peili" ? `${i}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${i}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    v > 0 && /* @__PURE__ */ a.jsxs("p", { children: [
      i,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      v,
      " kpl, enintään 3 uusinta säilyy)."
    ] }),
    g > 0 && /* @__PURE__ */ a.jsxs("p", { "data-testid": "unknown-copies", children: [
      i,
      ": tallessa on ",
      g === 1 ? "tuntemattoman tallennusversion kopio" : `${g} tuntemattoman tallennusversion kopiota`,
      ". Sen on voinut kirjoittaa esimerkiksi uudempi sivuversio. Sitä ei yhdistetty tietoihisi, eikä painike Poista eriävät kopiot poista sitä. ",
      c,
      " Kaikkia kopioita säilyy yhteensä enintään kolme uusinta. Lataa kopio, jos haluat säilyttää sen."
    ] }),
    k && /* @__PURE__ */ a.jsxs("p", { children: [
      i,
      ": aiemman sivuversion keskeneräinen tallennus (revisio ",
      k.revision,
      ") jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu."
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        j();
      }, children: "Lataa eriävät kopiot" }),
      y && u.replace && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: d, onClick: () => {
        N();
      }, children: y.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (v > 0 || k) && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: d, onClick: () => {
        b();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
const Sg = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Oi[r.mode === "caged" ? "maj" : r.chord].tones, uf = (r, i) => Sg(r).find(([o]) => o === i)?.[1], um = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Eg = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function Ng(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Cg(r, i, o, u, c) {
  return i.choices === "degree" ? `Oikein! ${ms(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : um(r) ? `Oikein! ${i.degree}. aste on ${ms(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${ze(i.reference, r.flats, !0)} → ${i.name} on ${ps[i.interval]} ${Eg(i)}.` : r.mode === "notes" ? o === "board" && c ? `Oikein! ${ze(c.midi, r.flats)} on ${hf[c.string]}: ${$i(c.fret)}.` : `Oikein! Soitit sävelen ${ze(u, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Tg(r, i, o, u, c) {
  if (o === "note") return `Ei ${ze(u, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${uf(r, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const d = Ye(c.midi) === Ye(i.midi);
  if (r.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${tn[c.string]}-kieli. Etsi sävel ${Mu[i.position.string]}.` : d ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(c.midi, r.flats)}. Etsi ${i.name}.`;
  if (um(r)) {
    const f = Ye(c.midi - r.root), m = uf(r, f), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? d && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : d ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${ms(r.root, f, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(c.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return d ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(c.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function bg(r, i, o) {
  const u = ze(o, r.flats, !0);
  return Ye(o) === Ye(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function cm(r, i = !1) {
  const o = r.split(":"), u = (f) => Number(o[f]), c = (...f) => f.every((m) => Number.isInteger(u(m))), d = (f, m) => tn[f] ? `${tn[f]}-kieli, ${$i(m)}` : null;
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
      const f = o[2];
      if (!c(1, 3) || !Oi[f]) return null;
      const m = Oi[f].tones.find(([k]) => k === u(3))?.[1];
      return m ? `${ff(u(1), f)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const f = Ke.SCALES[o[2]];
      if (!c(1) || !f) return null;
      const m = `${hi(u(1))}-${f.name}`;
      if (o.length === 5 && c(3)) {
        const k = Ke.scaleNotes(f).find(([y]) => y === u(3))?.[1];
        return k ? `${m}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && d(u(3), u(4)) ? `${m}: ${d(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const f = `${hi(u(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && c(3)) {
        const m = Oi.maj.tones.find(([k]) => k === u(3))?.[1];
        return m ? `${f}: ${m}. aste` : null;
      }
      return c(3, 4) && d(u(3), u(4)) ? `${f}: ${d(u(3), u(4))}` : null;
    }
    default:
      return null;
  }
}
function cf(r) {
  return Object.entries(r).flatMap(([i, o]) => {
    const [u, c, d, ...f] = i.split(":");
    return !f.length || !["solo", "guided"].includes(d) ? [] : [{ key: i, input: u, check: c, guided: d === "guided", item: f.join(":"), mode: f[0], stat: o }];
  });
}
const Tu = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Mg = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function _g(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${vr(r.mode)}${r.hints ? ` · ${eo[r.hints].title}` : ""} · ${i} · keskimäärin ${Tu(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
const Ag = "Kitaraharjoittelijassa kopio poistuu, kun poistat harjoitustulokset. Se poistuu myös, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta.", Pg = {
  poistettu: "Harjoitustulokset poistettu.",
  "peili-odottaa": "Harjoitustulokset poistettiin selaintietokannasta, mutta selaimen yhteensopivuuskopiota ei voitu vielä päivittää. Vanhempi sivuversio voi näyttää poistetut tulokset, kunnes päivitys onnistuu. Valitse Tarkista selaintallennus uudelleen.",
  "ei-poistettu": "Tuloksia ei poistettu, koska selaintallennusta ei voitu lukea tai vahvistaa. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.",
  epavarma: "Nollausta ei voitu vahvistaa, eikä selaimesta voitu tarkistaa, poistettiinko tulokset. Näkyvät tiedot voivat olla vanhentuneita. Valitse Tarkista selaintallennus uudelleen ja yritä sitten nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta."
};
function dm(r, i) {
  const o = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = r, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function hm({ store: r, warning: i = !1 }) {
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
function Lg({ store: r, s: i, locked: o, changed: u }) {
  const [c, d] = _.useState(""), [f, m] = _.useState(!1), k = _.useRef(null), { recent: y, sessions: v, stats: g } = r.data, j = Fi(i), S = wf(i), b = [...new Set(y.map((P) => P.mode))].map((P) => {
    const z = y.filter((V) => V.mode === P);
    return { mode: P, ...fu(z), last: Math.max(...z.map((V) => V.at)) };
  }).sort((P, z) => z.last - P.last), N = cf(g).filter((P) => !P.guided && P.mode === i.mode && P.input === j && P.check === S && P.stat.attempts >= 3).map((P) => ({ ...P, score: Pu(P.stat), text: cm(P.item, i.flats) })).filter((P) => P.text && P.score < 0.8).sort((P, z) => P.score - z.score).slice(0, 5), w = cf(g).reduce((P, z) => P + z.stat.attempts, 0);
  async function I(P) {
    if (P)
      try {
        const z = await P.text();
        if (w && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await r.restore(z), d(r.warning ? "" : "Varmuuskopio palautettu."), m(!1), u();
      } catch {
        d("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio."), m(!0);
      } finally {
        k.current && (k.current.value = "");
      }
  }
  async function B() {
    const { kept: P, ambiguous: z } = r.evidence, V = P.filter((A) => A.reason === "tuntematon").length, X = [
      P.length > V || z ? " Myös tallessa olevat eriävät kopiot poistetaan." : "",
      V ? ` Myös ${V === 1 ? "tallessa oleva tuntemattoman tallennusversion kopio poistetaan" : `${V} tallessa olevaa tuntemattoman tallennusversion kopiota poistetaan`}. Sen on voinut kirjoittaa uudempi sivuversio.` : "",
      P.length || z ? " Jos haluat säilyttää kopiot, valitse Peruuta ja lataa ne ensin painikkeella Lataa eriävät kopiot." : ""
    ].join("");
    if (!window.confirm(`Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät.${X} Tätä ei voi perua.`)) return;
    const O = await r.clearProgress();
    d(Pg[O]), m(O !== "poistettu"), u();
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    w === 0 ? /* @__PURE__ */ a.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        w,
        " vastattua kysymystä · ",
        v.length,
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
        /* @__PURE__ */ a.jsx("tbody", { children: b.map((P) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: vr(P.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: P.count }),
          /* @__PURE__ */ a.jsx("td", { children: P.solo ? `${P.soloFirst}/${P.solo} · ${Math.round(P.soloFirst / P.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: P.guided }),
          /* @__PURE__ */ a.jsx("td", { children: Tu(P.ms / P.count) })
        ] }, P.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    N.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        vr(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: N.map((P) => /* @__PURE__ */ a.jsxs("li", { children: [
        P.text,
        " · viime aikoina ",
        Math.round(ks(P.stat) * 100),
        " % heti oikein · ",
        Tu(ys(P.stat))
      ] }, P.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: w ? `Harjoituksessa ${vr(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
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
      /* @__PURE__ */ a.jsx(Dv, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: g, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      v.length ? /* @__PURE__ */ a.jsx("ul", { children: v.slice(-10).reverse().map((P) => /* @__PURE__ */ a.jsx("li", { children: _g(P) }, P.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: r.loading, onClick: () => dm("musiikin-kartta-harjoittelu.json", r.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => k.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: k, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (P) => {
          I(P.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !w, onClick: B, children: "Poista harjoitustulokset" })
      ] }),
      c && /* @__PURE__ */ a.jsx("p", { role: "status", className: f ? "error" : void 0, "data-testid": "progress-note", children: c })
    ] }),
    /* @__PURE__ */ a.jsx(
      wg,
      {
        notice: r.evidence,
        label: "Kitaraharjoittelija",
        file: "musiikin-kartta-eriavat-kopiot.json",
        disabled: o,
        unknownRemoval: Ag,
        changed: u,
        actions: {
          exportEvidence: () => r.evidenceExport(),
          forget: (P) => r.forgetEvidence(P),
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
    /* @__PURE__ */ a.jsx(hm, { store: r })
  ] });
}
function Rg() {
  try {
    return new xh(localStorage, navigator.locks);
  } catch {
    return new xh();
  }
}
const df = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), Og = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", $g = [0, 2, 4, 5, 7, 9, 11];
function Ig(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Fg() {
  const [r] = _.useState(Rg), [i, o] = _.useState(() => yh(location.search, r.data.settings)), [, u] = _.useReducer((R) => R + 1, 0);
  _.useEffect(() => {
    let R = !0;
    const pe = r.subscribe(u);
    return r.ready.then(() => {
      R && o(yh(location.search, r.data.settings));
    }), () => {
      R = !1, pe();
    };
  }, [r]);
  const c = _.useRef(null), d = _.useRef(new Kk()), f = _.useRef(new Ss()), m = _.useRef(0), k = _.useRef(), y = _.useRef(), v = _.useRef(null), g = _.useRef(0), j = _.useRef(null), S = _.useRef(i);
  S.current = i;
  const [b, N] = _.useState({ phase: "off", purpose: "none" }), w = _.useRef(b), I = (R) => {
    w.current = R, N(R);
  }, [B, P] = _.useState(null), [z, V] = _.useState(null), [X, O] = _.useState(null), [A, K] = _.useState(0), [W, me] = _.useState([]), [Te, q] = _.useState(!1), [re, U] = _.useState(!1), [de, ce] = _.useState(""), [Q, le] = _.useState("info"), [J, T] = _.useState(""), [E, ee] = _.useState(0), [ke, _e] = _.useState([]), [H, ie] = _.useState([]), [Me, De] = _.useState(null), [ne, ae] = _.useState(!1), [oe, we] = _.useState(""), [Ae, ye] = _.useState(""), [ge, Se] = _.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : qf(R.get("kappale")) ? "songs" : Jv(R.get("polku"));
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
    Tk().then(me).catch(() => {
    });
  };
  function st() {
    clearTimeout(y.current), v.current = null, ae(!1);
  }
  function Ot() {
    P(null), V(null), O(null);
  }
  function at() {
    d.current.stop(), st(), I({ phase: "off", purpose: "none" }), Ot();
  }
  async function Ve(R) {
    if (d.current.active && w.current.phase === "on")
      return st(), I({ ...w.current, purpose: R }), d.current.rearm(), !0;
    I({ phase: "requesting", purpose: R }), Ot();
    try {
      const pe = await d.current.start(S.current.device, {
        ...df(S.current),
        onFrame: (qe) => he.current.frame(qe),
        onStableNote: (qe) => he.current.stable(qe)
      }, () => he.current.lost());
      return pe ? (I({ phase: "on", purpose: R, info: pe }), Je(), !0) : !1;
    } catch (pe) {
      return I({ phase: "error", purpose: "none", error: Vk(pe) }), !1;
    }
  }
  function nt(R) {
    v.current?.push(R.rms);
    const pe = performance.now();
    pe - g.current < 66 || (g.current = pe, P(R), K(pe), R.midi !== void 0 && R.frequency !== void 0 && V({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: pe }));
  }
  function _t(R) {
    w.current.purpose === "test" ? O(R) : w.current.purpose === "round" && Bt(R.midi, "mic", void 0, R.heldMs);
  }
  function F() {
    const R = w.current.purpose === "round";
    st(), Ot(), I({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const pe = c.current;
    R && pe && ["active", "feedback", "paused"].includes(pe.phase) && (Oe(), U(!1), pe.pause(), T("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const he = _.useRef({ frame: nt, stable: _t, lost: F });
  he.current = { frame: nt, stable: _t, lost: F };
  function se(R) {
    const pe = vs(R), qe = pe.device !== S.current.device;
    r.settings(pe, S.current), S.current = pe, o(pe), T(""), d.current.active && (qe && w.current.purpose === "test" ? (at(), Ve("test")) : d.current.setOptions(df(pe)));
  }
  function ue(R) {
    ye(""), c.current = null, Pe(!1), Se(R);
  }
  function fe() {
    we(""), Ve("test");
  }
  function je() {
    w.current.phase !== "on" || w.current.purpose !== "test" || (st(), v.current = [], ae(!0), we("Mitataan taustakohinaa kolme sekuntia. Älä soita."), y.current = setTimeout(() => {
      const R = v.current ?? [];
      if (st(), R.length < 10) {
        we("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: pe, noise: qe, loud: xt } = Uk(R);
      se({ ...S.current, minRms: pe }), we(`Taustakohina on ${Math.round(xr(qe))} dB ja äänikynnys nyt ${Math.round(xr(pe))} dB. ${xt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    m.current++, clearTimeout(k.current), f.current.stop();
  }
  function tt(R, pe) {
    const qe = [...R.results], xt = Date.now();
    return (rt, Nt) => {
      const Un = Nt && new Set(Nt.map((Vi) => Vi.id)), gt = qe.filter((Vi) => Vi.at > (rt ?? -1) && (!Un || Un.has(Vi.id)));
      if (!gt.length) return null;
      const gi = fu(gt);
      return {
        id: R.id,
        mode: R.settings.mode,
        count: gi.count,
        first: gi.first,
        ms: gi.ms,
        solo: gi.solo,
        soloFirst: gi.soloFirst,
        hints: R.settings.hints,
        at: xt,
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
      await f.current.play(R.question.sound);
    } catch {
      pe === m.current && T("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    pe !== m.current || c.current !== R || (R.resume(), d.current.resume(), U(!1), ce(""), u());
  }
  async function Et(R) {
    _e([]), ie([]), De(null), T(""), ee(R.hintLevel), d.current.rearm(), le("info"), ce(""), u(), R.question?.sound.length && await vt(R);
  }
  async function Tn() {
    const R = S.current, pe = du(R);
    if (pe) {
      T(pe);
      return;
    }
    Oe();
    const qe = m.current;
    if (T(""), we(""), ye(""), Oa(R)) {
      q(!0);
      const rt = await Ve("round");
      if (qe !== m.current) return;
      if (q(!1), !rt) {
        T("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else w.current.phase !== "off" && at();
    const xt = new Yv(
      R,
      () => r.data.stats,
      (rt) => {
        r.record(rt, tt(xt, !1));
      }
    );
    try {
      xt.start();
    } catch (rt) {
      w.current.purpose === "round" && at(), T(rt instanceof Error ? rt.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = xt, requestAnimationFrame(() => j.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Et(xt);
  }
  function nn() {
    Oe(), q(!1), at();
  }
  function Bt(R, pe, qe, xt = 0) {
    const rt = c.current, Nt = rt?.question;
    if (!rt || !Nt || rt.phase !== "active") return;
    const Un = rt.answer(R, pe, qe, xt);
    if (Un !== "ignored") {
      if (Un === "candidate")
        De(R), le("bad"), ce(bg(rt.settings, Nt, R));
      else if (Un === "wrong")
        qe ? _e((gt) => [...gt, qe]) : ie((gt) => [...gt, R]), le("bad"), ce(Tg(rt.settings, Nt, pe, R, qe));
      else if (De(null), le("good"), ce(Cg(rt.settings, Nt, pe, R, qe)), rt.settings.advance) {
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
    Oe(), U(!1), q(!1), (w.current.purpose === "round" || w.current.phase === "requesting") && at();
    const pe = c.current, qe = m.current;
    pe?.stop(), De(null), ee(0), _e([]), ie([]), T("");
    const xt = () => {
      qe === m.current && (ye(R ? "complete" : "stopped"), le("info"), ce(""), u());
    }, rt = pe && r.session(tt(pe, R));
    rt ? rt.then(xt) : xt();
  }
  function Er() {
    const R = c.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    Oe(), U(!1), R.pause();
    const pe = w.current.purpose === "round";
    pe && at(), le("info"), ce(`Harjoitus on tauolla.${pe ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function Es() {
    const R = c.current;
    if (!R || R.phase !== "paused" || re) return;
    Oe();
    const pe = m.current;
    if (T(""), Oa(R.settings)) {
      q(!0);
      const qe = await Ve("round");
      if (pe !== m.current) return;
      if (q(!1), !qe) {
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
  const ki = _.useRef({ hidden: () => {
  }, restored: () => {
  } });
  ki.current = {
    hidden: () => {
      const R = c.current;
      R && ["active", "feedback"].includes(R.phase) || re ? Er() : w.current.phase !== "off" && w.current.phase !== "error" && (Oe(), q(!1), at());
    },
    restored: () => {
      q(!1), U(!1), I({ phase: "off", purpose: "none" }), Ot(), u();
    }
  }, _.useEffect(() => {
    Je();
    const R = () => Je();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const pe = () => {
      m.current++, clearTimeout(k.current), clearTimeout(y.current), d.current.stop(), f.current.stop(), zk(), c.current?.pause();
    }, qe = () => {
      document.hidden && ki.current.hidden();
    }, xt = (rt) => {
      rt.persisted && ki.current.restored();
    };
    return document.addEventListener("visibilitychange", qe), window.addEventListener("pagehide", pe), window.addEventListener("pageshow", xt), () => {
      pe(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", qe), window.removeEventListener("pagehide", pe), window.removeEventListener("pageshow", xt);
    };
  }, []);
  const Bi = _.useRef(null), yi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${re}`;
  _.useEffect(() => {
    const R = c.current, pe = j.current, qe = document.activeElement;
    !R || !pe || !(qe === document.body || pe.contains(qe)) || (R.phase === "feedback" ? Bi.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !re && (qe === document.body || qe === Bi.current) && pe.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [yi]);
  const He = c.current, it = !!He && ["active", "paused", "feedback"].includes(He.phase), lt = it ? He.settings : i, kt = it ? He.question : void 0, Ut = !!kt && !!He?.answered, hn = it && He.phase === "paused" && !re && !Ut, zn = it && He.phase === "active" && !re, Cr = it ? null : du(i), Tr = it || Te || r.loading, Ns = Di(lt), Mn = zv(lt), Vn = kt && !Ut ? E : 0, zi = kt ? Qv(lt, kt, Ut ? 2 : Vn) : { marks: [], text: "" }, Cs = [...new Map([...zi.marks, ...Ut ? [] : ke.map((R) => ({ ...R, label: ze(R.midi, lt.flats), kind: "wrong" }))].map((R) => [Ze(R), R])).values()], Ts = it && Oa(lt), bs = !!kt && !hn && (kt.choices === "position" || Cs.length > 0), At = He ? fu(He.results) : null, Ms = !He || lt.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", _s = He && !it ? He.results.filter((R) => R.errors > 0 || R.hint) : [], [io, ht] = Ig(lt), Kn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
    /* @__PURE__ */ a.jsx(qv, { onSelect: ue })
  ] }) : !it && ge === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(ay, { onBack: Fe })
  ] }) : !it && ge === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    $e ? /* @__PURE__ */ a.jsx(oy, { onBack: Ge }) : /* @__PURE__ */ a.jsx(Zv, { onBack: Fe, onNotes: Be })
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
      ht,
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
      Nh(lt)
    ] }) : ge === "legacy" ? /* @__PURE__ */ a.jsx(Ch, { s: i, change: se, locked: Tr, problem: Cr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(Ch, { s: i, change: se, locked: Tr, problem: Cr })
    ] }),
    !it && (ge === "legacy" || Oa(i)) && /* @__PURE__ */ a.jsx(
      jg,
      {
        mic: b,
        frame: B,
        heard: z,
        accepted: X,
        now: A,
        s: i,
        change: se,
        devices: W,
        locked: Te || r.loading,
        calibrating: ne,
        calibration: oe,
        onTest: fe,
        onStop: at,
        onCalibrate: je
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: j, onClickCapture: (R) => {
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
              /* @__PURE__ */ a.jsx("dd", { children: Og(At.ms / At.count) })
            ] })
          ] }),
          At.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          _s.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(_s.map((R) => cm(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: Nh(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Te ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: nn, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: r.loading || !!Cr, onClick: () => {
          Tn();
        }, children: r.loading ? "Tarkistetaan selaintallennus…" : He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      it && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: hn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: hn ? "Kysymys palaa näkyviin, kun jatkat." : re ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Ng(lt, kt) }),
        He.hintLevel > 0 && !Ut && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: lt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        Ts && /* @__PURE__ */ a.jsx(gg, { mic: b, frame: B, heard: z, s: lt, now: A }),
        kt.choices === "note" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (lt.accidentals ? Array.from({ length: 12 }, (R, pe) => pe) : $g).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.midi % 12 ? "right" : "", disabled: !zn || H.includes(R), onClick: () => Bt(R, "note"), children: ze(R, lt.flats) }, R)) }),
        kt.choices === "degree" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (lt.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[lt.scale]) : Oi[lt.chord].tones).map(([R, pe]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.interval ? "right" : "", disabled: !zn || H.includes(R), onClick: () => Bt(R, "degree"), children: pe }, R)) }),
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
        !Ut && !hn && Vn > 0 && zi.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: zi.text }),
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
        /* @__PURE__ */ a.jsx(hm, { store: r, warning: !0 }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: At?.count ? `Vastattu ${At.count} · itsenäisesti heti oikein ${At.soloFirst}/${At.solo}${At.guided ? ` · vihjeen kanssa ${At.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !it && J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J })
    ] }),
    !it && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Ke.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: Tv(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(Lg, { store: r, s: i, locked: Tr, changed: () => {
        const R = vs(r.data.settings);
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
rv.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(Fg, {}));
//# sourceMappingURL=app.js.map
