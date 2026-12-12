function nv(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Fl = { exports: {} }, ar = {}, Dl = { exports: {} }, Ue = {};
var hh;
function iv() {
  if (hh) return Ue;
  hh = 1;
  var s = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), m = /* @__PURE__ */ Symbol.for("react.context"), f = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), p = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function j(T) {
    return T === null || typeof T != "object" ? null : (T = g && T[g] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var w = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, E = {};
  function S(T, N, te) {
    this.props = T, this.context = N, this.refs = E, this.updater = te || w;
  }
  S.prototype.isReactComponent = {}, S.prototype.setState = function(T, N) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, N, "setState");
  }, S.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function $() {
  }
  $.prototype = S.prototype;
  function D(T, N, te) {
    this.props = T, this.context = N, this.refs = E, this.updater = te || w;
  }
  var K = D.prototype = new $();
  K.constructor = D, b(K, S.prototype), K.isPureReactComponent = !0;
  var z = Array.isArray, B = Object.prototype.hasOwnProperty, Z = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function A(T, N, te) {
    var ye, _e = {}, G = null, re = null;
    if (N != null) for (ye in N.ref !== void 0 && (re = N.ref), N.key !== void 0 && (G = "" + N.key), N) B.call(N, ye) && !O.hasOwnProperty(ye) && (_e[ye] = N[ye]);
    var Me = arguments.length - 2;
    if (Me === 1) _e.children = te;
    else if (1 < Me) {
      for (var De = Array(Me), se = 0; se < Me; se++) De[se] = arguments[se + 2];
      _e.children = De;
    }
    if (T && T.defaultProps) for (ye in Me = T.defaultProps, Me) _e[ye] === void 0 && (_e[ye] = Me[ye]);
    return { $$typeof: s, type: T, key: G, ref: re, props: _e, _owner: Z.current };
  }
  function U(T, N) {
    return { $$typeof: s, type: T.type, key: N, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function Q(T) {
    return typeof T == "object" && T !== null && T.$$typeof === s;
  }
  function pe(T) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(te) {
      return N[te];
    });
  }
  var V = /\/+/g;
  function W(T, N) {
    return typeof T == "object" && T !== null && T.key != null ? pe("" + T.key) : N.toString(36);
  }
  function ne(T, N, te, ye, _e) {
    var G = typeof T;
    (G === "undefined" || G === "boolean") && (T = null);
    var re = !1;
    if (T === null) re = !0;
    else switch (G) {
      case "string":
      case "number":
        re = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case s:
          case i:
            re = !0;
        }
    }
    if (re) return re = T, _e = _e(re), T = ye === "" ? "." + W(re, 0) : ye, z(_e) ? (te = "", T != null && (te = T.replace(V, "$&/") + "/"), ne(_e, N, te, "", function(se) {
      return se;
    })) : _e != null && (Q(_e) && (_e = U(_e, te + (!_e.key || re && re.key === _e.key ? "" : ("" + _e.key).replace(V, "$&/") + "/") + T)), N.push(_e)), 1;
    if (re = 0, ye = ye === "" ? "." : ye + ":", z(T)) for (var Me = 0; Me < T.length; Me++) {
      G = T[Me];
      var De = ye + W(G, Me);
      re += ne(G, N, te, De, _e);
    }
    else if (De = j(T), typeof De == "function") for (T = De.call(T), Me = 0; !(G = T.next()).done; ) G = G.value, De = ye + W(G, Me++), re += ne(G, N, te, De, _e);
    else if (G === "object") throw N = String(T), Error("Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead.");
    return re;
  }
  function H(T, N, te) {
    if (T == null) return T;
    var ye = [], _e = 0;
    return ne(T, ye, "", "", function(G) {
      return N.call(te, G, _e++);
    }), ye;
  }
  function oe(T) {
    if (T._status === -1) {
      var N = T._result;
      N = N(), N.then(function(te) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = te);
      }, function(te) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = te);
      }), T._status === -1 && (T._status = 0, T._result = N);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var de = { current: null }, J = { transition: null }, ce = { ReactCurrentDispatcher: de, ReactCurrentBatchConfig: J, ReactCurrentOwner: Z };
  function q() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ue.Children = { map: H, forEach: function(T, N, te) {
    H(T, function() {
      N.apply(this, arguments);
    }, te);
  }, count: function(T) {
    var N = 0;
    return H(T, function() {
      N++;
    }), N;
  }, toArray: function(T) {
    return H(T, function(N) {
      return N;
    }) || [];
  }, only: function(T) {
    if (!Q(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Ue.Component = S, Ue.Fragment = o, Ue.Profiler = c, Ue.PureComponent = D, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ce, Ue.act = q, Ue.cloneElement = function(T, N, te) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var ye = b({}, T.props), _e = T.key, G = T.ref, re = T._owner;
    if (N != null) {
      if (N.ref !== void 0 && (G = N.ref, re = Z.current), N.key !== void 0 && (_e = "" + N.key), T.type && T.type.defaultProps) var Me = T.type.defaultProps;
      for (De in N) B.call(N, De) && !O.hasOwnProperty(De) && (ye[De] = N[De] === void 0 && Me !== void 0 ? Me[De] : N[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) ye.children = te;
    else if (1 < De) {
      Me = Array(De);
      for (var se = 0; se < De; se++) Me[se] = arguments[se + 2];
      ye.children = Me;
    }
    return { $$typeof: s, type: T.type, key: _e, ref: G, props: ye, _owner: re };
  }, Ue.createContext = function(T) {
    return T = { $$typeof: m, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: d, _context: T }, T.Consumer = T;
  }, Ue.createElement = A, Ue.createFactory = function(T) {
    var N = A.bind(null, T);
    return N.type = T, N;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(T) {
    return { $$typeof: f, render: T };
  }, Ue.isValidElement = Q, Ue.lazy = function(T) {
    return { $$typeof: p, _payload: { _status: -1, _result: T }, _init: oe };
  }, Ue.memo = function(T, N) {
    return { $$typeof: y, type: T, compare: N === void 0 ? null : N };
  }, Ue.startTransition = function(T) {
    var N = J.transition;
    J.transition = {};
    try {
      T();
    } finally {
      J.transition = N;
    }
  }, Ue.unstable_act = q, Ue.useCallback = function(T, N) {
    return de.current.useCallback(T, N);
  }, Ue.useContext = function(T) {
    return de.current.useContext(T);
  }, Ue.useDebugValue = function() {
  }, Ue.useDeferredValue = function(T) {
    return de.current.useDeferredValue(T);
  }, Ue.useEffect = function(T, N) {
    return de.current.useEffect(T, N);
  }, Ue.useId = function() {
    return de.current.useId();
  }, Ue.useImperativeHandle = function(T, N, te) {
    return de.current.useImperativeHandle(T, N, te);
  }, Ue.useInsertionEffect = function(T, N) {
    return de.current.useInsertionEffect(T, N);
  }, Ue.useLayoutEffect = function(T, N) {
    return de.current.useLayoutEffect(T, N);
  }, Ue.useMemo = function(T, N) {
    return de.current.useMemo(T, N);
  }, Ue.useReducer = function(T, N, te) {
    return de.current.useReducer(T, N, te);
  }, Ue.useRef = function(T) {
    return de.current.useRef(T);
  }, Ue.useState = function(T) {
    return de.current.useState(T);
  }, Ue.useSyncExternalStore = function(T, N, te) {
    return de.current.useSyncExternalStore(T, N, te);
  }, Ue.useTransition = function() {
    return de.current.useTransition();
  }, Ue.version = "18.3.1", Ue;
}
var fh;
function Au() {
  return fh || (fh = 1, Dl.exports = iv()), Dl.exports;
}
var mh;
function sv() {
  if (mh) return ar;
  mh = 1;
  var s = Au(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function m(f, k, y) {
    var p, g = {}, j = null, w = null;
    y !== void 0 && (j = "" + y), k.key !== void 0 && (j = "" + k.key), k.ref !== void 0 && (w = k.ref);
    for (p in k) u.call(k, p) && !d.hasOwnProperty(p) && (g[p] = k[p]);
    if (f && f.defaultProps) for (p in k = f.defaultProps, k) g[p] === void 0 && (g[p] = k[p]);
    return { $$typeof: i, type: f, key: j, ref: w, props: g, _owner: c.current };
  }
  return ar.Fragment = o, ar.jsx = m, ar.jsxs = m, ar;
}
var ph;
function rv() {
  return ph || (ph = 1, Fl.exports = sv()), Fl.exports;
}
var a = rv(), _ = Au(), Pa = {}, Bl = { exports: {} }, Jt = {}, zl = { exports: {} }, Vl = {};
var vh;
function av() {
  return vh || (vh = 1, (function(s) {
    function i(J, ce) {
      var q = J.length;
      J.push(ce);
      e: for (; 0 < q; ) {
        var T = q - 1 >>> 1, N = J[T];
        if (0 < c(N, ce)) J[T] = ce, J[q] = N, q = T;
        else break e;
      }
    }
    function o(J) {
      return J.length === 0 ? null : J[0];
    }
    function u(J) {
      if (J.length === 0) return null;
      var ce = J[0], q = J.pop();
      if (q !== ce) {
        J[0] = q;
        e: for (var T = 0, N = J.length, te = N >>> 1; T < te; ) {
          var ye = 2 * (T + 1) - 1, _e = J[ye], G = ye + 1, re = J[G];
          if (0 > c(_e, q)) G < N && 0 > c(re, _e) ? (J[T] = re, J[G] = q, T = G) : (J[T] = _e, J[ye] = q, T = ye);
          else if (G < N && 0 > c(re, q)) J[T] = re, J[G] = q, T = G;
          else break e;
        }
      }
      return ce;
    }
    function c(J, ce) {
      var q = J.sortIndex - ce.sortIndex;
      return q !== 0 ? q : J.id - ce.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      s.unstable_now = function() {
        return d.now();
      };
    } else {
      var m = Date, f = m.now();
      s.unstable_now = function() {
        return m.now() - f;
      };
    }
    var k = [], y = [], p = 1, g = null, j = 3, w = !1, b = !1, E = !1, S = typeof setTimeout == "function" ? setTimeout : null, $ = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function K(J) {
      for (var ce = o(y); ce !== null; ) {
        if (ce.callback === null) u(y);
        else if (ce.startTime <= J) u(y), ce.sortIndex = ce.expirationTime, i(k, ce);
        else break;
        ce = o(y);
      }
    }
    function z(J) {
      if (E = !1, K(J), !b) if (o(k) !== null) b = !0, oe(B);
      else {
        var ce = o(y);
        ce !== null && de(z, ce.startTime - J);
      }
    }
    function B(J, ce) {
      b = !1, E && (E = !1, $(A), A = -1), w = !0;
      var q = j;
      try {
        for (K(ce), g = o(k); g !== null && (!(g.expirationTime > ce) || J && !pe()); ) {
          var T = g.callback;
          if (typeof T == "function") {
            g.callback = null, j = g.priorityLevel;
            var N = T(g.expirationTime <= ce);
            ce = s.unstable_now(), typeof N == "function" ? g.callback = N : g === o(k) && u(k), K(ce);
          } else u(k);
          g = o(k);
        }
        if (g !== null) var te = !0;
        else {
          var ye = o(y);
          ye !== null && de(z, ye.startTime - ce), te = !1;
        }
        return te;
      } finally {
        g = null, j = q, w = !1;
      }
    }
    var Z = !1, O = null, A = -1, U = 5, Q = -1;
    function pe() {
      return !(s.unstable_now() - Q < U);
    }
    function V() {
      if (O !== null) {
        var J = s.unstable_now();
        Q = J;
        var ce = !0;
        try {
          ce = O(!0, J);
        } finally {
          ce ? W() : (Z = !1, O = null);
        }
      } else Z = !1;
    }
    var W;
    if (typeof D == "function") W = function() {
      D(V);
    };
    else if (typeof MessageChannel < "u") {
      var ne = new MessageChannel(), H = ne.port2;
      ne.port1.onmessage = V, W = function() {
        H.postMessage(null);
      };
    } else W = function() {
      S(V, 0);
    };
    function oe(J) {
      O = J, Z || (Z = !0, W());
    }
    function de(J, ce) {
      A = S(function() {
        J(s.unstable_now());
      }, ce);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(J) {
      J.callback = null;
    }, s.unstable_continueExecution = function() {
      b || w || (b = !0, oe(B));
    }, s.unstable_forceFrameRate = function(J) {
      0 > J || 125 < J ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : U = 0 < J ? Math.floor(1e3 / J) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, s.unstable_getFirstCallbackNode = function() {
      return o(k);
    }, s.unstable_next = function(J) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var ce = 3;
          break;
        default:
          ce = j;
      }
      var q = j;
      j = ce;
      try {
        return J();
      } finally {
        j = q;
      }
    }, s.unstable_pauseExecution = function() {
    }, s.unstable_requestPaint = function() {
    }, s.unstable_runWithPriority = function(J, ce) {
      switch (J) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          J = 3;
      }
      var q = j;
      j = J;
      try {
        return ce();
      } finally {
        j = q;
      }
    }, s.unstable_scheduleCallback = function(J, ce, q) {
      var T = s.unstable_now();
      switch (typeof q == "object" && q !== null ? (q = q.delay, q = typeof q == "number" && 0 < q ? T + q : T) : q = T, J) {
        case 1:
          var N = -1;
          break;
        case 2:
          N = 250;
          break;
        case 5:
          N = 1073741823;
          break;
        case 4:
          N = 1e4;
          break;
        default:
          N = 5e3;
      }
      return N = q + N, J = { id: p++, callback: ce, priorityLevel: J, startTime: q, expirationTime: N, sortIndex: -1 }, q > T ? (J.sortIndex = q, i(y, J), o(k) === null && J === o(y) && (E ? ($(A), A = -1) : E = !0, de(z, q - T))) : (J.sortIndex = N, i(k, J), b || w || (b = !0, oe(B))), J;
    }, s.unstable_shouldYield = pe, s.unstable_wrapCallback = function(J) {
      var ce = j;
      return function() {
        var q = j;
        j = ce;
        try {
          return J.apply(this, arguments);
        } finally {
          j = q;
        }
      };
    };
  })(Vl)), Vl;
}
var kh;
function ov() {
  return kh || (kh = 1, zl.exports = av()), zl.exports;
}
var yh;
function lv() {
  if (yh) return Jt;
  yh = 1;
  var s = Au(), i = ov();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), c = {};
  function d(e, t) {
    m(e, t), m(e + "Capture", t);
  }
  function m(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, p = {}, g = {};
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
  function b(e, t, n, r) {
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
  function E(e, t, n, r, l, h, v) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = h, this.removeEmptyString = v;
  }
  var S = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    S[e] = new E(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    S[t] = new E(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    S[e] = new E(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    S[e] = new E(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    S[e] = new E(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    S[e] = new E(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    S[e] = new E(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    S[e] = new E(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    S[e] = new E(e, 5, !1, e.toLowerCase(), null, !1, !1);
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
    S[t] = new E(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace($, D);
    S[t] = new E(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace($, D);
    S[t] = new E(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    S[e] = new E(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), S.xlinkHref = new E("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    S[e] = new E(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function K(e, t, n, r) {
    var l = S.hasOwnProperty(t) ? S[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, r) && (n = null), r || l === null ? j(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var z = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, B = /* @__PURE__ */ Symbol.for("react.element"), Z = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.fragment"), A = /* @__PURE__ */ Symbol.for("react.strict_mode"), U = /* @__PURE__ */ Symbol.for("react.profiler"), Q = /* @__PURE__ */ Symbol.for("react.provider"), pe = /* @__PURE__ */ Symbol.for("react.context"), V = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), ne = /* @__PURE__ */ Symbol.for("react.suspense_list"), H = /* @__PURE__ */ Symbol.for("react.memo"), oe = /* @__PURE__ */ Symbol.for("react.lazy"), de = /* @__PURE__ */ Symbol.for("react.offscreen"), J = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = J && e[J] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var q = Object.assign, T;
  function N(e) {
    if (T === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      T = t && t[1] || "";
    }
    return `
` + T + e;
  }
  var te = !1;
  function ye(e, t) {
    if (!e || te) return "";
    te = !0;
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
                var C = `
` + l[v].replace(" at new ", " at ");
                return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
              }
            while (1 <= v && 0 <= x);
          break;
        }
      }
    } finally {
      te = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? N(e) : "";
  }
  function _e(e) {
    switch (e.tag) {
      case 5:
        return N(e.type);
      case 16:
        return N("Lazy");
      case 13:
        return N("Suspense");
      case 19:
        return N("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = ye(e.type, !1), e;
      case 11:
        return e = ye(e.type.render, !1), e;
      case 1:
        return e = ye(e.type, !0), e;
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
      case Z:
        return "Portal";
      case U:
        return "Profiler";
      case A:
        return "StrictMode";
      case W:
        return "Suspense";
      case ne:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case pe:
        return (e.displayName || "Context") + ".Consumer";
      case Q:
        return (e._context.displayName || "Context") + ".Provider";
      case V:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case H:
        return t = e.displayName || null, t !== null ? t : G(e.type) || "Memo";
      case oe:
        t = e._payload, e = e._init;
        try {
          return G(e(t));
        } catch {
        }
    }
    return null;
  }
  function re(e) {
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
  function se(e) {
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
  function le(e) {
    e._valueTracker || (e._valueTracker = se(e));
  }
  function ue(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = De(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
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
    return q({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ge(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = Me(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function je(e, t) {
    t = t.checked, t != null && K(e, "checked", t, !1);
  }
  function Ee(e, t) {
    je(e, t);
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
    (t !== "number" || Se(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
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
    return q({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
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
  }, ae = ["Webkit", "ms", "Moz", "O"];
  Object.keys(fe).forEach(function(e) {
    ae.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), fe[t] = fe[e];
    });
  });
  function he(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || fe.hasOwnProperty(e) && fe[e] ? ("" + t).trim() : t + "px";
  }
  function me(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = he(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var xe = q({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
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
    if (e = Hs(e)) {
      if (typeof Tn != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Gr(t), Tn(e.stateNode, e.type, t));
    }
  }
  function ki(e) {
    nn ? Bt ? Bt.push(e) : Bt = [e] : nn = e;
  }
  function Ss() {
    if (nn) {
      var e = nn, t = Bt;
      if (Bt = nn = null, bn(e), t) for (e = 0; e < t.length; e++) bn(t[e]);
    }
  }
  function wr(e, t) {
    return e(t);
  }
  function Es() {
  }
  var yi = !1;
  function Bi(e, t, n) {
    if (yi) return e(t, n);
    yi = !0;
    try {
      return wr(e, t, n);
    } finally {
      yi = !1, (nn !== null || Bt !== null) && (Es(), Ss());
    }
  }
  function gi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Gr(n);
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
  if (f) try {
    var it = {};
    Object.defineProperty(it, "passive", { get: function() {
      He = !0;
    } }), window.addEventListener("test", it, it), window.removeEventListener("test", it, it);
  } catch {
    He = !1;
  }
  function lt(e, t, n, r, l, h, v, x, C) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (X) {
      this.onError(X);
    }
  }
  var kt = !1, Ut = null, hn = !1, Vn = null, Ns = { onError: function(e) {
    kt = !0, Ut = e;
  } };
  function Cs(e, t, n, r, l, h, v, x, C) {
    kt = !1, Ut = null, lt.apply(Ns, arguments);
  }
  function Sr(e, t, n, r, l, h, v, x, C) {
    if (Cs.apply(this, arguments), kt) {
      if (kt) {
        var F = Ut;
        kt = !1, Ut = null;
      } else throw Error(o(198));
      hn || (hn = !0, Vn = F);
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
  function Kn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function zi(e) {
    if (Mn(e) !== e) throw Error(o(188));
  }
  function Er(e) {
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
  function Nr(e) {
    return e = Er(e), e !== null ? Cr(e) : null;
  }
  function Cr(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Cr(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var At = i.unstable_scheduleCallback, Tr = i.unstable_cancelCallback, br = i.unstable_shouldYield, io = i.unstable_requestPaint, ht = i.unstable_now, Un = i.unstable_getCurrentPriorityLevel, gn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, ve = i.unstable_NormalPriority, qe = i.unstable_LowPriority, xt = i.unstable_IdlePriority, st = null, Nt = null;
  function Hn(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
      Nt.onCommitFiberRoot(st, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var gt = Math.clz32 ? Math.clz32 : jm, ji = Math.log, Vi = Math.LN2;
  function jm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ji(e) / Vi | 0) | 0;
  }
  var Mr = 64, _r = 4194304;
  function Ts(e) {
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
  function Ar(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, h = e.pingedLanes, v = n & 268435455;
    if (v !== 0) {
      var x = v & ~l;
      x !== 0 ? r = Ts(x) : (h &= v, h !== 0 && (r = Ts(h)));
    } else v = n & ~l, v !== 0 ? r = Ts(v) : h !== 0 && (r = Ts(h));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, h = t & -t, l >= h || l === 16 && (h & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - gt(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function xm(e, t) {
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
  function wm(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
      var v = 31 - gt(h), x = 1 << v, C = l[v];
      C === -1 ? ((x & n) === 0 || (x & r) !== 0) && (l[v] = xm(x, t)) : C <= t && (e.expiredLanes |= x), h &= ~x;
    }
  }
  function so(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ku() {
    var e = Mr;
    return Mr <<= 1, (Mr & 4194240) === 0 && (Mr = 64), e;
  }
  function ro(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function bs(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - gt(t), e[t] = n;
  }
  function Sm(e, t) {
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
  function Uu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Hu, oo, Wu, Gu, Qu, lo = !1, Pr = [], Wn = null, Gn = null, Qn = null, Ms = /* @__PURE__ */ new Map(), _s = /* @__PURE__ */ new Map(), Yn = [], Em = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Yu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Wn = null;
        break;
      case "dragenter":
      case "dragleave":
        Gn = null;
        break;
      case "mouseover":
      case "mouseout":
        Qn = null;
        break;
      case "pointerover":
      case "pointerout":
        Ms.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        _s.delete(t.pointerId);
    }
  }
  function As(e, t, n, r, l, h) {
    return e === null || e.nativeEvent !== h ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: h, targetContainers: [l] }, t !== null && (t = Hs(t), t !== null && oo(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Nm(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Wn = As(Wn, e, t, n, r, l), !0;
      case "dragenter":
        return Gn = As(Gn, e, t, n, r, l), !0;
      case "mouseover":
        return Qn = As(Qn, e, t, n, r, l), !0;
      case "pointerover":
        var h = l.pointerId;
        return Ms.set(h, As(Ms.get(h) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return h = l.pointerId, _s.set(h, As(_s.get(h) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Ju(e) {
    var t = xi(e.target);
    if (t !== null) {
      var n = Mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Kn(n), t !== null) {
            e.blockedOn = t, Qu(e.priority, function() {
              Wu(n);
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
  function Rr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = co(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        vt = r, n.target.dispatchEvent(r), vt = null;
      } else return t = Hs(n), t !== null && oo(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Xu(e, t, n) {
    Rr(e) && n.delete(t);
  }
  function Cm() {
    lo = !1, Wn !== null && Rr(Wn) && (Wn = null), Gn !== null && Rr(Gn) && (Gn = null), Qn !== null && Rr(Qn) && (Qn = null), Ms.forEach(Xu), _s.forEach(Xu);
  }
  function Ps(e, t) {
    e.blockedOn === t && (e.blockedOn = null, lo || (lo = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Cm)));
  }
  function Rs(e) {
    function t(l) {
      return Ps(l, e);
    }
    if (0 < Pr.length) {
      Ps(Pr[0], e);
      for (var n = 1; n < Pr.length; n++) {
        var r = Pr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Wn !== null && Ps(Wn, e), Gn !== null && Ps(Gn, e), Qn !== null && Ps(Qn, e), Ms.forEach(t), _s.forEach(t), n = 0; n < Yn.length; n++) r = Yn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Yn.length && (n = Yn[0], n.blockedOn === null); ) Ju(n), n.blockedOn === null && Yn.shift();
  }
  var Ki = z.ReactCurrentBatchConfig, Lr = !0;
  function Tm(e, t, n, r) {
    var l = et, h = Ki.transition;
    Ki.transition = null;
    try {
      et = 1, uo(e, t, n, r);
    } finally {
      et = l, Ki.transition = h;
    }
  }
  function bm(e, t, n, r) {
    var l = et, h = Ki.transition;
    Ki.transition = null;
    try {
      et = 4, uo(e, t, n, r);
    } finally {
      et = l, Ki.transition = h;
    }
  }
  function uo(e, t, n, r) {
    if (Lr) {
      var l = co(e, t, n, r);
      if (l === null) bo(e, t, r, Or, n), Yu(e, r);
      else if (Nm(l, e, t, n, r)) r.stopPropagation();
      else if (Yu(e, r), t & 4 && -1 < Em.indexOf(e)) {
        for (; l !== null; ) {
          var h = Hs(l);
          if (h !== null && Hu(h), h = co(e, t, n, r), h === null && bo(e, t, r, Or, n), h === l) break;
          l = h;
        }
        l !== null && r.stopPropagation();
      } else bo(e, t, r, null, n);
    }
  }
  var Or = null;
  function co(e, t, n, r) {
    if (Or = null, e = Et(r), e = xi(e), e !== null) if (t = Mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Kn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Or = e, null;
  }
  function qu(e) {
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
        switch (Un()) {
          case gn:
            return 1;
          case R:
            return 4;
          case ve:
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
  var Jn = null, ho = null, $r = null;
  function Zu() {
    if ($r) return $r;
    var e, t = ho, n = t.length, r, l = "value" in Jn ? Jn.value : Jn.textContent, h = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var v = n - e;
    for (r = 1; r <= v && t[n - r] === l[h - r]; r++) ;
    return $r = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Ir(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Fr() {
    return !0;
  }
  function ec() {
    return !1;
  }
  function Xt(e) {
    function t(n, r, l, h, v) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = h, this.target = v, this.currentTarget = null;
      for (var x in e) e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(h) : h[x]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Fr : ec, this.isPropagationStopped = ec, this;
    }
    return q(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Fr);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Fr);
    }, persist: function() {
    }, isPersistent: Fr }), t;
  }
  var Ui = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, fo = Xt(Ui), Ls = q({}, Ui, { view: 0, detail: 0 }), Mm = Xt(Ls), mo, po, Os, Dr = q({}, Ls, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ko, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Os && (Os && e.type === "mousemove" ? (mo = e.screenX - Os.screenX, po = e.screenY - Os.screenY) : po = mo = 0, Os = e), mo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : po;
  } }), tc = Xt(Dr), _m = q({}, Dr, { dataTransfer: 0 }), Am = Xt(_m), Pm = q({}, Ls, { relatedTarget: 0 }), vo = Xt(Pm), Rm = q({}, Ui, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Lm = Xt(Rm), Om = q({}, Ui, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), $m = Xt(Om), Im = q({}, Ui, { data: 0 }), nc = Xt(Im), Fm = {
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
  }, Dm = {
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
  }, Bm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function zm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Bm[e]) ? !!t[e] : !1;
  }
  function ko() {
    return zm;
  }
  var Vm = q({}, Ls, { key: function(e) {
    if (e.key) {
      var t = Fm[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ir(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Dm[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ko, charCode: function(e) {
    return e.type === "keypress" ? Ir(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ir(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Km = Xt(Vm), Um = q({}, Dr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ic = Xt(Um), Hm = q({}, Ls, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ko }), Wm = Xt(Hm), Gm = q({}, Ui, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Qm = Xt(Gm), Ym = q({}, Dr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Jm = Xt(Ym), Xm = [9, 13, 27, 32], yo = f && "CompositionEvent" in window, $s = null;
  f && "documentMode" in document && ($s = document.documentMode);
  var qm = f && "TextEvent" in window && !$s, sc = f && (!yo || $s && 8 < $s && 11 >= $s), rc = " ", ac = !1;
  function oc(e, t) {
    switch (e) {
      case "keyup":
        return Xm.indexOf(t.keyCode) !== -1;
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
  function lc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Hi = !1;
  function Zm(e, t) {
    switch (e) {
      case "compositionend":
        return lc(t);
      case "keypress":
        return t.which !== 32 ? null : (ac = !0, rc);
      case "textInput":
        return e = t.data, e === rc && ac ? null : e;
      default:
        return null;
    }
  }
  function ep(e, t) {
    if (Hi) return e === "compositionend" || !yo && oc(e, t) ? (e = Zu(), $r = ho = Jn = null, Hi = !1, e) : null;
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
        return sc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var tp = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function uc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!tp[e.type] : t === "textarea";
  }
  function cc(e, t, n, r) {
    ki(r), t = Ur(t, "onChange"), 0 < t.length && (n = new fo("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Is = null, Fs = null;
  function np(e) {
    bc(e, 0);
  }
  function Br(e) {
    var t = Ji(e);
    if (ue(t)) return e;
  }
  function ip(e, t) {
    if (e === "change") return t;
  }
  var dc = !1;
  if (f) {
    var go;
    if (f) {
      var jo = "oninput" in document;
      if (!jo) {
        var hc = document.createElement("div");
        hc.setAttribute("oninput", "return;"), jo = typeof hc.oninput == "function";
      }
      go = jo;
    } else go = !1;
    dc = go && (!document.documentMode || 9 < document.documentMode);
  }
  function fc() {
    Is && (Is.detachEvent("onpropertychange", mc), Fs = Is = null);
  }
  function mc(e) {
    if (e.propertyName === "value" && Br(Fs)) {
      var t = [];
      cc(t, Fs, e, Et(e)), Bi(np, t);
    }
  }
  function sp(e, t, n) {
    e === "focusin" ? (fc(), Is = t, Fs = n, Is.attachEvent("onpropertychange", mc)) : e === "focusout" && fc();
  }
  function rp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Br(Fs);
  }
  function ap(e, t) {
    if (e === "click") return Br(t);
  }
  function op(e, t) {
    if (e === "input" || e === "change") return Br(t);
  }
  function lp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var fn = typeof Object.is == "function" ? Object.is : lp;
  function Ds(e, t) {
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
  function pc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function vc(e, t) {
    var n = pc(e);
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
      n = pc(n);
    }
  }
  function kc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? kc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function yc() {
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
  function xo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function up(e) {
    var t = yc(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && kc(n.ownerDocument.documentElement, n)) {
      if (r !== null && xo(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, h = Math.min(r.start, l);
          r = r.end === void 0 ? h : Math.min(r.end, l), !e.extend && h > r && (l = r, r = h, h = l), l = vc(n, h);
          var v = vc(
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
  var cp = f && "documentMode" in document && 11 >= document.documentMode, Wi = null, wo = null, Bs = null, So = !1;
  function gc(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    So || Wi == null || Wi !== Se(r) || (r = Wi, "selectionStart" in r && xo(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Bs && Ds(Bs, r) || (Bs = r, r = Ur(wo, "onSelect"), 0 < r.length && (t = new fo("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Wi)));
  }
  function zr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Gi = { animationend: zr("Animation", "AnimationEnd"), animationiteration: zr("Animation", "AnimationIteration"), animationstart: zr("Animation", "AnimationStart"), transitionend: zr("Transition", "TransitionEnd") }, Eo = {}, jc = {};
  f && (jc = document.createElement("div").style, "AnimationEvent" in window || (delete Gi.animationend.animation, delete Gi.animationiteration.animation, delete Gi.animationstart.animation), "TransitionEvent" in window || delete Gi.transitionend.transition);
  function Vr(e) {
    if (Eo[e]) return Eo[e];
    if (!Gi[e]) return e;
    var t = Gi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in jc) return Eo[e] = t[n];
    return e;
  }
  var xc = Vr("animationend"), wc = Vr("animationiteration"), Sc = Vr("animationstart"), Ec = Vr("transitionend"), Nc = /* @__PURE__ */ new Map(), Cc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Xn(e, t) {
    Nc.set(e, t), d(t, [e]);
  }
  for (var No = 0; No < Cc.length; No++) {
    var Co = Cc[No], dp = Co.toLowerCase(), hp = Co[0].toUpperCase() + Co.slice(1);
    Xn(dp, "on" + hp);
  }
  Xn(xc, "onAnimationEnd"), Xn(wc, "onAnimationIteration"), Xn(Sc, "onAnimationStart"), Xn("dblclick", "onDoubleClick"), Xn("focusin", "onFocus"), Xn("focusout", "onBlur"), Xn(Ec, "onTransitionEnd"), m("onMouseEnter", ["mouseout", "mouseover"]), m("onMouseLeave", ["mouseout", "mouseover"]), m("onPointerEnter", ["pointerout", "pointerover"]), m("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var zs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), fp = new Set("cancel close invalid load scroll toggle".split(" ").concat(zs));
  function Tc(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Sr(r, t, void 0, e), e.currentTarget = null;
  }
  function bc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var h = void 0;
        if (t) for (var v = r.length - 1; 0 <= v; v--) {
          var x = r[v], C = x.instance, F = x.currentTarget;
          if (x = x.listener, C !== h && l.isPropagationStopped()) break e;
          Tc(l, x, F), h = C;
        }
        else for (v = 0; v < r.length; v++) {
          if (x = r[v], C = x.instance, F = x.currentTarget, x = x.listener, C !== h && l.isPropagationStopped()) break e;
          Tc(l, x, F), h = C;
        }
      }
    }
    if (hn) throw e = Vn, hn = !1, Vn = null, e;
  }
  function ut(e, t) {
    var n = t[Lo];
    n === void 0 && (n = t[Lo] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Mc(t, e, 2, !1), n.add(r));
  }
  function To(e, t, n) {
    var r = 0;
    t && (r |= 4), Mc(n, e, r, t);
  }
  var Kr = "_reactListening" + Math.random().toString(36).slice(2);
  function Vs(e) {
    if (!e[Kr]) {
      e[Kr] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (fp.has(n) || To(n, !1, e), To(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Kr] || (t[Kr] = !0, To("selectionchange", !1, t));
    }
  }
  function Mc(e, t, n, r) {
    switch (qu(t)) {
      case 1:
        var l = Tm;
        break;
      case 4:
        l = bm;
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
          var C = v.tag;
          if ((C === 3 || C === 4) && (C = v.stateNode.containerInfo, C === l || C.nodeType === 8 && C.parentNode === l)) return;
          v = v.return;
        }
        for (; x !== null; ) {
          if (v = xi(x), v === null) return;
          if (C = v.tag, C === 5 || C === 6) {
            r = h = v;
            continue e;
          }
          x = x.parentNode;
        }
      }
      r = r.return;
    }
    Bi(function() {
      var F = h, X = Et(n), ee = [];
      e: {
        var Y = Nc.get(e);
        if (Y !== void 0) {
          var ke = fo, Ne = e;
          switch (e) {
            case "keypress":
              if (Ir(n) === 0) break e;
            case "keydown":
            case "keyup":
              ke = Km;
              break;
            case "focusin":
              Ne = "focus", ke = vo;
              break;
            case "focusout":
              Ne = "blur", ke = vo;
              break;
            case "beforeblur":
            case "afterblur":
              ke = vo;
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
              ke = tc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ke = Am;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ke = Wm;
              break;
            case xc:
            case wc:
            case Sc:
              ke = Lm;
              break;
            case Ec:
              ke = Qm;
              break;
            case "scroll":
              ke = Mm;
              break;
            case "wheel":
              ke = Jm;
              break;
            case "copy":
            case "cut":
            case "paste":
              ke = $m;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ke = ic;
          }
          var Te = (t & 4) !== 0, yt = !Te && e === "scroll", P = Te ? Y !== null ? Y + "Capture" : null : Y;
          Te = [];
          for (var M = F, L; M !== null; ) {
            L = M;
            var ie = L.stateNode;
            if (L.tag === 5 && ie !== null && (L = ie, P !== null && (ie = gi(M, P), ie != null && Te.push(Ks(M, ie, L)))), yt) break;
            M = M.return;
          }
          0 < Te.length && (Y = new ke(Y, Ne, null, n, X), ee.push({ event: Y, listeners: Te }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Y = e === "mouseover" || e === "pointerover", ke = e === "mouseout" || e === "pointerout", Y && n !== vt && (Ne = n.relatedTarget || n.fromElement) && (xi(Ne) || Ne[_n])) break e;
          if ((ke || Y) && (Y = X.window === X ? X : (Y = X.ownerDocument) ? Y.defaultView || Y.parentWindow : window, ke ? (Ne = n.relatedTarget || n.toElement, ke = F, Ne = Ne ? xi(Ne) : null, Ne !== null && (yt = Mn(Ne), Ne !== yt || Ne.tag !== 5 && Ne.tag !== 6) && (Ne = null)) : (ke = null, Ne = F), ke !== Ne)) {
            if (Te = tc, ie = "onMouseLeave", P = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (Te = ic, ie = "onPointerLeave", P = "onPointerEnter", M = "pointer"), yt = ke == null ? Y : Ji(ke), L = Ne == null ? Y : Ji(Ne), Y = new Te(ie, M + "leave", ke, n, X), Y.target = yt, Y.relatedTarget = L, ie = null, xi(X) === F && (Te = new Te(P, M + "enter", Ne, n, X), Te.target = L, Te.relatedTarget = yt, ie = Te), yt = ie, ke && Ne) t: {
              for (Te = ke, P = Ne, M = 0, L = Te; L; L = Qi(L)) M++;
              for (L = 0, ie = P; ie; ie = Qi(ie)) L++;
              for (; 0 < M - L; ) Te = Qi(Te), M--;
              for (; 0 < L - M; ) P = Qi(P), L--;
              for (; M--; ) {
                if (Te === P || P !== null && Te === P.alternate) break t;
                Te = Qi(Te), P = Qi(P);
              }
              Te = null;
            }
            else Te = null;
            ke !== null && _c(ee, Y, ke, Te, !1), Ne !== null && yt !== null && _c(ee, yt, Ne, Te, !0);
          }
        }
        e: {
          if (Y = F ? Ji(F) : window, ke = Y.nodeName && Y.nodeName.toLowerCase(), ke === "select" || ke === "input" && Y.type === "file") var be = ip;
          else if (uc(Y)) if (dc) be = op;
          else {
            be = rp;
            var Re = sp;
          }
          else (ke = Y.nodeName) && ke.toLowerCase() === "input" && (Y.type === "checkbox" || Y.type === "radio") && (be = ap);
          if (be && (be = be(e, F))) {
            cc(ee, be, n, X);
            break e;
          }
          Re && Re(e, Y, F), e === "focusout" && (Re = Y._wrapperState) && Re.controlled && Y.type === "number" && Pe(Y, "number", Y.value);
        }
        switch (Re = F ? Ji(F) : window, e) {
          case "focusin":
            (uc(Re) || Re.contentEditable === "true") && (Wi = Re, wo = F, Bs = null);
            break;
          case "focusout":
            Bs = wo = Wi = null;
            break;
          case "mousedown":
            So = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            So = !1, gc(ee, n, X);
            break;
          case "selectionchange":
            if (cp) break;
          case "keydown":
          case "keyup":
            gc(ee, n, X);
        }
        var Le;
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
        else Hi ? oc(e, n) && (Ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ie = "onCompositionStart");
        Ie && (sc && n.locale !== "ko" && (Hi || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && Hi && (Le = Zu()) : (Jn = X, ho = "value" in Jn ? Jn.value : Jn.textContent, Hi = !0)), Re = Ur(F, Ie), 0 < Re.length && (Ie = new nc(Ie, e, null, n, X), ee.push({ event: Ie, listeners: Re }), Le ? Ie.data = Le : (Le = lc(n), Le !== null && (Ie.data = Le)))), (Le = qm ? Zm(e, n) : ep(e, n)) && (F = Ur(F, "onBeforeInput"), 0 < F.length && (X = new nc("onBeforeInput", "beforeinput", null, n, X), ee.push({ event: X, listeners: F }), X.data = Le));
      }
      bc(ee, t);
    });
  }
  function Ks(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ur(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, h = l.stateNode;
      l.tag === 5 && h !== null && (l = h, h = gi(e, n), h != null && r.unshift(Ks(e, h, l)), h = gi(e, t), h != null && r.push(Ks(e, h, l))), e = e.return;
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
  function _c(e, t, n, r, l) {
    for (var h = t._reactName, v = []; n !== null && n !== r; ) {
      var x = n, C = x.alternate, F = x.stateNode;
      if (C !== null && C === r) break;
      x.tag === 5 && F !== null && (x = F, l ? (C = gi(n, h), C != null && v.unshift(Ks(n, C, x))) : l || (C = gi(n, h), C != null && v.push(Ks(n, C, x)))), n = n.return;
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var mp = /\r\n?/g, pp = /\u0000|\uFFFD/g;
  function Ac(e) {
    return (typeof e == "string" ? e : "" + e).replace(mp, `
`).replace(pp, "");
  }
  function Hr(e, t, n) {
    if (t = Ac(t), Ac(e) !== t && n) throw Error(o(425));
  }
  function Wr() {
  }
  var Mo = null, _o = null;
  function Ao(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Po = typeof setTimeout == "function" ? setTimeout : void 0, vp = typeof clearTimeout == "function" ? clearTimeout : void 0, Pc = typeof Promise == "function" ? Promise : void 0, kp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Pc < "u" ? function(e) {
    return Pc.resolve(null).then(e).catch(yp);
  } : Po;
  function yp(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ro(e, t) {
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
  function qn(e) {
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
  function Rc(e) {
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
  var Yi = Math.random().toString(36).slice(2), jn = "__reactFiber$" + Yi, Us = "__reactProps$" + Yi, _n = "__reactContainer$" + Yi, Lo = "__reactEvents$" + Yi, gp = "__reactListeners$" + Yi, jp = "__reactHandles$" + Yi;
  function xi(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Rc(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = Rc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Hs(e) {
    return e = e[jn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ji(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Gr(e) {
    return e[Us] || null;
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
  var ei = {}, $t = Zn(ei), Ht = Zn(!1), wi = ei;
  function qi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return ei;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, h;
    for (h in n) l[h] = t[h];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Wt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Qr() {
    ct(Ht), ct($t);
  }
  function Lc(e, t, n) {
    if ($t.current !== ei) throw Error(o(168));
    ot($t, t), ot(Ht, n);
  }
  function Oc(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(o(108, re(e) || "Unknown", l));
    return q({}, n, r);
  }
  function Yr(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || ei, wi = $t.current, ot($t, e), ot(Ht, Ht.current), !0;
  }
  function $c(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = Oc(e, t, wi), r.__reactInternalMemoizedMergedChildContext = e, ct(Ht), ct($t), ot($t, e)) : ct(Ht), ot(Ht, n);
  }
  var An = null, Jr = !1, $o = !1;
  function Ic(e) {
    An === null ? An = [e] : An.push(e);
  }
  function xp(e) {
    Jr = !0, Ic(e);
  }
  function ti() {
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
        An = null, Jr = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), At(gn, ti), l;
      } finally {
        et = t, $o = !1;
      }
    }
    return null;
  }
  var Zi = [], es = 0, Xr = null, qr = 0, sn = [], rn = 0, Si = null, Pn = 1, Rn = "";
  function Ei(e, t) {
    Zi[es++] = qr, Zi[es++] = Xr, Xr = e, qr = t;
  }
  function Fc(e, t, n) {
    sn[rn++] = Pn, sn[rn++] = Rn, sn[rn++] = Si, Si = e;
    var r = Pn;
    e = Rn;
    var l = 32 - gt(r) - 1;
    r &= ~(1 << l), n += 1;
    var h = 32 - gt(t) + l;
    if (30 < h) {
      var v = l - l % 5;
      h = (r & (1 << v) - 1).toString(32), r >>= v, l -= v, Pn = 1 << 32 - gt(t) + l | n << l | r, Rn = h + e;
    } else Pn = 1 << h | n << l | r, Rn = e;
  }
  function Io(e) {
    e.return !== null && (Ei(e, 1), Fc(e, 1, 0));
  }
  function Fo(e) {
    for (; e === Xr; ) Xr = Zi[--es], Zi[es] = null, qr = Zi[--es], Zi[es] = null;
    for (; e === Si; ) Si = sn[--rn], sn[rn] = null, Rn = sn[--rn], sn[rn] = null, Pn = sn[--rn], sn[rn] = null;
  }
  var qt = null, Zt = null, dt = !1, mn = null;
  function Dc(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Bc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, qt = e, Zt = qn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, qt = e, Zt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Si !== null ? { id: Pn, overflow: Rn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = un(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, qt = e, Zt = null, !0) : !1;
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
        if (!Bc(e, t)) {
          if (Do(e)) throw Error(o(418));
          t = qn(n.nextSibling);
          var r = qt;
          t && Bc(e, t) ? Dc(r, n) : (e.flags = e.flags & -4097 | 2, dt = !1, qt = e);
        }
      } else {
        if (Do(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, dt = !1, qt = e;
      }
    }
  }
  function zc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    qt = e;
  }
  function Zr(e) {
    if (e !== qt) return !1;
    if (!dt) return zc(e), dt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ao(e.type, e.memoizedProps)), t && (t = Zt)) {
      if (Do(e)) throw Vc(), Error(o(418));
      for (; t; ) Dc(e, t), t = qn(t.nextSibling);
    }
    if (zc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Zt = qn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Zt = null;
      }
    } else Zt = qt ? qn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Vc() {
    for (var e = Zt; e; ) e = qn(e.nextSibling);
  }
  function ts() {
    Zt = qt = null, dt = !1;
  }
  function zo(e) {
    mn === null ? mn = [e] : mn.push(e);
  }
  var wp = z.ReactCurrentBatchConfig;
  function Ws(e, t, n) {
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
  function ea(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Kc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Uc(e) {
    function t(P, M) {
      if (e) {
        var L = P.deletions;
        L === null ? (P.deletions = [M], P.flags |= 16) : L.push(M);
      }
    }
    function n(P, M) {
      if (!e) return null;
      for (; M !== null; ) t(P, M), M = M.sibling;
      return null;
    }
    function r(P, M) {
      for (P = /* @__PURE__ */ new Map(); M !== null; ) M.key !== null ? P.set(M.key, M) : P.set(M.index, M), M = M.sibling;
      return P;
    }
    function l(P, M) {
      return P = ui(P, M), P.index = 0, P.sibling = null, P;
    }
    function h(P, M, L) {
      return P.index = L, e ? (L = P.alternate, L !== null ? (L = L.index, L < M ? (P.flags |= 2, M) : L) : (P.flags |= 2, M)) : (P.flags |= 1048576, M);
    }
    function v(P) {
      return e && P.alternate === null && (P.flags |= 2), P;
    }
    function x(P, M, L, ie) {
      return M === null || M.tag !== 6 ? (M = Pl(L, P.mode, ie), M.return = P, M) : (M = l(M, L), M.return = P, M);
    }
    function C(P, M, L, ie) {
      var be = L.type;
      return be === O ? X(P, M, L.props.children, ie, L.key) : M !== null && (M.elementType === be || typeof be == "object" && be !== null && be.$$typeof === oe && Kc(be) === M.type) ? (ie = l(M, L.props), ie.ref = Ws(P, M, L), ie.return = P, ie) : (ie = Ea(L.type, L.key, L.props, null, P.mode, ie), ie.ref = Ws(P, M, L), ie.return = P, ie);
    }
    function F(P, M, L, ie) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== L.containerInfo || M.stateNode.implementation !== L.implementation ? (M = Rl(L, P.mode, ie), M.return = P, M) : (M = l(M, L.children || []), M.return = P, M);
    }
    function X(P, M, L, ie, be) {
      return M === null || M.tag !== 7 ? (M = Pi(L, P.mode, ie, be), M.return = P, M) : (M = l(M, L), M.return = P, M);
    }
    function ee(P, M, L) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = Pl("" + M, P.mode, L), M.return = P, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case B:
            return L = Ea(M.type, M.key, M.props, null, P.mode, L), L.ref = Ws(P, null, M), L.return = P, L;
          case Z:
            return M = Rl(M, P.mode, L), M.return = P, M;
          case oe:
            var ie = M._init;
            return ee(P, ie(M._payload), L);
        }
        if (Be(M) || ce(M)) return M = Pi(M, P.mode, L, null), M.return = P, M;
        ea(P, M);
      }
      return null;
    }
    function Y(P, M, L, ie) {
      var be = M !== null ? M.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number") return be !== null ? null : x(P, M, "" + L, ie);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case B:
            return L.key === be ? C(P, M, L, ie) : null;
          case Z:
            return L.key === be ? F(P, M, L, ie) : null;
          case oe:
            return be = L._init, Y(
              P,
              M,
              be(L._payload),
              ie
            );
        }
        if (Be(L) || ce(L)) return be !== null ? null : X(P, M, L, ie, null);
        ea(P, L);
      }
      return null;
    }
    function ke(P, M, L, ie, be) {
      if (typeof ie == "string" && ie !== "" || typeof ie == "number") return P = P.get(L) || null, x(M, P, "" + ie, be);
      if (typeof ie == "object" && ie !== null) {
        switch (ie.$$typeof) {
          case B:
            return P = P.get(ie.key === null ? L : ie.key) || null, C(M, P, ie, be);
          case Z:
            return P = P.get(ie.key === null ? L : ie.key) || null, F(M, P, ie, be);
          case oe:
            var Re = ie._init;
            return ke(P, M, L, Re(ie._payload), be);
        }
        if (Be(ie) || ce(ie)) return P = P.get(L) || null, X(M, P, ie, be, null);
        ea(M, ie);
      }
      return null;
    }
    function Ne(P, M, L, ie) {
      for (var be = null, Re = null, Le = M, Ie = M = 0, bt = null; Le !== null && Ie < L.length; Ie++) {
        Le.index > Ie ? (bt = Le, Le = null) : bt = Le.sibling;
        var Xe = Y(P, Le, L[Ie], ie);
        if (Xe === null) {
          Le === null && (Le = bt);
          break;
        }
        e && Le && Xe.alternate === null && t(P, Le), M = h(Xe, M, Ie), Re === null ? be = Xe : Re.sibling = Xe, Re = Xe, Le = bt;
      }
      if (Ie === L.length) return n(P, Le), dt && Ei(P, Ie), be;
      if (Le === null) {
        for (; Ie < L.length; Ie++) Le = ee(P, L[Ie], ie), Le !== null && (M = h(Le, M, Ie), Re === null ? be = Le : Re.sibling = Le, Re = Le);
        return dt && Ei(P, Ie), be;
      }
      for (Le = r(P, Le); Ie < L.length; Ie++) bt = ke(Le, P, Ie, L[Ie], ie), bt !== null && (e && bt.alternate !== null && Le.delete(bt.key === null ? Ie : bt.key), M = h(bt, M, Ie), Re === null ? be = bt : Re.sibling = bt, Re = bt);
      return e && Le.forEach(function(ci) {
        return t(P, ci);
      }), dt && Ei(P, Ie), be;
    }
    function Te(P, M, L, ie) {
      var be = ce(L);
      if (typeof be != "function") throw Error(o(150));
      if (L = be.call(L), L == null) throw Error(o(151));
      for (var Re = be = null, Le = M, Ie = M = 0, bt = null, Xe = L.next(); Le !== null && !Xe.done; Ie++, Xe = L.next()) {
        Le.index > Ie ? (bt = Le, Le = null) : bt = Le.sibling;
        var ci = Y(P, Le, Xe.value, ie);
        if (ci === null) {
          Le === null && (Le = bt);
          break;
        }
        e && Le && ci.alternate === null && t(P, Le), M = h(ci, M, Ie), Re === null ? be = ci : Re.sibling = ci, Re = ci, Le = bt;
      }
      if (Xe.done) return n(
        P,
        Le
      ), dt && Ei(P, Ie), be;
      if (Le === null) {
        for (; !Xe.done; Ie++, Xe = L.next()) Xe = ee(P, Xe.value, ie), Xe !== null && (M = h(Xe, M, Ie), Re === null ? be = Xe : Re.sibling = Xe, Re = Xe);
        return dt && Ei(P, Ie), be;
      }
      for (Le = r(P, Le); !Xe.done; Ie++, Xe = L.next()) Xe = ke(Le, P, Ie, Xe.value, ie), Xe !== null && (e && Xe.alternate !== null && Le.delete(Xe.key === null ? Ie : Xe.key), M = h(Xe, M, Ie), Re === null ? be = Xe : Re.sibling = Xe, Re = Xe);
      return e && Le.forEach(function(tv) {
        return t(P, tv);
      }), dt && Ei(P, Ie), be;
    }
    function yt(P, M, L, ie) {
      if (typeof L == "object" && L !== null && L.type === O && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case B:
            e: {
              for (var be = L.key, Re = M; Re !== null; ) {
                if (Re.key === be) {
                  if (be = L.type, be === O) {
                    if (Re.tag === 7) {
                      n(P, Re.sibling), M = l(Re, L.props.children), M.return = P, P = M;
                      break e;
                    }
                  } else if (Re.elementType === be || typeof be == "object" && be !== null && be.$$typeof === oe && Kc(be) === Re.type) {
                    n(P, Re.sibling), M = l(Re, L.props), M.ref = Ws(P, Re, L), M.return = P, P = M;
                    break e;
                  }
                  n(P, Re);
                  break;
                } else t(P, Re);
                Re = Re.sibling;
              }
              L.type === O ? (M = Pi(L.props.children, P.mode, ie, L.key), M.return = P, P = M) : (ie = Ea(L.type, L.key, L.props, null, P.mode, ie), ie.ref = Ws(P, M, L), ie.return = P, P = ie);
            }
            return v(P);
          case Z:
            e: {
              for (Re = L.key; M !== null; ) {
                if (M.key === Re) if (M.tag === 4 && M.stateNode.containerInfo === L.containerInfo && M.stateNode.implementation === L.implementation) {
                  n(P, M.sibling), M = l(M, L.children || []), M.return = P, P = M;
                  break e;
                } else {
                  n(P, M);
                  break;
                }
                else t(P, M);
                M = M.sibling;
              }
              M = Rl(L, P.mode, ie), M.return = P, P = M;
            }
            return v(P);
          case oe:
            return Re = L._init, yt(P, M, Re(L._payload), ie);
        }
        if (Be(L)) return Ne(P, M, L, ie);
        if (ce(L)) return Te(P, M, L, ie);
        ea(P, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" ? (L = "" + L, M !== null && M.tag === 6 ? (n(P, M.sibling), M = l(M, L), M.return = P, P = M) : (n(P, M), M = Pl(L, P.mode, ie), M.return = P, P = M), v(P)) : n(P, M);
    }
    return yt;
  }
  var ns = Uc(!0), Hc = Uc(!1), ta = Zn(null), na = null, is = null, Vo = null;
  function Ko() {
    Vo = is = na = null;
  }
  function Uo(e) {
    var t = ta.current;
    ct(ta), e._currentValue = t;
  }
  function Ho(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ss(e, t) {
    na = e, Vo = is = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Gt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (Vo !== e) if (e = { context: e, memoizedValue: t, next: null }, is === null) {
      if (na === null) throw Error(o(308));
      is = e, na.dependencies = { lanes: 0, firstContext: e };
    } else is = is.next = e;
    return t;
  }
  var Ni = null;
  function Wo(e) {
    Ni === null ? Ni = [e] : Ni.push(e);
  }
  function Wc(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Wo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ln(e, r);
  }
  function Ln(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ni = !1;
  function Go(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Gc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ii(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Qe & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ln(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Wo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ln(e, n);
  }
  function ia(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ao(e, n);
    }
  }
  function Qc(e, t) {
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
  function sa(e, t, n, r) {
    var l = e.updateQueue;
    ni = !1;
    var h = l.firstBaseUpdate, v = l.lastBaseUpdate, x = l.shared.pending;
    if (x !== null) {
      l.shared.pending = null;
      var C = x, F = C.next;
      C.next = null, v === null ? h = F : v.next = F, v = C;
      var X = e.alternate;
      X !== null && (X = X.updateQueue, x = X.lastBaseUpdate, x !== v && (x === null ? X.firstBaseUpdate = F : x.next = F, X.lastBaseUpdate = C));
    }
    if (h !== null) {
      var ee = l.baseState;
      v = 0, X = F = C = null, x = h;
      do {
        var Y = x.lane, ke = x.eventTime;
        if ((r & Y) === Y) {
          X !== null && (X = X.next = {
            eventTime: ke,
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          });
          e: {
            var Ne = e, Te = x;
            switch (Y = t, ke = n, Te.tag) {
              case 1:
                if (Ne = Te.payload, typeof Ne == "function") {
                  ee = Ne.call(ke, ee, Y);
                  break e;
                }
                ee = Ne;
                break e;
              case 3:
                Ne.flags = Ne.flags & -65537 | 128;
              case 0:
                if (Ne = Te.payload, Y = typeof Ne == "function" ? Ne.call(ke, ee, Y) : Ne, Y == null) break e;
                ee = q({}, ee, Y);
                break e;
              case 2:
                ni = !0;
            }
          }
          x.callback !== null && x.lane !== 0 && (e.flags |= 64, Y = l.effects, Y === null ? l.effects = [x] : Y.push(x));
        } else ke = { eventTime: ke, lane: Y, tag: x.tag, payload: x.payload, callback: x.callback, next: null }, X === null ? (F = X = ke, C = ee) : X = X.next = ke, v |= Y;
        if (x = x.next, x === null) {
          if (x = l.shared.pending, x === null) break;
          Y = x, x = Y.next, Y.next = null, l.lastBaseUpdate = Y, l.shared.pending = null;
        }
      } while (!0);
      if (X === null && (C = ee), l.baseState = C, l.firstBaseUpdate = F, l.lastBaseUpdate = X, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          v |= l.lane, l = l.next;
        while (l !== t);
      } else h === null && (l.shared.lanes = 0);
      bi |= v, e.lanes = v, e.memoizedState = ee;
    }
  }
  function Yc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(o(191, l));
        l.call(r);
      }
    }
  }
  var Gs = {}, xn = Zn(Gs), Qs = Zn(Gs), Ys = Zn(Gs);
  function Ci(e) {
    if (e === Gs) throw Error(o(174));
    return e;
  }
  function Qo(e, t) {
    switch (ot(Ys, t), ot(Qs, e), ot(xn, Gs), e = t.nodeType, e) {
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
    ct(xn), ct(Qs), ct(Ys);
  }
  function Jc(e) {
    Ci(Ys.current);
    var t = Ci(xn.current), n = Ve(t, e.type);
    t !== n && (ot(Qs, e), ot(xn, n));
  }
  function Yo(e) {
    Qs.current === e && (ct(xn), ct(Qs));
  }
  var ft = Zn(0);
  function ra(e) {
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
  var aa = z.ReactCurrentDispatcher, qo = z.ReactCurrentBatchConfig, Ti = 0, mt = null, wt = null, Ct = null, oa = !1, Js = !1, Xs = 0, Sp = 0;
  function It() {
    throw Error(o(321));
  }
  function Zo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
    return !0;
  }
  function el(e, t, n, r, l, h) {
    if (Ti = h, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, aa.current = e === null || e.memoizedState === null ? Tp : bp, e = n(r, l), Js) {
      h = 0;
      do {
        if (Js = !1, Xs = 0, 25 <= h) throw Error(o(301));
        h += 1, Ct = wt = null, t.updateQueue = null, aa.current = Mp, e = n(r, l);
      } while (Js);
    }
    if (aa.current = ca, t = wt !== null && wt.next !== null, Ti = 0, Ct = wt = mt = null, oa = !1, t) throw Error(o(300));
    return e;
  }
  function tl() {
    var e = Xs !== 0;
    return Xs = 0, e;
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
  function qs(e, t) {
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
      var x = v = null, C = null, F = h;
      do {
        var X = F.lane;
        if ((Ti & X) === X) C !== null && (C = C.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), r = F.hasEagerState ? F.eagerState : e(r, F.action);
        else {
          var ee = {
            lane: X,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          C === null ? (x = C = ee, v = r) : C = C.next = ee, mt.lanes |= X, bi |= X;
        }
        F = F.next;
      } while (F !== null && F !== h);
      C === null ? v = r : C.next = x, fn(r, t.memoizedState) || (Gt = !0), t.memoizedState = r, t.baseState = v, t.baseQueue = C, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        h = l.lane, mt.lanes |= h, bi |= h, l = l.next;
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
  function Xc() {
  }
  function qc(e, t) {
    var n = mt, r = on(), l = t(), h = !fn(r.memoizedState, l);
    if (h && (r.memoizedState = l, Gt = !0), r = r.queue, sl(td.bind(null, n, r, e), [e]), r.getSnapshot !== t || h || Ct !== null && Ct.memoizedState.tag & 1) {
      if (n.flags |= 2048, Zs(9, ed.bind(null, n, r, l, t), void 0, null), Tt === null) throw Error(o(349));
      (Ti & 30) !== 0 || Zc(n, t, l);
    }
    return l;
  }
  function Zc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function ed(e, t, n, r) {
    t.value = n, t.getSnapshot = r, nd(t) && id(e);
  }
  function td(e, t, n) {
    return n(function() {
      nd(t) && id(e);
    });
  }
  function nd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !fn(e, n);
    } catch {
      return !0;
    }
  }
  function id(e) {
    var t = Ln(e, 1);
    t !== null && yn(t, e, 1, -1);
  }
  function sd(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: qs, lastRenderedState: e }, t.queue = e, e = e.dispatch = Cp.bind(null, mt, e), [t.memoizedState, e];
  }
  function Zs(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function rd() {
    return on().memoizedState;
  }
  function la(e, t, n, r) {
    var l = wn();
    mt.flags |= e, l.memoizedState = Zs(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function ua(e, t, n, r) {
    var l = on();
    r = r === void 0 ? null : r;
    var h = void 0;
    if (wt !== null) {
      var v = wt.memoizedState;
      if (h = v.destroy, r !== null && Zo(r, v.deps)) {
        l.memoizedState = Zs(t, n, h, r);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = Zs(1 | t, n, h, r);
  }
  function ad(e, t) {
    return la(8390656, 8, e, t);
  }
  function sl(e, t) {
    return ua(2048, 8, e, t);
  }
  function od(e, t) {
    return ua(4, 2, e, t);
  }
  function ld(e, t) {
    return ua(4, 4, e, t);
  }
  function ud(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function cd(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ua(4, 4, ud.bind(null, t, e), n);
  }
  function rl() {
  }
  function dd(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function hd(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function fd(e, t, n) {
    return (Ti & 21) === 0 ? (e.baseState && (e.baseState = !1, Gt = !0), e.memoizedState = n) : (fn(n, t) || (n = Ku(), mt.lanes |= n, bi |= n, e.baseState = !0), t);
  }
  function Ep(e, t) {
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
  function md() {
    return on().memoizedState;
  }
  function Np(e, t, n) {
    var r = oi(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, pd(e)) vd(t, n);
    else if (n = Wc(e, t, n, r), n !== null) {
      var l = Vt();
      yn(n, e, r, l), kd(n, t, r);
    }
  }
  function Cp(e, t, n) {
    var r = oi(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (pd(e)) vd(t, l);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer, h !== null)) try {
        var v = t.lastRenderedState, x = h(v, n);
        if (l.hasEagerState = !0, l.eagerState = x, fn(x, v)) {
          var C = t.interleaved;
          C === null ? (l.next = l, Wo(t)) : (l.next = C.next, C.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Wc(e, t, l, r), n !== null && (l = Vt(), yn(n, e, r, l), kd(n, t, r));
    }
  }
  function pd(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function vd(e, t) {
    Js = oa = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function kd(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ao(e, n);
    }
  }
  var ca = { readContext: an, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, Tp = { readContext: an, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: ad, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, la(
      4194308,
      4,
      ud.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return la(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return la(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = wn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Np.bind(null, mt, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: sd, useDebugValue: rl, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = sd(!1), t = e[0];
    return e = Ep.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = mt, l = wn();
    if (dt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Tt === null) throw Error(o(349));
      (Ti & 30) !== 0 || Zc(r, t, n);
    }
    l.memoizedState = n;
    var h = { value: n, getSnapshot: t };
    return l.queue = h, ad(td.bind(
      null,
      r,
      h,
      e
    ), [e]), r.flags |= 2048, Zs(9, ed.bind(null, r, h, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = Tt.identifierPrefix;
    if (dt) {
      var n = Rn, r = Pn;
      n = (r & ~(1 << 32 - gt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Xs++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Sp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, bp = {
    readContext: an,
    useCallback: dd,
    useContext: an,
    useEffect: sl,
    useImperativeHandle: cd,
    useInsertionEffect: od,
    useLayoutEffect: ld,
    useMemo: hd,
    useReducer: nl,
    useRef: rd,
    useState: function() {
      return nl(qs);
    },
    useDebugValue: rl,
    useDeferredValue: function(e) {
      var t = on();
      return fd(t, wt.memoizedState, e);
    },
    useTransition: function() {
      var e = nl(qs)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: Xc,
    useSyncExternalStore: qc,
    useId: md,
    unstable_isNewReconciler: !1
  }, Mp = { readContext: an, useCallback: dd, useContext: an, useEffect: sl, useImperativeHandle: cd, useInsertionEffect: od, useLayoutEffect: ld, useMemo: hd, useReducer: il, useRef: rd, useState: function() {
    return il(qs);
  }, useDebugValue: rl, useDeferredValue: function(e) {
    var t = on();
    return wt === null ? t.memoizedState = e : fd(t, wt.memoizedState, e);
  }, useTransition: function() {
    var e = il(qs)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: Xc, useSyncExternalStore: qc, useId: md, unstable_isNewReconciler: !1 };
  function pn(e, t) {
    if (e && e.defaultProps) {
      t = q({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function al(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var da = { isMounted: function(e) {
    return (e = e._reactInternals) ? Mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Vt(), l = oi(e), h = On(r, l);
    h.payload = t, n != null && (h.callback = n), t = ii(e, h, l), t !== null && (yn(t, e, l, r), ia(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Vt(), l = oi(e), h = On(r, l);
    h.tag = 1, h.payload = t, n != null && (h.callback = n), t = ii(e, h, l), t !== null && (yn(t, e, l, r), ia(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Vt(), r = oi(e), l = On(n, r);
    l.tag = 2, t != null && (l.callback = t), t = ii(e, l, r), t !== null && (yn(t, e, r, n), ia(t, e, r));
  } };
  function yd(e, t, n, r, l, h, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, h, v) : t.prototype && t.prototype.isPureReactComponent ? !Ds(n, r) || !Ds(l, h) : !0;
  }
  function gd(e, t, n) {
    var r = !1, l = ei, h = t.contextType;
    return typeof h == "object" && h !== null ? h = an(h) : (l = Wt(t) ? wi : $t.current, r = t.contextTypes, h = (r = r != null) ? qi(e, l) : ei), t = new t(n, h), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = da, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = h), t;
  }
  function jd(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && da.enqueueReplaceState(t, t.state, null);
  }
  function ol(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Go(e);
    var h = t.contextType;
    typeof h == "object" && h !== null ? l.context = an(h) : (h = Wt(t) ? wi : $t.current, l.context = qi(e, h)), l.state = e.memoizedState, h = t.getDerivedStateFromProps, typeof h == "function" && (al(e, t, h, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && da.enqueueReplaceState(l, l.state, null), sa(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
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
  var _p = typeof WeakMap == "function" ? WeakMap : Map;
  function xd(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ya || (ya = !0, El = r), ul(e, t);
    }, n;
  }
  function wd(e, t, n) {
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
      ul(e, t), typeof r != "function" && (ri === null ? ri = /* @__PURE__ */ new Set([this]) : ri.add(this));
      var v = t.stack;
      this.componentDidCatch(t.value, { componentStack: v !== null ? v : "" });
    }), n;
  }
  function Sd(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new _p();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Up.bind(null, e, t, n), t.then(e, e));
  }
  function Ed(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Nd(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ii(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Ap = z.ReactCurrentOwner, Gt = !1;
  function zt(e, t, n, r) {
    t.child = e === null ? Hc(t, null, n, r) : ns(t, e.child, n, r);
  }
  function Cd(e, t, n, r, l) {
    n = n.render;
    var h = t.ref;
    return ss(t, l), r = el(e, t, n, r, h, l), n = tl(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && n && Io(t), t.flags |= 1, zt(e, t, r, l), t.child);
  }
  function Td(e, t, n, r, l) {
    if (e === null) {
      var h = n.type;
      return typeof h == "function" && !Al(h) && h.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = h, bd(e, t, h, r, l)) : (e = Ea(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (h = e.child, (e.lanes & l) === 0) {
      var v = h.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Ds, n(v, r) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = ui(h, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function bd(e, t, n, r, l) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (Ds(h, r) && e.ref === t.ref) if (Gt = !1, t.pendingProps = r = h, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Gt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return cl(e, t, n, r, l);
  }
  function Md(e, t, n) {
    var r = t.pendingProps, l = r.children, h = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ot(ls, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = h !== null ? h.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ot(ls, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = h !== null ? h.baseLanes : n, ot(ls, en), en |= r;
    }
    else h !== null ? (r = h.baseLanes | n, t.memoizedState = null) : r = n, ot(ls, en), en |= r;
    return zt(e, t, l, n), t.child;
  }
  function _d(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function cl(e, t, n, r, l) {
    var h = Wt(n) ? wi : $t.current;
    return h = qi(t, h), ss(t, l), n = el(e, t, n, r, h, l), r = tl(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && r && Io(t), t.flags |= 1, zt(e, t, n, l), t.child);
  }
  function Ad(e, t, n, r, l) {
    if (Wt(n)) {
      var h = !0;
      Yr(t);
    } else h = !1;
    if (ss(t, l), t.stateNode === null) fa(e, t), gd(t, n, r), ol(t, n, r, l), r = !0;
    else if (e === null) {
      var v = t.stateNode, x = t.memoizedProps;
      v.props = x;
      var C = v.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = an(F) : (F = Wt(n) ? wi : $t.current, F = qi(t, F));
      var X = n.getDerivedStateFromProps, ee = typeof X == "function" || typeof v.getSnapshotBeforeUpdate == "function";
      ee || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (x !== r || C !== F) && jd(t, v, r, F), ni = !1;
      var Y = t.memoizedState;
      v.state = Y, sa(t, r, v, l), C = t.memoizedState, x !== r || Y !== C || Ht.current || ni ? (typeof X == "function" && (al(t, n, X, r), C = t.memoizedState), (x = ni || yd(t, n, x, r, Y, C, F)) ? (ee || typeof v.UNSAFE_componentWillMount != "function" && typeof v.componentWillMount != "function" || (typeof v.componentWillMount == "function" && v.componentWillMount(), typeof v.UNSAFE_componentWillMount == "function" && v.UNSAFE_componentWillMount()), typeof v.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof v.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = C), v.props = r, v.state = C, v.context = F, r = x) : (typeof v.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      v = t.stateNode, Gc(e, t), x = t.memoizedProps, F = t.type === t.elementType ? x : pn(t.type, x), v.props = F, ee = t.pendingProps, Y = v.context, C = n.contextType, typeof C == "object" && C !== null ? C = an(C) : (C = Wt(n) ? wi : $t.current, C = qi(t, C));
      var ke = n.getDerivedStateFromProps;
      (X = typeof ke == "function" || typeof v.getSnapshotBeforeUpdate == "function") || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (x !== ee || Y !== C) && jd(t, v, r, C), ni = !1, Y = t.memoizedState, v.state = Y, sa(t, r, v, l);
      var Ne = t.memoizedState;
      x !== ee || Y !== Ne || Ht.current || ni ? (typeof ke == "function" && (al(t, n, ke, r), Ne = t.memoizedState), (F = ni || yd(t, n, F, r, Y, Ne, C) || !1) ? (X || typeof v.UNSAFE_componentWillUpdate != "function" && typeof v.componentWillUpdate != "function" || (typeof v.componentWillUpdate == "function" && v.componentWillUpdate(r, Ne, C), typeof v.UNSAFE_componentWillUpdate == "function" && v.UNSAFE_componentWillUpdate(r, Ne, C)), typeof v.componentDidUpdate == "function" && (t.flags |= 4), typeof v.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof v.componentDidUpdate != "function" || x === e.memoizedProps && Y === e.memoizedState || (t.flags |= 4), typeof v.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && Y === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Ne), v.props = r, v.state = Ne, v.context = C, r = F) : (typeof v.componentDidUpdate != "function" || x === e.memoizedProps && Y === e.memoizedState || (t.flags |= 4), typeof v.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && Y === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return dl(e, t, n, r, h, l);
  }
  function dl(e, t, n, r, l, h) {
    _d(e, t);
    var v = (t.flags & 128) !== 0;
    if (!r && !v) return l && $c(t, n, !1), $n(e, t, h);
    r = t.stateNode, Ap.current = t;
    var x = v && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && v ? (t.child = ns(t, e.child, null, h), t.child = ns(t, null, x, h)) : zt(e, t, x, h), t.memoizedState = r.state, l && $c(t, n, !0), t.child;
  }
  function Pd(e) {
    var t = e.stateNode;
    t.pendingContext ? Lc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Lc(e, t.context, !1), Qo(e, t.containerInfo);
  }
  function Rd(e, t, n, r, l) {
    return ts(), zo(l), t.flags |= 256, zt(e, t, n, r), t.child;
  }
  var hl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function fl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Ld(e, t, n) {
    var r = t.pendingProps, l = ft.current, h = !1, v = (t.flags & 128) !== 0, x;
    if ((x = v) || (x = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), x ? (h = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ot(ft, l & 1), e === null)
      return Bo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (v = r.children, e = r.fallback, h ? (r = t.mode, h = t.child, v = { mode: "hidden", children: v }, (r & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = v) : h = Na(v, r, 0, null), e = Pi(e, r, n, null), h.return = t, e.return = t, h.sibling = e, t.child = h, t.child.memoizedState = fl(n), t.memoizedState = hl, e) : ml(t, v));
    if (l = e.memoizedState, l !== null && (x = l.dehydrated, x !== null)) return Pp(e, t, v, r, x, l, n);
    if (h) {
      h = r.fallback, v = t.mode, l = e.child, x = l.sibling;
      var C = { mode: "hidden", children: r.children };
      return (v & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = C, t.deletions = null) : (r = ui(l, C), r.subtreeFlags = l.subtreeFlags & 14680064), x !== null ? h = ui(x, h) : (h = Pi(h, v, n, null), h.flags |= 2), h.return = t, r.return = t, r.sibling = h, t.child = r, r = h, h = t.child, v = e.child.memoizedState, v = v === null ? fl(n) : { baseLanes: v.baseLanes | n, cachePool: null, transitions: v.transitions }, h.memoizedState = v, h.childLanes = e.childLanes & ~n, t.memoizedState = hl, r;
    }
    return h = e.child, e = h.sibling, r = ui(h, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ml(e, t) {
    return t = Na({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ha(e, t, n, r) {
    return r !== null && zo(r), ns(t, e.child, null, n), e = ml(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Pp(e, t, n, r, l, h, v) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = ll(Error(o(422))), ha(e, t, v, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (h = r.fallback, l = t.mode, r = Na({ mode: "visible", children: r.children }, l, 0, null), h = Pi(h, l, v, null), h.flags |= 2, r.return = t, h.return = t, r.sibling = h, t.child = r, (t.mode & 1) !== 0 && ns(t, e.child, null, v), t.child.memoizedState = fl(v), t.memoizedState = hl, h);
    if ((t.mode & 1) === 0) return ha(e, t, v, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var x = r.dgst;
      return r = x, h = Error(o(419)), r = ll(h, r, void 0), ha(e, t, v, r);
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
        l = (l & (r.suspendedLanes | v)) !== 0 ? 0 : l, l !== 0 && l !== h.retryLane && (h.retryLane = l, Ln(e, l), yn(r, e, l, -1));
      }
      return _l(), r = ll(Error(o(421))), ha(e, t, v, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Hp.bind(null, e), l._reactRetry = t, null) : (e = h.treeContext, Zt = qn(l.nextSibling), qt = t, dt = !0, mn = null, e !== null && (sn[rn++] = Pn, sn[rn++] = Rn, sn[rn++] = Si, Pn = e.id, Rn = e.overflow, Si = t), t = ml(t, r.children), t.flags |= 4096, t);
  }
  function Od(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ho(e.return, t, n);
  }
  function pl(e, t, n, r, l) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = r, h.tail = n, h.tailMode = l);
  }
  function $d(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, h = r.tail;
    if (zt(e, t, r.children, n), r = ft.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Od(e, n, t);
        else if (e.tag === 19) Od(e, n, t);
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
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && ra(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), pl(t, !1, l, n, h);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ra(e) === null) {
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
  function fa(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function $n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), bi |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = ui(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = ui(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Rp(e, t, n) {
    switch (t.tag) {
      case 3:
        Pd(t), ts();
        break;
      case 5:
        Jc(t);
        break;
      case 1:
        Wt(t.type) && Yr(t);
        break;
      case 4:
        Qo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        ot(ta, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (ot(ft, ft.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Ld(e, t, n) : (ot(ft, ft.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        ot(ft, ft.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return $d(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ot(ft, ft.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Md(e, t, n);
    }
    return $n(e, t, n);
  }
  var Id, vl, Fd, Dd;
  Id = function(e, t) {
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
  }, Fd = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Ci(xn.current);
      var h = null;
      switch (n) {
        case "input":
          l = Ae(e, l), r = Ae(e, r), h = [];
          break;
        case "select":
          l = q({}, l, { value: void 0 }), r = q({}, r, { value: void 0 }), h = [];
          break;
        case "textarea":
          l = Fe(e, l), r = Fe(e, r), h = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Wr);
      }
      Oe(n, r);
      var v;
      n = null;
      for (F in l) if (!r.hasOwnProperty(F) && l.hasOwnProperty(F) && l[F] != null) if (F === "style") {
        var x = l[F];
        for (v in x) x.hasOwnProperty(v) && (n || (n = {}), n[v] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (c.hasOwnProperty(F) ? h || (h = []) : (h = h || []).push(F, null));
      for (F in r) {
        var C = r[F];
        if (x = l?.[F], r.hasOwnProperty(F) && C !== x && (C != null || x != null)) if (F === "style") if (x) {
          for (v in x) !x.hasOwnProperty(v) || C && C.hasOwnProperty(v) || (n || (n = {}), n[v] = "");
          for (v in C) C.hasOwnProperty(v) && x[v] !== C[v] && (n || (n = {}), n[v] = C[v]);
        } else n || (h || (h = []), h.push(
          F,
          n
        )), n = C;
        else F === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, x = x ? x.__html : void 0, C != null && x !== C && (h = h || []).push(F, C)) : F === "children" ? typeof C != "string" && typeof C != "number" || (h = h || []).push(F, "" + C) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (c.hasOwnProperty(F) ? (C != null && F === "onScroll" && ut("scroll", e), h || x === C || (h = [])) : (h = h || []).push(F, C));
      }
      n && (h = h || []).push("style", n);
      var F = h;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, Dd = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function er(e, t) {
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
  function Lp(e, t, n) {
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
        return Wt(t.type) && Qr(), Ft(t), null;
      case 3:
        return r = t.stateNode, rs(), ct(Ht), ct($t), Xo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Zr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, mn !== null && (Tl(mn), mn = null))), vl(e, t), Ft(t), null;
      case 5:
        Yo(t);
        var l = Ci(Ys.current);
        if (n = t.type, e !== null && t.stateNode != null) Fd(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return Ft(t), null;
          }
          if (e = Ci(xn.current), Zr(t)) {
            r = t.stateNode, n = t.type;
            var h = t.memoizedProps;
            switch (r[jn] = t, r[Us] = h, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < zs.length; l++) ut(zs[l], r);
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
                ge(r, h), ut("invalid", r);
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
              v === "children" ? typeof x == "string" ? r.textContent !== x && (h.suppressHydrationWarning !== !0 && Hr(r.textContent, x, e), l = ["children", x]) : typeof x == "number" && r.textContent !== "" + x && (h.suppressHydrationWarning !== !0 && Hr(
                r.textContent,
                x,
                e
              ), l = ["children", "" + x]) : c.hasOwnProperty(v) && x != null && v === "onScroll" && ut("scroll", r);
            }
            switch (n) {
              case "input":
                le(r), $e(r, h, !0);
                break;
              case "textarea":
                le(r), Ot(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (r.onclick = Wr);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            v = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = at(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = v.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = v.createElement(n, { is: r.is }) : (e = v.createElement(n), n === "select" && (v = e, r.multiple ? v.multiple = !0 : r.size && (v.size = r.size))) : e = v.createElementNS(e, n), e[jn] = t, e[Us] = r, Id(e, t, !1, !1), t.stateNode = e;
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
                  for (l = 0; l < zs.length; l++) ut(zs[l], e);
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
                  ge(e, r), l = Ae(e, r), ut("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = q({}, r, { value: void 0 }), ut("invalid", e);
                  break;
                case "textarea":
                  Je(e, r), l = Fe(e, r), ut("invalid", e);
                  break;
                default:
                  l = r;
              }
              Oe(n, l), x = l;
              for (h in x) if (x.hasOwnProperty(h)) {
                var C = x[h];
                h === "style" ? me(e, C) : h === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, C != null && _t(e, C)) : h === "children" ? typeof C == "string" ? (n !== "textarea" || C !== "") && I(e, C) : typeof C == "number" && I(e, "" + C) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (c.hasOwnProperty(h) ? C != null && h === "onScroll" && ut("scroll", e) : C != null && K(e, h, C, v));
              }
              switch (n) {
                case "input":
                  le(e), $e(e, r, !1);
                  break;
                case "textarea":
                  le(e), Ot(e);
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
                  typeof l.onClick == "function" && (e.onclick = Wr);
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
        if (e && t.stateNode != null) Dd(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = Ci(Ys.current), Ci(xn.current), Zr(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[jn] = t, (h = r.nodeValue !== n) && (e = qt, e !== null)) switch (e.tag) {
              case 3:
                Hr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Hr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            h && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[jn] = t, t.stateNode = r;
        }
        return Ft(t), null;
      case 13:
        if (ct(ft), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (dt && Zt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Vc(), ts(), t.flags |= 98560, h = !1;
          else if (h = Zr(t), r !== null && r.dehydrated !== null) {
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
        return rs(), vl(e, t), e === null && Vs(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return Uo(t.type._context), Ft(t), null;
      case 17:
        return Wt(t.type) && Qr(), Ft(t), null;
      case 19:
        if (ct(ft), h = t.memoizedState, h === null) return Ft(t), null;
        if (r = (t.flags & 128) !== 0, v = h.rendering, v === null) if (r) er(h, !1);
        else {
          if (St !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (v = ra(e), v !== null) {
              for (t.flags |= 128, er(h, !1), r = v.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) h = n, e = r, h.flags &= 14680066, v = h.alternate, v === null ? (h.childLanes = 0, h.lanes = e, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = v.childLanes, h.lanes = v.lanes, h.child = v.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = v.memoizedProps, h.memoizedState = v.memoizedState, h.updateQueue = v.updateQueue, h.type = v.type, e = v.dependencies, h.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ot(ft, ft.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          h.tail !== null && ht() > us && (t.flags |= 128, r = !0, er(h, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ra(v), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), er(h, !0), h.tail === null && h.tailMode === "hidden" && !v.alternate && !dt) return Ft(t), null;
          } else 2 * ht() - h.renderingStartTime > us && n !== 1073741824 && (t.flags |= 128, r = !0, er(h, !1), t.lanes = 4194304);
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
  function Op(e, t) {
    switch (Fo(t), t.tag) {
      case 1:
        return Wt(t.type) && Qr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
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
  var ma = !1, Dt = !1, $p = typeof WeakSet == "function" ? WeakSet : Set, we = null;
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
  var Bd = !1;
  function Ip(e, t) {
    if (Mo = Lr, e = yc(), xo(e)) {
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
          var v = 0, x = -1, C = -1, F = 0, X = 0, ee = e, Y = null;
          t: for (; ; ) {
            for (var ke; ee !== n || l !== 0 && ee.nodeType !== 3 || (x = v + l), ee !== h || r !== 0 && ee.nodeType !== 3 || (C = v + r), ee.nodeType === 3 && (v += ee.nodeValue.length), (ke = ee.firstChild) !== null; )
              Y = ee, ee = ke;
            for (; ; ) {
              if (ee === e) break t;
              if (Y === n && ++F === l && (x = v), Y === h && ++X === r && (C = v), (ke = ee.nextSibling) !== null) break;
              ee = Y, Y = ee.parentNode;
            }
            ee = ke;
          }
          n = x === -1 || C === -1 ? null : { start: x, end: C };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (_o = { focusedElem: e, selectionRange: n }, Lr = !1, we = t; we !== null; ) if (t = we, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, we = e;
    else for (; we !== null; ) {
      t = we;
      try {
        var Ne = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ne !== null) {
              var Te = Ne.memoizedProps, yt = Ne.memoizedState, P = t.stateNode, M = P.getSnapshotBeforeUpdate(t.elementType === t.type ? Te : pn(t.type, Te), yt);
              P.__reactInternalSnapshotBeforeUpdate = M;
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
      } catch (ie) {
        pt(t, t.return, ie);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, we = e;
        break;
      }
      we = t.return;
    }
    return Ne = Bd, Bd = !1, Ne;
  }
  function tr(e, t, n) {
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
  function pa(e, t) {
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
  function zd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, zd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[Us], delete t[Lo], delete t[gp], delete t[jp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Vd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Kd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Vd(e.return)) return null;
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
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Wr));
    else if (r !== 4 && (e = e.child, e !== null)) for (gl(e, t, n), e = e.sibling; e !== null; ) gl(e, t, n), e = e.sibling;
  }
  function jl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (jl(e, t, n), e = e.sibling; e !== null; ) jl(e, t, n), e = e.sibling;
  }
  var Pt = null, vn = !1;
  function si(e, t, n) {
    for (n = n.child; n !== null; ) Ud(e, t, n), n = n.sibling;
  }
  function Ud(e, t, n) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function") try {
      Nt.onCommitFiberUnmount(st, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Dt || os(n, t);
      case 6:
        var r = Pt, l = vn;
        Pt = null, si(e, t, n), Pt = r, vn = l, Pt !== null && (vn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pt.removeChild(n.stateNode));
        break;
      case 18:
        Pt !== null && (vn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? Ro(e.parentNode, n) : e.nodeType === 1 && Ro(e, n), Rs(e)) : Ro(Pt, n.stateNode));
        break;
      case 4:
        r = Pt, l = vn, Pt = n.stateNode.containerInfo, vn = !0, si(e, t, n), Pt = r, vn = l;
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
        si(e, t, n);
        break;
      case 1:
        if (!Dt && (os(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (x) {
          pt(n, t, x);
        }
        si(e, t, n);
        break;
      case 21:
        si(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Dt = (r = Dt) || n.memoizedState !== null, si(e, t, n), Dt = r) : si(e, t, n);
        break;
      default:
        si(e, t, n);
    }
  }
  function Hd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new $p()), t.forEach(function(r) {
        var l = Wp.bind(null, e, r);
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
        Ud(h, v, l), Pt = null, vn = !1;
        var C = l.alternate;
        C !== null && (C.return = null), l.return = null;
      } catch (F) {
        pt(l, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Wd(t, e), t = t.sibling;
  }
  function Wd(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (kn(t, e), Sn(e), r & 4) {
          try {
            tr(3, e, e.return), pa(3, e);
          } catch (Te) {
            pt(e, e.return, Te);
          }
          try {
            tr(5, e, e.return);
          } catch (Te) {
            pt(e, e.return, Te);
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
          } catch (Te) {
            pt(e, e.return, Te);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var h = e.memoizedProps, v = n !== null ? n.memoizedProps : h, x = e.type, C = e.updateQueue;
          if (e.updateQueue = null, C !== null) try {
            x === "input" && h.type === "radio" && h.name != null && je(l, h), tt(x, v);
            var F = tt(x, h);
            for (v = 0; v < C.length; v += 2) {
              var X = C[v], ee = C[v + 1];
              X === "style" ? me(l, ee) : X === "dangerouslySetInnerHTML" ? _t(l, ee) : X === "children" ? I(l, ee) : K(l, X, ee, F);
            }
            switch (x) {
              case "input":
                Ee(l, h);
                break;
              case "textarea":
                rt(l, h);
                break;
              case "select":
                var Y = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!h.multiple;
                var ke = h.value;
                ke != null ? Ge(l, !!h.multiple, ke, !1) : Y !== !!h.multiple && (h.defaultValue != null ? Ge(
                  l,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : Ge(l, !!h.multiple, h.multiple ? [] : "", !1));
            }
            l[Us] = h;
          } catch (Te) {
            pt(e, e.return, Te);
          }
        }
        break;
      case 6:
        if (kn(t, e), Sn(e), r & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, h = e.memoizedProps;
          try {
            l.nodeValue = h;
          } catch (Te) {
            pt(e, e.return, Te);
          }
        }
        break;
      case 3:
        if (kn(t, e), Sn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Rs(t.containerInfo);
        } catch (Te) {
          pt(e, e.return, Te);
        }
        break;
      case 4:
        kn(t, e), Sn(e);
        break;
      case 13:
        kn(t, e), Sn(e), l = e.child, l.flags & 8192 && (h = l.memoizedState !== null, l.stateNode.isHidden = h, !h || l.alternate !== null && l.alternate.memoizedState !== null || (Sl = ht())), r & 4 && Hd(e);
        break;
      case 22:
        if (X = n !== null && n.memoizedState !== null, e.mode & 1 ? (Dt = (F = Dt) || X, kn(t, e), Dt = F) : kn(t, e), Sn(e), r & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !X && (e.mode & 1) !== 0) for (we = e, X = e.child; X !== null; ) {
            for (ee = we = X; we !== null; ) {
              switch (Y = we, ke = Y.child, Y.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  tr(4, Y, Y.return);
                  break;
                case 1:
                  os(Y, Y.return);
                  var Ne = Y.stateNode;
                  if (typeof Ne.componentWillUnmount == "function") {
                    r = Y, n = Y.return;
                    try {
                      t = r, Ne.props = t.memoizedProps, Ne.state = t.memoizedState, Ne.componentWillUnmount();
                    } catch (Te) {
                      pt(r, n, Te);
                    }
                  }
                  break;
                case 5:
                  os(Y, Y.return);
                  break;
                case 22:
                  if (Y.memoizedState !== null) {
                    Yd(ee);
                    continue;
                  }
              }
              ke !== null ? (ke.return = Y, we = ke) : Yd(ee);
            }
            X = X.sibling;
          }
          e: for (X = null, ee = e; ; ) {
            if (ee.tag === 5) {
              if (X === null) {
                X = ee;
                try {
                  l = ee.stateNode, F ? (h = l.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (x = ee.stateNode, C = ee.memoizedProps.style, v = C != null && C.hasOwnProperty("display") ? C.display : null, x.style.display = he("display", v));
                } catch (Te) {
                  pt(e, e.return, Te);
                }
              }
            } else if (ee.tag === 6) {
              if (X === null) try {
                ee.stateNode.nodeValue = F ? "" : ee.memoizedProps;
              } catch (Te) {
                pt(e, e.return, Te);
              }
            } else if ((ee.tag !== 22 && ee.tag !== 23 || ee.memoizedState === null || ee === e) && ee.child !== null) {
              ee.child.return = ee, ee = ee.child;
              continue;
            }
            if (ee === e) break e;
            for (; ee.sibling === null; ) {
              if (ee.return === null || ee.return === e) break e;
              X === ee && (X = null), ee = ee.return;
            }
            X === ee && (X = null), ee.sibling.return = ee.return, ee = ee.sibling;
          }
        }
        break;
      case 19:
        kn(t, e), Sn(e), r & 4 && Hd(e);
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
            if (Vd(n)) {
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
            var h = Kd(e);
            jl(e, h, l);
            break;
          case 3:
          case 4:
            var v = r.stateNode.containerInfo, x = Kd(e);
            gl(e, x, v);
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
  function Fp(e, t, n) {
    we = e, Gd(e);
  }
  function Gd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; we !== null; ) {
      var l = we, h = l.child;
      if (l.tag === 22 && r) {
        var v = l.memoizedState !== null || ma;
        if (!v) {
          var x = l.alternate, C = x !== null && x.memoizedState !== null || Dt;
          x = ma;
          var F = Dt;
          if (ma = v, (Dt = C) && !F) for (we = l; we !== null; ) v = we, C = v.child, v.tag === 22 && v.memoizedState !== null ? Jd(l) : C !== null ? (C.return = v, we = C) : Jd(l);
          for (; h !== null; ) we = h, Gd(h), h = h.sibling;
          we = l, ma = x, Dt = F;
        }
        Qd(e);
      } else (l.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = l, we = h) : Qd(e);
    }
  }
  function Qd(e) {
    for (; we !== null; ) {
      var t = we;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Dt || pa(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Dt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : pn(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var h = t.updateQueue;
              h !== null && Yc(t, h, r);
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
                Yc(t, v, n);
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
                  var X = F.memoizedState;
                  if (X !== null) {
                    var ee = X.dehydrated;
                    ee !== null && Rs(ee);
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
        } catch (Y) {
          pt(t, t.return, Y);
        }
      }
      if (t === e) {
        we = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, we = n;
        break;
      }
      we = t.return;
    }
  }
  function Yd(e) {
    for (; we !== null; ) {
      var t = we;
      if (t === e) {
        we = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, we = n;
        break;
      }
      we = t.return;
    }
  }
  function Jd(e) {
    for (; we !== null; ) {
      var t = we;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              pa(4, t);
            } catch (C) {
              pt(t, n, C);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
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
            var v = t.return;
            try {
              yl(t);
            } catch (C) {
              pt(t, v, C);
            }
        }
      } catch (C) {
        pt(t, t.return, C);
      }
      if (t === e) {
        we = null;
        break;
      }
      var x = t.sibling;
      if (x !== null) {
        x.return = t.return, we = x;
        break;
      }
      we = t.return;
    }
  }
  var Dp = Math.ceil, va = z.ReactCurrentDispatcher, xl = z.ReactCurrentOwner, ln = z.ReactCurrentBatchConfig, Qe = 0, Tt = null, jt = null, Rt = 0, en = 0, ls = Zn(0), St = 0, nr = null, bi = 0, ka = 0, wl = 0, ir = null, Qt = null, Sl = 0, us = 1 / 0, In = null, ya = !1, El = null, ri = null, ga = !1, ai = null, ja = 0, sr = 0, Nl = null, xa = -1, wa = 0;
  function Vt() {
    return (Qe & 6) !== 0 ? ht() : xa !== -1 ? xa : xa = ht();
  }
  function oi(e) {
    return (e.mode & 1) === 0 ? 1 : (Qe & 2) !== 0 && Rt !== 0 ? Rt & -Rt : wp.transition !== null ? (wa === 0 && (wa = Ku()), wa) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : qu(e.type)), e);
  }
  function yn(e, t, n, r) {
    if (50 < sr) throw sr = 0, Nl = null, Error(o(185));
    bs(e, n, r), ((Qe & 2) === 0 || e !== Tt) && (e === Tt && ((Qe & 2) === 0 && (ka |= n), St === 4 && li(e, Rt)), Yt(e, r), n === 1 && Qe === 0 && (t.mode & 1) === 0 && (us = ht() + 500, Jr && ti()));
  }
  function Yt(e, t) {
    var n = e.callbackNode;
    wm(e, t);
    var r = Ar(e, e === Tt ? Rt : 0);
    if (r === 0) n !== null && Tr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Tr(n), t === 1) e.tag === 0 ? xp(qd.bind(null, e)) : Ic(qd.bind(null, e)), kp(function() {
        (Qe & 6) === 0 && ti();
      }), n = null;
      else {
        switch (Uu(r)) {
          case 1:
            n = gn;
            break;
          case 4:
            n = R;
            break;
          case 16:
            n = ve;
            break;
          case 536870912:
            n = xt;
            break;
          default:
            n = ve;
        }
        n = ah(n, Xd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Xd(e, t) {
    if (xa = -1, wa = 0, (Qe & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (cs() && e.callbackNode !== n) return null;
    var r = Ar(e, e === Tt ? Rt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Sa(e, r);
    else {
      t = r;
      var l = Qe;
      Qe |= 2;
      var h = eh();
      (Tt !== e || Rt !== t) && (In = null, us = ht() + 500, _i(e, t));
      do
        try {
          Vp();
          break;
        } catch (x) {
          Zd(e, x);
        }
      while (!0);
      Ko(), va.current = h, Qe = l, jt !== null ? t = 0 : (Tt = null, Rt = 0, t = St);
    }
    if (t !== 0) {
      if (t === 2 && (l = so(e), l !== 0 && (r = l, t = Cl(e, l))), t === 1) throw n = nr, _i(e, 0), li(e, r), Yt(e, ht()), n;
      if (t === 6) li(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Bp(l) && (t = Sa(e, r), t === 2 && (h = so(e), h !== 0 && (r = h, t = Cl(e, h))), t === 1)) throw n = nr, _i(e, 0), li(e, r), Yt(e, ht()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ai(e, Qt, In);
            break;
          case 3:
            if (li(e, r), (r & 130023424) === r && (t = Sl + 500 - ht(), 10 < t)) {
              if (Ar(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Vt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Po(Ai.bind(null, e, Qt, In), t);
              break;
            }
            Ai(e, Qt, In);
            break;
          case 4:
            if (li(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var v = 31 - gt(r);
              h = 1 << v, v = t[v], v > l && (l = v), r &= ~h;
            }
            if (r = l, r = ht() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Dp(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Po(Ai.bind(null, e, Qt, In), r);
              break;
            }
            Ai(e, Qt, In);
            break;
          case 5:
            Ai(e, Qt, In);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Yt(e, ht()), e.callbackNode === n ? Xd.bind(null, e) : null;
  }
  function Cl(e, t) {
    var n = ir;
    return e.current.memoizedState.isDehydrated && (_i(e, t).flags |= 256), e = Sa(e, t), e !== 2 && (t = Qt, Qt = n, t !== null && Tl(t)), e;
  }
  function Tl(e) {
    Qt === null ? Qt = e : Qt.push.apply(Qt, e);
  }
  function Bp(e) {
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
  function li(e, t) {
    for (t &= ~wl, t &= ~ka, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - gt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function qd(e) {
    if ((Qe & 6) !== 0) throw Error(o(327));
    cs();
    var t = Ar(e, 0);
    if ((t & 1) === 0) return Yt(e, ht()), null;
    var n = Sa(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = so(e);
      r !== 0 && (t = r, n = Cl(e, r));
    }
    if (n === 1) throw n = nr, _i(e, 0), li(e, t), Yt(e, ht()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ai(e, Qt, In), Yt(e, ht()), null;
  }
  function bl(e, t) {
    var n = Qe;
    Qe |= 1;
    try {
      return e(t);
    } finally {
      Qe = n, Qe === 0 && (us = ht() + 500, Jr && ti());
    }
  }
  function Mi(e) {
    ai !== null && ai.tag === 0 && (Qe & 6) === 0 && cs();
    var t = Qe;
    Qe |= 1;
    var n = ln.transition, r = et;
    try {
      if (ln.transition = null, et = 1, e) return e();
    } finally {
      et = r, ln.transition = n, Qe = t, (Qe & 6) === 0 && ti();
    }
  }
  function Ml() {
    en = ls.current, ct(ls);
  }
  function _i(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, vp(n)), jt !== null) for (n = jt.return; n !== null; ) {
      var r = n;
      switch (Fo(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Qr();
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
    if (Tt = e, jt = e = ui(e.current, null), Rt = en = t, St = 0, nr = null, wl = ka = bi = 0, Qt = ir = null, Ni !== null) {
      for (t = 0; t < Ni.length; t++) if (n = Ni[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, h = n.pending;
        if (h !== null) {
          var v = h.next;
          h.next = l, r.next = v;
        }
        n.pending = r;
      }
      Ni = null;
    }
    return e;
  }
  function Zd(e, t) {
    do {
      var n = jt;
      try {
        if (Ko(), aa.current = ca, oa) {
          for (var r = mt.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          oa = !1;
        }
        if (Ti = 0, Ct = wt = mt = null, Js = !1, Xs = 0, xl.current = null, n === null || n.return === null) {
          St = 1, nr = t, jt = null;
          break;
        }
        e: {
          var h = e, v = n.return, x = n, C = t;
          if (t = Rt, x.flags |= 32768, C !== null && typeof C == "object" && typeof C.then == "function") {
            var F = C, X = x, ee = X.tag;
            if ((X.mode & 1) === 0 && (ee === 0 || ee === 11 || ee === 15)) {
              var Y = X.alternate;
              Y ? (X.updateQueue = Y.updateQueue, X.memoizedState = Y.memoizedState, X.lanes = Y.lanes) : (X.updateQueue = null, X.memoizedState = null);
            }
            var ke = Ed(v);
            if (ke !== null) {
              ke.flags &= -257, Nd(ke, v, x, h, t), ke.mode & 1 && Sd(h, F, t), t = ke, C = F;
              var Ne = t.updateQueue;
              if (Ne === null) {
                var Te = /* @__PURE__ */ new Set();
                Te.add(C), t.updateQueue = Te;
              } else Ne.add(C);
              break e;
            } else {
              if ((t & 1) === 0) {
                Sd(h, F, t), _l();
                break e;
              }
              C = Error(o(426));
            }
          } else if (dt && x.mode & 1) {
            var yt = Ed(v);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), Nd(yt, v, x, h, t), zo(as(C, x));
              break e;
            }
          }
          h = C = as(C, x), St !== 4 && (St = 2), ir === null ? ir = [h] : ir.push(h), h = v;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, t &= -t, h.lanes |= t;
                var P = xd(h, C, t);
                Qc(h, P);
                break e;
              case 1:
                x = C;
                var M = h.type, L = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || L !== null && typeof L.componentDidCatch == "function" && (ri === null || !ri.has(L)))) {
                  h.flags |= 65536, t &= -t, h.lanes |= t;
                  var ie = wd(h, x, t);
                  Qc(h, ie);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        nh(n);
      } catch (be) {
        t = be, jt === n && n !== null && (jt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function eh() {
    var e = va.current;
    return va.current = ca, e === null ? ca : e;
  }
  function _l() {
    (St === 0 || St === 3 || St === 2) && (St = 4), Tt === null || (bi & 268435455) === 0 && (ka & 268435455) === 0 || li(Tt, Rt);
  }
  function Sa(e, t) {
    var n = Qe;
    Qe |= 2;
    var r = eh();
    (Tt !== e || Rt !== t) && (In = null, _i(e, t));
    do
      try {
        zp();
        break;
      } catch (l) {
        Zd(e, l);
      }
    while (!0);
    if (Ko(), Qe = n, va.current = r, jt !== null) throw Error(o(261));
    return Tt = null, Rt = 0, St;
  }
  function zp() {
    for (; jt !== null; ) th(jt);
  }
  function Vp() {
    for (; jt !== null && !br(); ) th(jt);
  }
  function th(e) {
    var t = rh(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? nh(e) : jt = t, xl.current = null;
  }
  function nh(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Lp(n, t, en), n !== null) {
          jt = n;
          return;
        }
      } else {
        if (n = Op(n, t), n !== null) {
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
  function Ai(e, t, n) {
    var r = et, l = ln.transition;
    try {
      ln.transition = null, et = 1, Kp(e, t, n, r);
    } finally {
      ln.transition = l, et = r;
    }
    return null;
  }
  function Kp(e, t, n, r) {
    do
      cs();
    while (ai !== null);
    if ((Qe & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var h = n.lanes | n.childLanes;
    if (Sm(e, h), e === Tt && (jt = Tt = null, Rt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ga || (ga = !0, ah(ve, function() {
      return cs(), null;
    })), h = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || h) {
      h = ln.transition, ln.transition = null;
      var v = et;
      et = 1;
      var x = Qe;
      Qe |= 4, xl.current = null, Ip(e, n), Wd(n, e), up(_o), Lr = !!Mo, _o = Mo = null, e.current = n, Fp(n), io(), Qe = x, et = v, ln.transition = h;
    } else e.current = n;
    if (ga && (ga = !1, ai = e, ja = l), h = e.pendingLanes, h === 0 && (ri = null), Hn(n.stateNode), Yt(e, ht()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (ya) throw ya = !1, e = El, El = null, e;
    return (ja & 1) !== 0 && e.tag !== 0 && cs(), h = e.pendingLanes, (h & 1) !== 0 ? e === Nl ? sr++ : (sr = 0, Nl = e) : sr = 0, ti(), null;
  }
  function cs() {
    if (ai !== null) {
      var e = Uu(ja), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, ai === null) var r = !1;
        else {
          if (e = ai, ai = null, ja = 0, (Qe & 6) !== 0) throw Error(o(331));
          var l = Qe;
          for (Qe |= 4, we = e.current; we !== null; ) {
            var h = we, v = h.child;
            if ((we.flags & 16) !== 0) {
              var x = h.deletions;
              if (x !== null) {
                for (var C = 0; C < x.length; C++) {
                  var F = x[C];
                  for (we = F; we !== null; ) {
                    var X = we;
                    switch (X.tag) {
                      case 0:
                      case 11:
                      case 15:
                        tr(8, X, h);
                    }
                    var ee = X.child;
                    if (ee !== null) ee.return = X, we = ee;
                    else for (; we !== null; ) {
                      X = we;
                      var Y = X.sibling, ke = X.return;
                      if (zd(X), X === F) {
                        we = null;
                        break;
                      }
                      if (Y !== null) {
                        Y.return = ke, we = Y;
                        break;
                      }
                      we = ke;
                    }
                  }
                }
                var Ne = h.alternate;
                if (Ne !== null) {
                  var Te = Ne.child;
                  if (Te !== null) {
                    Ne.child = null;
                    do {
                      var yt = Te.sibling;
                      Te.sibling = null, Te = yt;
                    } while (Te !== null);
                  }
                }
                we = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && v !== null) v.return = h, we = v;
            else e: for (; we !== null; ) {
              if (h = we, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  tr(9, h, h.return);
              }
              var P = h.sibling;
              if (P !== null) {
                P.return = h.return, we = P;
                break e;
              }
              we = h.return;
            }
          }
          var M = e.current;
          for (we = M; we !== null; ) {
            v = we;
            var L = v.child;
            if ((v.subtreeFlags & 2064) !== 0 && L !== null) L.return = v, we = L;
            else e: for (v = M; we !== null; ) {
              if (x = we, (x.flags & 2048) !== 0) try {
                switch (x.tag) {
                  case 0:
                  case 11:
                  case 15:
                    pa(9, x);
                }
              } catch (be) {
                pt(x, x.return, be);
              }
              if (x === v) {
                we = null;
                break e;
              }
              var ie = x.sibling;
              if (ie !== null) {
                ie.return = x.return, we = ie;
                break e;
              }
              we = x.return;
            }
          }
          if (Qe = l, ti(), Nt && typeof Nt.onPostCommitFiberRoot == "function") try {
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
  function ih(e, t, n) {
    t = as(n, t), t = xd(e, t, 1), e = ii(e, t, 1), t = Vt(), e !== null && (bs(e, 1, t), Yt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) ih(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        ih(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ri === null || !ri.has(r))) {
          e = as(n, e), e = wd(t, e, 1), t = ii(t, e, 1), e = Vt(), t !== null && (bs(t, 1, e), Yt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Up(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Vt(), e.pingedLanes |= e.suspendedLanes & n, Tt === e && (Rt & n) === n && (St === 4 || St === 3 && (Rt & 130023424) === Rt && 500 > ht() - Sl ? _i(e, 0) : wl |= n), Yt(e, t);
  }
  function sh(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = _r, _r <<= 1, (_r & 130023424) === 0 && (_r = 4194304)));
    var n = Vt();
    e = Ln(e, t), e !== null && (bs(e, t, n), Yt(e, n));
  }
  function Hp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), sh(e, n);
  }
  function Wp(e, t) {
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
    r !== null && r.delete(t), sh(e, n);
  }
  var rh;
  rh = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Gt = !1, Rp(e, t, n);
      Gt = (e.flags & 131072) !== 0;
    }
    else Gt = !1, dt && (t.flags & 1048576) !== 0 && Fc(t, qr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        fa(e, t), e = t.pendingProps;
        var l = qi(t, $t.current);
        ss(t, n), l = el(null, t, r, e, l, n);
        var h = tl();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Wt(r) ? (h = !0, Yr(t)) : h = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Go(t), l.updater = da, t.stateNode = l, l._reactInternals = t, ol(t, r, e, n), t = dl(null, t, r, !0, h, n)) : (t.tag = 0, dt && h && Io(t), zt(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (fa(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Qp(r), e = pn(r, e), l) {
            case 0:
              t = cl(null, t, r, e, n);
              break e;
            case 1:
              t = Ad(null, t, r, e, n);
              break e;
            case 11:
              t = Cd(null, t, r, e, n);
              break e;
            case 14:
              t = Td(null, t, r, pn(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : pn(r, l), Ad(e, t, r, l, n);
      case 3:
        e: {
          if (Pd(t), e === null) throw Error(o(387));
          r = t.pendingProps, h = t.memoizedState, l = h.element, Gc(e, t), sa(t, r, null, n);
          var v = t.memoizedState;
          if (r = v.element, h.isDehydrated) if (h = { element: r, isDehydrated: !1, cache: v.cache, pendingSuspenseBoundaries: v.pendingSuspenseBoundaries, transitions: v.transitions }, t.updateQueue.baseState = h, t.memoizedState = h, t.flags & 256) {
            l = as(Error(o(423)), t), t = Rd(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = as(Error(o(424)), t), t = Rd(e, t, r, n, l);
            break e;
          } else for (Zt = qn(t.stateNode.containerInfo.firstChild), qt = t, dt = !0, mn = null, n = Hc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return Jc(t), e === null && Bo(t), r = t.type, l = t.pendingProps, h = e !== null ? e.memoizedProps : null, v = l.children, Ao(r, l) ? v = null : h !== null && Ao(r, h) && (t.flags |= 32), _d(e, t), zt(e, t, v, n), t.child;
      case 6:
        return e === null && Bo(t), null;
      case 13:
        return Ld(e, t, n);
      case 4:
        return Qo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ns(t, null, r, n) : zt(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : pn(r, l), Cd(e, t, r, l, n);
      case 7:
        return zt(e, t, t.pendingProps, n), t.child;
      case 8:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, h = t.memoizedProps, v = l.value, ot(ta, r._currentValue), r._currentValue = v, h !== null) if (fn(h.value, v)) {
            if (h.children === l.children && !Ht.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (h = t.child, h !== null && (h.return = t); h !== null; ) {
            var x = h.dependencies;
            if (x !== null) {
              v = h.child;
              for (var C = x.firstContext; C !== null; ) {
                if (C.context === r) {
                  if (h.tag === 1) {
                    C = On(-1, n & -n), C.tag = 2;
                    var F = h.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var X = F.pending;
                      X === null ? C.next = C : (C.next = X.next, X.next = C), F.pending = C;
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
        return r = t.type, l = pn(r, t.pendingProps), l = pn(r.type, l), Td(e, t, r, l, n);
      case 15:
        return bd(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : pn(r, l), fa(e, t), t.tag = 1, Wt(r) ? (e = !0, Yr(t)) : e = !1, ss(t, n), gd(t, r, l), ol(t, r, l, n), dl(null, t, r, !0, e, n);
      case 19:
        return $d(e, t, n);
      case 22:
        return Md(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function ah(e, t) {
    return At(e, t);
  }
  function Gp(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, r) {
    return new Gp(e, t, n, r);
  }
  function Al(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Qp(e) {
    if (typeof e == "function") return Al(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === V) return 11;
      if (e === H) return 14;
    }
    return 2;
  }
  function ui(e, t) {
    var n = e.alternate;
    return n === null ? (n = un(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ea(e, t, n, r, l, h) {
    var v = 2;
    if (r = e, typeof e == "function") Al(e) && (v = 1);
    else if (typeof e == "string") v = 5;
    else e: switch (e) {
      case O:
        return Pi(n.children, l, h, t);
      case A:
        v = 8, l |= 8;
        break;
      case U:
        return e = un(12, n, t, l | 2), e.elementType = U, e.lanes = h, e;
      case W:
        return e = un(13, n, t, l), e.elementType = W, e.lanes = h, e;
      case ne:
        return e = un(19, n, t, l), e.elementType = ne, e.lanes = h, e;
      case de:
        return Na(n, l, h, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Q:
            v = 10;
            break e;
          case pe:
            v = 9;
            break e;
          case V:
            v = 11;
            break e;
          case H:
            v = 14;
            break e;
          case oe:
            v = 16, r = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = un(v, n, t, l), t.elementType = e, t.type = r, t.lanes = h, t;
  }
  function Pi(e, t, n, r) {
    return e = un(7, e, r, t), e.lanes = n, e;
  }
  function Na(e, t, n, r) {
    return e = un(22, e, r, t), e.elementType = de, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Pl(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function Rl(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Yp(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ro(0), this.expirationTimes = ro(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ro(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Ll(e, t, n, r, l, h, v, x, C) {
    return e = new Yp(e, t, n, x, C), t === 1 ? (t = 1, h === !0 && (t |= 8)) : t = 0, h = un(3, null, null, t), e.current = h, h.stateNode = e, h.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Go(h), e;
  }
  function Jp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Z, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function oh(e) {
    if (!e) return ei;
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
      if (Wt(n)) return Oc(e, n, t);
    }
    return t;
  }
  function lh(e, t, n, r, l, h, v, x, C) {
    return e = Ll(n, r, !0, e, l, h, v, x, C), e.context = oh(null), n = e.current, r = Vt(), l = oi(n), h = On(r, l), h.callback = t ?? null, ii(n, h, l), e.current.lanes = l, bs(e, l, r), Yt(e, r), e;
  }
  function Ca(e, t, n, r) {
    var l = t.current, h = Vt(), v = oi(l);
    return n = oh(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(h, v), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ii(l, t, v), e !== null && (yn(e, l, v, h), ia(e, l, v)), v;
  }
  function Ta(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function uh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ol(e, t) {
    uh(e, t), (e = e.alternate) && uh(e, t);
  }
  function Xp() {
    return null;
  }
  var ch = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function $l(e) {
    this._internalRoot = e;
  }
  ba.prototype.render = $l.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Ca(e, t, null, null);
  }, ba.prototype.unmount = $l.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Mi(function() {
        Ca(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function ba(e) {
    this._internalRoot = e;
  }
  ba.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Gu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Yn.length && t !== 0 && t < Yn[n].priority; n++) ;
      Yn.splice(n, 0, e), n === 0 && Ju(e);
    }
  };
  function Il(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ma(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function dh() {
  }
  function qp(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var h = r;
        r = function() {
          var F = Ta(v);
          h.call(F);
        };
      }
      var v = lh(t, r, e, 0, null, !1, !1, "", dh);
      return e._reactRootContainer = v, e[_n] = v.current, Vs(e.nodeType === 8 ? e.parentNode : e), Mi(), v;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var x = r;
      r = function() {
        var F = Ta(C);
        x.call(F);
      };
    }
    var C = Ll(e, 0, !1, null, null, !1, !1, "", dh);
    return e._reactRootContainer = C, e[_n] = C.current, Vs(e.nodeType === 8 ? e.parentNode : e), Mi(function() {
      Ca(t, C, n, r);
    }), C;
  }
  function _a(e, t, n, r, l) {
    var h = n._reactRootContainer;
    if (h) {
      var v = h;
      if (typeof l == "function") {
        var x = l;
        l = function() {
          var C = Ta(v);
          x.call(C);
        };
      }
      Ca(t, v, e, l);
    } else v = qp(n, t, e, l, r);
    return Ta(v);
  }
  Hu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Ts(t.pendingLanes);
          n !== 0 && (ao(t, n | 1), Yt(t, ht()), (Qe & 6) === 0 && (us = ht() + 500, ti()));
        }
        break;
      case 13:
        Mi(function() {
          var r = Ln(e, 1);
          if (r !== null) {
            var l = Vt();
            yn(r, e, 1, l);
          }
        }), Ol(e, 1);
    }
  }, oo = function(e) {
    if (e.tag === 13) {
      var t = Ln(e, 134217728);
      if (t !== null) {
        var n = Vt();
        yn(t, e, 134217728, n);
      }
      Ol(e, 134217728);
    }
  }, Wu = function(e) {
    if (e.tag === 13) {
      var t = oi(e), n = Ln(e, t);
      if (n !== null) {
        var r = Vt();
        yn(n, e, t, r);
      }
      Ol(e, t);
    }
  }, Gu = function() {
    return et;
  }, Qu = function(e, t) {
    var n = et;
    try {
      return et = e, t();
    } finally {
      et = n;
    }
  }, Tn = function(e, t, n) {
    switch (t) {
      case "input":
        if (Ee(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Gr(r);
              if (!l) throw Error(o(90));
              ue(r), Ee(r, l);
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
  }, wr = bl, Es = Mi;
  var Zp = { usingClientEntryPoint: !1, Events: [Hs, Ji, Gr, ki, Ss, bl] }, rr = { findFiberByHostInstance: xi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, ev = { bundleType: rr.bundleType, version: rr.version, rendererPackageName: rr.rendererPackageName, rendererConfig: rr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: z.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Nr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: rr.findFiberByHostInstance || Xp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Aa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Aa.isDisabled && Aa.supportsFiber) try {
      st = Aa.inject(ev), Nt = Aa;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Zp, Jt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Il(t)) throw Error(o(200));
    return Jp(e, t, null, n);
  }, Jt.createRoot = function(e, t) {
    if (!Il(e)) throw Error(o(299));
    var n = !1, r = "", l = ch;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Ll(e, 1, !1, null, null, n, !1, r, l), e[_n] = t.current, Vs(e.nodeType === 8 ? e.parentNode : e), new $l(t);
  }, Jt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Nr(t), e = e === null ? null : e.stateNode, e;
  }, Jt.flushSync = function(e) {
    return Mi(e);
  }, Jt.hydrate = function(e, t, n) {
    if (!Ma(t)) throw Error(o(200));
    return _a(null, e, t, !0, n);
  }, Jt.hydrateRoot = function(e, t, n) {
    if (!Il(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, l = !1, h = "", v = ch;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (h = n.identifierPrefix), n.onRecoverableError !== void 0 && (v = n.onRecoverableError)), t = lh(t, null, e, 1, n ?? null, l, !1, h, v), e[_n] = t.current, Vs(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new ba(t);
  }, Jt.render = function(e, t, n) {
    if (!Ma(t)) throw Error(o(200));
    return _a(null, e, t, !1, n);
  }, Jt.unmountComponentAtNode = function(e) {
    if (!Ma(e)) throw Error(o(40));
    return e._reactRootContainer ? (Mi(function() {
      _a(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Jt.unstable_batchedUpdates = bl, Jt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ma(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return _a(e, t, n, !1, r);
  }, Jt.version = "18.3.1-next-f1338f8080-20240426", Jt;
}
var gh;
function uv() {
  if (gh) return Bl.exports;
  gh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), Bl.exports = lv(), Bl.exports;
}
var jh;
function cv() {
  if (jh) return Pa;
  jh = 1;
  var s = uv();
  return Pa.createRoot = s.createRoot, Pa.hydrateRoot = s.hydrateRoot, Pa;
}
var dv = cv();
const hv = (() => {
  const s = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), d = { pentatonic: 15, "3nps": 17 }, m = 7, f = [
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
  }, b = 0, E = w.rail, S = 42, $ = 54, D = 34, K = 11, z = (b + E) / 2, B = S + (u.length - 1) * D + 30, Z = (se) => E + se * $, O = (se) => se === 0 ? z : Z(se) - $ / 2, A = (se) => S + se * D;
  let U = 0;
  function Q({ count: se, cell: le, row: ue, firstY: Se, dimmed: Ae = [] }) {
    const ge = w.rail, je = ge + se * le, Ee = Se - ue * 0.46, $e = Se + ue * 5.46, Pe = (Fe) => ge + (Fe - 0.5) * le, Be = "neck-" + ++U;
    let Ge = `<defs><linearGradient id="${Be}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${w.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Be}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${w.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${ge}" y="${Ee}" width="${se * le}" height="${$e - Ee}" rx="3" fill="url(#${Be}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Fe = 1; Fe <= se; Fe++) {
      const Je = ge + Fe * le, rt = Fe % 12 === 0;
      Ge += `<text x="${Pe(Fe)}" y="${Ee - 10}" fill="${rt ? "#e7c78e" : "#afc1c9"}" font-size="${rt ? 13 : 12}" font-weight="${rt ? 750 : 550}" text-anchor="middle">${Fe}</text>
        <line x1="${Je}" y1="${Ee}" x2="${Je}" y2="${$e}" stroke="${w.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ge += `<rect x="${ge}" y="${Ee}" width="4" height="${$e - Ee}" rx="1.5" fill="url(#${Be}-nut)"/>`;
    for (const Fe of w.markers.filter((Je) => Je <= se))
      for (const Je of Fe % 12 ? [2.5] : [1.5, 3.5])
        Ge += `<circle cx="${Pe(Fe)}" cy="${Se + Je * ue}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Fe, Je) => {
      const rt = Se + Je * ue;
      Ge += `<line x1="${ge}" x2="${je}" y1="${rt}" y2="${rt}" stroke="${w.string}" stroke-width="${1 + Je * 0.32}" opacity="${Ae[Je] ? ".35" : 0.49 + Je * 0.06}"/>`;
    }), Ge;
  }
  function pe(se, le, ue) {
    const Se = i.indexOf(s[se][0]) + Number(ue.slice(-1)) - 1, Ae = Se % i.length, ge = o[Ae] + 12 * Math.floor(Se / i.length), je = se + le - ge;
    return i[Ae] + (je < 0 ? "♭" : "♯").repeat(Math.abs(je));
  }
  function V(se) {
    return [...se.base, ...se.add].sort((le, ue) => le[0] - ue[0]);
  }
  function W(se, le, ue) {
    const Se = le + (ue ? 1 : 0), Ae = f[Se % f.length], ge = Math.min(...Ae.map(([Be]) => Be)), je = Math.max(...Ae.map(([, Be]) => Be));
    let Pe = (se - c % 12 + 12) % 12 - (ue ? 8 : 5) + 12 * Math.floor(Se / f.length);
    return ge + Pe < 0 && (Pe += 12), je + Pe > d.pentatonic && (Pe -= 12), {
      strings: Ae.map((Be) => Be.map((Ge) => Ge + Pe)),
      start: ge + Pe,
      end: je + Pe
    };
  }
  function ne(se, le, ue) {
    const Se = ue[le], Ae = (se + Se - c % 12 + 12) % 12, ge = c + Ae - Se, je = u.map((Ee, $e) => {
      const Pe = le + (u.length - 1 - $e) * 3;
      return [Pe, Pe + 1, Pe + 2].map((Be) => {
        const Ge = Math.floor(Be / ue.length), Fe = ue[Be % ue.length];
        return ge + Fe + 12 * Ge - Ee;
      });
    });
    return {
      strings: je,
      start: Math.min(...je.map((Ee) => Ee[0])),
      end: Math.max(...je.map((Ee) => Ee.at(-1)))
    };
  }
  function H(se, le) {
    const ue = [], Se = Math.ceil(-se.end / 12) * 12;
    for (let ge = Se; se.start + ge <= le; ge += 12) {
      const je = se.strings.map(($e) => $e.map((Pe) => Pe + ge).filter((Pe) => Pe >= 0 && Pe <= le)), Ee = je.flat();
      ue.push({
        strings: je,
        start: Math.min(...Ee),
        end: Math.max(...Ee),
        partial: se.start + ge < 0 || se.end + ge > le
      });
    }
    const Ae = ue.filter((ge) => !ge.partial);
    return Ae.length ? Ae : ue;
  }
  function oe(se) {
    return V(se).length === m;
  }
  function de(se, le, ue) {
    const Se = oe(le);
    se.querySelector('[value="3nps"]').disabled = !Se, se.value = Se ? ue ?? "3nps" : "pentatonic";
  }
  function J(se, le, ue, Se, Ae) {
    const ge = V(le).map(([je]) => je);
    return Se.map((je) => {
      const Ee = je - 1, $e = ue === "3nps" ? ne(se, Ee, ge) : W(se, Ee, le.base === g), Pe = Ae === void 0 ? [$e] : H($e, Ae);
      return { number: je, positions: Pe };
    });
  }
  function ce(se, le) {
    const ue = se.getBoundingClientRect(), Se = se.querySelectorAll(le);
    let Ae = 1 / 0;
    Se.forEach((ge) => {
      const je = ge.getBoundingClientRect();
      let Ee = 0;
      je.left < ue.left ? Ee = je.left - ue.left - 8 : je.right > ue.right && (Ee = je.right - ue.right + 8), Math.abs(Ee) < Math.abs(Ae) && (Ae = Ee);
    }), Number.isFinite(Ae) && (se.scrollLeft += Ae);
  }
  function q(se, le = !1) {
    const ue = se === "3nps" ? m : f.length;
    return Array.from({ length: ue }, (Se, Ae) => {
      const ge = Ae + 1;
      return '<label class="box-toggle" data-box="' + ge + '"><input type="checkbox" value="' + ge + '"' + (le && Ae === 0 ? " checked" : "") + "> Boksi " + ge + "</label>";
    }).join("");
  }
  function T(se, le) {
    const ue = V(le), Se = new Map(ue.map(([ge, je]) => [ge, pe(se, ge, je)])), Ae = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return ue.flatMap(([ge, je]) => Ae.flatMap(({ suffix: Ee, base: $e }) => {
      const Pe = $e.map(([Be]) => Se.get((ge + Be) % 12));
      return Pe.every(Boolean) ? {
        root: (se + ge) % 12,
        degree: Number(String(je).replace(/\D/g, "")),
        name: Pe[0] + Ee,
        notes: Pe,
        base: $e,
        add: []
      } : [];
    }));
  }
  function N(se, le) {
    const ue = se.base.map(([ge]) => (se.root + ge) % 12), Se = u.map((ge) => {
      const je = [];
      for (let Ee = 0; Ee <= le; Ee++) {
        const $e = (ge + Ee) % 12;
        ue.includes($e) && je.push({ fret: Ee, pitch: $e });
      }
      return je;
    }), Ae = [];
    for (let ge = 0; ge <= Se.length - 3; ge++)
      for (const je of Se[ge])
        for (const Ee of Se[ge + 1])
          if (je.pitch !== Ee.pitch)
            for (const $e of Se[ge + 2]) {
              if ($e.pitch === je.pitch || $e.pitch === Ee.pitch) continue;
              const Pe = [je.fret, Ee.fret, $e.fret], Be = Math.min(...Pe), Ge = Math.max(...Pe);
              if (Ge - Be > 3) continue;
              const Fe = Array(u.length).fill(null);
              Fe.splice(ge, 3, ...Pe), Ae.push({ strings: Fe, low: Be, high: Ge });
            }
    return Ae.sort((ge, je) => ge.high - je.high || ge.low - je.low);
  }
  const te = {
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
  }, ye = [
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
  function _e(se, le) {
    const ue = te[se + ":" + le];
    if (ue) return { frets: ue, barre: null };
    let Se = null;
    return ye.forEach(({ string: Ae, openPC: ge, shapes: je }) => {
      const Ee = je[le];
      if (!Ee) return;
      let $e = (se - ge + 12) % 12;
      if ($e + Math.min(...Ee.filter((Ge) => Ge !== null)) < 0 && ($e += 12), Se && Se.fret <= $e) return;
      const Pe = Ee.map((Ge) => Ge === null ? null : $e + Ge), Be = $e > 0 && Ee.at(-1) === 0 ? { fret: $e, from: Ae, to: Ee.length - 1 } : null;
      Se = { fret: $e, frets: Pe, barre: Be };
    }), Se && { frets: Se.frets, barre: Se.barre };
  }
  function G(se, { frets: le, barre: ue }, Se) {
    const Pe = [...u].reverse(), Be = le.filter((Ve) => Ve > 0), Fe = !Be.length || Math.max(...Be) <= 4 && (le.includes(0) || Math.min(...Be) === 1) ? 1 : Math.min(...Be), Je = (Ve) => 24 + Ve * 14, rt = (Ve) => 30 + (Ve - Fe) * 18 + 18 / 2, Ot = 102;
    let at = '<svg class="chord-svg" viewBox="0 0 108 ' + (Ot + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + Se + "-ote paksusta kielestä ohueen: " + le.map((Ve) => Ve ?? "x").join(" ") + '">';
    for (let Ve = 0; Ve <= 4; Ve++)
      at += '<line class="' + (Ve === 0 && Fe === 1 ? "nut" : "fret") + '" x1="' + Je(0) + '" y1="' + (30 + Ve * 18) + '" x2="' + Je(5) + '" y2="' + (30 + Ve * 18) + '"/>';
    return le.forEach((Ve, nt) => {
      at += '<line class="string" x1="' + Je(nt) + '" y1="30" x2="' + Je(nt) + '" y2="' + Ot + '"/>';
    }), Fe > 1 && (at += '<text class="fret-label" x="15" y="' + (rt(Fe) + 4) + '">' + Fe + "</text>"), ue && (at += '<rect class="barre" x="' + (Je(ue.from) - 6.5) + '" y="' + (rt(ue.fret) - 6.5) + '" width="' + ((ue.to - ue.from) * 14 + 13) + '" height="13" rx="6.5"/>'), le.forEach((Ve, nt) => {
      if (Ve === null) {
        at += '<text class="marker" x="' + Je(nt) + '" y="22">×</text>';
        return;
      }
      const _t = (Pe[nt] + Ve) % 12 === se;
      if (Ve === 0) {
        at += '<circle class="open' + (_t ? " root-open" : "") + '" cx="' + Je(nt) + '" cy="18" r="4.5"/>';
        return;
      }
      ue && Ve === ue.fret && nt >= ue.from && nt <= ue.to && !_t || (at += '<circle class="' + (_t ? "root" : "tone") + '" cx="' + Je(nt) + '" cy="' + rt(Ve) + '" r="6.5"/>');
    }), at + "</svg>";
  }
  function re(se, le) {
    const ue = new URLSearchParams(location.search), Se = s.indexOf(ue.get("toonikka")), Ae = ue.get("asteikko");
    return {
      rootPC: Se === -1 ? se : Se,
      scaleId: Object.hasOwn(j, Ae) ? Ae : le
    };
  }
  function Me(se, le, ue) {
    return se + "?" + new URLSearchParams({ toonikka: s[le], asteikko: ue });
  }
  function De(se, le, ue, {
    boxes: Se = [],
    onlyBoxNotes: Ae = !1,
    automatic: ge = !0,
    focusDegree: je = "",
    grip: Ee = null,
    barre: $e = null,
    label: Pe = s[se] + " " + le.name,
    notes: Be = null,
    targets: Ge = !1,
    muteFret: Fe = null
  } = {}) {
    const rt = Z(ue) + 2, Ot = ge ? 680 : Math.ceil(rt * 0.64), at = Se.flatMap((he) => he.positions), Ve = {};
    le.base.forEach(([he, me]) => Ve[(se + he) % 12] = { deg: me, added: !1 }), le.add.forEach(([he, me]) => Ve[(se + he) % 12] = { deg: me, added: !0 });
    const nt = u.map((he, me) => !!Ee && Ee[me] === null), _t = !!Ee && Fe !== null, I = y.filter((he, me) => nt[me]).reverse(), fe = Pe + ". " + ue + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (I.length ? " Soittamatta jäävät kielet: " + I.join(", ") + "." : "");
    let ae = '<svg viewBox="0 0 ' + rt + " " + B + '" style="min-width:' + Ot + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ge ? "group" : "img") + '" aria-label="' + fe + '">';
    if (ae += Q({
      count: ue,
      cell: $,
      row: D,
      firstY: S,
      dimmed: nt.map((he) => he && !_t)
    }), Se.forEach(({ number: he, positions: me }) => {
      me.forEach((xe) => {
        const Oe = xe.partial ? "box-highlight box-partial" : "box-highlight";
        ae += '<g class="' + Oe + '" data-box="' + he + '" aria-hidden="true">';
        const tt = xe.strings.find((Et) => Et.length), vt = (O(tt[0]) + O(tt.at(-1))) / 2;
        ae += '<text class="box-number" x="' + vt + '" y="' + (B - 2) + '">' + he + "</text>", xe.strings.forEach((Et, Tn) => {
          if (!Et.length) return;
          const nn = O(Et[0]) - 16, Bt = O(Et.at(-1)) - O(Et[0]) + 32;
          ae += '<rect class="box-band" x="' + nn + '" y="' + (A(Tn) - 14) + '" width="' + Bt + '" height="28" rx="14"/>';
        }), ae += "</g>";
      });
    }), u.forEach((he, me) => {
      const xe = A(me);
      nt[me] && !_t ? ae += '<text class="muted-mark" x="' + z + '" y="' + (xe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : nt[me] && Fe === 0 || (ae += '<line x1="' + (b + 4) + '" y1="' + xe + '" x2="' + (E - 4) + '" y2="' + xe + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), ae += '<text x="7" y="' + (xe + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[me] + "</text>";
    }), Ee && $e && $e.fret >= 1 && $e.fret <= ue) {
      const he = A($e.from), me = A($e.to), xe = Math.min(he, me) - 6, Oe = Math.max(he, me) + 6;
      ae += '<rect class="barre-indicator" x="' + (O($e.fret) - 7) + '" y="' + xe + '" width="14" height="' + (Oe - xe) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ge && (ae += '<g class="fret-targets">', u.forEach((he, me) => {
      for (let xe = 0; xe <= ue; xe++) {
        const Oe = xe ? y[me] + "-kieli, " + xe + ". nauha" : "vapaa " + y[me] + "-kieli", tt = xe ? $ : E;
        ae += '<rect class="fret-target" role="button" tabindex="0" data-string="' + me + '" data-fret="' + xe + '" data-midi="' + (he + xe) + '" aria-label="' + Oe + '" x="' + (O(xe) - tt / 2) + '" y="' + (A(me) - D / 2) + '" width="' + tt + '" height="' + D + '" fill="transparent"/>';
      }
    }), ae += "</g>"), (Be ?? []).forEach(({ string: he, fret: me, label: xe, kind: Oe }) => {
      ae += '<g class="octave-note octave-' + Oe + '">', ae += '<circle cx="' + O(me) + '" cy="' + A(he) + '" r="' + K + '"/>', ae += '<text x="' + O(me) + '" y="' + (A(he) + 3.5) + '" font-size="' + (xe.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + xe + "</text>", ae += "</g>";
    }), Ee && (ae += '<g class="grip-notes">'), (Be ? [] : u).forEach((he, me) => {
      for (let xe = 0; xe <= ue; xe++) {
        const Oe = (he + xe) % 12;
        if (!(Oe in Ve) || Ee && Ee[me] !== xe || Ae && !at.some(({ strings: Bt }) => {
          const bn = Bt[me];
          return bn.length > 0 && xe >= bn[0] && xe <= bn.at(-1);
        })) continue;
        const tt = Ve[Oe], vt = tt.deg === "1", Et = tt.added ? "#f0a13c" : vt ? "#4b2fd6" : "#6d4aff", Tn = tt.added ? "#1a1430" : "#fff";
        tt.deg === je && (ae += '<circle class="focus-note" cx="' + O(xe) + '" cy="' + A(me) + '" r="14.5"/>');
        const nn = Ee ? ' data-string="' + (me + 1) + '" data-fret="' + xe + '" data-degree="' + tt.deg + '"' : "";
        ae += "<circle" + nn + ' cx="' + O(xe) + '" cy="' + A(me) + '" r="' + K + '" fill="' + Et + '" stroke="' + (vt ? "#fff" : "#1a1430") + '" stroke-width="' + (vt ? 2.5 : 1) + '"/>', ae += '<text x="' + O(xe) + '" y="' + (A(me) + 3.5) + '" font-size="' + (tt.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Tn + '" text-anchor="middle">' + tt.deg + "</text>";
      }
    }), Ee && (ae += "</g>"), _t && nt.forEach((he, me) => {
      if (!he) return;
      const xe = O(Fe), Oe = A(me);
      ae += '<g class="muted-mark grip-mute" data-string="' + (me + 1) + '" data-fret="' + Fe + '">', ae += '<circle cx="' + xe + '" cy="' + Oe + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', ae += '<text x="' + xe + '" y="' + (Oe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', ae += "</g>";
    }), ae += "</svg>", ae;
  }
  return {
    neckStyle: w,
    neckSurface: Q,
    STRING_NAMES: k,
    CHROM: s,
    OPEN_PITCHES: u,
    PENT_MAJ: g,
    SCALES: j,
    noteName: pe,
    scaleNotes: V,
    scaleTriads: T,
    triadGrips: N,
    chordGrip: _e,
    renderChordDiagram: G,
    selectionFromURL: re,
    selectionHref: Me,
    renderBoard: De,
    BOX_FRETS: d,
    supportsThreeNoteBoxes: oe,
    syncBoxSystem: de,
    fingeringBoxes: J,
    boxOptions: q,
    revealPositions: ce
  };
})();
globalThis.MusicMapFretboard = hv;
function Kl(s) {
  return 440 * Math.pow(2, (s - 69) / 12);
}
function fv(s) {
  return 69 + 12 * Math.log2(s / 440);
}
function mv(s) {
  const i = fv(s), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ke = globalThis.MusicMapFretboard, Ye = (s) => (s % 12 + 12) % 12, pv = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], vv = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (s, i = !1, o = !1) => (i ? vv : pv)[Ye(s)] + (o ? Math.floor(s / 12) - 1 : ""), fi = (s) => Ke.CHROM[Ye(s)], hr = (s, i, o) => Ke.noteName(Ye(s), i, o);
function kv(s, i) {
  const o = Math.floor(s / 12) - 1;
  return i[0] === "B" && Ye(s) < 2 ? o - 1 : i[0] === "C" && Ye(s) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], Pu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], vf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], yv = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Ii = (s) => s === 0 ? "vapaa kieli" : `${s}. nauha`, We = (s, i) => ({ string: s, fret: i, midi: Ke.OPEN_PITCHES[s] + i });
function xs(s, i, o) {
  return [...s].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (c, d) => We(u, i + d)));
}
const Ze = (s) => `${s.string}:${s.fret}`, $i = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, kf = (s, i) => i === "maj" ? `${fi(s)}-duurisointu` : i === "min" ? `${fi(s)}-mollisointu` : `${fi(s)}7-sointu`, fr = [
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
], xh = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function yf(s, i) {
  const o = xh[i] ?? xh.E, u = Ye(s - o.root);
  return o.frets.flatMap((c, d) => c === null ? [] : [We(d, c + u)]);
}
const uu = "writes", gf = "writeRevision", jf = "writeId", mi = 2e3, gv = 5e3, Ru = 2e3;
let Ri;
function yr() {
  if (Ri) return Ri;
  const s = new Promise((i, o) => {
    let u = !0;
    const c = () => {
      u = !1, clearTimeout(m);
    }, d = (k) => {
      c(), o(new Error(k));
    }, m = setTimeout(() => d("Selaintietokanta ei vastannut."), mi), f = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      k.onupgradeneeded = (y) => {
        u ? y.oldVersion === 0 && k.result.createObjectStore(uu) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const y = k.result;
        if (!u) {
          y.close();
          return;
        }
        c(), y.onversionchange = y.onclose = () => {
          y.close(), Ri === s && (Ri = void 0);
        }, i(y);
      }, k.onerror = k.onblocked = f;
    } catch {
      f();
    }
  });
  return Ri = s, s.catch(() => {
    Ri === s && (Ri = void 0);
  }), s;
}
const jv = new Uint32Array([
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
function zn(s) {
  const i = new TextEncoder().encode(s), o = i.length + 9 + 63 >>> 6, u = new Uint32Array(o * 16);
  for (let f = 0; f < i.length; f++) u[f >>> 2] |= i[f] << 24 - (f & 3) * 8;
  u[i.length >>> 2] |= 128 << 24 - (i.length & 3) * 8;
  const c = i.length * 8;
  u[o * 16 - 1] = c >>> 0, u[o * 16 - 2] = Math.floor(c / 4294967296);
  const d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), m = new Uint32Array(64);
  for (let f = 0; f < o; f++) {
    for (let S = 0; S < 16; S++) m[S] = u[f * 16 + S];
    for (let S = 16; S < 64; S++) {
      const $ = m[S - 15], D = m[S - 2];
      m[S] = m[S - 16] + (($ >>> 7 | $ << 25) ^ ($ >>> 18 | $ << 14) ^ $ >>> 3) + m[S - 7] + ((D >>> 17 | D << 15) ^ (D >>> 19 | D << 13) ^ D >>> 10);
    }
    let k = d[0], y = d[1], p = d[2], g = d[3], j = d[4], w = d[5], b = d[6], E = d[7];
    for (let S = 0; S < 64; S++) {
      const $ = E + ((j >>> 6 | j << 26) ^ (j >>> 11 | j << 21) ^ (j >>> 25 | j << 7)) + (j & w ^ ~j & b) + jv[S] + m[S] | 0, D = ((k >>> 2 | k << 30) ^ (k >>> 13 | k << 19) ^ (k >>> 22 | k << 10)) + (k & y ^ k & p ^ y & p) | 0;
      E = b, b = w, w = j, j = g + $ | 0, g = p, p = y, y = k, k = $ + D | 0;
    }
    d[0] += k, d[1] += y, d[2] += p, d[3] += g, d[4] += j, d[5] += w, d[6] += b, d[7] += E;
  }
  return Array.from(d, (f) => f.toString(16).padStart(8, "0")).join("");
}
function ms(s) {
  try {
    const i = JSON.parse(s ?? "null"), o = i?.[gf];
    return {
      version: i?.version,
      id: i?.[jf],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function xv(s, i, o) {
  return i === void 0 ? s : { ...s, [gf]: i, [jf]: o };
}
function wv(s) {
  return s ? "revision" in s ? { last: { ...s, version: ms(s.raw ?? null).version } } : s : {};
}
function Ia(s, i) {
  return s.revision === i.revision && s.id === i.id;
}
class xf extends Error {
}
function Cn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Xa(s, i, o, u) {
  return new Promise((c, d) => {
    const m = o - Date.now();
    if (m <= 0) {
      d(Cn());
      return;
    }
    const f = s.transaction(uu, "readwrite", { durability: "strict" });
    let k = !0, y;
    const p = () => {
      k = !1, clearTimeout(j);
    }, g = (w) => {
      if (k) {
        p();
        try {
          f.abort();
        } catch {
        }
        d(w);
      }
    }, j = setTimeout(() => g(Cn()), m);
    f.oncomplete = () => {
      k && (p(), c(y));
    }, f.onabort = () => {
      k && (p(), d(f.error ?? Cn()));
    };
    try {
      const w = f.objectStore(uu), b = w.get(i);
      b.onsuccess = () => {
        if (k) {
          if (Date.now() >= o) {
            g(Cn());
            return;
          }
          try {
            y = u(wv(b.result), w);
          } catch (E) {
            g(E);
          }
        }
      };
    } catch (w) {
      g(w);
    }
  });
}
function Lu(s, i) {
  if (s === null) return "tyhja";
  let o;
  try {
    o = JSON.parse(s);
  } catch {
    return "rikkinainen";
  }
  return !o || typeof o != "object" || Array.isArray(o) ? "rikkinainen" : i ? i.includes(o.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function Sv(s, i) {
  const o = new Set((s.known ?? []).map((c) => c.digest)), u = s.confirmed?.predecessor;
  return u && o.add(u), i !== void 0 && o.add(zn(i)), o;
}
function cu(s, i, o, u, c) {
  if (o === i) return { kind: "ajantasainen" };
  if (o === null) return { kind: "puuttuu" };
  const d = zn(o);
  if (Sv(s, c).has(d)) return { kind: "vanhempi", digest: d };
  const m = s.kept?.find((k) => k.digest === d);
  if (m) return { kind: m.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: d };
  const f = Lu(o, u);
  return { kind: f === "tunnettu" ? "eriava" : f === "tyhja" ? "puuttuu" : f, digest: d };
}
const du = (s) => s === "eriava" || s === "tuntematon" || s === "rikkinainen";
function Fa(s, i, o, u, c) {
  const d = s ?? [];
  return d.some((m) => m.digest === o) ? d : [...d, { digest: o, raw: i, reason: u, at: Date.now(), revision: c }].slice(-3);
}
function Ul(s, ...i) {
  let o = s ?? [];
  for (const u of i)
    u && !o.some((c) => c.digest === u.digest) && (o = [...o, u]);
  return o.slice(-16);
}
function hu(s, i, o, u) {
  const c = {
    raw: o,
    mirrored: i === "ajantasainen",
    mirror: i,
    kept: (s.kept ?? []).map(({ digest: d, reason: m, at: f, raw: k }) => ({ digest: d, reason: m, at: f, bytes: k.length }))
  };
  return s.ambiguous && (c.ambiguous = s.ambiguous), u && (c.unknown = u), c;
}
function Oi(s) {
  const i = {};
  for (const [o, u] of Object.entries(s))
    u !== void 0 && !(Array.isArray(u) && !u.length) && (i[o] = u);
  return i;
}
function wf(s, i, o) {
  const u = ms(i), c = s.intent;
  let d = s.ambiguous;
  const m = Math.max(s.last?.revision ?? 0, c?.revision ?? 0, u.revision ?? 0), f = Date.now() - o >= Ru;
  if (c && Ia(c, u)) return { raw: i, floor: m, ambiguous: d };
  if (c) {
    if (!f) return { raw: i, floor: m, ambiguous: d, wait: !0 };
    d = { kind: "aie", revision: c.revision, id: c.id, mirror: i === null ? null : zn(i), at: Date.now() };
  }
  const k = s.last;
  return !k || Ia(k, u) ? { raw: i, floor: m, ambiguous: d } : k.raw !== void 0 && Ia(k, ms(k.raw)) ? { raw: k.raw, floor: m, ambiguous: d, predecessor: k.predecessor, authoritative: !0 } : f ? (d ??= { kind: "kuittaus", revision: k.revision, id: k.id, mirror: i === null ? null : zn(i), at: Date.now() }, { raw: i, floor: m, ambiguous: d }) : { raw: i, floor: m, ambiguous: d, wait: !0 };
}
const qa = /* @__PURE__ */ Symbol("näkyvyysraja");
function Sf(s, i) {
  try {
    return s.getItem(i);
  } catch {
    return;
  }
}
function Ef(s, i, o, u = s.ambiguous) {
  return zn(JSON.stringify([
    s.confirmed?.revision,
    s.confirmed?.id,
    i,
    o,
    s.last,
    s.intent,
    s.kept,
    u && [u.kind, u.revision, u.id, u.mirror]
  ]));
}
function Ev(s, i, o, u, c, d, m, f) {
  const k = Sf(u, o);
  if (f.forget && k === void 0) throw Cn();
  const y = s.confirmed;
  let { kept: p, known: g, ambiguous: j } = s, w, b;
  if (y) {
    if (w = y.raw, b = y.revision, k !== void 0) {
      const K = cu(s, y.raw, k, f.versions);
      du(K.kind) && (p = Fa(p, k, K.digest, K.kind, y.revision));
    }
    g = Ul(
      g,
      { revision: y.revision, digest: y.digest ?? zn(y.raw) },
      y.predecessor ? { revision: 0, digest: y.predecessor } : void 0
    );
  } else {
    if (k === void 0) throw Cn();
    const K = wf(s, k, m);
    if (K.wait) return qa;
    if ({ raw: w, floor: b, ambiguous: j } = K, K.authoritative) {
      const z = cu(s, w, k, f.versions, K.predecessor);
      du(z.kind) && (p = Fa(p, k, z.digest, z.kind, b));
    }
  }
  if (f.reset && (k === void 0 || Ef(s, w, k, j) !== f.reset.snapshot))
    throw new xf();
  const E = w === null ? null : (f.reset ? void 0 : y?.digest) ?? zn(w);
  !y && E && (g = Ul(g, { revision: ms(w).revision ?? 0, digest: E }));
  const S = Lu(w, f.versions);
  if (f.replace !== void 0 ? f.replace !== E : S === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const $ = Math.max(b, ms(w).revision ?? 0, j?.revision ?? 0) + 1;
  if (!Number.isSafeInteger($)) throw Cn();
  const D = c(w, $, d);
  if (D === void 0) {
    const K = Oi(y ? { ...s, kept: p, known: s.known } : { ...s, intent: j && s.intent ? void 0 : s.intent, ambiguous: j, kept: p });
    return JSON.stringify(K) !== JSON.stringify(Oi(s)) && i.put(K, o), { raw: w };
  }
  if (!Ia({ revision: $, id: d }, ms(D))) throw Cn();
  if (w !== null && (S === "tuntematon" || S === "rikkinainen") && (p = Fa(p, w, E, S, b)), f.forget) {
    const K = [...s.kept ?? [], ...p ?? []].filter((z) => z.reason !== "tuntematon");
    g = Ul(g, ...K.map((z) => ({ revision: 0, digest: z.digest }))), p = void 0, j = void 0;
  }
  return i.put(Oi({
    confirmed: { revision: $, id: d, raw: D, predecessor: E, mirrored: !1, digest: zn(D) },
    known: g,
    kept: p,
    ambiguous: j
  }), o), { raw: D };
}
const Nf = /* @__PURE__ */ Symbol("julkaise uudelleen");
function Nv(s, i, o, u, c, d) {
  const m = s.confirmed, f = Sf(u, o), k = (g, j, w, b, E) => {
    const S = hu(g, j, w, E);
    return c.observeReset && (S.resetSnapshot = Ef(g, w, b)), S;
  };
  if (!m) {
    if (f === void 0) throw Cn();
    const g = wf(s, f, d), w = Lu(g.raw, c.versions) === "tuntematon" && g.raw !== null ? { digest: zn(g.raw), where: "tallenne" } : void 0;
    return g.wait && c.observeReset ? qa : k(
      { ...s, ambiguous: g.wait ? s.ambiguous : g.ambiguous },
      g.raw === f ? "ajantasainen" : "odottaa",
      g.raw,
      f,
      w
    );
  }
  if (f === void 0) return hu(s, "lukuvirhe", m.raw);
  const y = cu(s, m.raw, f, c.versions);
  if (du(y.kind) && !s.kept?.some((g) => g.digest === y.digest))
    return i.put(Oi({ ...s, kept: Fa(s.kept, f, y.digest, y.kind, m.revision) }), o), Nf;
  if (y.kind === "tuntematon" && c.replace !== y.digest)
    return k(s, "tuntematon", m.raw, f, { digest: y.digest, where: "peili" });
  if (y.kind !== "ajantasainen")
    try {
      u.setItem(o, m.raw);
    } catch {
      return k(s, "odottaa", m.raw, f);
    }
  const p = m.mirrored ? s : { ...s, confirmed: { ...m, mirrored: !0 } };
  return p !== s && i.put(Oi(p), o), k(p, "ajantasainen", m.raw, m.raw);
}
async function Za(s, i, o, u, c = {}) {
  const d = Date.now();
  for (let m = 0; m < 3; ) {
    const f = await Xa(s, i, u, (k, y) => Nv(k, y, i, o, c, d));
    if (f === qa)
      u = Math.max(u, d + Ru + mi), await Cf(25);
    else if (f === Nf) m++;
    else return f;
  }
  throw Cn();
}
const Cf = (s) => new Promise((i) => setTimeout(i, s));
function Cv(s, i, o, u = {}) {
  return gr(s, async () => {
    const c = await yr();
    return Za(c, s, i, Date.now() + mi, { versions: u.versions, observeReset: u.observeReset });
  }, o);
}
function Tv(s, i, o, u, c = {}) {
  return gr(s, async () => {
    const d = await yr(), m = Date.now();
    let f = m + mi;
    const k = c.reset?.id ?? crypto.randomUUID();
    let y;
    for (; !y; ) {
      const p = await Xa(
        d,
        s,
        f,
        (g, j) => Ev(g, j, s, i, o, k, m, c)
      );
      p !== qa ? y = p : (f = Math.max(f, m + Ru + mi), await Cf(25));
    }
    try {
      return await Za(d, s, i, Math.max(f, Date.now() + 500), c);
    } catch {
      return { ...hu({}, "odottaa", y.raw), unread: !0 };
    }
  }, u);
}
function bv(s, i) {
  return gr(s, async () => {
    const o = await yr();
    return Xa(o, s, Date.now() + mi, (u) => ({ copies: u.kept ?? [], ambiguous: u.ambiguous }));
  }, i);
}
function Mv(s) {
  const i = { digests: s.kept.filter((o) => o.reason !== "tuntematon").map((o) => o.digest) };
  if (s.ambiguous) {
    const { kind: o, revision: u, id: c } = s.ambiguous;
    i.ambiguous = { kind: o, revision: u, id: c };
  }
  return i;
}
const _v = (s, i) => s.kind === i.kind && s.revision === i.revision && s.id === i.id;
function Av(s, i, o, u, c = {}) {
  return gr(s, async () => {
    const d = await yr(), m = Date.now() + mi, f = new Set(o.digests);
    return await Xa(d, s, m, (k, y) => {
      const p = k.kept?.filter((j) => !f.has(j.digest)), g = k.ambiguous && o.ambiguous && _v(k.ambiguous, o.ambiguous) ? void 0 : k.ambiguous;
      (p?.length !== k.kept?.length || g !== k.ambiguous) && y.put(Oi({ ...k, kept: p, ambiguous: g }), s);
    }), Za(d, s, i, m, { versions: c.versions, observeReset: c.observeReset });
  }, u);
}
function Pv(s, i, o, u, c = {}) {
  return gr(s, async () => {
    const d = await yr();
    return Za(d, s, i, Date.now() + mi, { versions: c.versions, observeReset: c.observeReset, replace: o });
  }, u);
}
async function gr(s, i, o) {
  if (!o) return i();
  const u = new AbortController();
  let c = !1, d;
  try {
    return await new Promise((m, f) => {
      d = setTimeout(() => {
        f(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, gv), o.request(s, { signal: u.signal }, () => {
        if (!u.signal.aborted)
          return c = !0, clearTimeout(d), i().then(m, f);
      }).catch(f);
    });
  } catch (m) {
    if (clearTimeout(d), c || u.signal.aborted) throw m;
    return i();
  }
}
const Da = {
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
}, di = (s, i, o, u) => typeof s == "number" && Number.isFinite(s) ? Math.max(i, Math.min(o, s)) : u, En = (s, i, o) => i.includes(s) ? s : o;
function mr(s) {
  const i = { ...Da };
  i.mode = En(s.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(s.strings) ? [...new Set(s.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, u) => o - u) : i.strings, i.strings.length || (i.strings = [...Da.strings]), i.min = Math.round(di(s.min, 0, 24, i.min)), i.max = Math.round(di(s.max, i.min, 24, Math.max(i.min, i.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof s[o] == "boolean" && (i[o] = s[o]);
  return i.check = En(s.check, ["class", "pitch"], i.check), i.input = En(s.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(s.rounds) ? s.rounds : i.rounds, i.root = Math.round(di(s.root, 0, 11, i.root)), i.scale = typeof s.scale == "string" && Object.hasOwn(Ke.SCALES, s.scale) ? s.scale : i.scale, i.box = Math.round(di(s.box, 0, 5, i.box)), i.order = En(s.order, ["random", "up", "down"], i.order), i.chord = En(s.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = En(s.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = En(s.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(s.intervals) ? [...new Set(s.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, u) => o - u) : i.intervals, i.intervals.length || (i.intervals = [...Da.intervals]), i.direction = En(s.direction, ["up", "down", "both"], i.direction), i.hints = En(s.hints, ["off", "always", "fade"], i.hints), i.activity = En(s.activity, ["play", "degree"], i.activity), i.minRms = di(s.minRms, 1e-3, 0.15, i.minRms), i.clarity = di(s.clarity, 0.85, 0.99, i.clarity), i.stability = di(s.stability, 120, 800, i.stability), i.cents = di(s.cents, 10, 45, i.cents), i.device = typeof s.device == "string" ? s.device.slice(0, 256) : "", i;
}
function wh(s, i) {
  const o = new URLSearchParams(s), u = { ...i };
  for (const [c, d] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(c) && Object.assign(u, { [d]: o.get(c) });
  for (const [c, d] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(c) && (u[d] = Number(o.get(c)));
  o.has("kielet") && (u.strings = o.get("kielet").split(",").map((c) => Number(c) - 1)), o.has("intervallit") && (u.intervals = o.get("intervallit").split(",").map(Number));
  for (const [c, d] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(c) && (u[d] = o.get(c) === "1");
  if (o.has("toonikka")) {
    const c = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), d = c.charAt(0).toUpperCase() + c.slice(1), m = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], f = Math.max(Ke.CHROM.indexOf(d), m.indexOf(d), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(d));
    f >= 0 && (u.root = f);
  }
  return mr(u);
}
function Rv(s) {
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
const Fi = (s) => s.mode === "ear-note" ? "note" : ["scale", "chord"].includes(s.mode) && s.activity === "degree" ? "degree" : s.input, Bn = (s) => s.mode === "scale" && s.order !== "random", Tf = (s) => ["note", "degree"].includes(Fi(s)) ? "class" : Bn(s) ? "pitch" : s.check, Ra = (s) => Fi(s) === "mic", Fn = "musiikin-kartta:harjoittelu", Ou = 3, bf = [1, 2, Ou], La = { versions: bf, observeReset: !0 }, Ba = () => ({ version: Ou, settings: { ...Da }, stats: {}, recent: [], sessions: [] }), Mf = (s) => `${s.input}:${s.check}:${s.hint ? "guided" : "solo"}:${s.item}`, dn = (s) => typeof s == "number" && Number.isFinite(s) && s >= 0;
function Lv(s) {
  return !!s && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => dn(s[i])) && s.correct <= s.attempts && (s.errors === void 0 || dn(s.errors)) && (s.ema === void 0 || dn(s.ema) && s.ema <= 1) && (s.emaMs === void 0 || dn(s.emaMs));
}
function Ov(s) {
  return !!s && typeof s.id == "string" && dn(s.count) && dn(s.first) && s.first <= s.count && dn(s.ms) && dn(s.at) && (s.solo === void 0 || dn(s.solo) && s.solo <= s.count) && (s.soloFirst === void 0 || dn(s.soloFirst) && s.soloFirst <= (s.solo ?? s.count));
}
function Hl(s) {
  if (!s) return Ba();
  const i = JSON.parse(s);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((m) => !Lv(m))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((m) => !m || typeof m.id != "string" || !dn(m.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((m) => !Ov(m)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = mr(i.settings ?? {}), c = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (u.hints = "off");
  const d = {
    version: Ou,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([m, f]) => [m, { ...f, errors: f.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (d.notice = "hints-default"), dn(i.replacedAt) && (d.replacedAt = i.replacedAt), d;
}
const Sh = 2500, $v = 8e3, Eh = 0.3, pr = (s) => s.ema ?? s.correct / s.attempts, vr = (s) => s.emaMs ?? s.totalMs / s.attempts;
function $u(s) {
  if (!s?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (vr(s) - Sh) / ($v - Sh)));
  return pr(s) * 0.65 + i * 0.35;
}
function Iv(s) {
  return !s || s.attempts < 3 ? 3 : 0.25 + (1 - $u(s)) * 3;
}
class Nh {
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
  data = Ba();
  warning = "";
  /** Talletetut eriävät kopiot, epäselvä vanha aie ja tuntematon versio (UUSI-01.4). */
  evidence = { mirror: "ajantasainen", kept: [] };
  /**
   * Luettiinko `evidence` viimeksi IndexedDB:stä (UUSI-01.7, S2-02). false = julkaisu tai luku epäonnistui, joten
   * kopioiden tila voi olla vanhentunut, eikä niiden poistumista saa ilmoittaa.
   */
  evidenceRead = !1;
  resetSnapshot;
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
    this.evidenceRead = !1, this.resetSnapshot = void 0, this.warning = "Selaintallennusta ei voitu vahvistaa. Auki olevan kierroksen vahvistamattomat vastaukset voi ladata erikseen.";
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
    this.evidence = i.unread ? { ...this.evidence, mirror: o } : { mirror: o, kept: u, ambiguous: c, unknown: d }, this.evidenceRead = !i.unread, this.resetSnapshot = i.resetSnapshot, this.stored = i.raw;
    try {
      this.show(i.raw);
    } catch {
      this.warning = "Selaimessa on tuntematon tai vioittunut harjoitustallenne. Sitä ei korvata tavallisella tallennuksella. Tämän käynnin vastaukset voi ladata erikseen.";
      return;
    }
    for (const [m, f] of this.pending)
      (f.result.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((k) => k.id === m)) && this.pending.delete(m);
    this.warning = o === "ajantasainen" || o === "tuntematon" ? "" : "Tiedot ovat selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
  }
  /** Lukee vahvistetun sisällön. false = lukua ei saatu vahvistettua. */
  async recovered() {
    if (!this.storage) return !1;
    try {
      return this.applyResult(await Cv(Fn, this.storage, this.locks, La)), !0;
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
    const { copies: i, ambiguous: o } = await bv(Fn, this.locks);
    return {
      type: "eriavat-selaintallenteet",
      key: Fn,
      exportedAt: Date.now(),
      copies: i.map(({ reason: u, at: c, revision: d, digest: m, raw: f }) => ({ reason: u, at: c, revision: d, digest: m, raw: f })),
      ambiguous: o ?? null,
      current: this.evidence.unknown?.where === "tallenne" ? this.stored : null
    };
  }
  /** Käyttäjä poistaa ilmoituksessa näytetyt kopiot ja epäselvän aikeen. Myöhemmin talletetut säilyvät. */
  forgetEvidence(i) {
    return this.evidenceAction((o) => Av(Fn, o, i, this.locks, La));
  }
  /** Erikseen vahvistettu korvaus: tuntematon yhteensopivuuskopio korvataan vahvistetulla sisällöllä. */
  replaceUnknownMirror() {
    const i = this.evidence.unknown?.where === "peili" ? this.evidence.unknown.digest : void 0;
    return i ? this.evidenceAction((o) => Pv(Fn, o, i, this.locks, La)) : Promise.resolve();
  }
  /** Erikseen vahvistettu korvaus: tuntematon tallenne korvataan tyhjillä tuloksilla. Alkuperäinen jää talteen. */
  replaceUnknownStored() {
    const i = this.evidence.unknown?.where === "tallenne" ? this.evidence.unknown.digest : void 0;
    if (!i) return Promise.resolve();
    const o = Date.now();
    return this.edit((u) => ({ ...Ba(), settings: u.settings, replacedAt: o }), void 0, !0, { replace: i });
  }
  retryStorage() {
    return this.queue = this.queue.then(async () => {
      await this.recover(), this.notify();
    }), this.queue;
  }
  edit(i, o, u = !1, c = {}, d) {
    const m = (y) => {
      const p = o && this.pending.get(o);
      p && (p.failed = !0), this.warn(), d?.(y);
    }, f = (y, p, g) => {
      let j;
      try {
        j = Hl(y);
      } catch (b) {
        if (!u) throw b;
        let E;
        try {
          E = JSON.parse(y ?? "null")?.version;
        } catch {
        }
        if (E !== void 0 && !bf.includes(E) && c.replace === void 0) throw b;
        j = this.data;
      }
      const w = i(j);
      return w && JSON.stringify(xv(w, p, g));
    };
    if (!this.ordered || !this.storage) {
      try {
        const y = f(this.storage?.getItem(Fn) ?? this.cached);
        y !== void 0 && this.storage ? (this.storage.setItem(Fn, y), this.show(y)) : y !== void 0 && typeof window > "u" ? this.show(y) : !this.storage && typeof window < "u" && m(), o && (this.storage || typeof window > "u") && this.pending.delete(o);
      } catch (y) {
        m(y);
      }
      this.notify();
      return;
    }
    const k = this.storage;
    return this.queue = this.queue.then(async () => {
      await this.ready;
      try {
        this.applyResult(await Tv(Fn, k, f, this.locks, { ...La, ...c })), o && this.pending.delete(o);
      } catch (y) {
        m(y);
      }
      this.notify();
    }), this.queue;
  }
  settings(i, o = this.data.settings) {
    const u = Object.keys(i).filter((d) => JSON.stringify(i[d]) !== JSON.stringify(o[d])), c = Object.fromEntries(u.map((d) => [d, i[d]]));
    return this.edit((d) => ({ ...d, settings: mr({ ...d.settings, ...c }) }));
  }
  dismissNotice() {
    return this.edit((i) => (delete i.notice, i));
  }
  record(i, o) {
    return this.pending.set(i.id, { result: i, failed: !1 }), this.notify(), this.edit((u) => {
      if (i.at <= (u.replacedAt ?? -1) || u.recent.some((k) => k.id === i.id)) return;
      const c = Mf(i), d = u.stats[c] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, m = Number(i.first), f = {
        attempts: d.attempts + 1,
        correct: d.correct + m,
        errors: d.errors + i.errors,
        totalMs: d.totalMs + i.ms,
        lastSeen: i.at,
        ema: d.attempts ? pr(d) + Eh * (m - pr(d)) : m,
        emaMs: d.attempts ? vr(d) + Eh * (i.ms - vr(d)) : i.ms
      };
      return Object.defineProperty(u.stats, c, { value: f, writable: !0, configurable: !0, enumerable: !0 }), u.recent = [...u.recent, i].slice(-500), this.putSession(u, o?.(u.replacedAt, u.recent)), u;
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
  async clearProgress(i) {
    if (this.ordered && !i)
      return await this.retryStorage(), "muuttunut";
    const o = i ? { snapshot: i, id: crypto.randomUUID() } : void 0, u = Date.now();
    let c = !1, d = !1;
    await this.edit(
      (y) => ({ ...Ba(), settings: y.settings, replacedAt: u }),
      void 0,
      !0,
      { forget: !0, reset: o },
      (y) => {
        c = !0, d = y instanceof xf;
      }
    );
    const m = () => this.evidence.mirror === "odottaa" || this.evidence.mirror === "lukuvirhe", f = () => {
      try {
        return JSON.parse(this.stored ?? "null")?.writeId === o?.id;
      } catch {
        return !1;
      }
    };
    if (!c)
      return o && !f() ? "poistettu-tila-muuttui" : this.ordered && m() ? "peili-odottaa" : "poistettu";
    if (!this.ordered || !this.storage) return "ei-poistettu";
    let k = !1;
    return this.queue = this.queue.then(async () => {
      k = await this.recovered(), this.notify();
    }), await this.queue, d ? "muuttunut" : k ? f() ? m() ? "peili-odottaa" : "poistettu" : "ei-poistettu" : "epavarma";
  }
}
const Fv = 4e3, Ch = 12, Dv = 1500;
function Bv(s, i) {
  const o = s.left + s.stickyLeft, u = s.right;
  let c = 0;
  if (i.left < o ? c = i.left - o - Ch : i.right > u && (c = i.right - u + Ch), c === 0) return null;
  const d = Math.max(0, Math.min(s.maxScroll, s.scrollLeft + c));
  return Math.abs(d - s.scrollLeft) < 1 ? null : d;
}
function zv(s, i) {
  return i.right <= s.left + s.stickyLeft || i.left >= s.right;
}
function _f(s, i, o, { stickySelector: u, enabled: c = !0, playback: d } = {}) {
  const m = _.useRef(0), f = _.useRef(!1), k = _.useRef(""), y = _.useRef(0), p = _.useRef(d);
  _.useEffect(() => {
    const g = s.current;
    if (!g || !c) return;
    const j = () => {
      m.current = Date.now() + Fv;
    }, w = () => {
      f.current = !0, j();
    }, b = () => {
      f.current && (f.current = !1, j());
    }, E = (S) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(S.key) && j();
    };
    return g.addEventListener("pointerdown", w, { passive: !0 }), g.addEventListener("touchstart", w, { passive: !0 }), g.addEventListener("wheel", j, { passive: !0 }), g.addEventListener("keydown", E), window.addEventListener("pointerup", b, { passive: !0 }), window.addEventListener("pointercancel", b, { passive: !0 }), window.addEventListener("touchend", b, { passive: !0 }), window.addEventListener("touchcancel", b, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", w), g.removeEventListener("touchstart", w), g.removeEventListener("wheel", j), g.removeEventListener("keydown", E), window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), window.removeEventListener("touchend", b), window.removeEventListener("touchcancel", b);
    };
  }, [s, c]), _.useLayoutEffect(() => {
    const g = d !== void 0 && !!d && d !== p.current;
    p.current = d, g && !f.current && (m.current = 0);
  }, [d]), _.useLayoutEffect(() => {
    d === void 0 && k.current === "" && o !== "" && Date.now() - y.current > Dv && !f.current && (m.current = 0), k.current !== "" && o === "" && (y.current = Date.now()), k.current = o;
    const g = s.current;
    if (!g || !c || !o || f.current || Date.now() < m.current) return;
    const j = g.querySelector(i);
    if (!j || u && j.closest(u)) return;
    const w = g.getBoundingClientRect(), b = j.getBoundingClientRect(), E = u ? g.querySelector(u) : null, S = E && getComputedStyle(E).position === "sticky" ? E.getBoundingClientRect().width : 0, $ = {
      left: w.left,
      right: w.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: S
    }, D = Bv($, b);
    if (D === null) return;
    const z = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || zv($, b);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: D, behavior: z ? "auto" : "smooth" }) : g.scrollLeft = D;
  }, [s, i, o, u, c, d]);
}
const Vv = new Set(Ke.neckStyle.markers), Kv = Ke.STRING_NAMES;
function fu({ string: s }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      s + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: Kv[s] })
    ] }),
    s === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : s === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Af = (s) => ({ "--string-thickness": 1.25 + s * 0.45 + "px" }), Uv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Pf({ min: s, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - s + 1 }, (o, u) => {
      const c = s + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Vv.has(c) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function pi({ area: s, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: c, caption: d = "Otelauta", follow: m = "hints", playback: f }) {
  const { strings: k, min: y, max: p } = s, g = Math.max(1, y), j = Math.max(0, p - g + 1), w = _.useMemo(() => {
    if (!j) return "";
    const A = 46, U = Ke.neckStyle.rail + (g - 1) * A, Q = Ke.neckSurface({ count: p, cell: A, row: A, firstY: A / 2 }), pe = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${U} 0 ${j * A} ${6 * A}" preserveAspectRatio="none">${Q}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(pe)}")`;
  }, [g, j, p]), b = { "--cols": j, "--neck-surface": w }, [E, S] = _.useState({ string: Math.min(...k), fret: y }), $ = _.useRef(null), D = new Map(i.map((A) => [Ze(A), A])), K = i.map((A) => `${Ze(A)}${A.kind}`).join(",");
  _.useEffect(() => {
    if (m !== "hints") return;
    const A = $.current, U = A?.querySelector(".target, .anchor");
    A && U && !U.matches("th.open-fret") && (A.scrollLeft += U.getBoundingClientRect().left - A.getBoundingClientRect().left - A.clientWidth / 2 + U.clientWidth / 2);
  }, [K, m]), _.useEffect(() => {
    m === "playing" && $.current && ($.current.scrollLeft = 0);
  }, [m, y, p]);
  const z = i.find((A) => A.kind === "playing");
  _f($, ".playing", z ? Ze(z) : "", { stickySelector: "tbody th", enabled: m === "playing", playback: f });
  const [B, Z] = _.useState({ left: !1, right: !1 });
  _.useEffect(() => {
    const A = $.current;
    if (!A) return;
    const U = () => {
      const pe = A.scrollLeft > 2, V = A.scrollLeft + A.clientWidth < A.scrollWidth - 2;
      Z((W) => W.left === pe && W.right === V ? W : { left: pe, right: V });
    };
    U(), A.addEventListener("scroll", U, { passive: !0 });
    const Q = typeof ResizeObserver > "u" ? null : new ResizeObserver(U);
    return Q?.observe(A), () => {
      A.removeEventListener("scroll", U), Q?.disconnect();
    };
  }, [K, y, p]);
  const O = k.includes(E.string) && E.fret >= y && E.fret <= p ? E : { string: Math.min(...k), fret: y };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (B.left ? " more-left" : "") + (B.right ? " more-right" : ""), children: [
    (B.left || B.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      B.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      B.left && B.right ? "molemmilla puolilla" : B.right ? "oikealla" : "vasemmalla",
      B.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: $, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: b, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(Pf, { min: g, max: p }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((A, U) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(U) ? "" : "unused", style: Af(U), children: [
        y > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${U + 1}. kieli: ${tn[U]}${o.includes(U) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(fu, { string: U }),
          o.includes(U) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        xs([U], y, p).map((Q) => {
          const pe = D.get(Ze(Q)), V = `${tn[U]}-kieli, ${Ii(Q.fret)}`, W = Q.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(W, { scope: Q.fret === 0 ? "row" : void 0, className: `${Q.fret === 0 ? "open-fret " : ""}${pe ? pe.kind === "answer" ? "target" : pe.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": U,
              "data-fret": Q.fret,
              tabIndex: O.string === U && O.fret === Q.fret ? 0 : -1,
              onFocus: () => S(Q),
              onKeyDown: (ne) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(ne.key)) return;
                ne.preventDefault();
                const H = [...k].sort((ce, q) => ce - q), oe = H.indexOf(U), de = ne.key === "ArrowUp" ? H[Math.max(0, oe - 1)] : ne.key === "ArrowDown" ? H[Math.min(H.length - 1, oe + 1)] : U, J = ne.key === "Home" ? y : ne.key === "End" ? p : Math.max(y, Math.min(p, Q.fret + (ne.key === "ArrowRight" ? 1 : ne.key === "ArrowLeft" ? -1 : 0)));
                ne.currentTarget.closest("table")?.querySelector(`button[data-string="${de}"][data-fret="${J}"]`)?.focus();
              },
              disabled: u || !k.includes(U),
              "aria-label": V + (pe ? `, ${Uv[pe.kind]}${pe.label ? " " + pe.label : ""}` : ""),
              onClick: () => c?.(Q),
              children: [
                Q.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(fu, { string: U }),
                  o.includes(U) && " ×"
                ] }),
                pe ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: pe.label || "●" }) : null
              ]
            }
          ) }, Q.fret);
        })
      ] }, U)) })
    ] }) })
  ] });
}
function Hv({ area: s, stats: i, input: o, check: u, flats: c }) {
  const { strings: d, min: m, max: f } = s, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": f - m + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(Pf, { min: m, max: f }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((y, p) => /* @__PURE__ */ a.jsxs("tr", { className: d.includes(p) ? "" : "unused", style: Af(p), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${p + 1}. kieli: ${tn[p]}`, children: /* @__PURE__ */ a.jsx(fu, { string: p }) }),
      xs([p], m, f).map((g) => {
        const j = Object.hasOwn(i, k + Ze(g)) ? i[k + Ze(g)] : void 0, w = $u(j), b = w === null ? "unseen" : j.attempts < 3 ? "few" : w >= 0.8 ? "strong" : w >= 0.5 ? "growing" : "weak", E = `${tn[p]}-kieli, ${Ii(g.fret)}, ${ze(g.midi, c)}`, S = j ? `${Math.round(w * 100)} %, ${j.correct}/${j.attempts} heti oikein, viime aikoina ${Math.round(pr(j) * 100)} % ja ${(vr(j) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${b}`, title: `${E}: ${S}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: w === null ? "·" : j.attempts < 3 ? "?" : Math.round(w * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            E,
            ": ",
            S
          ] })
        ] }, g.fret);
      })
    ] }, p)) })
  ] }) });
}
const Wv = (s) => s.mode === "scale" || s.mode === "chord" || s.mode === "caged", to = (s) => s.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[s.scale]) : $i[s.mode === "caged" ? "maj" : s.chord].tones, Rf = (s) => Ke.fingeringBoxes(s.root, Ke.SCALES[s.scale], "pentatonic", [s.box])[0].positions[0];
function Di(s) {
  if (s.mode === "caged") {
    const i = yf(s.root, s.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (s.mode === "scale" && s.box) {
    const i = Rf(s);
    return { strings: s.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: s.strings, min: s.min, max: s.max, fixed: "" };
}
function Gv(s) {
  const i = Di(s);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function jr(s) {
  const i = Di(s), o = xs(i.strings, i.min, i.max);
  if (s.mode === "notes" || s.mode === "ear-note" || s.mode === "repeat")
    return o.filter((d) => s.accidentals || ![1, 3, 6, 8, 10].includes(Ye(d.midi)));
  if (s.mode === "caged") {
    const d = new Set(yf(s.root, s.shape).map(Ze));
    return o.filter((m) => d.has(Ze(m)));
  }
  if (s.mode === "interval") return o;
  const u = o.filter((d) => to(s).some(([m]) => Ye(d.midi - s.root) === m));
  if (s.mode !== "scale" || !s.box) return u;
  const c = Rf(s);
  return u.filter((d) => {
    const m = c.strings[d.string];
    return m.length > 0 && d.fret >= m[0] && d.fret <= m.at(-1);
  });
}
function Lf(s, i) {
  return (s.direction === "both" ? ["up", "down"] : [s.direction]).flatMap((u) => s.intervals.map((c) => ({
    iv: c,
    direction: u,
    pairs: i.flatMap((d) => i.filter((m) => m.midi === d.midi + (u === "down" ? -c : c)).map((m) => ({ reference: d, target: m })))
  }))).filter((u) => u.pairs.length);
}
function Qv(s) {
  const i = to(s);
  return s.mode !== "chord" || s.chordTone === "random" ? [] : s.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(s.chordTone));
}
function mu(s) {
  const i = jr(s), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return s.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${s.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : s.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : s.mode !== "interval" && !s.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = Qv(s).filter(([c]) => !i.some((d) => Ye(d.midi - s.root) === c));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, c]) => c + ". aste").join(" ja ")}. ${o}` : s.mode === "interval" && !Lf(s, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Bn(s) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function Yv(s, i) {
  const o = [...new Map([...i].sort((u, c) => u.midi - c.midi || u.string - c.string).map((u) => [u.midi, u])).values()];
  return s.order === "down" ? o.reverse() : o;
}
function Of(s) {
  return Bn(s) ? new Set(jr(s).map((i) => i.midi)).size : s.rounds;
}
function Jv(s, i) {
  return s.hints === "always" ? 2 : s.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function ds(s, i, o = Math.random) {
  if (!s.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((m, f) => m + f, 0), c = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return s[Math.floor(c * s.length)];
  let d = c * u;
  for (let m = 0; m < s.length; m++)
    if (d -= i[m], d < 0) return s[m];
  return s.at(-1);
}
const Th = (s, i) => s.mode === "caged" ? `caged:${s.root}:${s.shape}:${i}` : s.mode === "chord" ? `chord:${s.root}:${s.chord}:${i}:${s.activity}` : `scale:${s.root}:${s.scale}:${i}:${s.activity}`;
function Li(s, i) {
  const o = s.filter((u) => !i(u));
  return o.length ? o : s;
}
function Xv(s, i, o = {}, u, c = Math.random) {
  const d = mu(s);
  if (d) throw new Error(d);
  const m = Tf(s), f = Fi(s), k = m === "pitch", y = (O) => s.weak ? Iv(o[Mf({ input: f, check: m, hint: !1, item: O })]) : 1, p = (O) => ds(O, O.map(() => 1), c), g = jr(s), j = { check: m, sound: [], choices: "position" };
  if (s.mode === "notes") {
    const O = Li(g, (Q) => !!u && Ze(Q) === Ze(u.position)), A = ds(O, O.map((Q) => y(`notes:${Ze(Q)}`)), c), U = ze(A.midi, s.flats, k);
    return {
      ...j,
      position: A,
      midi: A.midi,
      name: U,
      item: `notes:${Ze(A)}`,
      prompt: `Etsi ${U} ${Pu[A.string]}.`
    };
  }
  if (s.mode === "ear-note") {
    const O = (pe) => `ear-note:${Ye(pe.midi)}${s.reference ? ":ref" : ""}`, A = Li(g, (pe) => !!u && Ye(pe.midi) === Ye(u.midi)), U = ds(A, A.map((pe) => y(O(pe))), c), Q = s.reference ? 57 + 12 * Math.round((U.midi - 57) / 12) : void 0;
    return {
      ...j,
      position: U,
      midi: U.midi,
      name: ze(U.midi, s.flats),
      item: O(U),
      choices: "note",
      reference: Q,
      sound: Q === void 0 ? [U.midi] : [Q, U.midi],
      prompt: s.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (s.mode === "repeat") {
    const O = Li(g, (U) => !!u && U.midi === u.midi), A = ds(O, O.map((U) => y(`repeat:${U.midi}`)), c);
    return {
      ...j,
      position: A,
      midi: A.midi,
      name: ze(A.midi, s.flats, !0),
      item: `repeat:${A.midi}`,
      sound: [A.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (s.mode === "interval") {
    const O = Li(Lf(s, g), (Q) => u?.interval === Q.iv && u?.direction === Q.direction), A = ds(O, O.map((Q) => y(`interval:${Q.iv}:${Q.direction}`)), c), U = p(Li(A.pairs, (Q) => u?.reference === Q.reference.midi));
    return {
      ...j,
      position: U.target,
      midi: U.target.midi,
      name: ze(U.target.midi, s.flats, !0),
      item: `interval:${A.iv}:${A.direction}`,
      interval: A.iv,
      direction: A.direction,
      reference: U.reference.midi,
      sound: [U.reference.midi, U.target.midi],
      prompt: `Kuulet ${A.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${ze(U.reference.midi, s.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const w = to(s);
  let b, E = 0;
  if (Bn(s)) {
    const O = Yv(s, g);
    E = O.length, b = O[i % O.length];
  } else {
    const O = w.filter(([Q]) => g.some((pe) => Ye(pe.midi - s.root) === Q)), A = s.mode === "chord" && s.chordTone !== "random" ? s.chordTone === "build" ? [w[i % w.length]] : w.filter(([, Q]) => Q.endsWith(s.chordTone)) : Li(O, ([Q]) => u?.interval === Q), [U] = ds(A, A.map(([Q]) => y(Th(s, Q))), c);
    b = p(Li(g.filter((Q) => Ye(Q.midi - s.root) === U), (Q) => !!u && Ze(Q) === Ze(u.position)));
  }
  const S = Ye(b.midi - s.root), $ = w.find(([O]) => O === S)[1], D = hr(s.root, S, $), K = k ? D + kv(b.midi, D) : D, z = s.mode === "scale" ? `${fi(s.root)}-${Ke.SCALES[s.scale].name}${s.box ? `, boksi ${s.box}` : ""}` : s.mode === "caged" ? `${fi(s.root)}-duurisointu, ${s.shape}-muoto` : kf(s.root, s.chord), B = s.mode !== "caged" && s.activity === "degree", Z = B ? `${z}: mikä aste on ${D}?` : E ? `${z} ${s.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % E + 1}/${E}: ${$}. aste (${K}).` : `${z}: etsi ${$}. aste${k ? ` (${K})` : ""}.`;
  return {
    ...j,
    position: b,
    midi: b.midi,
    name: K,
    item: Th(s, S),
    prompt: Z,
    degree: $,
    interval: S,
    choices: B ? "degree" : "position"
  };
}
function pu(s, i, o) {
  return Number.isInteger(i) && (o === "class" ? Ye(s) === Ye(i) : s === i);
}
function $f(s, i, o) {
  return pu(i.midi, o.midi, i.check) ? s.mode === "notes" ? o.string === i.position.string : Wv(s) ? jr(s).some((u) => Ze(u) === Ze(o)) : !0 : !1;
}
function qv(s, i) {
  const o = Di(s);
  return xs(o.strings, o.min, o.max).filter((u) => $f(s, i, u));
}
const Lt = (s, i, o) => ({ ...s, label: i, kind: o }), Zv = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function ek(s, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, c = Di(s), d = xs(c.strings, c.min, c.max), m = qv(s, i);
  if (s.mode === "notes") {
    if (u) return { marks: m.map(($) => Lt($, i.name, "answer")), text: `${i.name} on ${vf[i.position.string]}: ${Ii(i.position.fret)}.` };
    const E = d.find(($) => $.string === i.position.string), S = ze(E.midi, s.flats);
    return {
      marks: [Lt(E, S, "anchor")],
      text: `Apupiste: ${yv[E.string]} ${E.fret === 0 ? "vapaa sävel" : E.fret + ". nauhan sävel"} on ${S}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (s.mode === "ear-note")
    return u ? { marks: [Lt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Lt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${Ii(i.position.fret)}.` };
  if (s.mode === "repeat")
    return u ? { marks: m.map((E) => Lt(E, ze(E.midi, s.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${Pu[i.position.string]}.` };
  if (s.mode === "interval") {
    const E = ze(i.reference, s.flats, !0), S = d.filter(($) => $.midi === i.reference).map(($) => Lt($, E, "anchor"));
    return u ? {
      marks: [...S, ...m.map(($) => Lt($, ze($.midi, s.flats, !0), "answer"))],
      text: `${Zv(fr[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${E} → ${i.name}.`
    } : { marks: S, text: `Alkusävel ${E} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const f = jr(s), k = to(s), y = (E) => k.find(([S]) => S === Ye(E.midi - s.root))?.[1] ?? "", p = hr(s.root, i.interval, i.degree), g = f.filter((E) => Ye(E.midi - s.root) === 0), j = (E) => m.some((S) => Ze(S) === Ze(E)), w = `${i.degree}. aste on ${p}.`;
  if (s.mode === "caged")
    return u ? { marks: f.map((E) => Lt(E, y(E), j(E) ? "answer" : "shape")), text: w } : { marks: f.map((E) => Lt(E, "", "shape")), text: `${s.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const b = s.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const E = f.filter((S) => Ye(S.midi) === Ye(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : g).map((S) => Lt(S, "1", "anchor")), ...E.map((S) => Lt(S, i.degree, "answer"))], text: `${p} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: E.map((S) => Lt(S, p, "shape")), text: `Katso ${b} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((S) => Lt(S, "1", "anchor")), ...E.map((S) => Lt(S, p, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${p} kohdalle.`
    };
  }
  return u ? { marks: [...g.filter((E) => !j(E)).map((E) => Lt(E, "1", "anchor")), ...m.map((E) => Lt(E, i.degree, "answer"))], text: w } : i.interval === 0 ? { marks: [], text: `1. aste on ${b} perussävel ${fi(s.root)}.` } : { marks: g.map((E) => Lt(E, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class tk {
  constructor(i, o, u, c = () => performance.now(), d = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = c, this.random = d, this.total = Of(i);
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
      this.question = Xv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = Jv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
    if (!(o === "degree" ? i === d.interval : o === "note" ? pu(d.midi, i, "class") : o === "board" ? !!u && $f(this.settings, d, u) : pu(d.midi, i, d.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const f = o === "board" ? u : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: f && this.settings.mode === "notes" ? `notes:${Ze(f)}` : d.item,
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
    return f ? k.position = Ze(f) : this.settings.mode === "notes" && (k.position = Ze(d.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function vu(s) {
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
const ku = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], ps = (s) => ku.find(([i]) => i === s)?.[1] ?? s;
function Kt({ label: s, children: i }) {
  const o = _.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: s }),
    _.cloneElement(i, { id: o })
  ] });
}
function bh({ legend: s, name: i, value: o, options: u, onChange: c, disabled: d }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: d, children: [
    /* @__PURE__ */ a.jsx("legend", { children: s }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: u.map((m) => /* @__PURE__ */ a.jsxs("label", { className: m.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: i, value: m.value, checked: m.value === o, onChange: () => c(m.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: m.title }),
        /* @__PURE__ */ a.jsx("small", { children: m.summary })
      ] })
    ] }, m.value)) })
  ] });
}
function Mh(s) {
  const i = Di(s), o = Of(s), u = Fi(s), c = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", d = i.fixed === "shape" ? `${s.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${s.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, m = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((f) => f + 1).join(", ")}`;
  return `${eo[s.hints].title} · ${c} · ${Bn(s) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${d}${m}`;
}
function _h({ s, change: i, locked: o, problem: u }) {
  const c = _.useId(), d = (p, g) => i({ ...s, [p]: g }), m = Di(s), f = Fi(s) === "note" || Fi(s) === "degree", k = ["scale", "chord", "caged"].includes(s.mode), y = ["notes", "ear-note", "repeat"].includes(s.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: s.mode, onChange: (p) => d("mode", p.target.value), children: ku.map(([p, g]) => /* @__PURE__ */ a.jsx("option", { value: p, children: g }, p)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: ku.find(([p]) => p === s.mode)[2] })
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
        /* @__PURE__ */ a.jsx(Kt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: s.chord, onChange: (p) => d("chord", p.target.value), children: Object.entries($i).map(([p, g]) => /* @__PURE__ */ a.jsx("option", { value: p, children: g.name }, p)) }) }),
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
        fr[p]
      ] }, p)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Kt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: s.direction, onChange: (p) => d("direction", p.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      bh,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: s.hints,
        onChange: (p) => d("hints", p),
        options: ["off", "always", "fade"].map((p) => ({ value: p, ...eo[p] }))
      }
    ),
    f ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(bh, { legend: "Vastaustapa", name: `${c}-input`, value: s.input, onChange: (p) => d("input", p), options: [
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
        !f && /* @__PURE__ */ a.jsx(Kt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Bn(s) ? "pitch" : s.check, disabled: Bn(s), onChange: (p) => d("check", p.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(s.flats), onChange: (p) => d("flats", p.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Bn(s) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      m.fixed ? /* @__PURE__ */ a.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        m.fixed === "shape" ? `${s.shape}-muoto` : `Boksi ${s.box}`,
        " määrää harjoitusalueen: nauhat ",
        m.min,
        "–",
        m.max,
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
      m.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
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
const Ah = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function nk(s) {
  return s && Object.hasOwn(Ah, s) ? Ah[s] : null;
}
const ik = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function sk({ onSelect: s }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: ik.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => s(i.id), children: [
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
function rk({ onBack: s, onNotes: i }) {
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
const ak = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, yu = 100, If = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function Iu(s) {
  if (s === null || s.trim() === "") return yu;
  const i = Number(s);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : yu;
}
function ok() {
  try {
    return Iu(localStorage.getItem(If));
  } catch {
    return yu;
  }
}
function lk(s) {
  try {
    localStorage.setItem(If, String(Iu(String(s))));
  } catch {
  }
}
function Wl(s, i, o = !0) {
  return o ? ak[s] * Iu(String(i)) / 100 : 0;
}
function Ff(s = () => new Audio()) {
  try {
    const i = s();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Df = 0.12, uk = 2e3, Bf = 3, Ph = 1e-3, ck = Df, Rh = 1500, dk = 4e3;
function zf(s) {
  return s.readyState >= Bf && !s.seeking;
}
function Vf(s) {
  return s.every(zf);
}
function hk(s) {
  let i = 0;
  for (const o of s)
    if (!zf(o))
      try {
        const u = o.play();
        o.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function fk(s, i, o, u = {
  set: (c, d) => setTimeout(c, d),
  clear: (c) => clearTimeout(c)
}) {
  return new Promise((c) => {
    const d = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let m = !1, f = null;
    const k = u.set(() => y("aikakatkaisu"), i);
    function y(j) {
      if (!m) {
        m = !0, u.clear(k), f !== null && u.clear(f);
        for (const w of s) for (const b of d) w.removeEventListener(b, p);
        c(j);
      }
    }
    function p() {
      o() ? y("ohitettu") : s.some((j) => j.error) ? y("virhe") : Vf(s) && y("valmis");
    }
    const g = () => {
      p(), m || (f = u.set(g, 50));
    };
    for (const j of s) for (const w of d) j.addEventListener(w, p);
    p(), m || (f = u.set(g, 50));
  });
}
function mk(s, i = !1) {
  return i ? !0 : s.atLoopBoundary || s.drift <= Df || s.seeking || s.readyState < Bf ? !1 : s.msSinceLastFix >= uk;
}
const pk = 1.5, vk = 0.4, kk = 0.5;
let gu = null, yk = null;
function gk(s) {
  return gu !== null ? gu : (yk ??= Ff()) ? 0 : vk;
}
class Kf {
  constructor(i = gk()) {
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
  align(i, o, u = !1, c = performance.now(), d = Ph) {
    if (o.readyState < 1 || i.readyState < 1 || !u && (o.paused || i.paused) || !u && c < this.holdUntil) return !1;
    const m = o.currentTime - i.currentTime, f = Math.abs(m), k = i.loop && Number.isFinite(i.duration) && Math.abs(f - i.duration) < 0.35, y = this.lastFix.get(o);
    if (!mk({
      drift: f,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: y === void 0 ? 1 / 0 : c - y
    }, u)) return !1;
    const p = !i.paused;
    !u && p && y !== void 0 && (this.latency = Math.min(pk, Math.max(0, this.latency - kk * m)), gu = this.latency);
    let g = i.currentTime + (p ? this.latency : 0);
    if (Number.isFinite(o.duration) && (g = Math.min(g, Math.max(0, o.duration - 0.05))), Math.abs(o.currentTime - g) < Math.max(d, Ph)) return !1;
    try {
      o.currentTime = g;
    } catch {
      return !1;
    }
    return p ? this.lastFix.set(o, c) : this.lastFix.delete(o), !0;
  }
}
function jk(s = globalThis.navigator) {
  return s ? /iPhone|iPad|iPod/.test(s.userAgent) || s.platform === "MacIntel" && s.maxTouchPoints > 1 : !1;
}
function xk(s = jk(), i = () => Ff()) {
  return s ? "webaudio" : i() ? "element" : "webaudio";
}
function wk(s = globalThis.navigator) {
  const i = s?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const Sk = () => {
  const s = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!s) throw new Error("Web Audio API puuttuu");
  return new s();
};
class Ek {
  constructor(i = Sk, o = globalThis.navigator) {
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
        wk(this.nav);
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
const Nk = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Ck = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function Lh(s) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const i = Math.floor(s);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Uf() {
  const s = _.useRef(null), i = _.useRef(null), [o, u] = _.useState(!1), [c, d] = _.useState(!1), [m, f] = _.useState(!1), [k, y] = _.useState(0), [p, g] = _.useState(0), [j, w] = _.useState(""), b = _.useRef(new Kf());
  function E(z = !1) {
    const B = s.current, Z = i.current;
    !B || !Z || !Number.isFinite(B.currentTime) || b.current.align(B, Z, z);
  }
  function S() {
    s.current?.pause(), i.current?.pause(), u(!1);
  }
  async function $() {
    const z = s.current, B = i.current;
    if (!(!z || !B)) {
      if (o) {
        S();
        return;
      }
      w(""), B.muted = !c, B.volume = 0.55, z.volume = 0.75, E(!0);
      try {
        await Promise.all(c ? [z.play(), B.play()] : [z.play()]), E(), u(!0);
      } catch {
        S(), w("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function D(z) {
    const B = s.current, Z = i.current;
    if (!(!B || !Z || !Number.isFinite(z))) {
      B.currentTime = z;
      try {
        Z.currentTime = z;
      } catch {
      }
      y(z);
    }
  }
  function K(z) {
    const B = s.current, Z = i.current;
    if (d(z), !!Z) {
      if (Z.muted = !z, !z) {
        Z.pause();
        return;
      }
      !B || !o || (E(!0), Z.play().catch(() => w("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return _.useEffect(() => {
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
              checked: m,
              onChange: (z) => f(z.target.checked)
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
        Lh(k),
        " / ",
        Lh(p)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: s,
        preload: "metadata",
        src: Nk,
        loop: m,
        onLoadedMetadata: (z) => g(z.currentTarget.duration),
        onTimeUpdate: (z) => {
          y(z.currentTarget.currentTime), z.currentTarget.paused || E();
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
        src: Ck,
        muted: !0,
        loop: m,
        onLoadedMetadata: () => {
          const z = s.current, B = i.current;
          z?.duration && B?.duration && Math.abs(z.duration - B.duration) > 0.15 && w("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => w("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    j && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: j }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Tk = /audio\s*session|category/i, bk = /fully active|not active|inactive|focus|detached/i;
function Hf(s, i = globalThis.navigator) {
  const o = s;
  if (o?.name !== "InvalidStateError" || !Wf(i)) return !1;
  const u = typeof o.message == "string" ? o.message : "";
  return Tk.test(u) ? !0 : !bk.test(u);
}
function Wf(s) {
  return s?.audioSession;
}
function ju(s, i) {
  try {
    return s.type = i, !0;
  } catch {
    return !1;
  }
}
function Gf(s) {
  try {
    return s.type;
  } catch {
    return "";
  }
}
let Ga = null;
function Oh(s) {
  s.ended || (s.ended = !0, Ga === s && (Ga = null), s.page?.removeEventListener?.("pagehide", s.leave), Gf(s.session) === s.expected && ju(s.session, !s.previous || s.previous === "play-and-record" ? "auto" : s.previous));
}
function Mk(s = globalThis.navigator, i = globalThis) {
  const o = Wf(s);
  if (!o) {
    let m = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      m = !0;
    }, get released() {
      return m;
    } };
  }
  let u = Ga;
  if (!u || u.ended || u.session !== o) {
    const m = { session: o, page: i, previous: Gf(o), expected: "", holders: 0, ended: !1, leave: () => Oh(m) };
    i?.addEventListener?.("pagehide", m.leave), u = Ga = m;
  }
  const c = u;
  c.holders++, ju(o, "auto") && (c.expected = "auto");
  let d = !1;
  return {
    retryWithPlayAndRecord: () => d || c.ended || !ju(o, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      d || (d = !0, !c.ended && --c.holders <= 0 && Oh(c));
    },
    get released() {
      return d || c.ended;
    }
  };
}
const _k = 4e3;
class Gl extends Error {
  name = "MicSetupError";
}
async function Ak(s, i) {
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
  }, u = Mk();
  let c;
  try {
    c = await Pk(o, u);
  } catch (m) {
    throw u.release(), m;
  }
  if (u.released)
    throw c.getTracks().forEach((m) => m.stop()), new Gl("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let d;
  try {
    if (d = i ? i() : new AudioContext(), d.state !== "running") {
      let p;
      await Promise.race([
        d.resume(),
        new Promise((g, j) => {
          p = setTimeout(() => j(new Gl("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), _k);
        })
      ]).finally(() => clearTimeout(p));
    }
    const m = d.createMediaStreamSource(c), f = d, k = c.getAudioTracks?.()[0] ?? c.getTracks()[0], y = k?.getSettings?.() ?? {};
    return {
      context: d,
      source: m,
      stream: c,
      label: k?.label ?? "",
      deviceId: y.deviceId ?? "",
      channelCount: y.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((p) => p.stop()), m.disconnect(), i || f.close().catch(() => {
        }), u.release();
      }
    };
  } catch (m) {
    throw c.getTracks().forEach((f) => f.stop()), i || await d?.close().catch(() => {
    }), u.release(), m;
  }
}
async function Pk(s, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(s);
  } catch (o) {
    if (!Hf(o) || !i.retryWithPlayAndRecord()) throw o;
    return navigator.mediaDevices.getUserMedia(s);
  }
}
async function Rk() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Ql, $h;
function Lk() {
  if ($h) return Ql;
  $h = 1;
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
    for (var m = 0; m < this._bitrev.length; m++) {
      this._bitrev[m] = 0;
      for (var f = 0; f < this._width; f += 2) {
        var k = this._width - f - 2;
        this._bitrev[m] |= (m >>> f & 3) << k;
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
    var o = this._out, u = this._csize, c = this._width, d = 1 << c, m = u / d << 1, f, k, y = this._bitrev;
    if (m === 4)
      for (f = 0, k = 0; f < u; f += m, k++) {
        const S = y[k];
        this._singleTransform2(f, S, d);
      }
    else
      for (f = 0, k = 0; f < u; f += m, k++) {
        const S = y[k];
        this._singleTransform4(f, S, d);
      }
    var p = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      m = u / d << 1;
      var j = m >>> 2;
      for (f = 0; f < u; f += m)
        for (var w = f + j, b = f, E = 0; b < w; b += 2, E += d) {
          const S = b, $ = S + j, D = $ + j, K = D + j, z = o[S], B = o[S + 1], Z = o[$], O = o[$ + 1], A = o[D], U = o[D + 1], Q = o[K], pe = o[K + 1], V = z, W = B, ne = g[E], H = p * g[E + 1], oe = Z * ne - O * H, de = Z * H + O * ne, J = g[2 * E], ce = p * g[2 * E + 1], q = A * J - U * ce, T = A * ce + U * J, N = g[3 * E], te = p * g[3 * E + 1], ye = Q * N - pe * te, _e = Q * te + pe * N, G = V + q, re = W + T, Me = V - q, De = W - T, se = oe + ye, le = de + _e, ue = p * (oe - ye), Se = p * (de - _e), Ae = G + se, ge = re + le, je = G - se, Ee = re - le, $e = Me + Se, Pe = De - ue, Be = Me - Se, Ge = De + ue;
          o[S] = Ae, o[S + 1] = ge, o[$] = $e, o[$ + 1] = Pe, o[D] = je, o[D + 1] = Ee, o[K] = Be, o[K + 1] = Ge;
        }
    }
  }, s.prototype._singleTransform2 = function(o, u, c) {
    const d = this._out, m = this._data, f = m[u], k = m[u + 1], y = m[u + c], p = m[u + c + 1], g = f + y, j = k + p, w = f - y, b = k - p;
    d[o] = g, d[o + 1] = j, d[o + 2] = w, d[o + 3] = b;
  }, s.prototype._singleTransform4 = function(o, u, c) {
    const d = this._out, m = this._data, f = this._inv ? -1 : 1, k = c * 2, y = c * 3, p = m[u], g = m[u + 1], j = m[u + c], w = m[u + c + 1], b = m[u + k], E = m[u + k + 1], S = m[u + y], $ = m[u + y + 1], D = p + b, K = g + E, z = p - b, B = g - E, Z = j + S, O = w + $, A = f * (j - S), U = f * (w - $), Q = D + Z, pe = K + O, V = z + U, W = B - A, ne = D - Z, H = K - O, oe = z - U, de = B + A;
    d[o] = Q, d[o + 1] = pe, d[o + 2] = V, d[o + 3] = W, d[o + 4] = ne, d[o + 5] = H, d[o + 6] = oe, d[o + 7] = de;
  }, s.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, c = this._width, d = 1 << c, m = u / d << 1, f, k, y = this._bitrev;
    if (m === 4)
      for (f = 0, k = 0; f < u; f += m, k++) {
        const xe = y[k];
        this._singleRealTransform2(f, xe >>> 1, d >>> 1);
      }
    else
      for (f = 0, k = 0; f < u; f += m, k++) {
        const xe = y[k];
        this._singleRealTransform4(f, xe >>> 1, d >>> 1);
      }
    var p = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      m = u / d << 1;
      var j = m >>> 1, w = j >>> 1, b = w >>> 1;
      for (f = 0; f < u; f += m)
        for (var E = 0, S = 0; E <= b; E += 2, S += d) {
          var $ = f + E, D = $ + w, K = D + w, z = K + w, B = o[$], Z = o[$ + 1], O = o[D], A = o[D + 1], U = o[K], Q = o[K + 1], pe = o[z], V = o[z + 1], W = B, ne = Z, H = g[S], oe = p * g[S + 1], de = O * H - A * oe, J = O * oe + A * H, ce = g[2 * S], q = p * g[2 * S + 1], T = U * ce - Q * q, N = U * q + Q * ce, te = g[3 * S], ye = p * g[3 * S + 1], _e = pe * te - V * ye, G = pe * ye + V * te, re = W + T, Me = ne + N, De = W - T, se = ne - N, le = de + _e, ue = J + G, Se = p * (de - _e), Ae = p * (J - G), ge = re + le, je = Me + ue, Ee = De + Ae, $e = se - Se;
          if (o[$] = ge, o[$ + 1] = je, o[D] = Ee, o[D + 1] = $e, E === 0) {
            var Pe = re - le, Be = Me - ue;
            o[K] = Pe, o[K + 1] = Be;
            continue;
          }
          if (E !== b) {
            var Ge = De, Fe = -se, Je = re, rt = -Me, Ot = -p * Ae, at = -p * Se, Ve = -p * ue, nt = -p * le, _t = Ge + Ot, I = Fe + at, fe = Je + nt, ae = rt - Ve, he = f + w - E, me = f + j - E;
            o[he] = _t, o[he + 1] = I, o[me] = fe, o[me + 1] = ae;
          }
        }
    }
  }, s.prototype._singleRealTransform2 = function(o, u, c) {
    const d = this._out, m = this._data, f = m[u], k = m[u + c], y = f + k, p = f - k;
    d[o] = y, d[o + 1] = 0, d[o + 2] = p, d[o + 3] = 0;
  }, s.prototype._singleRealTransform4 = function(o, u, c) {
    const d = this._out, m = this._data, f = this._inv ? -1 : 1, k = c * 2, y = c * 3, p = m[u], g = m[u + c], j = m[u + k], w = m[u + y], b = p + j, E = p - j, S = g + w, $ = f * (g - w), D = b + S, K = E, z = -$, B = b - S, Z = E, O = $;
    d[o] = D, d[o + 1] = 0, d[o + 2] = K, d[o + 3] = z, d[o + 4] = B, d[o + 5] = 0, d[o + 6] = Z, d[o + 7] = O;
  }, Ql;
}
var Ok = Lk();
const $k = /* @__PURE__ */ nv(Ok);
class lr {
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
    return new lr(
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
    return new lr(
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
    return new lr(i, (o) => Array(o));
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
    this._inputLength = i, this._fft = new $k(Dk(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function Ik(s) {
  const i = [];
  let o = !1, u = -1 / 0, c = -1;
  for (let d = 1; d < s.length - 1; d++)
    s[d - 1] <= 0 && s[d] > 0 ? (o = !0, c = d, u = s[d]) : s[d - 1] > 0 && s[d] <= 0 ? (o = !1, c !== -1 && i.push(c)) : o && s[d] > u && (u = s[d], c = d);
  return i;
}
function Fk(s, i) {
  const [o, u, c] = [s - 1, s, s + 1], [d, m, f] = [i[o], i[u], i[c]], k = d / 2 - m + f / 2, y = -(d / 2) * (u + c) + m * (o + c) - f / 2 * (o + u), p = d * u * c / 2 - m * o * c + f * o * u / 2, g = -y / (2 * k), j = k * g * g + y * g + p;
  return [g, j];
}
class ur {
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
    return new ur(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new ur(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new ur(i, (o) => Array(o));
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
    this._autocorrelator = new lr(i, o), this._nsdfBuffer = o(i);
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
    const u = Ik(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const c = Math.max(...u.map((k) => this._nsdfBuffer[k])), d = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * c
    ), [m, f] = Fk(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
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
function Dk(s) {
  return s--, s |= s >> 1, s |= s >> 2, s |= s >> 4, s |= s >> 8, s |= s >> 16, s++, s;
}
function Bk(s) {
  const i = s * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const zk = 0.05, Vk = 1.5;
class Kk {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, c = Bk(u.sampleRate), d = Math.max(1, Math.min(2, i.channelCount ?? 1));
    d > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(d), i.source.connect(this.splitter));
    for (let m = 0; m < (this.splitter ? d : 1); m++) {
      const f = u.createAnalyser();
      f.fftSize = c, f.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(f, m) : i.source.connect(f), this.analysers.push(f), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(u.sampleRate * zk))), this.detector = ur.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new Uk();
  onset = new Hk();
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
      minFreq: m = 70,
      maxFreq: f = 1450,
      onFrame: k,
      onStableNote: y
    } = this.opts, p = this.analysers.map((O, A) => (O.getFloatTimeDomainData(this.buffers[A]), Ih(this.buffers[A], this.buffers[A].length - this.shortLength))), g = p.indexOf(Math.max(...p));
    g !== this.channel && p[g] > (p[this.channel] ?? 0) * Vk && (this.channel = g);
    const j = this.buffers[this.channel], w = p[this.channel], b = Wk(j, j.length - this.shortLength), E = { rms: w, peak: b, channel: this.channel, levels: p }, S = w < u, $ = this.onset.feed(w, i, u);
    if (S && Ih(j, 0) < u) {
      this.gate.feed(null, i, c, !0, !1), k?.({ ...E, status: "silent" });
      return;
    }
    const [D, K] = this.detector.findPitch(j, this.mic.context.sampleRate);
    if (!isFinite(D) || K < o) {
      this.gate.feed(null, i, c, S, $), k?.({ ...E, status: S ? "silent" : "unclear", clarity: isFinite(K) ? K : 0 });
      return;
    }
    if (D < m || D > f) {
      this.gate.feed(null, i, c, S, $), k?.({ ...E, status: "out-of-range", frequency: D, clarity: K });
      return;
    }
    const { midi: z, cents: B } = mv(D);
    if (Math.abs(B) > d) {
      this.gate.feed(null, i, c, S, $), k?.({ ...E, status: "off-pitch", frequency: D, clarity: K, midi: z, cents: B });
      return;
    }
    k?.({ ...E, status: "pitch", frequency: D, clarity: K, midi: z, cents: B });
    const Z = this.gate.feed(z, i, c, S, $);
    Z !== null && y?.({ midi: z, frequency: D, cents: B, clarity: K, timestamp: i, heldMs: Z.heldMs });
  }
}
class Uk {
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
    const m = o - this.current.since;
    return m < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: m });
  }
}
class Hk {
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
function Ih(s, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let c = o; c < s.length; c++) u += s[c] * s[c];
  return Math.sqrt(u / Math.max(1, s.length - o));
}
function Wk(s, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < s.length; u++) {
    const c = Math.abs(s[u]);
    c > o && (o = c);
  }
  return o;
}
const js = (s) => s > 0 ? Math.max(-90, 20 * Math.log10(s)) : -90;
let hs;
function Qf() {
  return (!hs || hs.state === "closed") && (hs = new AudioContext()), hs;
}
function Gk() {
  const s = hs;
  hs = void 0, s?.close().catch(() => {
  });
}
const Yf = (s) => s instanceof Error ? s.name : "";
function Qk(s) {
  const i = Yf(s);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? s.message : Hf(s) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Yk {
  constructor(i = (o) => Ak(o, Qf)) {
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
    let d, m = !1;
    try {
      d = await this.opener(i || void 0);
    } catch (f) {
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Yf(f))) throw f;
      d = await this.opener(void 0), m = !0;
    }
    if (c !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new Kk(d, { ...o });
      const f = () => {
        this.mic === d && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((y) => y.addEventListener("ended", f, { once: !0, signal: k.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && f();
      }, { signal: k.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: m };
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
function Jf(s, i) {
  return s !== "on" ? s : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const Fh = (s) => Math.max(0, Math.min(1, (js(s) + 60) / 60));
function Jk(s) {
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
class xr {
  constructor(i = Qf) {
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
    const m = Array.from({ length: 12 }, (y, p) => 1 / (p + 1) ** 1.3), f = c.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    return i.forEach((y, p) => {
      const g = c.createOscillator(), j = c.createGain(), w = c.currentTime + 0.05 + p * 0.8;
      f ? g.setPeriodicWave(f) : g.type = "triangle", g.frequency.value = Kl(y), j.gain.setValueAtTime(0, w), j.gain.linearRampToValueAtTime(0.22, w + 0.012), j.gain.exponentialRampToValueAtTime(1e-3, w + 0.7), g.connect(j), j.connect(d), g.start(w), g.stop(w + 0.72), o && this.noteTimers.push(setTimeout(() => {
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
    const d = this.token, m = this.provide();
    if (await Yl(m), d !== this.token) return !1;
    const f = 60 / Math.max(40, Math.min(140, o)), k = m.createGain();
    k.connect(m.destination), this.master = k;
    const y = Array.from({ length: 12 }, (b, E) => 1 / (E + 1) ** 1.3), p = m.createPeriodicWave?.(
      new Float32Array([0, ...y.map(() => 0)]),
      new Float32Array([0, ...y])
    ), g = m.currentTime + 0.05;
    let j = 0;
    return i.forEach((b, E) => {
      if (!Number.isFinite(b.beat) || b.beat < 0 || !Number.isFinite(b.duration) || b.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const S = g + b.beat * f, $ = b.duration * f, D = S + Math.max(0.08, $ * 0.94), K = m.createOscillator(), z = m.createGain();
      p ? K.setPeriodicWave(p) : K.type = "triangle", K.frequency.value = Kl(b.midi), z.gain.setValueAtTime(0, S), z.gain.linearRampToValueAtTime(0.22, S + 0.012), z.gain.exponentialRampToValueAtTime(1e-3, D - 0.01), K.connect(z), z.connect(k), K.start(S), K.stop(D), u && this.noteTimers.push(setTimeout(() => {
        d === this.token && u(E);
      }, 50 + b.beat * f * 1e3));
      const B = i[E + 1]?.beat ?? 1 / 0;
      c && B > b.beat + b.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && c();
      }, 50 + b.beat * f * 1e3 + $ * 1e3)), j = Math.max(j, b.beat + b.duration);
    }), !await new Promise((b) => {
      this.settle = b, this.timer = setTimeout(() => b(!0), 50 + j * f * 1e3 + 150);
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
    const m = d.createGain();
    m.connect(d.destination), this.master = m;
    const f = Array.from({ length: 12 }, (E, S) => 1 / (S + 1) ** 1.3), k = d.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    let y = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (E) => {
      c === this.token && Number.isFinite(E) && (y = 60 / Math.max(40, Math.min(140, E)));
    };
    const p = 1.6;
    let g = d.currentTime + 0.05, j = 0;
    const w = [], b = () => {
      if (c === this.token) {
        if (g < d.currentTime - 0.02) {
          const E = Math.ceil((d.currentTime - g) / y);
          g += E * y, j = (j + E) % i.length, w.length = 0;
        }
        for (; g < d.currentTime + p; ) {
          const E = i[j], S = j, $ = g, D = d.createOscillator(), K = d.createGain();
          k ? D.setPeriodicWave(k) : D.type = "triangle", D.frequency.value = Kl(E), K.gain.setValueAtTime(0, $), K.gain.linearRampToValueAtTime(0.22, $ + 0.012), K.gain.exponentialRampToValueAtTime(1e-3, $ + y * 0.975), D.connect(K), K.connect(m), D.start($), D.stop($ + y * 0.985), w.push({ at: $, index: S }), g += y, j = (j + 1) % i.length;
        }
        for (; w.length && w[0].at <= d.currentTime + 0.01; ) {
          const E = w.shift();
          o?.(E.index);
        }
      }
    };
    return b(), this.loopTick = setInterval(b, 25), new Promise((E) => {
      this.settle = E;
    });
  }
}
function vi(s, i) {
  let o = 0;
  const u = i.map(([c, d, m]) => {
    const k = { position: c === null || d === null ? null : We(c, d), beat: o, duration: m };
    return o += m, k;
  });
  return { label: s, events: u, beats: o };
}
function Jl(s, ...i) {
  let o = 0;
  const u = i.flatMap((c) => {
    const d = c.events.map((m) => ({ ...m, beat: m.beat + o }));
    return o += c.beats, d;
  });
  return { label: s, events: u, beats: o };
}
const Dh = vi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), Bh = vi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), Xk = vi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), zh = vi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), Vh = vi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), qk = vi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), Kh = vi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), Uh = vi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Zk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [Dh, Bh],
    whole: Jl("Melodia · A + B + C", Dh, Bh, Xk),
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
    fragments: [zh, Vh],
    whole: Jl("Ukko Nooa · A + B", zh, Vh),
    bonus: qk,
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
    fragments: [Kh, Uh],
    whole: Jl("Siirtymämelodia · A + B", Kh, Uh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function ey(s) {
  return s.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const Hh = ["e", "B", "G", "D", "A", "E"];
function Fu({ pieceId: s, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const c = Zk[s], [d, m] = _.useState(i === "fingering" ? "a" : "whole"), [f, k] = _.useState(c.tempo), [y, p] = _.useState(!1), [g, j] = _.useState(!1), [w, b] = _.useState(i !== "memory"), [E, S] = _.useState(!1), [$, D] = _.useState(null), [K, z] = _.useState(""), B = _.useRef(new xr()), Z = _.useRef(0);
  function O() {
    Z.current++, B.current.stop(), S(!1), D(null);
  }
  _.useEffect(() => {
    u && (u.current = O);
    const N = () => {
      document.hidden && O();
    };
    return document.addEventListener("visibilitychange", N), () => {
      document.removeEventListener("visibilitychange", N), Z.current++, B.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const A = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], U = A.find((N) => N.id === d) ?? A[0], Q = U.clip, pe = ey(Q), V = $ === null ? null : pe[$]?.beat ?? null, W = V === null ? null : Q.events.find((N) => N.beat === V)?.position ?? null, ne = _.useRef(null);
  _f(ne, ".melody-playing", E && V !== null ? String(V) : "", { enabled: y && g, playback: E });
  const H = Q.beats / 4, oe = [...new Map(Q.events.filter((N) => N.position).map((N) => [Ze(N.position), N.position])).values()], de = oe.map((N) => N.fret), J = oe.filter((N) => w || W?.string === N.string && W.fret === N.fret).map((N) => ({
    ...N,
    label: ze(N.midi),
    kind: W?.string === N.string && W.fret === N.fret ? "playing" : Ye(N.midi) === c.tonic ? "answer" : "shape"
  })), ce = {
    strings: [...new Set(oe.map((N) => N.string))],
    min: Math.min(...de),
    max: Math.max(...de),
    fixed: "box"
  };
  async function q() {
    if (E) {
      O();
      return;
    }
    o?.();
    const N = ++Z.current;
    B.current.stop(), S(!0), D(null), z("");
    try {
      await B.current.playTimed(pe, f, (te) => {
        N === Z.current && D(te);
      }, () => {
        N === Z.current && D(null);
      });
    } catch (te) {
      N === Z.current && z(no(te));
    } finally {
      N === Z.current && (S(!1), D(null));
    }
  }
  function T(N) {
    O(), z(""), m(N);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (N) => {
    const te = N.currentTarget.open;
    p(te), te || O();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${c.title}` : `Valinnainen melodiaharjoitus · ${c.title}` }),
    y && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: i === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ a.jsx("h4", { children: c.title }),
      /* @__PURE__ */ a.jsxs("p", { className: "melody-subtitle", children: [
        c.qualifier,
        " · 4/4 · ",
        H.toString().replace(".", ","),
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
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: A.map((N) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": U.id === N.id,
          onClick: () => T(N.id),
          children: N.name
        },
        N.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": E, onClick: () => {
          q();
        }, children: E ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: f, onChange: (N) => {
            O(), k(Number(N.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((N, te) => N - te).filter((N, te, ye) => ye.indexOf(N) === te).map((N) => /* @__PURE__ */ a.jsxs("option", { value: N, children: [
            N,
            " BPM"
          ] }, N)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": g, onClick: () => j((N) => !N), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      K && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: K }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: E && $ !== null ? `Nyt soi ${ze(pe[$].midi)} · ${Hh[W.string]}-kieli, ${W.fret}. nauha` : E ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(pi, { area: ce, marks: J, disabled: !0, follow: "playing", playback: E, caption: `${c.title}, ${U.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": w,
              onClick: () => b((N) => !N),
              children: w ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: ne, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${U.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            Q.events.map((N, te) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: N.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: N.beat % 4 === 0 ? `T${Math.floor(N.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: N.duration === 1 ? "♩" : `${N.duration} iskua` })
            ] }, te))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: Hh.map((N, te) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: N }),
            Q.events.map((ye, _e) => {
              const G = ye.position?.string === te, re = G && V === ye.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${ye.beat % 4 === 0 ? "bar-start " : ""}${re ? "melody-playing " : ""}${G && Ye(ye.position.midi) === c.tonic ? "melody-root" : ""}`,
                  "aria-label": G ? `${N}-kieli, ${ye.position.fret}. nauha, ${ze(ye.position.midi)}` : void 0,
                  children: G ? ye.position.fret : "—"
                },
                _e
              );
            })
          ] }, te)) })
        ] }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: c.note }),
      c.source && /* @__PURE__ */ a.jsx("p", { className: "melody-source", children: /* @__PURE__ */ a.jsx("a", { href: c.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const xu = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), Xf = [...new Map(xu.flatMap((s) => s.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const c = We(o, u);
  return [Ze(c), c];
})))).values()].sort((s, i) => s.midi - i.midi || i.string - s.string), Qa = [5, 4, 3, 2, 1, 0].flatMap((s) => Xf.filter((i) => i.string === s).sort((i, o) => i.fret - o.fret)), wu = [
  ...Qa,
  ...Qa.slice(1, -1).reverse()
], ty = [...wu, Qa[0]], Wh = new Set(
  xu[0].positions[0].strings.flatMap((s, i) => s.map((o) => {
    const u = We(i, o);
    return Ze(u);
  })).filter((s) => xu[1].positions[0].strings.flatMap((i, o) => i.map((u) => Ze(We(o, u)))).includes(s))
), ny = [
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
], qf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Zf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Xl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], Gh = (s) => Ye(s) === 9;
function Qh() {
  try {
    const s = Number(localStorage.getItem(qf));
    return Number.isInteger(s) ? Math.max(0, Math.min(4, s)) : 0;
  } catch {
    return 0;
  }
}
function iy() {
  try {
    const s = Number(localStorage.getItem(Zf));
    return Number.isInteger(s) && s >= 40 && s <= 140 && s % 5 === 0 ? s : 75;
  } catch {
    return 75;
  }
}
function sy({ onBack: s, onPosition: i }) {
  const [o, u] = _.useState(Qh), [c, d] = _.useState(Qh), [m, f] = _.useState(!1), [k, y] = _.useState("roots"), [p, g] = _.useState(iy), [j, w] = _.useState(null), [b, E] = _.useState(null), [S, $] = _.useState(""), D = _.useRef(new xr()), K = _.useRef(0), z = _.useRef(null), B = b === null ? null : wu[b];
  function Z() {
    z.current?.(), K.current++, D.current.stop(), w(null), E(null);
  }
  _.useEffect(() => {
    const W = () => {
      document.hidden && (K.current++, D.current.stop(), w(null), E(null));
    };
    return document.addEventListener("visibilitychange", W), () => {
      document.removeEventListener("visibilitychange", W), K.current++, D.current.stop();
    };
  }, []);
  async function O(W) {
    z.current?.();
    const ne = ++K.current;
    D.current.stop(), E(null), $(""), w(W);
    try {
      W === "transition" ? await D.current.play(ny.map((H) => H.midi)) : W === "once" ? await D.current.play(ty.map((H) => H.midi)) : await D.current.loop(wu.map((H) => H.midi), (H) => {
        ne === K.current && E(H);
      }, p);
    } catch (H) {
      ne === K.current && $(no(H));
    } finally {
      ne === K.current && (w(null), E(null));
    }
  }
  function A(W) {
    const ne = Math.max(40, Math.min(140, W));
    g(ne), D.current.setLoopTempo(ne);
    try {
      localStorage.setItem(Zf, String(ne));
    } catch {
    }
  }
  function U(W) {
    W > o || (Z(), d(W), f(!1), y("roots"));
  }
  function Q() {
    Z();
    const W = Math.min(4, c + 1);
    if (d(W), f(!1), y("roots"), W > o) {
      u(W);
      try {
        localStorage.setItem(qf, String(W));
      } catch {
      }
    }
  }
  const pe = (W, ne) => c < 2 || c === 2 && m && Wh.has(ne) || c === 3 && (k === "all" || k === "roots" && Gh(W)), V = Xf.filter((W) => pe(W.midi, Ze(W))).map((W) => ({
    ...W,
    label: c < 2 || c === 2 && m || c === 3 && k === "all" ? ze(W.midi) : "A",
    kind: c < 2 && B?.string === W.string && B?.fret === W.fret ? "playing" : Gh(W.midi) ? "answer" : Wh.has(Ze(W)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      Z(), s();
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => U(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Xl.map((W, ne) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: ne === c ? "journey-step current" : "journey-step",
        "aria-current": ne === c ? "step" : void 0,
        disabled: ne > o,
        onClick: () => U(ne),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ne > o ? "🔒" : ne < o ? "✓" : ne + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: W.title })
        ]
      },
      W.title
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
              Qa.length,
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
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: p <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => A(p - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            p,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: p >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => A(p + 5), children: "+ 5" }),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        c < 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "whole",
              onClick: () => j === "whole" ? Z() : void O("whole"),
              children: j === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "once",
              onClick: () => j === "once" ? Z() : void O("once"),
              children: j === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "transition",
              onClick: () => j === "transition" ? Z() : void O("transition"),
              children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        c === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": m, onClick: () => f((W) => !W), children: m ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => U(1), children: "← Palaa sormitukseen" })
        ] }),
        c === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
            /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
            [
              { value: "roots", name: "Vain A-pohjasävelet" },
              { value: "all", name: "Molemmat positiot" },
              { value: "none", name: "Ei vihjeitä" }
            ].map((W) => /* @__PURE__ */ a.jsxs("label", { children: [
              /* @__PURE__ */ a.jsx(
                "input",
                {
                  type: "radio",
                  name: "bridge-hints",
                  value: W.value,
                  checked: k === W.value,
                  onChange: () => y(W.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: W.name })
            ] }, W.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "once" ? Z() : void O("once"), children: j === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "transition" ? Z() : void O("transition"), children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        c !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: j === "whole" ? B && c < 2 ? `Nyt soi ${ze(B.midi, !1, !0)} · ${tn[B.string]}-kieli, nauha ${B.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : j === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : j === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        S && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: S }),
        /* @__PURE__ */ a.jsx(
          pi,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: j,
            marks: V,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          c === 2 ? m ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : c === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (c === 1 || c === 2) && /* @__PURE__ */ a.jsx(
          Fu,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: Z,
            stopHandleRef: z
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ a.jsx(Uf, {}),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: c === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : c === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : c === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Q, children: c === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      c === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Hallussa: kaksi positiota" }),
        /* @__PURE__ */ a.jsx("p", { children: "Olet harjoitellut kahden boksin yhdistämistä. Kolmas positio on nyt käytettävissä. Voit myös palata muistiharjoitukseen ja kerrata kumpaa tahansa aikaisempaa positiota." }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => U(2), children: "Kertaa muistiharjoitus" }),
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
const cr = "musiikin-kartta:skaalapolku:v1", za = "musiikin-kartta:skaalapolku:position-2:v1", ql = "musiikin-kartta:skaalapolku:position-3:v1", Va = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ya = "musiikin-kartta:skaalapolku:active-position:v1", em = "musiikin-kartta:skaalapolku:tempo:v1", vs = 75, Su = 40, Eu = 140;
function ry() {
  try {
    const s = localStorage.getItem(em);
    if (s === null) return vs;
    const i = Number(s);
    return Number.isInteger(i) && i >= Su && i <= Eu && i % 5 === 0 ? i : vs;
  } catch {
    return vs;
  }
}
const Zl = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Yh = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Nn(s = cr) {
  try {
    const i = Number(localStorage.getItem(s));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function eu() {
  try {
    const s = localStorage.getItem(Ya);
    return s === "3" && Nn(Va) === 4 ? 3 : Nn(cr) === 4 && (s === "2" || s === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function ay() {
  try {
    return Nn(za) === 4 && localStorage.getItem(Ya) === "bridge";
  } catch {
    return !1;
  }
}
function oy({ onBack: s }) {
  const [i, o] = _.useState(eu), [u, c] = _.useState(ay), [d, m] = _.useState(() => ({
    1: Nn(cr),
    2: Nn(za),
    3: Nn(ql)
  })), [f, k] = _.useState(() => Nn(eu() === 3 ? ql : eu() === 2 ? za : cr)), y = d[i], [p, g] = _.useState(!1), [j, w] = _.useState("roots"), [b, E] = _.useState(ry), [S, $] = _.useState(null), [D, K] = _.useState(null), [z, B] = _.useState(""), Z = _.useRef(new xr()), O = _.useRef(0), A = _.useRef(null);
  function U(G) {
    const re = Math.max(Su, Math.min(Eu, G));
    E(re), Z.current.setLoopTempo(re);
    try {
      localStorage.setItem(em, String(re));
    } catch {
    }
  }
  function Q() {
    A.current?.(), O.current++, Z.current.stop(), $(null), K(null);
  }
  _.useEffect(() => {
    const G = () => {
      document.hidden && (O.current++, Z.current.stop(), $(null), K(null));
    };
    return document.addEventListener("visibilitychange", G), () => {
      document.removeEventListener("visibilitychange", G), O.current++, Z.current.stop();
    };
  }, []);
  const pe = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], V = pe.strings.flatMap((G, re) => G.map((Me) => We(re, Me))).sort((G, re) => G.midi - re.midi || re.string - G.string), W = [...V, ...V.slice(1, -1).reverse()], ne = D === null ? null : W[D], H = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], oe = pe.start, de = pe.end, J = (G) => Ye(G) === 9, ce = (G) => f < 2 ? !0 : f === 2 ? p && J(G) : j === "scale" || j === "roots" && J(G), q = V.filter((G) => ce(G.midi)).map((G) => ({
    ...G,
    label: f < 2 || f === 3 && j === "scale" ? ze(G.midi) : "A",
    kind: f < 2 && ne?.string === G.string && ne.fret === G.fret ? "playing" : J(G.midi) ? "answer" : "shape"
  }));
  async function T(G) {
    A.current?.();
    const re = ++O.current;
    Z.current.stop(), K(null), B(""), $(G);
    try {
      G === "phrase" ? await Z.current.play(H) : await Z.current.loop(W.map((Me) => Me.midi), (Me) => {
        re === O.current && K(Me);
      }, f === 2 ? b : vs);
    } catch (Me) {
      re === O.current && B(no(Me));
    } finally {
      re === O.current && ($(null), K(null));
    }
  }
  function N() {
    Q();
    const G = Math.min(4, f + 1);
    if (k(G), g(!1), w("roots"), G > y) {
      m((Me) => ({ ...Me, [i]: G }));
      const re = i === 1 ? cr : i === 2 ? za : ql;
      try {
        localStorage.setItem(re, String(G));
      } catch {
      }
    }
  }
  function te(G) {
    G > y || (Q(), k(G), g(!1), w("roots"));
  }
  function ye(G) {
    if (!(G === 2 && d[1] < 4) && !(G === 3 && Nn(Va) < 4)) {
      Q(), c(!1), o(G), k(d[G]), g(!1), w("roots"), B("");
      try {
        localStorage.setItem(Ya, String(G));
      } catch {
      }
    }
  }
  function _e() {
    if (!(d[2] < 4)) {
      Q(), c(!0), g(!1), B("");
      try {
        localStorage.setItem(Ya, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(sy, { onBack: s, onPosition: ye }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      Q(), s();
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
      oe,
      "–",
      de,
      " · 6 kieltä"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": i === 1, onClick: () => ye(1), children: "Positio 1" }),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 2,
          disabled: d[1] < 4,
          onClick: () => ye(2),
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
          disabled: Nn(Va) < 4,
          onClick: () => ye(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: Zl.map((G, re) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: re === f ? "journey-step current" : "journey-step",
        "aria-current": re === f ? "step" : void 0,
        disabled: re > y,
        onClick: () => te(re),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: re > y ? "🔒" : re < y ? "✓" : re + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: re === 4 ? `Positio ${i} harjoiteltu` : G.title })
        ]
      },
      G.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: f === 4 ? `Positio ${i} harjoiteltu` : Zl[f].title }),
        /* @__PURE__ */ a.jsx("span", { children: f === 4 ? "Valmis" : `Harjoitus ${f + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Zl[f].detail }),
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
              disabled: b <= Su,
              onClick: () => U(b - 5),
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
              disabled: b >= Eu,
              onClick: () => U(b + 5),
              children: "+ 5"
            }
          ),
          b !== vs && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => U(vs),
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
              "aria-pressed": S === "loop",
              onClick: () => S === "loop" ? Q() : void T("loop"),
              children: S === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S === "phrase" ? Q() : void T("phrase"), children: S === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        f !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: S === "loop" ? ne && f < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${ze(ne.midi, !1, !0)} · ${tn[ne.string]}-kieli, nauha ${ne.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        z && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: z }),
        f >= 1 && f <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          f === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": p, onClick: () => g((G) => !G), children: p ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => te(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          f === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Yh.map((G) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: G.value,
                    checked: j === G.value,
                    onChange: () => w(G.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: G.label })
              ] }, G.value))
            ] }),
            i !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              T("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(pi, { area: { strings: [0, 1, 2, 3, 4, 5], min: oe, max: de, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: S, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            f < 2 ? "Vihreällä merkitty A on pohjasävel." : f === 3 ? Yh.find((G) => G.value === j).note : p ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        f === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(pi, { area: { strings: [0, 1, 2, 3, 4, 5], min: oe, max: de, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: S, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (f === 1 || f === 2) && /* @__PURE__ */ a.jsx(
          Fu,
          {
            pieceId: "wayfaring",
            stage: f === 1 ? "fingering" : "memory",
            onBeforePlay: Q,
            stopHandleRef: A
          },
          `wayfaring:${f}`
        ),
        f === 3 && /* @__PURE__ */ a.jsx(Uf, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: f === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : f === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : f === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: N, children: f === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      f === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: i === 1 ? "Valmis seuraavaan positioon" : i === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: i === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : i === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => te(2), children: "Kertaa muistiharjoitus" }),
        i === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => ye(2), children: "Siirry positioon 2 →" }) : i === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: _e, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ye(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        d[1] < 4 ? "🔒 Positio 2" : d[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        d[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Nn(Va) < 4 ? "🔒 Positio 3" : d[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const ly = ["ionian", "aeolian"], fs = {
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
}, tm = (s) => "musiikin-kartta:moodipolku:" + s + ":v1", nm = "musiikin-kartta:moodipolku:active:v1", uy = (s) => {
  const i = fs[s].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, cy = (s) => [...uy(s), fs[s].positions[0]], Jh = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ka(s) {
  try {
    const i = Number(localStorage.getItem(tm(s)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Xh() {
  try {
    return localStorage.getItem(nm) === "aeolian" && Ka("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function dy({ onBack: s }) {
  const [i, o] = _.useState(Xh), [u, c] = _.useState(() => ({
    ionian: Ka("ionian"),
    aeolian: Ka("aeolian")
  })), [d, m] = _.useState(() => Ka(Xh())), [f, k] = _.useState(null), [y, p] = _.useState(null), [g, j] = _.useState(!1), [w, b] = _.useState("roots"), [E, S] = _.useState(""), [$, D] = _.useState(null), [K, z] = _.useState(null), B = _.useRef(new xr()), Z = _.useRef(0), O = _.useRef(null), A = fs[i], U = cy(i), Q = f === "scale" && y !== null ? U[y] : null;
  function pe() {
    O.current?.(), Z.current++, B.current.stop(), k(null), p(null);
  }
  _.useEffect(() => {
    const N = () => {
      document.hidden && (Z.current++, B.current.stop(), k(null), p(null));
    };
    return document.addEventListener("visibilitychange", N), () => {
      document.removeEventListener("visibilitychange", N), Z.current++, B.current.stop();
    };
  }, []);
  async function V(N, te, ye = !1) {
    O.current?.();
    const _e = ++Z.current;
    B.current.stop(), p(null), S(""), k(N);
    try {
      const G = ye ? await B.current.loop(te, void 0, 75) : await B.current.play(te, (re) => {
        _e === Z.current && N === "scale" && p(re);
      });
      return _e === Z.current && G;
    } catch (G) {
      return _e === Z.current && S(no(G)), !1;
    } finally {
      _e === Z.current && (k(null), p(null));
    }
  }
  function W(N) {
    N > u[i] || (pe(), m(N), D(null), z(null), j(!1), b("roots"), S(""));
  }
  function ne() {
    pe();
    const N = Math.min(5, d + 1);
    if (m(N), D(null), z(null), j(!1), b("roots"), N > u[i]) {
      c((te) => ({ ...te, [i]: N }));
      try {
        localStorage.setItem(tm(i), String(N));
      } catch {
      }
    }
  }
  function H(N) {
    if (!(N === "aeolian" && u.ionian < 5)) {
      pe(), o(N), m(u[N]), D(null), z(null), j(!1), b("roots"), S("");
      try {
        localStorage.setItem(nm, N);
      } catch {
      }
    }
  }
  async function oe() {
    pe(), z(null), D(null);
    const N = Math.random() < 0.5 ? "ionian" : "aeolian";
    await V("comparison", fs[N].phrase) && D(N);
  }
  const de = (N) => Ye(N) === A.tonic, J = A.positions.filter((N) => d < 2 ? !0 : d === 2 ? g && de(N.midi) : d === 4 ? w === "all" || w === "roots" && de(N.midi) : !1).map((N) => ({
    ...N,
    label: d === 2 || d === 4 && w === "roots" ? A.tonicName : ze(N.midi),
    kind: Q?.string === N.string && Q.fret === N.fret ? "playing" : de(N.midi) ? "answer" : "shape"
  })), ce = [...new Set(A.positions.map((N) => N.string))], q = Math.min(...A.positions.map((N) => N.fret)), T = Math.max(...A.positions.map((N) => N.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      pe(), s();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      ly.indexOf(i) + 1,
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": i === "ionian", onClick: () => H("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": i === "aeolian",
          disabled: u.ionian < 5,
          onClick: () => H("aeolian"),
          children: [
            "2. A-aiolinen ",
            u.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ a.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      Jh.map((N, te) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: d === te ? "journey-step current" : "journey-step",
          "aria-current": d === te ? "step" : void 0,
          disabled: te > u[i],
          onClick: () => W(te),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: te > u[i] ? "🔒" : te < u[i] ? "✓" : te + 1 }),
            /* @__PURE__ */ a.jsx("span", { children: N })
          ]
        },
        N
      )),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: d === 5 ? "journey-step current" : "journey-step",
          disabled: u[i] < 5,
          "aria-current": d === 5 ? "step" : void 0,
          onClick: () => W(5),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: u[i] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ a.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: d === 5 ? "Moodi harjoiteltu" : Jh[d] }),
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
              disabled: f !== null,
              onClick: () => {
                oe();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          $ !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            V("comparison", fs[$].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        $ !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: K !== null || f !== null,
                onClick: () => z("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: K !== null || f !== null,
                onClick: () => z("aeolian"),
                children: "A"
              }
            )
          ] }),
          K !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            K === $ ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            fs[$].tonicName,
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
          ].map(([N, te]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: N,
                checked: w === N,
                onChange: () => b(N)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: te })
          ] }, N))
        ] })
      ] }),
      d === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j((N) => !N), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      d < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": f === "scale",
          onClick: () => f === "scale" ? pe() : void V("scale", U.map((N) => N.midi)),
          children: f === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      d === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": f === "accompaniment",
          onClick: () => f === "accompaniment" ? pe() : void V("accompaniment", A.accompaniment, !0),
          children: f === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      d < 2 && f === "scale" && Q && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        ze(Q.midi, !1, !0),
        " · ",
        tn[Q.string],
        "-kieli, nauha ",
        Q.fret,
        "."
      ] }),
      d !== 3 && d !== 5 && /* @__PURE__ */ a.jsx(
        pi,
        {
          area: { strings: ce, min: q, max: T, fixed: "box" },
          marks: J,
          follow: "playing",
          playback: f,
          disabled: !0,
          caption: A.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
        Fu,
        {
          pieceId: "nooa",
          stage: d === 1 ? "fingering" : "memory",
          onBeforePlay: pe,
          stopHandleRef: O
        },
        `nooa:${d}`
      ),
      E && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: E }),
      d < 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ a.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: ne, children: d === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      d === 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          A.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => W(2), children: "Kertaa muistiharjoitus" }),
        i === "ionian" && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => H("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        i === "aeolian" && /* @__PURE__ */ a.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function hy({ onBack: s }) {
  const [i, o] = _.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(oy, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(dy, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const or = [0, 2, 4, 5, 7, 9, 11], Oa = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function fy({ onBack: s }) {
  const [i, o] = _.useState(0), [u, c] = _.useState([]), [d, m] = _.useState(!1), [f, k] = _.useState(""), [y, p] = _.useState(0), g = i >= or.length, j = or[Math.min(i, or.length - 1)], w = xs(Oa.strings, Oa.min, Oa.max).filter((B) => Ye(B.midi) === j), b = w.filter((B) => !u.includes(Ze(B))), E = b.length === 0 && !g, S = !E && d ? b[0] : void 0, $ = [
    ...w.filter((B) => u.includes(Ze(B))).map((B) => ({ ...B, kind: "answer", label: ze(B.midi) })),
    ...S ? [{ ...S, kind: "anchor", label: "?" }] : []
  ];
  function D(B) {
    if (g || E) return;
    const Z = Ze(B);
    if (Ye(B.midi) !== j) {
      p((U) => U + 1), k(`Valitsit sävelen ${ze(B.midi)}. Etsi ${ze(j)}.`);
      return;
    }
    if (u.includes(Z)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const O = [...u, Z];
    c(O), m(!1);
    const A = w.length - O.length;
    k(A ? `Oikein! ${ze(j)} löytyi ${tn[B.string]}-kieleltä (${Ii(B.fret)}). Vielä ${A}.` : `Löysit kaikki ${w.length} ${ze(j)}-säveltä tällä alueella.`);
  }
  function K() {
    E && (o((B) => B + 1), c([]), m(!1), k(""));
  }
  function z() {
    o(0), c([]), m(!1), k(""), p(0);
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
          or.length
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
        pi,
        {
          area: Oa,
          marks: $,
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
          children: f
        }
      ),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        !E && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": d,
            onClick: () => m((B) => !B),
            children: d ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        E && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: K, children: i === or.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const my = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, tu = ["C", "G", "D", "Em"], qh = ["C", "G", "D", "Em", "Am", "E", "A"], py = { min: 0, max: 3, fixed: "" };
function Zh(s) {
  const i = [...s];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function vy({ onBack: s }) {
  const [i, o] = _.useState(4), [u, c] = _.useState(() => Zh(tu)), [d, m] = _.useState(0), [f, k] = _.useState(null), [y, p] = _.useState([]), [g, j] = _.useState(0), w = d >= u.length, b = my[u[Math.min(d, u.length - 1)]], E = i === 4 ? tu : qh, S = b.frets.flatMap((O, A) => O === null ? [] : [A]), $ = b.frets.flatMap((O, A) => O === null ? [A] : []), D = { ...py, strings: S }, K = b.frets.flatMap((O, A) => O === null ? [] : [{
    ...We(A, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function z(O = i) {
    o(O), c(Zh(O === 4 ? tu : qh)), m(0), k(null), p([]), j(0);
  }
  function B(O) {
    f || w || y.includes(O) || (O === b.name ? k(O) : (p((A) => [...A, O]), j((A) => A + 1)));
  }
  function Z() {
    f && (m((O) => O + 1), k(null), p([]));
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
        pi,
        {
          area: D,
          marks: K,
          mutedStrings: $,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: E.map((O) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: f === O ? "right" : y.includes(O) ? "wrong" : "",
          disabled: !!f || y.includes(O),
          "aria-pressed": f === O,
          onClick: () => B(O),
          children: O
        },
        O
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: f ? "feedback good" : y.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: f ? `Oikein! Tämä on ${b.name}-sointu.` : y.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      f && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Z, children: d === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Ce = (s, i) => ({ first: s, ...i ? { second: i } : {} }), ks = () => [
  Ce("Gm", "F"),
  Ce("Gm"),
  Ce("B♭", "F"),
  Ce("Gm"),
  Ce("Gm", "F"),
  Ce("Gm"),
  Ce("E♭", "F"),
  Ce("Gm")
], ys = () => [
  Ce("B♭", "F"),
  Ce("Gm", "Dm"),
  Ce("E♭", "F"),
  Ce("Gm", "Dm")
], gs = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], im = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], ky = [
  { id: "intro", title: "Intro", start: 0, bars: [Ce("Gm", "F"), Ce("Gm"), Ce("B♭", "F"), Ce("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ks(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...ys(), Ce("E♭"), { ...Ce("E♭"), passingBass: "F" }],
    lyrics: gs,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Ce("Gm", "F"), Ce("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: ks(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...ys(), Ce("E♭"), Ce("F")],
    lyrics: gs
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 122,
    bars: [Ce("Gm"), Ce("Dm"), Ce("F"), Ce("C"), Ce("Gm"), Ce("Dm"), Ce("E♭"), Ce("F")]
  },
  {
    id: "verse3",
    title: "Väliosa (laulu)",
    start: 151,
    bars: ks(),
    lyrics: im
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...ys(), Ce("E♭", "F"), Ce("Gm")],
    lyrics: gs
  },
  {
    id: "outro",
    title: "Outro",
    start: 201,
    bars: [
      Ce("E♭", "F"),
      { ...Ce("Gm"), possibleChord: "Dm" },
      Ce("E♭", "F"),
      Ce("Gm", "F"),
      { ...Ce("Gm"), possibleChord: "Dm" },
      Ce("Gm", "F"),
      Ce("Gm")
    ],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Merkintä Dm? on epävarma kitaran sävelistä tehty tulkinta, ei vahvistettu sointu."
  }
], yy = [
  { id: "intro", title: "Intro", start: 0, bars: [Ce("Gm", "F"), Ce("Gm"), Ce("B♭", "F"), Ce("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ks(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...ys(), Ce("E♭"), Ce("E♭")],
    lyrics: gs
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: ks(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...ys(), Ce("E♭"), Ce("F")],
    lyrics: gs
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 111,
    bars: [Ce("Gm"), Ce("Dm"), Ce("F"), Ce("C"), Ce("Gm"), Ce("Dm"), Ce("E♭"), Ce("F")]
  },
  // Tekninen huomio (ei näytetä käyttäjälle): basso on tauolla noin 2:23–2:44,
  // ja laulu sijoittuu tämän kitaravetoisen jakson päälle.
  {
    id: "verse3",
    title: "Väliosa (laulu, kitara)",
    start: 139,
    bars: ks(),
    lyrics: im
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...ys(), Ce("B♭", "F"), Ce("Gm"), Ce("E♭", "F"), Ce("Gm")],
    lyrics: gs
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Ce("E♭", "F"), Ce("Gm", "F"), Ce("E♭", "F"), Ce("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], ws = {
  acoustic: ky,
  normal: yy
}, gy = "normal", Nu = "yksi-sointu-kaksi-askelta", Du = {
  acoustic: Nu + "-akustinen",
  normal: Nu + "-normaali"
}, sm = (s) => s === Nu || Object.values(Du).includes(s ?? "");
function jy(s) {
  const i = Object.entries(Du).find(([, o]) => o === s);
  return i ? i[0] : null;
}
const xy = (s) => Du[s], ef = (s) => {
  const i = Math.max(0, Math.floor(Number.isFinite(s) ? s : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function Bu(s, i = "acoustic") {
  const o = ws[i], u = o[s], c = o[s + 1];
  return c ? (c.start - u.start) / u.bars.length : 240 / 69;
}
function zu(s, i = "acoustic") {
  const o = ws[i], u = Math.max(0, Number.isFinite(s) ? s : 0);
  let c = 0;
  for (let g = 1; g < o.length && !(u < o[g].start); g++)
    c = g;
  const d = o[c];
  let m = 0;
  for (; m + 1 < d.bars.length && u >= kr(c, m + 1, i); )
    m++;
  const f = kr(c, m, i), k = Bu(c, i) / 4;
  let y = 1;
  for (; y < 4 && u >= f + y * k; ) y++;
  const p = d.bars[m];
  return {
    section: d,
    sectionIndex: c,
    barIndex: m,
    beat: y,
    chord: p.second && y >= 3 ? p.second : p.first
  };
}
function kr(s, i, o = "acoustic") {
  return ws[o][s].start + Bu(s, o) * i;
}
function wy(s) {
  return ws[s].flatMap((i, o) => i.bars.flatMap((u, c) => {
    const d = kr(o, c, s), m = { section: i, sectionIndex: o, barIndex: c, part: "first", chord: u.first, time: d };
    if (!u.second) return [m];
    const f = Bu(o, s) / 2;
    return [m, { ...m, part: "second", chord: u.second, time: d + f }];
  }));
}
function Sy(s, i = "acoustic", o = !1) {
  const u = ws[i], c = zu(s, i), d = c.section.bars[c.barIndex], m = c.beat >= 3 && d.second ? "second" : "first", f = wy(i), k = f.findIndex((w) => w.sectionIndex === c.sectionIndex && w.barIndex === c.barIndex && w.part === m), p = [
    ...f.slice(k + 1).map((w) => ({ ...w, wrapped: !1 })),
    ...o ? f.slice(0, k + 1).map((w) => ({ ...w, wrapped: !0 })) : []
  ].find((w) => w.chord !== c.chord) ?? null;
  let g = null;
  const j = c.sectionIndex === u.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!j || o)) {
    const w = j ? 0 : c.sectionIndex + 1, b = u[w], E = b.bars[0].first;
    g = {
      section: b,
      sectionIndex: w,
      firstChord: E,
      wrapped: j,
      continues: E === (d.second ?? d.first)
    };
  }
  return { nextChord: p, nextSection: g };
}
function Ey(s) {
  const i = s.filter((f) => f.lyrics?.length), o = (f) => 1 + (f.lyrics?.length ?? 0), u = i.reduce((f, k) => f + o(k), 0);
  let c = 0, d = 1 / 0, m = 0;
  for (let f = 0; f <= i.length; f++) {
    const k = Math.abs(u - 2 * m);
    (k < d || k === d && m >= u - m) && (c = f, d = k), f < i.length && (m += o(i[f]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const Cu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], rm = "musiikin-kartta:kappale-sointuvihjeet:v1", Ua = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, tf = {
  showChords: !0,
  level: 0,
  fadeOrder: Ua
};
function $a(s, i) {
  return !i.showChords || i.level >= i.fadeOrder[s];
}
function nf(s) {
  if (!s) return { ...tf, fadeOrder: { ...Ua } };
  try {
    const i = JSON.parse(s);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, c = { ...Ua }, d = o.fadeOrder;
    if (d && typeof d == "object") {
      const m = d;
      for (const f of Cu)
        [1, 2, 3, 4].includes(m[f]) && (c[f] = m[f]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: c
    };
  } catch {
    return { ...tf, fadeOrder: { ...Ua } };
  }
}
function Ny() {
  try {
    return nf(localStorage.getItem(rm));
  } catch {
    return nf(null);
  }
}
const Cy = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Ty(s) {
  const i = Cy.exec(s.trim());
  if (!i) return s;
  const [, o, , u = "", c = ""] = i;
  return o + "5" + u + c;
}
const by = (s, i) => i === "power" ? Ty(s) : s, My = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], _y = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Ay({ version: s, position: i, loop: o = !1, onSeek: u }) {
  const [c, d] = _.useState(Ny), [m, f] = _.useState(null), [k, y] = _.useState(!1), [p, g] = _.useState("full"), j = (H) => by(H, p), w = ws[s], b = zu(i, s), { section: E, sectionIndex: S, barIndex: $, beat: D, chord: K } = b, z = D >= 3 && E.bars[$].second ? "second" : "first", B = (H, oe, de) => `${s}:${H}:${oe}:${de}`, Z = (H, oe) => B(E.id, H, oe), O = Z($, z), A = $a(K, c), U = A && m === O, Q = (H, oe, de) => !$a(H, c) || m === Z(oe, de), pe = c.showChords && c.level === 0, V = Cu.filter((H) => $a(H, c)).length, { nextSection: W } = Sy(i, s, o), ne = !!W && $a(W.firstChord, c);
  return _.useEffect(() => {
    f(null);
  }, [O]), _.useEffect(() => {
    try {
      localStorage.setItem(rm, JSON.stringify(c));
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
            onChange: (H) => {
              d((oe) => ({ ...oe, showChords: H.target.checked })), f(null);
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
            onChange: (H) => y(H.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([H, oe]) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "radio",
              name: "song-chord-display",
              value: H,
              checked: p === H,
              onChange: () => g(H)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: oe })
        ] }, H))
      ] }),
      /* @__PURE__ */ a.jsxs("label", { className: "song-hint-level", htmlFor: "song-hint-level", children: [
        "Harjoitustaso",
        /* @__PURE__ */ a.jsx(
          "select",
          {
            id: "song-hint-level",
            value: c.level,
            disabled: !c.showChords,
            onChange: (H) => {
              const oe = Number(H.target.value);
              d((de) => ({ ...de, level: oe })), f(null);
            },
            children: My.map((H) => /* @__PURE__ */ a.jsx("option", { value: H.value, children: H.label }, H.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: V === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${V}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: Cu.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
        H,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": H + ": piilotusvaihe",
            value: c.fadeOrder[H],
            onChange: (oe) => {
              const de = Number(oe.target.value);
              d((J) => ({ ...J, fadeOrder: { ...J.fadeOrder, [H]: de } })), f(null);
            },
            children: _y.map((oe) => /* @__PURE__ */ a.jsx("option", { value: oe.value, children: oe.label }, oe.value))
          }
        )
      ] }, H)) })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "song-chord-toolbar", children: [
      /* @__PURE__ */ a.jsxs("label", { htmlFor: "song-section-jump", children: [
        "Harjoiteltava osa",
        /* @__PURE__ */ a.jsx(
          "select",
          {
            id: "song-section-jump",
            value: E.id,
            onChange: (H) => {
              const oe = w.find((de) => de.id === H.target.value);
              oe && u(oe.start);
            },
            children: w.map((H) => /* @__PURE__ */ a.jsxs("option", { value: H.id, children: [
              ef(H.start),
              " · ",
              H.title
            ] }, H.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          A && !U ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: A && !U ? "?" : j(K) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            E.title,
            ", tahti ",
            $ + 1,
            ", isku ",
            D,
            "/4"
          ] }),
          A && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => f(U ? null : O),
              children: U ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        W && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: ne ? "?" : j(W.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": E.title + ": tahdit", children: E.bars.map((H, oe) => {
      const de = oe === $, J = de && (D < 3 || !H.second), ce = de && D >= 3 && !!H.second, q = Q(H.first, oe, "first"), T = H.second ? Q(H.second, oe, "second") : !1, N = (q ? j(H.first) : "sointu piilossa") + (H.second ? " " + (T ? j(H.second) : "sointu piilossa") : "") + (pe && H.passingBass ? " (basson kulku " + H.passingBass + ")" : "") + (pe && H.possibleChord ? " (" + j(H.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (de ? " active" : ""),
          "aria-pressed": de,
          "aria-label": "Tahti " + (oe + 1) + ": " + N + ". Siirry kohtaan " + ef(kr(S, oe, s)),
          onClick: () => u(kr(S, oe, s)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              oe + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: J && q ? "now" : "", children: q ? j(H.first) : "?" }),
              H.second && /* @__PURE__ */ a.jsx("strong", { className: ce && T ? "now" : "", children: T ? j(H.second) : "?" })
            ] }),
            pe && H.passingBass && /* @__PURE__ */ a.jsxs("small", { children: [
              "Basso: (",
              H.passingBass,
              "), isku 4"
            ] }),
            pe && H.possibleChord && /* @__PURE__ */ a.jsxs("small", { children: [
              "Mahdollinen (",
              j(H.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        oe
      );
    }) }),
    k ? /* @__PURE__ */ a.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ a.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: Ey(w).map((H, oe) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: H.map((de) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ a.jsx("h5", { children: de.title }),
        de.lyrics?.map((J, ce) => /* @__PURE__ */ a.jsx("p", { children: J }, ce))
      ] }, de.id)) }, oe)) }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : E.lyrics && /* @__PURE__ */ a.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ a.jsxs("h4", { children: [
        E.title,
        ": sanat"
      ] }),
      E.lyrics.map((H, oe) => /* @__PURE__ */ a.jsx("p", { children: H }, oe))
    ] }),
    pe && E.note && /* @__PURE__ */ a.jsx("p", { className: "song-chord-note", children: E.note })
  ] });
}
const Ja = 7, Py = { name: "bluesasteikko", base: Ke.SCALES.mp.base, add: [[6, "♭5"]] }, nu = [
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
    scale: Py,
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
function Ry(s) {
  return Ke.scaleNotes(s).map(([i, o]) => Ke.noteName(Ja, i, o));
}
const am = (s) => s === "pentatonic" ? 5 : 7;
function Ly(s, i, o) {
  const u = i.filter((f) => f >= 1 && f <= am(s.system)), c = Ke.fingeringBoxes(Ja, s.scale, s.system, u, o);
  if (s.id !== "blues") return c;
  const d = s.scale.add.map(([f]) => (Ja + f) % 12), m = (f, k) => k >= 0 && k <= o && d.includes((Ke.OPEN_PITCHES[f] + k) % 12);
  return c.map((f) => ({ ...f, positions: f.positions.map((k) => {
    const y = k.strings.map((g, j) => {
      if (!g.length) return g;
      const w = g[g.length - 1];
      return m(j, w + 1) ? [...g.slice(0, -1), w + 1] : g;
    }), p = y.flat();
    return { ...k, strings: y, start: Math.min(...p), end: Math.max(...p) };
  }) }));
}
const sf = 17;
function Oy({ open: s }) {
  const [i, o] = _.useState("mp"), [u, c] = _.useState({ pentatonic: [], "3nps": [] }), [d, m] = _.useState(!1), [f, k] = _.useState(!1), y = _.useRef(null), p = nu.find((S) => S.id === i) ?? nu[0], g = u[p.system], j = Ly(p, g, sf), w = j.some((S) => S.positions.length > 0), b = Ke.renderBoard(Ja, p.scale, sf, {
    automatic: !0,
    boxes: j,
    onlyBoxNotes: w && d,
    label: p.title + (g.length ? ", " + g.map((S) => "boksi " + S).join(", ") : "")
  });
  _.useEffect(() => {
    const S = y.current;
    !S || !s || j.length === 1 && Ke.revealPositions(S, ".box-highlight");
  }, [b, s]);
  function E(S, $) {
    c((D) => ({ ...D, [p.system]: $ ? [...D[p.system], S].sort((K, z) => K - z) : D[p.system].filter((K) => K !== S) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (S) => o(S.target.value), children: nu.map((S) => /* @__PURE__ */ a.jsx("option", { value: S.id, children: S.title }, S.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: p.title }),
      /* @__PURE__ */ a.jsx("span", { children: Ry(p.scale).join(" · ") })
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
      p.scale.add.length > 0 && /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("span", { className: "swatch", style: { background: "#f0a13c" } }),
        p.id === "blues" ? "Bluessävel D♭ (♭5)" : "Mollin lisäsävel"
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-box-settings", open: f, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (S) => {
        S.preventDefault(), k(($) => !$);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: p.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: am(p.system) }, (S, $) => $ + 1).map((S) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": S, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: S,
            checked: g.includes(S),
            onChange: ($) => E(S, $.target.checked)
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
            onChange: (S) => m(S.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: w ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const Mt = ["backing", "guitar", "vocals"], $y = 0.05, Iy = 5e-3;
function Fy(s) {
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
const hi = 1152, Dy = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], By = [44100, 48e3, 32e3];
function Ha(s) {
  let i = 0;
  for (s.length >= 10 && s[0] === 73 && s[1] === 68 && s[2] === 51 && (i = 10 + ((s[6] & 127) << 21 | (s[7] & 127) << 14 | (s[8] & 127) << 7 | s[9] & 127) + (s[5] & 16 ? 10 : 0)); i + 4 <= s.length && !(s[i] === 255 && (s[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, c = 0, d = i;
  for (; d + 4 <= s.length && s[d] === 255 && (s[d + 1] & 224) === 224; ) {
    const w = s[d + 1], b = s[d + 2], E = s[d + 3];
    if ((w >> 3 & 3) !== 3 || (w >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const S = Dy[b >> 4 & 15] * 1e3, $ = By[b >> 2 & 3];
    if (!S || !$) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${d}`);
    const D = Math.floor(144 * S / $) + (b >> 1 & 1);
    if (d + D > s.length) break;
    if (!u)
      u = $, c = (E >> 6 & 3) === 3 ? 1 : 2;
    else if ($ !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(d), d += D;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let m = 0, f = 0, k = 0;
  const y = o[0] + 4 + (c === 1 ? 17 : 32), p = String.fromCharCode(...s.subarray(y, y + 4));
  if (p === "Xing" || p === "Info") {
    k = 1;
    const w = s[y + 7], b = y + 8 + (w & 1 ? 4 : 0) + (w & 2 ? 4 : 0) + (w & 4 ? 100 : 0) + (w & 8 ? 4 : 0), E = s.subarray(b, b + 4);
    if (b + 24 <= o[1] && E.length === 4 && [...E].every((S) => S >= 32 && S < 127)) {
      const S = b + 21;
      m = s[S] << 4 | s[S + 1] >> 4, f = (s[S + 1] & 15) << 8 | s[S + 2];
    }
  }
  const g = Uint32Array.from(o.slice(k)), j = Math.max(0, g.length * hi - m - f);
  return { sampleRate: u, channels: c, frameOffsets: g, dataEnd: d, delay: m, padding: f, length: j };
}
const om = 2, zy = 1;
function iu(s, i, o, u = 0) {
  const c = i + s.delay, d = c + o, m = s.frameOffsets.length, f = Math.max(0, Math.floor(c / hi) - om), k = Math.min(m, Math.ceil(d / hi) + zy + Math.ceil(u / hi));
  return { firstFrame: f, endFrame: k, skip: c - f * hi + u };
}
const Vy = [[100, 160], [1e3, 1060], [3e3, 3060]], dr = 2048, Dn = (om + 1) * hi;
function lm(s) {
  if (s.length < Dn + dr) return !1;
  let i = 0;
  for (let o = Dn; o < Dn + dr; o++) i += s[o] * s[o];
  return i >= 1e-6;
}
function Ky(s, i, o, u, c = 1700) {
  if (!lm(i)) return null;
  const d = u * hi - o.delay;
  let m = null, f = 1 / 0;
  for (let y = 0; y <= c; y++) {
    const p = d - y;
    if (p + Dn < 0 || p + Dn + dr > s.length) continue;
    let g = 0;
    for (let j = Dn; j < Dn + dr && g < f; j += 8) g = Math.max(g, Math.abs(i[j] - s[p + j]));
    g < f && (f = g, m = y);
  }
  if (m === null) return null;
  let k = 0;
  for (let y = Dn; y < Dn + dr; y++) k = Math.max(k, Math.abs(i[y] - s[d - m + y]));
  return k <= 1e-4 ? m : null;
}
function su(s, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return s.slice(i.frameOffsets[o.firstFrame], u);
}
function Uy(s, i) {
  let o;
  try {
    o = Ha(s);
  } catch {
    return null;
  }
  const u = o.frameOffsets;
  if (u.length < 3) return null;
  const c = u[0], d = u[1] - c;
  for (let k = 2; k < u.length; k++) if (u[k] - u[k - 1] !== d) return null;
  const m = Math.floor((i - c) / d);
  if (m < u.length || c + m * d !== i) return null;
  const f = new Uint32Array(m);
  for (let k = 0; k < m; k++) f[k] = c + k * d;
  return { ...o, frameOffsets: f, dataEnd: i, length: Math.max(0, m * hi - o.delay - o.padding) };
}
function Hy(s) {
  return s.length < 10 ? null : (s[0] === 73 && s[1] === 68 && s[2] === 51 ? 10 + ((s[6] & 127) << 21 | (s[7] & 127) << 14 | (s[8] & 127) << 7 | s[9] & 127) + (s[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class Wy {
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
          o?.removeEventListener("abort", m), u();
        },
        reject: (f) => {
          o?.removeEventListener("abort", m), c(f);
        }
      }, m = () => {
        this.waiters = this.waiters.filter((f) => f !== d), d.reject(o.reason);
      };
      this.waiters.push(d), o?.addEventListener("abort", m, { once: !0 });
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
const rf = 16, Gy = 0.8;
function Qy(s, i) {
  if (s.done) return !0;
  const o = s.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], c = (s.total - u) / i, d = u + c * rf + 4 * (o.frameOffsets[1] - u);
  if (s.received < d) return !1;
  const m = s.rate();
  if (m === null) return !1;
  const f = s.total - Gy * m * Math.max(0, i - rf);
  return s.received >= f;
}
const Yy = 10, af = 4, Jy = 6, Xy = 400, qy = 256, Zy = 480;
class of extends Error {
}
class lf extends Error {
}
const um = (s, i) => i ? um(i, s % i) : s, uf = (s, i) => i < s.frameOffsets.length ? s.frameOffsets[i] : s.dataEnd;
class ru {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((d, m) => fetch(d, m)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((d, m) => setInterval(d, m)), this.clearIntervalImpl = o.clearInterval ?? ((d) => clearInterval(d)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((d) => new Promise((m) => setTimeout(m, d)));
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
      const m = {};
      if (this.progressive) {
        const j = await this.loadProgressive(i, u, d);
        if (!c()) return "peruttu";
        Object.assign(m, j);
      } else {
        const j = await Promise.all(Mt.map(async (w) => {
          const b = await this.fetchImpl(i[w], { signal: u.signal });
          if (!b.ok) throw new Error(`${w}: HTTP ${b.status}`);
          const E = new Uint8Array(await b.arrayBuffer());
          return this.record("ladattu", { track: w, bytes: E.byteLength, kesto: Math.round(this.now() - d) }), E;
        }));
        if (!c()) return "peruttu";
        Mt.forEach((w, b) => {
          m[w] = { bytes: j[b], layout: Ha(j[b]) };
        }), this.setState("puretaan");
      }
      if (new Set(Mt.map((j) => m[j].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = m.backing.layout.sampleRate, y = Math.max(...Mt.map((j) => m[j].layout.channels));
      (k !== this.rate || y !== this.channels) && (this.slots = []), this.rate = k, this.channels = y;
      const p = this.grid;
      if (p > Zy) throw new lf(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...Mt.map((j) => m[j].layout.length)) / p) * p, this.data = m, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: p }), this.decoderDelay === null && await this.calibrate(m, c), !c()) return "peruttu";
      const g = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((j) => Qy(j, this.duration)); ) {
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
    } catch (m) {
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = m instanceof Error ? m.message : String(m), this.errorKind = m instanceof of ? "kalibrointi" : m instanceof lf ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    }, Xy), this.pump(), !0;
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
    const u = this.context.currentTime * this.context.sampleRate, c = o.items.findIndex((d, m) => m > 0 && d.timelineStart === 0 && d.frame > u);
    if (c > 0) {
      const d = o.items.splice(c);
      for (const m of d) this.stopItem(m);
      o.nextFrame = d[0].frame, o.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, o) {
    const u = this.levels[i].gain;
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, Iy) : u.value = o;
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
    await c.ready?.(uf(c.layout, d.endFrame));
    const m = await this.decoder().decodeAudioData(su(c.bytes, c.layout, d).buffer);
    return Array.from({ length: m.numberOfChannels }, (f, k) => m.getChannelData(k).slice(d.skip, d.skip + u));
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
    const m = await Promise.all(Mt.map(async (f) => {
      const k = await this.fetchImpl(i[f], { signal: c.signal });
      if (!k.ok) throw new Error(`${f}: HTTP ${k.status}`);
      const y = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(y) || y <= 0) {
        const w = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: f, bytes: w.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [f, { bytes: w, layout: Ha(w) }];
      }
      const p = new Wy(y, this.now);
      d.push(p), p.run(k.body).then(() => {
        p.done && this.record("ladattu", { track: f, bytes: y, kesto: Math.round((p.doneAt ?? this.now()) - u), virta: !0 });
      }), await p.waitForBytes(10);
      const g = Math.min(y, Hy(p.bytes.subarray(0, p.received)) ?? y);
      await p.waitForBytes(g), this.record("ensitavut", { track: f, kesto: Math.round((p.firstByteAt ?? this.now()) - u) });
      let j = Uy(p.bytes.subarray(0, Math.max(g, p.received)), y);
      if (j || (this.record("virta-ei-ennustetta", { track: f }), await p.waitForBytes(y), j = Ha(p.bytes)), p.useLayout(j), p.error) throw p.error;
      return [f, { bytes: p.bytes, layout: j, ready: (w, b) => p.waitForBytes(w, b), has: (w) => p.has(w) }];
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
    for (const m of Mt) {
      const f = i[m].layout.frameOffsets.length, k = Vy.filter(([, y]) => f > y + 2);
      if (!k.length && f >= 16) {
        const y = Math.max(4, Math.floor(f / 3));
        k.push([y, Math.min(f - 2, y + 60)]);
      }
      for (const [y, p] of k) d.push([m, y, p]);
    }
    d.sort((m, f) => m[2] - f[2]);
    for (const [m, f, k] of d) {
      const { bytes: y, layout: p } = i[m];
      if (await i[m].ready?.(p.frameOffsets[k]), !o()) return;
      const g = await u.decodeAudioData(su(y, p, { firstFrame: f, endFrame: k }).buffer);
      if (!o()) return;
      if (!lm(g.getChannelData(0))) {
        c.push(`${m}@${f}: hiljainen`);
        continue;
      }
      const j = await u.decodeAudioData(y.slice(0, p.frameOffsets[k]).buffer);
      if (!o()) return;
      const w = Ky(j.getChannelData(0), g.getChannelData(0), p, f);
      if (w !== null) {
        this.decoderDelay = w, this.record("kalibroitu", { track: m, kehys: f, dekooderiviive: w });
        return;
      }
      c.push(`${m}@${f}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new of("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / um(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(Yy * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), o = i.find((u) => !u.ready || u.gen !== this.gen);
    if (o) return o;
    if (i.length && this.slots.length >= af) return i.reduce((u, c) => u.used <= c.used ? u : c);
    if (this.slots.length < af) {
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
    const d = this.data, m = this.freeSlot();
    if (!m || !d) return Promise.resolve(null);
    const f = Math.min(this.segmentLength, this.length - i), k = { gen: o, start: i, length: f, promise: Promise.resolve(null) };
    return k.promise = this.fill(m, d, o, i, f).finally(() => {
      this.pending = this.pending.filter((y) => y !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, o, u, c, d) {
    Object.assign(i, { gen: u, start: c, length: d, ready: !1, filling: !0 });
    const m = this.now();
    try {
      const f = this.decoder(), k = this.missingBytes(o, c, d);
      if (k)
        try {
          await k();
        } catch (p) {
          if (u !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw p;
        }
      const y = await Promise.all(Mt.map(async (p) => {
        const { bytes: g, layout: j } = o[p], w = iu(j, c, d, this.decoderDelay ?? 0), b = await f.decodeAudioData(su(g, j, w).buffer);
        return { track: p, buffer: b, plan: w };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: p, buffer: g, plan: j } of y) {
        const w = i.buffers[p];
        for (let b = 0; b < w.numberOfChannels; b++) {
          const E = g.getChannelData(Math.min(b, g.numberOfChannels - 1)).subarray(j.skip, j.skip + d);
          w.copyToChannel(E, b, 0), E.length < d && (w.copyToChannel(new Float32Array(d - E.length), b, E.length), this.record("pala-lyhyt", { track: p, start: c, puuttuu: d - E.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: d / this.rate, kesto: Math.round(this.now() - m) }), i;
    } catch (f) {
      throw i.filling = !1, i.gen = -1, f;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const c = Mt.map((d) => uf(i[d].layout, iu(i[d].layout, o, u, this.decoderDelay ?? 0).endFrame));
    return Mt.every((d, m) => i[d].has?.(c[m]) ?? !0) ? null : (d) => Promise.all(Mt.map((m, f) => i[m].ready?.(c[f], d)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, o) {
    const u = this.data, c = this.gen, d = (k) => k.gen === c && o >= k.start && o < k.start + k.length;
    if (!u || this.slots.some((k) => k.ready && d(k)) || this.pending.some(d)) return !1;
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
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= Jy) return;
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
    const c = this.context.sampleRate, d = u - o.start, m = o.length - d, f = Math.ceil((this.context.currentTime + $y) * c);
    let k = i.nextFrame ?? f;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * c) + qy && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * c - i.nextFrame) / c * 1e3) }), k = f);
    const y = k / c, p = Math.round(m * c / this.rate), g = Mt.map((w) => {
      const b = this.context.createBufferSource();
      return b.buffer = o.buffers[w], b.connect(this.inputs[w]), b.start(y, d / this.rate), b.stop((k + p) / c), b;
    }), j = { slot: o, frame: k, timelineStart: u, length: m, sources: g, done: !1 };
    o.users++, g[0].onended = () => this.finished(i, j), i.items.push(j), i.items.length === 1 ? this.record("soitto", { when: y, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: y, offset: u / this.rate, pituus: m / this.rate }), i.nextFrame = k + p, i.nextTimeline = u + m;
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
const eg = 250, tg = 1e3, cm = 0.5, ng = 2e3, ig = 4e3;
class sg {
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
  status(i = eg) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const c = this.samples[u], d = o.wall - c.wall;
      if (d < i) continue;
      return (o.context - c.context) * 1e3 < cm * d ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function Tu(s, i, o) {
  return new Promise((u, c) => {
    const d = setTimeout(() => c(new Error(`${o}: aikaraja ${i} ms`)), i);
    s.then((m) => {
      clearTimeout(d), u(m);
    }, (m) => {
      clearTimeout(d), c(m);
    });
  });
}
async function rg(s, i = ig) {
  try {
    await Tu(s.resume(), i, "resume");
  } catch {
  }
}
async function ag(s, i = ng) {
  try {
    return s.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof s.suspend == "function" && s.state === "running" && await Tu(s.suspend(), i, "suspend"), s.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await Tu(s.resume(), i, "resume"), s.state !== "running" ? { ok: !1, reason: `tila ${s.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", c = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${c}` : c };
  }
}
async function og(s, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (c) => new Promise((d) => setTimeout(d, c))
} = {}) {
  const c = s(), d = o();
  await u(i);
  const m = (s() - c) * 1e3, f = o() - d;
  return m >= cm * Math.max(i, f);
}
const lg = 2e3, au = { visible: !1, text: "", percent: null, announce: "" };
function ug(s) {
  return s.complete ? 100 : s.total ? Math.min(99, Math.floor(s.received / s.total * 100)) : null;
}
class cg {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), au;
    if (!i.complete) {
      this.doneUntil = 0;
      const c = ug(i);
      if (c === null && o === "ladataan") return au;
      this.sawIncomplete = !0;
      const d = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, c === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: d } : { visible: !0, text: `Ladattu ${c} %`, percent: c, announce: d };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + lg, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : au;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const dg = { visible: !1, text: "", percent: null, announce: "" }, hg = 1e3;
function fg({ read: s, state: i }) {
  const o = _.useRef(new cg()), [u, c] = _.useState(dg), d = _.useRef(s);
  d.current = s, _.useEffect(() => {
    const f = setInterval(() => {
      const k = d.current(), y = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      c((p) => p.visible === y.visible && p.text === y.text && p.percent === y.percent && (y.announce === "" || p.announce === y.announce) && (y.visible || p.announce === "") ? p : { ...y, announce: y.visible ? y.announce || p.announce : "" });
    }, hg);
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
const mg = _.memo(fg, (s, i) => s.state === i.state), Vu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), pg = Vu.get("soitin") === "vanha", cn = !pg, dm = cn && typeof navigator < "u" && navigator.webdriver === !0, vg = dm && Vu.get("naytetaajuus") === "44100" ? 44100 : 48e3, kg = cn && Vu.get("lataus") !== "koko";
function yg() {
  const s = new URL(location.href);
  return s.searchParams.set("soitin", "vanha"), s.pathname + s.search + s.hash;
}
const gg = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let hm = null;
function jg() {
  return jy(new URLSearchParams(location.search).get("kappale")) ?? hm ?? gy;
}
function xg(s) {
  hm = s;
  const i = new URL(location.href);
  sm(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", xy(s)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const wg = {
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
}, cf = 1e-3;
function df(s, i) {
  try {
    s.currentTime = i;
  } catch {
  }
}
function hf(s) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const i = Math.floor(s);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Sg({ onBack: s }) {
  const i = _.useRef(null), o = _.useRef(null), u = _.useRef(null), c = _.useRef(0), d = _.useRef(new Kf()), m = _.useRef(null), f = _.useRef(null), k = _.useRef(0), y = _.useRef(new sg()), p = _.useRef(!1), g = _.useRef(!1), j = _.useRef(!1), [w, b] = _.useState(""), [E, S] = _.useState(!1), [$, D] = _.useState("tyhja"), [K, z] = _.useState(!1), [B, Z] = _.useState(jg), O = wg[B], [A, U] = _.useState(!1), [Q, pe] = _.useState(!0), [V, W] = _.useState(!0), [ne, H] = _.useState(!1), [oe, de] = _.useState(!1), [J, ce] = _.useState(!1), [q, T] = _.useState(ok), [N] = _.useState(() => xk()), te = _.useRef(null), [ye, _e] = _.useState(""), [G, re] = _.useState(0), [Me, De] = _.useState(0), [se, le] = _.useState("");
  function ue(I = !1, fe, ae) {
    const he = i.current;
    if (he)
      for (const me of [o.current, u.current])
        me && (!fe || me === fe) && d.current.align(he, me, I, void 0, ae);
  }
  function Se() {
    return [
      ["backing", i.current, !0],
      ["guitar", o.current, Q],
      ["vocals", u.current, V]
    ];
  }
  function Ae(I = q, fe) {
    if (cn) {
      const ae = f.current?.player;
      if (ae) for (const [he, , me] of Se()) ae.setLevel(he, Wl(he, I, fe?.[he] ?? me));
      return;
    }
    for (const [ae, he, me] of Se()) {
      if (!he) continue;
      const xe = Wl(ae, I, fe?.[ae] ?? me);
      if (N === "webaudio" && te.current?.routed(he))
        te.current.setLevel(he, xe);
      else
        try {
          he.volume = Wl(ae, I);
        } catch {
        }
    }
  }
  function ge(I) {
    T(I), lk(I), Ae(I);
  }
  function je() {
    if (cn) {
      const I = f.current?.player;
      I?.playing && re(I.pause());
    }
    c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), U(!1);
  }
  function Ee(I) {
    if (I !== B) {
      cn && (k.current++, f.current?.player.release()), m.current = null, je();
      for (const fe of [i.current, o.current, u.current])
        if (fe)
          try {
            fe.currentTime = 0;
          } catch {
          }
      re(0), De(0), le(""), S(!1), b(""), Z(I), xg(I);
    }
  }
  function $e(I) {
    if (cn) {
      const he = f.current?.player, me = Math.max(0, Math.min(I, Me > 0 ? Me : I));
      re(me), he?.state === "valmis" ? (m.current = null, he.seek(me)) : m.current = me;
      return;
    }
    const fe = i.current;
    if (!fe || !Number.isFinite(I)) return;
    const ae = Math.max(0, Math.min(I, Number.isFinite(fe.duration) ? fe.duration : I));
    m.current = ae, re(ae), df(fe, ae);
  }
  function Pe(I) {
    const fe = m.current;
    if (fe === null || I !== i.current || I.seeking) return;
    const ae = Number.isFinite(I.duration) ? Math.min(fe, I.duration) : fe;
    if (ae !== fe && (m.current = ae, re(ae)), Math.abs(I.currentTime - ae) < cf) return;
    const he = I.seekable;
    for (let me = 0; me < he.length; me++)
      if (he.start(me) <= ae && ae <= he.end(me)) {
        df(I, ae);
        return;
      }
  }
  function Be(I) {
    if (I !== i.current) return;
    const fe = m.current;
    if (fe === null)
      re(I.currentTime);
    else if (I.readyState >= 1 && !I.seeking && Math.abs(I.currentTime - fe) < cf) {
      m.current = null, ue(!0);
      return;
    }
    I.paused || ue();
  }
  function Ge() {
    if (f.current) return f.current;
    try {
      const I = Fy({ sampleRate: vg }), fe = new ru(I, { progressive: kg });
      return fe.onStateChange = D, fe.onWaitingChange = z, fe.onError = (ae) => {
        const he = fe.position();
        m.current = he, U(!1), re(he), le(`Toisto keskeytyi (${ae}). Paina Soita uudelleen.`);
      }, fe.onEnded = () => {
        U(!1), re(fe.duration);
      }, I.onstatechange = () => {
        I.state === "interrupted" && (j.current = !0), I.state !== "running" && fe.playing && (re(fe.pause()), U(!1));
      }, y.current.reset(), p.current = !1, f.current = { context: I, player: fe }, j.current = !1, Ae(), fe.setLoop(ne), dm && (window.__kappaleD1 = { context: I, player: fe }), f.current;
    } catch (I) {
      return le("Web Audio ei ole käytettävissä tässä selaimessa. " + (I instanceof Error ? I.message : "")), S(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const I = f.current;
    f.current = null, I && (I.context.onstatechange = null, I.player.dispose(), I.context.close().catch(() => {
    })), y.current.reset(), p.current = !1, delete window.__kappaleD1;
  }
  async function Je(I, fe) {
    g.current = !0, b("Palautetaan ääntä…");
    try {
      const ae = await ag(I), he = ae.ok && await og(() => I.currentTime);
      if (fe !== k.current) return !1;
      if (y.current.reset(), he)
        return p.current = !1, !0;
      if (ae.reason?.startsWith("NotAllowedError"))
        return le("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const me = m.current ?? f.current?.player.position() ?? 0;
      return Fe(), m.current = me, re(me), D("tyhja"), le("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, b("");
    }
  }
  function rt() {
    const I = f.current?.player, fe = m.current ?? (I?.state === "valmis" ? I.position() : G);
    Fe(), m.current = fe > 0 ? fe : null, re(fe), D("tyhja");
  }
  async function Ot() {
    if (g.current) return;
    b("");
    const I = f.current?.player;
    if (I && (I.state === "ladataan" || I.state === "puretaan")) {
      k.current++, I.cancel();
      return;
    }
    j.current && f.current && !A && rt();
    const fe = Ge();
    if (!fe) return;
    const { context: ae, player: he } = fe;
    if (A) {
      re(he.pause()), U(!1);
      return;
    }
    const me = ae.state === "running" ? Promise.resolve() : rg(ae);
    le(""), S(!1);
    const xe = ++k.current;
    if (he.state !== "valmis") {
      const tt = await he.load({ backing: O.backing, guitar: O.guitar, vocals: O.vocals });
      if (xe !== k.current) return;
      if (tt === "virhe") {
        const vt = he instanceof ru ? he.errorKind : "lataus", Et = vt === "kalibrointi" || vt === "naytetaajuus";
        le(Et ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${he.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), S(Et);
        return;
      }
      if (tt !== "valmis") return;
      De(he.duration);
    }
    if (await me, xe !== k.current) return;
    if (j.current) {
      b("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (ae.state !== "running") {
      le(`Ääni ei käynnistynyt (Web Audio: ${ae.state}). Paina Soita uudelleen.`);
      return;
    }
    if (p.current || y.current.status() === "stalled") {
      if (!await Je(ae, xe) || xe !== k.current) return;
      if (j.current) {
        b("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
        return;
      }
    }
    m.current !== null && (he.seek(m.current), m.current = null);
    let Oe = he.position();
    if (Oe >= he.duration - 0.05 && (Oe = 0), !he.play(Oe)) {
      le("Toisto epäonnistui. Paina Soita uudelleen.");
      return;
    }
    re(Oe), U(!0);
  }
  async function at() {
    if (cn) {
      await Ot();
      return;
    }
    const I = i.current, fe = o.current, ae = u.current;
    if (!I || !fe || !ae) return;
    if (A) {
      je();
      return;
    }
    le("");
    const he = m.current ?? I.currentTime;
    if (Number.isFinite(I.duration) && he >= I.duration - 0.05 && $e(0), Pe(I), N === "webaudio") {
      const Oe = te.current ??= new Ek(), tt = Oe.unlock() && [I, fe, ae].map((vt) => Oe.route(vt)).every(Boolean);
      _e(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Ae(), fe.muted = !Q, ae.muted = !V, ue(!0, void 0, ck);
    const me = ++c.current;
    Q || fe.pause(), V || ae.pause();
    const xe = [I, ...Q ? [fe] : [], ...V ? [ae] : []];
    if (!Vf(xe)) {
      hk(xe);
      const Oe = await fk(xe, dk, () => me !== c.current);
      if (Oe === "ohitettu" || me !== c.current) return;
      if (Oe === "virhe") {
        je(), le("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (d.current.hold(performance.now() + Rh), await Promise.all(xe.map((Oe) => Oe.play())), me !== c.current) return;
      if (d.current.hold(performance.now() + Rh), ue(), U(!0), N === "webaudio" && te.current?.routed(I)) {
        const Oe = te.current;
        setTimeout(() => {
          me === c.current && Oe.state !== "running" && le(`Ääni ei käynnistynyt (Web Audio: ${Oe.state}). Pysäytä ja soita uudelleen.${Oe.lastError ? " " + Oe.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (me !== c.current) return;
      je(), le("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function Ve(I, fe, ae) {
    if (!I) return;
    if (I.muted = !fe, !fe) {
      I.pause();
      return;
    }
    !i.current || !A || (ue(!0, I), I.play().catch(() => le(ae + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function nt(I) {
    pe(I), Ae(q, { guitar: I }), Ve(o.current, I, "Kitararaita");
  }
  function _t(I) {
    W(I), Ae(q, { vocals: I }), Ve(u.current, I, "Lauluraita");
  }
  return _.useEffect(() => {
    const I = () => {
      document.hidden && je();
    };
    return document.addEventListener("visibilitychange", I), () => {
      document.removeEventListener("visibilitychange", I), c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), te.current?.close(), Fe();
    };
  }, []), _.useEffect(() => {
    if (!cn) return;
    const I = y.current, fe = () => {
      I.reset(), document.hidden && f.current && (j.current = !0);
    };
    document.addEventListener("visibilitychange", fe);
    const ae = gg(), he = () => {
      ae?.state === "interrupted" && f.current && (j.current = !0);
    };
    ae?.addEventListener?.("statechange", he);
    const me = setInterval(() => {
      const xe = f.current;
      if (!xe || document.hidden || xe.context.state !== "running" || g.current) {
        I.reset();
        return;
      }
      I.sample(xe.context.currentTime, performance.now()), !(!xe.player.playing || I.status(tg) !== "stalled") && (p.current = !0, re(xe.player.pause()), U(!1), le("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(me), document.removeEventListener("visibilitychange", fe), ae?.removeEventListener?.("statechange", he);
    };
  }, []), _.useEffect(() => {
    Ae();
  }, [B]), _.useEffect(() => {
    f.current?.player.setLoop(ne);
  }, [ne]), _.useEffect(() => {
    if (!cn || !A) return;
    let I = 0, fe = "", ae = 0;
    const he = () => {
      const me = f.current?.player;
      if (me?.playing) {
        const xe = me.audiblePosition(), Oe = zu(xe, B), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
        (tt !== fe || vt - ae > 250) && (fe = tt, ae = vt, re(xe));
      }
      I = requestAnimationFrame(he);
    };
    return I = requestAnimationFrame(he), () => cancelAnimationFrame(I);
  }, [A, B]), /* @__PURE__ */ a.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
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
          value: B,
          onChange: (I) => Ee(I.target.value),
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
        }, children: A ? "■ Tauko" : $ === "ladataan" || $ === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: Me > 0 ? Me : 1,
            step: 0.1,
            value: Math.min(G, Me > 0 ? Me : 1),
            disabled: Me <= 0,
            onChange: (I) => $e(Number(I.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          hf(G),
          " / ",
          hf(Me)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: Q,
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
              checked: V,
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
              checked: ne,
              onChange: (I) => H(I.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": N, children: [
          /* @__PURE__ */ a.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ a.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            q > 0 && /* @__PURE__ */ a.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            q > 50 && /* @__PURE__ */ a.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: q,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": q + " %",
              onChange: (I) => ge(Number(I.target.value))
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-hidden": "true", children: [
            q,
            " %"
          ] })
        ] })
      ] }),
      ye && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: ye }),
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
      se && /* @__PURE__ */ a.jsxs("p", { className: "backing-error", role: "alert", children: [
        se,
        E && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          " ",
          /* @__PURE__ */ a.jsx("a", { href: yg(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      w && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: w }),
      cn && K && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(mg, { state: $, read: () => {
        const I = f.current?.player;
        return I instanceof ru ? { status: I.downloadStatus, state: I.state } : null;
      } }),
      !cn && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: i,
            src: O.backing,
            preload: "metadata",
            loop: ne,
            onLoadedMetadata: (I) => {
              I.currentTarget === i.current && (De(I.currentTarget.duration), Pe(I.currentTarget));
            },
            onProgress: (I) => Pe(I.currentTarget),
            onCanPlay: (I) => Pe(I.currentTarget),
            onTimeUpdate: (I) => Be(I.currentTarget),
            onEnded: (I) => {
              I.currentTarget !== i.current || I.currentTarget.loop || (m.current = null, o.current?.pause(), u.current?.pause(), U(!1), re(I.currentTarget.duration));
            },
            onPause: (I) => {
              I.currentTarget === i.current && U(!1);
            },
            onError: () => le(O.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          B + "-backing"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: o,
            src: O.guitar,
            preload: "metadata",
            muted: !Q,
            loop: ne,
            onLoadedMetadata: () => {
              i.current?.paused && ue(!0);
            },
            onError: () => le(O.label + ": kitararaita puuttuu tai ei lataudu.")
          },
          B + "-guitar"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: u,
            src: O.vocals,
            preload: "metadata",
            muted: !V,
            loop: ne,
            onLoadedMetadata: () => {
              i.current?.paused && ue(!0);
            },
            onError: () => le(O.label + ": lauluraita puuttuu tai ei lataudu.")
          },
          B + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: oe, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), de((fe) => !fe);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(Ay, { version: B, position: G, loop: ne, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: J, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), ce((fe) => !fe);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(Oy, { open: J })
    ] })
  ] });
}
const bu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Wa = (s, i = 1) => s.toFixed(i).replace(".", ",").replace("-", "−"), fm = (s) => {
  const i = Math.round(s);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, Mu = (s) => s ? s.label || "Järjestelmän oletustulo" : "";
function Eg(s, i, o, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (s) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${Mu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function mm({ frame: s, threshold: i }) {
  const o = s?.rms ?? 0, u = js(o), c = (s?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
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
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${Fh(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${Fh(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function Ng({ mic: s, frame: i, heard: o, s: u, now: c }) {
  const d = Jf(s.phase, i), m = o && c - o.at < 1500 ? o : null, f = d === "pitch" || d === "untuned" || m ? m ? `Kuulen: ${ze(m.midi, u.flats, !0)} · ${fm(m.cents)} senttiä${m.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : d === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : d === "silent" ? "Kuuntelen… soita sävel" : bu[d];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${d}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: f }),
    s.phase === "on" && /* @__PURE__ */ a.jsx(mm, { frame: i, threshold: u.minRms })
  ] });
}
function Cg({ mic: s, frame: i, heard: o, accepted: u, now: c, s: d, change: m, devices: f, locked: k, calibrating: y, calibration: p, onTest: g, onStop: j, onCalibrate: w }) {
  const b = _.useId(), E = Jf(s.phase, i), S = s.purpose === "test" && s.phase !== "off" && s.phase !== "error", $ = s.phase === "on", D = o && c - o.at < 1500 ? o : null, K = D && (E === "pitch" || E === "untuned"), z = $ && (i?.peak ?? 0) >= 0.98, B = s.phase === "error" ? [] : Eg(E, d, s.info, z), Z = !d.device || f.some((A) => A.deviceId === d.device), O = (A, U) => m({ ...d, [A]: U });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${b}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: d.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${E}`, "data-testid": "mic-state", "data-reading": E, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      s.phase === "error" ? s.error : bu[E],
      E === "pitch" && D ? ` ${ze(D.midi, d.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: s.phase === "on" ? `Mikrofoni kuuntelee: ${Mu(s.info)}.` : s.phase === "error" ? s.error : bu[s.phase] }),
    s.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    $ && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          Mu(s.info),
          s.info && s.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${s.info.channels}` : "",
          s.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(mm, { frame: i, threshold: d.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Wa(Math.max(-60, js(i?.rms ?? 0)), 0),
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
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: D ? `${Wa(D.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: D ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          fm(D.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${D.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, D.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: D ? `${Math.round(D.clarity * 100)} %` : i?.clarity !== void 0 && E === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(d.clarity * 100)} %` : "–" })
      ] })
    ] }),
    $ && u && c - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      ze(u.midi, d.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    B.length > 0 && $ && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: B.map((A) => /* @__PURE__ */ a.jsx("li", { children: A }, A)) }),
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
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${b}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${b}-device`, value: d.device, onChange: (A) => O("device", A.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !Z && /* @__PURE__ */ a.jsx("option", { value: d.device, children: "Aiemmin valittu laite" }),
              f.map((A, U) => /* @__PURE__ */ a.jsx("option", { value: A.deviceId, children: A.label || `Äänitulo ${U + 1}` }, A.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-rms`, children: [
              "Äänikynnys · ",
              Wa(js(d.minRms), 0),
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
          f.length ? "Valitse äänikortin soitintulo, jos kitara on kytketty siihen." : "Laitteet näkyvät luettelossa, kun olet sallinut mikrofonin kerran.",
          " Oletusarvot sopivat useimmille. Jos hiljaiset sävelet eivät rekisteröidy, laske äänikynnystä. Jos taustamelu häiritsee, mittaa taustakohina testin aikana."
        ] })
      ] })
    ] })
  ] });
}
function Tg(s, i) {
  const o = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = s, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function bg({ notice: s, label: i, file: o, actions: u, unknownRemoval: c, disabled: d = !1, changed: m }) {
  const { kept: f, ambiguous: k, unknown: y } = s, p = f.filter((S) => S.reason !== "tuntematon").length, g = f.length - p;
  if (!f.length && !k && !y) return null;
  const j = async () => Tg(o, await u.exportEvidence()), w = Mv(s), b = async () => {
    const $ = [p === 1 ? "tallessa oleva eriävä kopio" : p > 1 ? `${p} tallessa olevaa eriävää kopiota` : "", k ? `epäselvän tallennuksen merkintä (revisio ${k.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${i}: poistetaanko ${$}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await u.forget(w), m?.());
  }, E = async () => {
    const S = y?.where === "peili" ? "yhteensopivuuskopio" : "tallenne";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${S} (${i})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${c} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await u.replace?.(), m?.());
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
        E();
      }, children: y.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (p > 0 || k) && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: d, onClick: () => {
        b();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
const Mg = (s) => s.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[s.scale]) : $i[s.mode === "caged" ? "maj" : s.chord].tones, ff = (s, i) => Mg(s).find(([o]) => o === i)?.[1], pm = (s) => s.mode === "scale" || s.mode === "chord" || s.mode === "caged", _g = (s) => s.direction === "up" ? "ylöspäin" : "alaspäin";
function Ag(s, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : s.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Pg(s, i, o, u, c) {
  return i.choices === "degree" ? `Oikein! ${hr(s.root, i.interval, i.degree)} on ${i.degree}. aste.` : pm(s) ? `Oikein! ${i.degree}. aste on ${hr(s.root, i.interval, i.degree)}.` : s.mode === "interval" ? `Oikein! ${ze(i.reference, s.flats, !0)} → ${i.name} on ${fr[i.interval]} ${_g(i)}.` : s.mode === "notes" ? o === "board" && c ? `Oikein! ${ze(c.midi, s.flats)} on ${vf[c.string]}: ${Ii(c.fret)}.` : `Oikein! Soitit sävelen ${ze(u, s.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Rg(s, i, o, u, c) {
  if (o === "note") return `Ei ${ze(u, s.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${ff(s, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const d = Ye(c.midi) === Ye(i.midi);
  if (s.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${tn[c.string]}-kieli. Etsi sävel ${Pu[i.position.string]}.` : d ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(c.midi, s.flats)}. Etsi ${i.name}.`;
  if (pm(s)) {
    const m = Ye(c.midi - s.root), f = ff(s, m), k = s.mode === "scale" ? "asteikkoon" : "sointuun";
    return f ? d && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : d ? `Oikea sävel, mutta ${s.mode === "caged" ? "muodon" : s.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${hr(s.root, m, f)} eli ${f}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(c.midi, s.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return d ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(c.midi, s.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Lg(s, i, o) {
  const u = ze(o, s.flats, !0);
  return Ye(o) === Ye(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function vm(s, i = !1) {
  const o = s.split(":"), u = (m) => Number(o[m]), c = (...m) => m.every((f) => Number.isInteger(u(f))), d = (m, f) => tn[m] ? `${tn[m]}-kieli, ${Ii(f)}` : null;
  switch (o[0]) {
    case "notes":
      return c(1, 2) ? d(u(1), u(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${ze(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && c(1) ? `Kuule ja toista: ${ze(u(1), i, !0)}` : c(1, 2) && d(u(1), u(2)) ? `Kuule ja toista: ${d(u(1), u(2))}` : null;
    case "interval":
      return c(1) && fr[u(1)] ? `${fr[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const m = o[2];
      if (!c(1, 3) || !$i[m]) return null;
      const f = $i[m].tones.find(([k]) => k === u(3))?.[1];
      return f ? `${kf(u(1), m)}: ${f}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const m = Ke.SCALES[o[2]];
      if (!c(1) || !m) return null;
      const f = `${fi(u(1))}-${m.name}`;
      if (o.length === 5 && c(3)) {
        const k = Ke.scaleNotes(m).find(([y]) => y === u(3))?.[1];
        return k ? `${f}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && d(u(3), u(4)) ? `${f}: ${d(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const m = `${fi(u(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && c(3)) {
        const f = $i.maj.tones.find(([k]) => k === u(3))?.[1];
        return f ? `${m}: ${f}. aste` : null;
      }
      return c(3, 4) && d(u(3), u(4)) ? `${m}: ${d(u(3), u(4))}` : null;
    }
    default:
      return null;
  }
}
function ou(s) {
  return Object.entries(s).flatMap(([i, o]) => {
    const [u, c, d, ...m] = i.split(":");
    return !m.length || !["solo", "guided"].includes(d) ? [] : [{ key: i, input: u, check: c, guided: d === "guided", item: m.join(":"), mode: m[0], stat: o }];
  });
}
const _u = (s) => (s / 1e3).toFixed(1).replace(".", ",") + " s", Og = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function $g(s) {
  const i = s.solo === void 0 ? `${s.first}/${s.count} heti oikein` : s.solo ? `itsenäisesti ${s.soloFirst ?? 0}/${s.solo} heti oikein${s.count > s.solo ? ` · ${s.count - s.solo} vihjeen kanssa` : ""}` : `${s.count} vastausta vihjeen kanssa`;
  return `${new Date(s.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${ps(s.mode)}${s.hints ? ` · ${eo[s.hints].title}` : ""} · ${i} · keskimäärin ${_u(s.ms / Math.max(1, s.count))}${s.complete ? "" : " · keskeytetty"}`;
}
const Ig = "Kitaraharjoittelijassa kopio poistuu, kun poistat harjoitustulokset, myös silloin, kun tuloksia ei ole. Jos näkyvissä on painike Korvaa yhteensopivuuskopio tai Korvaa tuntematon tallenne, valitse se ensin, sillä muuten nollaus tallettaa saman version heti uudelleen. Kopio poistuu myös, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta.", km = { peili: "Korvaa yhteensopivuuskopio", tallenne: "Korvaa tuntematon tallenne" }, Fg = { peili: "selaimen yhteensopivuuskopiossa", tallenne: "selaimen tallenteessa" }, Dg = { peili: "Selaimen yhteensopivuuskopiossa", tallenne: "Selaimen tallenteessa" }, mf = (s) => s === 1 ? "tallessa oleva tuntemattoman tallennusversion kopio" : `${s} tallessa olevaa tuntemattoman tallennusversion kopiota`, lu = {
  poistettu: "Harjoitustulokset poistettu.",
  "peili-odottaa": "Harjoitustulokset poistettiin selaintietokannasta, mutta selaimen yhteensopivuuskopiota ei voitu vielä päivittää. Vanhempi sivuversio voi näyttää poistetut tulokset, kunnes päivitys onnistuu. Valitse Tarkista selaintallennus uudelleen.",
  "ei-poistettu": "Tuloksia ei poistettu, koska selaintallennusta ei voitu lukea tai vahvistaa. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.",
  muuttunut: "Tallennustila muuttui vahvistuksen aikana. Nollausta ei tehty. Tarkista tulokset ja kopiot ja vahvista poisto uudelleen.",
  "poistettu-tila-muuttui": "Nollaus tehtiin. Selaintallennukseen kirjoitettiin sen jälkeen uudelleen. Tarkista nykyiset tulokset ja kopiot.",
  epavarma: "Nollausta ei voitu vahvistaa, eikä selaimesta voitu tarkistaa, poistettiinko tulokset. Näkyvät tiedot voivat olla vanhentuneita. Valitse Tarkista selaintallennus uudelleen ja yritä sitten nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta."
}, Bg = "Harjoitustulokset poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.";
function zg(s, i) {
  const { outcome: o, unknownBefore: u } = s;
  if (o === "ei-poistettu" || o === "epavarma" || o === "muuttunut" || o === "poistettu-tila-muuttui") return { text: lu[o], error: !0, settled: !0 };
  const { mirror: c, kept: d, unknown: m } = i.evidence, f = o === "peili-odottaa" && !(i.evidenceRead && c === "ajantasainen"), k = [f ? lu["peili-odottaa"] : o === "peili-odottaa" ? Bg : lu.poistettu];
  let y = !0;
  if (u) {
    const p = d.filter((g) => g.reason === "tuntematon").length;
    y = i.evidenceRead && !p, i.evidenceRead ? p ? m ? k.push(`Tuntemattoman tallennusversion kopio on yhä tallessa, koska ${Fg[m.where]} on edelleen sama tuntematon versio. Jos haluat poistaa kopion, valitse ensin ${km[m.where]} ja sitten Poista harjoitustulokset.`) : k.push("Tuntemattoman tallennusversion kopio on yhä tallessa. Voit poistaa sen valitsemalla Poista harjoitustulokset tai ladata sen painikkeella Lataa eriävät kopiot.") : k.push(u === 1 ? "Myös tuntemattoman tallennusversion kopio poistettiin." : "Myös tuntemattoman tallennusversion kopiot poistettiin.") : k.push("Tuntemattoman tallennusversion kopion poistoa ei voitu vielä tarkistaa. Lataa kopio tarvittaessa painikkeella Lataa eriävät kopiot.");
  }
  return { text: k.join(" "), error: f, settled: !f && y };
}
function Vg(s, i) {
  const { kept: o, ambiguous: u, unknown: c } = i, d = o.filter((p) => p.reason === "tuntematon"), m = o.length - d.length, f = c ? d.filter((p) => p.digest === c.digest).length : 0, k = d.length - f;
  return [
    s ? `Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Vastattuja kysymyksiä: ${s}.` : `Harjoitustuloksia ei ole. Poistetaanko ${mf(k)} tästä selaimesta?`,
    "Asetukset säilyvät.",
    m || u ? "Myös tallessa olevat eriävät kopiot poistetaan." : "",
    s && k ? `Myös ${mf(k)} poistetaan. Sen on voinut kirjoittaa uudempi sivuversio.` : "",
    c ? `${Dg[c.where]} on yhä tuntematon tallennusversio. Nollaus ei poista sitä, vaan se jää talteen tuntemattoman tallennusversion kopioksi. Jos haluat poistaa sen, valitse ensin ${km[c.where]} ja sitten Poista harjoitustulokset.` : "",
    o.length || u || c ? "Jos haluat säilyttää kopiot, älä vahvista poistoa vaan lataa ne ensin painikkeella Lataa eriävät kopiot." : "",
    "Sulje ensin muut vanhassa sivuversiossa avoinna olevat harjoitteluvälilehdet. Ne voivat tallentaa muistissaan olevat tulokset uudelleen.",
    "Tätä ei voi perua."
  ].filter(Boolean).join(" ");
}
function ym(s, i) {
  const o = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = s, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function gm({ store: s, warning: i = !1 }) {
  const o = s.unconfirmedResults;
  return o.length ? /* @__PURE__ */ a.jsxs("div", { children: [
    i && /* @__PURE__ */ a.jsx("p", { role: "status", children: s.warning }),
    /* @__PURE__ */ a.jsxs("p", { children: [
      o.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ym(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: o }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function Kg({ store: s, s: i, locked: o, changed: u }) {
  const [c, d] = _.useState(""), [m, f] = _.useState(!1), [k, y] = _.useState(!1), [p, g] = _.useState(null), j = p && zg(p, s);
  _.useEffect(() => {
    j?.settled && (d(j.text), f(j.error), g(null));
  });
  const w = _.useRef(null), { recent: b, sessions: E, stats: S } = s.data, $ = Fi(i), D = Tf(i), K = [...new Set(b.map((V) => V.mode))].map((V) => {
    const W = b.filter((ne) => ne.mode === V);
    return { mode: V, ...vu(W), last: Math.max(...W.map((ne) => ne.at)) };
  }).sort((V, W) => W.last - V.last), z = ou(S).filter((V) => !V.guided && V.mode === i.mode && V.input === $ && V.check === D && V.stat.attempts >= 3).map((V) => ({ ...V, score: $u(V.stat), text: vm(V.item, i.flats) })).filter((V) => V.text && V.score < 0.8).sort((V, W) => V.score - W.score).slice(0, 5), B = ou(S).reduce((V, W) => V + W.stat.attempts, 0);
  async function Z(V) {
    if (V)
      try {
        const W = await V.text();
        if (B && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await s.restore(W), g(null), d(s.warning ? "" : "Varmuuskopio palautettu."), f(!1), u();
      } catch {
        g(null), d("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio."), f(!0);
      } finally {
        w.current && (w.current.value = "");
      }
  }
  const O = s.evidence.kept.filter((V) => V.reason === "tuntematon").length, A = B > 0 || O > 0 && !s.evidence.unknown, { resetSnapshot: U, evidence: Q } = s;
  async function pe() {
    y(!0);
    try {
      U || await s.retryStorage();
      const V = U ? { resetSnapshot: U, evidence: Q, total: B } : {
        resetSnapshot: s.resetSnapshot,
        evidence: s.evidence,
        total: ou(s.data.stats).reduce((oe, de) => oe + de.stat.attempts, 0)
      }, W = !V.evidence.unknown && V.evidence.kept.some((oe) => oe.reason === "tuntematon");
      if (!V.resetSnapshot || !(V.total || W) || !window.confirm(Vg(V.total, V.evidence))) return;
      const ne = V.evidence.kept.filter((oe) => oe.reason === "tuntematon").length, H = await s.clearProgress(V.resetSnapshot);
      g({ outcome: H, unknownBefore: ne }), u();
    } finally {
      y(!1);
    }
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    B === 0 ? /* @__PURE__ */ a.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        B,
        " vastattua kysymystä · ",
        E.length,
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
        /* @__PURE__ */ a.jsx("tbody", { children: K.map((V) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: ps(V.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: V.count }),
          /* @__PURE__ */ a.jsx("td", { children: V.solo ? `${V.soloFirst}/${V.solo} · ${Math.round(V.soloFirst / V.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: V.guided }),
          /* @__PURE__ */ a.jsx("td", { children: _u(V.ms / V.count) })
        ] }, V.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    z.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        ps(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: z.map((V) => /* @__PURE__ */ a.jsxs("li", { children: [
        V.text,
        " · viime aikoina ",
        Math.round(pr(V.stat) * 100),
        " % heti oikein · ",
        _u(vr(V.stat))
      ] }, V.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: B ? `Harjoituksessa ${ps(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Og[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(Hv, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: S, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      E.length ? /* @__PURE__ */ a.jsx("ul", { children: E.slice(-10).reverse().map((V) => /* @__PURE__ */ a.jsx("li", { children: $g(V) }, V.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: s.loading, onClick: () => ym("musiikin-kartta-harjoittelu.json", s.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => w.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: w, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (V) => {
          Z(V.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || k || !A, onClick: pe, children: "Poista harjoitustulokset" })
      ] }),
      j ? /* @__PURE__ */ a.jsx("p", { role: "status", className: j.error ? "error" : void 0, "data-testid": "progress-note", children: j.text }) : c && /* @__PURE__ */ a.jsx("p", { role: "status", className: m ? "error" : void 0, "data-testid": "progress-note", children: c })
    ] }),
    /* @__PURE__ */ a.jsx(
      bg,
      {
        notice: s.evidence,
        label: "Kitaraharjoittelija",
        file: "musiikin-kartta-eriavat-kopiot.json",
        disabled: o,
        unknownRemoval: Ig,
        changed: u,
        actions: {
          exportEvidence: () => s.evidenceExport(),
          forget: (V) => s.forgetEvidence(V),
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
    /* @__PURE__ */ a.jsx(gm, { store: s })
  ] });
}
function Ug() {
  try {
    return new Nh(localStorage, navigator.locks);
  } catch {
    return new Nh();
  }
}
const pf = (s) => ({ minRms: s.minRms, minClarity: s.clarity, stabilityMs: s.stability, centsTolerance: s.cents }), Hg = (s) => (s / 1e3).toFixed(1).replace(".", ",") + " s", Wg = [0, 2, 4, 5, 7, 9, 11];
function Gg(s) {
  return s.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : s.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : s.mode === "chord" ? s.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : s.mode === "scale" ? ["mp", "majp"].includes(s.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Qg() {
  const [s] = _.useState(Ug), [i, o] = _.useState(() => wh(location.search, s.data.settings)), [, u] = _.useReducer((R) => R + 1, 0);
  _.useEffect(() => {
    let R = !0;
    const ve = s.subscribe(u);
    return s.ready.then(() => {
      R && o(wh(location.search, s.data.settings));
    }), () => {
      R = !1, ve();
    };
  }, [s]);
  const c = _.useRef(null), d = _.useRef(new Yk()), m = _.useRef(new xr()), f = _.useRef(0), k = _.useRef(), y = _.useRef(), p = _.useRef(null), g = _.useRef(0), j = _.useRef(null), w = _.useRef(i);
  w.current = i;
  const [b, E] = _.useState({ phase: "off", purpose: "none" }), S = _.useRef(b), $ = (R) => {
    S.current = R, E(R);
  }, [D, K] = _.useState(null), [z, B] = _.useState(null), [Z, O] = _.useState(null), [A, U] = _.useState(0), [Q, pe] = _.useState([]), [V, W] = _.useState(!1), [ne, H] = _.useState(!1), [oe, de] = _.useState(""), [J, ce] = _.useState("info"), [q, T] = _.useState(""), [N, te] = _.useState(0), [ye, _e] = _.useState([]), [G, re] = _.useState([]), [Me, De] = _.useState(null), [se, le] = _.useState(!1), [ue, Se] = _.useState(""), [Ae, ge] = _.useState(""), [je, Ee] = _.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : sm(R.get("kappale")) ? "songs" : nk(R.get("polku"));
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
    Ee(null), Pe(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Je = () => {
    Rk().then(pe).catch(() => {
    });
  };
  function rt() {
    clearTimeout(y.current), p.current = null, le(!1);
  }
  function Ot() {
    K(null), B(null), O(null);
  }
  function at() {
    d.current.stop(), rt(), $({ phase: "off", purpose: "none" }), Ot();
  }
  async function Ve(R) {
    if (d.current.active && S.current.phase === "on")
      return rt(), $({ ...S.current, purpose: R }), d.current.rearm(), !0;
    $({ phase: "requesting", purpose: R }), Ot();
    try {
      const ve = await d.current.start(w.current.device, {
        ...pf(w.current),
        onFrame: (qe) => fe.current.frame(qe),
        onStableNote: (qe) => fe.current.stable(qe)
      }, () => fe.current.lost());
      return ve ? ($({ phase: "on", purpose: R, info: ve }), Je(), !0) : !1;
    } catch (ve) {
      return $({ phase: "error", purpose: "none", error: Qk(ve) }), !1;
    }
  }
  function nt(R) {
    p.current?.push(R.rms);
    const ve = performance.now();
    ve - g.current < 66 || (g.current = ve, K(R), U(ve), R.midi !== void 0 && R.frequency !== void 0 && B({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: ve }));
  }
  function _t(R) {
    S.current.purpose === "test" ? O(R) : S.current.purpose === "round" && Bt(R.midi, "mic", void 0, R.heldMs);
  }
  function I() {
    const R = S.current.purpose === "round";
    rt(), Ot(), $({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const ve = c.current;
    R && ve && ["active", "feedback", "paused"].includes(ve.phase) && (Oe(), H(!1), ve.pause(), T("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const fe = _.useRef({ frame: nt, stable: _t, lost: I });
  fe.current = { frame: nt, stable: _t, lost: I };
  function ae(R) {
    const ve = mr(R), qe = ve.device !== w.current.device;
    s.settings(ve, w.current), w.current = ve, o(ve), T(""), d.current.active && (qe && S.current.purpose === "test" ? (at(), Ve("test")) : d.current.setOptions(pf(ve)));
  }
  function he(R) {
    ge(""), c.current = null, Pe(!1), Ee(R);
  }
  function me() {
    Se(""), Ve("test");
  }
  function xe() {
    S.current.phase !== "on" || S.current.purpose !== "test" || (rt(), p.current = [], le(!0), Se("Mitataan taustakohinaa kolme sekuntia. Älä soita."), y.current = setTimeout(() => {
      const R = p.current ?? [];
      if (rt(), R.length < 10) {
        Se("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: ve, noise: qe, loud: xt } = Jk(R);
      ae({ ...w.current, minRms: ve }), Se(`Taustakohina on ${Math.round(js(qe))} dB ja äänikynnys nyt ${Math.round(js(ve))} dB. ${xt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    f.current++, clearTimeout(k.current), m.current.stop();
  }
  function tt(R, ve) {
    const qe = [...R.results], xt = Date.now();
    return (st, Nt) => {
      const Hn = Nt && new Set(Nt.map((Vi) => Vi.id)), gt = qe.filter((Vi) => Vi.at > (st ?? -1) && (!Hn || Hn.has(Vi.id)));
      if (!gt.length) return null;
      const ji = vu(gt);
      return {
        id: R.id,
        mode: R.settings.mode,
        count: ji.count,
        first: ji.first,
        ms: ji.ms,
        solo: ji.solo,
        soloFirst: ji.soloFirst,
        hints: R.settings.hints,
        at: xt,
        complete: ve
      };
    };
  }
  async function vt(R) {
    if (!R.question?.sound.length || R.phase !== "active") return;
    Oe();
    const ve = f.current;
    R.pause(), d.current.pause(), H(!0), ce("info"), de("Kuuntele…"), u();
    try {
      await m.current.play(R.question.sound);
    } catch {
      ve === f.current && T("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    ve !== f.current || c.current !== R || (R.resume(), d.current.resume(), H(!1), de(""), u());
  }
  async function Et(R) {
    _e([]), re([]), De(null), T(""), te(R.hintLevel), d.current.rearm(), ce("info"), de(""), u(), R.question?.sound.length && await vt(R);
  }
  async function Tn() {
    const R = w.current, ve = mu(R);
    if (ve) {
      T(ve);
      return;
    }
    Oe();
    const qe = f.current;
    if (T(""), Se(""), ge(""), Ra(R)) {
      W(!0);
      const st = await Ve("round");
      if (qe !== f.current) return;
      if (W(!1), !st) {
        T("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else S.current.phase !== "off" && at();
    const xt = new tk(
      R,
      () => s.data.stats,
      (st) => {
        s.record(st, tt(xt, !1));
      }
    );
    try {
      xt.start();
    } catch (st) {
      S.current.purpose === "round" && at(), T(st instanceof Error ? st.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = xt, requestAnimationFrame(() => j.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Et(xt);
  }
  function nn() {
    Oe(), W(!1), at();
  }
  function Bt(R, ve, qe, xt = 0) {
    const st = c.current, Nt = st?.question;
    if (!st || !Nt || st.phase !== "active") return;
    const Hn = st.answer(R, ve, qe, xt);
    if (Hn !== "ignored") {
      if (Hn === "candidate")
        De(R), ce("bad"), de(Lg(st.settings, Nt, R));
      else if (Hn === "wrong")
        qe ? _e((gt) => [...gt, qe]) : re((gt) => [...gt, R]), ce("bad"), de(Rg(st.settings, Nt, ve, R, qe));
      else if (De(null), ce("good"), de(Pg(st.settings, Nt, ve, R, qe)), st.settings.advance) {
        const gt = f.current;
        k.current = setTimeout(() => {
          gt === f.current && bn();
        }, ve === "mic" ? 1800 : 1400);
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
      } catch (ve) {
        ki(!1), T(ve instanceof Error ? ve.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (R.phase === "done") {
        ki(!0);
        return;
      }
      await Et(R);
    }
  }
  function ki(R = !1) {
    Oe(), H(!1), W(!1), (S.current.purpose === "round" || S.current.phase === "requesting") && at();
    const ve = c.current, qe = f.current;
    ve?.stop(), De(null), te(0), _e([]), re([]), T("");
    const xt = () => {
      qe === f.current && (ge(R ? "complete" : "stopped"), ce("info"), de(""), u());
    }, st = ve && s.session(tt(ve, R));
    st ? st.then(xt) : xt();
  }
  function Ss() {
    const R = c.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    Oe(), H(!1), R.pause();
    const ve = S.current.purpose === "round";
    ve && at(), ce("info"), de(`Harjoitus on tauolla.${ve ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function wr() {
    const R = c.current;
    if (!R || R.phase !== "paused" || ne) return;
    Oe();
    const ve = f.current;
    if (T(""), Ra(R.settings)) {
      W(!0);
      const qe = await Ve("round");
      if (ve !== f.current) return;
      if (W(!1), !qe) {
        T("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), ce("info"), de(""), u(), R.phase === "active" && (d.current.rearm(), R.question?.sound.length && await vt(R));
  }
  function Es(R) {
    const ve = c.current;
    !ve || ve.phase !== "active" || (ve.useHint(R), te(R), u());
  }
  const yi = _.useRef({ hidden: () => {
  }, restored: () => {
  } });
  yi.current = {
    hidden: () => {
      const R = c.current;
      R && ["active", "feedback"].includes(R.phase) || ne ? Ss() : S.current.phase !== "off" && S.current.phase !== "error" && (Oe(), W(!1), at());
    },
    restored: () => {
      W(!1), H(!1), $({ phase: "off", purpose: "none" }), Ot(), u();
    }
  }, _.useEffect(() => {
    Je();
    const R = () => Je();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const ve = () => {
      f.current++, clearTimeout(k.current), clearTimeout(y.current), d.current.stop(), m.current.stop(), Gk(), c.current?.pause();
    }, qe = () => {
      document.hidden && yi.current.hidden();
    }, xt = (st) => {
      st.persisted && yi.current.restored();
    };
    return document.addEventListener("visibilitychange", qe), window.addEventListener("pagehide", ve), window.addEventListener("pageshow", xt), () => {
      ve(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", qe), window.removeEventListener("pagehide", ve), window.removeEventListener("pageshow", xt);
    };
  }, []);
  const Bi = _.useRef(null), gi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${ne}`;
  _.useEffect(() => {
    const R = c.current, ve = j.current, qe = document.activeElement;
    !R || !ve || !(qe === document.body || ve.contains(qe)) || (R.phase === "feedback" ? Bi.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !ne && (qe === document.body || qe === Bi.current) && ve.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [gi]);
  const He = c.current, it = !!He && ["active", "paused", "feedback"].includes(He.phase), lt = it ? He.settings : i, kt = it ? He.question : void 0, Ut = !!kt && !!He?.answered, hn = it && He.phase === "paused" && !ne && !Ut, Vn = it && He.phase === "active" && !ne, Ns = it ? null : mu(i), Cs = it || V || s.loading, Sr = Di(lt), Mn = Gv(lt), Kn = kt && !Ut ? N : 0, zi = kt ? ek(lt, kt, Ut ? 2 : Kn) : { marks: [], text: "" }, Er = [...new Map([...zi.marks, ...Ut ? [] : ye.map((R) => ({ ...R, label: ze(R.midi, lt.flats), kind: "wrong" }))].map((R) => [Ze(R), R])).values()], Nr = it && Ra(lt), Cr = !!kt && !hn && (kt.choices === "position" || Er.length > 0), At = He ? vu(He.results) : null, Tr = !He || lt.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", br = He && !it ? He.results.filter((R) => R.errors > 0 || R.hint) : [], [io, ht] = Gg(lt), Un = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
  return !it && je === null ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Un,
    gn,
    /* @__PURE__ */ a.jsx(sk, { onSelect: he })
  ] }) : !it && je === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Un,
    gn,
    /* @__PURE__ */ a.jsx(hy, { onBack: Fe })
  ] }) : !it && je === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Un,
    gn,
    $e ? /* @__PURE__ */ a.jsx(fy, { onBack: Ge }) : /* @__PURE__ */ a.jsx(rk, { onBack: Fe, onNotes: Be })
  ] }) : !it && je === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Un,
    gn,
    /* @__PURE__ */ a.jsx(vy, { onBack: Fe })
  ] }) : !it && je === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Un,
    gn,
    /* @__PURE__ */ a.jsx(Sg, { onBack: Fe })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Un,
    gn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: io, children: [
      "Lue tämän harjoituksen teoria: ",
      ht,
      " →"
    ] }) }),
    je !== "legacy" && /* @__PURE__ */ a.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
        it && ki(), Fe();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ a.jsx("h2", { children: je === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ a.jsx("p", { children: je === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    it ? /* @__PURE__ */ a.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ a.jsx("strong", { children: ps(lt.mode) }),
      " · ",
      Mh(lt)
    ] }) : je === "legacy" ? /* @__PURE__ */ a.jsx(_h, { s: i, change: ae, locked: Cs, problem: Ns }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(_h, { s: i, change: ae, locked: Cs, problem: Ns })
    ] }),
    !it && (je === "legacy" || Ra(i)) && /* @__PURE__ */ a.jsx(
      Cg,
      {
        mic: b,
        frame: D,
        heard: z,
        accepted: Z,
        now: A,
        s: i,
        change: ae,
        devices: Q,
        locked: V || s.loading,
        calibrating: se,
        calibration: ue,
        onTest: me,
        onStop: at,
        onCalibrate: xe
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: j, onClickCapture: (R) => {
      R.detail > 1 && R.target.closest(".practice-board button, .answer-choices button") && R.stopPropagation();
    }, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: ps(lt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: it ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${eo[lt.hints].title}${Tr}${He.phase === "paused" && !ne ? " · tauolla" : ""}` : Ae === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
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
              /* @__PURE__ */ a.jsx("dd", { children: Hg(At.ms / At.count) })
            ] })
          ] }),
          At.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          br.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(br.map((R) => vm(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: Mh(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: V ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: nn, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: s.loading || !!Ns, onClick: () => {
          Tn();
        }, children: s.loading ? "Tarkistetaan selaintallennus…" : He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      it && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: hn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: hn ? "Kysymys palaa näkyviin, kun jatkat." : ne ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Ag(lt, kt) }),
        He.hintLevel > 0 && !Ut && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: lt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        Nr && /* @__PURE__ */ a.jsx(Ng, { mic: b, frame: D, heard: z, s: lt, now: A }),
        kt.choices === "note" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (lt.accidentals ? Array.from({ length: 12 }, (R, ve) => ve) : Wg).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: G.includes(R) ? "wrong" : Ut && R === kt.midi % 12 ? "right" : "", disabled: !Vn || G.includes(R), onClick: () => Bt(R, "note"), children: ze(R, lt.flats) }, R)) }),
        kt.choices === "degree" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (lt.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[lt.scale]) : $i[lt.chord].tones).map(([R, ve]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: G.includes(R) ? "wrong" : Ut && R === kt.interval ? "right" : "", disabled: !Vn || G.includes(R), onClick: () => Bt(R, "degree"), children: ve }, R)) }),
        Cr && /* @__PURE__ */ a.jsx(
          pi,
          {
            area: Mn,
            marks: Er,
            disabled: !Vn || kt.choices !== "position" || lt.input === "mic",
            onAnswer: (R) => Bt(R.midi, "board", R),
            caption: Sr.fixed === "shape" ? `${lt.shape}-muodon alue` : Sr.fixed === "box" ? `Boksin ${lt.box} alue` : "Otelauta"
          }
        ),
        !Ut && !hn && Kn > 0 && zi.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: zi.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${J}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: oe }),
        Me !== null && He.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), de("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        q && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: q }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Bi, onClick: () => {
            bn();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Ut && !ne && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Kn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Es(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Kn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Es(2), children: "Näytä vastaus" }),
            Kn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => te(0), children: "Piilota vihje" })
          ] }),
          kt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !Vn, onClick: () => {
            vt(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !ne ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: V, onClick: () => {
            wr();
          }, children: V ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Ss, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ki(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && lt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx(gm, { store: s, warning: !0 }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: At?.count ? `Vastattu ${At.count} · itsenäisesti heti oikein ${At.soloFirst}/${At.solo}${At.guided ? ` · vihjeen kanssa ${At.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !it && q && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: q })
    ] }),
    !it && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Ke.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: Rv(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(Kg, { store: s, s: i, locked: Cs, changed: () => {
        const R = mr(s.data.settings);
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
dv.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(Qg, {}));
//# sourceMappingURL=app.js.map
