function qp(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Fl = { exports: {} }, or = {}, Dl = { exports: {} }, Ue = {};
var uh;
function Zp() {
  if (uh) return Ue;
  uh = 1;
  var s = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), f = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), p = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function j(b) {
    return b === null || typeof b != "object" ? null : (b = g && b[g] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var w = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, M = Object.assign, N = {};
  function S(b, E, ee) {
    this.props = b, this.context = E, this.refs = N, this.updater = ee || w;
  }
  S.prototype.isReactComponent = {}, S.prototype.setState = function(b, E) {
    if (typeof b != "object" && typeof b != "function" && b != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, b, E, "setState");
  }, S.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function $() {
  }
  $.prototype = S.prototype;
  function D(b, E, ee) {
    this.props = b, this.context = E, this.refs = N, this.updater = ee || w;
  }
  var K = D.prototype = new $();
  K.constructor = D, M(K, S.prototype), K.isPureReactComponent = !0;
  var z = Array.isArray, V = Object.prototype.hasOwnProperty, X = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function C(b, E, ee) {
    var ke, _e = {}, H = null, ie = null;
    if (E != null) for (ke in E.ref !== void 0 && (ie = E.ref), E.key !== void 0 && (H = "" + E.key), E) V.call(E, ke) && !O.hasOwnProperty(ke) && (_e[ke] = E[ke]);
    var Me = arguments.length - 2;
    if (Me === 1) _e.children = ee;
    else if (1 < Me) {
      for (var De = Array(Me), ne = 0; ne < Me; ne++) De[ne] = arguments[ne + 2];
      _e.children = De;
    }
    if (b && b.defaultProps) for (ke in Me = b.defaultProps, Me) _e[ke] === void 0 && (_e[ke] = Me[ke]);
    return { $$typeof: s, type: b, key: H, ref: ie, props: _e, _owner: X.current };
  }
  function B(b, E) {
    return { $$typeof: s, type: b.type, key: E, ref: b.ref, props: b.props, _owner: b._owner };
  }
  function W(b) {
    return typeof b == "object" && b !== null && b.$$typeof === s;
  }
  function me(b) {
    var E = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function(ee) {
      return E[ee];
    });
  }
  var Te = /\/+/g;
  function q(b, E) {
    return typeof b == "object" && b !== null && b.key != null ? me("" + b.key) : E.toString(36);
  }
  function se(b, E, ee, ke, _e) {
    var H = typeof b;
    (H === "undefined" || H === "boolean") && (b = null);
    var ie = !1;
    if (b === null) ie = !0;
    else switch (H) {
      case "string":
      case "number":
        ie = !0;
        break;
      case "object":
        switch (b.$$typeof) {
          case s:
          case i:
            ie = !0;
        }
    }
    if (ie) return ie = b, _e = _e(ie), b = ke === "" ? "." + q(ie, 0) : ke, z(_e) ? (ee = "", b != null && (ee = b.replace(Te, "$&/") + "/"), se(_e, E, ee, "", function(ne) {
      return ne;
    })) : _e != null && (W(_e) && (_e = B(_e, ee + (!_e.key || ie && ie.key === _e.key ? "" : ("" + _e.key).replace(Te, "$&/") + "/") + b)), E.push(_e)), 1;
    if (ie = 0, ke = ke === "" ? "." : ke + ":", z(b)) for (var Me = 0; Me < b.length; Me++) {
      H = b[Me];
      var De = ke + q(H, Me);
      ie += se(H, E, ee, De, _e);
    }
    else if (De = j(b), typeof De == "function") for (b = De.call(b), Me = 0; !(H = b.next()).done; ) H = H.value, De = ke + q(H, Me++), ie += se(H, E, ee, De, _e);
    else if (H === "object") throw E = String(b), Error("Objects are not valid as a React child (found: " + (E === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : E) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function U(b, E, ee) {
    if (b == null) return b;
    var ke = [], _e = 0;
    return se(b, ke, "", "", function(H) {
      return E.call(ee, H, _e++);
    }), ke;
  }
  function de(b) {
    if (b._status === -1) {
      var E = b._result;
      E = E(), E.then(function(ee) {
        (b._status === 0 || b._status === -1) && (b._status = 1, b._result = ee);
      }, function(ee) {
        (b._status === 0 || b._status === -1) && (b._status = 2, b._result = ee);
      }), b._status === -1 && (b._status = 0, b._result = E);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var ce = { current: null }, Q = { transition: null }, le = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: Q, ReactCurrentOwner: X };
  function J() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ue.Children = { map: U, forEach: function(b, E, ee) {
    U(b, function() {
      E.apply(this, arguments);
    }, ee);
  }, count: function(b) {
    var E = 0;
    return U(b, function() {
      E++;
    }), E;
  }, toArray: function(b) {
    return U(b, function(E) {
      return E;
    }) || [];
  }, only: function(b) {
    if (!W(b)) throw Error("React.Children.only expected to receive a single React element child.");
    return b;
  } }, Ue.Component = S, Ue.Fragment = o, Ue.Profiler = c, Ue.PureComponent = D, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Ue.act = J, Ue.cloneElement = function(b, E, ee) {
    if (b == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + b + ".");
    var ke = M({}, b.props), _e = b.key, H = b.ref, ie = b._owner;
    if (E != null) {
      if (E.ref !== void 0 && (H = E.ref, ie = X.current), E.key !== void 0 && (_e = "" + E.key), b.type && b.type.defaultProps) var Me = b.type.defaultProps;
      for (De in E) V.call(E, De) && !O.hasOwnProperty(De) && (ke[De] = E[De] === void 0 && Me !== void 0 ? Me[De] : E[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) ke.children = ee;
    else if (1 < De) {
      Me = Array(De);
      for (var ne = 0; ne < De; ne++) Me[ne] = arguments[ne + 2];
      ke.children = Me;
    }
    return { $$typeof: s, type: b.type, key: _e, ref: H, props: ke, _owner: ie };
  }, Ue.createContext = function(b) {
    return b = { $$typeof: f, _currentValue: b, _currentValue2: b, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, b.Provider = { $$typeof: d, _context: b }, b.Consumer = b;
  }, Ue.createElement = C, Ue.createFactory = function(b) {
    var E = C.bind(null, b);
    return E.type = b, E;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(b) {
    return { $$typeof: m, render: b };
  }, Ue.isValidElement = W, Ue.lazy = function(b) {
    return { $$typeof: p, _payload: { _status: -1, _result: b }, _init: de };
  }, Ue.memo = function(b, E) {
    return { $$typeof: y, type: b, compare: E === void 0 ? null : E };
  }, Ue.startTransition = function(b) {
    var E = Q.transition;
    Q.transition = {};
    try {
      b();
    } finally {
      Q.transition = E;
    }
  }, Ue.unstable_act = J, Ue.useCallback = function(b, E) {
    return ce.current.useCallback(b, E);
  }, Ue.useContext = function(b) {
    return ce.current.useContext(b);
  }, Ue.useDebugValue = function() {
  }, Ue.useDeferredValue = function(b) {
    return ce.current.useDeferredValue(b);
  }, Ue.useEffect = function(b, E) {
    return ce.current.useEffect(b, E);
  }, Ue.useId = function() {
    return ce.current.useId();
  }, Ue.useImperativeHandle = function(b, E, ee) {
    return ce.current.useImperativeHandle(b, E, ee);
  }, Ue.useInsertionEffect = function(b, E) {
    return ce.current.useInsertionEffect(b, E);
  }, Ue.useLayoutEffect = function(b, E) {
    return ce.current.useLayoutEffect(b, E);
  }, Ue.useMemo = function(b, E) {
    return ce.current.useMemo(b, E);
  }, Ue.useReducer = function(b, E, ee) {
    return ce.current.useReducer(b, E, ee);
  }, Ue.useRef = function(b) {
    return ce.current.useRef(b);
  }, Ue.useState = function(b) {
    return ce.current.useState(b);
  }, Ue.useSyncExternalStore = function(b, E, ee) {
    return ce.current.useSyncExternalStore(b, E, ee);
  }, Ue.useTransition = function() {
    return ce.current.useTransition();
  }, Ue.version = "18.3.1", Ue;
}
var ch;
function Mu() {
  return ch || (ch = 1, Dl.exports = Zp()), Dl.exports;
}
var dh;
function ev() {
  if (dh) return or;
  dh = 1;
  var s = Mu(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(m, k, y) {
    var p, g = {}, j = null, w = null;
    y !== void 0 && (j = "" + y), k.key !== void 0 && (j = "" + k.key), k.ref !== void 0 && (w = k.ref);
    for (p in k) u.call(k, p) && !d.hasOwnProperty(p) && (g[p] = k[p]);
    if (m && m.defaultProps) for (p in k = m.defaultProps, k) g[p] === void 0 && (g[p] = k[p]);
    return { $$typeof: i, type: m, key: j, ref: w, props: g, _owner: c.current };
  }
  return or.Fragment = o, or.jsx = f, or.jsxs = f, or;
}
var hh;
function tv() {
  return hh || (hh = 1, Fl.exports = ev()), Fl.exports;
}
var a = tv(), A = Mu(), Ra = {}, Bl = { exports: {} }, Jt = {}, zl = { exports: {} }, Vl = {};
var fh;
function nv() {
  return fh || (fh = 1, (function(s) {
    function i(Q, le) {
      var J = Q.length;
      Q.push(le);
      e: for (; 0 < J; ) {
        var b = J - 1 >>> 1, E = Q[b];
        if (0 < c(E, le)) Q[b] = le, Q[J] = E, J = b;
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
        e: for (var b = 0, E = Q.length, ee = E >>> 1; b < ee; ) {
          var ke = 2 * (b + 1) - 1, _e = Q[ke], H = ke + 1, ie = Q[H];
          if (0 > c(_e, J)) H < E && 0 > c(ie, _e) ? (Q[b] = ie, Q[H] = J, b = H) : (Q[b] = _e, Q[ke] = J, b = ke);
          else if (H < E && 0 > c(ie, J)) Q[b] = ie, Q[H] = J, b = H;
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
      s.unstable_now = function() {
        return d.now();
      };
    } else {
      var f = Date, m = f.now();
      s.unstable_now = function() {
        return f.now() - m;
      };
    }
    var k = [], y = [], p = 1, g = null, j = 3, w = !1, M = !1, N = !1, S = typeof setTimeout == "function" ? setTimeout : null, $ = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function K(Q) {
      for (var le = o(y); le !== null; ) {
        if (le.callback === null) u(y);
        else if (le.startTime <= Q) u(y), le.sortIndex = le.expirationTime, i(k, le);
        else break;
        le = o(y);
      }
    }
    function z(Q) {
      if (N = !1, K(Q), !M) if (o(k) !== null) M = !0, de(V);
      else {
        var le = o(y);
        le !== null && ce(z, le.startTime - Q);
      }
    }
    function V(Q, le) {
      M = !1, N && (N = !1, $(C), C = -1), w = !0;
      var J = j;
      try {
        for (K(le), g = o(k); g !== null && (!(g.expirationTime > le) || Q && !me()); ) {
          var b = g.callback;
          if (typeof b == "function") {
            g.callback = null, j = g.priorityLevel;
            var E = b(g.expirationTime <= le);
            le = s.unstable_now(), typeof E == "function" ? g.callback = E : g === o(k) && u(k), K(le);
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
        g = null, j = J, w = !1;
      }
    }
    var X = !1, O = null, C = -1, B = 5, W = -1;
    function me() {
      return !(s.unstable_now() - W < B);
    }
    function Te() {
      if (O !== null) {
        var Q = s.unstable_now();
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
    if (typeof D == "function") q = function() {
      D(Te);
    };
    else if (typeof MessageChannel < "u") {
      var se = new MessageChannel(), U = se.port2;
      se.port1.onmessage = Te, q = function() {
        U.postMessage(null);
      };
    } else q = function() {
      S(Te, 0);
    };
    function de(Q) {
      O = Q, X || (X = !0, q());
    }
    function ce(Q, le) {
      C = S(function() {
        Q(s.unstable_now());
      }, le);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, s.unstable_continueExecution = function() {
      M || w || (M = !0, de(V));
    }, s.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : B = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, s.unstable_getFirstCallbackNode = function() {
      return o(k);
    }, s.unstable_next = function(Q) {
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
    }, s.unstable_pauseExecution = function() {
    }, s.unstable_requestPaint = function() {
    }, s.unstable_runWithPriority = function(Q, le) {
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
    }, s.unstable_scheduleCallback = function(Q, le, J) {
      var b = s.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? b + J : b) : J = b, Q) {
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
      return E = J + E, Q = { id: p++, callback: le, priorityLevel: Q, startTime: J, expirationTime: E, sortIndex: -1 }, J > b ? (Q.sortIndex = J, i(y, Q), o(k) === null && Q === o(y) && (N ? ($(C), C = -1) : N = !0, ce(z, J - b))) : (Q.sortIndex = E, i(k, Q), M || w || (M = !0, de(V))), Q;
    }, s.unstable_shouldYield = me, s.unstable_wrapCallback = function(Q) {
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
var mh;
function iv() {
  return mh || (mh = 1, zl.exports = nv()), zl.exports;
}
var ph;
function sv() {
  if (ph) return Jt;
  ph = 1;
  var s = Mu(), i = iv();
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
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, p = {}, g = {};
  function j(e) {
    return k.call(g, e) ? !0 : k.call(p, e) ? !1 : y.test(e) ? g[e] = !0 : (p[e] = !0, !1);
  }
  function w(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function M(e, t, n, r) {
    if (t === null || typeof t > "u" || w(e, t, n, r)) return !0;
    if (r) return !1;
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
  function N(e, t, n, r, l, h, v) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = h, this.removeEmptyString = v;
  }
  var S = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    S[e] = new N(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    S[t] = new N(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    S[e] = new N(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    S[e] = new N(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    S[e] = new N(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    S[e] = new N(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    S[e] = new N(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    S[e] = new N(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    S[e] = new N(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var $ = /[\-:]([a-z])/g;
  function D(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      $,
      D
    );
    S[t] = new N(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace($, D);
    S[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace($, D);
    S[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    S[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), S.xlinkHref = new N("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    S[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function K(e, t, n, r) {
    var l = S.hasOwnProperty(t) ? S[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (M(t, n, l, r) && (n = null), r || l === null ? j(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var z = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, V = /* @__PURE__ */ Symbol.for("react.element"), X = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.fragment"), C = /* @__PURE__ */ Symbol.for("react.strict_mode"), B = /* @__PURE__ */ Symbol.for("react.profiler"), W = /* @__PURE__ */ Symbol.for("react.provider"), me = /* @__PURE__ */ Symbol.for("react.context"), Te = /* @__PURE__ */ Symbol.for("react.forward_ref"), q = /* @__PURE__ */ Symbol.for("react.suspense"), se = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), de = /* @__PURE__ */ Symbol.for("react.lazy"), ce = /* @__PURE__ */ Symbol.for("react.offscreen"), Q = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var J = Object.assign, b;
  function E(e) {
    if (b === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      b = t && t[1] || "";
    }
    return `
` + b + e;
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
          var r = F;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (F) {
          r = F;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (F) {
          r = F;
        }
        e();
      }
    } catch (F) {
      if (F && r && typeof F.stack == "string") {
        for (var l = F.stack.split(`
`), h = r.stack.split(`
`), v = l.length - 1, x = h.length - 1; 1 <= v && 0 <= x && l[v] !== h[x]; ) x--;
        for (; 1 <= v && 0 <= x; v--, x--) if (l[v] !== h[x]) {
          if (v !== 1 || x !== 1)
            do
              if (v--, x--, 0 > x || l[v] !== h[x]) {
                var T = `
` + l[v].replace(" at new ", " at ");
                return e.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", e.displayName)), T;
              }
            while (1 <= v && 0 <= x);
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
      case B:
        return "Profiler";
      case C:
        return "StrictMode";
      case q:
        return "Suspense";
      case se:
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
        return t === C ? "StrictMode" : "Mode";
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
    var t = De(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, h = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(v) {
        r = "" + v, h.call(this, v);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(v) {
        r = "" + v;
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
    var n = t.getValue(), r = "";
    return e && (r = De(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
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
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = Me(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && K(e, "checked", t, !1);
  }
  function Se(e, t) {
    ge(e, t);
    var n = Me(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Pe(e, t.type, n) : t.hasOwnProperty("defaultValue") && Pe(e, t.type, Me(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function $e(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Pe(e, t, n) {
    (t !== "number" || we(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Be = Array.isArray;
  function Ge(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Me(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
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
  function rt(e, t) {
    var n = Me(t.value), r = Me(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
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
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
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
  }, re = ["Webkit", "ms", "Moz", "O"];
  Object.keys(he).forEach(function(e) {
    re.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), he[t] = he[e];
    });
  });
  function ue(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || he.hasOwnProperty(e) && he[e] ? ("" + t).trim() : t + "px";
  }
  function fe(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = ue(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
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
    if (e = Ws(e)) {
      if (typeof Tn != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Yr(t), Tn(e.stateNode, e.type, t));
    }
  }
  function vi(e) {
    nn ? Bt ? Bt.push(e) : Bt = [e] : nn = e;
  }
  function Es() {
    if (nn) {
      var e = nn, t = Bt;
      if (Bt = nn = null, bn(e), t) for (e = 0; e < t.length; e++) bn(t[e]);
    }
  }
  function Er(e, t) {
    return e(t);
  }
  function Ns() {
  }
  var ki = !1;
  function Bi(e, t, n) {
    if (ki) return e(t, n);
    ki = !0;
    try {
      return Er(e, t, n);
    } finally {
      ki = !1, (nn !== null || Bt !== null) && (Ns(), Es());
    }
  }
  function yi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Yr(n);
    if (r === null) return null;
    n = r[t];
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
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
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
  function lt(e, t, n, r, l, h, v, x, T) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var kt = !1, Ut = null, hn = !1, zn = null, Cs = { onError: function(e) {
    kt = !0, Ut = e;
  } };
  function Ts(e, t, n, r, l, h, v, x, T) {
    kt = !1, Ut = null, lt.apply(Cs, arguments);
  }
  function Nr(e, t, n, r, l, h, v, x, T) {
    if (Ts.apply(this, arguments), kt) {
      if (kt) {
        var F = Ut;
        kt = !1, Ut = null;
      } else throw Error(o(198));
      hn || (hn = !0, zn = F);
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
  function Cr(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Mn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var h = l.alternate;
      if (h === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === h.child) {
        for (h = l.child; h; ) {
          if (h === n) return zi(l), e;
          if (h === r) return zi(l), t;
          h = h.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== r.return) n = l, r = h;
      else {
        for (var v = !1, x = l.child; x; ) {
          if (x === n) {
            v = !0, n = l, r = h;
            break;
          }
          if (x === r) {
            v = !0, r = l, n = h;
            break;
          }
          x = x.sibling;
        }
        if (!v) {
          for (x = h.child; x; ) {
            if (x === n) {
              v = !0, n = h, r = l;
              break;
            }
            if (x === r) {
              v = !0, r = h, n = l;
              break;
            }
            x = x.sibling;
          }
          if (!v) throw Error(o(189));
        }
      }
      if (n.alternate !== r) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function Tr(e) {
    return e = Cr(e), e !== null ? br(e) : null;
  }
  function br(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = br(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var At = i.unstable_scheduleCallback, Mr = i.unstable_cancelCallback, _r = i.unstable_shouldYield, io = i.unstable_requestPaint, ht = i.unstable_now, Kn = i.unstable_getCurrentPriorityLevel, gn = i.unstable_ImmediatePriority, L = i.unstable_UserBlockingPriority, pe = i.unstable_NormalPriority, qe = i.unstable_LowPriority, xt = i.unstable_IdlePriority, st = null, Nt = null;
  function Un(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
      Nt.onCommitFiberRoot(st, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var gt = Math.clz32 ? Math.clz32 : vm, gi = Math.log, Vi = Math.LN2;
  function vm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (gi(e) / Vi | 0) | 0;
  }
  var Ar = 64, Pr = 4194304;
  function bs(e) {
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
  function Lr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, h = e.pingedLanes, v = n & 268435455;
    if (v !== 0) {
      var x = v & ~l;
      x !== 0 ? r = bs(x) : (h &= v, h !== 0 && (r = bs(h)));
    } else v = n & ~l, v !== 0 ? r = bs(v) : h !== 0 && (r = bs(h));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, h = t & -t, l >= h || l === 16 && (h & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - gt(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function km(e, t) {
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
  function ym(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
      var v = 31 - gt(h), x = 1 << v, T = l[v];
      T === -1 ? ((x & n) === 0 || (x & r) !== 0) && (l[v] = km(x, t)) : T <= t && (e.expiredLanes |= x), h &= ~x;
    }
  }
  function so(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Bu() {
    var e = Ar;
    return Ar <<= 1, (Ar & 4194240) === 0 && (Ar = 64), e;
  }
  function ro(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ms(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - gt(t), e[t] = n;
  }
  function gm(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - gt(n), h = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~h;
    }
  }
  function ao(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - gt(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var et = 0;
  function zu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Vu, oo, Ku, Uu, Hu, lo = !1, Rr = [], Hn = null, Wn = null, Gn = null, _s = /* @__PURE__ */ new Map(), As = /* @__PURE__ */ new Map(), Qn = [], jm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Wu(e, t) {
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
        _s.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        As.delete(t.pointerId);
    }
  }
  function Ps(e, t, n, r, l, h) {
    return e === null || e.nativeEvent !== h ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: h, targetContainers: [l] }, t !== null && (t = Ws(t), t !== null && oo(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function xm(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Hn = Ps(Hn, e, t, n, r, l), !0;
      case "dragenter":
        return Wn = Ps(Wn, e, t, n, r, l), !0;
      case "mouseover":
        return Gn = Ps(Gn, e, t, n, r, l), !0;
      case "pointerover":
        var h = l.pointerId;
        return _s.set(h, Ps(_s.get(h) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return h = l.pointerId, As.set(h, Ps(As.get(h) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Gu(e) {
    var t = ji(e.target);
    if (t !== null) {
      var n = Mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Vn(n), t !== null) {
            e.blockedOn = t, Hu(e.priority, function() {
              Ku(n);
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
  function Or(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = co(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        vt = r, n.target.dispatchEvent(r), vt = null;
      } else return t = Ws(n), t !== null && oo(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Qu(e, t, n) {
    Or(e) && n.delete(t);
  }
  function wm() {
    lo = !1, Hn !== null && Or(Hn) && (Hn = null), Wn !== null && Or(Wn) && (Wn = null), Gn !== null && Or(Gn) && (Gn = null), _s.forEach(Qu), As.forEach(Qu);
  }
  function Ls(e, t) {
    e.blockedOn === t && (e.blockedOn = null, lo || (lo = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, wm)));
  }
  function Rs(e) {
    function t(l) {
      return Ls(l, e);
    }
    if (0 < Rr.length) {
      Ls(Rr[0], e);
      for (var n = 1; n < Rr.length; n++) {
        var r = Rr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Hn !== null && Ls(Hn, e), Wn !== null && Ls(Wn, e), Gn !== null && Ls(Gn, e), _s.forEach(t), As.forEach(t), n = 0; n < Qn.length; n++) r = Qn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Qn.length && (n = Qn[0], n.blockedOn === null); ) Gu(n), n.blockedOn === null && Qn.shift();
  }
  var Ki = z.ReactCurrentBatchConfig, $r = !0;
  function Sm(e, t, n, r) {
    var l = et, h = Ki.transition;
    Ki.transition = null;
    try {
      et = 1, uo(e, t, n, r);
    } finally {
      et = l, Ki.transition = h;
    }
  }
  function Em(e, t, n, r) {
    var l = et, h = Ki.transition;
    Ki.transition = null;
    try {
      et = 4, uo(e, t, n, r);
    } finally {
      et = l, Ki.transition = h;
    }
  }
  function uo(e, t, n, r) {
    if ($r) {
      var l = co(e, t, n, r);
      if (l === null) bo(e, t, r, Ir, n), Wu(e, r);
      else if (xm(l, e, t, n, r)) r.stopPropagation();
      else if (Wu(e, r), t & 4 && -1 < jm.indexOf(e)) {
        for (; l !== null; ) {
          var h = Ws(l);
          if (h !== null && Vu(h), h = co(e, t, n, r), h === null && bo(e, t, r, Ir, n), h === l) break;
          l = h;
        }
        l !== null && r.stopPropagation();
      } else bo(e, t, r, null, n);
    }
  }
  var Ir = null;
  function co(e, t, n, r) {
    if (Ir = null, e = Et(r), e = ji(e), e !== null) if (t = Mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Vn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ir = e, null;
  }
  function Yu(e) {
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
          case L:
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
  var Yn = null, ho = null, Fr = null;
  function Ju() {
    if (Fr) return Fr;
    var e, t = ho, n = t.length, r, l = "value" in Yn ? Yn.value : Yn.textContent, h = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var v = n - e;
    for (r = 1; r <= v && t[n - r] === l[h - r]; r++) ;
    return Fr = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Dr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Br() {
    return !0;
  }
  function Xu() {
    return !1;
  }
  function Xt(e) {
    function t(n, r, l, h, v) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = h, this.target = v, this.currentTarget = null;
      for (var x in e) e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(h) : h[x]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Br : Xu, this.isPropagationStopped = Xu, this;
    }
    return J(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Br);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Br);
    }, persist: function() {
    }, isPersistent: Br }), t;
  }
  var Ui = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, fo = Xt(Ui), Os = J({}, Ui, { view: 0, detail: 0 }), Nm = Xt(Os), mo, po, $s, zr = J({}, Os, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ko, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== $s && ($s && e.type === "mousemove" ? (mo = e.screenX - $s.screenX, po = e.screenY - $s.screenY) : po = mo = 0, $s = e), mo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : po;
  } }), qu = Xt(zr), Cm = J({}, zr, { dataTransfer: 0 }), Tm = Xt(Cm), bm = J({}, Os, { relatedTarget: 0 }), vo = Xt(bm), Mm = J({}, Ui, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), _m = Xt(Mm), Am = J({}, Ui, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Pm = Xt(Am), Lm = J({}, Ui, { data: 0 }), Zu = Xt(Lm), Rm = {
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
  }, Om = {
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
  }, $m = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Im(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = $m[e]) ? !!t[e] : !1;
  }
  function ko() {
    return Im;
  }
  var Fm = J({}, Os, { key: function(e) {
    if (e.key) {
      var t = Rm[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Dr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Om[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ko, charCode: function(e) {
    return e.type === "keypress" ? Dr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Dr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Dm = Xt(Fm), Bm = J({}, zr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ec = Xt(Bm), zm = J({}, Os, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ko }), Vm = Xt(zm), Km = J({}, Ui, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Um = Xt(Km), Hm = J({}, zr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Wm = Xt(Hm), Gm = [9, 13, 27, 32], yo = m && "CompositionEvent" in window, Is = null;
  m && "documentMode" in document && (Is = document.documentMode);
  var Qm = m && "TextEvent" in window && !Is, tc = m && (!yo || Is && 8 < Is && 11 >= Is), nc = " ", ic = !1;
  function sc(e, t) {
    switch (e) {
      case "keyup":
        return Gm.indexOf(t.keyCode) !== -1;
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
  function Ym(e, t) {
    switch (e) {
      case "compositionend":
        return rc(t);
      case "keypress":
        return t.which !== 32 ? null : (ic = !0, nc);
      case "textInput":
        return e = t.data, e === nc && ic ? null : e;
      default:
        return null;
    }
  }
  function Jm(e, t) {
    if (Hi) return e === "compositionend" || !yo && sc(e, t) ? (e = Ju(), Fr = ho = Yn = null, Hi = !1, e) : null;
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
        return tc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Xm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ac(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Xm[e.type] : t === "textarea";
  }
  function oc(e, t, n, r) {
    vi(r), t = Wr(t, "onChange"), 0 < t.length && (n = new fo("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Fs = null, Ds = null;
  function qm(e) {
    Nc(e, 0);
  }
  function Vr(e) {
    var t = Ji(e);
    if (oe(t)) return e;
  }
  function Zm(e, t) {
    if (e === "change") return t;
  }
  var lc = !1;
  if (m) {
    var go;
    if (m) {
      var jo = "oninput" in document;
      if (!jo) {
        var uc = document.createElement("div");
        uc.setAttribute("oninput", "return;"), jo = typeof uc.oninput == "function";
      }
      go = jo;
    } else go = !1;
    lc = go && (!document.documentMode || 9 < document.documentMode);
  }
  function cc() {
    Fs && (Fs.detachEvent("onpropertychange", dc), Ds = Fs = null);
  }
  function dc(e) {
    if (e.propertyName === "value" && Vr(Ds)) {
      var t = [];
      oc(t, Ds, e, Et(e)), Bi(qm, t);
    }
  }
  function ep(e, t, n) {
    e === "focusin" ? (cc(), Fs = t, Ds = n, Fs.attachEvent("onpropertychange", dc)) : e === "focusout" && cc();
  }
  function tp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Vr(Ds);
  }
  function np(e, t) {
    if (e === "click") return Vr(t);
  }
  function ip(e, t) {
    if (e === "input" || e === "change") return Vr(t);
  }
  function sp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var fn = typeof Object.is == "function" ? Object.is : sp;
  function Bs(e, t) {
    if (fn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!k.call(t, l) || !fn(e[l], t[l])) return !1;
    }
    return !0;
  }
  function hc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function fc(e, t) {
    var n = hc(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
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
      n = hc(n);
    }
  }
  function mc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? mc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function pc() {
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
  function rp(e) {
    var t = pc(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && mc(n.ownerDocument.documentElement, n)) {
      if (r !== null && xo(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, h = Math.min(r.start, l);
          r = r.end === void 0 ? h : Math.min(r.end, l), !e.extend && h > r && (l = r, r = h, h = l), l = fc(n, h);
          var v = fc(
            n,
            r
          );
          l && v && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== v.node || e.focusOffset !== v.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), h > r ? (e.addRange(t), e.extend(v.node, v.offset)) : (t.setEnd(v.node, v.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var ap = m && "documentMode" in document && 11 >= document.documentMode, Wi = null, wo = null, zs = null, So = !1;
  function vc(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    So || Wi == null || Wi !== we(r) || (r = Wi, "selectionStart" in r && xo(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), zs && Bs(zs, r) || (zs = r, r = Wr(wo, "onSelect"), 0 < r.length && (t = new fo("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Wi)));
  }
  function Kr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Gi = { animationend: Kr("Animation", "AnimationEnd"), animationiteration: Kr("Animation", "AnimationIteration"), animationstart: Kr("Animation", "AnimationStart"), transitionend: Kr("Transition", "TransitionEnd") }, Eo = {}, kc = {};
  m && (kc = document.createElement("div").style, "AnimationEvent" in window || (delete Gi.animationend.animation, delete Gi.animationiteration.animation, delete Gi.animationstart.animation), "TransitionEvent" in window || delete Gi.transitionend.transition);
  function Ur(e) {
    if (Eo[e]) return Eo[e];
    if (!Gi[e]) return e;
    var t = Gi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in kc) return Eo[e] = t[n];
    return e;
  }
  var yc = Ur("animationend"), gc = Ur("animationiteration"), jc = Ur("animationstart"), xc = Ur("transitionend"), wc = /* @__PURE__ */ new Map(), Sc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Jn(e, t) {
    wc.set(e, t), d(t, [e]);
  }
  for (var No = 0; No < Sc.length; No++) {
    var Co = Sc[No], op = Co.toLowerCase(), lp = Co[0].toUpperCase() + Co.slice(1);
    Jn(op, "on" + lp);
  }
  Jn(yc, "onAnimationEnd"), Jn(gc, "onAnimationIteration"), Jn(jc, "onAnimationStart"), Jn("dblclick", "onDoubleClick"), Jn("focusin", "onFocus"), Jn("focusout", "onBlur"), Jn(xc, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Vs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), up = new Set("cancel close invalid load scroll toggle".split(" ").concat(Vs));
  function Ec(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Nr(r, t, void 0, e), e.currentTarget = null;
  }
  function Nc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var h = void 0;
        if (t) for (var v = r.length - 1; 0 <= v; v--) {
          var x = r[v], T = x.instance, F = x.currentTarget;
          if (x = x.listener, T !== h && l.isPropagationStopped()) break e;
          Ec(l, x, F), h = T;
        }
        else for (v = 0; v < r.length; v++) {
          if (x = r[v], T = x.instance, F = x.currentTarget, x = x.listener, T !== h && l.isPropagationStopped()) break e;
          Ec(l, x, F), h = T;
        }
      }
    }
    if (hn) throw e = zn, hn = !1, zn = null, e;
  }
  function ut(e, t) {
    var n = t[Ro];
    n === void 0 && (n = t[Ro] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Cc(t, e, 2, !1), n.add(r));
  }
  function To(e, t, n) {
    var r = 0;
    t && (r |= 4), Cc(n, e, r, t);
  }
  var Hr = "_reactListening" + Math.random().toString(36).slice(2);
  function Ks(e) {
    if (!e[Hr]) {
      e[Hr] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (up.has(n) || To(n, !1, e), To(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Hr] || (t[Hr] = !0, To("selectionchange", !1, t));
    }
  }
  function Cc(e, t, n, r) {
    switch (Yu(t)) {
      case 1:
        var l = Sm;
        break;
      case 4:
        l = Em;
        break;
      default:
        l = uo;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function bo(e, t, n, r, l) {
    var h = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var v = r.tag;
      if (v === 3 || v === 4) {
        var x = r.stateNode.containerInfo;
        if (x === l || x.nodeType === 8 && x.parentNode === l) break;
        if (v === 4) for (v = r.return; v !== null; ) {
          var T = v.tag;
          if ((T === 3 || T === 4) && (T = v.stateNode.containerInfo, T === l || T.nodeType === 8 && T.parentNode === l)) return;
          v = v.return;
        }
        for (; x !== null; ) {
          if (v = ji(x), v === null) return;
          if (T = v.tag, T === 5 || T === 6) {
            r = h = v;
            continue e;
          }
          x = x.parentNode;
        }
      }
      r = r.return;
    }
    Bi(function() {
      var F = h, Y = Et(n), Z = [];
      e: {
        var G = wc.get(e);
        if (G !== void 0) {
          var ve = fo, Ee = e;
          switch (e) {
            case "keypress":
              if (Dr(n) === 0) break e;
            case "keydown":
            case "keyup":
              ve = Dm;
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
              ve = qu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ve = Tm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ve = Vm;
              break;
            case yc:
            case gc:
            case jc:
              ve = _m;
              break;
            case xc:
              ve = Um;
              break;
            case "scroll":
              ve = Nm;
              break;
            case "wheel":
              ve = Wm;
              break;
            case "copy":
            case "cut":
            case "paste":
              ve = Pm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ve = ec;
          }
          var Ce = (t & 4) !== 0, yt = !Ce && e === "scroll", P = Ce ? G !== null ? G + "Capture" : null : G;
          Ce = [];
          for (var _ = F, R; _ !== null; ) {
            R = _;
            var te = R.stateNode;
            if (R.tag === 5 && te !== null && (R = te, P !== null && (te = yi(_, P), te != null && Ce.push(Us(_, te, R)))), yt) break;
            _ = _.return;
          }
          0 < Ce.length && (G = new ve(G, Ee, null, n, Y), Z.push({ event: G, listeners: Ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (G = e === "mouseover" || e === "pointerover", ve = e === "mouseout" || e === "pointerout", G && n !== vt && (Ee = n.relatedTarget || n.fromElement) && (ji(Ee) || Ee[_n])) break e;
          if ((ve || G) && (G = Y.window === Y ? Y : (G = Y.ownerDocument) ? G.defaultView || G.parentWindow : window, ve ? (Ee = n.relatedTarget || n.toElement, ve = F, Ee = Ee ? ji(Ee) : null, Ee !== null && (yt = Mn(Ee), Ee !== yt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (ve = null, Ee = F), ve !== Ee)) {
            if (Ce = qu, te = "onMouseLeave", P = "onMouseEnter", _ = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = ec, te = "onPointerLeave", P = "onPointerEnter", _ = "pointer"), yt = ve == null ? G : Ji(ve), R = Ee == null ? G : Ji(Ee), G = new Ce(te, _ + "leave", ve, n, Y), G.target = yt, G.relatedTarget = R, te = null, ji(Y) === F && (Ce = new Ce(P, _ + "enter", Ee, n, Y), Ce.target = R, Ce.relatedTarget = yt, te = Ce), yt = te, ve && Ee) t: {
              for (Ce = ve, P = Ee, _ = 0, R = Ce; R; R = Qi(R)) _++;
              for (R = 0, te = P; te; te = Qi(te)) R++;
              for (; 0 < _ - R; ) Ce = Qi(Ce), _--;
              for (; 0 < R - _; ) P = Qi(P), R--;
              for (; _--; ) {
                if (Ce === P || P !== null && Ce === P.alternate) break t;
                Ce = Qi(Ce), P = Qi(P);
              }
              Ce = null;
            }
            else Ce = null;
            ve !== null && Tc(Z, G, ve, Ce, !1), Ee !== null && yt !== null && Tc(Z, yt, Ee, Ce, !0);
          }
        }
        e: {
          if (G = F ? Ji(F) : window, ve = G.nodeName && G.nodeName.toLowerCase(), ve === "select" || ve === "input" && G.type === "file") var be = Zm;
          else if (ac(G)) if (lc) be = ip;
          else {
            be = tp;
            var Le = ep;
          }
          else (ve = G.nodeName) && ve.toLowerCase() === "input" && (G.type === "checkbox" || G.type === "radio") && (be = np);
          if (be && (be = be(e, F))) {
            oc(Z, be, n, Y);
            break e;
          }
          Le && Le(e, G, F), e === "focusout" && (Le = G._wrapperState) && Le.controlled && G.type === "number" && Pe(G, "number", G.value);
        }
        switch (Le = F ? Ji(F) : window, e) {
          case "focusin":
            (ac(Le) || Le.contentEditable === "true") && (Wi = Le, wo = F, zs = null);
            break;
          case "focusout":
            zs = wo = Wi = null;
            break;
          case "mousedown":
            So = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            So = !1, vc(Z, n, Y);
            break;
          case "selectionchange":
            if (ap) break;
          case "keydown":
          case "keyup":
            vc(Z, n, Y);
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
        else Hi ? sc(e, n) && (Ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ie = "onCompositionStart");
        Ie && (tc && n.locale !== "ko" && (Hi || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && Hi && (Re = Ju()) : (Yn = Y, ho = "value" in Yn ? Yn.value : Yn.textContent, Hi = !0)), Le = Wr(F, Ie), 0 < Le.length && (Ie = new Zu(Ie, e, null, n, Y), Z.push({ event: Ie, listeners: Le }), Re ? Ie.data = Re : (Re = rc(n), Re !== null && (Ie.data = Re)))), (Re = Qm ? Ym(e, n) : Jm(e, n)) && (F = Wr(F, "onBeforeInput"), 0 < F.length && (Y = new Zu("onBeforeInput", "beforeinput", null, n, Y), Z.push({ event: Y, listeners: F }), Y.data = Re));
      }
      Nc(Z, t);
    });
  }
  function Us(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Wr(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, h = l.stateNode;
      l.tag === 5 && h !== null && (l = h, h = yi(e, n), h != null && r.unshift(Us(e, h, l)), h = yi(e, t), h != null && r.push(Us(e, h, l))), e = e.return;
    }
    return r;
  }
  function Qi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Tc(e, t, n, r, l) {
    for (var h = t._reactName, v = []; n !== null && n !== r; ) {
      var x = n, T = x.alternate, F = x.stateNode;
      if (T !== null && T === r) break;
      x.tag === 5 && F !== null && (x = F, l ? (T = yi(n, h), T != null && v.unshift(Us(n, T, x))) : l || (T = yi(n, h), T != null && v.push(Us(n, T, x)))), n = n.return;
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var cp = /\r\n?/g, dp = /\u0000|\uFFFD/g;
  function bc(e) {
    return (typeof e == "string" ? e : "" + e).replace(cp, `
`).replace(dp, "");
  }
  function Gr(e, t, n) {
    if (t = bc(t), bc(e) !== t && n) throw Error(o(425));
  }
  function Qr() {
  }
  var Mo = null, _o = null;
  function Ao(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Po = typeof setTimeout == "function" ? setTimeout : void 0, hp = typeof clearTimeout == "function" ? clearTimeout : void 0, Mc = typeof Promise == "function" ? Promise : void 0, fp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Mc < "u" ? function(e) {
    return Mc.resolve(null).then(e).catch(mp);
  } : Po;
  function mp(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Lo(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Rs(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Rs(t);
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
  function _c(e) {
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
  var Yi = Math.random().toString(36).slice(2), jn = "__reactFiber$" + Yi, Hs = "__reactProps$" + Yi, _n = "__reactContainer$" + Yi, Ro = "__reactEvents$" + Yi, pp = "__reactListeners$" + Yi, vp = "__reactHandles$" + Yi;
  function ji(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = _c(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = _c(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Ws(e) {
    return e = e[jn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ji(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Yr(e) {
    return e[Hs] || null;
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
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, h;
    for (h in n) l[h] = t[h];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Wt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Jr() {
    ct(Ht), ct($t);
  }
  function Ac(e, t, n) {
    if ($t.current !== Zn) throw Error(o(168));
    ot($t, t), ot(Ht, n);
  }
  function Pc(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(o(108, ie(e) || "Unknown", l));
    return J({}, n, r);
  }
  function Xr(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Zn, xi = $t.current, ot($t, e), ot(Ht, Ht.current), !0;
  }
  function Lc(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = Pc(e, t, xi), r.__reactInternalMemoizedMergedChildContext = e, ct(Ht), ct($t), ot($t, e)) : ct(Ht), ot(Ht, n);
  }
  var An = null, qr = !1, $o = !1;
  function Rc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function kp(e) {
    qr = !0, Rc(e);
  }
  function ei() {
    if (!$o && An !== null) {
      $o = !0;
      var e = 0, t = et;
      try {
        var n = An;
        for (et = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        An = null, qr = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), At(gn, ei), l;
      } finally {
        et = t, $o = !1;
      }
    }
    return null;
  }
  var Zi = [], es = 0, Zr = null, ea = 0, sn = [], rn = 0, wi = null, Pn = 1, Ln = "";
  function Si(e, t) {
    Zi[es++] = ea, Zi[es++] = Zr, Zr = e, ea = t;
  }
  function Oc(e, t, n) {
    sn[rn++] = Pn, sn[rn++] = Ln, sn[rn++] = wi, wi = e;
    var r = Pn;
    e = Ln;
    var l = 32 - gt(r) - 1;
    r &= ~(1 << l), n += 1;
    var h = 32 - gt(t) + l;
    if (30 < h) {
      var v = l - l % 5;
      h = (r & (1 << v) - 1).toString(32), r >>= v, l -= v, Pn = 1 << 32 - gt(t) + l | n << l | r, Ln = h + e;
    } else Pn = 1 << h | n << l | r, Ln = e;
  }
  function Io(e) {
    e.return !== null && (Si(e, 1), Oc(e, 1, 0));
  }
  function Fo(e) {
    for (; e === Zr; ) Zr = Zi[--es], Zi[es] = null, ea = Zi[--es], Zi[es] = null;
    for (; e === wi; ) wi = sn[--rn], sn[rn] = null, Ln = sn[--rn], sn[rn] = null, Pn = sn[--rn], sn[rn] = null;
  }
  var qt = null, Zt = null, dt = !1, mn = null;
  function $c(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Ic(e, t) {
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
        if (!Ic(e, t)) {
          if (Do(e)) throw Error(o(418));
          t = Xn(n.nextSibling);
          var r = qt;
          t && Ic(e, t) ? $c(r, n) : (e.flags = e.flags & -4097 | 2, dt = !1, qt = e);
        }
      } else {
        if (Do(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, dt = !1, qt = e;
      }
    }
  }
  function Fc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    qt = e;
  }
  function ta(e) {
    if (e !== qt) return !1;
    if (!dt) return Fc(e), dt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ao(e.type, e.memoizedProps)), t && (t = Zt)) {
      if (Do(e)) throw Dc(), Error(o(418));
      for (; t; ) $c(e, t), t = Xn(t.nextSibling);
    }
    if (Fc(e), e.tag === 13) {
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
  function Dc() {
    for (var e = Zt; e; ) e = Xn(e.nextSibling);
  }
  function ts() {
    Zt = qt = null, dt = !1;
  }
  function zo(e) {
    mn === null ? mn = [e] : mn.push(e);
  }
  var yp = z.ReactCurrentBatchConfig;
  function Gs(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(o(147, e));
        var l = r, h = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === h ? t.ref : (t = function(v) {
          var x = l.refs;
          v === null ? delete x[h] : x[h] = v;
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
  function Bc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function zc(e) {
    function t(P, _) {
      if (e) {
        var R = P.deletions;
        R === null ? (P.deletions = [_], P.flags |= 16) : R.push(_);
      }
    }
    function n(P, _) {
      if (!e) return null;
      for (; _ !== null; ) t(P, _), _ = _.sibling;
      return null;
    }
    function r(P, _) {
      for (P = /* @__PURE__ */ new Map(); _ !== null; ) _.key !== null ? P.set(_.key, _) : P.set(_.index, _), _ = _.sibling;
      return P;
    }
    function l(P, _) {
      return P = li(P, _), P.index = 0, P.sibling = null, P;
    }
    function h(P, _, R) {
      return P.index = R, e ? (R = P.alternate, R !== null ? (R = R.index, R < _ ? (P.flags |= 2, _) : R) : (P.flags |= 2, _)) : (P.flags |= 1048576, _);
    }
    function v(P) {
      return e && P.alternate === null && (P.flags |= 2), P;
    }
    function x(P, _, R, te) {
      return _ === null || _.tag !== 6 ? (_ = Pl(R, P.mode, te), _.return = P, _) : (_ = l(_, R), _.return = P, _);
    }
    function T(P, _, R, te) {
      var be = R.type;
      return be === O ? Y(P, _, R.props.children, te, R.key) : _ !== null && (_.elementType === be || typeof be == "object" && be !== null && be.$$typeof === de && Bc(be) === _.type) ? (te = l(_, R.props), te.ref = Gs(P, _, R), te.return = P, te) : (te = Ca(R.type, R.key, R.props, null, P.mode, te), te.ref = Gs(P, _, R), te.return = P, te);
    }
    function F(P, _, R, te) {
      return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== R.containerInfo || _.stateNode.implementation !== R.implementation ? (_ = Ll(R, P.mode, te), _.return = P, _) : (_ = l(_, R.children || []), _.return = P, _);
    }
    function Y(P, _, R, te, be) {
      return _ === null || _.tag !== 7 ? (_ = Ai(R, P.mode, te, be), _.return = P, _) : (_ = l(_, R), _.return = P, _);
    }
    function Z(P, _, R) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number") return _ = Pl("" + _, P.mode, R), _.return = P, _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case V:
            return R = Ca(_.type, _.key, _.props, null, P.mode, R), R.ref = Gs(P, null, _), R.return = P, R;
          case X:
            return _ = Ll(_, P.mode, R), _.return = P, _;
          case de:
            var te = _._init;
            return Z(P, te(_._payload), R);
        }
        if (Be(_) || le(_)) return _ = Ai(_, P.mode, R, null), _.return = P, _;
        na(P, _);
      }
      return null;
    }
    function G(P, _, R, te) {
      var be = _ !== null ? _.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number") return be !== null ? null : x(P, _, "" + R, te);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            return R.key === be ? T(P, _, R, te) : null;
          case X:
            return R.key === be ? F(P, _, R, te) : null;
          case de:
            return be = R._init, G(
              P,
              _,
              be(R._payload),
              te
            );
        }
        if (Be(R) || le(R)) return be !== null ? null : Y(P, _, R, te, null);
        na(P, R);
      }
      return null;
    }
    function ve(P, _, R, te, be) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return P = P.get(R) || null, x(_, P, "" + te, be);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case V:
            return P = P.get(te.key === null ? R : te.key) || null, T(_, P, te, be);
          case X:
            return P = P.get(te.key === null ? R : te.key) || null, F(_, P, te, be);
          case de:
            var Le = te._init;
            return ve(P, _, R, Le(te._payload), be);
        }
        if (Be(te) || le(te)) return P = P.get(R) || null, Y(_, P, te, be, null);
        na(_, te);
      }
      return null;
    }
    function Ee(P, _, R, te) {
      for (var be = null, Le = null, Re = _, Ie = _ = 0, bt = null; Re !== null && Ie < R.length; Ie++) {
        Re.index > Ie ? (bt = Re, Re = null) : bt = Re.sibling;
        var Xe = G(P, Re, R[Ie], te);
        if (Xe === null) {
          Re === null && (Re = bt);
          break;
        }
        e && Re && Xe.alternate === null && t(P, Re), _ = h(Xe, _, Ie), Le === null ? be = Xe : Le.sibling = Xe, Le = Xe, Re = bt;
      }
      if (Ie === R.length) return n(P, Re), dt && Si(P, Ie), be;
      if (Re === null) {
        for (; Ie < R.length; Ie++) Re = Z(P, R[Ie], te), Re !== null && (_ = h(Re, _, Ie), Le === null ? be = Re : Le.sibling = Re, Le = Re);
        return dt && Si(P, Ie), be;
      }
      for (Re = r(P, Re); Ie < R.length; Ie++) bt = ve(Re, P, Ie, R[Ie], te), bt !== null && (e && bt.alternate !== null && Re.delete(bt.key === null ? Ie : bt.key), _ = h(bt, _, Ie), Le === null ? be = bt : Le.sibling = bt, Le = bt);
      return e && Re.forEach(function(ui) {
        return t(P, ui);
      }), dt && Si(P, Ie), be;
    }
    function Ce(P, _, R, te) {
      var be = le(R);
      if (typeof be != "function") throw Error(o(150));
      if (R = be.call(R), R == null) throw Error(o(151));
      for (var Le = be = null, Re = _, Ie = _ = 0, bt = null, Xe = R.next(); Re !== null && !Xe.done; Ie++, Xe = R.next()) {
        Re.index > Ie ? (bt = Re, Re = null) : bt = Re.sibling;
        var ui = G(P, Re, Xe.value, te);
        if (ui === null) {
          Re === null && (Re = bt);
          break;
        }
        e && Re && ui.alternate === null && t(P, Re), _ = h(ui, _, Ie), Le === null ? be = ui : Le.sibling = ui, Le = ui, Re = bt;
      }
      if (Xe.done) return n(
        P,
        Re
      ), dt && Si(P, Ie), be;
      if (Re === null) {
        for (; !Xe.done; Ie++, Xe = R.next()) Xe = Z(P, Xe.value, te), Xe !== null && (_ = h(Xe, _, Ie), Le === null ? be = Xe : Le.sibling = Xe, Le = Xe);
        return dt && Si(P, Ie), be;
      }
      for (Re = r(P, Re); !Xe.done; Ie++, Xe = R.next()) Xe = ve(Re, P, Ie, Xe.value, te), Xe !== null && (e && Xe.alternate !== null && Re.delete(Xe.key === null ? Ie : Xe.key), _ = h(Xe, _, Ie), Le === null ? be = Xe : Le.sibling = Xe, Le = Xe);
      return e && Re.forEach(function(Xp) {
        return t(P, Xp);
      }), dt && Si(P, Ie), be;
    }
    function yt(P, _, R, te) {
      if (typeof R == "object" && R !== null && R.type === O && R.key === null && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            e: {
              for (var be = R.key, Le = _; Le !== null; ) {
                if (Le.key === be) {
                  if (be = R.type, be === O) {
                    if (Le.tag === 7) {
                      n(P, Le.sibling), _ = l(Le, R.props.children), _.return = P, P = _;
                      break e;
                    }
                  } else if (Le.elementType === be || typeof be == "object" && be !== null && be.$$typeof === de && Bc(be) === Le.type) {
                    n(P, Le.sibling), _ = l(Le, R.props), _.ref = Gs(P, Le, R), _.return = P, P = _;
                    break e;
                  }
                  n(P, Le);
                  break;
                } else t(P, Le);
                Le = Le.sibling;
              }
              R.type === O ? (_ = Ai(R.props.children, P.mode, te, R.key), _.return = P, P = _) : (te = Ca(R.type, R.key, R.props, null, P.mode, te), te.ref = Gs(P, _, R), te.return = P, P = te);
            }
            return v(P);
          case X:
            e: {
              for (Le = R.key; _ !== null; ) {
                if (_.key === Le) if (_.tag === 4 && _.stateNode.containerInfo === R.containerInfo && _.stateNode.implementation === R.implementation) {
                  n(P, _.sibling), _ = l(_, R.children || []), _.return = P, P = _;
                  break e;
                } else {
                  n(P, _);
                  break;
                }
                else t(P, _);
                _ = _.sibling;
              }
              _ = Ll(R, P.mode, te), _.return = P, P = _;
            }
            return v(P);
          case de:
            return Le = R._init, yt(P, _, Le(R._payload), te);
        }
        if (Be(R)) return Ee(P, _, R, te);
        if (le(R)) return Ce(P, _, R, te);
        na(P, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" ? (R = "" + R, _ !== null && _.tag === 6 ? (n(P, _.sibling), _ = l(_, R), _.return = P, P = _) : (n(P, _), _ = Pl(R, P.mode, te), _.return = P, P = _), v(P)) : n(P, _);
    }
    return yt;
  }
  var ns = zc(!0), Vc = zc(!1), ia = qn(null), sa = null, is = null, Vo = null;
  function Ko() {
    Vo = is = sa = null;
  }
  function Uo(e) {
    var t = ia.current;
    ct(ia), e._currentValue = t;
  }
  function Ho(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ss(e, t) {
    sa = e, Vo = is = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Gt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (Vo !== e) if (e = { context: e, memoizedValue: t, next: null }, is === null) {
      if (sa === null) throw Error(o(308));
      is = e, sa.dependencies = { lanes: 0, firstContext: e };
    } else is = is.next = e;
    return t;
  }
  var Ei = null;
  function Wo(e) {
    Ei === null ? Ei = [e] : Ei.push(e);
  }
  function Kc(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Wo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, r);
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
  function Uc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ni(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Qe & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Rn(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Wo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Rn(e, n);
  }
  function ra(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ao(e, n);
    }
  }
  function Hc(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, h = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var v = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          h === null ? l = h = v : h = h.next = v, n = n.next;
        } while (n !== null);
        h === null ? l = h = t : h = h.next = t;
      } else l = h = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: h, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function aa(e, t, n, r) {
    var l = e.updateQueue;
    ti = !1;
    var h = l.firstBaseUpdate, v = l.lastBaseUpdate, x = l.shared.pending;
    if (x !== null) {
      l.shared.pending = null;
      var T = x, F = T.next;
      T.next = null, v === null ? h = F : v.next = F, v = T;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, x = Y.lastBaseUpdate, x !== v && (x === null ? Y.firstBaseUpdate = F : x.next = F, Y.lastBaseUpdate = T));
    }
    if (h !== null) {
      var Z = l.baseState;
      v = 0, Y = F = T = null, x = h;
      do {
        var G = x.lane, ve = x.eventTime;
        if ((r & G) === G) {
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
        } else ve = { eventTime: ve, lane: G, tag: x.tag, payload: x.payload, callback: x.callback, next: null }, Y === null ? (F = Y = ve, T = Z) : Y = Y.next = ve, v |= G;
        if (x = x.next, x === null) {
          if (x = l.shared.pending, x === null) break;
          G = x, x = G.next, G.next = null, l.lastBaseUpdate = G, l.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (T = Z), l.baseState = T, l.firstBaseUpdate = F, l.lastBaseUpdate = Y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          v |= l.lane, l = l.next;
        while (l !== t);
      } else h === null && (l.shared.lanes = 0);
      Ti |= v, e.lanes = v, e.memoizedState = Z;
    }
  }
  function Wc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(o(191, l));
        l.call(r);
      }
    }
  }
  var Qs = {}, xn = qn(Qs), Ys = qn(Qs), Js = qn(Qs);
  function Ni(e) {
    if (e === Qs) throw Error(o(174));
    return e;
  }
  function Qo(e, t) {
    switch (ot(Js, t), ot(Ys, e), ot(xn, Qs), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ve(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ve(t, e);
    }
    ct(xn), ot(xn, t);
  }
  function rs() {
    ct(xn), ct(Ys), ct(Js);
  }
  function Gc(e) {
    Ni(Js.current);
    var t = Ni(xn.current), n = Ve(t, e.type);
    t !== n && (ot(Ys, e), ot(xn, n));
  }
  function Yo(e) {
    Ys.current === e && (ct(xn), ct(Ys));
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
  var la = z.ReactCurrentDispatcher, qo = z.ReactCurrentBatchConfig, Ci = 0, mt = null, wt = null, Ct = null, ua = !1, Xs = !1, qs = 0, gp = 0;
  function It() {
    throw Error(o(321));
  }
  function Zo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
    return !0;
  }
  function el(e, t, n, r, l, h) {
    if (Ci = h, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, la.current = e === null || e.memoizedState === null ? Sp : Ep, e = n(r, l), Xs) {
      h = 0;
      do {
        if (Xs = !1, qs = 0, 25 <= h) throw Error(o(301));
        h += 1, Ct = wt = null, t.updateQueue = null, la.current = Np, e = n(r, l);
      } while (Xs);
    }
    if (la.current = ha, t = wt !== null && wt.next !== null, Ci = 0, Ct = wt = mt = null, ua = !1, t) throw Error(o(300));
    return e;
  }
  function tl() {
    var e = qs !== 0;
    return qs = 0, e;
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
  function Zs(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function nl(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = wt, l = r.baseQueue, h = n.pending;
    if (h !== null) {
      if (l !== null) {
        var v = l.next;
        l.next = h.next, h.next = v;
      }
      r.baseQueue = l = h, n.pending = null;
    }
    if (l !== null) {
      h = l.next, r = r.baseState;
      var x = v = null, T = null, F = h;
      do {
        var Y = F.lane;
        if ((Ci & Y) === Y) T !== null && (T = T.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), r = F.hasEagerState ? F.eagerState : e(r, F.action);
        else {
          var Z = {
            lane: Y,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          T === null ? (x = T = Z, v = r) : T = T.next = Z, mt.lanes |= Y, Ti |= Y;
        }
        F = F.next;
      } while (F !== null && F !== h);
      T === null ? v = r : T.next = x, fn(r, t.memoizedState) || (Gt = !0), t.memoizedState = r, t.baseState = v, t.baseQueue = T, n.lastRenderedState = r;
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
    var r = n.dispatch, l = n.pending, h = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var v = l = l.next;
      do
        h = e(h, v.action), v = v.next;
      while (v !== l);
      fn(h, t.memoizedState) || (Gt = !0), t.memoizedState = h, t.baseQueue === null && (t.baseState = h), n.lastRenderedState = h;
    }
    return [h, r];
  }
  function Qc() {
  }
  function Yc(e, t) {
    var n = mt, r = on(), l = t(), h = !fn(r.memoizedState, l);
    if (h && (r.memoizedState = l, Gt = !0), r = r.queue, sl(qc.bind(null, n, r, e), [e]), r.getSnapshot !== t || h || Ct !== null && Ct.memoizedState.tag & 1) {
      if (n.flags |= 2048, er(9, Xc.bind(null, n, r, l, t), void 0, null), Tt === null) throw Error(o(349));
      (Ci & 30) !== 0 || Jc(n, t, l);
    }
    return l;
  }
  function Jc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Xc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Zc(t) && ed(e);
  }
  function qc(e, t, n) {
    return n(function() {
      Zc(t) && ed(e);
    });
  }
  function Zc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !fn(e, n);
    } catch {
      return !0;
    }
  }
  function ed(e) {
    var t = Rn(e, 1);
    t !== null && yn(t, e, 1, -1);
  }
  function td(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Zs, lastRenderedState: e }, t.queue = e, e = e.dispatch = wp.bind(null, mt, e), [t.memoizedState, e];
  }
  function er(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function nd() {
    return on().memoizedState;
  }
  function ca(e, t, n, r) {
    var l = wn();
    mt.flags |= e, l.memoizedState = er(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function da(e, t, n, r) {
    var l = on();
    r = r === void 0 ? null : r;
    var h = void 0;
    if (wt !== null) {
      var v = wt.memoizedState;
      if (h = v.destroy, r !== null && Zo(r, v.deps)) {
        l.memoizedState = er(t, n, h, r);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = er(1 | t, n, h, r);
  }
  function id(e, t) {
    return ca(8390656, 8, e, t);
  }
  function sl(e, t) {
    return da(2048, 8, e, t);
  }
  function sd(e, t) {
    return da(4, 2, e, t);
  }
  function rd(e, t) {
    return da(4, 4, e, t);
  }
  function ad(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function od(e, t, n) {
    return n = n != null ? n.concat([e]) : null, da(4, 4, ad.bind(null, t, e), n);
  }
  function rl() {
  }
  function ld(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function ud(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function cd(e, t, n) {
    return (Ci & 21) === 0 ? (e.baseState && (e.baseState = !1, Gt = !0), e.memoizedState = n) : (fn(n, t) || (n = Bu(), mt.lanes |= n, Ti |= n, e.baseState = !0), t);
  }
  function jp(e, t) {
    var n = et;
    et = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = qo.transition;
    qo.transition = {};
    try {
      e(!1), t();
    } finally {
      et = n, qo.transition = r;
    }
  }
  function dd() {
    return on().memoizedState;
  }
  function xp(e, t, n) {
    var r = ai(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, hd(e)) fd(t, n);
    else if (n = Kc(e, t, n, r), n !== null) {
      var l = Vt();
      yn(n, e, r, l), md(n, t, r);
    }
  }
  function wp(e, t, n) {
    var r = ai(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (hd(e)) fd(t, l);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer, h !== null)) try {
        var v = t.lastRenderedState, x = h(v, n);
        if (l.hasEagerState = !0, l.eagerState = x, fn(x, v)) {
          var T = t.interleaved;
          T === null ? (l.next = l, Wo(t)) : (l.next = T.next, T.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Kc(e, t, l, r), n !== null && (l = Vt(), yn(n, e, r, l), md(n, t, r));
    }
  }
  function hd(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function fd(e, t) {
    Xs = ua = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function md(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ao(e, n);
    }
  }
  var ha = { readContext: an, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, Sp = { readContext: an, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: id, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ca(
      4194308,
      4,
      ad.bind(null, t, e),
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
    var r = wn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = xp.bind(null, mt, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: td, useDebugValue: rl, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = td(!1), t = e[0];
    return e = jp.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = mt, l = wn();
    if (dt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Tt === null) throw Error(o(349));
      (Ci & 30) !== 0 || Jc(r, t, n);
    }
    l.memoizedState = n;
    var h = { value: n, getSnapshot: t };
    return l.queue = h, id(qc.bind(
      null,
      r,
      h,
      e
    ), [e]), r.flags |= 2048, er(9, Xc.bind(null, r, h, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = Tt.identifierPrefix;
    if (dt) {
      var n = Ln, r = Pn;
      n = (r & ~(1 << 32 - gt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = qs++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = gp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Ep = {
    readContext: an,
    useCallback: ld,
    useContext: an,
    useEffect: sl,
    useImperativeHandle: od,
    useInsertionEffect: sd,
    useLayoutEffect: rd,
    useMemo: ud,
    useReducer: nl,
    useRef: nd,
    useState: function() {
      return nl(Zs);
    },
    useDebugValue: rl,
    useDeferredValue: function(e) {
      var t = on();
      return cd(t, wt.memoizedState, e);
    },
    useTransition: function() {
      var e = nl(Zs)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: Qc,
    useSyncExternalStore: Yc,
    useId: dd,
    unstable_isNewReconciler: !1
  }, Np = { readContext: an, useCallback: ld, useContext: an, useEffect: sl, useImperativeHandle: od, useInsertionEffect: sd, useLayoutEffect: rd, useMemo: ud, useReducer: il, useRef: nd, useState: function() {
    return il(Zs);
  }, useDebugValue: rl, useDeferredValue: function(e) {
    var t = on();
    return wt === null ? t.memoizedState = e : cd(t, wt.memoizedState, e);
  }, useTransition: function() {
    var e = il(Zs)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: Qc, useSyncExternalStore: Yc, useId: dd, unstable_isNewReconciler: !1 };
  function pn(e, t) {
    if (e && e.defaultProps) {
      t = J({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function al(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : J({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var fa = { isMounted: function(e) {
    return (e = e._reactInternals) ? Mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Vt(), l = ai(e), h = On(r, l);
    h.payload = t, n != null && (h.callback = n), t = ni(e, h, l), t !== null && (yn(t, e, l, r), ra(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Vt(), l = ai(e), h = On(r, l);
    h.tag = 1, h.payload = t, n != null && (h.callback = n), t = ni(e, h, l), t !== null && (yn(t, e, l, r), ra(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Vt(), r = ai(e), l = On(n, r);
    l.tag = 2, t != null && (l.callback = t), t = ni(e, l, r), t !== null && (yn(t, e, r, n), ra(t, e, r));
  } };
  function pd(e, t, n, r, l, h, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, h, v) : t.prototype && t.prototype.isPureReactComponent ? !Bs(n, r) || !Bs(l, h) : !0;
  }
  function vd(e, t, n) {
    var r = !1, l = Zn, h = t.contextType;
    return typeof h == "object" && h !== null ? h = an(h) : (l = Wt(t) ? xi : $t.current, r = t.contextTypes, h = (r = r != null) ? qi(e, l) : Zn), t = new t(n, h), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = fa, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = h), t;
  }
  function kd(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && fa.enqueueReplaceState(t, t.state, null);
  }
  function ol(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Go(e);
    var h = t.contextType;
    typeof h == "object" && h !== null ? l.context = an(h) : (h = Wt(t) ? xi : $t.current, l.context = qi(e, h)), l.state = e.memoizedState, h = t.getDerivedStateFromProps, typeof h == "function" && (al(e, t, h, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && fa.enqueueReplaceState(l, l.state, null), aa(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function as(e, t) {
    try {
      var n = "", r = t;
      do
        n += _e(r), r = r.return;
      while (r);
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
  var Cp = typeof WeakMap == "function" ? WeakMap : Map;
  function yd(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ja || (ja = !0, El = r), ul(e, t);
    }, n;
  }
  function gd(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        ul(e, t);
      };
    }
    var h = e.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (n.callback = function() {
      ul(e, t), typeof r != "function" && (si === null ? si = /* @__PURE__ */ new Set([this]) : si.add(this));
      var v = t.stack;
      this.componentDidCatch(t.value, { componentStack: v !== null ? v : "" });
    }), n;
  }
  function jd(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Cp();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Bp.bind(null, e, t, n), t.then(e, e));
  }
  function xd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function wd(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ni(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Tp = z.ReactCurrentOwner, Gt = !1;
  function zt(e, t, n, r) {
    t.child = e === null ? Vc(t, null, n, r) : ns(t, e.child, n, r);
  }
  function Sd(e, t, n, r, l) {
    n = n.render;
    var h = t.ref;
    return ss(t, l), r = el(e, t, n, r, h, l), n = tl(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && n && Io(t), t.flags |= 1, zt(e, t, r, l), t.child);
  }
  function Ed(e, t, n, r, l) {
    if (e === null) {
      var h = n.type;
      return typeof h == "function" && !Al(h) && h.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = h, Nd(e, t, h, r, l)) : (e = Ca(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (h = e.child, (e.lanes & l) === 0) {
      var v = h.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Bs, n(v, r) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = li(h, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Nd(e, t, n, r, l) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (Bs(h, r) && e.ref === t.ref) if (Gt = !1, t.pendingProps = r = h, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Gt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return cl(e, t, n, r, l);
  }
  function Cd(e, t, n) {
    var r = t.pendingProps, l = r.children, h = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ot(ls, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = h !== null ? h.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ot(ls, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = h !== null ? h.baseLanes : n, ot(ls, en), en |= r;
    }
    else h !== null ? (r = h.baseLanes | n, t.memoizedState = null) : r = n, ot(ls, en), en |= r;
    return zt(e, t, l, n), t.child;
  }
  function Td(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function cl(e, t, n, r, l) {
    var h = Wt(n) ? xi : $t.current;
    return h = qi(t, h), ss(t, l), n = el(e, t, n, r, h, l), r = tl(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && r && Io(t), t.flags |= 1, zt(e, t, n, l), t.child);
  }
  function bd(e, t, n, r, l) {
    if (Wt(n)) {
      var h = !0;
      Xr(t);
    } else h = !1;
    if (ss(t, l), t.stateNode === null) pa(e, t), vd(t, n, r), ol(t, n, r, l), r = !0;
    else if (e === null) {
      var v = t.stateNode, x = t.memoizedProps;
      v.props = x;
      var T = v.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = an(F) : (F = Wt(n) ? xi : $t.current, F = qi(t, F));
      var Y = n.getDerivedStateFromProps, Z = typeof Y == "function" || typeof v.getSnapshotBeforeUpdate == "function";
      Z || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (x !== r || T !== F) && kd(t, v, r, F), ti = !1;
      var G = t.memoizedState;
      v.state = G, aa(t, r, v, l), T = t.memoizedState, x !== r || G !== T || Ht.current || ti ? (typeof Y == "function" && (al(t, n, Y, r), T = t.memoizedState), (x = ti || pd(t, n, x, r, G, T, F)) ? (Z || typeof v.UNSAFE_componentWillMount != "function" && typeof v.componentWillMount != "function" || (typeof v.componentWillMount == "function" && v.componentWillMount(), typeof v.UNSAFE_componentWillMount == "function" && v.UNSAFE_componentWillMount()), typeof v.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof v.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = T), v.props = r, v.state = T, v.context = F, r = x) : (typeof v.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      v = t.stateNode, Uc(e, t), x = t.memoizedProps, F = t.type === t.elementType ? x : pn(t.type, x), v.props = F, Z = t.pendingProps, G = v.context, T = n.contextType, typeof T == "object" && T !== null ? T = an(T) : (T = Wt(n) ? xi : $t.current, T = qi(t, T));
      var ve = n.getDerivedStateFromProps;
      (Y = typeof ve == "function" || typeof v.getSnapshotBeforeUpdate == "function") || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (x !== Z || G !== T) && kd(t, v, r, T), ti = !1, G = t.memoizedState, v.state = G, aa(t, r, v, l);
      var Ee = t.memoizedState;
      x !== Z || G !== Ee || Ht.current || ti ? (typeof ve == "function" && (al(t, n, ve, r), Ee = t.memoizedState), (F = ti || pd(t, n, F, r, G, Ee, T) || !1) ? (Y || typeof v.UNSAFE_componentWillUpdate != "function" && typeof v.componentWillUpdate != "function" || (typeof v.componentWillUpdate == "function" && v.componentWillUpdate(r, Ee, T), typeof v.UNSAFE_componentWillUpdate == "function" && v.UNSAFE_componentWillUpdate(r, Ee, T)), typeof v.componentDidUpdate == "function" && (t.flags |= 4), typeof v.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof v.componentDidUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof v.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Ee), v.props = r, v.state = Ee, v.context = T, r = F) : (typeof v.componentDidUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof v.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return dl(e, t, n, r, h, l);
  }
  function dl(e, t, n, r, l, h) {
    Td(e, t);
    var v = (t.flags & 128) !== 0;
    if (!r && !v) return l && Lc(t, n, !1), $n(e, t, h);
    r = t.stateNode, Tp.current = t;
    var x = v && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && v ? (t.child = ns(t, e.child, null, h), t.child = ns(t, null, x, h)) : zt(e, t, x, h), t.memoizedState = r.state, l && Lc(t, n, !0), t.child;
  }
  function Md(e) {
    var t = e.stateNode;
    t.pendingContext ? Ac(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ac(e, t.context, !1), Qo(e, t.containerInfo);
  }
  function _d(e, t, n, r, l) {
    return ts(), zo(l), t.flags |= 256, zt(e, t, n, r), t.child;
  }
  var hl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function fl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Ad(e, t, n) {
    var r = t.pendingProps, l = ft.current, h = !1, v = (t.flags & 128) !== 0, x;
    if ((x = v) || (x = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), x ? (h = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ot(ft, l & 1), e === null)
      return Bo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (v = r.children, e = r.fallback, h ? (r = t.mode, h = t.child, v = { mode: "hidden", children: v }, (r & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = v) : h = Ta(v, r, 0, null), e = Ai(e, r, n, null), h.return = t, e.return = t, h.sibling = e, t.child = h, t.child.memoizedState = fl(n), t.memoizedState = hl, e) : ml(t, v));
    if (l = e.memoizedState, l !== null && (x = l.dehydrated, x !== null)) return bp(e, t, v, r, x, l, n);
    if (h) {
      h = r.fallback, v = t.mode, l = e.child, x = l.sibling;
      var T = { mode: "hidden", children: r.children };
      return (v & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = T, t.deletions = null) : (r = li(l, T), r.subtreeFlags = l.subtreeFlags & 14680064), x !== null ? h = li(x, h) : (h = Ai(h, v, n, null), h.flags |= 2), h.return = t, r.return = t, r.sibling = h, t.child = r, r = h, h = t.child, v = e.child.memoizedState, v = v === null ? fl(n) : { baseLanes: v.baseLanes | n, cachePool: null, transitions: v.transitions }, h.memoizedState = v, h.childLanes = e.childLanes & ~n, t.memoizedState = hl, r;
    }
    return h = e.child, e = h.sibling, r = li(h, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ml(e, t) {
    return t = Ta({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ma(e, t, n, r) {
    return r !== null && zo(r), ns(t, e.child, null, n), e = ml(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function bp(e, t, n, r, l, h, v) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = ll(Error(o(422))), ma(e, t, v, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (h = r.fallback, l = t.mode, r = Ta({ mode: "visible", children: r.children }, l, 0, null), h = Ai(h, l, v, null), h.flags |= 2, r.return = t, h.return = t, r.sibling = h, t.child = r, (t.mode & 1) !== 0 && ns(t, e.child, null, v), t.child.memoizedState = fl(v), t.memoizedState = hl, h);
    if ((t.mode & 1) === 0) return ma(e, t, v, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var x = r.dgst;
      return r = x, h = Error(o(419)), r = ll(h, r, void 0), ma(e, t, v, r);
    }
    if (x = (v & e.childLanes) !== 0, Gt || x) {
      if (r = Tt, r !== null) {
        switch (v & -v) {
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
        l = (l & (r.suspendedLanes | v)) !== 0 ? 0 : l, l !== 0 && l !== h.retryLane && (h.retryLane = l, Rn(e, l), yn(r, e, l, -1));
      }
      return _l(), r = ll(Error(o(421))), ma(e, t, v, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = zp.bind(null, e), l._reactRetry = t, null) : (e = h.treeContext, Zt = Xn(l.nextSibling), qt = t, dt = !0, mn = null, e !== null && (sn[rn++] = Pn, sn[rn++] = Ln, sn[rn++] = wi, Pn = e.id, Ln = e.overflow, wi = t), t = ml(t, r.children), t.flags |= 4096, t);
  }
  function Pd(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ho(e.return, t, n);
  }
  function pl(e, t, n, r, l) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = r, h.tail = n, h.tailMode = l);
  }
  function Ld(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, h = r.tail;
    if (zt(e, t, r.children, n), r = ft.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Pd(e, n, t);
        else if (e.tag === 19) Pd(e, n, t);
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
      r &= 1;
    }
    if (ot(ft, r), (t.mode & 1) === 0) t.memoizedState = null;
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
  function Mp(e, t, n) {
    switch (t.tag) {
      case 3:
        Md(t), ts();
        break;
      case 5:
        Gc(t);
        break;
      case 1:
        Wt(t.type) && Xr(t);
        break;
      case 4:
        Qo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        ot(ia, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (ot(ft, ft.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Ad(e, t, n) : (ot(ft, ft.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        ot(ft, ft.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Ld(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ot(ft, ft.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Cd(e, t, n);
    }
    return $n(e, t, n);
  }
  var Rd, vl, Od, $d;
  Rd = function(e, t) {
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
  }, Od = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Ni(xn.current);
      var h = null;
      switch (n) {
        case "input":
          l = Ae(e, l), r = Ae(e, r), h = [];
          break;
        case "select":
          l = J({}, l, { value: void 0 }), r = J({}, r, { value: void 0 }), h = [];
          break;
        case "textarea":
          l = Fe(e, l), r = Fe(e, r), h = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Qr);
      }
      Oe(n, r);
      var v;
      n = null;
      for (F in l) if (!r.hasOwnProperty(F) && l.hasOwnProperty(F) && l[F] != null) if (F === "style") {
        var x = l[F];
        for (v in x) x.hasOwnProperty(v) && (n || (n = {}), n[v] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (c.hasOwnProperty(F) ? h || (h = []) : (h = h || []).push(F, null));
      for (F in r) {
        var T = r[F];
        if (x = l?.[F], r.hasOwnProperty(F) && T !== x && (T != null || x != null)) if (F === "style") if (x) {
          for (v in x) !x.hasOwnProperty(v) || T && T.hasOwnProperty(v) || (n || (n = {}), n[v] = "");
          for (v in T) T.hasOwnProperty(v) && x[v] !== T[v] && (n || (n = {}), n[v] = T[v]);
        } else n || (h || (h = []), h.push(
          F,
          n
        )), n = T;
        else F === "dangerouslySetInnerHTML" ? (T = T ? T.__html : void 0, x = x ? x.__html : void 0, T != null && x !== T && (h = h || []).push(F, T)) : F === "children" ? typeof T != "string" && typeof T != "number" || (h = h || []).push(F, "" + T) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (c.hasOwnProperty(F) ? (T != null && F === "onScroll" && ut("scroll", e), h || x === T || (h = [])) : (h = h || []).push(F, T));
      }
      n && (h = h || []).push("style", n);
      var F = h;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, $d = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function tr(e, t) {
    if (!dt) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function Ft(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function _p(e, t, n) {
    var r = t.pendingProps;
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
        return Wt(t.type) && Jr(), Ft(t), null;
      case 3:
        return r = t.stateNode, rs(), ct(Ht), ct($t), Xo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ta(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, mn !== null && (Tl(mn), mn = null))), vl(e, t), Ft(t), null;
      case 5:
        Yo(t);
        var l = Ni(Js.current);
        if (n = t.type, e !== null && t.stateNode != null) Od(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return Ft(t), null;
          }
          if (e = Ni(xn.current), ta(t)) {
            r = t.stateNode, n = t.type;
            var h = t.memoizedProps;
            switch (r[jn] = t, r[Hs] = h, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                ut("cancel", r), ut("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                ut("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Vs.length; l++) ut(Vs[l], r);
                break;
              case "source":
                ut("error", r);
                break;
              case "img":
              case "image":
              case "link":
                ut(
                  "error",
                  r
                ), ut("load", r);
                break;
              case "details":
                ut("toggle", r);
                break;
              case "input":
                ye(r, h), ut("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!h.multiple }, ut("invalid", r);
                break;
              case "textarea":
                Je(r, h), ut("invalid", r);
            }
            Oe(n, h), l = null;
            for (var v in h) if (h.hasOwnProperty(v)) {
              var x = h[v];
              v === "children" ? typeof x == "string" ? r.textContent !== x && (h.suppressHydrationWarning !== !0 && Gr(r.textContent, x, e), l = ["children", x]) : typeof x == "number" && r.textContent !== "" + x && (h.suppressHydrationWarning !== !0 && Gr(
                r.textContent,
                x,
                e
              ), l = ["children", "" + x]) : c.hasOwnProperty(v) && x != null && v === "onScroll" && ut("scroll", r);
            }
            switch (n) {
              case "input":
                ae(r), $e(r, h, !0);
                break;
              case "textarea":
                ae(r), Ot(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (r.onclick = Qr);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            v = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = at(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = v.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = v.createElement(n, { is: r.is }) : (e = v.createElement(n), n === "select" && (v = e, r.multiple ? v.multiple = !0 : r.size && (v.size = r.size))) : e = v.createElementNS(e, n), e[jn] = t, e[Hs] = r, Rd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (v = tt(n, r), n) {
                case "dialog":
                  ut("cancel", e), ut("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ut("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Vs.length; l++) ut(Vs[l], e);
                  l = r;
                  break;
                case "source":
                  ut("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  ut(
                    "error",
                    e
                  ), ut("load", e), l = r;
                  break;
                case "details":
                  ut("toggle", e), l = r;
                  break;
                case "input":
                  ye(e, r), l = Ae(e, r), ut("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = J({}, r, { value: void 0 }), ut("invalid", e);
                  break;
                case "textarea":
                  Je(e, r), l = Fe(e, r), ut("invalid", e);
                  break;
                default:
                  l = r;
              }
              Oe(n, l), x = l;
              for (h in x) if (x.hasOwnProperty(h)) {
                var T = x[h];
                h === "style" ? fe(e, T) : h === "dangerouslySetInnerHTML" ? (T = T ? T.__html : void 0, T != null && _t(e, T)) : h === "children" ? typeof T == "string" ? (n !== "textarea" || T !== "") && I(e, T) : typeof T == "number" && I(e, "" + T) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (c.hasOwnProperty(h) ? T != null && h === "onScroll" && ut("scroll", e) : T != null && K(e, h, T, v));
              }
              switch (n) {
                case "input":
                  ae(e), $e(e, r, !1);
                  break;
                case "textarea":
                  ae(e), Ot(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + Me(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, h = r.value, h != null ? Ge(e, !!r.multiple, h, !1) : r.defaultValue != null && Ge(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Qr);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Ft(t), null;
      case 6:
        if (e && t.stateNode != null) $d(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = Ni(Js.current), Ni(xn.current), ta(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[jn] = t, (h = r.nodeValue !== n) && (e = qt, e !== null)) switch (e.tag) {
              case 3:
                Gr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Gr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            h && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[jn] = t, t.stateNode = r;
        }
        return Ft(t), null;
      case 13:
        if (ct(ft), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (dt && Zt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Dc(), ts(), t.flags |= 98560, h = !1;
          else if (h = ta(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!h) throw Error(o(318));
              if (h = t.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(o(317));
              h[jn] = t;
            } else ts(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), h = !1;
          } else mn !== null && (Tl(mn), mn = null), h = !0;
          if (!h) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ft.current & 1) !== 0 ? St === 0 && (St = 3) : _l())), t.updateQueue !== null && (t.flags |= 4), Ft(t), null);
      case 4:
        return rs(), vl(e, t), e === null && Ks(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return Uo(t.type._context), Ft(t), null;
      case 17:
        return Wt(t.type) && Jr(), Ft(t), null;
      case 19:
        if (ct(ft), h = t.memoizedState, h === null) return Ft(t), null;
        if (r = (t.flags & 128) !== 0, v = h.rendering, v === null) if (r) tr(h, !1);
        else {
          if (St !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (v = oa(e), v !== null) {
              for (t.flags |= 128, tr(h, !1), r = v.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) h = n, e = r, h.flags &= 14680066, v = h.alternate, v === null ? (h.childLanes = 0, h.lanes = e, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = v.childLanes, h.lanes = v.lanes, h.child = v.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = v.memoizedProps, h.memoizedState = v.memoizedState, h.updateQueue = v.updateQueue, h.type = v.type, e = v.dependencies, h.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ot(ft, ft.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          h.tail !== null && ht() > us && (t.flags |= 128, r = !0, tr(h, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = oa(v), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), tr(h, !0), h.tail === null && h.tailMode === "hidden" && !v.alternate && !dt) return Ft(t), null;
          } else 2 * ht() - h.renderingStartTime > us && n !== 1073741824 && (t.flags |= 128, r = !0, tr(h, !1), t.lanes = 4194304);
          h.isBackwards ? (v.sibling = t.child, t.child = v) : (n = h.last, n !== null ? n.sibling = v : t.child = v, h.last = v);
        }
        return h.tail !== null ? (t = h.tail, h.rendering = t, h.tail = t.sibling, h.renderingStartTime = ht(), t.sibling = null, n = ft.current, ot(ft, r ? n & 1 | 2 : n & 1), t) : (Ft(t), null);
      case 22:
      case 23:
        return Ml(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Ap(e, t) {
    switch (Fo(t), t.tag) {
      case 1:
        return Wt(t.type) && Jr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return rs(), ct(Ht), ct($t), Xo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Yo(t), null;
      case 13:
        if (ct(ft), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          ts();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ct(ft), null;
      case 4:
        return rs(), null;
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
  var va = !1, Dt = !1, Pp = typeof WeakSet == "function" ? WeakSet : Set, xe = null;
  function os(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      pt(e, t, r);
    }
    else n.current = null;
  }
  function kl(e, t, n) {
    try {
      n();
    } catch (r) {
      pt(e, t, r);
    }
  }
  var Id = !1;
  function Lp(e, t) {
    if (Mo = $r, e = pc(), xo(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, h = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, h.nodeType;
          } catch {
            n = null;
            break e;
          }
          var v = 0, x = -1, T = -1, F = 0, Y = 0, Z = e, G = null;
          t: for (; ; ) {
            for (var ve; Z !== n || l !== 0 && Z.nodeType !== 3 || (x = v + l), Z !== h || r !== 0 && Z.nodeType !== 3 || (T = v + r), Z.nodeType === 3 && (v += Z.nodeValue.length), (ve = Z.firstChild) !== null; )
              G = Z, Z = ve;
            for (; ; ) {
              if (Z === e) break t;
              if (G === n && ++F === l && (x = v), G === h && ++Y === r && (T = v), (ve = Z.nextSibling) !== null) break;
              Z = G, G = Z.parentNode;
            }
            Z = ve;
          }
          n = x === -1 || T === -1 ? null : { start: x, end: T };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (_o = { focusedElem: e, selectionRange: n }, $r = !1, xe = t; xe !== null; ) if (t = xe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, xe = e;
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
              var Ce = Ee.memoizedProps, yt = Ee.memoizedState, P = t.stateNode, _ = P.getSnapshotBeforeUpdate(t.elementType === t.type ? Ce : pn(t.type, Ce), yt);
              P.__reactInternalSnapshotBeforeUpdate = _;
            }
            break;
          case 3:
            var R = t.stateNode.containerInfo;
            R.nodeType === 1 ? R.textContent = "" : R.nodeType === 9 && R.documentElement && R.removeChild(R.documentElement);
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
    return Ee = Id, Id = !1, Ee;
  }
  function nr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var h = l.destroy;
          l.destroy = void 0, h !== void 0 && kl(t, n, h);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function ka(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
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
  function Fd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Fd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[Hs], delete t[Ro], delete t[pp], delete t[vp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Dd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Bd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Dd(e.return)) return null;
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
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Qr));
    else if (r !== 4 && (e = e.child, e !== null)) for (gl(e, t, n), e = e.sibling; e !== null; ) gl(e, t, n), e = e.sibling;
  }
  function jl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (jl(e, t, n), e = e.sibling; e !== null; ) jl(e, t, n), e = e.sibling;
  }
  var Pt = null, vn = !1;
  function ii(e, t, n) {
    for (n = n.child; n !== null; ) zd(e, t, n), n = n.sibling;
  }
  function zd(e, t, n) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function") try {
      Nt.onCommitFiberUnmount(st, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Dt || os(n, t);
      case 6:
        var r = Pt, l = vn;
        Pt = null, ii(e, t, n), Pt = r, vn = l, Pt !== null && (vn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pt.removeChild(n.stateNode));
        break;
      case 18:
        Pt !== null && (vn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? Lo(e.parentNode, n) : e.nodeType === 1 && Lo(e, n), Rs(e)) : Lo(Pt, n.stateNode));
        break;
      case 4:
        r = Pt, l = vn, Pt = n.stateNode.containerInfo, vn = !0, ii(e, t, n), Pt = r, vn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Dt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var h = l, v = h.destroy;
            h = h.tag, v !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && kl(n, t, v), l = l.next;
          } while (l !== r);
        }
        ii(e, t, n);
        break;
      case 1:
        if (!Dt && (os(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (x) {
          pt(n, t, x);
        }
        ii(e, t, n);
        break;
      case 21:
        ii(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Dt = (r = Dt) || n.memoizedState !== null, ii(e, t, n), Dt = r) : ii(e, t, n);
        break;
      default:
        ii(e, t, n);
    }
  }
  function Vd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Pp()), t.forEach(function(r) {
        var l = Vp.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function kn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var h = e, v = t, x = v;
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
        zd(h, v, l), Pt = null, vn = !1;
        var T = l.alternate;
        T !== null && (T.return = null), l.return = null;
      } catch (F) {
        pt(l, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Kd(t, e), t = t.sibling;
  }
  function Kd(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (kn(t, e), Sn(e), r & 4) {
          try {
            nr(3, e, e.return), ka(3, e);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
          try {
            nr(5, e, e.return);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 1:
        kn(t, e), Sn(e), r & 512 && n !== null && os(n, n.return);
        break;
      case 5:
        if (kn(t, e), Sn(e), r & 512 && n !== null && os(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            I(l, "");
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var h = e.memoizedProps, v = n !== null ? n.memoizedProps : h, x = e.type, T = e.updateQueue;
          if (e.updateQueue = null, T !== null) try {
            x === "input" && h.type === "radio" && h.name != null && ge(l, h), tt(x, v);
            var F = tt(x, h);
            for (v = 0; v < T.length; v += 2) {
              var Y = T[v], Z = T[v + 1];
              Y === "style" ? fe(l, Z) : Y === "dangerouslySetInnerHTML" ? _t(l, Z) : Y === "children" ? I(l, Z) : K(l, Y, Z, F);
            }
            switch (x) {
              case "input":
                Se(l, h);
                break;
              case "textarea":
                rt(l, h);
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
            l[Hs] = h;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 6:
        if (kn(t, e), Sn(e), r & 4) {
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
        if (kn(t, e), Sn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Rs(t.containerInfo);
        } catch (Ce) {
          pt(e, e.return, Ce);
        }
        break;
      case 4:
        kn(t, e), Sn(e);
        break;
      case 13:
        kn(t, e), Sn(e), l = e.child, l.flags & 8192 && (h = l.memoizedState !== null, l.stateNode.isHidden = h, !h || l.alternate !== null && l.alternate.memoizedState !== null || (Sl = ht())), r & 4 && Vd(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Dt = (F = Dt) || Y, kn(t, e), Dt = F) : kn(t, e), Sn(e), r & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !Y && (e.mode & 1) !== 0) for (xe = e, Y = e.child; Y !== null; ) {
            for (Z = xe = Y; xe !== null; ) {
              switch (G = xe, ve = G.child, G.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  nr(4, G, G.return);
                  break;
                case 1:
                  os(G, G.return);
                  var Ee = G.stateNode;
                  if (typeof Ee.componentWillUnmount == "function") {
                    r = G, n = G.return;
                    try {
                      t = r, Ee.props = t.memoizedProps, Ee.state = t.memoizedState, Ee.componentWillUnmount();
                    } catch (Ce) {
                      pt(r, n, Ce);
                    }
                  }
                  break;
                case 5:
                  os(G, G.return);
                  break;
                case 22:
                  if (G.memoizedState !== null) {
                    Wd(Z);
                    continue;
                  }
              }
              ve !== null ? (ve.return = G, xe = ve) : Wd(Z);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, Z = e; ; ) {
            if (Z.tag === 5) {
              if (Y === null) {
                Y = Z;
                try {
                  l = Z.stateNode, F ? (h = l.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (x = Z.stateNode, T = Z.memoizedProps.style, v = T != null && T.hasOwnProperty("display") ? T.display : null, x.style.display = ue("display", v));
                } catch (Ce) {
                  pt(e, e.return, Ce);
                }
              }
            } else if (Z.tag === 6) {
              if (Y === null) try {
                Z.stateNode.nodeValue = F ? "" : Z.memoizedProps;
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
        kn(t, e), Sn(e), r & 4 && Vd(e);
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
            if (Dd(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (I(l, ""), r.flags &= -33);
            var h = Bd(e);
            jl(e, h, l);
            break;
          case 3:
          case 4:
            var v = r.stateNode.containerInfo, x = Bd(e);
            gl(e, x, v);
            break;
          default:
            throw Error(o(161));
        }
      } catch (T) {
        pt(e, e.return, T);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Rp(e, t, n) {
    xe = e, Ud(e);
  }
  function Ud(e, t, n) {
    for (var r = (e.mode & 1) !== 0; xe !== null; ) {
      var l = xe, h = l.child;
      if (l.tag === 22 && r) {
        var v = l.memoizedState !== null || va;
        if (!v) {
          var x = l.alternate, T = x !== null && x.memoizedState !== null || Dt;
          x = va;
          var F = Dt;
          if (va = v, (Dt = T) && !F) for (xe = l; xe !== null; ) v = xe, T = v.child, v.tag === 22 && v.memoizedState !== null ? Gd(l) : T !== null ? (T.return = v, xe = T) : Gd(l);
          for (; h !== null; ) xe = h, Ud(h), h = h.sibling;
          xe = l, va = x, Dt = F;
        }
        Hd(e);
      } else (l.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = l, xe = h) : Hd(e);
    }
  }
  function Hd(e) {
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
              var r = t.stateNode;
              if (t.flags & 4 && !Dt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : pn(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var h = t.updateQueue;
              h !== null && Wc(t, h, r);
              break;
            case 3:
              var v = t.updateQueue;
              if (v !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Wc(t, v, n);
              }
              break;
            case 5:
              var x = t.stateNode;
              if (n === null && t.flags & 4) {
                n = x;
                var T = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    T.autoFocus && n.focus();
                    break;
                  case "img":
                    T.src && (n.src = T.src);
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
                    var Z = Y.dehydrated;
                    Z !== null && Rs(Z);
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
  function Wd(e) {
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
  function Gd(e) {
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
            } catch (T) {
              pt(t, n, T);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (T) {
                pt(t, l, T);
              }
            }
            var h = t.return;
            try {
              yl(t);
            } catch (T) {
              pt(t, h, T);
            }
            break;
          case 5:
            var v = t.return;
            try {
              yl(t);
            } catch (T) {
              pt(t, v, T);
            }
        }
      } catch (T) {
        pt(t, t.return, T);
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
  var Op = Math.ceil, ya = z.ReactCurrentDispatcher, xl = z.ReactCurrentOwner, ln = z.ReactCurrentBatchConfig, Qe = 0, Tt = null, jt = null, Lt = 0, en = 0, ls = qn(0), St = 0, ir = null, Ti = 0, ga = 0, wl = 0, sr = null, Qt = null, Sl = 0, us = 1 / 0, In = null, ja = !1, El = null, si = null, xa = !1, ri = null, wa = 0, rr = 0, Nl = null, Sa = -1, Ea = 0;
  function Vt() {
    return (Qe & 6) !== 0 ? ht() : Sa !== -1 ? Sa : Sa = ht();
  }
  function ai(e) {
    return (e.mode & 1) === 0 ? 1 : (Qe & 2) !== 0 && Lt !== 0 ? Lt & -Lt : yp.transition !== null ? (Ea === 0 && (Ea = Bu()), Ea) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Yu(e.type)), e);
  }
  function yn(e, t, n, r) {
    if (50 < rr) throw rr = 0, Nl = null, Error(o(185));
    Ms(e, n, r), ((Qe & 2) === 0 || e !== Tt) && (e === Tt && ((Qe & 2) === 0 && (ga |= n), St === 4 && oi(e, Lt)), Yt(e, r), n === 1 && Qe === 0 && (t.mode & 1) === 0 && (us = ht() + 500, qr && ei()));
  }
  function Yt(e, t) {
    var n = e.callbackNode;
    ym(e, t);
    var r = Lr(e, e === Tt ? Lt : 0);
    if (r === 0) n !== null && Mr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Mr(n), t === 1) e.tag === 0 ? kp(Yd.bind(null, e)) : Rc(Yd.bind(null, e)), fp(function() {
        (Qe & 6) === 0 && ei();
      }), n = null;
      else {
        switch (zu(r)) {
          case 1:
            n = gn;
            break;
          case 4:
            n = L;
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
        n = ih(n, Qd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Qd(e, t) {
    if (Sa = -1, Ea = 0, (Qe & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (cs() && e.callbackNode !== n) return null;
    var r = Lr(e, e === Tt ? Lt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Na(e, r);
    else {
      t = r;
      var l = Qe;
      Qe |= 2;
      var h = Xd();
      (Tt !== e || Lt !== t) && (In = null, us = ht() + 500, Mi(e, t));
      do
        try {
          Fp();
          break;
        } catch (x) {
          Jd(e, x);
        }
      while (!0);
      Ko(), ya.current = h, Qe = l, jt !== null ? t = 0 : (Tt = null, Lt = 0, t = St);
    }
    if (t !== 0) {
      if (t === 2 && (l = so(e), l !== 0 && (r = l, t = Cl(e, l))), t === 1) throw n = ir, Mi(e, 0), oi(e, r), Yt(e, ht()), n;
      if (t === 6) oi(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !$p(l) && (t = Na(e, r), t === 2 && (h = so(e), h !== 0 && (r = h, t = Cl(e, h))), t === 1)) throw n = ir, Mi(e, 0), oi(e, r), Yt(e, ht()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            _i(e, Qt, In);
            break;
          case 3:
            if (oi(e, r), (r & 130023424) === r && (t = Sl + 500 - ht(), 10 < t)) {
              if (Lr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Vt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Po(_i.bind(null, e, Qt, In), t);
              break;
            }
            _i(e, Qt, In);
            break;
          case 4:
            if (oi(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var v = 31 - gt(r);
              h = 1 << v, v = t[v], v > l && (l = v), r &= ~h;
            }
            if (r = l, r = ht() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Op(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Po(_i.bind(null, e, Qt, In), r);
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
    return Yt(e, ht()), e.callbackNode === n ? Qd.bind(null, e) : null;
  }
  function Cl(e, t) {
    var n = sr;
    return e.current.memoizedState.isDehydrated && (Mi(e, t).flags |= 256), e = Na(e, t), e !== 2 && (t = Qt, Qt = n, t !== null && Tl(t)), e;
  }
  function Tl(e) {
    Qt === null ? Qt = e : Qt.push.apply(Qt, e);
  }
  function $p(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], h = l.getSnapshot;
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
      var n = 31 - gt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Yd(e) {
    if ((Qe & 6) !== 0) throw Error(o(327));
    cs();
    var t = Lr(e, 0);
    if ((t & 1) === 0) return Yt(e, ht()), null;
    var n = Na(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = so(e);
      r !== 0 && (t = r, n = Cl(e, r));
    }
    if (n === 1) throw n = ir, Mi(e, 0), oi(e, t), Yt(e, ht()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, _i(e, Qt, In), Yt(e, ht()), null;
  }
  function bl(e, t) {
    var n = Qe;
    Qe |= 1;
    try {
      return e(t);
    } finally {
      Qe = n, Qe === 0 && (us = ht() + 500, qr && ei());
    }
  }
  function bi(e) {
    ri !== null && ri.tag === 0 && (Qe & 6) === 0 && cs();
    var t = Qe;
    Qe |= 1;
    var n = ln.transition, r = et;
    try {
      if (ln.transition = null, et = 1, e) return e();
    } finally {
      et = r, ln.transition = n, Qe = t, (Qe & 6) === 0 && ei();
    }
  }
  function Ml() {
    en = ls.current, ct(ls);
  }
  function Mi(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, hp(n)), jt !== null) for (n = jt.return; n !== null; ) {
      var r = n;
      switch (Fo(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Jr();
          break;
        case 3:
          rs(), ct(Ht), ct($t), Xo();
          break;
        case 5:
          Yo(r);
          break;
        case 4:
          rs();
          break;
        case 13:
          ct(ft);
          break;
        case 19:
          ct(ft);
          break;
        case 10:
          Uo(r.type._context);
          break;
        case 22:
        case 23:
          Ml();
      }
      n = n.return;
    }
    if (Tt = e, jt = e = li(e.current, null), Lt = en = t, St = 0, ir = null, wl = ga = Ti = 0, Qt = sr = null, Ei !== null) {
      for (t = 0; t < Ei.length; t++) if (n = Ei[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, h = n.pending;
        if (h !== null) {
          var v = h.next;
          h.next = l, r.next = v;
        }
        n.pending = r;
      }
      Ei = null;
    }
    return e;
  }
  function Jd(e, t) {
    do {
      var n = jt;
      try {
        if (Ko(), la.current = ha, ua) {
          for (var r = mt.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          ua = !1;
        }
        if (Ci = 0, Ct = wt = mt = null, Xs = !1, qs = 0, xl.current = null, n === null || n.return === null) {
          St = 1, ir = t, jt = null;
          break;
        }
        e: {
          var h = e, v = n.return, x = n, T = t;
          if (t = Lt, x.flags |= 32768, T !== null && typeof T == "object" && typeof T.then == "function") {
            var F = T, Y = x, Z = Y.tag;
            if ((Y.mode & 1) === 0 && (Z === 0 || Z === 11 || Z === 15)) {
              var G = Y.alternate;
              G ? (Y.updateQueue = G.updateQueue, Y.memoizedState = G.memoizedState, Y.lanes = G.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var ve = xd(v);
            if (ve !== null) {
              ve.flags &= -257, wd(ve, v, x, h, t), ve.mode & 1 && jd(h, F, t), t = ve, T = F;
              var Ee = t.updateQueue;
              if (Ee === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(T), t.updateQueue = Ce;
              } else Ee.add(T);
              break e;
            } else {
              if ((t & 1) === 0) {
                jd(h, F, t), _l();
                break e;
              }
              T = Error(o(426));
            }
          } else if (dt && x.mode & 1) {
            var yt = xd(v);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), wd(yt, v, x, h, t), zo(as(T, x));
              break e;
            }
          }
          h = T = as(T, x), St !== 4 && (St = 2), sr === null ? sr = [h] : sr.push(h), h = v;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, t &= -t, h.lanes |= t;
                var P = yd(h, T, t);
                Hc(h, P);
                break e;
              case 1:
                x = T;
                var _ = h.type, R = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof _.getDerivedStateFromError == "function" || R !== null && typeof R.componentDidCatch == "function" && (si === null || !si.has(R)))) {
                  h.flags |= 65536, t &= -t, h.lanes |= t;
                  var te = gd(h, x, t);
                  Hc(h, te);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        Zd(n);
      } catch (be) {
        t = be, jt === n && n !== null && (jt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Xd() {
    var e = ya.current;
    return ya.current = ha, e === null ? ha : e;
  }
  function _l() {
    (St === 0 || St === 3 || St === 2) && (St = 4), Tt === null || (Ti & 268435455) === 0 && (ga & 268435455) === 0 || oi(Tt, Lt);
  }
  function Na(e, t) {
    var n = Qe;
    Qe |= 2;
    var r = Xd();
    (Tt !== e || Lt !== t) && (In = null, Mi(e, t));
    do
      try {
        Ip();
        break;
      } catch (l) {
        Jd(e, l);
      }
    while (!0);
    if (Ko(), Qe = n, ya.current = r, jt !== null) throw Error(o(261));
    return Tt = null, Lt = 0, St;
  }
  function Ip() {
    for (; jt !== null; ) qd(jt);
  }
  function Fp() {
    for (; jt !== null && !_r(); ) qd(jt);
  }
  function qd(e) {
    var t = nh(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? Zd(e) : jt = t, xl.current = null;
  }
  function Zd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = _p(n, t, en), n !== null) {
          jt = n;
          return;
        }
      } else {
        if (n = Ap(n, t), n !== null) {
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
    var r = et, l = ln.transition;
    try {
      ln.transition = null, et = 1, Dp(e, t, n, r);
    } finally {
      ln.transition = l, et = r;
    }
    return null;
  }
  function Dp(e, t, n, r) {
    do
      cs();
    while (ri !== null);
    if ((Qe & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var h = n.lanes | n.childLanes;
    if (gm(e, h), e === Tt && (jt = Tt = null, Lt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || xa || (xa = !0, ih(pe, function() {
      return cs(), null;
    })), h = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || h) {
      h = ln.transition, ln.transition = null;
      var v = et;
      et = 1;
      var x = Qe;
      Qe |= 4, xl.current = null, Lp(e, n), Kd(n, e), rp(_o), $r = !!Mo, _o = Mo = null, e.current = n, Rp(n), io(), Qe = x, et = v, ln.transition = h;
    } else e.current = n;
    if (xa && (xa = !1, ri = e, wa = l), h = e.pendingLanes, h === 0 && (si = null), Un(n.stateNode), Yt(e, ht()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (ja) throw ja = !1, e = El, El = null, e;
    return (wa & 1) !== 0 && e.tag !== 0 && cs(), h = e.pendingLanes, (h & 1) !== 0 ? e === Nl ? rr++ : (rr = 0, Nl = e) : rr = 0, ei(), null;
  }
  function cs() {
    if (ri !== null) {
      var e = zu(wa), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, ri === null) var r = !1;
        else {
          if (e = ri, ri = null, wa = 0, (Qe & 6) !== 0) throw Error(o(331));
          var l = Qe;
          for (Qe |= 4, xe = e.current; xe !== null; ) {
            var h = xe, v = h.child;
            if ((xe.flags & 16) !== 0) {
              var x = h.deletions;
              if (x !== null) {
                for (var T = 0; T < x.length; T++) {
                  var F = x[T];
                  for (xe = F; xe !== null; ) {
                    var Y = xe;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        nr(8, Y, h);
                    }
                    var Z = Y.child;
                    if (Z !== null) Z.return = Y, xe = Z;
                    else for (; xe !== null; ) {
                      Y = xe;
                      var G = Y.sibling, ve = Y.return;
                      if (Fd(Y), Y === F) {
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
            if ((h.subtreeFlags & 2064) !== 0 && v !== null) v.return = h, xe = v;
            else e: for (; xe !== null; ) {
              if (h = xe, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  nr(9, h, h.return);
              }
              var P = h.sibling;
              if (P !== null) {
                P.return = h.return, xe = P;
                break e;
              }
              xe = h.return;
            }
          }
          var _ = e.current;
          for (xe = _; xe !== null; ) {
            v = xe;
            var R = v.child;
            if ((v.subtreeFlags & 2064) !== 0 && R !== null) R.return = v, xe = R;
            else e: for (v = _; xe !== null; ) {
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
              if (x === v) {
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
            Nt.onPostCommitFiberRoot(st, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        et = n, ln.transition = t;
      }
    }
    return !1;
  }
  function eh(e, t, n) {
    t = as(n, t), t = yd(e, t, 1), e = ni(e, t, 1), t = Vt(), e !== null && (Ms(e, 1, t), Yt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) eh(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        eh(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (si === null || !si.has(r))) {
          e = as(n, e), e = gd(t, e, 1), t = ni(t, e, 1), e = Vt(), t !== null && (Ms(t, 1, e), Yt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Bp(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Vt(), e.pingedLanes |= e.suspendedLanes & n, Tt === e && (Lt & n) === n && (St === 4 || St === 3 && (Lt & 130023424) === Lt && 500 > ht() - Sl ? Mi(e, 0) : wl |= n), Yt(e, t);
  }
  function th(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Pr, Pr <<= 1, (Pr & 130023424) === 0 && (Pr = 4194304)));
    var n = Vt();
    e = Rn(e, t), e !== null && (Ms(e, t, n), Yt(e, n));
  }
  function zp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), th(e, n);
  }
  function Vp(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    r !== null && r.delete(t), th(e, n);
  }
  var nh;
  nh = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Gt = !1, Mp(e, t, n);
      Gt = (e.flags & 131072) !== 0;
    }
    else Gt = !1, dt && (t.flags & 1048576) !== 0 && Oc(t, ea, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        pa(e, t), e = t.pendingProps;
        var l = qi(t, $t.current);
        ss(t, n), l = el(null, t, r, e, l, n);
        var h = tl();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Wt(r) ? (h = !0, Xr(t)) : h = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Go(t), l.updater = fa, t.stateNode = l, l._reactInternals = t, ol(t, r, e, n), t = dl(null, t, r, !0, h, n)) : (t.tag = 0, dt && h && Io(t), zt(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (pa(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Up(r), e = pn(r, e), l) {
            case 0:
              t = cl(null, t, r, e, n);
              break e;
            case 1:
              t = bd(null, t, r, e, n);
              break e;
            case 11:
              t = Sd(null, t, r, e, n);
              break e;
            case 14:
              t = Ed(null, t, r, pn(r.type, e), n);
              break e;
          }
          throw Error(o(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : pn(r, l), cl(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : pn(r, l), bd(e, t, r, l, n);
      case 3:
        e: {
          if (Md(t), e === null) throw Error(o(387));
          r = t.pendingProps, h = t.memoizedState, l = h.element, Uc(e, t), aa(t, r, null, n);
          var v = t.memoizedState;
          if (r = v.element, h.isDehydrated) if (h = { element: r, isDehydrated: !1, cache: v.cache, pendingSuspenseBoundaries: v.pendingSuspenseBoundaries, transitions: v.transitions }, t.updateQueue.baseState = h, t.memoizedState = h, t.flags & 256) {
            l = as(Error(o(423)), t), t = _d(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = as(Error(o(424)), t), t = _d(e, t, r, n, l);
            break e;
          } else for (Zt = Xn(t.stateNode.containerInfo.firstChild), qt = t, dt = !0, mn = null, n = Vc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (ts(), r === l) {
              t = $n(e, t, n);
              break e;
            }
            zt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Gc(t), e === null && Bo(t), r = t.type, l = t.pendingProps, h = e !== null ? e.memoizedProps : null, v = l.children, Ao(r, l) ? v = null : h !== null && Ao(r, h) && (t.flags |= 32), Td(e, t), zt(e, t, v, n), t.child;
      case 6:
        return e === null && Bo(t), null;
      case 13:
        return Ad(e, t, n);
      case 4:
        return Qo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ns(t, null, r, n) : zt(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : pn(r, l), Sd(e, t, r, l, n);
      case 7:
        return zt(e, t, t.pendingProps, n), t.child;
      case 8:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, h = t.memoizedProps, v = l.value, ot(ia, r._currentValue), r._currentValue = v, h !== null) if (fn(h.value, v)) {
            if (h.children === l.children && !Ht.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (h = t.child, h !== null && (h.return = t); h !== null; ) {
            var x = h.dependencies;
            if (x !== null) {
              v = h.child;
              for (var T = x.firstContext; T !== null; ) {
                if (T.context === r) {
                  if (h.tag === 1) {
                    T = On(-1, n & -n), T.tag = 2;
                    var F = h.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var Y = F.pending;
                      Y === null ? T.next = T : (T.next = Y.next, Y.next = T), F.pending = T;
                    }
                  }
                  h.lanes |= n, T = h.alternate, T !== null && (T.lanes |= n), Ho(
                    h.return,
                    n,
                    t
                  ), x.lanes |= n;
                  break;
                }
                T = T.next;
              }
            } else if (h.tag === 10) v = h.type === t.type ? null : h.child;
            else if (h.tag === 18) {
              if (v = h.return, v === null) throw Error(o(341));
              v.lanes |= n, x = v.alternate, x !== null && (x.lanes |= n), Ho(v, n, t), v = h.sibling;
            } else v = h.child;
            if (v !== null) v.return = h;
            else for (v = h; v !== null; ) {
              if (v === t) {
                v = null;
                break;
              }
              if (h = v.sibling, h !== null) {
                h.return = v.return, v = h;
                break;
              }
              v = v.return;
            }
            h = v;
          }
          zt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, ss(t, n), l = an(l), r = r(l), t.flags |= 1, zt(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = pn(r, t.pendingProps), l = pn(r.type, l), Ed(e, t, r, l, n);
      case 15:
        return Nd(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : pn(r, l), pa(e, t), t.tag = 1, Wt(r) ? (e = !0, Xr(t)) : e = !1, ss(t, n), vd(t, r, l), ol(t, r, l, n), dl(null, t, r, !0, e, n);
      case 19:
        return Ld(e, t, n);
      case 22:
        return Cd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function ih(e, t) {
    return At(e, t);
  }
  function Kp(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, r) {
    return new Kp(e, t, n, r);
  }
  function Al(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Up(e) {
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
  function Ca(e, t, n, r, l, h) {
    var v = 2;
    if (r = e, typeof e == "function") Al(e) && (v = 1);
    else if (typeof e == "string") v = 5;
    else e: switch (e) {
      case O:
        return Ai(n.children, l, h, t);
      case C:
        v = 8, l |= 8;
        break;
      case B:
        return e = un(12, n, t, l | 2), e.elementType = B, e.lanes = h, e;
      case q:
        return e = un(13, n, t, l), e.elementType = q, e.lanes = h, e;
      case se:
        return e = un(19, n, t, l), e.elementType = se, e.lanes = h, e;
      case ce:
        return Ta(n, l, h, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case W:
            v = 10;
            break e;
          case me:
            v = 9;
            break e;
          case Te:
            v = 11;
            break e;
          case U:
            v = 14;
            break e;
          case de:
            v = 16, r = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = un(v, n, t, l), t.elementType = e, t.type = r, t.lanes = h, t;
  }
  function Ai(e, t, n, r) {
    return e = un(7, e, r, t), e.lanes = n, e;
  }
  function Ta(e, t, n, r) {
    return e = un(22, e, r, t), e.elementType = ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Pl(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function Ll(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Hp(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ro(0), this.expirationTimes = ro(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ro(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Rl(e, t, n, r, l, h, v, x, T) {
    return e = new Hp(e, t, n, x, T), t === 1 ? (t = 1, h === !0 && (t |= 8)) : t = 0, h = un(3, null, null, t), e.current = h, h.stateNode = e, h.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Go(h), e;
  }
  function Wp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: X, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function sh(e) {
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
      if (Wt(n)) return Pc(e, n, t);
    }
    return t;
  }
  function rh(e, t, n, r, l, h, v, x, T) {
    return e = Rl(n, r, !0, e, l, h, v, x, T), e.context = sh(null), n = e.current, r = Vt(), l = ai(n), h = On(r, l), h.callback = t ?? null, ni(n, h, l), e.current.lanes = l, Ms(e, l, r), Yt(e, r), e;
  }
  function ba(e, t, n, r) {
    var l = t.current, h = Vt(), v = ai(l);
    return n = sh(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(h, v), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ni(l, t, v), e !== null && (yn(e, l, v, h), ra(e, l, v)), v;
  }
  function Ma(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function ah(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ol(e, t) {
    ah(e, t), (e = e.alternate) && ah(e, t);
  }
  function Gp() {
    return null;
  }
  var oh = typeof reportError == "function" ? reportError : function(e) {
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
      var t = Uu();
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
  function lh() {
  }
  function Qp(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var h = r;
        r = function() {
          var F = Ma(v);
          h.call(F);
        };
      }
      var v = rh(t, r, e, 0, null, !1, !1, "", lh);
      return e._reactRootContainer = v, e[_n] = v.current, Ks(e.nodeType === 8 ? e.parentNode : e), bi(), v;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var x = r;
      r = function() {
        var F = Ma(T);
        x.call(F);
      };
    }
    var T = Rl(e, 0, !1, null, null, !1, !1, "", lh);
    return e._reactRootContainer = T, e[_n] = T.current, Ks(e.nodeType === 8 ? e.parentNode : e), bi(function() {
      ba(t, T, n, r);
    }), T;
  }
  function Pa(e, t, n, r, l) {
    var h = n._reactRootContainer;
    if (h) {
      var v = h;
      if (typeof l == "function") {
        var x = l;
        l = function() {
          var T = Ma(v);
          x.call(T);
        };
      }
      ba(t, v, e, l);
    } else v = Qp(n, t, e, l, r);
    return Ma(v);
  }
  Vu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = bs(t.pendingLanes);
          n !== 0 && (ao(t, n | 1), Yt(t, ht()), (Qe & 6) === 0 && (us = ht() + 500, ei()));
        }
        break;
      case 13:
        bi(function() {
          var r = Rn(e, 1);
          if (r !== null) {
            var l = Vt();
            yn(r, e, 1, l);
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
  }, Ku = function(e) {
    if (e.tag === 13) {
      var t = ai(e), n = Rn(e, t);
      if (n !== null) {
        var r = Vt();
        yn(n, e, t, r);
      }
      Ol(e, t);
    }
  }, Uu = function() {
    return et;
  }, Hu = function(e, t) {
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
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Yr(r);
              if (!l) throw Error(o(90));
              oe(r), Se(r, l);
            }
          }
        }
        break;
      case "textarea":
        rt(e, n);
        break;
      case "select":
        t = n.value, t != null && Ge(e, !!n.multiple, t, !1);
    }
  }, Er = bl, Ns = bi;
  var Yp = { usingClientEntryPoint: !1, Events: [Ws, Ji, Yr, vi, Es, bl] }, ar = { findFiberByHostInstance: ji, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Jp = { bundleType: ar.bundleType, version: ar.version, rendererPackageName: ar.rendererPackageName, rendererConfig: ar.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: z.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Tr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ar.findFiberByHostInstance || Gp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var La = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!La.isDisabled && La.supportsFiber) try {
      st = La.inject(Jp), Nt = La;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Yp, Jt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Il(t)) throw Error(o(200));
    return Wp(e, t, null, n);
  }, Jt.createRoot = function(e, t) {
    if (!Il(e)) throw Error(o(299));
    var n = !1, r = "", l = oh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Rl(e, 1, !1, null, null, n, !1, r, l), e[_n] = t.current, Ks(e.nodeType === 8 ? e.parentNode : e), new $l(t);
  }, Jt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Tr(t), e = e === null ? null : e.stateNode, e;
  }, Jt.flushSync = function(e) {
    return bi(e);
  }, Jt.hydrate = function(e, t, n) {
    if (!Aa(t)) throw Error(o(200));
    return Pa(null, e, t, !0, n);
  }, Jt.hydrateRoot = function(e, t, n) {
    if (!Il(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, l = !1, h = "", v = oh;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (h = n.identifierPrefix), n.onRecoverableError !== void 0 && (v = n.onRecoverableError)), t = rh(t, null, e, 1, n ?? null, l, !1, h, v), e[_n] = t.current, Ks(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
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
  }, Jt.unstable_batchedUpdates = bl, Jt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Aa(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Pa(e, t, n, !1, r);
  }, Jt.version = "18.3.1-next-f1338f8080-20240426", Jt;
}
var vh;
function rv() {
  if (vh) return Bl.exports;
  vh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), Bl.exports = sv(), Bl.exports;
}
var kh;
function av() {
  if (kh) return Ra;
  kh = 1;
  var s = rv();
  return Ra.createRoot = s.createRoot, Ra.hydrateRoot = s.hydrateRoot, Ra;
}
var ov = av();
const lv = (() => {
  const s = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), d = { pentatonic: 15, "3nps": 17 }, f = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], y = ["ohut e", "B", "G", "D", "A", "paksu E"], p = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], j = {
    mp: {
      name: "mollipentatoninen",
      base: p,
      add: [],
      hint: "Kokeile samaa boksia doorisessa, fryygisessä tai aiolisessa moodissa."
    },
    dorian: {
      name: "doorinen",
      base: p,
      add: [[2, "2"], [9, "6"]],
      hint: "Lisäsävelet: 2. aste ja luonnollinen 6. aste – jazzia ja funkia."
    },
    phrygian: {
      name: "fryyginen",
      base: p,
      add: [[1, "♭2"], [8, "♭6"]],
      hint: "Alennettu 2. ja 6. aste antavat moodille tumman sävyn."
    },
    aeolian: {
      name: "aiolinen",
      base: p,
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
  }, M = 0, N = w.rail, S = 42, $ = 54, D = 34, K = 11, z = (M + N) / 2, V = S + (u.length - 1) * D + 30, X = (ne) => N + ne * $, O = (ne) => ne === 0 ? z : X(ne) - $ / 2, C = (ne) => S + ne * D;
  let B = 0;
  function W({ count: ne, cell: ae, row: oe, firstY: we, dimmed: Ae = [] }) {
    const ye = w.rail, ge = ye + ne * ae, Se = we - oe * 0.46, $e = we + oe * 5.46, Pe = (Fe) => ye + (Fe - 0.5) * ae, Be = "neck-" + ++B;
    let Ge = `<defs><linearGradient id="${Be}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${w.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Be}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${w.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${ye}" y="${Se}" width="${ne * ae}" height="${$e - Se}" rx="3" fill="url(#${Be}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Fe = 1; Fe <= ne; Fe++) {
      const Je = ye + Fe * ae, rt = Fe % 12 === 0;
      Ge += `<text x="${Pe(Fe)}" y="${Se - 10}" fill="${rt ? "#e7c78e" : "#afc1c9"}" font-size="${rt ? 13 : 12}" font-weight="${rt ? 750 : 550}" text-anchor="middle">${Fe}</text>
        <line x1="${Je}" y1="${Se}" x2="${Je}" y2="${$e}" stroke="${w.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ge += `<rect x="${ye}" y="${Se}" width="4" height="${$e - Se}" rx="1.5" fill="url(#${Be}-nut)"/>`;
    for (const Fe of w.markers.filter((Je) => Je <= ne))
      for (const Je of Fe % 12 ? [2.5] : [1.5, 3.5])
        Ge += `<circle cx="${Pe(Fe)}" cy="${we + Je * oe}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Fe, Je) => {
      const rt = we + Je * oe;
      Ge += `<line x1="${ye}" x2="${ge}" y1="${rt}" y2="${rt}" stroke="${w.string}" stroke-width="${1 + Je * 0.32}" opacity="${Ae[Je] ? ".35" : 0.49 + Je * 0.06}"/>`;
    }), Ge;
  }
  function me(ne, ae, oe) {
    const we = i.indexOf(s[ne][0]) + Number(oe.slice(-1)) - 1, Ae = we % i.length, ye = o[Ae] + 12 * Math.floor(we / i.length), ge = ne + ae - ye;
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
  function se(ne, ae, oe) {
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
      const Se = ge - 1, $e = oe === "3nps" ? se(ne, Se, ye) : q(ne, Se, ae.base === g), Pe = Ae === void 0 ? [$e] : U($e, Ae);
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
  function b(ne, ae) {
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
    const Pe = [...u].reverse(), Be = ae.filter((Ve) => Ve > 0), Fe = !Be.length || Math.max(...Be) <= 4 && (ae.includes(0) || Math.min(...Be) === 1) ? 1 : Math.min(...Be), Je = (Ve) => 24 + Ve * 14, rt = (Ve) => 30 + (Ve - Fe) * 18 + 18 / 2, Ot = 102;
    let at = '<svg class="chord-svg" viewBox="0 0 108 ' + (Ot + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + we + "-ote paksusta kielestä ohueen: " + ae.map((Ve) => Ve ?? "x").join(" ") + '">';
    for (let Ve = 0; Ve <= 4; Ve++)
      at += '<line class="' + (Ve === 0 && Fe === 1 ? "nut" : "fret") + '" x1="' + Je(0) + '" y1="' + (30 + Ve * 18) + '" x2="' + Je(5) + '" y2="' + (30 + Ve * 18) + '"/>';
    return ae.forEach((Ve, nt) => {
      at += '<line class="string" x1="' + Je(nt) + '" y1="30" x2="' + Je(nt) + '" y2="' + Ot + '"/>';
    }), Fe > 1 && (at += '<text class="fret-label" x="15" y="' + (rt(Fe) + 4) + '">' + Fe + "</text>"), oe && (at += '<rect class="barre" x="' + (Je(oe.from) - 6.5) + '" y="' + (rt(oe.fret) - 6.5) + '" width="' + ((oe.to - oe.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ae.forEach((Ve, nt) => {
      if (Ve === null) {
        at += '<text class="marker" x="' + Je(nt) + '" y="22">×</text>';
        return;
      }
      const _t = (Pe[nt] + Ve) % 12 === ne;
      if (Ve === 0) {
        at += '<circle class="open' + (_t ? " root-open" : "") + '" cx="' + Je(nt) + '" cy="18" r="4.5"/>';
        return;
      }
      oe && Ve === oe.fret && nt >= oe.from && nt <= oe.to && !_t || (at += '<circle class="' + (_t ? "root" : "tone") + '" cx="' + Je(nt) + '" cy="' + rt(Ve) + '" r="6.5"/>');
    }), at + "</svg>";
  }
  function ie(ne, ae) {
    const oe = new URLSearchParams(location.search), we = s.indexOf(oe.get("toonikka")), Ae = oe.get("asteikko");
    return {
      rootPC: we === -1 ? ne : we,
      scaleId: Object.hasOwn(j, Ae) ? Ae : ae
    };
  }
  function Me(ne, ae, oe) {
    return ne + "?" + new URLSearchParams({ toonikka: s[ae], asteikko: oe });
  }
  function De(ne, ae, oe, {
    boxes: we = [],
    onlyBoxNotes: Ae = !1,
    automatic: ye = !0,
    focusDegree: ge = "",
    grip: Se = null,
    barre: $e = null,
    label: Pe = s[ne] + " " + ae.name,
    notes: Be = null,
    targets: Ge = !1,
    muteFret: Fe = null
  } = {}) {
    const rt = X(oe) + 2, Ot = ye ? 680 : Math.ceil(rt * 0.64), at = we.flatMap((ue) => ue.positions), Ve = {};
    ae.base.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !1 }), ae.add.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !0 });
    const nt = u.map((ue, fe) => !!Se && Se[fe] === null), _t = !!Se && Fe !== null, I = y.filter((ue, fe) => nt[fe]).reverse(), he = Pe + ". " + oe + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (I.length ? " Soittamatta jäävät kielet: " + I.join(", ") + "." : "");
    let re = '<svg viewBox="0 0 ' + rt + " " + V + '" style="min-width:' + Ot + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ge ? "group" : "img") + '" aria-label="' + he + '">';
    if (re += W({
      count: oe,
      cell: $,
      row: D,
      firstY: S,
      dimmed: nt.map((ue) => ue && !_t)
    }), we.forEach(({ number: ue, positions: fe }) => {
      fe.forEach((je) => {
        const Oe = je.partial ? "box-highlight box-partial" : "box-highlight";
        re += '<g class="' + Oe + '" data-box="' + ue + '" aria-hidden="true">';
        const tt = je.strings.find((Et) => Et.length), vt = (O(tt[0]) + O(tt.at(-1))) / 2;
        re += '<text class="box-number" x="' + vt + '" y="' + (V - 2) + '">' + ue + "</text>", je.strings.forEach((Et, Tn) => {
          if (!Et.length) return;
          const nn = O(Et[0]) - 16, Bt = O(Et.at(-1)) - O(Et[0]) + 32;
          re += '<rect class="box-band" x="' + nn + '" y="' + (C(Tn) - 14) + '" width="' + Bt + '" height="28" rx="14"/>';
        }), re += "</g>";
      });
    }), u.forEach((ue, fe) => {
      const je = C(fe);
      nt[fe] && !_t ? re += '<text class="muted-mark" x="' + z + '" y="' + (je + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : nt[fe] && Fe === 0 || (re += '<line x1="' + (M + 4) + '" y1="' + je + '" x2="' + (N - 4) + '" y2="' + je + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), re += '<text x="7" y="' + (je + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[fe] + "</text>";
    }), Se && $e && $e.fret >= 1 && $e.fret <= oe) {
      const ue = C($e.from), fe = C($e.to), je = Math.min(ue, fe) - 6, Oe = Math.max(ue, fe) + 6;
      re += '<rect class="barre-indicator" x="' + (O($e.fret) - 7) + '" y="' + je + '" width="14" height="' + (Oe - je) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ge && (re += '<g class="fret-targets">', u.forEach((ue, fe) => {
      for (let je = 0; je <= oe; je++) {
        const Oe = je ? y[fe] + "-kieli, " + je + ". nauha" : "vapaa " + y[fe] + "-kieli", tt = je ? $ : N;
        re += '<rect class="fret-target" role="button" tabindex="0" data-string="' + fe + '" data-fret="' + je + '" data-midi="' + (ue + je) + '" aria-label="' + Oe + '" x="' + (O(je) - tt / 2) + '" y="' + (C(fe) - D / 2) + '" width="' + tt + '" height="' + D + '" fill="transparent"/>';
      }
    }), re += "</g>"), (Be ?? []).forEach(({ string: ue, fret: fe, label: je, kind: Oe }) => {
      re += '<g class="octave-note octave-' + Oe + '">', re += '<circle cx="' + O(fe) + '" cy="' + C(ue) + '" r="' + K + '"/>', re += '<text x="' + O(fe) + '" y="' + (C(ue) + 3.5) + '" font-size="' + (je.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + je + "</text>", re += "</g>";
    }), Se && (re += '<g class="grip-notes">'), (Be ? [] : u).forEach((ue, fe) => {
      for (let je = 0; je <= oe; je++) {
        const Oe = (ue + je) % 12;
        if (!(Oe in Ve) || Se && Se[fe] !== je || Ae && !at.some(({ strings: Bt }) => {
          const bn = Bt[fe];
          return bn.length > 0 && je >= bn[0] && je <= bn.at(-1);
        })) continue;
        const tt = Ve[Oe], vt = tt.deg === "1", Et = tt.added ? "#f0a13c" : vt ? "#4b2fd6" : "#6d4aff", Tn = tt.added ? "#1a1430" : "#fff";
        tt.deg === ge && (re += '<circle class="focus-note" cx="' + O(je) + '" cy="' + C(fe) + '" r="14.5"/>');
        const nn = Se ? ' data-string="' + (fe + 1) + '" data-fret="' + je + '" data-degree="' + tt.deg + '"' : "";
        re += "<circle" + nn + ' cx="' + O(je) + '" cy="' + C(fe) + '" r="' + K + '" fill="' + Et + '" stroke="' + (vt ? "#fff" : "#1a1430") + '" stroke-width="' + (vt ? 2.5 : 1) + '"/>', re += '<text x="' + O(je) + '" y="' + (C(fe) + 3.5) + '" font-size="' + (tt.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Tn + '" text-anchor="middle">' + tt.deg + "</text>";
      }
    }), Se && (re += "</g>"), _t && nt.forEach((ue, fe) => {
      if (!ue) return;
      const je = O(Fe), Oe = C(fe);
      re += '<g class="muted-mark grip-mute" data-string="' + (fe + 1) + '" data-fret="' + Fe + '">', re += '<circle cx="' + je + '" cy="' + Oe + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', re += '<text x="' + je + '" y="' + (Oe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', re += "</g>";
    }), re += "</svg>", re;
  }
  return {
    neckStyle: w,
    neckSurface: W,
    STRING_NAMES: k,
    CHROM: s,
    OPEN_PITCHES: u,
    PENT_MAJ: g,
    SCALES: j,
    noteName: me,
    scaleNotes: Te,
    scaleTriads: b,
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
globalThis.MusicMapFretboard = lv;
function Kl(s) {
  return 440 * Math.pow(2, (s - 69) / 12);
}
function uv(s) {
  return 69 + 12 * Math.log2(s / 440);
}
function cv(s) {
  const i = uv(s), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ke = globalThis.MusicMapFretboard, Ye = (s) => (s % 12 + 12) % 12, dv = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], hv = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (s, i = !1, o = !1) => (i ? hv : dv)[Ye(s)] + (o ? Math.floor(s / 12) - 1 : ""), hi = (s) => Ke.CHROM[Ye(s)], mr = (s, i, o) => Ke.noteName(Ye(s), i, o);
function fv(s, i) {
  const o = Math.floor(s / 12) - 1;
  return i[0] === "B" && Ye(s) < 2 ? o - 1 : i[0] === "C" && Ye(s) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], _u = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], mf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], mv = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], $i = (s) => s === 0 ? "vapaa kieli" : `${s}. nauha`, We = (s, i) => ({ string: s, fret: i, midi: Ke.OPEN_PITCHES[s] + i });
function ws(s, i, o) {
  return [...s].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (c, d) => We(u, i + d)));
}
const Ze = (s) => `${s.string}:${s.fret}`, Oi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, pf = (s, i) => i === "maj" ? `${hi(s)}-duurisointu` : i === "min" ? `${hi(s)}-mollisointu` : `${hi(s)}7-sointu`, pr = [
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
], yh = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function vf(s, i) {
  const o = yh[i] ?? yh.E, u = Ye(s - o.root);
  return o.frets.flatMap((c, d) => c === null ? [] : [We(d, c + u)]);
}
const lu = "writes", kf = "writeRevision", yf = "writeId", Ii = 2e3, pv = 5e3, gf = 2e3;
let Pi;
function jr() {
  if (Pi) return Pi;
  const s = new Promise((i, o) => {
    let u = !0;
    const c = () => {
      u = !1, clearTimeout(f);
    }, d = (k) => {
      c(), o(new Error(k));
    }, f = setTimeout(() => d("Selaintietokanta ei vastannut."), Ii), m = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      k.onupgradeneeded = (y) => {
        u ? y.oldVersion === 0 && k.result.createObjectStore(lu) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const y = k.result;
        if (!u) {
          y.close();
          return;
        }
        c(), y.onversionchange = y.onclose = () => {
          y.close(), Pi === s && (Pi = void 0);
        }, i(y);
      }, k.onerror = k.onblocked = m;
    } catch {
      m();
    }
  });
  return Pi = s, s.catch(() => {
    Pi === s && (Pi = void 0);
  }), s;
}
const vv = new Uint32Array([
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
function fi(s) {
  const i = new TextEncoder().encode(s), o = i.length + 9 + 63 >>> 6, u = new Uint32Array(o * 16);
  for (let m = 0; m < i.length; m++) u[m >>> 2] |= i[m] << 24 - (m & 3) * 8;
  u[i.length >>> 2] |= 128 << 24 - (i.length & 3) * 8;
  const c = i.length * 8;
  u[o * 16 - 1] = c >>> 0, u[o * 16 - 2] = Math.floor(c / 4294967296);
  const d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), f = new Uint32Array(64);
  for (let m = 0; m < o; m++) {
    for (let S = 0; S < 16; S++) f[S] = u[m * 16 + S];
    for (let S = 16; S < 64; S++) {
      const $ = f[S - 15], D = f[S - 2];
      f[S] = f[S - 16] + (($ >>> 7 | $ << 25) ^ ($ >>> 18 | $ << 14) ^ $ >>> 3) + f[S - 7] + ((D >>> 17 | D << 15) ^ (D >>> 19 | D << 13) ^ D >>> 10);
    }
    let k = d[0], y = d[1], p = d[2], g = d[3], j = d[4], w = d[5], M = d[6], N = d[7];
    for (let S = 0; S < 64; S++) {
      const $ = N + ((j >>> 6 | j << 26) ^ (j >>> 11 | j << 21) ^ (j >>> 25 | j << 7)) + (j & w ^ ~j & M) + vv[S] + f[S] | 0, D = ((k >>> 2 | k << 30) ^ (k >>> 13 | k << 19) ^ (k >>> 22 | k << 10)) + (k & y ^ k & p ^ y & p) | 0;
      N = M, M = w, w = j, j = g + $ | 0, g = p, p = y, y = k, k = $ + D | 0;
    }
    d[0] += k, d[1] += y, d[2] += p, d[3] += g, d[4] += j, d[5] += w, d[6] += M, d[7] += N;
  }
  return Array.from(d, (m) => m.toString(16).padStart(8, "0")).join("");
}
function ps(s) {
  try {
    const i = JSON.parse(s ?? "null"), o = i?.[kf];
    return {
      version: i?.version,
      id: i?.[yf],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function kv(s, i, o) {
  return i === void 0 ? s : { ...s, [kf]: i, [yf]: o };
}
function yv(s) {
  return s ? "revision" in s ? { last: { ...s, version: ps(s.raw ?? null).version } } : s : {};
}
function Fa(s, i) {
  return s.revision === i.revision && s.id === i.id;
}
function Cn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function qa(s, i, o, u) {
  return new Promise((c, d) => {
    const f = o - Date.now();
    if (f <= 0) {
      d(Cn());
      return;
    }
    const m = s.transaction(lu, "readwrite", { durability: "strict" });
    let k = !0, y;
    const p = () => {
      k = !1, clearTimeout(j);
    }, g = (w) => {
      if (k) {
        p();
        try {
          m.abort();
        } catch {
        }
        d(w);
      }
    }, j = setTimeout(() => g(Cn()), f);
    m.oncomplete = () => {
      k && (p(), c(y));
    }, m.onabort = () => {
      k && (p(), d(m.error ?? Cn()));
    };
    try {
      const w = m.objectStore(lu), M = w.get(i);
      M.onsuccess = () => {
        if (k) {
          if (Date.now() >= o) {
            g(Cn());
            return;
          }
          try {
            y = u(yv(M.result), w);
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
function Au(s, i) {
  if (s === null) return "tyhja";
  let o;
  try {
    o = JSON.parse(s);
  } catch {
    return "rikkinainen";
  }
  return !o || typeof o != "object" || Array.isArray(o) ? "rikkinainen" : i ? i.includes(o.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function gv(s, i) {
  const o = new Set((s.known ?? []).map((c) => c.digest)), u = s.confirmed?.predecessor;
  return u && o.add(u), i !== void 0 && o.add(fi(i)), o;
}
function uu(s, i, o, u, c) {
  if (o === i) return { kind: "ajantasainen" };
  if (o === null) return { kind: "puuttuu" };
  const d = fi(o);
  if (gv(s, c).has(d)) return { kind: "vanhempi", digest: d };
  const f = s.kept?.find((k) => k.digest === d);
  if (f) return { kind: f.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: d };
  const m = Au(o, u);
  return { kind: m === "tunnettu" ? "eriava" : m === "tyhja" ? "puuttuu" : m, digest: d };
}
const cu = (s) => s === "eriava" || s === "tuntematon" || s === "rikkinainen";
function Da(s, i, o, u, c) {
  const d = s ?? [];
  return d.some((f) => f.digest === o) ? d : [...d, { digest: o, raw: i, reason: u, at: Date.now(), revision: c }].slice(-3);
}
function Ul(s, ...i) {
  let o = s ?? [];
  for (const u of i)
    u && !o.some((c) => c.digest === u.digest) && (o = [...o, u]);
  return o.slice(-16);
}
function hs(s, i, o, u) {
  const c = {
    raw: o,
    mirrored: i === "ajantasainen",
    mirror: i,
    kept: (s.kept ?? []).map(({ digest: d, reason: f, at: m, raw: k }) => ({ digest: d, reason: f, at: m, bytes: k.length }))
  };
  return s.ambiguous && (c.ambiguous = s.ambiguous), u && (c.unknown = u), c;
}
function Ri(s) {
  const i = {};
  for (const [o, u] of Object.entries(s))
    u !== void 0 && !(Array.isArray(u) && !u.length) && (i[o] = u);
  return i;
}
function jf(s, i, o) {
  const u = ps(i), c = s.intent;
  let d = s.ambiguous;
  const f = Math.max(s.last?.revision ?? 0, c?.revision ?? 0, u.revision ?? 0), m = Date.now() - o >= gf;
  if (c && Fa(c, u)) return { raw: i, floor: f, ambiguous: d };
  if (c) {
    if (!m) return { raw: i, floor: f, ambiguous: d, wait: !0 };
    d = { kind: "aie", revision: c.revision, id: c.id, mirror: i === null ? null : fi(i), at: Date.now() };
  }
  const k = s.last;
  return !k || Fa(k, u) ? { raw: i, floor: f, ambiguous: d } : k.raw !== void 0 && Fa(k, ps(k.raw)) ? { raw: k.raw, floor: f, ambiguous: d, predecessor: k.predecessor, authoritative: !0 } : m ? (d ??= { kind: "kuittaus", revision: k.revision, id: k.id, mirror: i === null ? null : fi(i), at: Date.now() }, { raw: i, floor: f, ambiguous: d }) : { raw: i, floor: f, ambiguous: d, wait: !0 };
}
const xf = /* @__PURE__ */ Symbol("näkyvyysraja");
function wf(s, i) {
  try {
    return s.getItem(i);
  } catch {
    return;
  }
}
function jv(s, i, o, u, c, d, f, m) {
  const k = wf(u, o);
  if (m.forget && k === void 0) throw Cn();
  const y = s.confirmed;
  let { kept: p, known: g, ambiguous: j } = s, w, M;
  if (y) {
    if (w = y.raw, M = y.revision, k !== void 0) {
      const K = uu(s, y.raw, k, m.versions);
      cu(K.kind) && (p = Da(p, k, K.digest, K.kind, y.revision));
    }
    g = Ul(
      g,
      { revision: y.revision, digest: y.digest ?? fi(y.raw) },
      y.predecessor ? { revision: 0, digest: y.predecessor } : void 0
    );
  } else {
    if (k === void 0) throw Cn();
    const K = jf(s, k, f);
    if (K.wait) return xf;
    if ({ raw: w, floor: M, ambiguous: j } = K, K.authoritative) {
      const z = uu(s, w, k, m.versions, K.predecessor);
      cu(z.kind) && (p = Da(p, k, z.digest, z.kind, M));
    }
  }
  const N = w === null ? null : y?.digest ?? fi(w);
  !y && N && (g = Ul(g, { revision: ps(w).revision ?? 0, digest: N }));
  const S = Au(w, m.versions);
  if (m.replace !== void 0 ? m.replace !== N : S === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const $ = Math.max(M, ps(w).revision ?? 0, j?.revision ?? 0) + 1;
  if (!Number.isSafeInteger($)) throw Cn();
  const D = c(w, $, d);
  if (D === void 0) {
    const K = Ri(y ? { ...s, kept: p, known: s.known } : { ...s, intent: j && s.intent ? void 0 : s.intent, ambiguous: j, kept: p });
    return JSON.stringify(K) !== JSON.stringify(Ri(s)) && i.put(K, o), { raw: w };
  }
  if (!Fa({ revision: $, id: d }, ps(D))) throw Cn();
  if (w !== null && (S === "tuntematon" || S === "rikkinainen") && (p = Da(p, w, N, S, M)), m.forget) {
    const K = [...s.kept ?? [], ...p ?? []].filter((z) => z.reason !== "tuntematon");
    g = Ul(g, ...K.map((z) => ({ revision: 0, digest: z.digest }))), p = void 0, j = void 0;
  }
  return i.put(Ri({
    confirmed: { revision: $, id: d, raw: D, predecessor: N, mirrored: !1, digest: fi(D) },
    known: g,
    kept: p,
    ambiguous: j
  }), o), { raw: D };
}
const Sf = /* @__PURE__ */ Symbol("julkaise uudelleen");
function xv(s, i, o, u, c, d) {
  const f = s.confirmed, m = wf(u, o);
  if (!f) {
    if (m === void 0) throw Cn();
    const g = jf(s, m, d), w = Au(g.raw, c.versions) === "tuntematon" && g.raw !== null ? { digest: fi(g.raw), where: "tallenne" } : void 0;
    return hs(
      { ...s, ambiguous: g.wait ? s.ambiguous : g.ambiguous },
      g.raw === m ? "ajantasainen" : "odottaa",
      g.raw,
      w
    );
  }
  if (m === void 0) return hs(s, "lukuvirhe", f.raw);
  const k = uu(s, f.raw, m, c.versions), y = c.forget && (k.kind === "eriava" || k.kind === "rikkinainen");
  if (cu(k.kind) && !y && !s.kept?.some((g) => g.digest === k.digest))
    return i.put(Ri({ ...s, kept: Da(s.kept, m, k.digest, k.kind, f.revision) }), o), Sf;
  if (k.kind === "tuntematon" && c.replace !== k.digest)
    return hs(s, "tuntematon", f.raw, { digest: k.digest, where: "peili" });
  if (k.kind !== "ajantasainen")
    try {
      u.setItem(o, f.raw);
    } catch {
      return hs(s, "odottaa", f.raw);
    }
  const p = f.mirrored ? s : { ...s, confirmed: { ...f, mirrored: !0 } };
  return p !== s && i.put(Ri(p), o), hs(p, "ajantasainen", f.raw);
}
async function Za(s, i, o, u, c = {}) {
  const d = Date.now();
  for (let f = 0; f < 3; f++) {
    const m = await qa(s, i, u, (k, y) => xv(k, y, i, o, c, d));
    if (m !== Sf) return m;
  }
  throw Cn();
}
const wv = (s) => new Promise((i) => setTimeout(i, s));
function Sv(s, i, o, u = {}) {
  return xr(s, async () => {
    const c = await jr();
    return Za(c, s, i, Date.now() + Ii, { versions: u.versions });
  }, o);
}
function Ev(s, i, o, u, c = {}) {
  return xr(s, async () => {
    const d = await jr(), f = Date.now();
    let m = f + Ii;
    const k = crypto.randomUUID();
    let y;
    for (; !y; ) {
      const p = await qa(
        d,
        s,
        m,
        (g, j) => jv(g, j, s, i, o, k, f, c)
      );
      p !== xf ? y = p : (m = Math.max(m, f + gf + Ii), await wv(25));
    }
    try {
      return await Za(d, s, i, Math.max(m, Date.now() + 500), c);
    } catch {
      return { ...hs({}, "odottaa", y.raw), unread: !0 };
    }
  }, u);
}
function Nv(s, i) {
  return xr(s, async () => {
    const o = await jr();
    return qa(o, s, Date.now() + Ii, (u) => ({ copies: u.kept ?? [], ambiguous: u.ambiguous }));
  }, i);
}
function Cv(s) {
  const i = { digests: s.kept.filter((o) => o.reason !== "tuntematon").map((o) => o.digest) };
  if (s.ambiguous) {
    const { kind: o, revision: u, id: c } = s.ambiguous;
    i.ambiguous = { kind: o, revision: u, id: c };
  }
  return i;
}
const Tv = (s, i) => s.kind === i.kind && s.revision === i.revision && s.id === i.id;
function bv(s, i, o, u, c = {}) {
  return xr(s, async () => {
    const d = await jr(), f = Date.now() + Ii, m = new Set(o.digests);
    return await qa(d, s, f, (k, y) => {
      const p = k.kept?.filter((j) => !m.has(j.digest)), g = k.ambiguous && o.ambiguous && Tv(k.ambiguous, o.ambiguous) ? void 0 : k.ambiguous;
      (p?.length !== k.kept?.length || g !== k.ambiguous) && y.put(Ri({ ...k, kept: p, ambiguous: g }), s);
    }), Za(d, s, i, f, { versions: c.versions });
  }, u);
}
function Mv(s, i, o, u, c = {}) {
  return xr(s, async () => {
    const d = await jr();
    return Za(d, s, i, Date.now() + Ii, { versions: c.versions, replace: o });
  }, u);
}
async function xr(s, i, o) {
  if (!o) return i();
  const u = new AbortController();
  let c = !1, d;
  try {
    return await new Promise((f, m) => {
      d = setTimeout(() => {
        m(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, pv), o.request(s, { signal: u.signal }, () => {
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
}, ci = (s, i, o, u) => typeof s == "number" && Number.isFinite(s) ? Math.max(i, Math.min(o, s)) : u, En = (s, i, o) => i.includes(s) ? s : o;
function vr(s) {
  const i = { ...Ba };
  i.mode = En(s.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(s.strings) ? [...new Set(s.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, u) => o - u) : i.strings, i.strings.length || (i.strings = [...Ba.strings]), i.min = Math.round(ci(s.min, 0, 24, i.min)), i.max = Math.round(ci(s.max, i.min, 24, Math.max(i.min, i.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof s[o] == "boolean" && (i[o] = s[o]);
  return i.check = En(s.check, ["class", "pitch"], i.check), i.input = En(s.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(s.rounds) ? s.rounds : i.rounds, i.root = Math.round(ci(s.root, 0, 11, i.root)), i.scale = typeof s.scale == "string" && Object.hasOwn(Ke.SCALES, s.scale) ? s.scale : i.scale, i.box = Math.round(ci(s.box, 0, 5, i.box)), i.order = En(s.order, ["random", "up", "down"], i.order), i.chord = En(s.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = En(s.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = En(s.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(s.intervals) ? [...new Set(s.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, u) => o - u) : i.intervals, i.intervals.length || (i.intervals = [...Ba.intervals]), i.direction = En(s.direction, ["up", "down", "both"], i.direction), i.hints = En(s.hints, ["off", "always", "fade"], i.hints), i.activity = En(s.activity, ["play", "degree"], i.activity), i.minRms = ci(s.minRms, 1e-3, 0.15, i.minRms), i.clarity = ci(s.clarity, 0.85, 0.99, i.clarity), i.stability = ci(s.stability, 120, 800, i.stability), i.cents = ci(s.cents, 10, 45, i.cents), i.device = typeof s.device == "string" ? s.device.slice(0, 256) : "", i;
}
function gh(s, i) {
  const o = new URLSearchParams(s), u = { ...i };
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
  return vr(u);
}
function _v(s) {
  return "kitaraharjoittelija.html?" + new URLSearchParams({
    tila: s.mode,
    toonikka: Ke.CHROM[s.root],
    asteikko: s.scale,
    alku: String(s.min),
    loppu: String(s.max),
    boksi: String(s.box),
    kierros: String(s.rounds),
    tarkistus: s.check,
    muoto: s.shape,
    sointu: s.chord,
    jarjestys: s.order,
    vastaus: s.input,
    vihjeet: s.hints,
    tehtava: s.activity,
    sointuaste: s.chordTone,
    suunta: s.direction,
    kielet: s.strings.map((i) => i + 1).join(","),
    intervallit: s.intervals.join(","),
    kromaattinen: s.accidentals ? "1" : "0",
    alennukset: s.flats ? "1" : "0",
    kertaus: s.weak ? "1" : "0",
    vertailu: s.reference ? "1" : "0"
  });
}
const Fi = (s) => s.mode === "ear-note" ? "note" : ["scale", "chord"].includes(s.mode) && s.activity === "degree" ? "degree" : s.input, Bn = (s) => s.mode === "scale" && s.order !== "random", Ef = (s) => ["note", "degree"].includes(Fi(s)) ? "class" : Bn(s) ? "pitch" : s.check, Oa = (s) => Fi(s) === "mic", Fn = "musiikin-kartta:harjoittelu", Pu = 3, lr = [1, 2, Pu], za = () => ({ version: Pu, settings: { ...Ba }, stats: {}, recent: [], sessions: [] }), Nf = (s) => `${s.input}:${s.check}:${s.hint ? "guided" : "solo"}:${s.item}`, dn = (s) => typeof s == "number" && Number.isFinite(s) && s >= 0;
function Av(s) {
  return !!s && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => dn(s[i])) && s.correct <= s.attempts && (s.errors === void 0 || dn(s.errors)) && (s.ema === void 0 || dn(s.ema) && s.ema <= 1) && (s.emaMs === void 0 || dn(s.emaMs));
}
function Pv(s) {
  return !!s && typeof s.id == "string" && dn(s.count) && dn(s.first) && s.first <= s.count && dn(s.ms) && dn(s.at) && (s.solo === void 0 || dn(s.solo) && s.solo <= s.count) && (s.soloFirst === void 0 || dn(s.soloFirst) && s.soloFirst <= (s.solo ?? s.count));
}
function Hl(s) {
  if (!s) return za();
  const i = JSON.parse(s);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((f) => !Av(f))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((f) => !f || typeof f.id != "string" || !dn(f.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((f) => !Pv(f)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = vr(i.settings ?? {}), c = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (u.hints = "off");
  const d = {
    version: Pu,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([f, m]) => [f, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (d.notice = "hints-default"), dn(i.replacedAt) && (d.replacedAt = i.replacedAt), d;
}
const jh = 2500, Lv = 8e3, xh = 0.3, kr = (s) => s.ema ?? s.correct / s.attempts, yr = (s) => s.emaMs ?? s.totalMs / s.attempts;
function Lu(s) {
  if (!s?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (yr(s) - jh) / (Lv - jh)));
  return kr(s) * 0.65 + i * 0.35;
}
function Rv(s) {
  return !s || s.attempts < 3 ? 3 : 0.25 + (1 - Lu(s)) * 3;
}
class wh {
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
  /**
   * Luettiinko `evidence` viimeksi IndexedDB:stä (UUSI-01.7, S2-02). false = julkaisu tai luku epäonnistui, joten
   * kopioiden tila voi olla vanhentunut, eikä niiden poistumista saa ilmoittaa.
   */
  evidenceRead = !1;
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
    this.evidenceRead = !1, this.warning = "Selaintallennusta ei voitu vahvistaa. Auki olevan kierroksen vahvistamattomat vastaukset voi ladata erikseen.";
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
    this.evidence = i.unread ? { ...this.evidence, mirror: o } : { mirror: o, kept: u, ambiguous: c, unknown: d }, this.evidenceRead = !i.unread, this.stored = i.raw;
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
      return this.applyResult(await Sv(Fn, this.storage, this.locks, { versions: lr })), !0;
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
    const { copies: i, ambiguous: o } = await Nv(Fn, this.locks);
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
    return this.evidenceAction((o) => bv(Fn, o, i, this.locks, { versions: lr }));
  }
  /** Erikseen vahvistettu korvaus: tuntematon yhteensopivuuskopio korvataan vahvistetulla sisällöllä. */
  replaceUnknownMirror() {
    const i = this.evidence.unknown?.where === "peili" ? this.evidence.unknown.digest : void 0;
    return i ? this.evidenceAction((o) => Mv(Fn, o, i, this.locks, { versions: lr })) : Promise.resolve();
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
    }, m = (y, p, g) => {
      let j;
      try {
        j = Hl(y);
      } catch (M) {
        if (!u) throw M;
        let N;
        try {
          N = JSON.parse(y ?? "null")?.version;
        } catch {
        }
        if (N !== void 0 && !lr.includes(N) && c.replace === void 0) throw M;
        j = this.data;
      }
      const w = i(j);
      return w && JSON.stringify(kv(w, p, g));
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
        this.applyResult(await Ev(Fn, k, m, this.locks, { ...c, versions: lr })), o && this.pending.delete(o);
      } catch {
        f();
      }
      this.notify();
    }), this.queue;
  }
  settings(i, o = this.data.settings) {
    const u = Object.keys(i).filter((d) => JSON.stringify(i[d]) !== JSON.stringify(o[d])), c = Object.fromEntries(u.map((d) => [d, i[d]]));
    return this.edit((d) => ({ ...d, settings: vr({ ...d.settings, ...c }) }));
  }
  dismissNotice() {
    return this.edit((i) => (delete i.notice, i));
  }
  record(i, o) {
    return this.pending.set(i.id, { result: i, failed: !1 }), this.notify(), this.edit((u) => {
      if (i.at <= (u.replacedAt ?? -1) || u.recent.some((k) => k.id === i.id)) return;
      const c = Nf(i), d = u.stats[c] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, f = Number(i.first), m = {
        attempts: d.attempts + 1,
        correct: d.correct + f,
        errors: d.errors + i.errors,
        totalMs: d.totalMs + i.ms,
        lastSeen: i.at,
        ema: d.attempts ? kr(d) + xh * (f - kr(d)) : f,
        emaMs: d.attempts ? yr(d) + xh * (i.ms - yr(d)) : i.ms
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
const Ov = 4e3, Sh = 12, $v = 1500;
function Iv(s, i) {
  const o = s.left + s.stickyLeft, u = s.right;
  let c = 0;
  if (i.left < o ? c = i.left - o - Sh : i.right > u && (c = i.right - u + Sh), c === 0) return null;
  const d = Math.max(0, Math.min(s.maxScroll, s.scrollLeft + c));
  return Math.abs(d - s.scrollLeft) < 1 ? null : d;
}
function Fv(s, i) {
  return i.right <= s.left + s.stickyLeft || i.left >= s.right;
}
function Cf(s, i, o, { stickySelector: u, enabled: c = !0, playback: d } = {}) {
  const f = A.useRef(0), m = A.useRef(!1), k = A.useRef(""), y = A.useRef(0), p = A.useRef(d);
  A.useEffect(() => {
    const g = s.current;
    if (!g || !c) return;
    const j = () => {
      f.current = Date.now() + Ov;
    }, w = () => {
      m.current = !0, j();
    }, M = () => {
      m.current && (m.current = !1, j());
    }, N = (S) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(S.key) && j();
    };
    return g.addEventListener("pointerdown", w, { passive: !0 }), g.addEventListener("touchstart", w, { passive: !0 }), g.addEventListener("wheel", j, { passive: !0 }), g.addEventListener("keydown", N), window.addEventListener("pointerup", M, { passive: !0 }), window.addEventListener("pointercancel", M, { passive: !0 }), window.addEventListener("touchend", M, { passive: !0 }), window.addEventListener("touchcancel", M, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", w), g.removeEventListener("touchstart", w), g.removeEventListener("wheel", j), g.removeEventListener("keydown", N), window.removeEventListener("pointerup", M), window.removeEventListener("pointercancel", M), window.removeEventListener("touchend", M), window.removeEventListener("touchcancel", M);
    };
  }, [s, c]), A.useLayoutEffect(() => {
    const g = d !== void 0 && !!d && d !== p.current;
    p.current = d, g && !m.current && (f.current = 0);
  }, [d]), A.useLayoutEffect(() => {
    d === void 0 && k.current === "" && o !== "" && Date.now() - y.current > $v && !m.current && (f.current = 0), k.current !== "" && o === "" && (y.current = Date.now()), k.current = o;
    const g = s.current;
    if (!g || !c || !o || m.current || Date.now() < f.current) return;
    const j = g.querySelector(i);
    if (!j || u && j.closest(u)) return;
    const w = g.getBoundingClientRect(), M = j.getBoundingClientRect(), N = u ? g.querySelector(u) : null, S = N && getComputedStyle(N).position === "sticky" ? N.getBoundingClientRect().width : 0, $ = {
      left: w.left,
      right: w.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: S
    }, D = Iv($, M);
    if (D === null) return;
    const z = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Fv($, M);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: D, behavior: z ? "auto" : "smooth" }) : g.scrollLeft = D;
  }, [s, i, o, u, c, d]);
}
const Dv = new Set(Ke.neckStyle.markers), Bv = Ke.STRING_NAMES;
function du({ string: s }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      s + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: Bv[s] })
    ] }),
    s === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : s === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Tf = (s) => ({ "--string-thickness": 1.25 + s * 0.45 + "px" }), zv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function bf({ min: s, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - s + 1 }, (o, u) => {
      const c = s + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Dv.has(c) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function mi({ area: s, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: c, caption: d = "Otelauta", follow: f = "hints", playback: m }) {
  const { strings: k, min: y, max: p } = s, g = Math.max(1, y), j = Math.max(0, p - g + 1), w = A.useMemo(() => {
    if (!j) return "";
    const C = 46, B = Ke.neckStyle.rail + (g - 1) * C, W = Ke.neckSurface({ count: p, cell: C, row: C, firstY: C / 2 }), me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${B} 0 ${j * C} ${6 * C}" preserveAspectRatio="none">${W}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(me)}")`;
  }, [g, j, p]), M = { "--cols": j, "--neck-surface": w }, [N, S] = A.useState({ string: Math.min(...k), fret: y }), $ = A.useRef(null), D = new Map(i.map((C) => [Ze(C), C])), K = i.map((C) => `${Ze(C)}${C.kind}`).join(",");
  A.useEffect(() => {
    if (f !== "hints") return;
    const C = $.current, B = C?.querySelector(".target, .anchor");
    C && B && !B.matches("th.open-fret") && (C.scrollLeft += B.getBoundingClientRect().left - C.getBoundingClientRect().left - C.clientWidth / 2 + B.clientWidth / 2);
  }, [K, f]), A.useEffect(() => {
    f === "playing" && $.current && ($.current.scrollLeft = 0);
  }, [f, y, p]);
  const z = i.find((C) => C.kind === "playing");
  Cf($, ".playing", z ? Ze(z) : "", { stickySelector: "tbody th", enabled: f === "playing", playback: m });
  const [V, X] = A.useState({ left: !1, right: !1 });
  A.useEffect(() => {
    const C = $.current;
    if (!C) return;
    const B = () => {
      const me = C.scrollLeft > 2, Te = C.scrollLeft + C.clientWidth < C.scrollWidth - 2;
      X((q) => q.left === me && q.right === Te ? q : { left: me, right: Te });
    };
    B(), C.addEventListener("scroll", B, { passive: !0 });
    const W = typeof ResizeObserver > "u" ? null : new ResizeObserver(B);
    return W?.observe(C), () => {
      C.removeEventListener("scroll", B), W?.disconnect();
    };
  }, [K, y, p]);
  const O = k.includes(N.string) && N.fret >= y && N.fret <= p ? N : { string: Math.min(...k), fret: y };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (V.left ? " more-left" : "") + (V.right ? " more-right" : ""), children: [
    (V.left || V.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      V.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      V.left && V.right ? "molemmilla puolilla" : V.right ? "oikealla" : "vasemmalla",
      V.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: $, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: M, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(bf, { min: g, max: p }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((C, B) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(B) ? "" : "unused", style: Tf(B), children: [
        y > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${B + 1}. kieli: ${tn[B]}${o.includes(B) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(du, { string: B }),
          o.includes(B) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        ws([B], y, p).map((W) => {
          const me = D.get(Ze(W)), Te = `${tn[B]}-kieli, ${$i(W.fret)}`, q = W.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(q, { scope: W.fret === 0 ? "row" : void 0, className: `${W.fret === 0 ? "open-fret " : ""}${me ? me.kind === "answer" ? "target" : me.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": B,
              "data-fret": W.fret,
              tabIndex: O.string === B && O.fret === W.fret ? 0 : -1,
              onFocus: () => S(W),
              onKeyDown: (se) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(se.key)) return;
                se.preventDefault();
                const U = [...k].sort((le, J) => le - J), de = U.indexOf(B), ce = se.key === "ArrowUp" ? U[Math.max(0, de - 1)] : se.key === "ArrowDown" ? U[Math.min(U.length - 1, de + 1)] : B, Q = se.key === "Home" ? y : se.key === "End" ? p : Math.max(y, Math.min(p, W.fret + (se.key === "ArrowRight" ? 1 : se.key === "ArrowLeft" ? -1 : 0)));
                se.currentTarget.closest("table")?.querySelector(`button[data-string="${ce}"][data-fret="${Q}"]`)?.focus();
              },
              disabled: u || !k.includes(B),
              "aria-label": Te + (me ? `, ${zv[me.kind]}${me.label ? " " + me.label : ""}` : ""),
              onClick: () => c?.(W),
              children: [
                W.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(du, { string: B }),
                  o.includes(B) && " ×"
                ] }),
                me ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: me.label || "●" }) : null
              ]
            }
          ) }, W.fret);
        })
      ] }, B)) })
    ] }) })
  ] });
}
function Vv({ area: s, stats: i, input: o, check: u, flats: c }) {
  const { strings: d, min: f, max: m } = s, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - f + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(bf, { min: f, max: m }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((y, p) => /* @__PURE__ */ a.jsxs("tr", { className: d.includes(p) ? "" : "unused", style: Tf(p), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${p + 1}. kieli: ${tn[p]}`, children: /* @__PURE__ */ a.jsx(du, { string: p }) }),
      ws([p], f, m).map((g) => {
        const j = Object.hasOwn(i, k + Ze(g)) ? i[k + Ze(g)] : void 0, w = Lu(j), M = w === null ? "unseen" : j.attempts < 3 ? "few" : w >= 0.8 ? "strong" : w >= 0.5 ? "growing" : "weak", N = `${tn[p]}-kieli, ${$i(g.fret)}, ${ze(g.midi, c)}`, S = j ? `${Math.round(w * 100)} %, ${j.correct}/${j.attempts} heti oikein, viime aikoina ${Math.round(kr(j) * 100)} % ja ${(yr(j) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${M}`, title: `${N}: ${S}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: w === null ? "·" : j.attempts < 3 ? "?" : Math.round(w * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            N,
            ": ",
            S
          ] })
        ] }, g.fret);
      })
    ] }, p)) })
  ] }) });
}
const Kv = (s) => s.mode === "scale" || s.mode === "chord" || s.mode === "caged", to = (s) => s.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[s.scale]) : Oi[s.mode === "caged" ? "maj" : s.chord].tones, Mf = (s) => Ke.fingeringBoxes(s.root, Ke.SCALES[s.scale], "pentatonic", [s.box])[0].positions[0];
function Di(s) {
  if (s.mode === "caged") {
    const i = vf(s.root, s.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (s.mode === "scale" && s.box) {
    const i = Mf(s);
    return { strings: s.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: s.strings, min: s.min, max: s.max, fixed: "" };
}
function Uv(s) {
  const i = Di(s);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function wr(s) {
  const i = Di(s), o = ws(i.strings, i.min, i.max);
  if (s.mode === "notes" || s.mode === "ear-note" || s.mode === "repeat")
    return o.filter((d) => s.accidentals || ![1, 3, 6, 8, 10].includes(Ye(d.midi)));
  if (s.mode === "caged") {
    const d = new Set(vf(s.root, s.shape).map(Ze));
    return o.filter((f) => d.has(Ze(f)));
  }
  if (s.mode === "interval") return o;
  const u = o.filter((d) => to(s).some(([f]) => Ye(d.midi - s.root) === f));
  if (s.mode !== "scale" || !s.box) return u;
  const c = Mf(s);
  return u.filter((d) => {
    const f = c.strings[d.string];
    return f.length > 0 && d.fret >= f[0] && d.fret <= f.at(-1);
  });
}
function _f(s, i) {
  return (s.direction === "both" ? ["up", "down"] : [s.direction]).flatMap((u) => s.intervals.map((c) => ({
    iv: c,
    direction: u,
    pairs: i.flatMap((d) => i.filter((f) => f.midi === d.midi + (u === "down" ? -c : c)).map((f) => ({ reference: d, target: f })))
  }))).filter((u) => u.pairs.length);
}
function Hv(s) {
  const i = to(s);
  return s.mode !== "chord" || s.chordTone === "random" ? [] : s.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(s.chordTone));
}
function hu(s) {
  const i = wr(s), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return s.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${s.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : s.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : s.mode !== "interval" && !s.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = Hv(s).filter(([c]) => !i.some((d) => Ye(d.midi - s.root) === c));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, c]) => c + ". aste").join(" ja ")}. ${o}` : s.mode === "interval" && !_f(s, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Bn(s) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function Wv(s, i) {
  const o = [...new Map([...i].sort((u, c) => u.midi - c.midi || u.string - c.string).map((u) => [u.midi, u])).values()];
  return s.order === "down" ? o.reverse() : o;
}
function Af(s) {
  return Bn(s) ? new Set(wr(s).map((i) => i.midi)).size : s.rounds;
}
function Gv(s, i) {
  return s.hints === "always" ? 2 : s.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function ds(s, i, o = Math.random) {
  if (!s.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((f, m) => f + m, 0), c = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return s[Math.floor(c * s.length)];
  let d = c * u;
  for (let f = 0; f < s.length; f++)
    if (d -= i[f], d < 0) return s[f];
  return s.at(-1);
}
const Eh = (s, i) => s.mode === "caged" ? `caged:${s.root}:${s.shape}:${i}` : s.mode === "chord" ? `chord:${s.root}:${s.chord}:${i}:${s.activity}` : `scale:${s.root}:${s.scale}:${i}:${s.activity}`;
function Li(s, i) {
  const o = s.filter((u) => !i(u));
  return o.length ? o : s;
}
function Qv(s, i, o = {}, u, c = Math.random) {
  const d = hu(s);
  if (d) throw new Error(d);
  const f = Ef(s), m = Fi(s), k = f === "pitch", y = (O) => s.weak ? Rv(o[Nf({ input: m, check: f, hint: !1, item: O })]) : 1, p = (O) => ds(O, O.map(() => 1), c), g = wr(s), j = { check: f, sound: [], choices: "position" };
  if (s.mode === "notes") {
    const O = Li(g, (W) => !!u && Ze(W) === Ze(u.position)), C = ds(O, O.map((W) => y(`notes:${Ze(W)}`)), c), B = ze(C.midi, s.flats, k);
    return {
      ...j,
      position: C,
      midi: C.midi,
      name: B,
      item: `notes:${Ze(C)}`,
      prompt: `Etsi ${B} ${_u[C.string]}.`
    };
  }
  if (s.mode === "ear-note") {
    const O = (me) => `ear-note:${Ye(me.midi)}${s.reference ? ":ref" : ""}`, C = Li(g, (me) => !!u && Ye(me.midi) === Ye(u.midi)), B = ds(C, C.map((me) => y(O(me))), c), W = s.reference ? 57 + 12 * Math.round((B.midi - 57) / 12) : void 0;
    return {
      ...j,
      position: B,
      midi: B.midi,
      name: ze(B.midi, s.flats),
      item: O(B),
      choices: "note",
      reference: W,
      sound: W === void 0 ? [B.midi] : [W, B.midi],
      prompt: s.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (s.mode === "repeat") {
    const O = Li(g, (B) => !!u && B.midi === u.midi), C = ds(O, O.map((B) => y(`repeat:${B.midi}`)), c);
    return {
      ...j,
      position: C,
      midi: C.midi,
      name: ze(C.midi, s.flats, !0),
      item: `repeat:${C.midi}`,
      sound: [C.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (s.mode === "interval") {
    const O = Li(_f(s, g), (W) => u?.interval === W.iv && u?.direction === W.direction), C = ds(O, O.map((W) => y(`interval:${W.iv}:${W.direction}`)), c), B = p(Li(C.pairs, (W) => u?.reference === W.reference.midi));
    return {
      ...j,
      position: B.target,
      midi: B.target.midi,
      name: ze(B.target.midi, s.flats, !0),
      item: `interval:${C.iv}:${C.direction}`,
      interval: C.iv,
      direction: C.direction,
      reference: B.reference.midi,
      sound: [B.reference.midi, B.target.midi],
      prompt: `Kuulet ${C.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${ze(B.reference.midi, s.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const w = to(s);
  let M, N = 0;
  if (Bn(s)) {
    const O = Wv(s, g);
    N = O.length, M = O[i % O.length];
  } else {
    const O = w.filter(([W]) => g.some((me) => Ye(me.midi - s.root) === W)), C = s.mode === "chord" && s.chordTone !== "random" ? s.chordTone === "build" ? [w[i % w.length]] : w.filter(([, W]) => W.endsWith(s.chordTone)) : Li(O, ([W]) => u?.interval === W), [B] = ds(C, C.map(([W]) => y(Eh(s, W))), c);
    M = p(Li(g.filter((W) => Ye(W.midi - s.root) === B), (W) => !!u && Ze(W) === Ze(u.position)));
  }
  const S = Ye(M.midi - s.root), $ = w.find(([O]) => O === S)[1], D = mr(s.root, S, $), K = k ? D + fv(M.midi, D) : D, z = s.mode === "scale" ? `${hi(s.root)}-${Ke.SCALES[s.scale].name}${s.box ? `, boksi ${s.box}` : ""}` : s.mode === "caged" ? `${hi(s.root)}-duurisointu, ${s.shape}-muoto` : pf(s.root, s.chord), V = s.mode !== "caged" && s.activity === "degree", X = V ? `${z}: mikä aste on ${D}?` : N ? `${z} ${s.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % N + 1}/${N}: ${$}. aste (${K}).` : `${z}: etsi ${$}. aste${k ? ` (${K})` : ""}.`;
  return {
    ...j,
    position: M,
    midi: M.midi,
    name: K,
    item: Eh(s, S),
    prompt: X,
    degree: $,
    interval: S,
    choices: V ? "degree" : "position"
  };
}
function fu(s, i, o) {
  return Number.isInteger(i) && (o === "class" ? Ye(s) === Ye(i) : s === i);
}
function Pf(s, i, o) {
  return fu(i.midi, o.midi, i.check) ? s.mode === "notes" ? o.string === i.position.string : Kv(s) ? wr(s).some((u) => Ze(u) === Ze(o)) : !0 : !1;
}
function Yv(s, i) {
  const o = Di(s);
  return ws(o.strings, o.min, o.max).filter((u) => Pf(s, i, u));
}
const Rt = (s, i, o) => ({ ...s, label: i, kind: o }), Jv = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function Xv(s, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, c = Di(s), d = ws(c.strings, c.min, c.max), f = Yv(s, i);
  if (s.mode === "notes") {
    if (u) return { marks: f.map(($) => Rt($, i.name, "answer")), text: `${i.name} on ${mf[i.position.string]}: ${$i(i.position.fret)}.` };
    const N = d.find(($) => $.string === i.position.string), S = ze(N.midi, s.flats);
    return {
      marks: [Rt(N, S, "anchor")],
      text: `Apupiste: ${mv[N.string]} ${N.fret === 0 ? "vapaa sävel" : N.fret + ". nauhan sävel"} on ${S}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (s.mode === "ear-note")
    return u ? { marks: [Rt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Rt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${$i(i.position.fret)}.` };
  if (s.mode === "repeat")
    return u ? { marks: f.map((N) => Rt(N, ze(N.midi, s.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${_u[i.position.string]}.` };
  if (s.mode === "interval") {
    const N = ze(i.reference, s.flats, !0), S = d.filter(($) => $.midi === i.reference).map(($) => Rt($, N, "anchor"));
    return u ? {
      marks: [...S, ...f.map(($) => Rt($, ze($.midi, s.flats, !0), "answer"))],
      text: `${Jv(pr[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${N} → ${i.name}.`
    } : { marks: S, text: `Alkusävel ${N} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = wr(s), k = to(s), y = (N) => k.find(([S]) => S === Ye(N.midi - s.root))?.[1] ?? "", p = mr(s.root, i.interval, i.degree), g = m.filter((N) => Ye(N.midi - s.root) === 0), j = (N) => f.some((S) => Ze(S) === Ze(N)), w = `${i.degree}. aste on ${p}.`;
  if (s.mode === "caged")
    return u ? { marks: m.map((N) => Rt(N, y(N), j(N) ? "answer" : "shape")), text: w } : { marks: m.map((N) => Rt(N, "", "shape")), text: `${s.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const M = s.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const N = m.filter((S) => Ye(S.midi) === Ye(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : g).map((S) => Rt(S, "1", "anchor")), ...N.map((S) => Rt(S, i.degree, "answer"))], text: `${p} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: N.map((S) => Rt(S, p, "shape")), text: `Katso ${M} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((S) => Rt(S, "1", "anchor")), ...N.map((S) => Rt(S, p, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${p} kohdalle.`
    };
  }
  return u ? { marks: [...g.filter((N) => !j(N)).map((N) => Rt(N, "1", "anchor")), ...f.map((N) => Rt(N, i.degree, "answer"))], text: w } : i.interval === 0 ? { marks: [], text: `1. aste on ${M} perussävel ${hi(s.root)}.` } : { marks: g.map((N) => Rt(N, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class qv {
  constructor(i, o, u, c = () => performance.now(), d = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = c, this.random = d, this.total = Af(i);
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
      this.question = Qv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = Gv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
    if (!(o === "degree" ? i === d.interval : o === "note" ? fu(d.midi, i, "class") : o === "board" ? !!u && Pf(this.settings, d, u) : fu(d.midi, i, d.check)))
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
function mu(s) {
  const i = s.filter((o) => !o.hint);
  return {
    count: s.length,
    first: s.filter((o) => o.first).length,
    solo: i.length,
    soloFirst: i.filter((o) => o.first).length,
    guided: s.length - i.length,
    ms: s.reduce((o, u) => o + u.ms, 0)
  };
}
const pu = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], vs = (s) => pu.find(([i]) => i === s)?.[1] ?? s;
function Kt({ label: s, children: i }) {
  const o = A.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: s }),
    A.cloneElement(i, { id: o })
  ] });
}
function Nh({ legend: s, name: i, value: o, options: u, onChange: c, disabled: d }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: d, children: [
    /* @__PURE__ */ a.jsx("legend", { children: s }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: u.map((f) => /* @__PURE__ */ a.jsxs("label", { className: f.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: i, value: f.value, checked: f.value === o, onChange: () => c(f.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: f.title }),
        /* @__PURE__ */ a.jsx("small", { children: f.summary })
      ] })
    ] }, f.value)) })
  ] });
}
function Ch(s) {
  const i = Di(s), o = Af(s), u = Fi(s), c = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", d = i.fixed === "shape" ? `${s.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${s.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, f = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${eo[s.hints].title} · ${c} · ${Bn(s) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${d}${f}`;
}
function Th({ s, change: i, locked: o, problem: u }) {
  const c = A.useId(), d = (p, g) => i({ ...s, [p]: g }), f = Di(s), m = Fi(s) === "note" || Fi(s) === "degree", k = ["scale", "chord", "caged"].includes(s.mode), y = ["notes", "ear-note", "repeat"].includes(s.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: s.mode, onChange: (p) => d("mode", p.target.value), children: pu.map(([p, g]) => /* @__PURE__ */ a.jsx("option", { value: p, children: g }, p)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: pu.find(([p]) => p === s.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: s.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: s.root, onChange: (p) => d("root", Number(p.target.value)), children: Ke.CHROM.map((p, g) => /* @__PURE__ */ a.jsx("option", { value: g, children: p }, p)) }) }),
      s.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: s.scale, onChange: (p) => d("scale", p.target.value), children: Object.entries(Ke.SCALES).map(([p, g]) => /* @__PURE__ */ a.jsx("option", { value: p, children: g.name }, p)) }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ a.jsxs("select", { value: s.box, onChange: (p) => d("box", Number(p.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((p) => /* @__PURE__ */ a.jsxs("option", { value: p, children: [
            "Boksi ",
            p
          ] }, p))
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelten järjestys", children: /* @__PURE__ */ a.jsxs("select", { value: s.order, onChange: (p) => d("order", p.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ a.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ a.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      s.mode === "chord" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: s.chord, onChange: (p) => d("chord", p.target.value), children: Object.entries(Oi).map(([p, g]) => /* @__PURE__ */ a.jsx("option", { value: p, children: g.name }, p)) }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ a.jsxs("select", { value: s.chordTone, onChange: (p) => d("chordTone", p.target.value), children: [
          /* @__PURE__ */ a.jsxs("option", { value: "build", children: [
            "Rakenna: 1 → 3 → 5",
            s.chord === "dom7" ? " → ♭7" : ""
          ] }),
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen sointusävel" }),
          /* @__PURE__ */ a.jsx("option", { value: "1", children: "Perussävel · 1" }),
          /* @__PURE__ */ a.jsxs("option", { value: "3", children: [
            "Terssi · ",
            s.chord === "min" ? "♭3" : "3"
          ] }),
          /* @__PURE__ */ a.jsx("option", { value: "5", children: "Kvintti · 5" }),
          s.chord === "dom7" && /* @__PURE__ */ a.jsx("option", { value: "7", children: "Septimi · ♭7" })
        ] }) })
      ] }),
      s.mode === "caged" ? /* @__PURE__ */ a.jsx(Kt, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ a.jsx("select", { value: s.shape, onChange: (p) => d("shape", p.target.value), children: ["C", "A", "G", "E", "D"].map((p) => /* @__PURE__ */ a.jsxs("option", { value: p, children: [
        p,
        "-muoto"
      ] }, p)) }) }) : /* @__PURE__ */ a.jsx(Kt, { label: "Tehtävä", children: /* @__PURE__ */ a.jsxs("select", { value: s.activity, onChange: (p) => d("activity", p.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ a.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    s.mode === "interval" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ a.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((p) => /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.intervals.includes(p), onChange: (g) => d("intervals", g.target.checked ? [...s.intervals, p] : s.intervals.filter((j) => j !== p)) }),
        pr[p]
      ] }, p)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Kt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: s.direction, onChange: (p) => d("direction", p.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      Nh,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: s.hints,
        onChange: (p) => d("hints", p),
        options: ["off", "always", "fade"].map((p) => ({ value: p, ...eo[p] }))
      }
    ),
    m ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(Nh, { legend: "Vastaustapa", name: `${c}-input`, value: s.input, onChange: (p) => d("input", p), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: s.rounds, disabled: Bn(s), onChange: (p) => d("rounds", Number(p.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ a.jsx(Kt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Bn(s) ? "pitch" : s.check, disabled: Bn(s), onChange: (p) => d("check", p.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(s.flats), onChange: (p) => d("flats", p.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Bn(s) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      f.fixed ? /* @__PURE__ */ a.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        f.fixed === "shape" ? `${s.shape}-muoto` : `Boksi ${s.box}`,
        " määrää harjoitusalueen: nauhat ",
        f.min,
        "–",
        f.max,
        "."
      ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((p) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": s.min === 0 && s.max === p, onClick: () => i({ ...s, min: 0, max: p }), children: [
          "Nauhat 0–",
          p,
          p === 24 ? " · koko otelauta" : ""
        ] }, p)) }),
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsx(Kt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: s.min, onChange: (p) => d("min", Number(p.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Kt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: s.min, max: "24", value: s.max, onChange: (p) => d("max", Number(p.target.value)) }) })
        ] })
      ] }),
      f.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: tn.map((p, g) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.strings.includes(g), onChange: (j) => d("strings", j.target.checked ? [...s.strings, g] : s.strings.filter((w) => w !== g)) }),
          g + 1,
          " · ",
          p
        ] }, p)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        y && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.accidentals, onChange: (p) => d("accidentals", p.target.checked) }),
          " Myös ylennetyt ja alennetut sävelet"
        ] }),
        s.mode === "ear-note" && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.reference, onChange: (p) => d("reference", p.target.checked) }),
          " Soita ensin vertailusävel A"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.weak, onChange: (p) => d("weak", p.target.checked) }),
          " Kysy useammin heikkoja ja vähän harjoiteltuja kohteita"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.advance, onChange: (p) => d("advance", p.target.checked) }),
          " Siirry oikean vastauksen jälkeen itse seuraavaan kysymykseen"
        ] })
      ] })
    ] }),
    u && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: u })
  ] });
}
const bh = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function Zv(s) {
  return s && Object.hasOwn(bh, s) ? bh[s] : null;
}
const ek = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function tk({ onSelect: s }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: ek.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => s(i.id), children: [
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
function nk({ onBack: s, onNotes: i }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home ear-exercise-menu", "aria-labelledby": "ear-exercise-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Oppimispolut" }),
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
const ik = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, vu = 100, Lf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function Ru(s) {
  if (s === null || s.trim() === "") return vu;
  const i = Number(s);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : vu;
}
function sk() {
  try {
    return Ru(localStorage.getItem(Lf));
  } catch {
    return vu;
  }
}
function rk(s) {
  try {
    localStorage.setItem(Lf, String(Ru(String(s))));
  } catch {
  }
}
function Wl(s, i, o = !0) {
  return o ? ik[s] * Ru(String(i)) / 100 : 0;
}
function Rf(s = () => new Audio()) {
  try {
    const i = s();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Of = 0.12, ak = 2e3, $f = 3, Mh = 1e-3, ok = Of, _h = 1500, lk = 4e3;
function If(s) {
  return s.readyState >= $f && !s.seeking;
}
function Ff(s) {
  return s.every(If);
}
function uk(s) {
  let i = 0;
  for (const o of s)
    if (!If(o))
      try {
        const u = o.play();
        o.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function ck(s, i, o, u = {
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
        for (const w of s) for (const M of d) w.removeEventListener(M, p);
        c(j);
      }
    }
    function p() {
      o() ? y("ohitettu") : s.some((j) => j.error) ? y("virhe") : Ff(s) && y("valmis");
    }
    const g = () => {
      p(), f || (m = u.set(g, 50));
    };
    for (const j of s) for (const w of d) j.addEventListener(w, p);
    p(), f || (m = u.set(g, 50));
  });
}
function dk(s, i = !1) {
  return i ? !0 : s.atLoopBoundary || s.drift <= Of || s.seeking || s.readyState < $f ? !1 : s.msSinceLastFix >= ak;
}
const hk = 1.5, fk = 0.4, mk = 0.5;
let ku = null, pk = null;
function vk(s) {
  return ku !== null ? ku : (pk ??= Rf()) ? 0 : fk;
}
class Df {
  constructor(i = vk()) {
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
  align(i, o, u = !1, c = performance.now(), d = Mh) {
    if (o.readyState < 1 || i.readyState < 1 || !u && (o.paused || i.paused) || !u && c < this.holdUntil) return !1;
    const f = o.currentTime - i.currentTime, m = Math.abs(f), k = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, y = this.lastFix.get(o);
    if (!dk({
      drift: m,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: y === void 0 ? 1 / 0 : c - y
    }, u)) return !1;
    const p = !i.paused;
    !u && p && y !== void 0 && (this.latency = Math.min(hk, Math.max(0, this.latency - mk * f)), ku = this.latency);
    let g = i.currentTime + (p ? this.latency : 0);
    if (Number.isFinite(o.duration) && (g = Math.min(g, Math.max(0, o.duration - 0.05))), Math.abs(o.currentTime - g) < Math.max(d, Mh)) return !1;
    try {
      o.currentTime = g;
    } catch {
      return !1;
    }
    return p ? this.lastFix.set(o, c) : this.lastFix.delete(o), !0;
  }
}
function kk(s = globalThis.navigator) {
  return s ? /iPhone|iPad|iPod/.test(s.userAgent) || s.platform === "MacIntel" && s.maxTouchPoints > 1 : !1;
}
function yk(s = kk(), i = () => Rf()) {
  return s ? "webaudio" : i() ? "element" : "webaudio";
}
function gk(s = globalThis.navigator) {
  const i = s?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const jk = () => {
  const s = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!s) throw new Error("Web Audio API puuttuu");
  return new s();
};
class xk {
  constructor(i = jk, o = globalThis.navigator) {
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
        gk(this.nav);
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
const wk = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Sk = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function Ah(s) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const i = Math.floor(s);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Bf() {
  const s = A.useRef(null), i = A.useRef(null), [o, u] = A.useState(!1), [c, d] = A.useState(!1), [f, m] = A.useState(!1), [k, y] = A.useState(0), [p, g] = A.useState(0), [j, w] = A.useState(""), M = A.useRef(new Df());
  function N(z = !1) {
    const V = s.current, X = i.current;
    !V || !X || !Number.isFinite(V.currentTime) || M.current.align(V, X, z);
  }
  function S() {
    s.current?.pause(), i.current?.pause(), u(!1);
  }
  async function $() {
    const z = s.current, V = i.current;
    if (!(!z || !V)) {
      if (o) {
        S();
        return;
      }
      w(""), V.muted = !c, V.volume = 0.55, z.volume = 0.75, N(!0);
      try {
        await Promise.all(c ? [z.play(), V.play()] : [z.play()]), N(), u(!0);
      } catch {
        S(), w("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function D(z) {
    const V = s.current, X = i.current;
    if (!(!V || !X || !Number.isFinite(z))) {
      V.currentTime = z;
      try {
        X.currentTime = z;
      } catch {
      }
      y(z);
    }
  }
  function K(z) {
    const V = s.current, X = i.current;
    if (d(z), !!X) {
      if (X.muted = !z, !z) {
        X.pause();
        return;
      }
      !V || !o || (N(!0), X.play().catch(() => w("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return A.useEffect(() => {
    const z = () => {
      document.hidden && (s.current?.pause(), i.current?.pause(), u(!1));
    };
    return document.addEventListener("visibilitychange", z), () => {
      document.removeEventListener("visibilitychange", z), s.current?.pause(), i.current?.pause();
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
              onChange: (z) => K(z.target.checked)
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
        $();
      }, children: o ? "■ Tauko" : "▶ Soita" }),
      /* @__PURE__ */ a.jsx(
        "input",
        {
          "aria-label": "Siirry kappaleessa",
          type: "range",
          min: 0,
          max: p > 0 ? p : 1,
          step: 0.1,
          value: Math.min(k, p > 0 ? p : 1),
          disabled: !p,
          onChange: (z) => D(Number(z.target.value))
        }
      ),
      /* @__PURE__ */ a.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        Ah(k),
        " / ",
        Ah(p)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: s,
        preload: "metadata",
        src: wk,
        loop: f,
        onLoadedMetadata: (z) => g(z.currentTarget.duration),
        onTimeUpdate: (z) => {
          y(z.currentTarget.currentTime), z.currentTarget.paused || N();
        },
        onEnded: () => {
          s.current?.loop || (i.current?.pause(), u(!1), y(p));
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
        src: Sk,
        muted: !0,
        loop: f,
        onLoadedMetadata: () => {
          const z = s.current, V = i.current;
          z?.duration && V?.duration && Math.abs(z.duration - V.duration) > 0.15 && w("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => w("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    j && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: j }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Ek = /audio\s*session|category/i, Nk = /fully active|not active|inactive|focus|detached/i;
function zf(s, i = globalThis.navigator) {
  const o = s;
  if (o?.name !== "InvalidStateError" || !Vf(i)) return !1;
  const u = typeof o.message == "string" ? o.message : "";
  return Ek.test(u) ? !0 : !Nk.test(u);
}
function Vf(s) {
  return s?.audioSession;
}
function yu(s, i) {
  try {
    return s.type = i, !0;
  } catch {
    return !1;
  }
}
function Kf(s) {
  try {
    return s.type;
  } catch {
    return "";
  }
}
let Qa = null;
function Ph(s) {
  s.ended || (s.ended = !0, Qa === s && (Qa = null), s.page?.removeEventListener?.("pagehide", s.leave), Kf(s.session) === s.expected && yu(s.session, !s.previous || s.previous === "play-and-record" ? "auto" : s.previous));
}
function Ck(s = globalThis.navigator, i = globalThis) {
  const o = Vf(s);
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
    const f = { session: o, page: i, previous: Kf(o), expected: "", holders: 0, ended: !1, leave: () => Ph(f) };
    i?.addEventListener?.("pagehide", f.leave), u = Qa = f;
  }
  const c = u;
  c.holders++, yu(o, "auto") && (c.expected = "auto");
  let d = !1;
  return {
    retryWithPlayAndRecord: () => d || c.ended || !yu(o, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      d || (d = !0, !c.ended && --c.holders <= 0 && Ph(c));
    },
    get released() {
      return d || c.ended;
    }
  };
}
const Tk = 4e3;
class Gl extends Error {
  name = "MicSetupError";
}
async function bk(s, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Gl("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const o = {
    audio: {
      deviceId: s ? { exact: s } : void 0,
      // Selaimen puheenkäsittely vääristäisi kitaran sävelkorkeuden ja vaimentaisi soivan sävelen.
      echoCancellation: !1,
      noiseSuppression: !1,
      autoGainControl: !1,
      // Äänikortin soitintulo voi olla toinen kanava; mono-pyyntö summaisi kanavat puoleen tasoon.
      channelCount: { ideal: 2 }
    },
    video: !1
  }, u = Ck();
  let c;
  try {
    c = await Mk(o, u);
  } catch (f) {
    throw u.release(), f;
  }
  if (u.released)
    throw c.getTracks().forEach((f) => f.stop()), new Gl("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let d;
  try {
    if (d = i ? i() : new AudioContext(), d.state !== "running") {
      let p;
      await Promise.race([
        d.resume(),
        new Promise((g, j) => {
          p = setTimeout(() => j(new Gl("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Tk);
        })
      ]).finally(() => clearTimeout(p));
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
        c.getTracks().forEach((p) => p.stop()), f.disconnect(), i || m.close().catch(() => {
        }), u.release();
      }
    };
  } catch (f) {
    throw c.getTracks().forEach((m) => m.stop()), i || await d?.close().catch(() => {
    }), u.release(), f;
  }
}
async function Mk(s, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(s);
  } catch (o) {
    if (!zf(o) || !i.retryWithPlayAndRecord()) throw o;
    return navigator.mediaDevices.getUserMedia(s);
  }
}
async function _k() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Ql, Lh;
function Ak() {
  if (Lh) return Ql;
  Lh = 1;
  function s(i) {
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
  return Ql = s, s.prototype.fromComplexArray = function(o, u) {
    for (var c = u || new Array(o.length >>> 1), d = 0; d < o.length; d += 2)
      c[d >>> 1] = o[d];
    return c;
  }, s.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var u = 0; u < o.length; u++)
      o[u] = 0;
    return o;
  }, s.prototype.toComplexArray = function(o, u) {
    for (var c = u || this.createComplexArray(), d = 0; d < c.length; d += 2)
      c[d] = o[d >>> 1], c[d + 1] = 0;
    return c;
  }, s.prototype.completeSpectrum = function(o) {
    for (var u = this._csize, c = u >>> 1, d = 2; d < c; d += 2)
      o[u - d] = o[d], o[u - d + 1] = -o[d + 1];
  }, s.prototype.transform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, s.prototype.realTransform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, s.prototype.inverseTransform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 1, this._transform4();
    for (var c = 0; c < o.length; c++)
      o[c] /= this.size;
    this._out = null, this._data = null;
  }, s.prototype._transform4 = function() {
    var o = this._out, u = this._csize, c = this._width, d = 1 << c, f = u / d << 1, m, k, y = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < u; m += f, k++) {
        const S = y[k];
        this._singleTransform2(m, S, d);
      }
    else
      for (m = 0, k = 0; m < u; m += f, k++) {
        const S = y[k];
        this._singleTransform4(m, S, d);
      }
    var p = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      f = u / d << 1;
      var j = f >>> 2;
      for (m = 0; m < u; m += f)
        for (var w = m + j, M = m, N = 0; M < w; M += 2, N += d) {
          const S = M, $ = S + j, D = $ + j, K = D + j, z = o[S], V = o[S + 1], X = o[$], O = o[$ + 1], C = o[D], B = o[D + 1], W = o[K], me = o[K + 1], Te = z, q = V, se = g[N], U = p * g[N + 1], de = X * se - O * U, ce = X * U + O * se, Q = g[2 * N], le = p * g[2 * N + 1], J = C * Q - B * le, b = C * le + B * Q, E = g[3 * N], ee = p * g[3 * N + 1], ke = W * E - me * ee, _e = W * ee + me * E, H = Te + J, ie = q + b, Me = Te - J, De = q - b, ne = de + ke, ae = ce + _e, oe = p * (de - ke), we = p * (ce - _e), Ae = H + ne, ye = ie + ae, ge = H - ne, Se = ie - ae, $e = Me + we, Pe = De - oe, Be = Me - we, Ge = De + oe;
          o[S] = Ae, o[S + 1] = ye, o[$] = $e, o[$ + 1] = Pe, o[D] = ge, o[D + 1] = Se, o[K] = Be, o[K + 1] = Ge;
        }
    }
  }, s.prototype._singleTransform2 = function(o, u, c) {
    const d = this._out, f = this._data, m = f[u], k = f[u + 1], y = f[u + c], p = f[u + c + 1], g = m + y, j = k + p, w = m - y, M = k - p;
    d[o] = g, d[o + 1] = j, d[o + 2] = w, d[o + 3] = M;
  }, s.prototype._singleTransform4 = function(o, u, c) {
    const d = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, p = f[u], g = f[u + 1], j = f[u + c], w = f[u + c + 1], M = f[u + k], N = f[u + k + 1], S = f[u + y], $ = f[u + y + 1], D = p + M, K = g + N, z = p - M, V = g - N, X = j + S, O = w + $, C = m * (j - S), B = m * (w - $), W = D + X, me = K + O, Te = z + B, q = V - C, se = D - X, U = K - O, de = z - B, ce = V + C;
    d[o] = W, d[o + 1] = me, d[o + 2] = Te, d[o + 3] = q, d[o + 4] = se, d[o + 5] = U, d[o + 6] = de, d[o + 7] = ce;
  }, s.prototype._realTransform4 = function() {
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
    var p = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      f = u / d << 1;
      var j = f >>> 1, w = j >>> 1, M = w >>> 1;
      for (m = 0; m < u; m += f)
        for (var N = 0, S = 0; N <= M; N += 2, S += d) {
          var $ = m + N, D = $ + w, K = D + w, z = K + w, V = o[$], X = o[$ + 1], O = o[D], C = o[D + 1], B = o[K], W = o[K + 1], me = o[z], Te = o[z + 1], q = V, se = X, U = g[S], de = p * g[S + 1], ce = O * U - C * de, Q = O * de + C * U, le = g[2 * S], J = p * g[2 * S + 1], b = B * le - W * J, E = B * J + W * le, ee = g[3 * S], ke = p * g[3 * S + 1], _e = me * ee - Te * ke, H = me * ke + Te * ee, ie = q + b, Me = se + E, De = q - b, ne = se - E, ae = ce + _e, oe = Q + H, we = p * (ce - _e), Ae = p * (Q - H), ye = ie + ae, ge = Me + oe, Se = De + Ae, $e = ne - we;
          if (o[$] = ye, o[$ + 1] = ge, o[D] = Se, o[D + 1] = $e, N === 0) {
            var Pe = ie - ae, Be = Me - oe;
            o[K] = Pe, o[K + 1] = Be;
            continue;
          }
          if (N !== M) {
            var Ge = De, Fe = -ne, Je = ie, rt = -Me, Ot = -p * Ae, at = -p * we, Ve = -p * oe, nt = -p * ae, _t = Ge + Ot, I = Fe + at, he = Je + nt, re = rt - Ve, ue = m + w - N, fe = m + j - N;
            o[ue] = _t, o[ue + 1] = I, o[fe] = he, o[fe + 1] = re;
          }
        }
    }
  }, s.prototype._singleRealTransform2 = function(o, u, c) {
    const d = this._out, f = this._data, m = f[u], k = f[u + c], y = m + k, p = m - k;
    d[o] = y, d[o + 1] = 0, d[o + 2] = p, d[o + 3] = 0;
  }, s.prototype._singleRealTransform4 = function(o, u, c) {
    const d = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, p = f[u], g = f[u + c], j = f[u + k], w = f[u + y], M = p + j, N = p - j, S = g + w, $ = m * (g - w), D = M + S, K = N, z = -$, V = M - S, X = N, O = $;
    d[o] = D, d[o + 1] = 0, d[o + 2] = K, d[o + 3] = z, d[o + 4] = V, d[o + 5] = 0, d[o + 6] = X, d[o + 7] = O;
  }, Ql;
}
var Pk = Ak();
const Lk = /* @__PURE__ */ qp(Pk);
class cr {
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
    return new cr(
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
    return new cr(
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
    return new cr(i, (o) => Array(o));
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
    this._inputLength = i, this._fft = new Lk($k(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function Rk(s) {
  const i = [];
  let o = !1, u = -1 / 0, c = -1;
  for (let d = 1; d < s.length - 1; d++)
    s[d - 1] <= 0 && s[d] > 0 ? (o = !0, c = d, u = s[d]) : s[d - 1] > 0 && s[d] <= 0 ? (o = !1, c !== -1 && i.push(c)) : o && s[d] > u && (u = s[d], c = d);
  return i;
}
function Ok(s, i) {
  const [o, u, c] = [s - 1, s, s + 1], [d, f, m] = [i[o], i[u], i[c]], k = d / 2 - f + m / 2, y = -(d / 2) * (u + c) + f * (o + c) - m / 2 * (o + u), p = d * u * c / 2 - f * o * c + m * o * u / 2, g = -y / (2 * k), j = k * g * g + y * g + p;
  return [g, j];
}
class dr {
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
    return new dr(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new dr(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new dr(i, (o) => Array(o));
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
    this._autocorrelator = new cr(i, o), this._nsdfBuffer = o(i);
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
    const u = Rk(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const c = Math.max(...u.map((k) => this._nsdfBuffer[k])), d = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * c
    ), [f, m] = Ok(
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
function $k(s) {
  return s--, s |= s >> 1, s |= s >> 2, s |= s >> 4, s |= s >> 8, s |= s >> 16, s++, s;
}
function Ik(s) {
  const i = s * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const Fk = 0.05, Dk = 1.5;
class Bk {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, c = Ik(u.sampleRate), d = Math.max(1, Math.min(2, i.channelCount ?? 1));
    d > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(d), i.source.connect(this.splitter));
    for (let f = 0; f < (this.splitter ? d : 1); f++) {
      const m = u.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, f) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(u.sampleRate * Fk))), this.detector = dr.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new zk();
  onset = new Vk();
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
    } = this.opts, p = this.analysers.map((O, C) => (O.getFloatTimeDomainData(this.buffers[C]), Rh(this.buffers[C], this.buffers[C].length - this.shortLength))), g = p.indexOf(Math.max(...p));
    g !== this.channel && p[g] > (p[this.channel] ?? 0) * Dk && (this.channel = g);
    const j = this.buffers[this.channel], w = p[this.channel], M = Kk(j, j.length - this.shortLength), N = { rms: w, peak: M, channel: this.channel, levels: p }, S = w < u, $ = this.onset.feed(w, i, u);
    if (S && Rh(j, 0) < u) {
      this.gate.feed(null, i, c, !0, !1), k?.({ ...N, status: "silent" });
      return;
    }
    const [D, K] = this.detector.findPitch(j, this.mic.context.sampleRate);
    if (!isFinite(D) || K < o) {
      this.gate.feed(null, i, c, S, $), k?.({ ...N, status: S ? "silent" : "unclear", clarity: isFinite(K) ? K : 0 });
      return;
    }
    if (D < f || D > m) {
      this.gate.feed(null, i, c, S, $), k?.({ ...N, status: "out-of-range", frequency: D, clarity: K });
      return;
    }
    const { midi: z, cents: V } = cv(D);
    if (Math.abs(V) > d) {
      this.gate.feed(null, i, c, S, $), k?.({ ...N, status: "off-pitch", frequency: D, clarity: K, midi: z, cents: V });
      return;
    }
    k?.({ ...N, status: "pitch", frequency: D, clarity: K, midi: z, cents: V });
    const X = this.gate.feed(z, i, c, S, $);
    X !== null && y?.({ midi: z, frequency: D, cents: V, clarity: K, timestamp: i, heldMs: X.heldMs });
  }
}
class zk {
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
class Vk {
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
function Rh(s, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let c = o; c < s.length; c++) u += s[c] * s[c];
  return Math.sqrt(u / Math.max(1, s.length - o));
}
function Kk(s, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < s.length; u++) {
    const c = Math.abs(s[u]);
    c > o && (o = c);
  }
  return o;
}
const xs = (s) => s > 0 ? Math.max(-90, 20 * Math.log10(s)) : -90;
let fs;
function Uf() {
  return (!fs || fs.state === "closed") && (fs = new AudioContext()), fs;
}
function Uk() {
  const s = fs;
  fs = void 0, s?.close().catch(() => {
  });
}
const Hf = (s) => s instanceof Error ? s.name : "";
function Hk(s) {
  const i = Hf(s);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? s.message : zf(s) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Wk {
  constructor(i = (o) => bk(o, Uf)) {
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
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Hf(m))) throw m;
      d = await this.opener(void 0), f = !0;
    }
    if (c !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new Bk(d, { ...o });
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
function Wf(s, i) {
  return s !== "on" ? s : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const Oh = (s) => Math.max(0, Math.min(1, (xs(s) + 60) / 60));
function Gk(s) {
  const i = [...s].sort((u, c) => u - c), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function Yl(s) {
  const i = () => s.state === "running";
  if (i()) return;
  let o;
  try {
    await Promise.race([
      s.resume(),
      new Promise((u, c) => {
        o = setTimeout(() => c(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function no(s) {
  const i = s instanceof Error ? s.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : s instanceof Error && s.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Sr {
  constructor(i = Uf) {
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
    const f = Array.from({ length: 12 }, (y, p) => 1 / (p + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    return i.forEach((y, p) => {
      const g = c.createOscillator(), j = c.createGain(), w = c.currentTime + 0.05 + p * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Kl(y), j.gain.setValueAtTime(0, w), j.gain.linearRampToValueAtTime(0.22, w + 0.012), j.gain.exponentialRampToValueAtTime(1e-3, w + 0.7), g.connect(j), j.connect(d), g.start(w), g.stop(w + 0.72), o && this.noteTimers.push(setTimeout(() => {
        u === this.token && o(p);
      }, 50 + p * 800));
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
    const y = Array.from({ length: 12 }, (M, N) => 1 / (N + 1) ** 1.3), p = f.createPeriodicWave?.(
      new Float32Array([0, ...y.map(() => 0)]),
      new Float32Array([0, ...y])
    ), g = f.currentTime + 0.05;
    let j = 0;
    return i.forEach((M, N) => {
      if (!Number.isFinite(M.beat) || M.beat < 0 || !Number.isFinite(M.duration) || M.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const S = g + M.beat * m, $ = M.duration * m, D = S + Math.max(0.08, $ * 0.94), K = f.createOscillator(), z = f.createGain();
      p ? K.setPeriodicWave(p) : K.type = "triangle", K.frequency.value = Kl(M.midi), z.gain.setValueAtTime(0, S), z.gain.linearRampToValueAtTime(0.22, S + 0.012), z.gain.exponentialRampToValueAtTime(1e-3, D - 0.01), K.connect(z), z.connect(k), K.start(S), K.stop(D), u && this.noteTimers.push(setTimeout(() => {
        d === this.token && u(N);
      }, 50 + M.beat * m * 1e3));
      const V = i[N + 1]?.beat ?? 1 / 0;
      c && V > M.beat + M.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && c();
      }, 50 + M.beat * m * 1e3 + $ * 1e3)), j = Math.max(j, M.beat + M.duration);
    }), !await new Promise((M) => {
      this.settle = M, this.timer = setTimeout(() => M(!0), 50 + j * m * 1e3 + 150);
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
    const m = Array.from({ length: 12 }, (N, S) => 1 / (S + 1) ** 1.3), k = d.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let y = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (N) => {
      c === this.token && Number.isFinite(N) && (y = 60 / Math.max(40, Math.min(140, N)));
    };
    const p = 1.6;
    let g = d.currentTime + 0.05, j = 0;
    const w = [], M = () => {
      if (c === this.token) {
        if (g < d.currentTime - 0.02) {
          const N = Math.ceil((d.currentTime - g) / y);
          g += N * y, j = (j + N) % i.length, w.length = 0;
        }
        for (; g < d.currentTime + p; ) {
          const N = i[j], S = j, $ = g, D = d.createOscillator(), K = d.createGain();
          k ? D.setPeriodicWave(k) : D.type = "triangle", D.frequency.value = Kl(N), K.gain.setValueAtTime(0, $), K.gain.linearRampToValueAtTime(0.22, $ + 0.012), K.gain.exponentialRampToValueAtTime(1e-3, $ + y * 0.975), D.connect(K), K.connect(f), D.start($), D.stop($ + y * 0.985), w.push({ at: $, index: S }), g += y, j = (j + 1) % i.length;
        }
        for (; w.length && w[0].at <= d.currentTime + 0.01; ) {
          const N = w.shift();
          o?.(N.index);
        }
      }
    };
    return M(), this.loopTick = setInterval(M, 25), new Promise((N) => {
      this.settle = N;
    });
  }
}
function pi(s, i) {
  let o = 0;
  const u = i.map(([c, d, f]) => {
    const k = { position: c === null || d === null ? null : We(c, d), beat: o, duration: f };
    return o += f, k;
  });
  return { label: s, events: u, beats: o };
}
function Jl(s, ...i) {
  let o = 0;
  const u = i.flatMap((c) => {
    const d = c.events.map((f) => ({ ...f, beat: f.beat + o }));
    return o += c.beats, d;
  });
  return { label: s, events: u, beats: o };
}
const $h = pi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), Ih = pi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), Qk = pi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), Fh = pi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), Dh = pi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), Yk = pi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), Bh = pi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), zh = pi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Jk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [$h, Ih],
    whole: Jl("Melodia · A + B + C", $h, Ih, Qk),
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
    fragments: [Fh, Dh],
    whole: Jl("Ukko Nooa · A + B", Fh, Dh),
    bonus: Yk,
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
    fragments: [Bh, zh],
    whole: Jl("Siirtymämelodia · A + B", Bh, zh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function Xk(s) {
  return s.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const Vh = ["e", "B", "G", "D", "A", "E"];
function Ou({ pieceId: s, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const c = Jk[s], [d, f] = A.useState(i === "fingering" ? "a" : "whole"), [m, k] = A.useState(c.tempo), [y, p] = A.useState(!1), [g, j] = A.useState(!1), [w, M] = A.useState(i !== "memory"), [N, S] = A.useState(!1), [$, D] = A.useState(null), [K, z] = A.useState(""), V = A.useRef(new Sr()), X = A.useRef(0);
  function O() {
    X.current++, V.current.stop(), S(!1), D(null);
  }
  A.useEffect(() => {
    u && (u.current = O);
    const E = () => {
      document.hidden && O();
    };
    return document.addEventListener("visibilitychange", E), () => {
      document.removeEventListener("visibilitychange", E), X.current++, V.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const C = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], B = C.find((E) => E.id === d) ?? C[0], W = B.clip, me = Xk(W), Te = $ === null ? null : me[$]?.beat ?? null, q = Te === null ? null : W.events.find((E) => E.beat === Te)?.position ?? null, se = A.useRef(null);
  Cf(se, ".melody-playing", N && Te !== null ? String(Te) : "", { enabled: y && g, playback: N });
  const U = W.beats / 4, de = [...new Map(W.events.filter((E) => E.position).map((E) => [Ze(E.position), E.position])).values()], ce = de.map((E) => E.fret), Q = de.filter((E) => w || q?.string === E.string && q.fret === E.fret).map((E) => ({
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
    V.current.stop(), S(!0), D(null), z("");
    try {
      await V.current.playTimed(me, m, (ee) => {
        E === X.current && D(ee);
      }, () => {
        E === X.current && D(null);
      });
    } catch (ee) {
      E === X.current && z(no(ee));
    } finally {
      E === X.current && (S(!1), D(null));
    }
  }
  function b(E) {
    O(), z(""), f(E);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (E) => {
    const ee = E.currentTarget.open;
    p(ee), ee || O();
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
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: C.map((E) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": B.id === E.id,
          onClick: () => b(E.id),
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
      K && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: K }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: N && $ !== null ? `Nyt soi ${ze(me[$].midi)} · ${Vh[q.string]}-kieli, ${q.fret}. nauha` : N ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(mi, { area: le, marks: Q, disabled: !0, follow: "playing", playback: N, caption: `${c.title}, ${B.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": w,
              onClick: () => M((E) => !E),
              children: w ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: se, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${B.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            W.events.map((E, ee) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: E.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: E.beat % 4 === 0 ? `T${Math.floor(E.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: E.duration === 1 ? "♩" : `${E.duration} iskua` })
            ] }, ee))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: Vh.map((E, ee) => /* @__PURE__ */ a.jsxs("tr", { children: [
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
const gu = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), Gf = [...new Map(gu.flatMap((s) => s.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const c = We(o, u);
  return [Ze(c), c];
})))).values()].sort((s, i) => s.midi - i.midi || i.string - s.string), Ya = [5, 4, 3, 2, 1, 0].flatMap((s) => Gf.filter((i) => i.string === s).sort((i, o) => i.fret - o.fret)), ju = [
  ...Ya,
  ...Ya.slice(1, -1).reverse()
], qk = [...ju, Ya[0]], Kh = new Set(
  gu[0].positions[0].strings.flatMap((s, i) => s.map((o) => {
    const u = We(i, o);
    return Ze(u);
  })).filter((s) => gu[1].positions[0].strings.flatMap((i, o) => i.map((u) => Ze(We(o, u)))).includes(s))
), Zk = [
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
], Qf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Yf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Xl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], Uh = (s) => Ye(s) === 9;
function Hh() {
  try {
    const s = Number(localStorage.getItem(Qf));
    return Number.isInteger(s) ? Math.max(0, Math.min(4, s)) : 0;
  } catch {
    return 0;
  }
}
function ey() {
  try {
    const s = Number(localStorage.getItem(Yf));
    return Number.isInteger(s) && s >= 40 && s <= 140 && s % 5 === 0 ? s : 75;
  } catch {
    return 75;
  }
}
function ty({ onBack: s, onPosition: i }) {
  const [o, u] = A.useState(Hh), [c, d] = A.useState(Hh), [f, m] = A.useState(!1), [k, y] = A.useState("roots"), [p, g] = A.useState(ey), [j, w] = A.useState(null), [M, N] = A.useState(null), [S, $] = A.useState(""), D = A.useRef(new Sr()), K = A.useRef(0), z = A.useRef(null), V = M === null ? null : ju[M];
  function X() {
    z.current?.(), K.current++, D.current.stop(), w(null), N(null);
  }
  A.useEffect(() => {
    const q = () => {
      document.hidden && (K.current++, D.current.stop(), w(null), N(null));
    };
    return document.addEventListener("visibilitychange", q), () => {
      document.removeEventListener("visibilitychange", q), K.current++, D.current.stop();
    };
  }, []);
  async function O(q) {
    z.current?.();
    const se = ++K.current;
    D.current.stop(), N(null), $(""), w(q);
    try {
      q === "transition" ? await D.current.play(Zk.map((U) => U.midi)) : q === "once" ? await D.current.play(qk.map((U) => U.midi)) : await D.current.loop(ju.map((U) => U.midi), (U) => {
        se === K.current && N(U);
      }, p);
    } catch (U) {
      se === K.current && $(no(U));
    } finally {
      se === K.current && (w(null), N(null));
    }
  }
  function C(q) {
    const se = Math.max(40, Math.min(140, q));
    g(se), D.current.setLoopTempo(se);
    try {
      localStorage.setItem(Yf, String(se));
    } catch {
    }
  }
  function B(q) {
    q > o || (X(), d(q), m(!1), y("roots"));
  }
  function W() {
    X();
    const q = Math.min(4, c + 1);
    if (d(q), m(!1), y("roots"), q > o) {
      u(q);
      try {
        localStorage.setItem(Qf, String(q));
      } catch {
      }
    }
  }
  const me = (q, se) => c < 2 || c === 2 && f && Kh.has(se) || c === 3 && (k === "all" || k === "roots" && Uh(q)), Te = Gf.filter((q) => me(q.midi, Ze(q))).map((q) => ({
    ...q,
    label: c < 2 || c === 2 && f || c === 3 && k === "all" ? ze(q.midi) : "A",
    kind: c < 2 && V?.string === q.string && V?.fret === q.fret ? "playing" : Uh(q.midi) ? "answer" : Kh.has(Ze(q)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      X(), s();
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => B(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Xl.map((q, se) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: se === c ? "journey-step current" : "journey-step",
        "aria-current": se === c ? "step" : void 0,
        disabled: se > o,
        onClick: () => B(se),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: se > o ? "🔒" : se < o ? "✓" : se + 1 }),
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
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: p <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => C(p - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            p,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: p >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => C(p + 5), children: "+ 5" }),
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
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => B(1), children: "← Palaa sormitukseen" })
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
        S && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: S }),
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
          Ou,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: X,
            stopHandleRef: z
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ a.jsx(Bf, {}),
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
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => B(2), children: "Kertaa muistiharjoitus" }),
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
const hr = "musiikin-kartta:skaalapolku:v1", Va = "musiikin-kartta:skaalapolku:position-2:v1", ql = "musiikin-kartta:skaalapolku:position-3:v1", Ka = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ja = "musiikin-kartta:skaalapolku:active-position:v1", Jf = "musiikin-kartta:skaalapolku:tempo:v1", ks = 75, xu = 40, wu = 140;
function ny() {
  try {
    const s = localStorage.getItem(Jf);
    if (s === null) return ks;
    const i = Number(s);
    return Number.isInteger(i) && i >= xu && i <= wu && i % 5 === 0 ? i : ks;
  } catch {
    return ks;
  }
}
const Zl = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Wh = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Nn(s = hr) {
  try {
    const i = Number(localStorage.getItem(s));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function eu() {
  try {
    const s = localStorage.getItem(Ja);
    return s === "3" && Nn(Ka) === 4 ? 3 : Nn(hr) === 4 && (s === "2" || s === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function iy() {
  try {
    return Nn(Va) === 4 && localStorage.getItem(Ja) === "bridge";
  } catch {
    return !1;
  }
}
function sy({ onBack: s }) {
  const [i, o] = A.useState(eu), [u, c] = A.useState(iy), [d, f] = A.useState(() => ({
    1: Nn(hr),
    2: Nn(Va),
    3: Nn(ql)
  })), [m, k] = A.useState(() => Nn(eu() === 3 ? ql : eu() === 2 ? Va : hr)), y = d[i], [p, g] = A.useState(!1), [j, w] = A.useState("roots"), [M, N] = A.useState(ny), [S, $] = A.useState(null), [D, K] = A.useState(null), [z, V] = A.useState(""), X = A.useRef(new Sr()), O = A.useRef(0), C = A.useRef(null);
  function B(H) {
    const ie = Math.max(xu, Math.min(wu, H));
    N(ie), X.current.setLoopTempo(ie);
    try {
      localStorage.setItem(Jf, String(ie));
    } catch {
    }
  }
  function W() {
    C.current?.(), O.current++, X.current.stop(), $(null), K(null);
  }
  A.useEffect(() => {
    const H = () => {
      document.hidden && (O.current++, X.current.stop(), $(null), K(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), O.current++, X.current.stop();
    };
  }, []);
  const me = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], Te = me.strings.flatMap((H, ie) => H.map((Me) => We(ie, Me))).sort((H, ie) => H.midi - ie.midi || ie.string - H.string), q = [...Te, ...Te.slice(1, -1).reverse()], se = D === null ? null : q[D], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], de = me.start, ce = me.end, Q = (H) => Ye(H) === 9, le = (H) => m < 2 ? !0 : m === 2 ? p && Q(H) : j === "scale" || j === "roots" && Q(H), J = Te.filter((H) => le(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && j === "scale" ? ze(H.midi) : "A",
    kind: m < 2 && se?.string === H.string && se.fret === H.fret ? "playing" : Q(H.midi) ? "answer" : "shape"
  }));
  async function b(H) {
    C.current?.();
    const ie = ++O.current;
    X.current.stop(), K(null), V(""), $(H);
    try {
      H === "phrase" ? await X.current.play(U) : await X.current.loop(q.map((Me) => Me.midi), (Me) => {
        ie === O.current && K(Me);
      }, m === 2 ? M : ks);
    } catch (Me) {
      ie === O.current && V(no(Me));
    } finally {
      ie === O.current && ($(null), K(null));
    }
  }
  function E() {
    W();
    const H = Math.min(4, m + 1);
    if (k(H), g(!1), w("roots"), H > y) {
      f((Me) => ({ ...Me, [i]: H }));
      const ie = i === 1 ? hr : i === 2 ? Va : ql;
      try {
        localStorage.setItem(ie, String(H));
      } catch {
      }
    }
  }
  function ee(H) {
    H > y || (W(), k(H), g(!1), w("roots"));
  }
  function ke(H) {
    if (!(H === 2 && d[1] < 4) && !(H === 3 && Nn(Ka) < 4)) {
      W(), c(!1), o(H), k(d[H]), g(!1), w("roots"), V("");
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
  return u ? /* @__PURE__ */ a.jsx(ty, { onBack: s, onPosition: ke }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      W(), s();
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
              disabled: M <= xu,
              onClick: () => B(M - 5),
              children: "− 5"
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-live": "polite", "aria-label": "Nykyinen tempo", children: [
            M,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Nopeuta tempoa 5 BPM",
              disabled: M >= wu,
              onClick: () => B(M + 5),
              children: "+ 5"
            }
          ),
          M !== ks && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => B(ks),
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
              "aria-pressed": S === "loop",
              onClick: () => S === "loop" ? W() : void b("loop"),
              children: S === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S === "phrase" ? W() : void b("phrase"), children: S === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: S === "loop" ? se && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${ze(se.midi, !1, !0)} · ${tn[se.string]}-kieli, nauha ${se.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        z && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: z }),
        m >= 1 && m <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          m === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": p, onClick: () => g((H) => !H), children: p ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Wh.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: j === H.value,
                    onChange: () => w(H.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: H.label })
              ] }, H.value))
            ] }),
            i !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              b("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(mi, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: S, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? Wh.find((H) => H.value === j).note : p ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(mi, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: S, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ a.jsx(
          Ou,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: W,
            stopHandleRef: C
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ a.jsx(Bf, {}, i),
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
const ry = ["ionian", "aeolian"], ms = {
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
}, Xf = (s) => "musiikin-kartta:moodipolku:" + s + ":v1", qf = "musiikin-kartta:moodipolku:active:v1", ay = (s) => {
  const i = ms[s].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, oy = (s) => [...ay(s), ms[s].positions[0]], Gh = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ua(s) {
  try {
    const i = Number(localStorage.getItem(Xf(s)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Qh() {
  try {
    return localStorage.getItem(qf) === "aeolian" && Ua("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function ly({ onBack: s }) {
  const [i, o] = A.useState(Qh), [u, c] = A.useState(() => ({
    ionian: Ua("ionian"),
    aeolian: Ua("aeolian")
  })), [d, f] = A.useState(() => Ua(Qh())), [m, k] = A.useState(null), [y, p] = A.useState(null), [g, j] = A.useState(!1), [w, M] = A.useState("roots"), [N, S] = A.useState(""), [$, D] = A.useState(null), [K, z] = A.useState(null), V = A.useRef(new Sr()), X = A.useRef(0), O = A.useRef(null), C = ms[i], B = oy(i), W = m === "scale" && y !== null ? B[y] : null;
  function me() {
    O.current?.(), X.current++, V.current.stop(), k(null), p(null);
  }
  A.useEffect(() => {
    const E = () => {
      document.hidden && (X.current++, V.current.stop(), k(null), p(null));
    };
    return document.addEventListener("visibilitychange", E), () => {
      document.removeEventListener("visibilitychange", E), X.current++, V.current.stop();
    };
  }, []);
  async function Te(E, ee, ke = !1) {
    O.current?.();
    const _e = ++X.current;
    V.current.stop(), p(null), S(""), k(E);
    try {
      const H = ke ? await V.current.loop(ee, void 0, 75) : await V.current.play(ee, (ie) => {
        _e === X.current && E === "scale" && p(ie);
      });
      return _e === X.current && H;
    } catch (H) {
      return _e === X.current && S(no(H)), !1;
    } finally {
      _e === X.current && (k(null), p(null));
    }
  }
  function q(E) {
    E > u[i] || (me(), f(E), D(null), z(null), j(!1), M("roots"), S(""));
  }
  function se() {
    me();
    const E = Math.min(5, d + 1);
    if (f(E), D(null), z(null), j(!1), M("roots"), E > u[i]) {
      c((ee) => ({ ...ee, [i]: E }));
      try {
        localStorage.setItem(Xf(i), String(E));
      } catch {
      }
    }
  }
  function U(E) {
    if (!(E === "aeolian" && u.ionian < 5)) {
      me(), o(E), f(u[E]), D(null), z(null), j(!1), M("roots"), S("");
      try {
        localStorage.setItem(qf, E);
      } catch {
      }
    }
  }
  async function de() {
    me(), z(null), D(null);
    const E = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Te("comparison", ms[E].phrase) && D(E);
  }
  const ce = (E) => Ye(E) === C.tonic, Q = C.positions.filter((E) => d < 2 ? !0 : d === 2 ? g && ce(E.midi) : d === 4 ? w === "all" || w === "roots" && ce(E.midi) : !1).map((E) => ({
    ...E,
    label: d === 2 || d === 4 && w === "roots" ? C.tonicName : ze(E.midi),
    kind: W?.string === E.string && W.fret === E.fret ? "playing" : ce(E.midi) ? "answer" : "shape"
  })), le = [...new Set(C.positions.map((E) => E.string))], J = Math.min(...C.positions.map((E) => E.fret)), b = Math.max(...C.positions.map((E) => E.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      me(), s();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      ry.indexOf(i) + 1,
      " / 7"
    ] }),
    /* @__PURE__ */ a.jsxs("h2", { id: "mode-path-title", children: [
      C.title,
      " · ",
      C.alias
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: C.explanation }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: C.noteNames }),
      " · Pohjasävel ",
      C.tonicName,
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
      Gh.map((E, ee) => /* @__PURE__ */ a.jsxs(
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
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: d === 5 ? "Moodi harjoiteltu" : Gh[d] }),
        /* @__PURE__ */ a.jsx("span", { children: d === 5 ? "Valmis" : "Harjoitus " + (d + 1) + " / 5" })
      ] }),
      d === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Kuuntele asteikko ensin ylös ja sitten alas. Toisto päättyy ",
          C.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          C.contrast
        ] })
      ] }),
      d === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      d === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        C.tonicName,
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
          $ !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Te("comparison", ms[$].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        $ !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: K !== null || m !== null,
                onClick: () => z("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: K !== null || m !== null,
                onClick: () => z("aeolian"),
                children: "A"
              }
            )
          ] }),
          K !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            K === $ ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            ms[$].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Soita ",
          C.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          C.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          C.tonicName,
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
                checked: w === E,
                onChange: () => M(E)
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
          onClick: () => m === "scale" ? me() : void Te("scale", B.map((E) => E.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      d === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? me() : void Te("accompaniment", C.accompaniment, !0),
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
          area: { strings: le, min: J, max: b, fixed: "box" },
          marks: Q,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: C.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
        Ou,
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
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: se, children: d === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      d === 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          C.title,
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
function uy({ onBack: s }) {
  const [i, o] = A.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(sy, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(ly, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Oppimispolut" }),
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
const ur = [0, 2, 4, 5, 7, 9, 11], $a = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function cy({ onBack: s }) {
  const [i, o] = A.useState(0), [u, c] = A.useState([]), [d, f] = A.useState(!1), [m, k] = A.useState(""), [y, p] = A.useState(0), g = i >= ur.length, j = ur[Math.min(i, ur.length - 1)], w = ws($a.strings, $a.min, $a.max).filter((V) => Ye(V.midi) === j), M = w.filter((V) => !u.includes(Ze(V))), N = M.length === 0 && !g, S = !N && d ? M[0] : void 0, $ = [
    ...w.filter((V) => u.includes(Ze(V))).map((V) => ({ ...V, kind: "answer", label: ze(V.midi) })),
    ...S ? [{ ...S, kind: "anchor", label: "?" }] : []
  ];
  function D(V) {
    if (g || N) return;
    const X = Ze(V);
    if (Ye(V.midi) !== j) {
      p((B) => B + 1), k(`Valitsit sävelen ${ze(V.midi)}. Etsi ${ze(j)}.`);
      return;
    }
    if (u.includes(X)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const O = [...u, X];
    c(O), f(!1);
    const C = w.length - O.length;
    k(C ? `Oikein! ${ze(j)} löytyi ${tn[V.string]}-kieleltä (${$i(V.fret)}). Vielä ${C}.` : `Löysit kaikki ${w.length} ${ze(j)}-säveltä tällä alueella.`);
  }
  function K() {
    N && (o((V) => V + 1), c([]), f(!1), k(""));
  }
  function z() {
    o(0), c([]), f(!1), k(""), p(0);
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "note-journey", "aria-labelledby": "note-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Harjoitusvalikko" }),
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
          ur.length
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
        w.length
      ] }),
      /* @__PURE__ */ a.jsx(
        mi,
        {
          area: $a,
          marks: $,
          onAnswer: D,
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
        N && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: K, children: i === ur.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const dy = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, tu = ["C", "G", "D", "Em"], Yh = ["C", "G", "D", "Em", "Am", "E", "A"], hy = { min: 0, max: 3, fixed: "" };
function Jh(s) {
  const i = [...s];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function fy({ onBack: s }) {
  const [i, o] = A.useState(4), [u, c] = A.useState(() => Jh(tu)), [d, f] = A.useState(0), [m, k] = A.useState(null), [y, p] = A.useState([]), [g, j] = A.useState(0), w = d >= u.length, M = dy[u[Math.min(d, u.length - 1)]], N = i === 4 ? tu : Yh, S = M.frets.flatMap((O, C) => O === null ? [] : [C]), $ = M.frets.flatMap((O, C) => O === null ? [C] : []), D = { ...hy, strings: S }, K = M.frets.flatMap((O, C) => O === null ? [] : [{
    ...We(C, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function z(O = i) {
    o(O), c(Jh(O === 4 ? tu : Yh)), f(0), k(null), p([]), j(0);
  }
  function V(O) {
    m || w || y.includes(O) || (O === M.name ? k(O) : (p((C) => [...C, O]), j((C) => C + 1)));
  }
  function X() {
    m && (f((O) => O + 1), k(null), p([]));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "chord-journey", "aria-labelledby": "chord-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Oppimispolut" }),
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
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: w ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
          area: D,
          marks: K,
          mutedStrings: $,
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
          children: m ? `Oikein! Tämä on ${M.name}-sointu.` : y.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: X, children: d === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Ne = (s, i) => ({ first: s, ...i ? { second: i } : {} }), ys = () => [
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("B♭", "F"),
  Ne("Gm"),
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("E♭", "F"),
  Ne("Gm")
], gs = () => [
  Ne("B♭", "F"),
  Ne("Gm", "Dm"),
  Ne("E♭", "F"),
  Ne("Gm", "Dm")
], js = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], Zf = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], my = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ys(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...gs(), Ne("E♭"), { ...Ne("E♭"), passingBass: "F" }],
    lyrics: js,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Ne("Gm", "F"), Ne("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: ys(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...gs(), Ne("E♭"), Ne("F")],
    lyrics: js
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
    bars: ys(),
    lyrics: Zf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...gs(), Ne("E♭", "F"), Ne("Gm")],
    lyrics: js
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
], py = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ys(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...gs(), Ne("E♭"), Ne("E♭")],
    lyrics: js
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: ys(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...gs(), Ne("E♭"), Ne("F")],
    lyrics: js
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
    bars: ys(),
    lyrics: Zf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...gs(), Ne("B♭", "F"), Ne("Gm"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: js
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Ne("E♭", "F"), Ne("Gm", "F"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], Ss = {
  acoustic: my,
  normal: py
}, vy = "normal", Su = "yksi-sointu-kaksi-askelta", $u = {
  acoustic: Su + "-akustinen",
  normal: Su + "-normaali"
}, em = (s) => s === Su || Object.values($u).includes(s ?? "");
function ky(s) {
  const i = Object.entries($u).find(([, o]) => o === s);
  return i ? i[0] : null;
}
const yy = (s) => $u[s], Xh = (s) => {
  const i = Math.max(0, Math.floor(Number.isFinite(s) ? s : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function Iu(s, i = "acoustic") {
  const o = Ss[i], u = o[s], c = o[s + 1];
  return c ? (c.start - u.start) / u.bars.length : 240 / 69;
}
function Fu(s, i = "acoustic") {
  const o = Ss[i], u = Math.max(0, Number.isFinite(s) ? s : 0);
  let c = 0;
  for (let g = 1; g < o.length && !(u < o[g].start); g++)
    c = g;
  const d = o[c];
  let f = 0;
  for (; f + 1 < d.bars.length && u >= gr(c, f + 1, i); )
    f++;
  const m = gr(c, f, i), k = Iu(c, i) / 4;
  let y = 1;
  for (; y < 4 && u >= m + y * k; ) y++;
  const p = d.bars[f];
  return {
    section: d,
    sectionIndex: c,
    barIndex: f,
    beat: y,
    chord: p.second && y >= 3 ? p.second : p.first
  };
}
function gr(s, i, o = "acoustic") {
  return Ss[o][s].start + Iu(s, o) * i;
}
function gy(s) {
  return Ss[s].flatMap((i, o) => i.bars.flatMap((u, c) => {
    const d = gr(o, c, s), f = { section: i, sectionIndex: o, barIndex: c, part: "first", chord: u.first, time: d };
    if (!u.second) return [f];
    const m = Iu(o, s) / 2;
    return [f, { ...f, part: "second", chord: u.second, time: d + m }];
  }));
}
function jy(s, i = "acoustic", o = !1) {
  const u = Ss[i], c = Fu(s, i), d = c.section.bars[c.barIndex], f = c.beat >= 3 && d.second ? "second" : "first", m = gy(i), k = m.findIndex((w) => w.sectionIndex === c.sectionIndex && w.barIndex === c.barIndex && w.part === f), p = [
    ...m.slice(k + 1).map((w) => ({ ...w, wrapped: !1 })),
    ...o ? m.slice(0, k + 1).map((w) => ({ ...w, wrapped: !0 })) : []
  ].find((w) => w.chord !== c.chord) ?? null;
  let g = null;
  const j = c.sectionIndex === u.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!j || o)) {
    const w = j ? 0 : c.sectionIndex + 1, M = u[w], N = M.bars[0].first;
    g = {
      section: M,
      sectionIndex: w,
      firstChord: N,
      wrapped: j,
      continues: N === (d.second ?? d.first)
    };
  }
  return { nextChord: p, nextSection: g };
}
function xy(s) {
  const i = s.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), u = i.reduce((m, k) => m + o(k), 0);
  let c = 0, d = 1 / 0, f = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(u - 2 * f);
    (k < d || k === d && f >= u - f) && (c = m, d = k), m < i.length && (f += o(i[m]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const Eu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], tm = "musiikin-kartta:kappale-sointuvihjeet:v1", Ha = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, qh = {
  showChords: !0,
  level: 0,
  fadeOrder: Ha
};
function Ia(s, i) {
  return !i.showChords || i.level >= i.fadeOrder[s];
}
function Zh(s) {
  if (!s) return { ...qh, fadeOrder: { ...Ha } };
  try {
    const i = JSON.parse(s);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, c = { ...Ha }, d = o.fadeOrder;
    if (d && typeof d == "object") {
      const f = d;
      for (const m of Eu)
        [1, 2, 3, 4].includes(f[m]) && (c[m] = f[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: c
    };
  } catch {
    return { ...qh, fadeOrder: { ...Ha } };
  }
}
function wy() {
  try {
    return Zh(localStorage.getItem(tm));
  } catch {
    return Zh(null);
  }
}
const Sy = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Ey(s) {
  const i = Sy.exec(s.trim());
  if (!i) return s;
  const [, o, , u = "", c = ""] = i;
  return o + "5" + u + c;
}
const Ny = (s, i) => i === "power" ? Ey(s) : s, Cy = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Ty = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function by({ version: s, position: i, loop: o = !1, onSeek: u }) {
  const [c, d] = A.useState(wy), [f, m] = A.useState(null), [k, y] = A.useState(!1), [p, g] = A.useState("full"), j = (U) => Ny(U, p), w = Ss[s], M = Fu(i, s), { section: N, sectionIndex: S, barIndex: $, beat: D, chord: K } = M, z = D >= 3 && N.bars[$].second ? "second" : "first", V = (U, de, ce) => `${s}:${U}:${de}:${ce}`, X = (U, de) => V(N.id, U, de), O = X($, z), C = Ia(K, c), B = C && f === O, W = (U, de, ce) => !Ia(U, c) || f === X(de, ce), me = c.showChords && c.level === 0, Te = Eu.filter((U) => Ia(U, c)).length, { nextSection: q } = jy(i, s, o), se = !!q && Ia(q.firstChord, c);
  return A.useEffect(() => {
    m(null);
  }, [O]), A.useEffect(() => {
    try {
      localStorage.setItem(tm, JSON.stringify(c));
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
              checked: p === U,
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
            children: Cy.map((U) => /* @__PURE__ */ a.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Te === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Te}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: Eu.map((U) => /* @__PURE__ */ a.jsxs("label", { children: [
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
            children: Ty.map((de) => /* @__PURE__ */ a.jsx("option", { value: de.value, children: de.label }, de.value))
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
              Xh(U.start),
              " · ",
              U.title
            ] }, U.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          C && !B ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: C && !B ? "?" : j(K) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            N.title,
            ", tahti ",
            $ + 1,
            ", isku ",
            D,
            "/4"
          ] }),
          C && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => m(B ? null : O),
              children: B ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        q && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: se ? "?" : j(q.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": N.title + ": tahdit", children: N.bars.map((U, de) => {
      const ce = de === $, Q = ce && (D < 3 || !U.second), le = ce && D >= 3 && !!U.second, J = W(U.first, de, "first"), b = U.second ? W(U.second, de, "second") : !1, E = (J ? j(U.first) : "sointu piilossa") + (U.second ? " " + (b ? j(U.second) : "sointu piilossa") : "") + (me && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (me && U.possibleChord ? " (" + j(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (ce ? " active" : ""),
          "aria-pressed": ce,
          "aria-label": "Tahti " + (de + 1) + ": " + E + ". Siirry kohtaan " + Xh(gr(S, de, s)),
          onClick: () => u(gr(S, de, s)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              de + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: Q && J ? "now" : "", children: J ? j(U.first) : "?" }),
              U.second && /* @__PURE__ */ a.jsx("strong", { className: le && b ? "now" : "", children: b ? j(U.second) : "?" })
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
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: xy(w).map((U, de) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: U.map((ce) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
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
const Xa = 7, My = { name: "bluesasteikko", base: Ke.SCALES.mp.base, add: [[6, "♭5"]] }, nu = [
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
    scale: My,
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
function _y(s) {
  return Ke.scaleNotes(s).map(([i, o]) => Ke.noteName(Xa, i, o));
}
const nm = (s) => s === "pentatonic" ? 5 : 7;
function Ay(s, i, o) {
  const u = i.filter((m) => m >= 1 && m <= nm(s.system)), c = Ke.fingeringBoxes(Xa, s.scale, s.system, u, o);
  if (s.id !== "blues") return c;
  const d = s.scale.add.map(([m]) => (Xa + m) % 12), f = (m, k) => k >= 0 && k <= o && d.includes((Ke.OPEN_PITCHES[m] + k) % 12);
  return c.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const y = k.strings.map((g, j) => {
      if (!g.length) return g;
      const w = g[g.length - 1];
      return f(j, w + 1) ? [...g.slice(0, -1), w + 1] : g;
    }), p = y.flat();
    return { ...k, strings: y, start: Math.min(...p), end: Math.max(...p) };
  }) }));
}
const ef = 17;
function Py({ open: s }) {
  const [i, o] = A.useState("mp"), [u, c] = A.useState({ pentatonic: [], "3nps": [] }), [d, f] = A.useState(!1), [m, k] = A.useState(!1), y = A.useRef(null), p = nu.find((S) => S.id === i) ?? nu[0], g = u[p.system], j = Ay(p, g, ef), w = j.some((S) => S.positions.length > 0), M = Ke.renderBoard(Xa, p.scale, ef, {
    automatic: !0,
    boxes: j,
    onlyBoxNotes: w && d,
    label: p.title + (g.length ? ", " + g.map((S) => "boksi " + S).join(", ") : "")
  });
  A.useEffect(() => {
    const S = y.current;
    !S || !s || j.length === 1 && Ke.revealPositions(S, ".box-highlight");
  }, [M, s]);
  function N(S, $) {
    c((D) => ({ ...D, [p.system]: $ ? [...D[p.system], S].sort((K, z) => K - z) : D[p.system].filter((K) => K !== S) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (S) => o(S.target.value), children: nu.map((S) => /* @__PURE__ */ a.jsx("option", { value: S.id, children: S.title }, S.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: p.title }),
      /* @__PURE__ */ a.jsx("span", { children: _y(p.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "song-scale-note", children: p.note }),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: y,
        role: "region",
        tabIndex: 0,
        "aria-label": "Asteikko otelaudalla",
        dangerouslySetInnerHTML: { __html: M }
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
      p.scale.add.length > 0 && /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("span", { className: "swatch", style: { background: "#f0a13c" } }),
        p.id === "blues" ? "Bluessävel D♭ (♭5)" : "Mollin lisäsävel"
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-box-settings", open: m, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (S) => {
        S.preventDefault(), k(($) => !$);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: p.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: nm(p.system) }, (S, $) => $ + 1).map((S) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": S, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: S,
            checked: g.includes(S),
            onChange: ($) => N(S, $.target.checked)
          }
        ),
        " Boksi ",
        S
      ] }, p.system + S)) }),
      /* @__PURE__ */ a.jsxs("label", { className: "box-toggle box-filter", children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            checked: w && d,
            disabled: !w,
            onChange: (S) => f(S.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: w ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const Mt = ["backing", "guitar", "vocals"], Ly = 0.05, Ry = 5e-3;
function Oy(s) {
  const i = globalThis.navigator?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
  const o = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!o) throw new Error("Web Audio API puuttuu");
  if (s)
    try {
      return new o(s);
    } catch {
    }
  return new o();
}
const di = 1152, $y = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], Iy = [44100, 48e3, 32e3];
function Wa(s) {
  let i = 0;
  for (s.length >= 10 && s[0] === 73 && s[1] === 68 && s[2] === 51 && (i = 10 + ((s[6] & 127) << 21 | (s[7] & 127) << 14 | (s[8] & 127) << 7 | s[9] & 127) + (s[5] & 16 ? 10 : 0)); i + 4 <= s.length && !(s[i] === 255 && (s[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, c = 0, d = i;
  for (; d + 4 <= s.length && s[d] === 255 && (s[d + 1] & 224) === 224; ) {
    const w = s[d + 1], M = s[d + 2], N = s[d + 3];
    if ((w >> 3 & 3) !== 3 || (w >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const S = $y[M >> 4 & 15] * 1e3, $ = Iy[M >> 2 & 3];
    if (!S || !$) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${d}`);
    const D = Math.floor(144 * S / $) + (M >> 1 & 1);
    if (d + D > s.length) break;
    if (!u)
      u = $, c = (N >> 6 & 3) === 3 ? 1 : 2;
    else if ($ !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(d), d += D;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let f = 0, m = 0, k = 0;
  const y = o[0] + 4 + (c === 1 ? 17 : 32), p = String.fromCharCode(...s.subarray(y, y + 4));
  if (p === "Xing" || p === "Info") {
    k = 1;
    const w = s[y + 7], M = y + 8 + (w & 1 ? 4 : 0) + (w & 2 ? 4 : 0) + (w & 4 ? 100 : 0) + (w & 8 ? 4 : 0), N = s.subarray(M, M + 4);
    if (M + 24 <= o[1] && N.length === 4 && [...N].every((S) => S >= 32 && S < 127)) {
      const S = M + 21;
      f = s[S] << 4 | s[S + 1] >> 4, m = (s[S + 1] & 15) << 8 | s[S + 2];
    }
  }
  const g = Uint32Array.from(o.slice(k)), j = Math.max(0, g.length * di - f - m);
  return { sampleRate: u, channels: c, frameOffsets: g, dataEnd: d, delay: f, padding: m, length: j };
}
const im = 2, Fy = 1;
function iu(s, i, o, u = 0) {
  const c = i + s.delay, d = c + o, f = s.frameOffsets.length, m = Math.max(0, Math.floor(c / di) - im), k = Math.min(f, Math.ceil(d / di) + Fy + Math.ceil(u / di));
  return { firstFrame: m, endFrame: k, skip: c - m * di + u };
}
const Dy = [[100, 160], [1e3, 1060], [3e3, 3060]], fr = 2048, Dn = (im + 1) * di;
function sm(s) {
  if (s.length < Dn + fr) return !1;
  let i = 0;
  for (let o = Dn; o < Dn + fr; o++) i += s[o] * s[o];
  return i >= 1e-6;
}
function By(s, i, o, u, c = 1700) {
  if (!sm(i)) return null;
  const d = u * di - o.delay;
  let f = null, m = 1 / 0;
  for (let y = 0; y <= c; y++) {
    const p = d - y;
    if (p + Dn < 0 || p + Dn + fr > s.length) continue;
    let g = 0;
    for (let j = Dn; j < Dn + fr && g < m; j += 8) g = Math.max(g, Math.abs(i[j] - s[p + j]));
    g < m && (m = g, f = y);
  }
  if (f === null) return null;
  let k = 0;
  for (let y = Dn; y < Dn + fr; y++) k = Math.max(k, Math.abs(i[y] - s[d - f + y]));
  return k <= 1e-4 ? f : null;
}
function su(s, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return s.slice(i.frameOffsets[o.firstFrame], u);
}
function zy(s, i) {
  let o;
  try {
    o = Wa(s);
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
function Vy(s) {
  return s.length < 10 ? null : (s[0] === 73 && s[1] === 68 && s[2] === 51 ? 10 + ((s[6] & 127) << 21 | (s[7] & 127) << 14 | (s[8] & 127) << 7 | s[9] & 127) + (s[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class Ky {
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
const tf = 16, Uy = 0.8;
function Hy(s, i) {
  if (s.done) return !0;
  const o = s.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], c = (s.total - u) / i, d = u + c * tf + 4 * (o.frameOffsets[1] - u);
  if (s.received < d) return !1;
  const f = s.rate();
  if (f === null) return !1;
  const m = s.total - Uy * f * Math.max(0, i - tf);
  return s.received >= m;
}
const Wy = 10, nf = 4, Gy = 6, Qy = 400, Yy = 256, Jy = 480;
class sf extends Error {
}
class rf extends Error {
}
const rm = (s, i) => i ? rm(i, s % i) : s, af = (s, i) => i < s.frameOffsets.length ? s.frameOffsets[i] : s.dataEnd;
class ru {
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
        const j = await Promise.all(Mt.map(async (w) => {
          const M = await this.fetchImpl(i[w], { signal: u.signal });
          if (!M.ok) throw new Error(`${w}: HTTP ${M.status}`);
          const N = new Uint8Array(await M.arrayBuffer());
          return this.record("ladattu", { track: w, bytes: N.byteLength, kesto: Math.round(this.now() - d) }), N;
        }));
        if (!c()) return "peruttu";
        Mt.forEach((w, M) => {
          f[w] = { bytes: j[M], layout: Wa(j[M]) };
        }), this.setState("puretaan");
      }
      if (new Set(Mt.map((j) => f[j].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = f.backing.layout.sampleRate, y = Math.max(...Mt.map((j) => f[j].layout.channels));
      (k !== this.rate || y !== this.channels) && (this.slots = []), this.rate = k, this.channels = y;
      const p = this.grid;
      if (p > Jy) throw new rf(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...Mt.map((j) => f[j].layout.length)) / p) * p, this.data = f, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: p }), this.decoderDelay === null && await this.calibrate(f, c), !c()) return "peruttu";
      const g = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((j) => Hy(j, this.duration)); ) {
          const j = this.streams.find((w) => w.error);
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
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = f instanceof Error ? f.message : String(f), this.errorKind = f instanceof sf ? "kalibrointi" : f instanceof rf ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    }, Qy), this.pump(), !0;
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
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, Ry) : u.value = o;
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
    await c.ready?.(af(c.layout, d.endFrame));
    const f = await this.decoder().decodeAudioData(su(c.bytes, c.layout, d).buffer);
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
        const w = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: w.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [m, { bytes: w, layout: Wa(w) }];
      }
      const p = new Ky(y, this.now);
      d.push(p), p.run(k.body).then(() => {
        p.done && this.record("ladattu", { track: m, bytes: y, kesto: Math.round((p.doneAt ?? this.now()) - u), virta: !0 });
      }), await p.waitForBytes(10);
      const g = Math.min(y, Vy(p.bytes.subarray(0, p.received)) ?? y);
      await p.waitForBytes(g), this.record("ensitavut", { track: m, kesto: Math.round((p.firstByteAt ?? this.now()) - u) });
      let j = zy(p.bytes.subarray(0, Math.max(g, p.received)), y);
      if (j || (this.record("virta-ei-ennustetta", { track: m }), await p.waitForBytes(y), j = Wa(p.bytes)), p.useLayout(j), p.error) throw p.error;
      return [m, { bytes: p.bytes, layout: j, ready: (w, M) => p.waitForBytes(w, M), has: (w) => p.has(w) }];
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
      const m = i[f].layout.frameOffsets.length, k = Dy.filter(([, y]) => m > y + 2);
      if (!k.length && m >= 16) {
        const y = Math.max(4, Math.floor(m / 3));
        k.push([y, Math.min(m - 2, y + 60)]);
      }
      for (const [y, p] of k) d.push([f, y, p]);
    }
    d.sort((f, m) => f[2] - m[2]);
    for (const [f, m, k] of d) {
      const { bytes: y, layout: p } = i[f];
      if (await i[f].ready?.(p.frameOffsets[k]), !o()) return;
      const g = await u.decodeAudioData(su(y, p, { firstFrame: m, endFrame: k }).buffer);
      if (!o()) return;
      if (!sm(g.getChannelData(0))) {
        c.push(`${f}@${m}: hiljainen`);
        continue;
      }
      const j = await u.decodeAudioData(y.slice(0, p.frameOffsets[k]).buffer);
      if (!o()) return;
      const w = By(j.getChannelData(0), g.getChannelData(0), p, m);
      if (w !== null) {
        this.decoderDelay = w, this.record("kalibroitu", { track: f, kehys: m, dekooderiviive: w });
        return;
      }
      c.push(`${f}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new sf("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / rm(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(Wy * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), o = i.find((u) => !u.ready || u.gen !== this.gen);
    if (o) return o;
    if (i.length && this.slots.length >= nf) return i.reduce((u, c) => u.used <= c.used ? u : c);
    if (this.slots.length < nf) {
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
        } catch (p) {
          if (u !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw p;
        }
      const y = await Promise.all(Mt.map(async (p) => {
        const { bytes: g, layout: j } = o[p], w = iu(j, c, d, this.decoderDelay ?? 0), M = await m.decodeAudioData(su(g, j, w).buffer);
        return { track: p, buffer: M, plan: w };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: p, buffer: g, plan: j } of y) {
        const w = i.buffers[p];
        for (let M = 0; M < w.numberOfChannels; M++) {
          const N = g.getChannelData(Math.min(M, g.numberOfChannels - 1)).subarray(j.skip, j.skip + d);
          w.copyToChannel(N, M, 0), N.length < d && (w.copyToChannel(new Float32Array(d - N.length), M, N.length), this.record("pala-lyhyt", { track: p, start: c, puuttuu: d - N.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: d / this.rate, kesto: Math.round(this.now() - f) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const c = Mt.map((d) => af(i[d].layout, iu(i[d].layout, o, u, this.decoderDelay ?? 0).endFrame));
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
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= Gy) return;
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
    const c = this.context.sampleRate, d = u - o.start, f = o.length - d, m = Math.ceil((this.context.currentTime + Ly) * c);
    let k = i.nextFrame ?? m;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * c) + Yy && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * c - i.nextFrame) / c * 1e3) }), k = m);
    const y = k / c, p = Math.round(f * c / this.rate), g = Mt.map((w) => {
      const M = this.context.createBufferSource();
      return M.buffer = o.buffers[w], M.connect(this.inputs[w]), M.start(y, d / this.rate), M.stop((k + p) / c), M;
    }), j = { slot: o, frame: k, timelineStart: u, length: f, sources: g, done: !1 };
    o.users++, g[0].onended = () => this.finished(i, j), i.items.push(j), i.items.length === 1 ? this.record("soitto", { when: y, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: y, offset: u / this.rate, pituus: f / this.rate }), i.nextFrame = k + p, i.nextTimeline = u + f;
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
const Xy = 250, qy = 1e3, am = 0.5, Zy = 2e3, eg = 4e3;
class tg {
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
  status(i = Xy) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const c = this.samples[u], d = o.wall - c.wall;
      if (d < i) continue;
      return (o.context - c.context) * 1e3 < am * d ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function Nu(s, i, o) {
  return new Promise((u, c) => {
    const d = setTimeout(() => c(new Error(`${o}: aikaraja ${i} ms`)), i);
    s.then((f) => {
      clearTimeout(d), u(f);
    }, (f) => {
      clearTimeout(d), c(f);
    });
  });
}
async function ng(s, i = eg) {
  try {
    await Nu(s.resume(), i, "resume");
  } catch {
  }
}
async function ig(s, i = Zy) {
  try {
    return s.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof s.suspend == "function" && s.state === "running" && await Nu(s.suspend(), i, "suspend"), s.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await Nu(s.resume(), i, "resume"), s.state !== "running" ? { ok: !1, reason: `tila ${s.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", c = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${c}` : c };
  }
}
async function sg(s, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (c) => new Promise((d) => setTimeout(d, c))
} = {}) {
  const c = s(), d = o();
  await u(i);
  const f = (s() - c) * 1e3, m = o() - d;
  return f >= am * Math.max(i, m);
}
const rg = 2e3, au = { visible: !1, text: "", percent: null, announce: "" };
function ag(s) {
  return s.complete ? 100 : s.total ? Math.min(99, Math.floor(s.received / s.total * 100)) : null;
}
class og {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), au;
    if (!i.complete) {
      this.doneUntil = 0;
      const c = ag(i);
      if (c === null && o === "ladataan") return au;
      this.sawIncomplete = !0;
      const d = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, c === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: d } : { visible: !0, text: `Ladattu ${c} %`, percent: c, announce: d };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + rg, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : au;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const lg = { visible: !1, text: "", percent: null, announce: "" }, ug = 1e3;
function cg({ read: s, state: i }) {
  const o = A.useRef(new og()), [u, c] = A.useState(lg), d = A.useRef(s);
  d.current = s, A.useEffect(() => {
    const m = setInterval(() => {
      const k = d.current(), y = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      c((p) => p.visible === y.visible && p.text === y.text && p.percent === y.percent && (y.announce === "" || p.announce === y.announce) && (y.visible || p.announce === "") ? p : { ...y, announce: y.visible ? y.announce || p.announce : "" });
    }, ug);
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
const dg = A.memo(cg, (s, i) => s.state === i.state), Du = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), hg = Du.get("soitin") === "vanha", cn = !hg, om = cn && typeof navigator < "u" && navigator.webdriver === !0, fg = om && Du.get("naytetaajuus") === "44100" ? 44100 : 48e3, mg = cn && Du.get("lataus") !== "koko";
function pg() {
  const s = new URL(location.href);
  return s.searchParams.set("soitin", "vanha"), s.pathname + s.search + s.hash;
}
const vg = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let lm = null;
function kg() {
  return ky(new URLSearchParams(location.search).get("kappale")) ?? lm ?? vy;
}
function yg(s) {
  lm = s;
  const i = new URL(location.href);
  em(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", yy(s)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const gg = {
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
}, of = 1e-3;
function lf(s, i) {
  try {
    s.currentTime = i;
  } catch {
  }
}
function uf(s) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const i = Math.floor(s);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function jg({ onBack: s }) {
  const i = A.useRef(null), o = A.useRef(null), u = A.useRef(null), c = A.useRef(0), d = A.useRef(new Df()), f = A.useRef(null), m = A.useRef(null), k = A.useRef(0), y = A.useRef(new tg()), p = A.useRef(!1), g = A.useRef(!1), j = A.useRef(!1), [w, M] = A.useState(""), [N, S] = A.useState(!1), [$, D] = A.useState("tyhja"), [K, z] = A.useState(!1), [V, X] = A.useState(kg), O = gg[V], [C, B] = A.useState(!1), [W, me] = A.useState(!0), [Te, q] = A.useState(!0), [se, U] = A.useState(!1), [de, ce] = A.useState(!1), [Q, le] = A.useState(!1), [J, b] = A.useState(sk), [E] = A.useState(() => yk()), ee = A.useRef(null), [ke, _e] = A.useState(""), [H, ie] = A.useState(0), [Me, De] = A.useState(0), [ne, ae] = A.useState("");
  function oe(I = !1, he, re) {
    const ue = i.current;
    if (ue)
      for (const fe of [o.current, u.current])
        fe && (!he || fe === he) && d.current.align(ue, fe, I, void 0, re);
  }
  function we() {
    return [
      ["backing", i.current, !0],
      ["guitar", o.current, W],
      ["vocals", u.current, Te]
    ];
  }
  function Ae(I = J, he) {
    if (cn) {
      const re = m.current?.player;
      if (re) for (const [ue, , fe] of we()) re.setLevel(ue, Wl(ue, I, he?.[ue] ?? fe));
      return;
    }
    for (const [re, ue, fe] of we()) {
      if (!ue) continue;
      const je = Wl(re, I, he?.[re] ?? fe);
      if (E === "webaudio" && ee.current?.routed(ue))
        ee.current.setLevel(ue, je);
      else
        try {
          ue.volume = Wl(re, I);
        } catch {
        }
    }
  }
  function ye(I) {
    b(I), rk(I), Ae(I);
  }
  function ge() {
    if (cn) {
      const I = m.current?.player;
      I?.playing && ie(I.pause());
    }
    c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), B(!1);
  }
  function Se(I) {
    if (I !== V) {
      cn && (k.current++, m.current?.player.release()), f.current = null, ge();
      for (const he of [i.current, o.current, u.current])
        if (he)
          try {
            he.currentTime = 0;
          } catch {
          }
      ie(0), De(0), ae(""), S(!1), M(""), X(I), yg(I);
    }
  }
  function $e(I) {
    if (cn) {
      const ue = m.current?.player, fe = Math.max(0, Math.min(I, Me > 0 ? Me : I));
      ie(fe), ue?.state === "valmis" ? (f.current = null, ue.seek(fe)) : f.current = fe;
      return;
    }
    const he = i.current;
    if (!he || !Number.isFinite(I)) return;
    const re = Math.max(0, Math.min(I, Number.isFinite(he.duration) ? he.duration : I));
    f.current = re, ie(re), lf(he, re);
  }
  function Pe(I) {
    const he = f.current;
    if (he === null || I !== i.current || I.seeking) return;
    const re = Number.isFinite(I.duration) ? Math.min(he, I.duration) : he;
    if (re !== he && (f.current = re, ie(re)), Math.abs(I.currentTime - re) < of) return;
    const ue = I.seekable;
    for (let fe = 0; fe < ue.length; fe++)
      if (ue.start(fe) <= re && re <= ue.end(fe)) {
        lf(I, re);
        return;
      }
  }
  function Be(I) {
    if (I !== i.current) return;
    const he = f.current;
    if (he === null)
      ie(I.currentTime);
    else if (I.readyState >= 1 && !I.seeking && Math.abs(I.currentTime - he) < of) {
      f.current = null, oe(!0);
      return;
    }
    I.paused || oe();
  }
  function Ge() {
    if (m.current) return m.current;
    try {
      const I = Oy({ sampleRate: fg }), he = new ru(I, { progressive: mg });
      return he.onStateChange = D, he.onWaitingChange = z, he.onError = (re) => {
        const ue = he.position();
        f.current = ue, B(!1), ie(ue), ae(`Toisto keskeytyi (${re}). Paina Soita uudelleen.`);
      }, he.onEnded = () => {
        B(!1), ie(he.duration);
      }, I.onstatechange = () => {
        I.state === "interrupted" && (j.current = !0), I.state !== "running" && he.playing && (ie(he.pause()), B(!1));
      }, y.current.reset(), p.current = !1, m.current = { context: I, player: he }, j.current = !1, Ae(), he.setLoop(se), om && (window.__kappaleD1 = { context: I, player: he }), m.current;
    } catch (I) {
      return ae("Web Audio ei ole käytettävissä tässä selaimessa. " + (I instanceof Error ? I.message : "")), S(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const I = m.current;
    m.current = null, I && (I.context.onstatechange = null, I.player.dispose(), I.context.close().catch(() => {
    })), y.current.reset(), p.current = !1, delete window.__kappaleD1;
  }
  async function Je(I, he) {
    g.current = !0, M("Palautetaan ääntä…");
    try {
      const re = await ig(I), ue = re.ok && await sg(() => I.currentTime);
      if (he !== k.current) return !1;
      if (y.current.reset(), ue)
        return p.current = !1, !0;
      if (re.reason?.startsWith("NotAllowedError"))
        return ae("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const fe = f.current ?? m.current?.player.position() ?? 0;
      return Fe(), f.current = fe, ie(fe), D("tyhja"), ae("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, M("");
    }
  }
  function rt() {
    const I = m.current?.player, he = f.current ?? (I?.state === "valmis" ? I.position() : H);
    Fe(), f.current = he > 0 ? he : null, ie(he), D("tyhja");
  }
  async function Ot() {
    if (g.current) return;
    M("");
    const I = m.current?.player;
    if (I && (I.state === "ladataan" || I.state === "puretaan")) {
      k.current++, I.cancel();
      return;
    }
    j.current && m.current && !C && rt();
    const he = Ge();
    if (!he) return;
    const { context: re, player: ue } = he;
    if (C) {
      ie(ue.pause()), B(!1);
      return;
    }
    const fe = re.state === "running" ? Promise.resolve() : ng(re);
    ae(""), S(!1);
    const je = ++k.current;
    if (ue.state !== "valmis") {
      const tt = await ue.load({ backing: O.backing, guitar: O.guitar, vocals: O.vocals });
      if (je !== k.current) return;
      if (tt === "virhe") {
        const vt = ue instanceof ru ? ue.errorKind : "lataus", Et = vt === "kalibrointi" || vt === "naytetaajuus";
        ae(Et ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ue.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), S(Et);
        return;
      }
      if (tt !== "valmis") return;
      De(ue.duration);
    }
    if (await fe, je !== k.current) return;
    if (j.current) {
      M("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (re.state !== "running") {
      ae(`Ääni ei käynnistynyt (Web Audio: ${re.state}). Paina Soita uudelleen.`);
      return;
    }
    if (p.current || y.current.status() === "stalled") {
      if (!await Je(re, je) || je !== k.current) return;
      if (j.current) {
        M("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
        return;
      }
    }
    f.current !== null && (ue.seek(f.current), f.current = null);
    let Oe = ue.position();
    if (Oe >= ue.duration - 0.05 && (Oe = 0), !ue.play(Oe)) {
      ae("Toisto epäonnistui. Paina Soita uudelleen.");
      return;
    }
    ie(Oe), B(!0);
  }
  async function at() {
    if (cn) {
      await Ot();
      return;
    }
    const I = i.current, he = o.current, re = u.current;
    if (!I || !he || !re) return;
    if (C) {
      ge();
      return;
    }
    ae("");
    const ue = f.current ?? I.currentTime;
    if (Number.isFinite(I.duration) && ue >= I.duration - 0.05 && $e(0), Pe(I), E === "webaudio") {
      const Oe = ee.current ??= new xk(), tt = Oe.unlock() && [I, he, re].map((vt) => Oe.route(vt)).every(Boolean);
      _e(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Ae(), he.muted = !W, re.muted = !Te, oe(!0, void 0, ok);
    const fe = ++c.current;
    W || he.pause(), Te || re.pause();
    const je = [I, ...W ? [he] : [], ...Te ? [re] : []];
    if (!Ff(je)) {
      uk(je);
      const Oe = await ck(je, lk, () => fe !== c.current);
      if (Oe === "ohitettu" || fe !== c.current) return;
      if (Oe === "virhe") {
        ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (d.current.hold(performance.now() + _h), await Promise.all(je.map((Oe) => Oe.play())), fe !== c.current) return;
      if (d.current.hold(performance.now() + _h), oe(), B(!0), E === "webaudio" && ee.current?.routed(I)) {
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
  function Ve(I, he, re) {
    if (!I) return;
    if (I.muted = !he, !he) {
      I.pause();
      return;
    }
    !i.current || !C || (oe(!0, I), I.play().catch(() => ae(re + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function nt(I) {
    me(I), Ae(J, { guitar: I }), Ve(o.current, I, "Kitararaita");
  }
  function _t(I) {
    q(I), Ae(J, { vocals: I }), Ve(u.current, I, "Lauluraita");
  }
  return A.useEffect(() => {
    const I = () => {
      document.hidden && ge();
    };
    return document.addEventListener("visibilitychange", I), () => {
      document.removeEventListener("visibilitychange", I), c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), ee.current?.close(), Fe();
    };
  }, []), A.useEffect(() => {
    if (!cn) return;
    const I = y.current, he = () => {
      I.reset(), document.hidden && m.current && (j.current = !0);
    };
    document.addEventListener("visibilitychange", he);
    const re = vg(), ue = () => {
      re?.state === "interrupted" && m.current && (j.current = !0);
    };
    re?.addEventListener?.("statechange", ue);
    const fe = setInterval(() => {
      const je = m.current;
      if (!je || document.hidden || je.context.state !== "running" || g.current) {
        I.reset();
        return;
      }
      I.sample(je.context.currentTime, performance.now()), !(!je.player.playing || I.status(qy) !== "stalled") && (p.current = !0, ie(je.player.pause()), B(!1), ae("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(fe), document.removeEventListener("visibilitychange", he), re?.removeEventListener?.("statechange", ue);
    };
  }, []), A.useEffect(() => {
    Ae();
  }, [V]), A.useEffect(() => {
    m.current?.player.setLoop(se);
  }, [se]), A.useEffect(() => {
    if (!cn || !C) return;
    let I = 0, he = "", re = 0;
    const ue = () => {
      const fe = m.current?.player;
      if (fe?.playing) {
        const je = fe.audiblePosition(), Oe = Fu(je, V), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
        (tt !== he || vt - re > 250) && (he = tt, re = vt, ie(je));
      }
      I = requestAnimationFrame(ue);
    };
    return I = requestAnimationFrame(ue), () => cancelAnimationFrame(I);
  }, [C, V]), /* @__PURE__ */ a.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Oppimispolut" }),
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
          O.label,
          " · ",
          O.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          at();
        }, children: C ? "■ Tauko" : $ === "ladataan" || $ === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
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
            onChange: (I) => $e(Number(I.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          uf(H),
          " / ",
          uf(Me)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: W,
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
              checked: se,
              onChange: (I) => U(I.target.checked)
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
          /* @__PURE__ */ a.jsx("a", { href: pg(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      w && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: w }),
      cn && K && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(dg, { state: $, read: () => {
        const I = m.current?.player;
        return I instanceof ru ? { status: I.downloadStatus, state: I.state } : null;
      } }),
      !cn && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: i,
            src: O.backing,
            preload: "metadata",
            loop: se,
            onLoadedMetadata: (I) => {
              I.currentTarget === i.current && (De(I.currentTarget.duration), Pe(I.currentTarget));
            },
            onProgress: (I) => Pe(I.currentTarget),
            onCanPlay: (I) => Pe(I.currentTarget),
            onTimeUpdate: (I) => Be(I.currentTarget),
            onEnded: (I) => {
              I.currentTarget !== i.current || I.currentTarget.loop || (f.current = null, o.current?.pause(), u.current?.pause(), B(!1), ie(I.currentTarget.duration));
            },
            onPause: (I) => {
              I.currentTarget === i.current && B(!1);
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
            loop: se,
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
            loop: se,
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
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), ce((he) => !he);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(by, { version: V, position: H, loop: se, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), le((he) => !he);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(Py, { open: Q })
    ] })
  ] });
}
const Cu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Ga = (s, i = 1) => s.toFixed(i).replace(".", ",").replace("-", "−"), um = (s) => {
  const i = Math.round(s);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, Tu = (s) => s ? s.label || "Järjestelmän oletustulo" : "";
function xg(s, i, o, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (s) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${Tu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function cm({ frame: s, threshold: i }) {
  const o = s?.rms ?? 0, u = xs(o), c = (s?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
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
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${Oh(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${Oh(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function wg({ mic: s, frame: i, heard: o, s: u, now: c }) {
  const d = Wf(s.phase, i), f = o && c - o.at < 1500 ? o : null, m = d === "pitch" || d === "untuned" || f ? f ? `Kuulen: ${ze(f.midi, u.flats, !0)} · ${um(f.cents)} senttiä${f.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : d === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : d === "silent" ? "Kuuntelen… soita sävel" : Cu[d];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${d}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    s.phase === "on" && /* @__PURE__ */ a.jsx(cm, { frame: i, threshold: u.minRms })
  ] });
}
function Sg({ mic: s, frame: i, heard: o, accepted: u, now: c, s: d, change: f, devices: m, locked: k, calibrating: y, calibration: p, onTest: g, onStop: j, onCalibrate: w }) {
  const M = A.useId(), N = Wf(s.phase, i), S = s.purpose === "test" && s.phase !== "off" && s.phase !== "error", $ = s.phase === "on", D = o && c - o.at < 1500 ? o : null, K = D && (N === "pitch" || N === "untuned"), z = $ && (i?.peak ?? 0) >= 0.98, V = s.phase === "error" ? [] : xg(N, d, s.info, z), X = !d.device || m.some((C) => C.deviceId === d.device), O = (C, B) => f({ ...d, [C]: B });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${M}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${M}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: d.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${N}`, "data-testid": "mic-state", "data-reading": N, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      s.phase === "error" ? s.error : Cu[N],
      N === "pitch" && D ? ` ${ze(D.midi, d.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: s.phase === "on" ? `Mikrofoni kuuntelee: ${Tu(s.info)}.` : s.phase === "error" ? s.error : Cu[s.phase] }),
    s.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    $ && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          Tu(s.info),
          s.info && s.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${s.info.channels}` : "",
          s.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(cm, { frame: i, threshold: d.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Ga(Math.max(-60, xs(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: D ? ze(D.midi, d.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: D ? `${Ga(D.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: D ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          um(D.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${D.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, D.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: D ? `${Math.round(D.clarity * 100)} %` : i?.clarity !== void 0 && N === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(d.clarity * 100)} %` : "–" })
      ] })
    ] }),
    $ && u && c - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      ze(u.midi, d.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    V.length > 0 && $ && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: V.map((C) => /* @__PURE__ */ a.jsx("li", { children: C }, C)) }),
    s.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    p && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: p }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      S ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: j, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: d.input === "mic" && s.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      S && $ && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: y, onClick: w, children: y ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && s.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${M}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${M}-device`, value: d.device, onChange: (C) => O("device", C.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !X && /* @__PURE__ */ a.jsx("option", { value: d.device, children: "Aiemmin valittu laite" }),
              m.map((C, B) => /* @__PURE__ */ a.jsx("option", { value: C.deviceId, children: C.label || `Äänitulo ${B + 1}` }, C.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${M}-rms`, children: [
              "Äänikynnys · ",
              Ga(xs(d.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${M}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: d.minRms, onChange: (C) => O("minRms", Number(C.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${M}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(d.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${M}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: d.clarity, onChange: (C) => O("clarity", Number(C.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${M}-stability`, children: [
              "Vakaa sävel vähintään · ",
              d.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${M}-stability`, type: "range", min: "120", max: "800", step: "20", value: d.stability, onChange: (C) => O("stability", Number(C.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${M}-cents`, children: [
              "Vireen toleranssi · ±",
              d.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${M}-cents`, type: "range", min: "10", max: "45", step: "1", value: d.cents, onChange: (C) => O("cents", Number(C.target.value)) })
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
function Eg(s, i) {
  const o = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = s, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function Ng({ notice: s, label: i, file: o, actions: u, unknownRemoval: c, disabled: d = !1, changed: f }) {
  const { kept: m, ambiguous: k, unknown: y } = s, p = m.filter((S) => S.reason !== "tuntematon").length, g = m.length - p;
  if (!m.length && !k && !y) return null;
  const j = async () => Eg(o, await u.exportEvidence()), w = Cv(s), M = async () => {
    const $ = [p === 1 ? "tallessa oleva eriävä kopio" : p > 1 ? `${p} tallessa olevaa eriävää kopiota` : "", k ? `epäselvän tallennuksen merkintä (revisio ${k.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${i}: poistetaanko ${$}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await u.forget(w), f?.());
  }, N = async () => {
    const S = y?.where === "peili" ? "yhteensopivuuskopio" : "tallenne";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${S} (${i})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${c} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await u.replace?.(), f?.());
  };
  return /* @__PURE__ */ a.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    y && /* @__PURE__ */ a.jsxs("p", { children: [
      y.where === "peili" ? `${i}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${i}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    p > 0 && /* @__PURE__ */ a.jsxs("p", { children: [
      i,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      p,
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
      (p > 0 || k) && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: d, onClick: () => {
        M();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
const Cg = (s) => s.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[s.scale]) : Oi[s.mode === "caged" ? "maj" : s.chord].tones, cf = (s, i) => Cg(s).find(([o]) => o === i)?.[1], dm = (s) => s.mode === "scale" || s.mode === "chord" || s.mode === "caged", Tg = (s) => s.direction === "up" ? "ylöspäin" : "alaspäin";
function bg(s, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : s.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Mg(s, i, o, u, c) {
  return i.choices === "degree" ? `Oikein! ${mr(s.root, i.interval, i.degree)} on ${i.degree}. aste.` : dm(s) ? `Oikein! ${i.degree}. aste on ${mr(s.root, i.interval, i.degree)}.` : s.mode === "interval" ? `Oikein! ${ze(i.reference, s.flats, !0)} → ${i.name} on ${pr[i.interval]} ${Tg(i)}.` : s.mode === "notes" ? o === "board" && c ? `Oikein! ${ze(c.midi, s.flats)} on ${mf[c.string]}: ${$i(c.fret)}.` : `Oikein! Soitit sävelen ${ze(u, s.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function _g(s, i, o, u, c) {
  if (o === "note") return `Ei ${ze(u, s.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${cf(s, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const d = Ye(c.midi) === Ye(i.midi);
  if (s.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${tn[c.string]}-kieli. Etsi sävel ${_u[i.position.string]}.` : d ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(c.midi, s.flats)}. Etsi ${i.name}.`;
  if (dm(s)) {
    const f = Ye(c.midi - s.root), m = cf(s, f), k = s.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? d && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : d ? `Oikea sävel, mutta ${s.mode === "caged" ? "muodon" : s.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${mr(s.root, f, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(c.midi, s.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return d ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(c.midi, s.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Ag(s, i, o) {
  const u = ze(o, s.flats, !0);
  return Ye(o) === Ye(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function hm(s, i = !1) {
  const o = s.split(":"), u = (f) => Number(o[f]), c = (...f) => f.every((m) => Number.isInteger(u(m))), d = (f, m) => tn[f] ? `${tn[f]}-kieli, ${$i(m)}` : null;
  switch (o[0]) {
    case "notes":
      return c(1, 2) ? d(u(1), u(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${ze(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && c(1) ? `Kuule ja toista: ${ze(u(1), i, !0)}` : c(1, 2) && d(u(1), u(2)) ? `Kuule ja toista: ${d(u(1), u(2))}` : null;
    case "interval":
      return c(1) && pr[u(1)] ? `${pr[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const f = o[2];
      if (!c(1, 3) || !Oi[f]) return null;
      const m = Oi[f].tones.find(([k]) => k === u(3))?.[1];
      return m ? `${pf(u(1), f)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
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
function df(s) {
  return Object.entries(s).flatMap(([i, o]) => {
    const [u, c, d, ...f] = i.split(":");
    return !f.length || !["solo", "guided"].includes(d) ? [] : [{ key: i, input: u, check: c, guided: d === "guided", item: f.join(":"), mode: f[0], stat: o }];
  });
}
const bu = (s) => (s / 1e3).toFixed(1).replace(".", ",") + " s", Pg = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Lg(s) {
  const i = s.solo === void 0 ? `${s.first}/${s.count} heti oikein` : s.solo ? `itsenäisesti ${s.soloFirst ?? 0}/${s.solo} heti oikein${s.count > s.solo ? ` · ${s.count - s.solo} vihjeen kanssa` : ""}` : `${s.count} vastausta vihjeen kanssa`;
  return `${new Date(s.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${vs(s.mode)}${s.hints ? ` · ${eo[s.hints].title}` : ""} · ${i} · keskimäärin ${bu(s.ms / Math.max(1, s.count))}${s.complete ? "" : " · keskeytetty"}`;
}
const Rg = "Kitaraharjoittelijassa kopio poistuu, kun poistat harjoitustulokset. Painike Poista harjoitustulokset toimii tähän myös silloin, kun tuloksia ei ole. Jos selaimessa on yhä sama tuntematon versio ja näkyvissä on painike Korvaa yhteensopivuuskopio tai Korvaa tuntematon tallenne, valitse se ensin. Muuten nollaus tallettaa saman version heti uudelleen kopioksi. Kopio poistuu myös, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta.", fm = { peili: "Korvaa yhteensopivuuskopio", tallenne: "Korvaa tuntematon tallenne" }, Og = { peili: "selaimen yhteensopivuuskopiossa", tallenne: "selaimen tallenteessa" }, $g = { peili: "Selaimen yhteensopivuuskopiossa", tallenne: "Selaimen tallenteessa" }, hf = (s) => s === 1 ? "tallessa oleva tuntemattoman tallennusversion kopio" : `${s} tallessa olevaa tuntemattoman tallennusversion kopiota`, ou = {
  poistettu: "Harjoitustulokset poistettu.",
  "peili-odottaa": "Harjoitustulokset poistettiin selaintietokannasta, mutta selaimen yhteensopivuuskopiota ei voitu vielä päivittää. Vanhempi sivuversio voi näyttää poistetut tulokset, kunnes päivitys onnistuu. Valitse Tarkista selaintallennus uudelleen.",
  "ei-poistettu": "Tuloksia ei poistettu, koska selaintallennusta ei voitu lukea tai vahvistaa. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.",
  epavarma: "Nollausta ei voitu vahvistaa, eikä selaimesta voitu tarkistaa, poistettiinko tulokset. Näkyvät tiedot voivat olla vanhentuneita. Valitse Tarkista selaintallennus uudelleen ja yritä sitten nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta."
}, Ig = "Harjoitustulokset poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.";
function Fg(s, i) {
  const { outcome: o, unknownBefore: u } = s;
  if (o === "ei-poistettu" || o === "epavarma") return { text: ou[o], error: !0, settled: !0 };
  const { mirror: c, kept: d, unknown: f } = i.evidence, m = o === "peili-odottaa" && !(i.evidenceRead && c === "ajantasainen"), k = [m ? ou["peili-odottaa"] : o === "peili-odottaa" ? Ig : ou.poistettu];
  let y = !0;
  if (u) {
    const p = d.filter((g) => g.reason === "tuntematon").length;
    i.evidenceRead ? p ? f ? k.push(`Tuntemattoman tallennusversion kopio on yhä tallessa, koska ${Og[f.where]} on edelleen sama tuntematon versio. Jos haluat poistaa kopion, valitse ensin ${fm[f.where]} ja sitten Poista harjoitustulokset.`) : k.push("Tallessa on yhä tuntemattoman tallennusversion kopio. Voit ladata sen painikkeella Lataa eriävät kopiot.") : k.push(u === 1 ? "Myös tuntemattoman tallennusversion kopio poistettiin." : "Myös tuntemattoman tallennusversion kopiot poistettiin.") : (y = !1, k.push("Tuntemattoman tallennusversion kopion poistoa ei voitu vielä tarkistaa. Lataa kopio tarvittaessa painikkeella Lataa eriävät kopiot."));
  }
  return { text: k.join(" "), error: m, settled: !m && y };
}
function Dg(s, i) {
  const { kept: o, ambiguous: u, unknown: c } = i, d = o.filter((p) => p.reason === "tuntematon"), f = o.length - d.length, m = c ? d.filter((p) => p.digest === c.digest).length : 0, k = d.length - m;
  return [
    s ? "Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta?" : `Harjoitustuloksia ei ole. Poistetaanko ${hf(k)} tästä selaimesta?`,
    "Asetukset säilyvät.",
    f || u ? "Myös tallessa olevat eriävät kopiot poistetaan." : "",
    s && k ? `Myös ${hf(k)} poistetaan. Sen on voinut kirjoittaa uudempi sivuversio.` : "",
    c ? `${$g[c.where]} on yhä tuntematon tallennusversio. Nollaus ei poista sitä, vaan se jää talteen tuntemattoman tallennusversion kopioksi. Jos haluat poistaa sen, valitse ensin ${fm[c.where]} ja sitten Poista harjoitustulokset.` : "",
    o.length || u || c ? "Jos haluat säilyttää kopiot, älä vahvista poistoa vaan lataa ne ensin painikkeella Lataa eriävät kopiot." : "",
    "Tätä ei voi perua."
  ].filter(Boolean).join(" ");
}
function mm(s, i) {
  const o = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = s, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function pm({ store: s, warning: i = !1 }) {
  const o = s.unconfirmedResults;
  return o.length ? /* @__PURE__ */ a.jsxs("div", { children: [
    i && /* @__PURE__ */ a.jsx("p", { role: "status", children: s.warning }),
    /* @__PURE__ */ a.jsxs("p", { children: [
      o.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => mm(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: o }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function Bg({ store: s, s: i, locked: o, changed: u }) {
  const [c, d] = A.useState(""), [f, m] = A.useState(!1), [k, y] = A.useState(null), p = k && Fg(k, s);
  A.useEffect(() => {
    p?.settled && (d(p.text), m(p.error), y(null));
  });
  const g = A.useRef(null), { recent: j, sessions: w, stats: M } = s.data, N = Fi(i), S = Ef(i), $ = [...new Set(j.map((C) => C.mode))].map((C) => {
    const B = j.filter((W) => W.mode === C);
    return { mode: C, ...mu(B), last: Math.max(...B.map((W) => W.at)) };
  }).sort((C, B) => B.last - C.last), D = df(M).filter((C) => !C.guided && C.mode === i.mode && C.input === N && C.check === S && C.stat.attempts >= 3).map((C) => ({ ...C, score: Lu(C.stat), text: hm(C.item, i.flats) })).filter((C) => C.text && C.score < 0.8).sort((C, B) => C.score - B.score).slice(0, 5), K = df(M).reduce((C, B) => C + B.stat.attempts, 0);
  async function z(C) {
    if (C)
      try {
        const B = await C.text();
        if (K && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await s.restore(B), y(null), d(s.warning ? "" : "Varmuuskopio palautettu."), m(!1), u();
      } catch {
        y(null), d("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio."), m(!0);
      } finally {
        g.current && (g.current.value = "");
      }
  }
  const V = s.evidence.kept.filter((C) => C.reason === "tuntematon").length, X = K > 0 || V > 0 && !s.evidence.unknown;
  async function O() {
    if (!window.confirm(Dg(K, s.evidence))) return;
    const C = s.evidence.kept.filter((W) => W.reason === "tuntematon").length, B = await s.clearProgress();
    y({ outcome: B, unknownBefore: C }), u();
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    K === 0 ? /* @__PURE__ */ a.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        K,
        " vastattua kysymystä · ",
        w.length,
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
        /* @__PURE__ */ a.jsx("tbody", { children: $.map((C) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: vs(C.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: C.count }),
          /* @__PURE__ */ a.jsx("td", { children: C.solo ? `${C.soloFirst}/${C.solo} · ${Math.round(C.soloFirst / C.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: C.guided }),
          /* @__PURE__ */ a.jsx("td", { children: bu(C.ms / C.count) })
        ] }, C.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    D.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        vs(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: D.map((C) => /* @__PURE__ */ a.jsxs("li", { children: [
        C.text,
        " · viime aikoina ",
        Math.round(kr(C.stat) * 100),
        " % heti oikein · ",
        bu(yr(C.stat))
      ] }, C.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: K ? `Harjoituksessa ${vs(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Pg[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(Vv, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: M, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      w.length ? /* @__PURE__ */ a.jsx("ul", { children: w.slice(-10).reverse().map((C) => /* @__PURE__ */ a.jsx("li", { children: Lg(C) }, C.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: s.loading, onClick: () => mm("musiikin-kartta-harjoittelu.json", s.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => g.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: g, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (C) => {
          z(C.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !X, onClick: O, children: "Poista harjoitustulokset" })
      ] }),
      p ? /* @__PURE__ */ a.jsx("p", { role: "status", className: p.error ? "error" : void 0, "data-testid": "progress-note", children: p.text }) : c && /* @__PURE__ */ a.jsx("p", { role: "status", className: f ? "error" : void 0, "data-testid": "progress-note", children: c })
    ] }),
    /* @__PURE__ */ a.jsx(
      Ng,
      {
        notice: s.evidence,
        label: "Kitaraharjoittelija",
        file: "musiikin-kartta-eriavat-kopiot.json",
        disabled: o,
        unknownRemoval: Rg,
        changed: u,
        actions: {
          exportEvidence: () => s.evidenceExport(),
          forget: (C) => s.forgetEvidence(C),
          replace: s.evidence.unknown?.where === "peili" ? () => s.replaceUnknownMirror() : async () => {
            await s.replaceUnknownStored();
          }
        }
      }
    ),
    s.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: s.warning }),
    s.warning && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => {
      s.retryStorage();
    }, children: "Tarkista selaintallennus uudelleen" }),
    /* @__PURE__ */ a.jsx(pm, { store: s })
  ] });
}
function zg() {
  try {
    return new wh(localStorage, navigator.locks);
  } catch {
    return new wh();
  }
}
const ff = (s) => ({ minRms: s.minRms, minClarity: s.clarity, stabilityMs: s.stability, centsTolerance: s.cents }), Vg = (s) => (s / 1e3).toFixed(1).replace(".", ",") + " s", Kg = [0, 2, 4, 5, 7, 9, 11];
function Ug(s) {
  return s.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : s.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : s.mode === "chord" ? s.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : s.mode === "scale" ? ["mp", "majp"].includes(s.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Hg() {
  const [s] = A.useState(zg), [i, o] = A.useState(() => gh(location.search, s.data.settings)), [, u] = A.useReducer((L) => L + 1, 0);
  A.useEffect(() => {
    let L = !0;
    const pe = s.subscribe(u);
    return s.ready.then(() => {
      L && o(gh(location.search, s.data.settings));
    }), () => {
      L = !1, pe();
    };
  }, [s]);
  const c = A.useRef(null), d = A.useRef(new Wk()), f = A.useRef(new Sr()), m = A.useRef(0), k = A.useRef(), y = A.useRef(), p = A.useRef(null), g = A.useRef(0), j = A.useRef(null), w = A.useRef(i);
  w.current = i;
  const [M, N] = A.useState({ phase: "off", purpose: "none" }), S = A.useRef(M), $ = (L) => {
    S.current = L, N(L);
  }, [D, K] = A.useState(null), [z, V] = A.useState(null), [X, O] = A.useState(null), [C, B] = A.useState(0), [W, me] = A.useState([]), [Te, q] = A.useState(!1), [se, U] = A.useState(!1), [de, ce] = A.useState(""), [Q, le] = A.useState("info"), [J, b] = A.useState(""), [E, ee] = A.useState(0), [ke, _e] = A.useState([]), [H, ie] = A.useState([]), [Me, De] = A.useState(null), [ne, ae] = A.useState(!1), [oe, we] = A.useState(""), [Ae, ye] = A.useState(""), [ge, Se] = A.useState(() => {
    const L = new URLSearchParams(location.search);
    return L.has("tila") || L.has("vanha") ? "legacy" : em(L.get("kappale")) ? "songs" : Zv(L.get("polku"));
  }), [$e, Pe] = A.useState(() => {
    const L = new URLSearchParams(location.search);
    return L.get("polku") === "otelauta" && L.get("harjoitus") === "savelten-etsinta";
  });
  function Be() {
    const L = new URL(location.href);
    L.searchParams.set("polku", "otelauta"), L.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", L.pathname + L.search + L.hash), Pe(!0);
  }
  function Ge() {
    const L = new URL(location.href);
    L.searchParams.set("polku", "otelauta"), L.searchParams.delete("harjoitus"), history.replaceState(history.state, "", L.pathname + L.search + L.hash), Pe(!1);
  }
  function Fe() {
    Se(null), Pe(!1);
    const L = new URL(location.href);
    L.searchParams.delete("polku"), L.searchParams.delete("harjoitus"), history.replaceState(history.state, "", L.pathname + L.search + L.hash);
  }
  const Je = () => {
    _k().then(me).catch(() => {
    });
  };
  function rt() {
    clearTimeout(y.current), p.current = null, ae(!1);
  }
  function Ot() {
    K(null), V(null), O(null);
  }
  function at() {
    d.current.stop(), rt(), $({ phase: "off", purpose: "none" }), Ot();
  }
  async function Ve(L) {
    if (d.current.active && S.current.phase === "on")
      return rt(), $({ ...S.current, purpose: L }), d.current.rearm(), !0;
    $({ phase: "requesting", purpose: L }), Ot();
    try {
      const pe = await d.current.start(w.current.device, {
        ...ff(w.current),
        onFrame: (qe) => he.current.frame(qe),
        onStableNote: (qe) => he.current.stable(qe)
      }, () => he.current.lost());
      return pe ? ($({ phase: "on", purpose: L, info: pe }), Je(), !0) : !1;
    } catch (pe) {
      return $({ phase: "error", purpose: "none", error: Hk(pe) }), !1;
    }
  }
  function nt(L) {
    p.current?.push(L.rms);
    const pe = performance.now();
    pe - g.current < 66 || (g.current = pe, K(L), B(pe), L.midi !== void 0 && L.frequency !== void 0 && V({ midi: L.midi, frequency: L.frequency, cents: L.cents ?? 0, clarity: L.clarity ?? 0, tuned: L.status === "pitch", at: pe }));
  }
  function _t(L) {
    S.current.purpose === "test" ? O(L) : S.current.purpose === "round" && Bt(L.midi, "mic", void 0, L.heldMs);
  }
  function I() {
    const L = S.current.purpose === "round";
    rt(), Ot(), $({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const pe = c.current;
    L && pe && ["active", "feedback", "paused"].includes(pe.phase) && (Oe(), U(!1), pe.pause(), b("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const he = A.useRef({ frame: nt, stable: _t, lost: I });
  he.current = { frame: nt, stable: _t, lost: I };
  function re(L) {
    const pe = vr(L), qe = pe.device !== w.current.device;
    s.settings(pe, w.current), w.current = pe, o(pe), b(""), d.current.active && (qe && S.current.purpose === "test" ? (at(), Ve("test")) : d.current.setOptions(ff(pe)));
  }
  function ue(L) {
    ye(""), c.current = null, Pe(!1), Se(L);
  }
  function fe() {
    we(""), Ve("test");
  }
  function je() {
    S.current.phase !== "on" || S.current.purpose !== "test" || (rt(), p.current = [], ae(!0), we("Mitataan taustakohinaa kolme sekuntia. Älä soita."), y.current = setTimeout(() => {
      const L = p.current ?? [];
      if (rt(), L.length < 10) {
        we("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: pe, noise: qe, loud: xt } = Gk(L);
      re({ ...w.current, minRms: pe }), we(`Taustakohina on ${Math.round(xs(qe))} dB ja äänikynnys nyt ${Math.round(xs(pe))} dB. ${xt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    m.current++, clearTimeout(k.current), f.current.stop();
  }
  function tt(L, pe) {
    const qe = [...L.results], xt = Date.now();
    return (st, Nt) => {
      const Un = Nt && new Set(Nt.map((Vi) => Vi.id)), gt = qe.filter((Vi) => Vi.at > (st ?? -1) && (!Un || Un.has(Vi.id)));
      if (!gt.length) return null;
      const gi = mu(gt);
      return {
        id: L.id,
        mode: L.settings.mode,
        count: gi.count,
        first: gi.first,
        ms: gi.ms,
        solo: gi.solo,
        soloFirst: gi.soloFirst,
        hints: L.settings.hints,
        at: xt,
        complete: pe
      };
    };
  }
  async function vt(L) {
    if (!L.question?.sound.length || L.phase !== "active") return;
    Oe();
    const pe = m.current;
    L.pause(), d.current.pause(), U(!0), le("info"), ce("Kuuntele…"), u();
    try {
      await f.current.play(L.question.sound);
    } catch {
      pe === m.current && b("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    pe !== m.current || c.current !== L || (L.resume(), d.current.resume(), U(!1), ce(""), u());
  }
  async function Et(L) {
    _e([]), ie([]), De(null), b(""), ee(L.hintLevel), d.current.rearm(), le("info"), ce(""), u(), L.question?.sound.length && await vt(L);
  }
  async function Tn() {
    const L = w.current, pe = hu(L);
    if (pe) {
      b(pe);
      return;
    }
    Oe();
    const qe = m.current;
    if (b(""), we(""), ye(""), Oa(L)) {
      q(!0);
      const st = await Ve("round");
      if (qe !== m.current) return;
      if (q(!1), !st) {
        b("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else S.current.phase !== "off" && at();
    const xt = new qv(
      L,
      () => s.data.stats,
      (st) => {
        s.record(st, tt(xt, !1));
      }
    );
    try {
      xt.start();
    } catch (st) {
      S.current.purpose === "round" && at(), b(st instanceof Error ? st.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = xt, requestAnimationFrame(() => j.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Et(xt);
  }
  function nn() {
    Oe(), q(!1), at();
  }
  function Bt(L, pe, qe, xt = 0) {
    const st = c.current, Nt = st?.question;
    if (!st || !Nt || st.phase !== "active") return;
    const Un = st.answer(L, pe, qe, xt);
    if (Un !== "ignored") {
      if (Un === "candidate")
        De(L), le("bad"), ce(Ag(st.settings, Nt, L));
      else if (Un === "wrong")
        qe ? _e((gt) => [...gt, qe]) : ie((gt) => [...gt, L]), le("bad"), ce(_g(st.settings, Nt, pe, L, qe));
      else if (De(null), le("good"), ce(Mg(st.settings, Nt, pe, L, qe)), st.settings.advance) {
        const gt = m.current;
        k.current = setTimeout(() => {
          gt === m.current && bn();
        }, pe === "mic" ? 1800 : 1400);
      }
      u();
    }
  }
  async function bn() {
    const L = c.current;
    if (!(!L || L.phase !== "feedback")) {
      Oe();
      try {
        L.next();
      } catch (pe) {
        vi(!1), b(pe instanceof Error ? pe.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (L.phase === "done") {
        vi(!0);
        return;
      }
      await Et(L);
    }
  }
  function vi(L = !1) {
    Oe(), U(!1), q(!1), (S.current.purpose === "round" || S.current.phase === "requesting") && at();
    const pe = c.current, qe = m.current;
    pe?.stop(), De(null), ee(0), _e([]), ie([]), b("");
    const xt = () => {
      qe === m.current && (ye(L ? "complete" : "stopped"), le("info"), ce(""), u());
    }, st = pe && s.session(tt(pe, L));
    st ? st.then(xt) : xt();
  }
  function Es() {
    const L = c.current;
    if (!L || !["active", "feedback", "paused"].includes(L.phase)) return;
    Oe(), U(!1), L.pause();
    const pe = S.current.purpose === "round";
    pe && at(), le("info"), ce(`Harjoitus on tauolla.${pe ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function Er() {
    const L = c.current;
    if (!L || L.phase !== "paused" || se) return;
    Oe();
    const pe = m.current;
    if (b(""), Oa(L.settings)) {
      q(!0);
      const qe = await Ve("round");
      if (pe !== m.current) return;
      if (q(!1), !qe) {
        b("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    L.resume(), le("info"), ce(""), u(), L.phase === "active" && (d.current.rearm(), L.question?.sound.length && await vt(L));
  }
  function Ns(L) {
    const pe = c.current;
    !pe || pe.phase !== "active" || (pe.useHint(L), ee(L), u());
  }
  const ki = A.useRef({ hidden: () => {
  }, restored: () => {
  } });
  ki.current = {
    hidden: () => {
      const L = c.current;
      L && ["active", "feedback"].includes(L.phase) || se ? Es() : S.current.phase !== "off" && S.current.phase !== "error" && (Oe(), q(!1), at());
    },
    restored: () => {
      q(!1), U(!1), $({ phase: "off", purpose: "none" }), Ot(), u();
    }
  }, A.useEffect(() => {
    Je();
    const L = () => Je();
    navigator.mediaDevices?.addEventListener?.("devicechange", L);
    const pe = () => {
      m.current++, clearTimeout(k.current), clearTimeout(y.current), d.current.stop(), f.current.stop(), Uk(), c.current?.pause();
    }, qe = () => {
      document.hidden && ki.current.hidden();
    }, xt = (st) => {
      st.persisted && ki.current.restored();
    };
    return document.addEventListener("visibilitychange", qe), window.addEventListener("pagehide", pe), window.addEventListener("pageshow", xt), () => {
      pe(), navigator.mediaDevices?.removeEventListener?.("devicechange", L), document.removeEventListener("visibilitychange", qe), window.removeEventListener("pagehide", pe), window.removeEventListener("pageshow", xt);
    };
  }, []);
  const Bi = A.useRef(null), yi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${se}`;
  A.useEffect(() => {
    const L = c.current, pe = j.current, qe = document.activeElement;
    !L || !pe || !(qe === document.body || pe.contains(qe)) || (L.phase === "feedback" ? Bi.current?.focus({ preventScroll: !0 }) : L.phase === "active" && !se && (qe === document.body || qe === Bi.current) && pe.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [yi]);
  const He = c.current, it = !!He && ["active", "paused", "feedback"].includes(He.phase), lt = it ? He.settings : i, kt = it ? He.question : void 0, Ut = !!kt && !!He?.answered, hn = it && He.phase === "paused" && !se && !Ut, zn = it && He.phase === "active" && !se, Cs = it ? null : hu(i), Ts = it || Te || s.loading, Nr = Di(lt), Mn = Uv(lt), Vn = kt && !Ut ? E : 0, zi = kt ? Xv(lt, kt, Ut ? 2 : Vn) : { marks: [], text: "" }, Cr = [...new Map([...zi.marks, ...Ut ? [] : ke.map((L) => ({ ...L, label: ze(L.midi, lt.flats), kind: "wrong" }))].map((L) => [Ze(L), L])).values()], Tr = it && Oa(lt), br = !!kt && !hn && (kt.choices === "position" || Cr.length > 0), At = He ? mu(He.results) : null, Mr = !He || lt.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", _r = He && !it ? He.results.filter((L) => L.errors > 0 || L.hint) : [], [io, ht] = Ug(lt), Kn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "LÖYDÄ · KUUNTELE · SOITA" }),
    /* @__PURE__ */ a.jsx("h1", { children: "Kitaraharjoittelija" }),
    /* @__PURE__ */ a.jsx("p", { children: "Harjoittele yksi taito kerrallaan: opi otelauta, kuuntele ja soita." })
  ] }), gn = s.data.notice === "hints-default" && /* @__PURE__ */ a.jsxs("div", { className: "notice", role: "status", "data-testid": "hints-notice", children: [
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
      s.dismissNotice(), u();
    }, children: "Selvä" })
  ] });
  return !it && ge === null ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(tk, { onSelect: ue })
  ] }) : !it && ge === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(uy, { onBack: Fe })
  ] }) : !it && ge === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    $e ? /* @__PURE__ */ a.jsx(cy, { onBack: Ge }) : /* @__PURE__ */ a.jsx(nk, { onBack: Fe, onNotes: Be })
  ] }) : !it && ge === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(fy, { onBack: Fe })
  ] }) : !it && ge === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(jg, { onBack: Fe })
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
      /* @__PURE__ */ a.jsx("strong", { children: vs(lt.mode) }),
      " · ",
      Ch(lt)
    ] }) : ge === "legacy" ? /* @__PURE__ */ a.jsx(Th, { s: i, change: re, locked: Ts, problem: Cs }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(Th, { s: i, change: re, locked: Ts, problem: Cs })
    ] }),
    !it && (ge === "legacy" || Oa(i)) && /* @__PURE__ */ a.jsx(
      Sg,
      {
        mic: M,
        frame: D,
        heard: z,
        accepted: X,
        now: C,
        s: i,
        change: re,
        devices: W,
        locked: Te || s.loading,
        calibrating: ne,
        calibration: oe,
        onTest: fe,
        onStop: at,
        onCalibrate: je
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: j, onClickCapture: (L) => {
      L.detail > 1 && L.target.closest(".practice-board button, .answer-choices button") && L.stopPropagation();
    }, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: vs(lt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: it ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${eo[lt.hints].title}${Mr}${He.phase === "paused" && !se ? " · tauolla" : ""}` : Ae === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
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
              /* @__PURE__ */ a.jsx("dd", { children: Vg(At.ms / At.count) })
            ] })
          ] }),
          At.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          _r.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(_r.map((L) => hm(L.item, i.flats)).filter(Boolean))].slice(0, 6).map((L) => /* @__PURE__ */ a.jsx("li", { children: L }, L)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: Ch(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Te ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: nn, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: s.loading || !!Cs, onClick: () => {
          Tn();
        }, children: s.loading ? "Tarkistetaan selaintallennus…" : He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      it && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: hn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: hn ? "Kysymys palaa näkyviin, kun jatkat." : se ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : bg(lt, kt) }),
        He.hintLevel > 0 && !Ut && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: lt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        Tr && /* @__PURE__ */ a.jsx(wg, { mic: M, frame: D, heard: z, s: lt, now: C }),
        kt.choices === "note" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (lt.accidentals ? Array.from({ length: 12 }, (L, pe) => pe) : Kg).map((L) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(L) ? "wrong" : Ut && L === kt.midi % 12 ? "right" : "", disabled: !zn || H.includes(L), onClick: () => Bt(L, "note"), children: ze(L, lt.flats) }, L)) }),
        kt.choices === "degree" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (lt.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[lt.scale]) : Oi[lt.chord].tones).map(([L, pe]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(L) ? "wrong" : Ut && L === kt.interval ? "right" : "", disabled: !zn || H.includes(L), onClick: () => Bt(L, "degree"), children: pe }, L)) }),
        br && /* @__PURE__ */ a.jsx(
          mi,
          {
            area: Mn,
            marks: Cr,
            disabled: !zn || kt.choices !== "position" || lt.input === "mic",
            onAnswer: (L) => Bt(L.midi, "board", L),
            caption: Nr.fixed === "shape" ? `${lt.shape}-muodon alue` : Nr.fixed === "box" ? `Boksin ${lt.box} alue` : "Otelauta"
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
          He.phase === "active" && !Ut && !se && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Vn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Ns(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Vn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Ns(2), children: "Näytä vastaus" }),
            Vn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(0), children: "Piilota vihje" })
          ] }),
          kt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !zn, onClick: () => {
            vt(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !se ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Te, onClick: () => {
            Er();
          }, children: Te ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Es, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => vi(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && lt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx(pm, { store: s, warning: !0 }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: At?.count ? `Vastattu ${At.count} · itsenäisesti heti oikein ${At.soloFirst}/${At.solo}${At.guided ? ` · vihjeen kanssa ${At.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !it && J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J })
    ] }),
    !it && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Ke.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: _v(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(Bg, { store: s, s: i, locked: Ts, changed: () => {
        const L = vr(s.data.settings);
        w.current = L, o(L), u();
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
ov.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(Hg, {}));
//# sourceMappingURL=app.js.map
