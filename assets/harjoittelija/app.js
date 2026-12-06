function kp(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var xl = { exports: {} }, Xs = {}, jl = { exports: {} }, Ue = {};
var Id;
function yp() {
  if (Id) return Ue;
  Id = 1;
  var s = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), f = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), S = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function j(C) {
    return C === null || typeof C != "object" ? null : (C = g && C[g] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var T = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, _ = Object.assign, w = {};
  function E(C, x, ee) {
    this.props = C, this.context = x, this.refs = w, this.updater = ee || T;
  }
  E.prototype.isReactComponent = {}, E.prototype.setState = function(C, x) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, x, "setState");
  }, E.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function D() {
  }
  D.prototype = E.prototype;
  function P(C, x, ee) {
    this.props = C, this.context = x, this.refs = w, this.updater = ee || T;
  }
  var V = P.prototype = new D();
  V.constructor = P, _(V, E.prototype), V.isPureReactComponent = !0;
  var B = Array.isArray, z = Object.prototype.hasOwnProperty, Z = { current: null }, $ = { key: !0, ref: !0, __self: !0, __source: !0 };
  function A(C, x, ee) {
    var ve, _e = {}, H = null, ie = null;
    if (x != null) for (ve in x.ref !== void 0 && (ie = x.ref), x.key !== void 0 && (H = "" + x.key), x) z.call(x, ve) && !$.hasOwnProperty(ve) && (_e[ve] = x[ve]);
    var be = arguments.length - 2;
    if (be === 1) _e.children = ee;
    else if (1 < be) {
      for (var De = Array(be), ne = 0; ne < be; ne++) De[ne] = arguments[ne + 2];
      _e.children = De;
    }
    if (C && C.defaultProps) for (ve in be = C.defaultProps, be) _e[ve] === void 0 && (_e[ve] = be[ve]);
    return { $$typeof: s, type: C, key: H, ref: ie, props: _e, _owner: Z.current };
  }
  function K(C, x) {
    return { $$typeof: s, type: C.type, key: x, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function W(C) {
    return typeof C == "object" && C !== null && C.$$typeof === s;
  }
  function me(C) {
    var x = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(ee) {
      return x[ee];
    });
  }
  var Te = /\/+/g;
  function X(C, x) {
    return typeof C == "object" && C !== null && C.key != null ? me("" + C.key) : x.toString(36);
  }
  function se(C, x, ee, ve, _e) {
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
          case s:
          case i:
            ie = !0;
        }
    }
    if (ie) return ie = C, _e = _e(ie), C = ve === "" ? "." + X(ie, 0) : ve, B(_e) ? (ee = "", C != null && (ee = C.replace(Te, "$&/") + "/"), se(_e, x, ee, "", function(ne) {
      return ne;
    })) : _e != null && (W(_e) && (_e = K(_e, ee + (!_e.key || ie && ie.key === _e.key ? "" : ("" + _e.key).replace(Te, "$&/") + "/") + C)), x.push(_e)), 1;
    if (ie = 0, ve = ve === "" ? "." : ve + ":", B(C)) for (var be = 0; be < C.length; be++) {
      H = C[be];
      var De = ve + X(H, be);
      ie += se(H, x, ee, De, _e);
    }
    else if (De = j(C), typeof De == "function") for (C = De.call(C), be = 0; !(H = C.next()).done; ) H = H.value, De = ve + X(H, be++), ie += se(H, x, ee, De, _e);
    else if (H === "object") throw x = String(C), Error("Objects are not valid as a React child (found: " + (x === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : x) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function U(C, x, ee) {
    if (C == null) return C;
    var ve = [], _e = 0;
    return se(C, ve, "", "", function(H) {
      return x.call(ee, H, _e++);
    }), ve;
  }
  function de(C) {
    if (C._status === -1) {
      var x = C._result;
      x = x(), x.then(function(ee) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = ee);
      }, function(ee) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = ee);
      }), C._status === -1 && (C._status = 0, C._result = x);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var ce = { current: null }, Q = { transition: null }, le = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: Q, ReactCurrentOwner: Z };
  function J() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ue.Children = { map: U, forEach: function(C, x, ee) {
    U(C, function() {
      x.apply(this, arguments);
    }, ee);
  }, count: function(C) {
    var x = 0;
    return U(C, function() {
      x++;
    }), x;
  }, toArray: function(C) {
    return U(C, function(x) {
      return x;
    }) || [];
  }, only: function(C) {
    if (!W(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, Ue.Component = E, Ue.Fragment = o, Ue.Profiler = d, Ue.PureComponent = P, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Ue.act = J, Ue.cloneElement = function(C, x, ee) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var ve = _({}, C.props), _e = C.key, H = C.ref, ie = C._owner;
    if (x != null) {
      if (x.ref !== void 0 && (H = x.ref, ie = Z.current), x.key !== void 0 && (_e = "" + x.key), C.type && C.type.defaultProps) var be = C.type.defaultProps;
      for (De in x) z.call(x, De) && !$.hasOwnProperty(De) && (ve[De] = x[De] === void 0 && be !== void 0 ? be[De] : x[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) ve.children = ee;
    else if (1 < De) {
      be = Array(De);
      for (var ne = 0; ne < De; ne++) be[ne] = arguments[ne + 2];
      ve.children = be;
    }
    return { $$typeof: s, type: C.type, key: _e, ref: H, props: ve, _owner: ie };
  }, Ue.createContext = function(C) {
    return C = { $$typeof: f, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: h, _context: C }, C.Consumer = C;
  }, Ue.createElement = A, Ue.createFactory = function(C) {
    var x = A.bind(null, C);
    return x.type = C, x;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(C) {
    return { $$typeof: m, render: C };
  }, Ue.isValidElement = W, Ue.lazy = function(C) {
    return { $$typeof: v, _payload: { _status: -1, _result: C }, _init: de };
  }, Ue.memo = function(C, x) {
    return { $$typeof: S, type: C, compare: x === void 0 ? null : x };
  }, Ue.startTransition = function(C) {
    var x = Q.transition;
    Q.transition = {};
    try {
      C();
    } finally {
      Q.transition = x;
    }
  }, Ue.unstable_act = J, Ue.useCallback = function(C, x) {
    return ce.current.useCallback(C, x);
  }, Ue.useContext = function(C) {
    return ce.current.useContext(C);
  }, Ue.useDebugValue = function() {
  }, Ue.useDeferredValue = function(C) {
    return ce.current.useDeferredValue(C);
  }, Ue.useEffect = function(C, x) {
    return ce.current.useEffect(C, x);
  }, Ue.useId = function() {
    return ce.current.useId();
  }, Ue.useImperativeHandle = function(C, x, ee) {
    return ce.current.useImperativeHandle(C, x, ee);
  }, Ue.useInsertionEffect = function(C, x) {
    return ce.current.useInsertionEffect(C, x);
  }, Ue.useLayoutEffect = function(C, x) {
    return ce.current.useLayoutEffect(C, x);
  }, Ue.useMemo = function(C, x) {
    return ce.current.useMemo(C, x);
  }, Ue.useReducer = function(C, x, ee) {
    return ce.current.useReducer(C, x, ee);
  }, Ue.useRef = function(C) {
    return ce.current.useRef(C);
  }, Ue.useState = function(C) {
    return ce.current.useState(C);
  }, Ue.useSyncExternalStore = function(C, x, ee) {
    return ce.current.useSyncExternalStore(C, x, ee);
  }, Ue.useTransition = function() {
    return ce.current.useTransition();
  }, Ue.version = "18.3.1", Ue;
}
var Fd;
function ru() {
  return Fd || (Fd = 1, jl.exports = yp()), jl.exports;
}
var Dd;
function gp() {
  if (Dd) return Xs;
  Dd = 1;
  var s = ru(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, d = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(m, k, S) {
    var v, g = {}, j = null, T = null;
    S !== void 0 && (j = "" + S), k.key !== void 0 && (j = "" + k.key), k.ref !== void 0 && (T = k.ref);
    for (v in k) u.call(k, v) && !h.hasOwnProperty(v) && (g[v] = k[v]);
    if (m && m.defaultProps) for (v in k = m.defaultProps, k) g[v] === void 0 && (g[v] = k[v]);
    return { $$typeof: i, type: m, key: j, ref: T, props: g, _owner: d.current };
  }
  return Xs.Fragment = o, Xs.jsx = f, Xs.jsxs = f, Xs;
}
var Bd;
function xp() {
  return Bd || (Bd = 1, xl.exports = gp()), xl.exports;
}
var a = xp(), b = ru(), ja = {}, Sl = { exports: {} }, Yt = {}, wl = { exports: {} }, El = {};
var zd;
function jp() {
  return zd || (zd = 1, (function(s) {
    function i(Q, le) {
      var J = Q.length;
      Q.push(le);
      e: for (; 0 < J; ) {
        var C = J - 1 >>> 1, x = Q[C];
        if (0 < d(x, le)) Q[C] = le, Q[J] = x, J = C;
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
        e: for (var C = 0, x = Q.length, ee = x >>> 1; C < ee; ) {
          var ve = 2 * (C + 1) - 1, _e = Q[ve], H = ve + 1, ie = Q[H];
          if (0 > d(_e, J)) H < x && 0 > d(ie, _e) ? (Q[C] = ie, Q[H] = J, C = H) : (Q[C] = _e, Q[ve] = J, C = ve);
          else if (H < x && 0 > d(ie, J)) Q[C] = ie, Q[H] = J, C = H;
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
      s.unstable_now = function() {
        return h.now();
      };
    } else {
      var f = Date, m = f.now();
      s.unstable_now = function() {
        return f.now() - m;
      };
    }
    var k = [], S = [], v = 1, g = null, j = 3, T = !1, _ = !1, w = !1, E = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, P = typeof setImmediate < "u" ? setImmediate : null;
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
      if (w = !1, V(Q), !_) if (o(k) !== null) _ = !0, de(z);
      else {
        var le = o(S);
        le !== null && ce(B, le.startTime - Q);
      }
    }
    function z(Q, le) {
      _ = !1, w && (w = !1, D(A), A = -1), T = !0;
      var J = j;
      try {
        for (V(le), g = o(k); g !== null && (!(g.expirationTime > le) || Q && !me()); ) {
          var C = g.callback;
          if (typeof C == "function") {
            g.callback = null, j = g.priorityLevel;
            var x = C(g.expirationTime <= le);
            le = s.unstable_now(), typeof x == "function" ? g.callback = x : g === o(k) && u(k), V(le);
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
        g = null, j = J, T = !1;
      }
    }
    var Z = !1, $ = null, A = -1, K = 5, W = -1;
    function me() {
      return !(s.unstable_now() - W < K);
    }
    function Te() {
      if ($ !== null) {
        var Q = s.unstable_now();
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
    if (typeof P == "function") X = function() {
      P(Te);
    };
    else if (typeof MessageChannel < "u") {
      var se = new MessageChannel(), U = se.port2;
      se.port1.onmessage = Te, X = function() {
        U.postMessage(null);
      };
    } else X = function() {
      E(Te, 0);
    };
    function de(Q) {
      $ = Q, Z || (Z = !0, X());
    }
    function ce(Q, le) {
      A = E(function() {
        Q(s.unstable_now());
      }, le);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, s.unstable_continueExecution = function() {
      _ || T || (_ = !0, de(z));
    }, s.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : K = 0 < Q ? Math.floor(1e3 / Q) : 5;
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
      var C = s.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? C + J : C) : J = C, Q) {
        case 1:
          var x = -1;
          break;
        case 2:
          x = 250;
          break;
        case 5:
          x = 1073741823;
          break;
        case 4:
          x = 1e4;
          break;
        default:
          x = 5e3;
      }
      return x = J + x, Q = { id: v++, callback: le, priorityLevel: Q, startTime: J, expirationTime: x, sortIndex: -1 }, J > C ? (Q.sortIndex = J, i(S, Q), o(k) === null && Q === o(S) && (w ? (D(A), A = -1) : w = !0, ce(B, J - C))) : (Q.sortIndex = x, i(k, Q), _ || T || (_ = !0, de(z))), Q;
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
  })(El)), El;
}
var Vd;
function Sp() {
  return Vd || (Vd = 1, wl.exports = jp()), wl.exports;
}
var Kd;
function wp() {
  if (Kd) return Yt;
  Kd = 1;
  var s = ru(), i = Sp();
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
  function j(e) {
    return k.call(g, e) ? !0 : k.call(v, e) ? !1 : S.test(e) ? g[e] = !0 : (v[e] = !0, !1);
  }
  function T(e, t, n, r) {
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
  function _(e, t, n, r) {
    if (t === null || typeof t > "u" || T(e, t, n, r)) return !0;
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
  function w(e, t, n, r, l, c, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = p;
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
  function P(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      D,
      P
    );
    E[t] = new w(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, P);
    E[t] = new w(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, P);
    E[t] = new w(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    E[e] = new w(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), E.xlinkHref = new w("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    E[e] = new w(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function V(e, t, n, r) {
    var l = E.hasOwnProperty(t) ? E[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (_(t, n, l, r) && (n = null), r || l === null ? j(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var B = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, z = /* @__PURE__ */ Symbol.for("react.element"), Z = /* @__PURE__ */ Symbol.for("react.portal"), $ = /* @__PURE__ */ Symbol.for("react.fragment"), A = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), W = /* @__PURE__ */ Symbol.for("react.provider"), me = /* @__PURE__ */ Symbol.for("react.context"), Te = /* @__PURE__ */ Symbol.for("react.forward_ref"), X = /* @__PURE__ */ Symbol.for("react.suspense"), se = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), de = /* @__PURE__ */ Symbol.for("react.lazy"), ce = /* @__PURE__ */ Symbol.for("react.offscreen"), Q = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var J = Object.assign, C;
  function x(e) {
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
`), c = r.stack.split(`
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
    return (e = e ? e.displayName || e.name : "") ? x(e) : "";
  }
  function _e(e) {
    switch (e.tag) {
      case 5:
        return x(e.type);
      case 16:
        return x("Lazy");
      case 13:
        return x("Suspense");
      case 19:
        return x("SuspenseList");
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
      case A:
        return "StrictMode";
      case X:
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
    var t = De(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, c = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(p) {
        r = "" + p, c.call(this, p);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(p) {
        r = "" + p;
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
  function Se(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Pe(e, t) {
    var n = t.checked;
    return J({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ye(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = be(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && V(e, "checked", t, !1);
  }
  function we(e, t) {
    ge(e, t);
    var n = be(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Ae(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ae(e, t.type, be(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function $e(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Ae(e, t, n) {
    (t !== "number" || Se(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Be = Array.isArray;
  function Ge(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + be(n), t = null, l = 0; l < e.length; l++) {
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
    e._wrapperState = { initialValue: be(n) };
  }
  function st(e, t) {
    var n = be(t.value), r = be(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Lt(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function rt(e) {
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
    return e == null || e === "http://www.w3.org/1999/xhtml" ? rt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var nt, Tt = (function(e) {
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
    if (e = $s(e)) {
      if (typeof Cn != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = $r(t), Cn(e.stateNode, e.type, t));
    }
  }
  function hi(e) {
    nn ? Ft ? Ft.push(e) : Ft = [e] : nn = e;
  }
  function fs() {
    if (nn) {
      var e = nn, t = Ft;
      if (Ft = nn = null, Tn(e), t) for (e = 0; e < t.length; e++) Tn(t[e]);
    }
  }
  function dr(e, t) {
    return e(t);
  }
  function ms() {
  }
  var fi = !1;
  function Ai(e, t, n) {
    if (fi) return e(t, n);
    fi = !0;
    try {
      return dr(e, t, n);
    } finally {
      fi = !1, (nn !== null || Ft !== null) && (ms(), fs());
    }
  }
  function mi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = $r(n);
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
  function ot(e, t, n, r, l, c, p, y, N) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var kt = !1, Kt = null, dn = !1, Dn = null, ps = { onError: function(e) {
    kt = !0, Kt = e;
  } };
  function vs(e, t, n, r, l, c, p, y, N) {
    kt = !1, Kt = null, ot.apply(ps, arguments);
  }
  function hr(e, t, n, r, l, c, p, y, N) {
    if (vs.apply(this, arguments), kt) {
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
  function fr(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Mn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var c = l.alternate;
      if (c === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === c.child) {
        for (c = l.child; c; ) {
          if (c === n) return Li(l), e;
          if (c === r) return Li(l), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== r.return) n = l, r = c;
      else {
        for (var p = !1, y = l.child; y; ) {
          if (y === n) {
            p = !0, n = l, r = c;
            break;
          }
          if (y === r) {
            p = !0, r = l, n = c;
            break;
          }
          y = y.sibling;
        }
        if (!p) {
          for (y = c.child; y; ) {
            if (y === n) {
              p = !0, n = c, r = l;
              break;
            }
            if (y === r) {
              p = !0, r = c, n = l;
              break;
            }
            y = y.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (n.alternate !== r) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function mr(e) {
    return e = fr(e), e !== null ? pr(e) : null;
  }
  function pr(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = pr(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Mt = i.unstable_scheduleCallback, vr = i.unstable_cancelCallback, kr = i.unstable_shouldYield, Da = i.unstable_requestPaint, dt = i.unstable_now, zn = i.unstable_getCurrentPriorityLevel, gn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, ke = i.unstable_NormalPriority, Qe = i.unstable_LowPriority, Jt = i.unstable_IdlePriority, ht = null, Dt = null;
  function ks(e) {
    if (Dt && typeof Dt.onCommitFiberRoot == "function") try {
      Dt.onCommitFiberRoot(ht, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var bt = Math.clz32 ? Math.clz32 : Of, Lf = Math.log, Rf = Math.LN2;
  function Of(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Lf(e) / Rf | 0) | 0;
  }
  var yr = 64, gr = 4194304;
  function ys(e) {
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
  function xr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, c = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var y = p & ~l;
      y !== 0 ? r = ys(y) : (c &= p, c !== 0 && (r = ys(c)));
    } else p = n & ~l, p !== 0 ? r = ys(p) : c !== 0 && (r = ys(c));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, c = t & -t, l >= c || l === 16 && (c & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - bt(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function $f(e, t) {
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
  function If(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var p = 31 - bt(c), y = 1 << p, N = l[p];
      N === -1 ? ((y & n) === 0 || (y & r) !== 0) && (l[p] = $f(y, t)) : N <= t && (e.expiredLanes |= y), c &= ~y;
    }
  }
  function Ba(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function mu() {
    var e = yr;
    return yr <<= 1, (yr & 4194240) === 0 && (yr = 64), e;
  }
  function za(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function gs(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - bt(t), e[t] = n;
  }
  function Ff(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - bt(n), c = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~c;
    }
  }
  function Va(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - bt(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var et = 0;
  function pu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var vu, Ka, ku, yu, gu, Ua = !1, jr = [], Vn = null, Kn = null, Un = null, xs = /* @__PURE__ */ new Map(), js = /* @__PURE__ */ new Map(), Hn = [], Df = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function xu(e, t) {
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
        xs.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        js.delete(t.pointerId);
    }
  }
  function Ss(e, t, n, r, l, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: c, targetContainers: [l] }, t !== null && (t = $s(t), t !== null && Ka(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Bf(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Vn = Ss(Vn, e, t, n, r, l), !0;
      case "dragenter":
        return Kn = Ss(Kn, e, t, n, r, l), !0;
      case "mouseover":
        return Un = Ss(Un, e, t, n, r, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return xs.set(c, Ss(xs.get(c) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, js.set(c, Ss(js.get(c) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function ju(e) {
    var t = pi(e.target);
    if (t !== null) {
      var n = Mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Bn(n), t !== null) {
            e.blockedOn = t, gu(e.priority, function() {
              ku(n);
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
  function Sr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Wa(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        vt = r, n.target.dispatchEvent(r), vt = null;
      } else return t = $s(n), t !== null && Ka(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Su(e, t, n) {
    Sr(e) && n.delete(t);
  }
  function zf() {
    Ua = !1, Vn !== null && Sr(Vn) && (Vn = null), Kn !== null && Sr(Kn) && (Kn = null), Un !== null && Sr(Un) && (Un = null), xs.forEach(Su), js.forEach(Su);
  }
  function ws(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ua || (Ua = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, zf)));
  }
  function Es(e) {
    function t(l) {
      return ws(l, e);
    }
    if (0 < jr.length) {
      ws(jr[0], e);
      for (var n = 1; n < jr.length; n++) {
        var r = jr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Vn !== null && ws(Vn, e), Kn !== null && ws(Kn, e), Un !== null && ws(Un, e), xs.forEach(t), js.forEach(t), n = 0; n < Hn.length; n++) r = Hn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Hn.length && (n = Hn[0], n.blockedOn === null); ) ju(n), n.blockedOn === null && Hn.shift();
  }
  var Ri = B.ReactCurrentBatchConfig, wr = !0;
  function Vf(e, t, n, r) {
    var l = et, c = Ri.transition;
    Ri.transition = null;
    try {
      et = 1, Ha(e, t, n, r);
    } finally {
      et = l, Ri.transition = c;
    }
  }
  function Kf(e, t, n, r) {
    var l = et, c = Ri.transition;
    Ri.transition = null;
    try {
      et = 4, Ha(e, t, n, r);
    } finally {
      et = l, Ri.transition = c;
    }
  }
  function Ha(e, t, n, r) {
    if (wr) {
      var l = Wa(e, t, n, r);
      if (l === null) uo(e, t, r, Er, n), xu(e, r);
      else if (Bf(l, e, t, n, r)) r.stopPropagation();
      else if (xu(e, r), t & 4 && -1 < Df.indexOf(e)) {
        for (; l !== null; ) {
          var c = $s(l);
          if (c !== null && vu(c), c = Wa(e, t, n, r), c === null && uo(e, t, r, Er, n), c === l) break;
          l = c;
        }
        l !== null && r.stopPropagation();
      } else uo(e, t, r, null, n);
    }
  }
  var Er = null;
  function Wa(e, t, n, r) {
    if (Er = null, e = St(r), e = pi(e), e !== null) if (t = Mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Bn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Er = e, null;
  }
  function wu(e) {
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
  var Wn = null, Ga = null, Nr = null;
  function Eu() {
    if (Nr) return Nr;
    var e, t = Ga, n = t.length, r, l = "value" in Wn ? Wn.value : Wn.textContent, c = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var p = n - e;
    for (r = 1; r <= p && t[n - r] === l[c - r]; r++) ;
    return Nr = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Cr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Tr() {
    return !0;
  }
  function Nu() {
    return !1;
  }
  function Xt(e) {
    function t(n, r, l, c, p) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = c, this.target = p, this.currentTarget = null;
      for (var y in e) e.hasOwnProperty(y) && (n = e[y], this[y] = n ? n(c) : c[y]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Tr : Nu, this.isPropagationStopped = Nu, this;
    }
    return J(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Tr);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Tr);
    }, persist: function() {
    }, isPersistent: Tr }), t;
  }
  var Oi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Qa = Xt(Oi), Ns = J({}, Oi, { view: 0, detail: 0 }), Uf = Xt(Ns), Ya, Ja, Cs, Mr = J({}, Ns, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Za, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Cs && (Cs && e.type === "mousemove" ? (Ya = e.screenX - Cs.screenX, Ja = e.screenY - Cs.screenY) : Ja = Ya = 0, Cs = e), Ya);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ja;
  } }), Cu = Xt(Mr), Hf = J({}, Mr, { dataTransfer: 0 }), Wf = Xt(Hf), Gf = J({}, Ns, { relatedTarget: 0 }), Xa = Xt(Gf), Qf = J({}, Oi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Yf = Xt(Qf), Jf = J({}, Oi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Xf = Xt(Jf), Zf = J({}, Oi, { data: 0 }), Tu = Xt(Zf), qf = {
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
  }, em = {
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
  }, tm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function nm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = tm[e]) ? !!t[e] : !1;
  }
  function Za() {
    return nm;
  }
  var im = J({}, Ns, { key: function(e) {
    if (e.key) {
      var t = qf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Cr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? em[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Za, charCode: function(e) {
    return e.type === "keypress" ? Cr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Cr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), sm = Xt(im), rm = J({}, Mr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Mu = Xt(rm), am = J({}, Ns, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Za }), om = Xt(am), lm = J({}, Oi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), um = Xt(lm), cm = J({}, Mr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), dm = Xt(cm), hm = [9, 13, 27, 32], qa = m && "CompositionEvent" in window, Ts = null;
  m && "documentMode" in document && (Ts = document.documentMode);
  var fm = m && "TextEvent" in window && !Ts, bu = m && (!qa || Ts && 8 < Ts && 11 >= Ts), _u = " ", Pu = !1;
  function Au(e, t) {
    switch (e) {
      case "keyup":
        return hm.indexOf(t.keyCode) !== -1;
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
  function Lu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var $i = !1;
  function mm(e, t) {
    switch (e) {
      case "compositionend":
        return Lu(t);
      case "keypress":
        return t.which !== 32 ? null : (Pu = !0, _u);
      case "textInput":
        return e = t.data, e === _u && Pu ? null : e;
      default:
        return null;
    }
  }
  function pm(e, t) {
    if ($i) return e === "compositionend" || !qa && Au(e, t) ? (e = Eu(), Nr = Ga = Wn = null, $i = !1, e) : null;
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
  var vm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Ru(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!vm[e.type] : t === "textarea";
  }
  function Ou(e, t, n, r) {
    hi(r), t = Lr(t, "onChange"), 0 < t.length && (n = new Qa("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Ms = null, bs = null;
  function km(e) {
    qu(e, 0);
  }
  function br(e) {
    var t = zi(e);
    if (oe(t)) return e;
  }
  function ym(e, t) {
    if (e === "change") return t;
  }
  var $u = !1;
  if (m) {
    var eo;
    if (m) {
      var to = "oninput" in document;
      if (!to) {
        var Iu = document.createElement("div");
        Iu.setAttribute("oninput", "return;"), to = typeof Iu.oninput == "function";
      }
      eo = to;
    } else eo = !1;
    $u = eo && (!document.documentMode || 9 < document.documentMode);
  }
  function Fu() {
    Ms && (Ms.detachEvent("onpropertychange", Du), bs = Ms = null);
  }
  function Du(e) {
    if (e.propertyName === "value" && br(bs)) {
      var t = [];
      Ou(t, bs, e, St(e)), Ai(km, t);
    }
  }
  function gm(e, t, n) {
    e === "focusin" ? (Fu(), Ms = t, bs = n, Ms.attachEvent("onpropertychange", Du)) : e === "focusout" && Fu();
  }
  function xm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return br(bs);
  }
  function jm(e, t) {
    if (e === "click") return br(t);
  }
  function Sm(e, t) {
    if (e === "input" || e === "change") return br(t);
  }
  function wm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var hn = typeof Object.is == "function" ? Object.is : wm;
  function _s(e, t) {
    if (hn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!k.call(t, l) || !hn(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Bu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function zu(e, t) {
    var n = Bu(e);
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
      n = Bu(n);
    }
  }
  function Vu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Vu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ku() {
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
  function Em(e) {
    var t = Ku(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Vu(n.ownerDocument.documentElement, n)) {
      if (r !== null && no(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, c = Math.min(r.start, l);
          r = r.end === void 0 ? c : Math.min(r.end, l), !e.extend && c > r && (l = r, r = c, c = l), l = zu(n, c);
          var p = zu(
            n,
            r
          );
          l && p && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), c > r ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Nm = m && "documentMode" in document && 11 >= document.documentMode, Ii = null, io = null, Ps = null, so = !1;
  function Uu(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    so || Ii == null || Ii !== Se(r) || (r = Ii, "selectionStart" in r && no(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Ps && _s(Ps, r) || (Ps = r, r = Lr(io, "onSelect"), 0 < r.length && (t = new Qa("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Ii)));
  }
  function _r(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Fi = { animationend: _r("Animation", "AnimationEnd"), animationiteration: _r("Animation", "AnimationIteration"), animationstart: _r("Animation", "AnimationStart"), transitionend: _r("Transition", "TransitionEnd") }, ro = {}, Hu = {};
  m && (Hu = document.createElement("div").style, "AnimationEvent" in window || (delete Fi.animationend.animation, delete Fi.animationiteration.animation, delete Fi.animationstart.animation), "TransitionEvent" in window || delete Fi.transitionend.transition);
  function Pr(e) {
    if (ro[e]) return ro[e];
    if (!Fi[e]) return e;
    var t = Fi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Hu) return ro[e] = t[n];
    return e;
  }
  var Wu = Pr("animationend"), Gu = Pr("animationiteration"), Qu = Pr("animationstart"), Yu = Pr("transitionend"), Ju = /* @__PURE__ */ new Map(), Xu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Gn(e, t) {
    Ju.set(e, t), h(t, [e]);
  }
  for (var ao = 0; ao < Xu.length; ao++) {
    var oo = Xu[ao], Cm = oo.toLowerCase(), Tm = oo[0].toUpperCase() + oo.slice(1);
    Gn(Cm, "on" + Tm);
  }
  Gn(Wu, "onAnimationEnd"), Gn(Gu, "onAnimationIteration"), Gn(Qu, "onAnimationStart"), Gn("dblclick", "onDoubleClick"), Gn("focusin", "onFocus"), Gn("focusout", "onBlur"), Gn(Yu, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var As = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Mm = new Set("cancel close invalid load scroll toggle".split(" ").concat(As));
  function Zu(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, hr(r, t, void 0, e), e.currentTarget = null;
  }
  function qu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var c = void 0;
        if (t) for (var p = r.length - 1; 0 <= p; p--) {
          var y = r[p], N = y.instance, F = y.currentTarget;
          if (y = y.listener, N !== c && l.isPropagationStopped()) break e;
          Zu(l, y, F), c = N;
        }
        else for (p = 0; p < r.length; p++) {
          if (y = r[p], N = y.instance, F = y.currentTarget, y = y.listener, N !== c && l.isPropagationStopped()) break e;
          Zu(l, y, F), c = N;
        }
      }
    }
    if (dn) throw e = Dn, dn = !1, Dn = null, e;
  }
  function lt(e, t) {
    var n = t[vo];
    n === void 0 && (n = t[vo] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (ec(t, e, 2, !1), n.add(r));
  }
  function lo(e, t, n) {
    var r = 0;
    t && (r |= 4), ec(n, e, r, t);
  }
  var Ar = "_reactListening" + Math.random().toString(36).slice(2);
  function Ls(e) {
    if (!e[Ar]) {
      e[Ar] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Mm.has(n) || lo(n, !1, e), lo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ar] || (t[Ar] = !0, lo("selectionchange", !1, t));
    }
  }
  function ec(e, t, n, r) {
    switch (wu(t)) {
      case 1:
        var l = Vf;
        break;
      case 4:
        l = Kf;
        break;
      default:
        l = Ha;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function uo(e, t, n, r, l) {
    var c = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var p = r.tag;
      if (p === 3 || p === 4) {
        var y = r.stateNode.containerInfo;
        if (y === l || y.nodeType === 8 && y.parentNode === l) break;
        if (p === 4) for (p = r.return; p !== null; ) {
          var N = p.tag;
          if ((N === 3 || N === 4) && (N = p.stateNode.containerInfo, N === l || N.nodeType === 8 && N.parentNode === l)) return;
          p = p.return;
        }
        for (; y !== null; ) {
          if (p = pi(y), p === null) return;
          if (N = p.tag, N === 5 || N === 6) {
            r = c = p;
            continue e;
          }
          y = y.parentNode;
        }
      }
      r = r.return;
    }
    Ai(function() {
      var F = c, Y = St(n), q = [];
      e: {
        var G = Ju.get(e);
        if (G !== void 0) {
          var pe = Qa, Ee = e;
          switch (e) {
            case "keypress":
              if (Cr(n) === 0) break e;
            case "keydown":
            case "keyup":
              pe = sm;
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
              pe = Cu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              pe = Wf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              pe = om;
              break;
            case Wu:
            case Gu:
            case Qu:
              pe = Yf;
              break;
            case Yu:
              pe = um;
              break;
            case "scroll":
              pe = Uf;
              break;
            case "wheel":
              pe = dm;
              break;
            case "copy":
            case "cut":
            case "paste":
              pe = Xf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              pe = Mu;
          }
          var Ce = (t & 4) !== 0, yt = !Ce && e === "scroll", L = Ce ? G !== null ? G + "Capture" : null : G;
          Ce = [];
          for (var M = F, O; M !== null; ) {
            O = M;
            var te = O.stateNode;
            if (O.tag === 5 && te !== null && (O = te, L !== null && (te = mi(M, L), te != null && Ce.push(Rs(M, te, O)))), yt) break;
            M = M.return;
          }
          0 < Ce.length && (G = new pe(G, Ee, null, n, Y), q.push({ event: G, listeners: Ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (G = e === "mouseover" || e === "pointerover", pe = e === "mouseout" || e === "pointerout", G && n !== vt && (Ee = n.relatedTarget || n.fromElement) && (pi(Ee) || Ee[bn])) break e;
          if ((pe || G) && (G = Y.window === Y ? Y : (G = Y.ownerDocument) ? G.defaultView || G.parentWindow : window, pe ? (Ee = n.relatedTarget || n.toElement, pe = F, Ee = Ee ? pi(Ee) : null, Ee !== null && (yt = Mn(Ee), Ee !== yt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (pe = null, Ee = F), pe !== Ee)) {
            if (Ce = Cu, te = "onMouseLeave", L = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = Mu, te = "onPointerLeave", L = "onPointerEnter", M = "pointer"), yt = pe == null ? G : zi(pe), O = Ee == null ? G : zi(Ee), G = new Ce(te, M + "leave", pe, n, Y), G.target = yt, G.relatedTarget = O, te = null, pi(Y) === F && (Ce = new Ce(L, M + "enter", Ee, n, Y), Ce.target = O, Ce.relatedTarget = yt, te = Ce), yt = te, pe && Ee) t: {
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
            pe !== null && tc(q, G, pe, Ce, !1), Ee !== null && yt !== null && tc(q, yt, Ee, Ce, !0);
          }
        }
        e: {
          if (G = F ? zi(F) : window, pe = G.nodeName && G.nodeName.toLowerCase(), pe === "select" || pe === "input" && G.type === "file") var Me = ym;
          else if (Ru(G)) if ($u) Me = Sm;
          else {
            Me = xm;
            var Le = gm;
          }
          else (pe = G.nodeName) && pe.toLowerCase() === "input" && (G.type === "checkbox" || G.type === "radio") && (Me = jm);
          if (Me && (Me = Me(e, F))) {
            Ou(q, Me, n, Y);
            break e;
          }
          Le && Le(e, G, F), e === "focusout" && (Le = G._wrapperState) && Le.controlled && G.type === "number" && Ae(G, "number", G.value);
        }
        switch (Le = F ? zi(F) : window, e) {
          case "focusin":
            (Ru(Le) || Le.contentEditable === "true") && (Ii = Le, io = F, Ps = null);
            break;
          case "focusout":
            Ps = io = Ii = null;
            break;
          case "mousedown":
            so = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            so = !1, Uu(q, n, Y);
            break;
          case "selectionchange":
            if (Nm) break;
          case "keydown":
          case "keyup":
            Uu(q, n, Y);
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
        else $i ? Au(e, n) && (Ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ie = "onCompositionStart");
        Ie && (bu && n.locale !== "ko" && ($i || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && $i && (Re = Eu()) : (Wn = Y, Ga = "value" in Wn ? Wn.value : Wn.textContent, $i = !0)), Le = Lr(F, Ie), 0 < Le.length && (Ie = new Tu(Ie, e, null, n, Y), q.push({ event: Ie, listeners: Le }), Re ? Ie.data = Re : (Re = Lu(n), Re !== null && (Ie.data = Re)))), (Re = fm ? mm(e, n) : pm(e, n)) && (F = Lr(F, "onBeforeInput"), 0 < F.length && (Y = new Tu("onBeforeInput", "beforeinput", null, n, Y), q.push({ event: Y, listeners: F }), Y.data = Re));
      }
      qu(q, t);
    });
  }
  function Rs(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Lr(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = mi(e, n), c != null && r.unshift(Rs(e, c, l)), c = mi(e, t), c != null && r.push(Rs(e, c, l))), e = e.return;
    }
    return r;
  }
  function Di(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function tc(e, t, n, r, l) {
    for (var c = t._reactName, p = []; n !== null && n !== r; ) {
      var y = n, N = y.alternate, F = y.stateNode;
      if (N !== null && N === r) break;
      y.tag === 5 && F !== null && (y = F, l ? (N = mi(n, c), N != null && p.unshift(Rs(n, N, y))) : l || (N = mi(n, c), N != null && p.push(Rs(n, N, y)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var bm = /\r\n?/g, _m = /\u0000|\uFFFD/g;
  function nc(e) {
    return (typeof e == "string" ? e : "" + e).replace(bm, `
`).replace(_m, "");
  }
  function Rr(e, t, n) {
    if (t = nc(t), nc(e) !== t && n) throw Error(o(425));
  }
  function Or() {
  }
  var co = null, ho = null;
  function fo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var mo = typeof setTimeout == "function" ? setTimeout : void 0, Pm = typeof clearTimeout == "function" ? clearTimeout : void 0, ic = typeof Promise == "function" ? Promise : void 0, Am = typeof queueMicrotask == "function" ? queueMicrotask : typeof ic < "u" ? function(e) {
    return ic.resolve(null).then(e).catch(Lm);
  } : mo;
  function Lm(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function po(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Es(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Es(t);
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
  var Bi = Math.random().toString(36).slice(2), xn = "__reactFiber$" + Bi, Os = "__reactProps$" + Bi, bn = "__reactContainer$" + Bi, vo = "__reactEvents$" + Bi, Rm = "__reactListeners$" + Bi, Om = "__reactHandles$" + Bi;
  function pi(e) {
    var t = e[xn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bn] || n[xn]) {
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
  function $s(e) {
    return e = e[xn] || e[bn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function zi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function $r(e) {
    return e[Os] || null;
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
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in n) l[c] = t[c];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Ht(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ir() {
    ut(Ut), ut(Rt);
  }
  function rc(e, t, n) {
    if (Rt.current !== Jn) throw Error(o(168));
    at(Rt, t), at(Ut, n);
  }
  function ac(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(o(108, ie(e) || "Unknown", l));
    return J({}, n, r);
  }
  function Fr(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Jn, vi = Rt.current, at(Rt, e), at(Ut, Ut.current), !0;
  }
  function oc(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = ac(e, t, vi), r.__reactInternalMemoizedMergedChildContext = e, ut(Ut), ut(Rt), at(Rt, e)) : ut(Ut), at(Ut, n);
  }
  var _n = null, Dr = !1, yo = !1;
  function lc(e) {
    _n === null ? _n = [e] : _n.push(e);
  }
  function $m(e) {
    Dr = !0, lc(e);
  }
  function Xn() {
    if (!yo && _n !== null) {
      yo = !0;
      var e = 0, t = et;
      try {
        var n = _n;
        for (et = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        _n = null, Dr = !1;
      } catch (l) {
        throw _n !== null && (_n = _n.slice(e + 1)), Mt(gn, Xn), l;
      } finally {
        et = t, yo = !1;
      }
    }
    return null;
  }
  var Ui = [], Hi = 0, Br = null, zr = 0, sn = [], rn = 0, ki = null, Pn = 1, An = "";
  function yi(e, t) {
    Ui[Hi++] = zr, Ui[Hi++] = Br, Br = e, zr = t;
  }
  function uc(e, t, n) {
    sn[rn++] = Pn, sn[rn++] = An, sn[rn++] = ki, ki = e;
    var r = Pn;
    e = An;
    var l = 32 - bt(r) - 1;
    r &= ~(1 << l), n += 1;
    var c = 32 - bt(t) + l;
    if (30 < c) {
      var p = l - l % 5;
      c = (r & (1 << p) - 1).toString(32), r >>= p, l -= p, Pn = 1 << 32 - bt(t) + l | n << l | r, An = c + e;
    } else Pn = 1 << c | n << l | r, An = e;
  }
  function go(e) {
    e.return !== null && (yi(e, 1), uc(e, 1, 0));
  }
  function xo(e) {
    for (; e === Br; ) Br = Ui[--Hi], Ui[Hi] = null, zr = Ui[--Hi], Ui[Hi] = null;
    for (; e === ki; ) ki = sn[--rn], sn[rn] = null, An = sn[--rn], sn[rn] = null, Pn = sn[--rn], sn[rn] = null;
  }
  var Zt = null, qt = null, ct = !1, fn = null;
  function cc(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function dc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = Qn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = ki !== null ? { id: Pn, overflow: An } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = un(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Zt = e, qt = null, !0) : !1;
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
        if (!dc(e, t)) {
          if (jo(e)) throw Error(o(418));
          t = Qn(n.nextSibling);
          var r = Zt;
          t && dc(e, t) ? cc(r, n) : (e.flags = e.flags & -4097 | 2, ct = !1, Zt = e);
        }
      } else {
        if (jo(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, ct = !1, Zt = e;
      }
    }
  }
  function hc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Zt = e;
  }
  function Vr(e) {
    if (e !== Zt) return !1;
    if (!ct) return hc(e), ct = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !fo(e.type, e.memoizedProps)), t && (t = qt)) {
      if (jo(e)) throw fc(), Error(o(418));
      for (; t; ) cc(e, t), t = Qn(t.nextSibling);
    }
    if (hc(e), e.tag === 13) {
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
  function fc() {
    for (var e = qt; e; ) e = Qn(e.nextSibling);
  }
  function Wi() {
    qt = Zt = null, ct = !1;
  }
  function wo(e) {
    fn === null ? fn = [e] : fn.push(e);
  }
  var Im = B.ReactCurrentBatchConfig;
  function Is(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(o(147, e));
        var l = r, c = "" + e;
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
  function Kr(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function mc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function pc(e) {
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
    function r(L, M) {
      for (L = /* @__PURE__ */ new Map(); M !== null; ) M.key !== null ? L.set(M.key, M) : L.set(M.index, M), M = M.sibling;
      return L;
    }
    function l(L, M) {
      return L = ri(L, M), L.index = 0, L.sibling = null, L;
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
    function N(L, M, O, te) {
      var Me = O.type;
      return Me === $ ? Y(L, M, O.props.children, te, O.key) : M !== null && (M.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && mc(Me) === M.type) ? (te = l(M, O.props), te.ref = Is(L, M, O), te.return = L, te) : (te = fa(O.type, O.key, O.props, null, L.mode, te), te.ref = Is(L, M, O), te.return = L, te);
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
            return O = fa(M.type, M.key, M.props, null, L.mode, O), O.ref = Is(L, null, M), O.return = L, O;
          case Z:
            return M = pl(M, L.mode, O), M.return = L, M;
          case de:
            var te = M._init;
            return q(L, te(M._payload), O);
        }
        if (Be(M) || le(M)) return M = Ci(M, L.mode, O, null), M.return = L, M;
        Kr(L, M);
      }
      return null;
    }
    function G(L, M, O, te) {
      var Me = M !== null ? M.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number") return Me !== null ? null : y(L, M, "" + O, te);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            return O.key === Me ? N(L, M, O, te) : null;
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
        Kr(L, O);
      }
      return null;
    }
    function pe(L, M, O, te, Me) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return L = L.get(O) || null, y(M, L, "" + te, Me);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case z:
            return L = L.get(te.key === null ? O : te.key) || null, N(M, L, te, Me);
          case Z:
            return L = L.get(te.key === null ? O : te.key) || null, F(M, L, te, Me);
          case de:
            var Le = te._init;
            return pe(L, M, O, Le(te._payload), Me);
        }
        if (Be(te) || le(te)) return L = L.get(O) || null, Y(M, L, te, Me, null);
        Kr(M, te);
      }
      return null;
    }
    function Ee(L, M, O, te) {
      for (var Me = null, Le = null, Re = M, Ie = M = 0, Nt = null; Re !== null && Ie < O.length; Ie++) {
        Re.index > Ie ? (Nt = Re, Re = null) : Nt = Re.sibling;
        var Ze = G(L, Re, O[Ie], te);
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
      for (Re = r(L, Re); Ie < O.length; Ie++) Nt = pe(Re, L, Ie, O[Ie], te), Nt !== null && (e && Nt.alternate !== null && Re.delete(Nt.key === null ? Ie : Nt.key), M = c(Nt, M, Ie), Le === null ? Me = Nt : Le.sibling = Nt, Le = Nt);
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
        var ai = G(L, Re, Ze.value, te);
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
      for (Re = r(L, Re); !Ze.done; Ie++, Ze = O.next()) Ze = pe(Re, L, Ie, Ze.value, te), Ze !== null && (e && Ze.alternate !== null && Re.delete(Ze.key === null ? Ie : Ze.key), M = c(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze);
      return e && Re.forEach(function(vp) {
        return t(L, vp);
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
                  } else if (Le.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && mc(Me) === Le.type) {
                    n(L, Le.sibling), M = l(Le, O.props), M.ref = Is(L, Le, O), M.return = L, L = M;
                    break e;
                  }
                  n(L, Le);
                  break;
                } else t(L, Le);
                Le = Le.sibling;
              }
              O.type === $ ? (M = Ci(O.props.children, L.mode, te, O.key), M.return = L, L = M) : (te = fa(O.type, O.key, O.props, null, L.mode, te), te.ref = Is(L, M, O), te.return = L, L = te);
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
        Kr(L, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" ? (O = "" + O, M !== null && M.tag === 6 ? (n(L, M.sibling), M = l(M, O), M.return = L, L = M) : (n(L, M), M = ml(O, L.mode, te), M.return = L, L = M), p(L)) : n(L, M);
    }
    return yt;
  }
  var Gi = pc(!0), vc = pc(!1), Ur = Yn(null), Hr = null, Qi = null, Eo = null;
  function No() {
    Eo = Qi = Hr = null;
  }
  function Co(e) {
    var t = Ur.current;
    ut(Ur), e._currentValue = t;
  }
  function To(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Yi(e, t) {
    Hr = e, Eo = Qi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Wt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (Eo !== e) if (e = { context: e, memoizedValue: t, next: null }, Qi === null) {
      if (Hr === null) throw Error(o(308));
      Qi = e, Hr.dependencies = { lanes: 0, firstContext: e };
    } else Qi = Qi.next = e;
    return t;
  }
  var gi = null;
  function Mo(e) {
    gi === null ? gi = [e] : gi.push(e);
  }
  function kc(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Mo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ln(e, r);
  }
  function Ln(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Zn = !1;
  function bo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function yc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Rn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function qn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Ye & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ln(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Mo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ln(e, n);
  }
  function Wr(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Va(e, n);
    }
  }
  function gc(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, c = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          c === null ? l = c = p : c = c.next = p, n = n.next;
        } while (n !== null);
        c === null ? l = c = t : c = c.next = t;
      } else l = c = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: c, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Gr(e, t, n, r) {
    var l = e.updateQueue;
    Zn = !1;
    var c = l.firstBaseUpdate, p = l.lastBaseUpdate, y = l.shared.pending;
    if (y !== null) {
      l.shared.pending = null;
      var N = y, F = N.next;
      N.next = null, p === null ? c = F : p.next = F, p = N;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, y = Y.lastBaseUpdate, y !== p && (y === null ? Y.firstBaseUpdate = F : y.next = F, Y.lastBaseUpdate = N));
    }
    if (c !== null) {
      var q = l.baseState;
      p = 0, Y = F = N = null, y = c;
      do {
        var G = y.lane, pe = y.eventTime;
        if ((r & G) === G) {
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
                Zn = !0;
            }
          }
          y.callback !== null && y.lane !== 0 && (e.flags |= 64, G = l.effects, G === null ? l.effects = [y] : G.push(y));
        } else pe = { eventTime: pe, lane: G, tag: y.tag, payload: y.payload, callback: y.callback, next: null }, Y === null ? (F = Y = pe, N = q) : Y = Y.next = pe, p |= G;
        if (y = y.next, y === null) {
          if (y = l.shared.pending, y === null) break;
          G = y, y = G.next, G.next = null, l.lastBaseUpdate = G, l.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (N = q), l.baseState = N, l.firstBaseUpdate = F, l.lastBaseUpdate = Y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else c === null && (l.shared.lanes = 0);
      Si |= p, e.lanes = p, e.memoizedState = q;
    }
  }
  function xc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(o(191, l));
        l.call(r);
      }
    }
  }
  var Fs = {}, jn = Yn(Fs), Ds = Yn(Fs), Bs = Yn(Fs);
  function xi(e) {
    if (e === Fs) throw Error(o(174));
    return e;
  }
  function _o(e, t) {
    switch (at(Bs, t), at(Ds, e), at(jn, Fs), e = t.nodeType, e) {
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
    ut(jn), ut(Ds), ut(Bs);
  }
  function jc(e) {
    xi(Bs.current);
    var t = xi(jn.current), n = Ve(t, e.type);
    t !== n && (at(Ds, e), at(jn, n));
  }
  function Po(e) {
    Ds.current === e && (ut(jn), ut(Ds));
  }
  var ft = Yn(0);
  function Qr(e) {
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
  var Ao = [];
  function Lo() {
    for (var e = 0; e < Ao.length; e++) Ao[e]._workInProgressVersionPrimary = null;
    Ao.length = 0;
  }
  var Yr = B.ReactCurrentDispatcher, Ro = B.ReactCurrentBatchConfig, ji = 0, mt = null, xt = null, wt = null, Jr = !1, zs = !1, Vs = 0, Fm = 0;
  function Ot() {
    throw Error(o(321));
  }
  function Oo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!hn(e[n], t[n])) return !1;
    return !0;
  }
  function $o(e, t, n, r, l, c) {
    if (ji = c, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Yr.current = e === null || e.memoizedState === null ? Vm : Km, e = n(r, l), zs) {
      c = 0;
      do {
        if (zs = !1, Vs = 0, 25 <= c) throw Error(o(301));
        c += 1, wt = xt = null, t.updateQueue = null, Yr.current = Um, e = n(r, l);
      } while (zs);
    }
    if (Yr.current = qr, t = xt !== null && xt.next !== null, ji = 0, wt = xt = mt = null, Jr = !1, t) throw Error(o(300));
    return e;
  }
  function Io() {
    var e = Vs !== 0;
    return Vs = 0, e;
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
  function Ks(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Fo(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = xt, l = r.baseQueue, c = n.pending;
    if (c !== null) {
      if (l !== null) {
        var p = l.next;
        l.next = c.next, c.next = p;
      }
      r.baseQueue = l = c, n.pending = null;
    }
    if (l !== null) {
      c = l.next, r = r.baseState;
      var y = p = null, N = null, F = c;
      do {
        var Y = F.lane;
        if ((ji & Y) === Y) N !== null && (N = N.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), r = F.hasEagerState ? F.eagerState : e(r, F.action);
        else {
          var q = {
            lane: Y,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          N === null ? (y = N = q, p = r) : N = N.next = q, mt.lanes |= Y, Si |= Y;
        }
        F = F.next;
      } while (F !== null && F !== c);
      N === null ? p = r : N.next = y, hn(r, t.memoizedState) || (Wt = !0), t.memoizedState = r, t.baseState = p, t.baseQueue = N, n.lastRenderedState = r;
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
    var r = n.dispatch, l = n.pending, c = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var p = l = l.next;
      do
        c = e(c, p.action), p = p.next;
      while (p !== l);
      hn(c, t.memoizedState) || (Wt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), n.lastRenderedState = c;
    }
    return [c, r];
  }
  function Sc() {
  }
  function wc(e, t) {
    var n = mt, r = on(), l = t(), c = !hn(r.memoizedState, l);
    if (c && (r.memoizedState = l, Wt = !0), r = r.queue, Bo(Cc.bind(null, n, r, e), [e]), r.getSnapshot !== t || c || wt !== null && wt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Us(9, Nc.bind(null, n, r, l, t), void 0, null), Et === null) throw Error(o(349));
      (ji & 30) !== 0 || Ec(n, t, l);
    }
    return l;
  }
  function Ec(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Nc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Tc(t) && Mc(e);
  }
  function Cc(e, t, n) {
    return n(function() {
      Tc(t) && Mc(e);
    });
  }
  function Tc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !hn(e, n);
    } catch {
      return !0;
    }
  }
  function Mc(e) {
    var t = Ln(e, 1);
    t !== null && kn(t, e, 1, -1);
  }
  function bc(e) {
    var t = Sn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ks, lastRenderedState: e }, t.queue = e, e = e.dispatch = zm.bind(null, mt, e), [t.memoizedState, e];
  }
  function Us(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function _c() {
    return on().memoizedState;
  }
  function Xr(e, t, n, r) {
    var l = Sn();
    mt.flags |= e, l.memoizedState = Us(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Zr(e, t, n, r) {
    var l = on();
    r = r === void 0 ? null : r;
    var c = void 0;
    if (xt !== null) {
      var p = xt.memoizedState;
      if (c = p.destroy, r !== null && Oo(r, p.deps)) {
        l.memoizedState = Us(t, n, c, r);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = Us(1 | t, n, c, r);
  }
  function Pc(e, t) {
    return Xr(8390656, 8, e, t);
  }
  function Bo(e, t) {
    return Zr(2048, 8, e, t);
  }
  function Ac(e, t) {
    return Zr(4, 2, e, t);
  }
  function Lc(e, t) {
    return Zr(4, 4, e, t);
  }
  function Rc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Oc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Zr(4, 4, Rc.bind(null, t, e), n);
  }
  function zo() {
  }
  function $c(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Oo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Ic(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Oo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Fc(e, t, n) {
    return (ji & 21) === 0 ? (e.baseState && (e.baseState = !1, Wt = !0), e.memoizedState = n) : (hn(n, t) || (n = mu(), mt.lanes |= n, Si |= n, e.baseState = !0), t);
  }
  function Dm(e, t) {
    var n = et;
    et = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Ro.transition;
    Ro.transition = {};
    try {
      e(!1), t();
    } finally {
      et = n, Ro.transition = r;
    }
  }
  function Dc() {
    return on().memoizedState;
  }
  function Bm(e, t, n) {
    var r = ii(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Bc(e)) zc(t, n);
    else if (n = kc(e, t, n, r), n !== null) {
      var l = zt();
      kn(n, e, r, l), Vc(n, t, r);
    }
  }
  function zm(e, t, n) {
    var r = ii(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Bc(e)) zc(t, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var p = t.lastRenderedState, y = c(p, n);
        if (l.hasEagerState = !0, l.eagerState = y, hn(y, p)) {
          var N = t.interleaved;
          N === null ? (l.next = l, Mo(t)) : (l.next = N.next, N.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = kc(e, t, l, r), n !== null && (l = zt(), kn(n, e, r, l), Vc(n, t, r));
    }
  }
  function Bc(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function zc(e, t) {
    zs = Jr = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Vc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Va(e, n);
    }
  }
  var qr = { readContext: an, useCallback: Ot, useContext: Ot, useEffect: Ot, useImperativeHandle: Ot, useInsertionEffect: Ot, useLayoutEffect: Ot, useMemo: Ot, useReducer: Ot, useRef: Ot, useState: Ot, useDebugValue: Ot, useDeferredValue: Ot, useTransition: Ot, useMutableSource: Ot, useSyncExternalStore: Ot, useId: Ot, unstable_isNewReconciler: !1 }, Vm = { readContext: an, useCallback: function(e, t) {
    return Sn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: Pc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Xr(
      4194308,
      4,
      Rc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Xr(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Xr(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Sn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Sn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Bm.bind(null, mt, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Sn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: bc, useDebugValue: zo, useDeferredValue: function(e) {
    return Sn().memoizedState = e;
  }, useTransition: function() {
    var e = bc(!1), t = e[0];
    return e = Dm.bind(null, e[1]), Sn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = mt, l = Sn();
    if (ct) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Et === null) throw Error(o(349));
      (ji & 30) !== 0 || Ec(r, t, n);
    }
    l.memoizedState = n;
    var c = { value: n, getSnapshot: t };
    return l.queue = c, Pc(Cc.bind(
      null,
      r,
      c,
      e
    ), [e]), r.flags |= 2048, Us(9, Nc.bind(null, r, c, n, t), void 0, null), n;
  }, useId: function() {
    var e = Sn(), t = Et.identifierPrefix;
    if (ct) {
      var n = An, r = Pn;
      n = (r & ~(1 << 32 - bt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Vs++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Fm++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Km = {
    readContext: an,
    useCallback: $c,
    useContext: an,
    useEffect: Bo,
    useImperativeHandle: Oc,
    useInsertionEffect: Ac,
    useLayoutEffect: Lc,
    useMemo: Ic,
    useReducer: Fo,
    useRef: _c,
    useState: function() {
      return Fo(Ks);
    },
    useDebugValue: zo,
    useDeferredValue: function(e) {
      var t = on();
      return Fc(t, xt.memoizedState, e);
    },
    useTransition: function() {
      var e = Fo(Ks)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: Sc,
    useSyncExternalStore: wc,
    useId: Dc,
    unstable_isNewReconciler: !1
  }, Um = { readContext: an, useCallback: $c, useContext: an, useEffect: Bo, useImperativeHandle: Oc, useInsertionEffect: Ac, useLayoutEffect: Lc, useMemo: Ic, useReducer: Do, useRef: _c, useState: function() {
    return Do(Ks);
  }, useDebugValue: zo, useDeferredValue: function(e) {
    var t = on();
    return xt === null ? t.memoizedState = e : Fc(t, xt.memoizedState, e);
  }, useTransition: function() {
    var e = Do(Ks)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: Sc, useSyncExternalStore: wc, useId: Dc, unstable_isNewReconciler: !1 };
  function mn(e, t) {
    if (e && e.defaultProps) {
      t = J({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Vo(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : J({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ea = { isMounted: function(e) {
    return (e = e._reactInternals) ? Mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = zt(), l = ii(e), c = Rn(r, l);
    c.payload = t, n != null && (c.callback = n), t = qn(e, c, l), t !== null && (kn(t, e, l, r), Wr(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = zt(), l = ii(e), c = Rn(r, l);
    c.tag = 1, c.payload = t, n != null && (c.callback = n), t = qn(e, c, l), t !== null && (kn(t, e, l, r), Wr(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = zt(), r = ii(e), l = Rn(n, r);
    l.tag = 2, t != null && (l.callback = t), t = qn(e, l, r), t !== null && (kn(t, e, r, n), Wr(t, e, r));
  } };
  function Kc(e, t, n, r, l, c, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, c, p) : t.prototype && t.prototype.isPureReactComponent ? !_s(n, r) || !_s(l, c) : !0;
  }
  function Uc(e, t, n) {
    var r = !1, l = Jn, c = t.contextType;
    return typeof c == "object" && c !== null ? c = an(c) : (l = Ht(t) ? vi : Rt.current, r = t.contextTypes, c = (r = r != null) ? Ki(e, l) : Jn), t = new t(n, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ea, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function Hc(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ea.enqueueReplaceState(t, t.state, null);
  }
  function Ko(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, bo(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? l.context = an(c) : (c = Ht(t) ? vi : Rt.current, l.context = Ki(e, c)), l.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (Vo(e, t, c, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ea.enqueueReplaceState(l, l.state, null), Gr(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xi(e, t) {
    try {
      var n = "", r = t;
      do
        n += _e(r), r = r.return;
      while (r);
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
  var Hm = typeof WeakMap == "function" ? WeakMap : Map;
  function Wc(e, t, n) {
    n = Rn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      oa || (oa = !0, al = r), Ho(e, t);
    }, n;
  }
  function Gc(e, t, n) {
    n = Rn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Ho(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (n.callback = function() {
      Ho(e, t), typeof r != "function" && (ti === null ? ti = /* @__PURE__ */ new Set([this]) : ti.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function Qc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Hm();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = rp.bind(null, e, t, n), t.then(e, e));
  }
  function Yc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Jc(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Rn(-1, 1), t.tag = 2, qn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Wm = B.ReactCurrentOwner, Wt = !1;
  function Bt(e, t, n, r) {
    t.child = e === null ? vc(t, null, n, r) : Gi(t, e.child, n, r);
  }
  function Xc(e, t, n, r, l) {
    n = n.render;
    var c = t.ref;
    return Yi(t, l), r = $o(e, t, n, r, c, l), n = Io(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (ct && n && go(t), t.flags |= 1, Bt(e, t, r, l), t.child);
  }
  function Zc(e, t, n, r, l) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !fl(c) && c.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = c, qc(e, t, c, r, l)) : (e = fa(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var p = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : _s, n(p, r) && e.ref === t.ref) return On(e, t, l);
    }
    return t.flags |= 1, e = ri(c, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function qc(e, t, n, r, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (_s(c, r) && e.ref === t.ref) if (Wt = !1, t.pendingProps = r = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Wt = !0);
      else return t.lanes = e.lanes, On(e, t, l);
    }
    return Wo(e, t, n, r, l);
  }
  function ed(e, t, n) {
    var r = t.pendingProps, l = r.children, c = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, at(qi, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = c !== null ? c.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, at(qi, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = c !== null ? c.baseLanes : n, at(qi, en), en |= r;
    }
    else c !== null ? (r = c.baseLanes | n, t.memoizedState = null) : r = n, at(qi, en), en |= r;
    return Bt(e, t, l, n), t.child;
  }
  function td(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Wo(e, t, n, r, l) {
    var c = Ht(n) ? vi : Rt.current;
    return c = Ki(t, c), Yi(t, l), n = $o(e, t, n, r, c, l), r = Io(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (ct && r && go(t), t.flags |= 1, Bt(e, t, n, l), t.child);
  }
  function nd(e, t, n, r, l) {
    if (Ht(n)) {
      var c = !0;
      Fr(t);
    } else c = !1;
    if (Yi(t, l), t.stateNode === null) na(e, t), Uc(t, n, r), Ko(t, n, r, l), r = !0;
    else if (e === null) {
      var p = t.stateNode, y = t.memoizedProps;
      p.props = y;
      var N = p.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = an(F) : (F = Ht(n) ? vi : Rt.current, F = Ki(t, F));
      var Y = n.getDerivedStateFromProps, q = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      q || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== r || N !== F) && Hc(t, p, r, F), Zn = !1;
      var G = t.memoizedState;
      p.state = G, Gr(t, r, p, l), N = t.memoizedState, y !== r || G !== N || Ut.current || Zn ? (typeof Y == "function" && (Vo(t, n, Y, r), N = t.memoizedState), (y = Zn || Kc(t, n, y, r, G, N, F)) ? (q || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = N), p.props = r, p.state = N, p.context = F, r = y) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      p = t.stateNode, yc(e, t), y = t.memoizedProps, F = t.type === t.elementType ? y : mn(t.type, y), p.props = F, q = t.pendingProps, G = p.context, N = n.contextType, typeof N == "object" && N !== null ? N = an(N) : (N = Ht(n) ? vi : Rt.current, N = Ki(t, N));
      var pe = n.getDerivedStateFromProps;
      (Y = typeof pe == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== q || G !== N) && Hc(t, p, r, N), Zn = !1, G = t.memoizedState, p.state = G, Gr(t, r, p, l);
      var Ee = t.memoizedState;
      y !== q || G !== Ee || Ut.current || Zn ? (typeof pe == "function" && (Vo(t, n, pe, r), Ee = t.memoizedState), (F = Zn || Kc(t, n, F, r, G, Ee, N) || !1) ? (Y || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(r, Ee, N), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(r, Ee, N)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Ee), p.props = r, p.state = Ee, p.context = N, r = F) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Go(e, t, n, r, c, l);
  }
  function Go(e, t, n, r, l, c) {
    td(e, t);
    var p = (t.flags & 128) !== 0;
    if (!r && !p) return l && oc(t, n, !1), On(e, t, c);
    r = t.stateNode, Wm.current = t;
    var y = p && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && p ? (t.child = Gi(t, e.child, null, c), t.child = Gi(t, null, y, c)) : Bt(e, t, y, c), t.memoizedState = r.state, l && oc(t, n, !0), t.child;
  }
  function id(e) {
    var t = e.stateNode;
    t.pendingContext ? rc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && rc(e, t.context, !1), _o(e, t.containerInfo);
  }
  function sd(e, t, n, r, l) {
    return Wi(), wo(l), t.flags |= 256, Bt(e, t, n, r), t.child;
  }
  var Qo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Yo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function rd(e, t, n) {
    var r = t.pendingProps, l = ft.current, c = !1, p = (t.flags & 128) !== 0, y;
    if ((y = p) || (y = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), y ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), at(ft, l & 1), e === null)
      return So(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = r.children, e = r.fallback, c ? (r = t.mode, c = t.child, p = { mode: "hidden", children: p }, (r & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = p) : c = ma(p, r, 0, null), e = Ci(e, r, n, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = Yo(n), t.memoizedState = Qo, e) : Jo(t, p));
    if (l = e.memoizedState, l !== null && (y = l.dehydrated, y !== null)) return Gm(e, t, p, r, y, l, n);
    if (c) {
      c = r.fallback, p = t.mode, l = e.child, y = l.sibling;
      var N = { mode: "hidden", children: r.children };
      return (p & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = N, t.deletions = null) : (r = ri(l, N), r.subtreeFlags = l.subtreeFlags & 14680064), y !== null ? c = ri(y, c) : (c = Ci(c, p, n, null), c.flags |= 2), c.return = t, r.return = t, r.sibling = c, t.child = r, r = c, c = t.child, p = e.child.memoizedState, p = p === null ? Yo(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, c.memoizedState = p, c.childLanes = e.childLanes & ~n, t.memoizedState = Qo, r;
    }
    return c = e.child, e = c.sibling, r = ri(c, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Jo(e, t) {
    return t = ma({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ta(e, t, n, r) {
    return r !== null && wo(r), Gi(t, e.child, null, n), e = Jo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Gm(e, t, n, r, l, c, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Uo(Error(o(422))), ta(e, t, p, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = r.fallback, l = t.mode, r = ma({ mode: "visible", children: r.children }, l, 0, null), c = Ci(c, l, p, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, (t.mode & 1) !== 0 && Gi(t, e.child, null, p), t.child.memoizedState = Yo(p), t.memoizedState = Qo, c);
    if ((t.mode & 1) === 0) return ta(e, t, p, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var y = r.dgst;
      return r = y, c = Error(o(419)), r = Uo(c, r, void 0), ta(e, t, p, r);
    }
    if (y = (p & e.childLanes) !== 0, Wt || y) {
      if (r = Et, r !== null) {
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
        l = (l & (r.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, Ln(e, l), kn(r, e, l, -1));
      }
      return hl(), r = Uo(Error(o(421))), ta(e, t, p, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = ap.bind(null, e), l._reactRetry = t, null) : (e = c.treeContext, qt = Qn(l.nextSibling), Zt = t, ct = !0, fn = null, e !== null && (sn[rn++] = Pn, sn[rn++] = An, sn[rn++] = ki, Pn = e.id, An = e.overflow, ki = t), t = Jo(t, r.children), t.flags |= 4096, t);
  }
  function ad(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), To(e.return, t, n);
  }
  function Xo(e, t, n, r, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = r, c.tail = n, c.tailMode = l);
  }
  function od(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, c = r.tail;
    if (Bt(e, t, r.children, n), r = ft.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ad(e, n, t);
        else if (e.tag === 19) ad(e, n, t);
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
    if (at(ft, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Qr(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Xo(t, !1, l, n, c);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Qr(e) === null) {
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
  function na(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function On(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Si |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = ri(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = ri(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Qm(e, t, n) {
    switch (t.tag) {
      case 3:
        id(t), Wi();
        break;
      case 5:
        jc(t);
        break;
      case 1:
        Ht(t.type) && Fr(t);
        break;
      case 4:
        _o(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        at(Ur, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (at(ft, ft.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? rd(e, t, n) : (at(ft, ft.current & 1), e = On(e, t, n), e !== null ? e.sibling : null);
        at(ft, ft.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return od(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), at(ft, ft.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, ed(e, t, n);
    }
    return On(e, t, n);
  }
  var ld, Zo, ud, cd;
  ld = function(e, t) {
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
  }, ud = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, xi(jn.current);
      var c = null;
      switch (n) {
        case "input":
          l = Pe(e, l), r = Pe(e, r), c = [];
          break;
        case "select":
          l = J({}, l, { value: void 0 }), r = J({}, r, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = Fe(e, l), r = Fe(e, r), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Or);
      }
      Oe(n, r);
      var p;
      n = null;
      for (F in l) if (!r.hasOwnProperty(F) && l.hasOwnProperty(F) && l[F] != null) if (F === "style") {
        var y = l[F];
        for (p in y) y.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (d.hasOwnProperty(F) ? c || (c = []) : (c = c || []).push(F, null));
      for (F in r) {
        var N = r[F];
        if (y = l?.[F], r.hasOwnProperty(F) && N !== y && (N != null || y != null)) if (F === "style") if (y) {
          for (p in y) !y.hasOwnProperty(p) || N && N.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in N) N.hasOwnProperty(p) && y[p] !== N[p] && (n || (n = {}), n[p] = N[p]);
        } else n || (c || (c = []), c.push(
          F,
          n
        )), n = N;
        else F === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, y = y ? y.__html : void 0, N != null && y !== N && (c = c || []).push(F, N)) : F === "children" ? typeof N != "string" && typeof N != "number" || (c = c || []).push(F, "" + N) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (d.hasOwnProperty(F) ? (N != null && F === "onScroll" && lt("scroll", e), c || y === N || (c = [])) : (c = c || []).push(F, N));
      }
      n && (c = c || []).push("style", n);
      var F = c;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, cd = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Hs(e, t) {
    if (!ct) switch (e.tailMode) {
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
  function $t(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Ym(e, t, n) {
    var r = t.pendingProps;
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
        return Ht(t.type) && Ir(), $t(t), null;
      case 3:
        return r = t.stateNode, Ji(), ut(Ut), ut(Rt), Lo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Vr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, fn !== null && (ul(fn), fn = null))), Zo(e, t), $t(t), null;
      case 5:
        Po(t);
        var l = xi(Bs.current);
        if (n = t.type, e !== null && t.stateNode != null) ud(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return $t(t), null;
          }
          if (e = xi(jn.current), Vr(t)) {
            r = t.stateNode, n = t.type;
            var c = t.memoizedProps;
            switch (r[xn] = t, r[Os] = c, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                lt("cancel", r), lt("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                lt("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < As.length; l++) lt(As[l], r);
                break;
              case "source":
                lt("error", r);
                break;
              case "img":
              case "image":
              case "link":
                lt(
                  "error",
                  r
                ), lt("load", r);
                break;
              case "details":
                lt("toggle", r);
                break;
              case "input":
                ye(r, c), lt("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!c.multiple }, lt("invalid", r);
                break;
              case "textarea":
                Xe(r, c), lt("invalid", r);
            }
            Oe(n, c), l = null;
            for (var p in c) if (c.hasOwnProperty(p)) {
              var y = c[p];
              p === "children" ? typeof y == "string" ? r.textContent !== y && (c.suppressHydrationWarning !== !0 && Rr(r.textContent, y, e), l = ["children", y]) : typeof y == "number" && r.textContent !== "" + y && (c.suppressHydrationWarning !== !0 && Rr(
                r.textContent,
                y,
                e
              ), l = ["children", "" + y]) : d.hasOwnProperty(p) && y != null && p === "onScroll" && lt("scroll", r);
            }
            switch (n) {
              case "input":
                ae(r), $e(r, c, !0);
                break;
              case "textarea":
                ae(r), Lt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (r.onclick = Or);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = rt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = p.createElement(n, { is: r.is }) : (e = p.createElement(n), n === "select" && (p = e, r.multiple ? p.multiple = !0 : r.size && (p.size = r.size))) : e = p.createElementNS(e, n), e[xn] = t, e[Os] = r, ld(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = tt(n, r), n) {
                case "dialog":
                  lt("cancel", e), lt("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  lt("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < As.length; l++) lt(As[l], e);
                  l = r;
                  break;
                case "source":
                  lt("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  lt(
                    "error",
                    e
                  ), lt("load", e), l = r;
                  break;
                case "details":
                  lt("toggle", e), l = r;
                  break;
                case "input":
                  ye(e, r), l = Pe(e, r), lt("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = J({}, r, { value: void 0 }), lt("invalid", e);
                  break;
                case "textarea":
                  Xe(e, r), l = Fe(e, r), lt("invalid", e);
                  break;
                default:
                  l = r;
              }
              Oe(n, l), y = l;
              for (c in y) if (y.hasOwnProperty(c)) {
                var N = y[c];
                c === "style" ? fe(e, N) : c === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, N != null && Tt(e, N)) : c === "children" ? typeof N == "string" ? (n !== "textarea" || N !== "") && I(e, N) : typeof N == "number" && I(e, "" + N) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (d.hasOwnProperty(c) ? N != null && c === "onScroll" && lt("scroll", e) : N != null && V(e, c, N, p));
              }
              switch (n) {
                case "input":
                  ae(e), $e(e, r, !1);
                  break;
                case "textarea":
                  ae(e), Lt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + be(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, c = r.value, c != null ? Ge(e, !!r.multiple, c, !1) : r.defaultValue != null && Ge(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Or);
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
        return $t(t), null;
      case 6:
        if (e && t.stateNode != null) cd(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = xi(Bs.current), xi(jn.current), Vr(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[xn] = t, (c = r.nodeValue !== n) && (e = Zt, e !== null)) switch (e.tag) {
              case 3:
                Rr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Rr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[xn] = t, t.stateNode = r;
        }
        return $t(t), null;
      case 13:
        if (ut(ft), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (ct && qt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) fc(), Wi(), t.flags |= 98560, c = !1;
          else if (c = Vr(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(o(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(o(317));
              c[xn] = t;
            } else Wi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $t(t), c = !1;
          } else fn !== null && (ul(fn), fn = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ft.current & 1) !== 0 ? jt === 0 && (jt = 3) : hl())), t.updateQueue !== null && (t.flags |= 4), $t(t), null);
      case 4:
        return Ji(), Zo(e, t), e === null && Ls(t.stateNode.containerInfo), $t(t), null;
      case 10:
        return Co(t.type._context), $t(t), null;
      case 17:
        return Ht(t.type) && Ir(), $t(t), null;
      case 19:
        if (ut(ft), c = t.memoizedState, c === null) return $t(t), null;
        if (r = (t.flags & 128) !== 0, p = c.rendering, p === null) if (r) Hs(c, !1);
        else {
          if (jt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Qr(e), p !== null) {
              for (t.flags |= 128, Hs(c, !1), r = p.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) c = n, e = r, c.flags &= 14680066, p = c.alternate, p === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = p.childLanes, c.lanes = p.lanes, c.child = p.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = p.memoizedProps, c.memoizedState = p.memoizedState, c.updateQueue = p.updateQueue, c.type = p.type, e = p.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return at(ft, ft.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && dt() > es && (t.flags |= 128, r = !0, Hs(c, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Qr(p), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Hs(c, !0), c.tail === null && c.tailMode === "hidden" && !p.alternate && !ct) return $t(t), null;
          } else 2 * dt() - c.renderingStartTime > es && n !== 1073741824 && (t.flags |= 128, r = !0, Hs(c, !1), t.lanes = 4194304);
          c.isBackwards ? (p.sibling = t.child, t.child = p) : (n = c.last, n !== null ? n.sibling = p : t.child = p, c.last = p);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = dt(), t.sibling = null, n = ft.current, at(ft, r ? n & 1 | 2 : n & 1), t) : ($t(t), null);
      case 22:
      case 23:
        return dl(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && ($t(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : $t(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Jm(e, t) {
    switch (xo(t), t.tag) {
      case 1:
        return Ht(t.type) && Ir(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ji(), ut(Ut), ut(Rt), Lo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Po(t), null;
      case 13:
        if (ut(ft), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Wi();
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
  var ia = !1, It = !1, Xm = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function Zi(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      pt(e, t, r);
    }
    else n.current = null;
  }
  function qo(e, t, n) {
    try {
      n();
    } catch (r) {
      pt(e, t, r);
    }
  }
  var dd = !1;
  function Zm(e, t) {
    if (co = wr, e = Ku(), no(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, c = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, c.nodeType;
          } catch {
            n = null;
            break e;
          }
          var p = 0, y = -1, N = -1, F = 0, Y = 0, q = e, G = null;
          t: for (; ; ) {
            for (var pe; q !== n || l !== 0 && q.nodeType !== 3 || (y = p + l), q !== c || r !== 0 && q.nodeType !== 3 || (N = p + r), q.nodeType === 3 && (p += q.nodeValue.length), (pe = q.firstChild) !== null; )
              G = q, q = pe;
            for (; ; ) {
              if (q === e) break t;
              if (G === n && ++F === l && (y = p), G === c && ++Y === r && (N = p), (pe = q.nextSibling) !== null) break;
              q = G, G = q.parentNode;
            }
            q = pe;
          }
          n = y === -1 || N === -1 ? null : { start: y, end: N };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (ho = { focusedElem: e, selectionRange: n }, wr = !1, je = t; je !== null; ) if (t = je, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, je = e;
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
    return Ee = dd, dd = !1, Ee;
  }
  function Ws(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && qo(t, n, c);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function sa(e, t) {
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
  function el(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function hd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, hd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xn], delete t[Os], delete t[vo], delete t[Rm], delete t[Om])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function fd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function md(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || fd(e.return)) return null;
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
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Or));
    else if (r !== 4 && (e = e.child, e !== null)) for (tl(e, t, n), e = e.sibling; e !== null; ) tl(e, t, n), e = e.sibling;
  }
  function nl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (nl(e, t, n), e = e.sibling; e !== null; ) nl(e, t, n), e = e.sibling;
  }
  var _t = null, pn = !1;
  function ei(e, t, n) {
    for (n = n.child; n !== null; ) pd(e, t, n), n = n.sibling;
  }
  function pd(e, t, n) {
    if (Dt && typeof Dt.onCommitFiberUnmount == "function") try {
      Dt.onCommitFiberUnmount(ht, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        It || Zi(n, t);
      case 6:
        var r = _t, l = pn;
        _t = null, ei(e, t, n), _t = r, pn = l, _t !== null && (pn ? (e = _t, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : _t.removeChild(n.stateNode));
        break;
      case 18:
        _t !== null && (pn ? (e = _t, n = n.stateNode, e.nodeType === 8 ? po(e.parentNode, n) : e.nodeType === 1 && po(e, n), Es(e)) : po(_t, n.stateNode));
        break;
      case 4:
        r = _t, l = pn, _t = n.stateNode.containerInfo, pn = !0, ei(e, t, n), _t = r, pn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!It && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var c = l, p = c.destroy;
            c = c.tag, p !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && qo(n, t, p), l = l.next;
          } while (l !== r);
        }
        ei(e, t, n);
        break;
      case 1:
        if (!It && (Zi(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (y) {
          pt(n, t, y);
        }
        ei(e, t, n);
        break;
      case 21:
        ei(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (It = (r = It) || n.memoizedState !== null, ei(e, t, n), It = r) : ei(e, t, n);
        break;
      default:
        ei(e, t, n);
    }
  }
  function vd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Xm()), t.forEach(function(r) {
        var l = op.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function vn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var c = e, p = t, y = p;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 5:
              _t = y.stateNode, pn = !1;
              break e;
            case 3:
              _t = y.stateNode.containerInfo, pn = !0;
              break e;
            case 4:
              _t = y.stateNode.containerInfo, pn = !0;
              break e;
          }
          y = y.return;
        }
        if (_t === null) throw Error(o(160));
        pd(c, p, l), _t = null, pn = !1;
        var N = l.alternate;
        N !== null && (N.return = null), l.return = null;
      } catch (F) {
        pt(l, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) kd(t, e), t = t.sibling;
  }
  function kd(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (vn(t, e), wn(e), r & 4) {
          try {
            Ws(3, e, e.return), sa(3, e);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
          try {
            Ws(5, e, e.return);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 1:
        vn(t, e), wn(e), r & 512 && n !== null && Zi(n, n.return);
        break;
      case 5:
        if (vn(t, e), wn(e), r & 512 && n !== null && Zi(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            I(l, "");
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, p = n !== null ? n.memoizedProps : c, y = e.type, N = e.updateQueue;
          if (e.updateQueue = null, N !== null) try {
            y === "input" && c.type === "radio" && c.name != null && ge(l, c), tt(y, p);
            var F = tt(y, c);
            for (p = 0; p < N.length; p += 2) {
              var Y = N[p], q = N[p + 1];
              Y === "style" ? fe(l, q) : Y === "dangerouslySetInnerHTML" ? Tt(l, q) : Y === "children" ? I(l, q) : V(l, Y, q, F);
            }
            switch (y) {
              case "input":
                we(l, c);
                break;
              case "textarea":
                st(l, c);
                break;
              case "select":
                var G = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!c.multiple;
                var pe = c.value;
                pe != null ? Ge(l, !!c.multiple, pe, !1) : G !== !!c.multiple && (c.defaultValue != null ? Ge(
                  l,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : Ge(l, !!c.multiple, c.multiple ? [] : "", !1));
            }
            l[Os] = c;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 6:
        if (vn(t, e), wn(e), r & 4) {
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
        if (vn(t, e), wn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Es(t.containerInfo);
        } catch (Ce) {
          pt(e, e.return, Ce);
        }
        break;
      case 4:
        vn(t, e), wn(e);
        break;
      case 13:
        vn(t, e), wn(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (rl = dt())), r & 4 && vd(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (It = (F = It) || Y, vn(t, e), It = F) : vn(t, e), wn(e), r & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !Y && (e.mode & 1) !== 0) for (je = e, Y = e.child; Y !== null; ) {
            for (q = je = Y; je !== null; ) {
              switch (G = je, pe = G.child, G.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ws(4, G, G.return);
                  break;
                case 1:
                  Zi(G, G.return);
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
                  Zi(G, G.return);
                  break;
                case 22:
                  if (G.memoizedState !== null) {
                    xd(q);
                    continue;
                  }
              }
              pe !== null ? (pe.return = G, je = pe) : xd(q);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, q = e; ; ) {
            if (q.tag === 5) {
              if (Y === null) {
                Y = q;
                try {
                  l = q.stateNode, F ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (y = q.stateNode, N = q.memoizedProps.style, p = N != null && N.hasOwnProperty("display") ? N.display : null, y.style.display = ue("display", p));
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
        vn(t, e), wn(e), r & 4 && vd(e);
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
            if (fd(n)) {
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
            var c = md(e);
            nl(e, c, l);
            break;
          case 3:
          case 4:
            var p = r.stateNode.containerInfo, y = md(e);
            tl(e, y, p);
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
  function qm(e, t, n) {
    je = e, yd(e);
  }
  function yd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; je !== null; ) {
      var l = je, c = l.child;
      if (l.tag === 22 && r) {
        var p = l.memoizedState !== null || ia;
        if (!p) {
          var y = l.alternate, N = y !== null && y.memoizedState !== null || It;
          y = ia;
          var F = It;
          if (ia = p, (It = N) && !F) for (je = l; je !== null; ) p = je, N = p.child, p.tag === 22 && p.memoizedState !== null ? jd(l) : N !== null ? (N.return = p, je = N) : jd(l);
          for (; c !== null; ) je = c, yd(c), c = c.sibling;
          je = l, ia = y, It = F;
        }
        gd(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, je = c) : gd(e);
    }
  }
  function gd(e) {
    for (; je !== null; ) {
      var t = je;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              It || sa(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !It) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : mn(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && xc(t, c, r);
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
                xc(t, p, n);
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
                  var Y = F.memoizedState;
                  if (Y !== null) {
                    var q = Y.dehydrated;
                    q !== null && Es(q);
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
  function xd(e) {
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
  function jd(e) {
    for (; je !== null; ) {
      var t = je;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              sa(4, t);
            } catch (N) {
              pt(t, n, N);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (N) {
                pt(t, l, N);
              }
            }
            var c = t.return;
            try {
              el(t);
            } catch (N) {
              pt(t, c, N);
            }
            break;
          case 5:
            var p = t.return;
            try {
              el(t);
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
  var ep = Math.ceil, ra = B.ReactCurrentDispatcher, il = B.ReactCurrentOwner, ln = B.ReactCurrentBatchConfig, Ye = 0, Et = null, gt = null, Pt = 0, en = 0, qi = Yn(0), jt = 0, Gs = null, Si = 0, aa = 0, sl = 0, Qs = null, Gt = null, rl = 0, es = 1 / 0, $n = null, oa = !1, al = null, ti = null, la = !1, ni = null, ua = 0, Ys = 0, ol = null, ca = -1, da = 0;
  function zt() {
    return (Ye & 6) !== 0 ? dt() : ca !== -1 ? ca : ca = dt();
  }
  function ii(e) {
    return (e.mode & 1) === 0 ? 1 : (Ye & 2) !== 0 && Pt !== 0 ? Pt & -Pt : Im.transition !== null ? (da === 0 && (da = mu()), da) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : wu(e.type)), e);
  }
  function kn(e, t, n, r) {
    if (50 < Ys) throw Ys = 0, ol = null, Error(o(185));
    gs(e, n, r), ((Ye & 2) === 0 || e !== Et) && (e === Et && ((Ye & 2) === 0 && (aa |= n), jt === 4 && si(e, Pt)), Qt(e, r), n === 1 && Ye === 0 && (t.mode & 1) === 0 && (es = dt() + 500, Dr && Xn()));
  }
  function Qt(e, t) {
    var n = e.callbackNode;
    If(e, t);
    var r = xr(e, e === Et ? Pt : 0);
    if (r === 0) n !== null && vr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && vr(n), t === 1) e.tag === 0 ? $m(wd.bind(null, e)) : lc(wd.bind(null, e)), Am(function() {
        (Ye & 6) === 0 && Xn();
      }), n = null;
      else {
        switch (pu(r)) {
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
        n = Pd(n, Sd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Sd(e, t) {
    if (ca = -1, da = 0, (Ye & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (ts() && e.callbackNode !== n) return null;
    var r = xr(e, e === Et ? Pt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ha(e, r);
    else {
      t = r;
      var l = Ye;
      Ye |= 2;
      var c = Nd();
      (Et !== e || Pt !== t) && ($n = null, es = dt() + 500, Ei(e, t));
      do
        try {
          ip();
          break;
        } catch (y) {
          Ed(e, y);
        }
      while (!0);
      No(), ra.current = c, Ye = l, gt !== null ? t = 0 : (Et = null, Pt = 0, t = jt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Ba(e), l !== 0 && (r = l, t = ll(e, l))), t === 1) throw n = Gs, Ei(e, 0), si(e, r), Qt(e, dt()), n;
      if (t === 6) si(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !tp(l) && (t = ha(e, r), t === 2 && (c = Ba(e), c !== 0 && (r = c, t = ll(e, c))), t === 1)) throw n = Gs, Ei(e, 0), si(e, r), Qt(e, dt()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ni(e, Gt, $n);
            break;
          case 3:
            if (si(e, r), (r & 130023424) === r && (t = rl + 500 - dt(), 10 < t)) {
              if (xr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                zt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = mo(Ni.bind(null, e, Gt, $n), t);
              break;
            }
            Ni(e, Gt, $n);
            break;
          case 4:
            if (si(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var p = 31 - bt(r);
              c = 1 << p, p = t[p], p > l && (l = p), r &= ~c;
            }
            if (r = l, r = dt() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * ep(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = mo(Ni.bind(null, e, Gt, $n), r);
              break;
            }
            Ni(e, Gt, $n);
            break;
          case 5:
            Ni(e, Gt, $n);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Qt(e, dt()), e.callbackNode === n ? Sd.bind(null, e) : null;
  }
  function ll(e, t) {
    var n = Qs;
    return e.current.memoizedState.isDehydrated && (Ei(e, t).flags |= 256), e = ha(e, t), e !== 2 && (t = Gt, Gt = n, t !== null && ul(t)), e;
  }
  function ul(e) {
    Gt === null ? Gt = e : Gt.push.apply(Gt, e);
  }
  function tp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], c = l.getSnapshot;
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
  function si(e, t) {
    for (t &= ~sl, t &= ~aa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - bt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function wd(e) {
    if ((Ye & 6) !== 0) throw Error(o(327));
    ts();
    var t = xr(e, 0);
    if ((t & 1) === 0) return Qt(e, dt()), null;
    var n = ha(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ba(e);
      r !== 0 && (t = r, n = ll(e, r));
    }
    if (n === 1) throw n = Gs, Ei(e, 0), si(e, t), Qt(e, dt()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ni(e, Gt, $n), Qt(e, dt()), null;
  }
  function cl(e, t) {
    var n = Ye;
    Ye |= 1;
    try {
      return e(t);
    } finally {
      Ye = n, Ye === 0 && (es = dt() + 500, Dr && Xn());
    }
  }
  function wi(e) {
    ni !== null && ni.tag === 0 && (Ye & 6) === 0 && ts();
    var t = Ye;
    Ye |= 1;
    var n = ln.transition, r = et;
    try {
      if (ln.transition = null, et = 1, e) return e();
    } finally {
      et = r, ln.transition = n, Ye = t, (Ye & 6) === 0 && Xn();
    }
  }
  function dl() {
    en = qi.current, ut(qi);
  }
  function Ei(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Pm(n)), gt !== null) for (n = gt.return; n !== null; ) {
      var r = n;
      switch (xo(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Ir();
          break;
        case 3:
          Ji(), ut(Ut), ut(Rt), Lo();
          break;
        case 5:
          Po(r);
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
          Co(r.type._context);
          break;
        case 22:
        case 23:
          dl();
      }
      n = n.return;
    }
    if (Et = e, gt = e = ri(e.current, null), Pt = en = t, jt = 0, Gs = null, sl = aa = Si = 0, Gt = Qs = null, gi !== null) {
      for (t = 0; t < gi.length; t++) if (n = gi[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, c = n.pending;
        if (c !== null) {
          var p = c.next;
          c.next = l, r.next = p;
        }
        n.pending = r;
      }
      gi = null;
    }
    return e;
  }
  function Ed(e, t) {
    do {
      var n = gt;
      try {
        if (No(), Yr.current = qr, Jr) {
          for (var r = mt.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Jr = !1;
        }
        if (ji = 0, wt = xt = mt = null, zs = !1, Vs = 0, il.current = null, n === null || n.return === null) {
          jt = 1, Gs = t, gt = null;
          break;
        }
        e: {
          var c = e, p = n.return, y = n, N = t;
          if (t = Pt, y.flags |= 32768, N !== null && typeof N == "object" && typeof N.then == "function") {
            var F = N, Y = y, q = Y.tag;
            if ((Y.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
              var G = Y.alternate;
              G ? (Y.updateQueue = G.updateQueue, Y.memoizedState = G.memoizedState, Y.lanes = G.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var pe = Yc(p);
            if (pe !== null) {
              pe.flags &= -257, Jc(pe, p, y, c, t), pe.mode & 1 && Qc(c, F, t), t = pe, N = F;
              var Ee = t.updateQueue;
              if (Ee === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(N), t.updateQueue = Ce;
              } else Ee.add(N);
              break e;
            } else {
              if ((t & 1) === 0) {
                Qc(c, F, t), hl();
                break e;
              }
              N = Error(o(426));
            }
          } else if (ct && y.mode & 1) {
            var yt = Yc(p);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), Jc(yt, p, y, c, t), wo(Xi(N, y));
              break e;
            }
          }
          c = N = Xi(N, y), jt !== 4 && (jt = 2), Qs === null ? Qs = [c] : Qs.push(c), c = p;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var L = Wc(c, N, t);
                gc(c, L);
                break e;
              case 1:
                y = N;
                var M = c.type, O = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || O !== null && typeof O.componentDidCatch == "function" && (ti === null || !ti.has(O)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var te = Gc(c, y, t);
                  gc(c, te);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        Td(n);
      } catch (Me) {
        t = Me, gt === n && n !== null && (gt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Nd() {
    var e = ra.current;
    return ra.current = qr, e === null ? qr : e;
  }
  function hl() {
    (jt === 0 || jt === 3 || jt === 2) && (jt = 4), Et === null || (Si & 268435455) === 0 && (aa & 268435455) === 0 || si(Et, Pt);
  }
  function ha(e, t) {
    var n = Ye;
    Ye |= 2;
    var r = Nd();
    (Et !== e || Pt !== t) && ($n = null, Ei(e, t));
    do
      try {
        np();
        break;
      } catch (l) {
        Ed(e, l);
      }
    while (!0);
    if (No(), Ye = n, ra.current = r, gt !== null) throw Error(o(261));
    return Et = null, Pt = 0, jt;
  }
  function np() {
    for (; gt !== null; ) Cd(gt);
  }
  function ip() {
    for (; gt !== null && !kr(); ) Cd(gt);
  }
  function Cd(e) {
    var t = _d(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? Td(e) : gt = t, il.current = null;
  }
  function Td(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Ym(n, t, en), n !== null) {
          gt = n;
          return;
        }
      } else {
        if (n = Jm(n, t), n !== null) {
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
    var r = et, l = ln.transition;
    try {
      ln.transition = null, et = 1, sp(e, t, n, r);
    } finally {
      ln.transition = l, et = r;
    }
    return null;
  }
  function sp(e, t, n, r) {
    do
      ts();
    while (ni !== null);
    if ((Ye & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = n.lanes | n.childLanes;
    if (Ff(e, c), e === Et && (gt = Et = null, Pt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || la || (la = !0, Pd(ke, function() {
      return ts(), null;
    })), c = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || c) {
      c = ln.transition, ln.transition = null;
      var p = et;
      et = 1;
      var y = Ye;
      Ye |= 4, il.current = null, Zm(e, n), kd(n, e), Em(ho), wr = !!co, ho = co = null, e.current = n, qm(n), Da(), Ye = y, et = p, ln.transition = c;
    } else e.current = n;
    if (la && (la = !1, ni = e, ua = l), c = e.pendingLanes, c === 0 && (ti = null), ks(n.stateNode), Qt(e, dt()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (oa) throw oa = !1, e = al, al = null, e;
    return (ua & 1) !== 0 && e.tag !== 0 && ts(), c = e.pendingLanes, (c & 1) !== 0 ? e === ol ? Ys++ : (Ys = 0, ol = e) : Ys = 0, Xn(), null;
  }
  function ts() {
    if (ni !== null) {
      var e = pu(ua), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, ni === null) var r = !1;
        else {
          if (e = ni, ni = null, ua = 0, (Ye & 6) !== 0) throw Error(o(331));
          var l = Ye;
          for (Ye |= 4, je = e.current; je !== null; ) {
            var c = je, p = c.child;
            if ((je.flags & 16) !== 0) {
              var y = c.deletions;
              if (y !== null) {
                for (var N = 0; N < y.length; N++) {
                  var F = y[N];
                  for (je = F; je !== null; ) {
                    var Y = je;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ws(8, Y, c);
                    }
                    var q = Y.child;
                    if (q !== null) q.return = Y, je = q;
                    else for (; je !== null; ) {
                      Y = je;
                      var G = Y.sibling, pe = Y.return;
                      if (hd(Y), Y === F) {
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
                  Ws(9, c, c.return);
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
                    sa(9, y);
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
          r = !0;
        }
        return r;
      } finally {
        et = n, ln.transition = t;
      }
    }
    return !1;
  }
  function Md(e, t, n) {
    t = Xi(n, t), t = Wc(e, t, 1), e = qn(e, t, 1), t = zt(), e !== null && (gs(e, 1, t), Qt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) Md(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Md(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ti === null || !ti.has(r))) {
          e = Xi(n, e), e = Gc(t, e, 1), t = qn(t, e, 1), e = zt(), t !== null && (gs(t, 1, e), Qt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function rp(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = zt(), e.pingedLanes |= e.suspendedLanes & n, Et === e && (Pt & n) === n && (jt === 4 || jt === 3 && (Pt & 130023424) === Pt && 500 > dt() - rl ? Ei(e, 0) : sl |= n), Qt(e, t);
  }
  function bd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = gr, gr <<= 1, (gr & 130023424) === 0 && (gr = 4194304)));
    var n = zt();
    e = Ln(e, t), e !== null && (gs(e, t, n), Qt(e, n));
  }
  function ap(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), bd(e, n);
  }
  function op(e, t) {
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
    r !== null && r.delete(t), bd(e, n);
  }
  var _d;
  _d = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ut.current) Wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Wt = !1, Qm(e, t, n);
      Wt = (e.flags & 131072) !== 0;
    }
    else Wt = !1, ct && (t.flags & 1048576) !== 0 && uc(t, zr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        na(e, t), e = t.pendingProps;
        var l = Ki(t, Rt.current);
        Yi(t, n), l = $o(null, t, r, e, l, n);
        var c = Io();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ht(r) ? (c = !0, Fr(t)) : c = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, bo(t), l.updater = ea, t.stateNode = l, l._reactInternals = t, Ko(t, r, e, n), t = Go(null, t, r, !0, c, n)) : (t.tag = 0, ct && c && go(t), Bt(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (na(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = up(r), e = mn(r, e), l) {
            case 0:
              t = Wo(null, t, r, e, n);
              break e;
            case 1:
              t = nd(null, t, r, e, n);
              break e;
            case 11:
              t = Xc(null, t, r, e, n);
              break e;
            case 14:
              t = Zc(null, t, r, mn(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), Wo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), nd(e, t, r, l, n);
      case 3:
        e: {
          if (id(t), e === null) throw Error(o(387));
          r = t.pendingProps, c = t.memoizedState, l = c.element, yc(e, t), Gr(t, r, null, n);
          var p = t.memoizedState;
          if (r = p.element, c.isDehydrated) if (c = { element: r, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            l = Xi(Error(o(423)), t), t = sd(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Xi(Error(o(424)), t), t = sd(e, t, r, n, l);
            break e;
          } else for (qt = Qn(t.stateNode.containerInfo.firstChild), Zt = t, ct = !0, fn = null, n = vc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Wi(), r === l) {
              t = On(e, t, n);
              break e;
            }
            Bt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return jc(t), e === null && So(t), r = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, p = l.children, fo(r, l) ? p = null : c !== null && fo(r, c) && (t.flags |= 32), td(e, t), Bt(e, t, p, n), t.child;
      case 6:
        return e === null && So(t), null;
      case 13:
        return rd(e, t, n);
      case 4:
        return _o(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Gi(t, null, r, n) : Bt(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), Xc(e, t, r, l, n);
      case 7:
        return Bt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Bt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Bt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, c = t.memoizedProps, p = l.value, at(Ur, r._currentValue), r._currentValue = p, c !== null) if (hn(c.value, p)) {
            if (c.children === l.children && !Ut.current) {
              t = On(e, t, n);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var y = c.dependencies;
            if (y !== null) {
              p = c.child;
              for (var N = y.firstContext; N !== null; ) {
                if (N.context === r) {
                  if (c.tag === 1) {
                    N = Rn(-1, n & -n), N.tag = 2;
                    var F = c.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var Y = F.pending;
                      Y === null ? N.next = N : (N.next = Y.next, Y.next = N), F.pending = N;
                    }
                  }
                  c.lanes |= n, N = c.alternate, N !== null && (N.lanes |= n), To(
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
        return l = t.type, r = t.pendingProps.children, Yi(t, n), l = an(l), r = r(l), t.flags |= 1, Bt(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = mn(r, t.pendingProps), l = mn(r.type, l), Zc(e, t, r, l, n);
      case 15:
        return qc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), na(e, t), t.tag = 1, Ht(r) ? (e = !0, Fr(t)) : e = !1, Yi(t, n), Uc(t, r, l), Ko(t, r, l, n), Go(null, t, r, !0, e, n);
      case 19:
        return od(e, t, n);
      case 22:
        return ed(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Pd(e, t) {
    return Mt(e, t);
  }
  function lp(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, r) {
    return new lp(e, t, n, r);
  }
  function fl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function up(e) {
    if (typeof e == "function") return fl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Te) return 11;
      if (e === U) return 14;
    }
    return 2;
  }
  function ri(e, t) {
    var n = e.alternate;
    return n === null ? (n = un(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function fa(e, t, n, r, l, c) {
    var p = 2;
    if (r = e, typeof e == "function") fl(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case $:
        return Ci(n.children, l, c, t);
      case A:
        p = 8, l |= 8;
        break;
      case K:
        return e = un(12, n, t, l | 2), e.elementType = K, e.lanes = c, e;
      case X:
        return e = un(13, n, t, l), e.elementType = X, e.lanes = c, e;
      case se:
        return e = un(19, n, t, l), e.elementType = se, e.lanes = c, e;
      case ce:
        return ma(n, l, c, t);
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
            p = 16, r = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = un(p, n, t, l), t.elementType = e, t.type = r, t.lanes = c, t;
  }
  function Ci(e, t, n, r) {
    return e = un(7, e, r, t), e.lanes = n, e;
  }
  function ma(e, t, n, r) {
    return e = un(22, e, r, t), e.elementType = ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ml(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function pl(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function cp(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = za(0), this.expirationTimes = za(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = za(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function vl(e, t, n, r, l, c, p, y, N) {
    return e = new cp(e, t, n, y, N), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = un(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, bo(c), e;
  }
  function dp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Z, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Ad(e) {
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
      if (Ht(n)) return ac(e, n, t);
    }
    return t;
  }
  function Ld(e, t, n, r, l, c, p, y, N) {
    return e = vl(n, r, !0, e, l, c, p, y, N), e.context = Ad(null), n = e.current, r = zt(), l = ii(n), c = Rn(r, l), c.callback = t ?? null, qn(n, c, l), e.current.lanes = l, gs(e, l, r), Qt(e, r), e;
  }
  function pa(e, t, n, r) {
    var l = t.current, c = zt(), p = ii(l);
    return n = Ad(n), t.context === null ? t.context = n : t.pendingContext = n, t = Rn(c, p), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = qn(l, t, p), e !== null && (kn(e, l, p, c), Wr(e, l, p)), p;
  }
  function va(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Rd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function kl(e, t) {
    Rd(e, t), (e = e.alternate) && Rd(e, t);
  }
  function hp() {
    return null;
  }
  var Od = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function yl(e) {
    this._internalRoot = e;
  }
  ka.prototype.render = yl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    pa(e, t, null, null);
  }, ka.prototype.unmount = yl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      wi(function() {
        pa(null, e, null, null);
      }), t[bn] = null;
    }
  };
  function ka(e) {
    this._internalRoot = e;
  }
  ka.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = yu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Hn.length && t !== 0 && t < Hn[n].priority; n++) ;
      Hn.splice(n, 0, e), n === 0 && ju(e);
    }
  };
  function gl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ya(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function $d() {
  }
  function fp(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var c = r;
        r = function() {
          var F = va(p);
          c.call(F);
        };
      }
      var p = Ld(t, r, e, 0, null, !1, !1, "", $d);
      return e._reactRootContainer = p, e[bn] = p.current, Ls(e.nodeType === 8 ? e.parentNode : e), wi(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var y = r;
      r = function() {
        var F = va(N);
        y.call(F);
      };
    }
    var N = vl(e, 0, !1, null, null, !1, !1, "", $d);
    return e._reactRootContainer = N, e[bn] = N.current, Ls(e.nodeType === 8 ? e.parentNode : e), wi(function() {
      pa(t, N, n, r);
    }), N;
  }
  function ga(e, t, n, r, l) {
    var c = n._reactRootContainer;
    if (c) {
      var p = c;
      if (typeof l == "function") {
        var y = l;
        l = function() {
          var N = va(p);
          y.call(N);
        };
      }
      pa(t, p, e, l);
    } else p = fp(n, t, e, l, r);
    return va(p);
  }
  vu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ys(t.pendingLanes);
          n !== 0 && (Va(t, n | 1), Qt(t, dt()), (Ye & 6) === 0 && (es = dt() + 500, Xn()));
        }
        break;
      case 13:
        wi(function() {
          var r = Ln(e, 1);
          if (r !== null) {
            var l = zt();
            kn(r, e, 1, l);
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
  }, ku = function(e) {
    if (e.tag === 13) {
      var t = ii(e), n = Ln(e, t);
      if (n !== null) {
        var r = zt();
        kn(n, e, t, r);
      }
      kl(e, t);
    }
  }, yu = function() {
    return et;
  }, gu = function(e, t) {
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
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = $r(r);
              if (!l) throw Error(o(90));
              oe(r), we(r, l);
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
  }, dr = cl, ms = wi;
  var mp = { usingClientEntryPoint: !1, Events: [$s, zi, $r, hi, fs, cl] }, Js = { findFiberByHostInstance: pi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, pp = { bundleType: Js.bundleType, version: Js.version, rendererPackageName: Js.rendererPackageName, rendererConfig: Js.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = mr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Js.findFiberByHostInstance || hp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var xa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!xa.isDisabled && xa.supportsFiber) try {
      ht = xa.inject(pp), Dt = xa;
    } catch {
    }
  }
  return Yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = mp, Yt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!gl(t)) throw Error(o(200));
    return dp(e, t, null, n);
  }, Yt.createRoot = function(e, t) {
    if (!gl(e)) throw Error(o(299));
    var n = !1, r = "", l = Od;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = vl(e, 1, !1, null, null, n, !1, r, l), e[bn] = t.current, Ls(e.nodeType === 8 ? e.parentNode : e), new yl(t);
  }, Yt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = mr(t), e = e === null ? null : e.stateNode, e;
  }, Yt.flushSync = function(e) {
    return wi(e);
  }, Yt.hydrate = function(e, t, n) {
    if (!ya(t)) throw Error(o(200));
    return ga(null, e, t, !0, n);
  }, Yt.hydrateRoot = function(e, t, n) {
    if (!gl(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, l = !1, c = "", p = Od;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (c = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = Ld(t, null, e, 1, n ?? null, l, !1, c, p), e[bn] = t.current, Ls(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new ka(t);
  }, Yt.render = function(e, t, n) {
    if (!ya(t)) throw Error(o(200));
    return ga(null, e, t, !1, n);
  }, Yt.unmountComponentAtNode = function(e) {
    if (!ya(e)) throw Error(o(40));
    return e._reactRootContainer ? (wi(function() {
      ga(null, null, e, !1, function() {
        e._reactRootContainer = null, e[bn] = null;
      });
    }), !0) : !1;
  }, Yt.unstable_batchedUpdates = cl, Yt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!ya(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return ga(e, t, n, !1, r);
  }, Yt.version = "18.3.1-next-f1338f8080-20240426", Yt;
}
var Ud;
function Ep() {
  if (Ud) return Sl.exports;
  Ud = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), Sl.exports = wp(), Sl.exports;
}
var Hd;
function Np() {
  if (Hd) return ja;
  Hd = 1;
  var s = Ep();
  return ja.createRoot = s.createRoot, ja.hydrateRoot = s.hydrateRoot, ja;
}
var Cp = Np();
const Tp = (() => {
  const s = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], d = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, f = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], S = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], j = {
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
  }, _ = 0, w = T.rail, E = 42, D = 54, P = 34, V = 11, B = (_ + w) / 2, z = E + (u.length - 1) * P + 30, Z = (ne) => w + ne * D, $ = (ne) => ne === 0 ? B : Z(ne) - D / 2, A = (ne) => E + ne * P;
  let K = 0;
  function W({ count: ne, cell: ae, row: oe, firstY: Se, dimmed: Pe = [] }) {
    const ye = T.rail, ge = ye + ne * ae, we = Se - oe * 0.46, $e = Se + oe * 5.46, Ae = (Fe) => ye + (Fe - 0.5) * ae, Be = "neck-" + ++K;
    let Ge = `<defs><linearGradient id="${Be}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${T.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Be}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${T.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${ye}" y="${we}" width="${ne * ae}" height="${$e - we}" rx="3" fill="url(#${Be}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Fe = 1; Fe <= ne; Fe++) {
      const Xe = ye + Fe * ae, st = Fe % 12 === 0;
      Ge += `<text x="${Ae(Fe)}" y="${we - 10}" fill="${st ? "#e7c78e" : "#afc1c9"}" font-size="${st ? 13 : 12}" font-weight="${st ? 750 : 550}" text-anchor="middle">${Fe}</text>
        <line x1="${Xe}" y1="${we}" x2="${Xe}" y2="${$e}" stroke="${T.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ge += `<rect x="${ye}" y="${we}" width="4" height="${$e - we}" rx="1.5" fill="url(#${Be}-nut)"/>`;
    for (const Fe of T.markers.filter((Xe) => Xe <= ne))
      for (const Xe of Fe % 12 ? [2.5] : [1.5, 3.5])
        Ge += `<circle cx="${Ae(Fe)}" cy="${Se + Xe * oe}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Fe, Xe) => {
      const st = Se + Xe * oe;
      Ge += `<line x1="${ye}" x2="${ge}" y1="${st}" y2="${st}" stroke="${T.string}" stroke-width="${1 + Xe * 0.32}" opacity="${Pe[Xe] ? ".35" : 0.49 + Xe * 0.06}"/>`;
    }), Ge;
  }
  function me(ne, ae, oe) {
    const Se = i.indexOf(s[ne][0]) + Number(oe.slice(-1)) - 1, Pe = Se % i.length, ye = o[Pe] + 12 * Math.floor(Se / i.length), ge = ne + ae - ye;
    return i[Pe] + (ge < 0 ? "♭" : "♯").repeat(Math.abs(ge));
  }
  function Te(ne) {
    return [...ne.base, ...ne.add].sort((ae, oe) => ae[0] - oe[0]);
  }
  function X(ne, ae, oe) {
    const Se = ae + (oe ? 1 : 0), Pe = m[Se % m.length], ye = Math.min(...Pe.map(([Be]) => Be)), ge = Math.max(...Pe.map(([, Be]) => Be));
    let Ae = (ne - d % 12 + 12) % 12 - (oe ? 8 : 5) + 12 * Math.floor(Se / m.length);
    return ye + Ae < 0 && (Ae += 12), ge + Ae > h.pentatonic && (Ae -= 12), {
      strings: Pe.map((Be) => Be.map((Ge) => Ge + Ae)),
      start: ye + Ae,
      end: ge + Ae
    };
  }
  function se(ne, ae, oe) {
    const Se = oe[ae], Pe = (ne + Se - d % 12 + 12) % 12, ye = d + Pe - Se, ge = u.map((we, $e) => {
      const Ae = ae + (u.length - 1 - $e) * 3;
      return [Ae, Ae + 1, Ae + 2].map((Be) => {
        const Ge = Math.floor(Be / oe.length), Fe = oe[Be % oe.length];
        return ye + Fe + 12 * Ge - we;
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
      const ge = ne.strings.map(($e) => $e.map((Ae) => Ae + ye).filter((Ae) => Ae >= 0 && Ae <= ae)), we = ge.flat();
      oe.push({
        strings: ge,
        start: Math.min(...we),
        end: Math.max(...we),
        partial: ne.start + ye < 0 || ne.end + ye > ae
      });
    }
    const Pe = oe.filter((ye) => !ye.partial);
    return Pe.length ? Pe : oe;
  }
  function de(ne) {
    return Te(ne).length === f;
  }
  function ce(ne, ae, oe) {
    const Se = de(ae);
    ne.querySelector('[value="3nps"]').disabled = !Se, ne.value = Se ? oe ?? "3nps" : "pentatonic";
  }
  function Q(ne, ae, oe, Se, Pe) {
    const ye = Te(ae).map(([ge]) => ge);
    return Se.map((ge) => {
      const we = ge - 1, $e = oe === "3nps" ? se(ne, we, ye) : X(ne, we, ae.base === g), Ae = Pe === void 0 ? [$e] : U($e, Pe);
      return { number: ge, positions: Ae };
    });
  }
  function le(ne, ae) {
    const oe = ne.getBoundingClientRect(), Se = ne.querySelectorAll(ae);
    let Pe = 1 / 0;
    Se.forEach((ye) => {
      const ge = ye.getBoundingClientRect();
      let we = 0;
      ge.left < oe.left ? we = ge.left - oe.left - 8 : ge.right > oe.right && (we = ge.right - oe.right + 8), Math.abs(we) < Math.abs(Pe) && (Pe = we);
    }), Number.isFinite(Pe) && (ne.scrollLeft += Pe);
  }
  function J(ne, ae = !1) {
    const oe = ne === "3nps" ? f : m.length;
    return Array.from({ length: oe }, (Se, Pe) => {
      const ye = Pe + 1;
      return '<label class="box-toggle" data-box="' + ye + '"><input type="checkbox" value="' + ye + '"' + (ae && Pe === 0 ? " checked" : "") + "> Boksi " + ye + "</label>";
    }).join("");
  }
  function C(ne, ae) {
    const oe = Te(ae), Se = new Map(oe.map(([ye, ge]) => [ye, me(ne, ye, ge)])), Pe = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return oe.flatMap(([ye, ge]) => Pe.flatMap(({ suffix: we, base: $e }) => {
      const Ae = $e.map(([Be]) => Se.get((ye + Be) % 12));
      return Ae.every(Boolean) ? {
        root: (ne + ye) % 12,
        degree: Number(String(ge).replace(/\D/g, "")),
        name: Ae[0] + we,
        notes: Ae,
        base: $e,
        add: []
      } : [];
    }));
  }
  function x(ne, ae) {
    const oe = ne.base.map(([ye]) => (ne.root + ye) % 12), Se = u.map((ye) => {
      const ge = [];
      for (let we = 0; we <= ae; we++) {
        const $e = (ye + we) % 12;
        oe.includes($e) && ge.push({ fret: we, pitch: $e });
      }
      return ge;
    }), Pe = [];
    for (let ye = 0; ye <= Se.length - 3; ye++)
      for (const ge of Se[ye])
        for (const we of Se[ye + 1])
          if (ge.pitch !== we.pitch)
            for (const $e of Se[ye + 2]) {
              if ($e.pitch === ge.pitch || $e.pitch === we.pitch) continue;
              const Ae = [ge.fret, we.fret, $e.fret], Be = Math.min(...Ae), Ge = Math.max(...Ae);
              if (Ge - Be > 3) continue;
              const Fe = Array(u.length).fill(null);
              Fe.splice(ye, 3, ...Ae), Pe.push({ strings: Fe, low: Be, high: Ge });
            }
    return Pe.sort((ye, ge) => ye.high - ge.high || ye.low - ge.low);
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
    return ve.forEach(({ string: Pe, openPC: ye, shapes: ge }) => {
      const we = ge[ae];
      if (!we) return;
      let $e = (ne - ye + 12) % 12;
      if ($e + Math.min(...we.filter((Ge) => Ge !== null)) < 0 && ($e += 12), Se && Se.fret <= $e) return;
      const Ae = we.map((Ge) => Ge === null ? null : $e + Ge), Be = $e > 0 && we.at(-1) === 0 ? { fret: $e, from: Pe, to: we.length - 1 } : null;
      Se = { fret: $e, frets: Ae, barre: Be };
    }), Se && { frets: Se.frets, barre: Se.barre };
  }
  function H(ne, { frets: ae, barre: oe }, Se) {
    const Ae = [...u].reverse(), Be = ae.filter((Ve) => Ve > 0), Fe = !Be.length || Math.max(...Be) <= 4 && (ae.includes(0) || Math.min(...Be) === 1) ? 1 : Math.min(...Be), Xe = (Ve) => 24 + Ve * 14, st = (Ve) => 30 + (Ve - Fe) * 18 + 18 / 2, Lt = 102;
    let rt = '<svg class="chord-svg" viewBox="0 0 108 ' + (Lt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + Se + "-ote paksusta kielestä ohueen: " + ae.map((Ve) => Ve ?? "x").join(" ") + '">';
    for (let Ve = 0; Ve <= 4; Ve++)
      rt += '<line class="' + (Ve === 0 && Fe === 1 ? "nut" : "fret") + '" x1="' + Xe(0) + '" y1="' + (30 + Ve * 18) + '" x2="' + Xe(5) + '" y2="' + (30 + Ve * 18) + '"/>';
    return ae.forEach((Ve, nt) => {
      rt += '<line class="string" x1="' + Xe(nt) + '" y1="30" x2="' + Xe(nt) + '" y2="' + Lt + '"/>';
    }), Fe > 1 && (rt += '<text class="fret-label" x="15" y="' + (st(Fe) + 4) + '">' + Fe + "</text>"), oe && (rt += '<rect class="barre" x="' + (Xe(oe.from) - 6.5) + '" y="' + (st(oe.fret) - 6.5) + '" width="' + ((oe.to - oe.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ae.forEach((Ve, nt) => {
      if (Ve === null) {
        rt += '<text class="marker" x="' + Xe(nt) + '" y="22">×</text>';
        return;
      }
      const Tt = (Ae[nt] + Ve) % 12 === ne;
      if (Ve === 0) {
        rt += '<circle class="open' + (Tt ? " root-open" : "") + '" cx="' + Xe(nt) + '" cy="18" r="4.5"/>';
        return;
      }
      oe && Ve === oe.fret && nt >= oe.from && nt <= oe.to && !Tt || (rt += '<circle class="' + (Tt ? "root" : "tone") + '" cx="' + Xe(nt) + '" cy="' + st(Ve) + '" r="6.5"/>');
    }), rt + "</svg>";
  }
  function ie(ne, ae) {
    const oe = new URLSearchParams(location.search), Se = s.indexOf(oe.get("toonikka")), Pe = oe.get("asteikko");
    return {
      rootPC: Se === -1 ? ne : Se,
      scaleId: Object.hasOwn(j, Pe) ? Pe : ae
    };
  }
  function be(ne, ae, oe) {
    return ne + "?" + new URLSearchParams({ toonikka: s[ae], asteikko: oe });
  }
  function De(ne, ae, oe, {
    boxes: Se = [],
    onlyBoxNotes: Pe = !1,
    automatic: ye = !0,
    focusDegree: ge = "",
    grip: we = null,
    barre: $e = null,
    label: Ae = s[ne] + " " + ae.name,
    notes: Be = null,
    targets: Ge = !1,
    muteFret: Fe = null
  } = {}) {
    const st = Z(oe) + 2, Lt = ye ? 680 : Math.ceil(st * 0.64), rt = Se.flatMap((ue) => ue.positions), Ve = {};
    ae.base.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !1 }), ae.add.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !0 });
    const nt = u.map((ue, fe) => !!we && we[fe] === null), Tt = !!we && Fe !== null, I = S.filter((ue, fe) => nt[fe]).reverse(), he = Ae + ". " + oe + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (I.length ? " Soittamatta jäävät kielet: " + I.join(", ") + "." : "");
    let re = '<svg viewBox="0 0 ' + st + " " + z + '" style="min-width:' + Lt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ge ? "group" : "img") + '" aria-label="' + he + '">';
    if (re += W({
      count: oe,
      cell: D,
      row: P,
      firstY: E,
      dimmed: nt.map((ue) => ue && !Tt)
    }), Se.forEach(({ number: ue, positions: fe }) => {
      fe.forEach((xe) => {
        const Oe = xe.partial ? "box-highlight box-partial" : "box-highlight";
        re += '<g class="' + Oe + '" data-box="' + ue + '" aria-hidden="true">';
        const tt = xe.strings.find((St) => St.length), vt = ($(tt[0]) + $(tt.at(-1))) / 2;
        re += '<text class="box-number" x="' + vt + '" y="' + (z - 2) + '">' + ue + "</text>", xe.strings.forEach((St, Cn) => {
          if (!St.length) return;
          const nn = $(St[0]) - 16, Ft = $(St.at(-1)) - $(St[0]) + 32;
          re += '<rect class="box-band" x="' + nn + '" y="' + (A(Cn) - 14) + '" width="' + Ft + '" height="28" rx="14"/>';
        }), re += "</g>";
      });
    }), u.forEach((ue, fe) => {
      const xe = A(fe);
      nt[fe] && !Tt ? re += '<text class="muted-mark" x="' + B + '" y="' + (xe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : nt[fe] && Fe === 0 || (re += '<line x1="' + (_ + 4) + '" y1="' + xe + '" x2="' + (w - 4) + '" y2="' + xe + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), re += '<text x="7" y="' + (xe + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[fe] + "</text>";
    }), we && $e && $e.fret >= 1 && $e.fret <= oe) {
      const ue = A($e.from), fe = A($e.to), xe = Math.min(ue, fe) - 6, Oe = Math.max(ue, fe) + 6;
      re += '<rect class="barre-indicator" x="' + ($($e.fret) - 7) + '" y="' + xe + '" width="14" height="' + (Oe - xe) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ge && (re += '<g class="fret-targets">', u.forEach((ue, fe) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = xe ? S[fe] + "-kieli, " + xe + ". nauha" : "vapaa " + S[fe] + "-kieli", tt = xe ? D : w;
        re += '<rect class="fret-target" role="button" tabindex="0" data-string="' + fe + '" data-fret="' + xe + '" data-midi="' + (ue + xe) + '" aria-label="' + Oe + '" x="' + ($(xe) - tt / 2) + '" y="' + (A(fe) - P / 2) + '" width="' + tt + '" height="' + P + '" fill="transparent"/>';
      }
    }), re += "</g>"), (Be ?? []).forEach(({ string: ue, fret: fe, label: xe, kind: Oe }) => {
      re += '<g class="octave-note octave-' + Oe + '">', re += '<circle cx="' + $(fe) + '" cy="' + A(ue) + '" r="' + V + '"/>', re += '<text x="' + $(fe) + '" y="' + (A(ue) + 3.5) + '" font-size="' + (xe.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + xe + "</text>", re += "</g>";
    }), we && (re += '<g class="grip-notes">'), (Be ? [] : u).forEach((ue, fe) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = (ue + xe) % 12;
        if (!(Oe in Ve) || we && we[fe] !== xe || Pe && !rt.some(({ strings: Ft }) => {
          const Tn = Ft[fe];
          return Tn.length > 0 && xe >= Tn[0] && xe <= Tn.at(-1);
        })) continue;
        const tt = Ve[Oe], vt = tt.deg === "1", St = tt.added ? "#f0a13c" : vt ? "#4b2fd6" : "#6d4aff", Cn = tt.added ? "#1a1430" : "#fff";
        tt.deg === ge && (re += '<circle class="focus-note" cx="' + $(xe) + '" cy="' + A(fe) + '" r="14.5"/>');
        const nn = we ? ' data-string="' + (fe + 1) + '" data-fret="' + xe + '" data-degree="' + tt.deg + '"' : "";
        re += "<circle" + nn + ' cx="' + $(xe) + '" cy="' + A(fe) + '" r="' + V + '" fill="' + St + '" stroke="' + (vt ? "#fff" : "#1a1430") + '" stroke-width="' + (vt ? 2.5 : 1) + '"/>', re += '<text x="' + $(xe) + '" y="' + (A(fe) + 3.5) + '" font-size="' + (tt.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Cn + '" text-anchor="middle">' + tt.deg + "</text>";
      }
    }), we && (re += "</g>"), Tt && nt.forEach((ue, fe) => {
      if (!ue) return;
      const xe = $(Fe), Oe = A(fe);
      re += '<g class="muted-mark grip-mute" data-string="' + (fe + 1) + '" data-fret="' + Fe + '">', re += '<circle cx="' + xe + '" cy="' + Oe + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', re += '<text x="' + xe + '" y="' + (Oe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', re += "</g>";
    }), re += "</svg>", re;
  }
  return {
    neckStyle: T,
    neckSurface: W,
    STRING_NAMES: k,
    CHROM: s,
    OPEN_PITCHES: u,
    PENT_MAJ: g,
    SCALES: j,
    noteName: me,
    scaleNotes: Te,
    scaleTriads: C,
    triadGrips: x,
    chordGrip: _e,
    renderChordDiagram: H,
    selectionFromURL: ie,
    selectionHref: be,
    renderBoard: De,
    BOX_FRETS: h,
    supportsThreeNoteBoxes: de,
    syncBoxSystem: ce,
    fingeringBoxes: Q,
    boxOptions: J,
    revealPositions: le
  };
})();
globalThis.MusicMapFretboard = Tp;
function Nl(s) {
  return 440 * Math.pow(2, (s - 69) / 12);
}
function Mp(s) {
  return 69 + 12 * Math.log2(s / 440);
}
function bp(s) {
  const i = Mp(s), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ke = globalThis.MusicMapFretboard, Je = (s) => (s % 12 + 12) % 12, _p = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Pp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (s, i = !1, o = !1) => (i ? Pp : _p)[Je(s)] + (o ? Math.floor(s / 12) - 1 : ""), ui = (s) => Ke.CHROM[Je(s)], sr = (s, i, o) => Ke.noteName(Je(s), i, o);
function Ap(s, i) {
  const o = Math.floor(s / 12) - 1;
  return i[0] === "B" && Je(s) < 2 ? o - 1 : i[0] === "C" && Je(s) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], au = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Vh = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], Lp = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], bi = (s) => s === 0 ? "vapaa kieli" : `${s}. nauha`, We = (s, i) => ({ string: s, fret: i, midi: Ke.OPEN_PITCHES[s] + i });
function ds(s, i, o) {
  return [...s].sort((u, d) => u - d).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (d, h) => We(u, i + h)));
}
const qe = (s) => `${s.string}:${s.fret}`, Mi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Kh = (s, i) => i === "maj" ? `${ui(s)}-duurisointu` : i === "min" ? `${ui(s)}-mollisointu` : `${ui(s)}7-sointu`, rr = [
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
function Uh(s, i) {
  const o = Wd[i] ?? Wd.E, u = Je(s - o.root);
  return o.frets.flatMap((d, h) => d === null ? [] : [We(h, d + u)]);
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
}, $a = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, oi = (s, i, o, u) => typeof s == "number" && Number.isFinite(s) ? Math.max(i, Math.min(o, s)) : u, En = (s, i, o) => i.includes(s) ? s : o;
function Aa(s) {
  const i = { ...Na };
  i.mode = En(s.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(s.strings) ? [...new Set(s.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, u) => o - u) : i.strings, i.strings.length || (i.strings = [...Na.strings]), i.min = Math.round(oi(s.min, 0, 24, i.min)), i.max = Math.round(oi(s.max, i.min, 24, Math.max(i.min, i.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof s[o] == "boolean" && (i[o] = s[o]);
  return i.check = En(s.check, ["class", "pitch"], i.check), i.input = En(s.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(s.rounds) ? s.rounds : i.rounds, i.root = Math.round(oi(s.root, 0, 11, i.root)), i.scale = typeof s.scale == "string" && Object.hasOwn(Ke.SCALES, s.scale) ? s.scale : i.scale, i.box = Math.round(oi(s.box, 0, 5, i.box)), i.order = En(s.order, ["random", "up", "down"], i.order), i.chord = En(s.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = En(s.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = En(s.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(s.intervals) ? [...new Set(s.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, u) => o - u) : i.intervals, i.intervals.length || (i.intervals = [...Na.intervals]), i.direction = En(s.direction, ["up", "down", "both"], i.direction), i.hints = En(s.hints, ["off", "always", "fade"], i.hints), i.activity = En(s.activity, ["play", "degree"], i.activity), i.minRms = oi(s.minRms, 1e-3, 0.15, i.minRms), i.clarity = oi(s.clarity, 0.85, 0.99, i.clarity), i.stability = oi(s.stability, 120, 800, i.stability), i.cents = oi(s.cents, 10, 45, i.cents), i.device = typeof s.device == "string" ? s.device.slice(0, 256) : "", i;
}
function Rp(s, i) {
  const o = new URLSearchParams(s), u = { ...i };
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
function Op(s) {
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
const _i = (s) => s.mode === "ear-note" ? "note" : ["scale", "chord"].includes(s.mode) && s.activity === "degree" ? "degree" : s.input, Fn = (s) => s.mode === "scale" && s.order !== "random", Hh = (s) => ["note", "degree"].includes(_i(s)) ? "class" : Fn(s) ? "pitch" : s.check, Sa = (s) => _i(s) === "mic", Gd = "musiikin-kartta:harjoittelu", Wh = 3, zl = () => ({ version: Wh, settings: { ...Na }, stats: {}, recent: [], sessions: [] }), Gh = (s) => `${s.input}:${s.check}:${s.hint ? "guided" : "solo"}:${s.item}`, yn = (s) => typeof s == "number" && Number.isFinite(s) && s >= 0;
function $p(s) {
  return !!s && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => yn(s[i])) && s.correct <= s.attempts && (s.errors === void 0 || yn(s.errors)) && (s.ema === void 0 || yn(s.ema) && s.ema <= 1) && (s.emaMs === void 0 || yn(s.emaMs));
}
function Ip(s) {
  return !!s && typeof s.id == "string" && yn(s.count) && yn(s.first) && s.first <= s.count && yn(s.ms) && yn(s.at) && (s.solo === void 0 || yn(s.solo) && s.solo <= s.count) && (s.soloFirst === void 0 || yn(s.soloFirst) && s.soloFirst <= (s.solo ?? s.count));
}
function Qd(s) {
  if (!s) return zl();
  const i = JSON.parse(s);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((f) => !$p(f))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((f) => !f || typeof f.id != "string" || !yn(f.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((f) => !Ip(f)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = Aa(i.settings ?? {}), d = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  d && (u.hints = "off");
  const h = {
    version: Wh,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([f, m]) => [f, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (d || i.notice === "hints-default") && (h.notice = "hints-default"), h;
}
const Yd = 2500, Fp = 8e3, Jd = 0.3, ar = (s) => s.ema ?? s.correct / s.attempts, or = (s) => s.emaMs ?? s.totalMs / s.attempts;
function ou(s) {
  if (!s?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (or(s) - Yd) / (Fp - Yd)));
  return ar(s) * 0.65 + i * 0.35;
}
function Dp(s) {
  return !s || s.attempts < 3 ? 3 : 0.25 + (1 - ou(s)) * 3;
}
class Xd {
  constructor(i) {
    this.storage = i;
    try {
      this.data = Qd(i?.getItem(Gd) ?? null);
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
        this.storage.setItem(Gd, JSON.stringify(this.data)), this.warning = "";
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
    const o = Gh(i), u = this.data.stats[o] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, d = Number(i.first), h = {
      attempts: u.attempts + 1,
      correct: u.correct + d,
      errors: u.errors + i.errors,
      totalMs: u.totalMs + i.ms,
      lastSeen: i.at,
      ema: u.attempts ? ar(u) + Jd * (d - ar(u)) : d,
      emaMs: u.attempts ? or(u) + Jd * (i.ms - or(u)) : i.ms
    };
    Object.defineProperty(this.data.stats, o, { value: h, writable: !0, configurable: !0, enumerable: !0 }), this.data.recent = [...this.data.recent, i].slice(-500), this.save();
  }
  session(i) {
    this.data.sessions = [...this.data.sessions.filter((o) => o.id !== i.id), i].slice(-200), this.save();
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(i) {
    if (!i.trim()) throw new Error("Tyhjä tiedosto");
    const o = Qd(i);
    this.data = o, this.writable = !0, this.warning = "", this.save();
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    this.data = { ...zl(), settings: this.data.settings }, this.writable = !0, this.save();
  }
}
const Bp = 4e3, Zd = 12, zp = 1500;
function Vp(s, i) {
  const o = s.left + s.stickyLeft, u = s.right;
  let d = 0;
  if (i.left < o ? d = i.left - o - Zd : i.right > u && (d = i.right - u + Zd), d === 0) return null;
  const h = Math.max(0, Math.min(s.maxScroll, s.scrollLeft + d));
  return Math.abs(h - s.scrollLeft) < 1 ? null : h;
}
function Kp(s, i) {
  return i.right <= s.left + s.stickyLeft || i.left >= s.right;
}
function Qh(s, i, o, { stickySelector: u, enabled: d = !0, playback: h } = {}) {
  const f = b.useRef(0), m = b.useRef(!1), k = b.useRef(""), S = b.useRef(0), v = b.useRef(h);
  b.useEffect(() => {
    const g = s.current;
    if (!g || !d) return;
    const j = () => {
      f.current = Date.now() + Bp;
    }, T = () => {
      m.current = !0, j();
    }, _ = () => {
      m.current && (m.current = !1, j());
    }, w = (E) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(E.key) && j();
    };
    return g.addEventListener("pointerdown", T, { passive: !0 }), g.addEventListener("touchstart", T, { passive: !0 }), g.addEventListener("wheel", j, { passive: !0 }), g.addEventListener("keydown", w), window.addEventListener("pointerup", _, { passive: !0 }), window.addEventListener("pointercancel", _, { passive: !0 }), window.addEventListener("touchend", _, { passive: !0 }), window.addEventListener("touchcancel", _, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", T), g.removeEventListener("touchstart", T), g.removeEventListener("wheel", j), g.removeEventListener("keydown", w), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("touchend", _), window.removeEventListener("touchcancel", _);
    };
  }, [s, d]), b.useLayoutEffect(() => {
    const g = h !== void 0 && !!h && h !== v.current;
    v.current = h, g && !m.current && (f.current = 0);
  }, [h]), b.useLayoutEffect(() => {
    h === void 0 && k.current === "" && o !== "" && Date.now() - S.current > zp && !m.current && (f.current = 0), k.current !== "" && o === "" && (S.current = Date.now()), k.current = o;
    const g = s.current;
    if (!g || !d || !o || m.current || Date.now() < f.current) return;
    const j = g.querySelector(i);
    if (!j || u && j.closest(u)) return;
    const T = g.getBoundingClientRect(), _ = j.getBoundingClientRect(), w = u ? g.querySelector(u) : null, E = w && getComputedStyle(w).position === "sticky" ? w.getBoundingClientRect().width : 0, D = {
      left: T.left,
      right: T.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: E
    }, P = Vp(D, _);
    if (P === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Kp(D, _);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: P, behavior: B ? "auto" : "smooth" }) : g.scrollLeft = P;
  }, [s, i, o, u, d, h]);
}
const Up = new Set(Ke.neckStyle.markers), Hp = Ke.STRING_NAMES;
function Vl({ string: s }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      s + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: Hp[s] })
    ] }),
    s === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : s === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Yh = (s) => ({ "--string-thickness": 1.25 + s * 0.45 + "px" }), Wp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Jh({ min: s, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - s + 1 }, (o, u) => {
      const d = s + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Up.has(d) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function ci({ area: s, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: d, caption: h = "Otelauta", follow: f = "hints", playback: m }) {
  const { strings: k, min: S, max: v } = s, g = Math.max(1, S), j = Math.max(0, v - g + 1), T = b.useMemo(() => {
    if (!j) return "";
    const A = 46, K = Ke.neckStyle.rail + (g - 1) * A, W = Ke.neckSurface({ count: v, cell: A, row: A, firstY: A / 2 }), me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${K} 0 ${j * A} ${6 * A}" preserveAspectRatio="none">${W}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(me)}")`;
  }, [g, j, v]), _ = { "--cols": j, "--neck-surface": T }, [w, E] = b.useState({ string: Math.min(...k), fret: S }), D = b.useRef(null), P = new Map(i.map((A) => [qe(A), A])), V = i.map((A) => `${qe(A)}${A.kind}`).join(",");
  b.useEffect(() => {
    if (f !== "hints") return;
    const A = D.current, K = A?.querySelector(".target, .anchor");
    A && K && !K.matches("th.open-fret") && (A.scrollLeft += K.getBoundingClientRect().left - A.getBoundingClientRect().left - A.clientWidth / 2 + K.clientWidth / 2);
  }, [V, f]), b.useEffect(() => {
    f === "playing" && D.current && (D.current.scrollLeft = 0);
  }, [f, S, v]);
  const B = i.find((A) => A.kind === "playing");
  Qh(D, ".playing", B ? qe(B) : "", { stickySelector: "tbody th", enabled: f === "playing", playback: m });
  const [z, Z] = b.useState({ left: !1, right: !1 });
  b.useEffect(() => {
    const A = D.current;
    if (!A) return;
    const K = () => {
      const me = A.scrollLeft > 2, Te = A.scrollLeft + A.clientWidth < A.scrollWidth - 2;
      Z((X) => X.left === me && X.right === Te ? X : { left: me, right: Te });
    };
    K(), A.addEventListener("scroll", K, { passive: !0 });
    const W = typeof ResizeObserver > "u" ? null : new ResizeObserver(K);
    return W?.observe(A), () => {
      A.removeEventListener("scroll", K), W?.disconnect();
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
    /* @__PURE__ */ a.jsx("div", { ref: D, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: _, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        h,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(Jh, { min: g, max: v }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((A, K) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(K) ? "" : "unused", style: Yh(K), children: [
        S > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${tn[K]}${o.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(Vl, { string: K }),
          o.includes(K) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        ds([K], S, v).map((W) => {
          const me = P.get(qe(W)), Te = `${tn[K]}-kieli, ${bi(W.fret)}`, X = W.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(X, { scope: W.fret === 0 ? "row" : void 0, className: `${W.fret === 0 ? "open-fret " : ""}${me ? me.kind === "answer" ? "target" : me.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": K,
              "data-fret": W.fret,
              tabIndex: $.string === K && $.fret === W.fret ? 0 : -1,
              onFocus: () => E(W),
              onKeyDown: (se) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(se.key)) return;
                se.preventDefault();
                const U = [...k].sort((le, J) => le - J), de = U.indexOf(K), ce = se.key === "ArrowUp" ? U[Math.max(0, de - 1)] : se.key === "ArrowDown" ? U[Math.min(U.length - 1, de + 1)] : K, Q = se.key === "Home" ? S : se.key === "End" ? v : Math.max(S, Math.min(v, W.fret + (se.key === "ArrowRight" ? 1 : se.key === "ArrowLeft" ? -1 : 0)));
                se.currentTarget.closest("table")?.querySelector(`button[data-string="${ce}"][data-fret="${Q}"]`)?.focus();
              },
              disabled: u || !k.includes(K),
              "aria-label": Te + (me ? `, ${Wp[me.kind]}${me.label ? " " + me.label : ""}` : ""),
              onClick: () => d?.(W),
              children: [
                W.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(Vl, { string: K }),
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
function Gp({ area: s, stats: i, input: o, check: u, flats: d }) {
  const { strings: h, min: f, max: m } = s, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - f + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(Jh, { min: f, max: m }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((S, v) => /* @__PURE__ */ a.jsxs("tr", { className: h.includes(v) ? "" : "unused", style: Yh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${tn[v]}`, children: /* @__PURE__ */ a.jsx(Vl, { string: v }) }),
      ds([v], f, m).map((g) => {
        const j = Object.hasOwn(i, k + qe(g)) ? i[k + qe(g)] : void 0, T = ou(j), _ = T === null ? "unseen" : j.attempts < 3 ? "few" : T >= 0.8 ? "strong" : T >= 0.5 ? "growing" : "weak", w = `${tn[v]}-kieli, ${bi(g.fret)}, ${ze(g.midi, d)}`, E = j ? `${Math.round(T * 100)} %, ${j.correct}/${j.attempts} heti oikein, viime aikoina ${Math.round(ar(j) * 100)} % ja ${(or(j) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${_}`, title: `${w}: ${E}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: T === null ? "·" : j.attempts < 3 ? "?" : Math.round(T * 100) }),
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
const Qp = (s) => s.mode === "scale" || s.mode === "chord" || s.mode === "caged", Ia = (s) => s.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[s.scale]) : Mi[s.mode === "caged" ? "maj" : s.chord].tones, Xh = (s) => Ke.fingeringBoxes(s.root, Ke.SCALES[s.scale], "pentatonic", [s.box])[0].positions[0];
function Pi(s) {
  if (s.mode === "caged") {
    const i = Uh(s.root, s.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (s.mode === "scale" && s.box) {
    const i = Xh(s);
    return { strings: s.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: s.strings, min: s.min, max: s.max, fixed: "" };
}
function Yp(s) {
  const i = Pi(s);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function ur(s) {
  const i = Pi(s), o = ds(i.strings, i.min, i.max);
  if (s.mode === "notes" || s.mode === "ear-note" || s.mode === "repeat")
    return o.filter((h) => s.accidentals || ![1, 3, 6, 8, 10].includes(Je(h.midi)));
  if (s.mode === "caged") {
    const h = new Set(Uh(s.root, s.shape).map(qe));
    return o.filter((f) => h.has(qe(f)));
  }
  if (s.mode === "interval") return o;
  const u = o.filter((h) => Ia(s).some(([f]) => Je(h.midi - s.root) === f));
  if (s.mode !== "scale" || !s.box) return u;
  const d = Xh(s);
  return u.filter((h) => {
    const f = d.strings[h.string];
    return f.length > 0 && h.fret >= f[0] && h.fret <= f.at(-1);
  });
}
function Zh(s, i) {
  return (s.direction === "both" ? ["up", "down"] : [s.direction]).flatMap((u) => s.intervals.map((d) => ({
    iv: d,
    direction: u,
    pairs: i.flatMap((h) => i.filter((f) => f.midi === h.midi + (u === "down" ? -d : d)).map((f) => ({ reference: h, target: f })))
  }))).filter((u) => u.pairs.length);
}
function Jp(s) {
  const i = Ia(s);
  return s.mode !== "chord" || s.chordTone === "random" ? [] : s.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(s.chordTone));
}
function Kl(s) {
  const i = ur(s), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return s.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${s.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : s.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : s.mode !== "interval" && !s.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = Jp(s).filter(([d]) => !i.some((h) => Je(h.midi - s.root) === d));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, d]) => d + ". aste").join(" ja ")}. ${o}` : s.mode === "interval" && !Zh(s, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Fn(s) && new Set(i.map((d) => d.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function Xp(s, i) {
  const o = [...new Map([...i].sort((u, d) => u.midi - d.midi || u.string - d.string).map((u) => [u.midi, u])).values()];
  return s.order === "down" ? o.reverse() : o;
}
function qh(s) {
  return Fn(s) ? new Set(ur(s).map((i) => i.midi)).size : s.rounds;
}
function Zp(s, i) {
  return s.hints === "always" ? 2 : s.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function ns(s, i, o = Math.random) {
  if (!s.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((f, m) => f + m, 0), d = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return s[Math.floor(d * s.length)];
  let h = d * u;
  for (let f = 0; f < s.length; f++)
    if (h -= i[f], h < 0) return s[f];
  return s.at(-1);
}
const qd = (s, i) => s.mode === "caged" ? `caged:${s.root}:${s.shape}:${i}` : s.mode === "chord" ? `chord:${s.root}:${s.chord}:${i}:${s.activity}` : `scale:${s.root}:${s.scale}:${i}:${s.activity}`;
function Ti(s, i) {
  const o = s.filter((u) => !i(u));
  return o.length ? o : s;
}
function qp(s, i, o = {}, u, d = Math.random) {
  const h = Kl(s);
  if (h) throw new Error(h);
  const f = Hh(s), m = _i(s), k = f === "pitch", S = ($) => s.weak ? Dp(o[Gh({ input: m, check: f, hint: !1, item: $ })]) : 1, v = ($) => ns($, $.map(() => 1), d), g = ur(s), j = { check: f, sound: [], choices: "position" };
  if (s.mode === "notes") {
    const $ = Ti(g, (W) => !!u && qe(W) === qe(u.position)), A = ns($, $.map((W) => S(`notes:${qe(W)}`)), d), K = ze(A.midi, s.flats, k);
    return {
      ...j,
      position: A,
      midi: A.midi,
      name: K,
      item: `notes:${qe(A)}`,
      prompt: `Etsi ${K} ${au[A.string]}.`
    };
  }
  if (s.mode === "ear-note") {
    const $ = (me) => `ear-note:${Je(me.midi)}${s.reference ? ":ref" : ""}`, A = Ti(g, (me) => !!u && Je(me.midi) === Je(u.midi)), K = ns(A, A.map((me) => S($(me))), d), W = s.reference ? 57 + 12 * Math.round((K.midi - 57) / 12) : void 0;
    return {
      ...j,
      position: K,
      midi: K.midi,
      name: ze(K.midi, s.flats),
      item: $(K),
      choices: "note",
      reference: W,
      sound: W === void 0 ? [K.midi] : [W, K.midi],
      prompt: s.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (s.mode === "repeat") {
    const $ = Ti(g, (K) => !!u && K.midi === u.midi), A = ns($, $.map((K) => S(`repeat:${K.midi}`)), d);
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
    const $ = Ti(Zh(s, g), (W) => u?.interval === W.iv && u?.direction === W.direction), A = ns($, $.map((W) => S(`interval:${W.iv}:${W.direction}`)), d), K = v(Ti(A.pairs, (W) => u?.reference === W.reference.midi));
    return {
      ...j,
      position: K.target,
      midi: K.target.midi,
      name: ze(K.target.midi, s.flats, !0),
      item: `interval:${A.iv}:${A.direction}`,
      interval: A.iv,
      direction: A.direction,
      reference: K.reference.midi,
      sound: [K.reference.midi, K.target.midi],
      prompt: `Kuulet ${A.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${ze(K.reference.midi, s.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const T = Ia(s);
  let _, w = 0;
  if (Fn(s)) {
    const $ = Xp(s, g);
    w = $.length, _ = $[i % $.length];
  } else {
    const $ = T.filter(([W]) => g.some((me) => Je(me.midi - s.root) === W)), A = s.mode === "chord" && s.chordTone !== "random" ? s.chordTone === "build" ? [T[i % T.length]] : T.filter(([, W]) => W.endsWith(s.chordTone)) : Ti($, ([W]) => u?.interval === W), [K] = ns(A, A.map(([W]) => S(qd(s, W))), d);
    _ = v(Ti(g.filter((W) => Je(W.midi - s.root) === K), (W) => !!u && qe(W) === qe(u.position)));
  }
  const E = Je(_.midi - s.root), D = T.find(([$]) => $ === E)[1], P = sr(s.root, E, D), V = k ? P + Ap(_.midi, P) : P, B = s.mode === "scale" ? `${ui(s.root)}-${Ke.SCALES[s.scale].name}${s.box ? `, boksi ${s.box}` : ""}` : s.mode === "caged" ? `${ui(s.root)}-duurisointu, ${s.shape}-muoto` : Kh(s.root, s.chord), z = s.mode !== "caged" && s.activity === "degree", Z = z ? `${B}: mikä aste on ${P}?` : w ? `${B} ${s.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % w + 1}/${w}: ${D}. aste (${V}).` : `${B}: etsi ${D}. aste${k ? ` (${V})` : ""}.`;
  return {
    ...j,
    position: _,
    midi: _.midi,
    name: V,
    item: qd(s, E),
    prompt: Z,
    degree: D,
    interval: E,
    choices: z ? "degree" : "position"
  };
}
function Ul(s, i, o) {
  return Number.isInteger(i) && (o === "class" ? Je(s) === Je(i) : s === i);
}
function ef(s, i, o) {
  return Ul(i.midi, o.midi, i.check) ? s.mode === "notes" ? o.string === i.position.string : Qp(s) ? ur(s).some((u) => qe(u) === qe(o)) : !0 : !1;
}
function ev(s, i) {
  const o = Pi(s);
  return ds(o.strings, o.min, o.max).filter((u) => ef(s, i, u));
}
const At = (s, i, o) => ({ ...s, label: i, kind: o }), tv = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function nv(s, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, d = Pi(s), h = ds(d.strings, d.min, d.max), f = ev(s, i);
  if (s.mode === "notes") {
    if (u) return { marks: f.map((D) => At(D, i.name, "answer")), text: `${i.name} on ${Vh[i.position.string]}: ${bi(i.position.fret)}.` };
    const w = h.find((D) => D.string === i.position.string), E = ze(w.midi, s.flats);
    return {
      marks: [At(w, E, "anchor")],
      text: `Apupiste: ${Lp[w.string]} ${w.fret === 0 ? "vapaa sävel" : w.fret + ". nauhan sävel"} on ${E}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (s.mode === "ear-note")
    return u ? { marks: [At(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [At(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${bi(i.position.fret)}.` };
  if (s.mode === "repeat")
    return u ? { marks: f.map((w) => At(w, ze(w.midi, s.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${au[i.position.string]}.` };
  if (s.mode === "interval") {
    const w = ze(i.reference, s.flats, !0), E = h.filter((D) => D.midi === i.reference).map((D) => At(D, w, "anchor"));
    return u ? {
      marks: [...E, ...f.map((D) => At(D, ze(D.midi, s.flats, !0), "answer"))],
      text: `${tv(rr[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${w} → ${i.name}.`
    } : { marks: E, text: `Alkusävel ${w} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = ur(s), k = Ia(s), S = (w) => k.find(([E]) => E === Je(w.midi - s.root))?.[1] ?? "", v = sr(s.root, i.interval, i.degree), g = m.filter((w) => Je(w.midi - s.root) === 0), j = (w) => f.some((E) => qe(E) === qe(w)), T = `${i.degree}. aste on ${v}.`;
  if (s.mode === "caged")
    return u ? { marks: m.map((w) => At(w, S(w), j(w) ? "answer" : "shape")), text: T } : { marks: m.map((w) => At(w, "", "shape")), text: `${s.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const _ = s.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const w = m.filter((E) => Je(E.midi) === Je(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : g).map((E) => At(E, "1", "anchor")), ...w.map((E) => At(E, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: w.map((E) => At(E, v, "shape")), text: `Katso ${_} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((E) => At(E, "1", "anchor")), ...w.map((E) => At(E, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...g.filter((w) => !j(w)).map((w) => At(w, "1", "anchor")), ...f.map((w) => At(w, i.degree, "answer"))], text: T } : i.interval === 0 ? { marks: [], text: `1. aste on ${_} perussävel ${ui(s.root)}.` } : { marks: g.map((w) => At(w, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class iv {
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
      this.question = qp(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = Zp(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
function Hl(s) {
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
const Wl = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], rs = (s) => Wl.find(([i]) => i === s)?.[1] ?? s;
function Vt({ label: s, children: i }) {
  const o = b.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: s }),
    b.cloneElement(i, { id: o })
  ] });
}
function eh({ legend: s, name: i, value: o, options: u, onChange: d, disabled: h }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: h, children: [
    /* @__PURE__ */ a.jsx("legend", { children: s }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: u.map((f) => /* @__PURE__ */ a.jsxs("label", { className: f.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: i, value: f.value, checked: f.value === o, onChange: () => d(f.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: f.title }),
        /* @__PURE__ */ a.jsx("small", { children: f.summary })
      ] })
    ] }, f.value)) })
  ] });
}
function th(s) {
  const i = Pi(s), o = qh(s), u = _i(s), d = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", h = i.fixed === "shape" ? `${s.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${s.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, f = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${$a[s.hints].title} · ${d} · ${Fn(s) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${h}${f}`;
}
function nh({ s, change: i, locked: o, problem: u }) {
  const d = b.useId(), h = (v, g) => i({ ...s, [v]: g }), f = Pi(s), m = _i(s) === "note" || _i(s) === "degree", k = ["scale", "chord", "caged"].includes(s.mode), S = ["notes", "ear-note", "repeat"].includes(s.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Vt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: s.mode, onChange: (v) => h("mode", v.target.value), children: Wl.map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: Wl.find(([v]) => v === s.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Vt, { label: s.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: s.root, onChange: (v) => h("root", Number(v.target.value)), children: Ke.CHROM.map((v, g) => /* @__PURE__ */ a.jsx("option", { value: g, children: v }, v)) }) }),
      s.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Vt, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: s.scale, onChange: (v) => h("scale", v.target.value), children: Object.entries(Ke.SCALES).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ a.jsxs("select", { value: s.box, onChange: (v) => h("box", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Sävelten järjestys", children: /* @__PURE__ */ a.jsxs("select", { value: s.order, onChange: (v) => h("order", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ a.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ a.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      s.mode === "chord" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Vt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: s.chord, onChange: (v) => h("chord", v.target.value), children: Object.entries(Mi).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ a.jsxs("select", { value: s.chordTone, onChange: (v) => h("chordTone", v.target.value), children: [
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
      s.mode === "caged" ? /* @__PURE__ */ a.jsx(Vt, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ a.jsx("select", { value: s.shape, onChange: (v) => h("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ a.jsx(Vt, { label: "Tehtävä", children: /* @__PURE__ */ a.jsxs("select", { value: s.activity, onChange: (v) => h("activity", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ a.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    s.mode === "interval" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ a.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.intervals.includes(v), onChange: (g) => h("intervals", g.target.checked ? [...s.intervals, v] : s.intervals.filter((j) => j !== v)) }),
        rr[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Vt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: s.direction, onChange: (v) => h("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      eh,
      {
        legend: "Harjoittelutapa",
        name: `${d}-way`,
        value: s.hints,
        onChange: (v) => h("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...$a[v] }))
      }
    ),
    m ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(eh, { legend: "Vastaustapa", name: `${d}-input`, value: s.input, onChange: (v) => h("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Vt, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: s.rounds, disabled: Fn(s), onChange: (v) => h("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ a.jsx(Vt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Fn(s) ? "pitch" : s.check, disabled: Fn(s), onChange: (v) => h("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(s.flats), onChange: (v) => h("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Fn(s) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      f.fixed ? /* @__PURE__ */ a.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        f.fixed === "shape" ? `${s.shape}-muoto` : `Boksi ${s.box}`,
        " määrää harjoitusalueen: nauhat ",
        f.min,
        "–",
        f.max,
        "."
      ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((v) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": s.min === 0 && s.max === v, onClick: () => i({ ...s, min: 0, max: v }), children: [
          "Nauhat 0–",
          v,
          v === 24 ? " · koko otelauta" : ""
        ] }, v)) }),
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsx(Vt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: s.min, onChange: (v) => h("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Vt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: s.min, max: "24", value: s.max, onChange: (v) => h("max", Number(v.target.value)) }) })
        ] })
      ] }),
      f.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: tn.map((v, g) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.strings.includes(g), onChange: (j) => h("strings", j.target.checked ? [...s.strings, g] : s.strings.filter((T) => T !== g)) }),
          g + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        S && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.accidentals, onChange: (v) => h("accidentals", v.target.checked) }),
          " Myös ylennetyt ja alennetut sävelet"
        ] }),
        s.mode === "ear-note" && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.reference, onChange: (v) => h("reference", v.target.checked) }),
          " Soita ensin vertailusävel A"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.weak, onChange: (v) => h("weak", v.target.checked) }),
          " Kysy useammin heikkoja ja vähän harjoiteltuja kohteita"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: s.advance, onChange: (v) => h("advance", v.target.checked) }),
          " Siirry oikean vastauksen jälkeen itse seuraavaan kysymykseen"
        ] })
      ] })
    ] }),
    u && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: u })
  ] });
}
const ih = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function sv(s) {
  return s && Object.hasOwn(ih, s) ? ih[s] : null;
}
const rv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function av({ onSelect: s }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: rv.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => s(i.id), children: [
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
function ov({ onBack: s, onNotes: i }) {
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
const lv = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, Gl = 100, tf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function lu(s) {
  if (s === null || s.trim() === "") return Gl;
  const i = Number(s);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : Gl;
}
function uv() {
  try {
    return lu(localStorage.getItem(tf));
  } catch {
    return Gl;
  }
}
function cv(s) {
  try {
    localStorage.setItem(tf, String(lu(String(s))));
  } catch {
  }
}
function Cl(s, i, o = !0) {
  return o ? lv[s] * lu(String(i)) / 100 : 0;
}
function nf(s = () => new Audio()) {
  try {
    const i = s();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const sf = 0.12, dv = 2e3, rf = 3, sh = 1e-3, hv = sf, rh = 1500, fv = 4e3;
function af(s) {
  return s.readyState >= rf && !s.seeking;
}
function of(s) {
  return s.every(af);
}
function mv(s) {
  let i = 0;
  for (const o of s)
    if (!af(o))
      try {
        const u = o.play();
        o.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function pv(s, i, o, u = {
  set: (d, h) => setTimeout(d, h),
  clear: (d) => clearTimeout(d)
}) {
  return new Promise((d) => {
    const h = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let f = !1, m = null;
    const k = u.set(() => S("aikakatkaisu"), i);
    function S(j) {
      if (!f) {
        f = !0, u.clear(k), m !== null && u.clear(m);
        for (const T of s) for (const _ of h) T.removeEventListener(_, v);
        d(j);
      }
    }
    function v() {
      o() ? S("ohitettu") : s.some((j) => j.error) ? S("virhe") : of(s) && S("valmis");
    }
    const g = () => {
      v(), f || (m = u.set(g, 50));
    };
    for (const j of s) for (const T of h) j.addEventListener(T, v);
    v(), f || (m = u.set(g, 50));
  });
}
function vv(s, i = !1) {
  return i ? !0 : s.atLoopBoundary || s.drift <= sf || s.seeking || s.readyState < rf ? !1 : s.msSinceLastFix >= dv;
}
const kv = 1.5, yv = 0.4, gv = 0.5;
let Ql = null, xv = null;
function jv(s) {
  return Ql !== null ? Ql : (xv ??= nf()) ? 0 : yv;
}
class lf {
  constructor(i = jv()) {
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
    if (!vv({
      drift: m,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: S === void 0 ? 1 / 0 : d - S
    }, u)) return !1;
    const v = !i.paused;
    !u && v && S !== void 0 && (this.latency = Math.min(kv, Math.max(0, this.latency - gv * f)), Ql = this.latency);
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
function Sv(s = globalThis.navigator) {
  return s ? /iPhone|iPad|iPod/.test(s.userAgent) || s.platform === "MacIntel" && s.maxTouchPoints > 1 : !1;
}
function wv(s = Sv(), i = () => nf()) {
  return s ? "webaudio" : i() ? "element" : "webaudio";
}
function Ev(s = globalThis.navigator) {
  const i = s?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const Nv = () => {
  const s = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!s) throw new Error("Web Audio API puuttuu");
  return new s();
};
class Cv {
  constructor(i = Nv, o = globalThis.navigator) {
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
        Ev(this.nav);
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
const Tv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Mv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function ah(s) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const i = Math.floor(s);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function uf() {
  const s = b.useRef(null), i = b.useRef(null), [o, u] = b.useState(!1), [d, h] = b.useState(!1), [f, m] = b.useState(!1), [k, S] = b.useState(0), [v, g] = b.useState(0), [j, T] = b.useState(""), _ = b.useRef(new lf());
  function w(B = !1) {
    const z = s.current, Z = i.current;
    !z || !Z || !Number.isFinite(z.currentTime) || _.current.align(z, Z, B);
  }
  function E() {
    s.current?.pause(), i.current?.pause(), u(!1);
  }
  async function D() {
    const B = s.current, z = i.current;
    if (!(!B || !z)) {
      if (o) {
        E();
        return;
      }
      T(""), z.muted = !d, z.volume = 0.55, B.volume = 0.75, w(!0);
      try {
        await Promise.all(d ? [B.play(), z.play()] : [B.play()]), w(), u(!0);
      } catch {
        E(), T("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function P(B) {
    const z = s.current, Z = i.current;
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
    const z = s.current, Z = i.current;
    if (h(B), !!Z) {
      if (Z.muted = !B, !B) {
        Z.pause();
        return;
      }
      !z || !o || (w(!0), Z.play().catch(() => T("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return b.useEffect(() => {
    const B = () => {
      document.hidden && (s.current?.pause(), i.current?.pause(), u(!1));
    };
    return document.addEventListener("visibilitychange", B), () => {
      document.removeEventListener("visibilitychange", B), s.current?.pause(), i.current?.pause();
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
          onChange: (B) => P(Number(B.target.value))
        }
      ),
      /* @__PURE__ */ a.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        ah(k),
        " / ",
        ah(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: s,
        preload: "metadata",
        src: Tv,
        loop: f,
        onLoadedMetadata: (B) => g(B.currentTarget.duration),
        onTimeUpdate: (B) => {
          S(B.currentTarget.currentTime), B.currentTarget.paused || w();
        },
        onEnded: () => {
          s.current?.loop || (i.current?.pause(), u(!1), S(v));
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
        src: Mv,
        muted: !0,
        loop: f,
        onLoadedMetadata: () => {
          const B = s.current, z = i.current;
          B?.duration && z?.duration && Math.abs(B.duration - z.duration) > 0.15 && T("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => T("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    j && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: j }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const bv = 4e3;
class oh extends Error {
  name = "MicSetupError";
}
async function _v(s, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new oh("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, u = await navigator.mediaDevices.getUserMedia(o);
  let d;
  try {
    if (d = i ? i() : new AudioContext(), d.state !== "running") {
      let S;
      await Promise.race([
        d.resume(),
        new Promise((v, g) => {
          S = setTimeout(() => g(new oh("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), bv);
        })
      ]).finally(() => clearTimeout(S));
    }
    const h = d.createMediaStreamSource(u), f = d, m = u.getAudioTracks?.()[0] ?? u.getTracks()[0], k = m?.getSettings?.() ?? {};
    return {
      context: d,
      source: h,
      stream: u,
      label: m?.label ?? "",
      deviceId: k.deviceId ?? "",
      channelCount: k.channelCount ?? 1,
      stop: () => {
        u.getTracks().forEach((S) => S.stop()), h.disconnect(), i || f.close().catch(() => {
        });
      }
    };
  } catch (h) {
    throw u.getTracks().forEach((f) => f.stop()), i || await d?.close().catch(() => {
    }), h;
  }
}
async function Pv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Tl, lh;
function Av() {
  if (lh) return Tl;
  lh = 1;
  function s(i) {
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
  return Tl = s, s.prototype.fromComplexArray = function(o, u) {
    for (var d = u || new Array(o.length >>> 1), h = 0; h < o.length; h += 2)
      d[h >>> 1] = o[h];
    return d;
  }, s.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var u = 0; u < o.length; u++)
      o[u] = 0;
    return o;
  }, s.prototype.toComplexArray = function(o, u) {
    for (var d = u || this.createComplexArray(), h = 0; h < d.length; h += 2)
      d[h] = o[h >>> 1], d[h + 1] = 0;
    return d;
  }, s.prototype.completeSpectrum = function(o) {
    for (var u = this._csize, d = u >>> 1, h = 2; h < d; h += 2)
      o[u - h] = o[h], o[u - h + 1] = -o[h + 1];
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
    for (var d = 0; d < o.length; d++)
      o[d] /= this.size;
    this._out = null, this._data = null;
  }, s.prototype._transform4 = function() {
    var o = this._out, u = this._csize, d = this._width, h = 1 << d, f = u / h << 1, m, k, S = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < u; m += f, k++) {
        const E = S[k];
        this._singleTransform2(m, E, h);
      }
    else
      for (m = 0, k = 0; m < u; m += f, k++) {
        const E = S[k];
        this._singleTransform4(m, E, h);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      f = u / h << 1;
      var j = f >>> 2;
      for (m = 0; m < u; m += f)
        for (var T = m + j, _ = m, w = 0; _ < T; _ += 2, w += h) {
          const E = _, D = E + j, P = D + j, V = P + j, B = o[E], z = o[E + 1], Z = o[D], $ = o[D + 1], A = o[P], K = o[P + 1], W = o[V], me = o[V + 1], Te = B, X = z, se = g[w], U = v * g[w + 1], de = Z * se - $ * U, ce = Z * U + $ * se, Q = g[2 * w], le = v * g[2 * w + 1], J = A * Q - K * le, C = A * le + K * Q, x = g[3 * w], ee = v * g[3 * w + 1], ve = W * x - me * ee, _e = W * ee + me * x, H = Te + J, ie = X + C, be = Te - J, De = X - C, ne = de + ve, ae = ce + _e, oe = v * (de - ve), Se = v * (ce - _e), Pe = H + ne, ye = ie + ae, ge = H - ne, we = ie - ae, $e = be + Se, Ae = De - oe, Be = be - Se, Ge = De + oe;
          o[E] = Pe, o[E + 1] = ye, o[D] = $e, o[D + 1] = Ae, o[P] = ge, o[P + 1] = we, o[V] = Be, o[V + 1] = Ge;
        }
    }
  }, s.prototype._singleTransform2 = function(o, u, d) {
    const h = this._out, f = this._data, m = f[u], k = f[u + 1], S = f[u + d], v = f[u + d + 1], g = m + S, j = k + v, T = m - S, _ = k - v;
    h[o] = g, h[o + 1] = j, h[o + 2] = T, h[o + 3] = _;
  }, s.prototype._singleTransform4 = function(o, u, d) {
    const h = this._out, f = this._data, m = this._inv ? -1 : 1, k = d * 2, S = d * 3, v = f[u], g = f[u + 1], j = f[u + d], T = f[u + d + 1], _ = f[u + k], w = f[u + k + 1], E = f[u + S], D = f[u + S + 1], P = v + _, V = g + w, B = v - _, z = g - w, Z = j + E, $ = T + D, A = m * (j - E), K = m * (T - D), W = P + Z, me = V + $, Te = B + K, X = z - A, se = P - Z, U = V - $, de = B - K, ce = z + A;
    h[o] = W, h[o + 1] = me, h[o + 2] = Te, h[o + 3] = X, h[o + 4] = se, h[o + 5] = U, h[o + 6] = de, h[o + 7] = ce;
  }, s.prototype._realTransform4 = function() {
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
      var j = f >>> 1, T = j >>> 1, _ = T >>> 1;
      for (m = 0; m < u; m += f)
        for (var w = 0, E = 0; w <= _; w += 2, E += h) {
          var D = m + w, P = D + T, V = P + T, B = V + T, z = o[D], Z = o[D + 1], $ = o[P], A = o[P + 1], K = o[V], W = o[V + 1], me = o[B], Te = o[B + 1], X = z, se = Z, U = g[E], de = v * g[E + 1], ce = $ * U - A * de, Q = $ * de + A * U, le = g[2 * E], J = v * g[2 * E + 1], C = K * le - W * J, x = K * J + W * le, ee = g[3 * E], ve = v * g[3 * E + 1], _e = me * ee - Te * ve, H = me * ve + Te * ee, ie = X + C, be = se + x, De = X - C, ne = se - x, ae = ce + _e, oe = Q + H, Se = v * (ce - _e), Pe = v * (Q - H), ye = ie + ae, ge = be + oe, we = De + Pe, $e = ne - Se;
          if (o[D] = ye, o[D + 1] = ge, o[P] = we, o[P + 1] = $e, w === 0) {
            var Ae = ie - ae, Be = be - oe;
            o[V] = Ae, o[V + 1] = Be;
            continue;
          }
          if (w !== _) {
            var Ge = De, Fe = -ne, Xe = ie, st = -be, Lt = -v * Pe, rt = -v * Se, Ve = -v * oe, nt = -v * ae, Tt = Ge + Lt, I = Fe + rt, he = Xe + nt, re = st - Ve, ue = m + T - w, fe = m + j - w;
            o[ue] = Tt, o[ue + 1] = I, o[fe] = he, o[fe + 1] = re;
          }
        }
    }
  }, s.prototype._singleRealTransform2 = function(o, u, d) {
    const h = this._out, f = this._data, m = f[u], k = f[u + d], S = m + k, v = m - k;
    h[o] = S, h[o + 1] = 0, h[o + 2] = v, h[o + 3] = 0;
  }, s.prototype._singleRealTransform4 = function(o, u, d) {
    const h = this._out, f = this._data, m = this._inv ? -1 : 1, k = d * 2, S = d * 3, v = f[u], g = f[u + d], j = f[u + k], T = f[u + S], _ = v + j, w = v - j, E = g + T, D = m * (g - T), P = _ + E, V = w, B = -D, z = _ - E, Z = w, $ = D;
    h[o] = P, h[o + 1] = 0, h[o + 2] = V, h[o + 3] = B, h[o + 4] = z, h[o + 5] = 0, h[o + 6] = Z, h[o + 7] = $;
  }, Tl;
}
var Lv = Av();
const Rv = /* @__PURE__ */ kp(Lv);
class er {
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
    return new er(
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
    return new er(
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
    return new er(i, (o) => Array(o));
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
    this._inputLength = i, this._fft = new Rv(Iv(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function Ov(s) {
  const i = [];
  let o = !1, u = -1 / 0, d = -1;
  for (let h = 1; h < s.length - 1; h++)
    s[h - 1] <= 0 && s[h] > 0 ? (o = !0, d = h, u = s[h]) : s[h - 1] > 0 && s[h] <= 0 ? (o = !1, d !== -1 && i.push(d)) : o && s[h] > u && (u = s[h], d = h);
  return i;
}
function $v(s, i) {
  const [o, u, d] = [s - 1, s, s + 1], [h, f, m] = [i[o], i[u], i[d]], k = h / 2 - f + m / 2, S = -(h / 2) * (u + d) + f * (o + d) - m / 2 * (o + u), v = h * u * d / 2 - f * o * d + m * o * u / 2, g = -S / (2 * k), j = k * g * g + S * g + v;
  return [g, j];
}
class tr {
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
    return new tr(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new tr(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new tr(i, (o) => Array(o));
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
    this._autocorrelator = new er(i, o), this._nsdfBuffer = o(i);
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
    const u = Ov(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const d = Math.max(...u.map((k) => this._nsdfBuffer[k])), h = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * d
    ), [f, m] = $v(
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
function Iv(s) {
  return s--, s |= s >> 1, s |= s >> 2, s |= s >> 4, s |= s >> 8, s |= s >> 16, s++, s;
}
function Fv(s) {
  const i = s * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const Dv = 0.05, Bv = 1.5;
class zv {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, d = Fv(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let f = 0; f < (this.splitter ? h : 1); f++) {
      const m = u.createAnalyser();
      m.fftSize = d, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, f) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(u.sampleRate * Dv))), this.detector = tr.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new Vv();
  onset = new Kv();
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
    } = this.opts, v = this.analysers.map(($, A) => ($.getFloatTimeDomainData(this.buffers[A]), uh(this.buffers[A], this.buffers[A].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * Bv && (this.channel = g);
    const j = this.buffers[this.channel], T = v[this.channel], _ = Uv(j, j.length - this.shortLength), w = { rms: T, peak: _, channel: this.channel, levels: v }, E = T < u, D = this.onset.feed(T, i, u);
    if (E && uh(j, 0) < u) {
      this.gate.feed(null, i, d, !0, !1), k?.({ ...w, status: "silent" });
      return;
    }
    const [P, V] = this.detector.findPitch(j, this.mic.context.sampleRate);
    if (!isFinite(P) || V < o) {
      this.gate.feed(null, i, d, E, D), k?.({ ...w, status: E ? "silent" : "unclear", clarity: isFinite(V) ? V : 0 });
      return;
    }
    if (P < f || P > m) {
      this.gate.feed(null, i, d, E, D), k?.({ ...w, status: "out-of-range", frequency: P, clarity: V });
      return;
    }
    const { midi: B, cents: z } = bp(P);
    if (Math.abs(z) > h) {
      this.gate.feed(null, i, d, E, D), k?.({ ...w, status: "off-pitch", frequency: P, clarity: V, midi: B, cents: z });
      return;
    }
    k?.({ ...w, status: "pitch", frequency: P, clarity: V, midi: B, cents: z });
    const Z = this.gate.feed(B, i, d, E, D);
    Z !== null && S?.({ midi: B, frequency: P, cents: z, clarity: V, timestamp: i, heldMs: Z.heldMs });
  }
}
class Vv {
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
class Kv {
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
function uh(s, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let d = o; d < s.length; d++) u += s[d] * s[d];
  return Math.sqrt(u / Math.max(1, s.length - o));
}
function Uv(s, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < s.length; u++) {
    const d = Math.abs(s[u]);
    d > o && (o = d);
  }
  return o;
}
const cs = (s) => s > 0 ? Math.max(-90, 20 * Math.log10(s)) : -90;
let is;
function cf() {
  return (!is || is.state === "closed") && (is = new AudioContext()), is;
}
function Hv() {
  const s = is;
  is = void 0, s?.close().catch(() => {
  });
}
const df = (s) => s instanceof Error ? s.name : "";
function Wv(s) {
  const i = df(s);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? s.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Gv {
  constructor(i = (o) => _v(o, cf)) {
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
      if (!i || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(df(m))) throw m;
      h = await this.opener(void 0), f = !0;
    }
    if (d !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new zv(h, { ...o });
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
function hf(s, i) {
  return s !== "on" ? s : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const ch = (s) => Math.max(0, Math.min(1, (cs(s) + 60) / 60));
function Qv(s) {
  const i = [...s].sort((u, d) => u - d), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function Ml(s) {
  const i = () => s.state === "running";
  if (i()) return;
  let o;
  try {
    await Promise.race([
      s.resume(),
      new Promise((u, d) => {
        o = setTimeout(() => d(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function Fa(s) {
  const i = s instanceof Error ? s.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : s instanceof Error && s.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class cr {
  constructor(i = cf) {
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
    if (await Ml(d), u !== this.token) return !1;
    const h = d.createGain();
    h.connect(d.destination), this.master = h;
    const f = Array.from({ length: 12 }, (S, v) => 1 / (v + 1) ** 1.3), m = d.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    return i.forEach((S, v) => {
      const g = d.createOscillator(), j = d.createGain(), T = d.currentTime + 0.05 + v * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Nl(S), j.gain.setValueAtTime(0, T), j.gain.linearRampToValueAtTime(0.22, T + 0.012), j.gain.exponentialRampToValueAtTime(1e-3, T + 0.7), g.connect(j), j.connect(h), g.start(T), g.stop(T + 0.72), o && this.noteTimers.push(setTimeout(() => {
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
    if (await Ml(f), h !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), k = f.createGain();
    k.connect(f.destination), this.master = k;
    const S = Array.from({ length: 12 }, (_, w) => 1 / (w + 1) ** 1.3), v = f.createPeriodicWave?.(
      new Float32Array([0, ...S.map(() => 0)]),
      new Float32Array([0, ...S])
    ), g = f.currentTime + 0.05;
    let j = 0;
    return i.forEach((_, w) => {
      if (!Number.isFinite(_.beat) || _.beat < 0 || !Number.isFinite(_.duration) || _.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const E = g + _.beat * m, D = _.duration * m, P = E + Math.max(0.08, D * 0.94), V = f.createOscillator(), B = f.createGain();
      v ? V.setPeriodicWave(v) : V.type = "triangle", V.frequency.value = Nl(_.midi), B.gain.setValueAtTime(0, E), B.gain.linearRampToValueAtTime(0.22, E + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, P - 0.01), V.connect(B), B.connect(k), V.start(E), V.stop(P), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(w);
      }, 50 + _.beat * m * 1e3));
      const z = i[w + 1]?.beat ?? 1 / 0;
      d && z > _.beat + _.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && d();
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
    const d = this.token, h = this.provide();
    if (await Ml(h), d !== this.token) return !1;
    const f = h.createGain();
    f.connect(h.destination), this.master = f;
    const m = Array.from({ length: 12 }, (w, E) => 1 / (E + 1) ** 1.3), k = h.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let S = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (w) => {
      d === this.token && Number.isFinite(w) && (S = 60 / Math.max(40, Math.min(140, w)));
    };
    const v = 1.6;
    let g = h.currentTime + 0.05, j = 0;
    const T = [], _ = () => {
      if (d === this.token) {
        if (g < h.currentTime - 0.02) {
          const w = Math.ceil((h.currentTime - g) / S);
          g += w * S, j = (j + w) % i.length, T.length = 0;
        }
        for (; g < h.currentTime + v; ) {
          const w = i[j], E = j, D = g, P = h.createOscillator(), V = h.createGain();
          k ? P.setPeriodicWave(k) : P.type = "triangle", P.frequency.value = Nl(w), V.gain.setValueAtTime(0, D), V.gain.linearRampToValueAtTime(0.22, D + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, D + S * 0.975), P.connect(V), V.connect(f), P.start(D), P.stop(D + S * 0.985), T.push({ at: D, index: E }), g += S, j = (j + 1) % i.length;
        }
        for (; T.length && T[0].at <= h.currentTime + 0.01; ) {
          const w = T.shift();
          o?.(w.index);
        }
      }
    };
    return _(), this.loopTick = setInterval(_, 25), new Promise((w) => {
      this.settle = w;
    });
  }
}
function di(s, i) {
  let o = 0;
  const u = i.map(([d, h, f]) => {
    const k = { position: d === null || h === null ? null : We(d, h), beat: o, duration: f };
    return o += f, k;
  });
  return { label: s, events: u, beats: o };
}
function bl(s, ...i) {
  let o = 0;
  const u = i.flatMap((d) => {
    const h = d.events.map((f) => ({ ...f, beat: f.beat + o }));
    return o += d.beats, h;
  });
  return { label: s, events: u, beats: o };
}
const dh = di("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), hh = di("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), Yv = di("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), fh = di("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), mh = di("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), Jv = di("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), ph = di("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), vh = di("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Xv = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [dh, hh],
    whole: bl("Melodia · A + B + C", dh, hh, Yv),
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
    fragments: [fh, mh],
    whole: bl("Ukko Nooa · A + B", fh, mh),
    bonus: Jv,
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
    fragments: [ph, vh],
    whole: bl("Siirtymämelodia · A + B", ph, vh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function Zv(s) {
  return s.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const kh = ["e", "B", "G", "D", "A", "E"];
function uu({ pieceId: s, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const d = Xv[s], [h, f] = b.useState(i === "fingering" ? "a" : "whole"), [m, k] = b.useState(d.tempo), [S, v] = b.useState(!1), [g, j] = b.useState(!1), [T, _] = b.useState(i !== "memory"), [w, E] = b.useState(!1), [D, P] = b.useState(null), [V, B] = b.useState(""), z = b.useRef(new cr()), Z = b.useRef(0);
  function $() {
    Z.current++, z.current.stop(), E(!1), P(null);
  }
  b.useEffect(() => {
    u && (u.current = $);
    const x = () => {
      document.hidden && $();
    };
    return document.addEventListener("visibilitychange", x), () => {
      document.removeEventListener("visibilitychange", x), Z.current++, z.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const A = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: d.whole }] : [
    { id: "a", name: "Osa A", clip: d.fragments[0] },
    { id: "b", name: "Osa B", clip: d.fragments[1] },
    ...d.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: d.bonus }] : []
  ], K = A.find((x) => x.id === h) ?? A[0], W = K.clip, me = Zv(W), Te = D === null ? null : me[D]?.beat ?? null, X = Te === null ? null : W.events.find((x) => x.beat === Te)?.position ?? null, se = b.useRef(null);
  Qh(se, ".melody-playing", w && Te !== null ? String(Te) : "", { enabled: S && g, playback: w });
  const U = W.beats / 4, de = [...new Map(W.events.filter((x) => x.position).map((x) => [qe(x.position), x.position])).values()], ce = de.map((x) => x.fret), Q = de.filter((x) => T || X?.string === x.string && X.fret === x.fret).map((x) => ({
    ...x,
    label: ze(x.midi),
    kind: X?.string === x.string && X.fret === x.fret ? "playing" : Je(x.midi) === d.tonic ? "answer" : "shape"
  })), le = {
    strings: [...new Set(de.map((x) => x.string))],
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
    const x = ++Z.current;
    z.current.stop(), E(!0), P(null), B("");
    try {
      await z.current.playTimed(me, m, (ee) => {
        x === Z.current && P(ee);
      }, () => {
        x === Z.current && P(null);
      });
    } catch (ee) {
      x === Z.current && B(Fa(ee));
    } finally {
      x === Z.current && (E(!1), P(null));
    }
  }
  function C(x) {
    $(), B(""), f(x);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${d.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (x) => {
    const ee = x.currentTarget.open;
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
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: A.map((x) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": K.id === x.id,
          onClick: () => C(x.id),
          children: x.name
        },
        x.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": w, onClick: () => {
          J();
        }, children: w ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: m, onChange: (x) => {
            $(), k(Number(x.target.value));
          }, children: [60, 75, 84, 96, 108].concat([d.tempo]).sort((x, ee) => x - ee).filter((x, ee, ve) => ve.indexOf(x) === ee).map((x) => /* @__PURE__ */ a.jsxs("option", { value: x, children: [
            x,
            " BPM"
          ] }, x)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": g, onClick: () => j((x) => !x), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      V && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: V }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: w && D !== null ? `Nyt soi ${ze(me[D].midi)} · ${kh[X.string]}-kieli, ${X.fret}. nauha` : w ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(ci, { area: le, marks: Q, disabled: !0, follow: "playing", playback: w, caption: `${d.title}, ${K.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": T,
              onClick: () => _((x) => !x),
              children: T ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: se, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${d.title}, ${K.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            W.events.map((x, ee) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: x.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: x.beat % 4 === 0 ? `T${Math.floor(x.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: x.duration === 1 ? "♩" : `${x.duration} iskua` })
            ] }, ee))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: kh.map((x, ee) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: x }),
            W.events.map((ve, _e) => {
              const H = ve.position?.string === ee, ie = H && Te === ve.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${ve.beat % 4 === 0 ? "bar-start " : ""}${ie ? "melody-playing " : ""}${H && Je(ve.position.midi) === d.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${x}-kieli, ${ve.position.fret}. nauha, ${ze(ve.position.midi)}` : void 0,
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
const Yl = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), ff = [...new Map(Yl.flatMap((s) => s.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const d = We(o, u);
  return [qe(d), d];
})))).values()].sort((s, i) => s.midi - i.midi || i.string - s.string), La = [5, 4, 3, 2, 1, 0].flatMap((s) => ff.filter((i) => i.string === s).sort((i, o) => i.fret - o.fret)), Jl = [
  ...La,
  ...La.slice(1, -1).reverse()
], qv = [...Jl, La[0]], yh = new Set(
  Yl[0].positions[0].strings.flatMap((s, i) => s.map((o) => {
    const u = We(i, o);
    return qe(u);
  })).filter((s) => Yl[1].positions[0].strings.flatMap((i, o) => i.map((u) => qe(We(o, u)))).includes(s))
), ek = [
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
], mf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", pf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", _l = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], gh = (s) => Je(s) === 9;
function xh() {
  try {
    const s = Number(localStorage.getItem(mf));
    return Number.isInteger(s) ? Math.max(0, Math.min(4, s)) : 0;
  } catch {
    return 0;
  }
}
function tk() {
  try {
    const s = Number(localStorage.getItem(pf));
    return Number.isInteger(s) && s >= 40 && s <= 140 && s % 5 === 0 ? s : 75;
  } catch {
    return 75;
  }
}
function nk({ onBack: s, onPosition: i }) {
  const [o, u] = b.useState(xh), [d, h] = b.useState(xh), [f, m] = b.useState(!1), [k, S] = b.useState("roots"), [v, g] = b.useState(tk), [j, T] = b.useState(null), [_, w] = b.useState(null), [E, D] = b.useState(""), P = b.useRef(new cr()), V = b.useRef(0), B = b.useRef(null), z = _ === null ? null : Jl[_];
  function Z() {
    B.current?.(), V.current++, P.current.stop(), T(null), w(null);
  }
  b.useEffect(() => {
    const X = () => {
      document.hidden && (V.current++, P.current.stop(), T(null), w(null));
    };
    return document.addEventListener("visibilitychange", X), () => {
      document.removeEventListener("visibilitychange", X), V.current++, P.current.stop();
    };
  }, []);
  async function $(X) {
    B.current?.();
    const se = ++V.current;
    P.current.stop(), w(null), D(""), T(X);
    try {
      X === "transition" ? await P.current.play(ek.map((U) => U.midi)) : X === "once" ? await P.current.play(qv.map((U) => U.midi)) : await P.current.loop(Jl.map((U) => U.midi), (U) => {
        se === V.current && w(U);
      }, v);
    } catch (U) {
      se === V.current && D(Fa(U));
    } finally {
      se === V.current && (T(null), w(null));
    }
  }
  function A(X) {
    const se = Math.max(40, Math.min(140, X));
    g(se), P.current.setLoopTempo(se);
    try {
      localStorage.setItem(pf, String(se));
    } catch {
    }
  }
  function K(X) {
    X > o || (Z(), h(X), m(!1), S("roots"));
  }
  function W() {
    Z();
    const X = Math.min(4, d + 1);
    if (h(X), m(!1), S("roots"), X > o) {
      u(X);
      try {
        localStorage.setItem(mf, String(X));
      } catch {
      }
    }
  }
  const me = (X, se) => d < 2 || d === 2 && f && yh.has(se) || d === 3 && (k === "all" || k === "roots" && gh(X)), Te = ff.filter((X) => me(X.midi, qe(X))).map((X) => ({
    ...X,
    label: d < 2 || d === 2 && f || d === 3 && k === "all" ? ze(X.midi) : "A",
    kind: d < 2 && z?.string === X.string && z?.fret === X.fret ? "playing" : gh(X.midi) ? "answer" : yh.has(qe(X)) ? "anchor" : "shape"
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => K(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: _l.map((X, se) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: se === d ? "journey-step current" : "journey-step",
        "aria-current": se === d ? "step" : void 0,
        disabled: se > o,
        onClick: () => K(se),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: se > o ? "🔒" : se < o ? "✓" : se + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: X.title })
        ]
      },
      X.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: _l[d].title }),
        /* @__PURE__ */ a.jsx("span", { children: d === 4 ? "Valmis" : `Harjoitus ${d + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: _l[d].detail }),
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
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => A(v - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => A(v + 5), children: "+ 5" }),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        d < 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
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
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "once" ? Z() : void $("once"), children: j === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "transition" ? Z() : void $("transition"), children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        d !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: j === "whole" ? z && d < 2 ? `Nyt soi ${ze(z.midi, !1, !0)} · ${tn[z.string]}-kieli, nauha ${z.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : j === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : j === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        E && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: E }),
        /* @__PURE__ */ a.jsx(
          ci,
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
          d === 2 ? f ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : d === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
          uu,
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
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: W, children: d === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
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
const nr = "musiikin-kartta:skaalapolku:v1", Ca = "musiikin-kartta:skaalapolku:position-2:v1", Pl = "musiikin-kartta:skaalapolku:position-3:v1", Ta = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ra = "musiikin-kartta:skaalapolku:active-position:v1", vf = "musiikin-kartta:skaalapolku:tempo:v1", as = 75, Xl = 40, Zl = 140;
function ik() {
  try {
    const s = localStorage.getItem(vf);
    if (s === null) return as;
    const i = Number(s);
    return Number.isInteger(i) && i >= Xl && i <= Zl && i % 5 === 0 ? i : as;
  } catch {
    return as;
  }
}
const Al = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], jh = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Nn(s = nr) {
  try {
    const i = Number(localStorage.getItem(s));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function Ll() {
  try {
    const s = localStorage.getItem(Ra);
    return s === "3" && Nn(Ta) === 4 ? 3 : Nn(nr) === 4 && (s === "2" || s === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function sk() {
  try {
    return Nn(Ca) === 4 && localStorage.getItem(Ra) === "bridge";
  } catch {
    return !1;
  }
}
function rk({ onBack: s }) {
  const [i, o] = b.useState(Ll), [u, d] = b.useState(sk), [h, f] = b.useState(() => ({
    1: Nn(nr),
    2: Nn(Ca),
    3: Nn(Pl)
  })), [m, k] = b.useState(() => Nn(Ll() === 3 ? Pl : Ll() === 2 ? Ca : nr)), S = h[i], [v, g] = b.useState(!1), [j, T] = b.useState("roots"), [_, w] = b.useState(ik), [E, D] = b.useState(null), [P, V] = b.useState(null), [B, z] = b.useState(""), Z = b.useRef(new cr()), $ = b.useRef(0), A = b.useRef(null);
  function K(H) {
    const ie = Math.max(Xl, Math.min(Zl, H));
    w(ie), Z.current.setLoopTempo(ie);
    try {
      localStorage.setItem(vf, String(ie));
    } catch {
    }
  }
  function W() {
    A.current?.(), $.current++, Z.current.stop(), D(null), V(null);
  }
  b.useEffect(() => {
    const H = () => {
      document.hidden && ($.current++, Z.current.stop(), D(null), V(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), $.current++, Z.current.stop();
    };
  }, []);
  const me = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], Te = me.strings.flatMap((H, ie) => H.map((be) => We(ie, be))).sort((H, ie) => H.midi - ie.midi || ie.string - H.string), X = [...Te, ...Te.slice(1, -1).reverse()], se = P === null ? null : X[P], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], de = me.start, ce = me.end, Q = (H) => Je(H) === 9, le = (H) => m < 2 ? !0 : m === 2 ? v && Q(H) : j === "scale" || j === "roots" && Q(H), J = Te.filter((H) => le(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && j === "scale" ? ze(H.midi) : "A",
    kind: m < 2 && se?.string === H.string && se.fret === H.fret ? "playing" : Q(H.midi) ? "answer" : "shape"
  }));
  async function C(H) {
    A.current?.();
    const ie = ++$.current;
    Z.current.stop(), V(null), z(""), D(H);
    try {
      H === "phrase" ? await Z.current.play(U) : await Z.current.loop(X.map((be) => be.midi), (be) => {
        ie === $.current && V(be);
      }, m === 2 ? _ : as);
    } catch (be) {
      ie === $.current && z(Fa(be));
    } finally {
      ie === $.current && (D(null), V(null));
    }
  }
  function x() {
    W();
    const H = Math.min(4, m + 1);
    if (k(H), g(!1), T("roots"), H > S) {
      f((be) => ({ ...be, [i]: H }));
      const ie = i === 1 ? nr : i === 2 ? Ca : Pl;
      try {
        localStorage.setItem(ie, String(H));
      } catch {
      }
    }
  }
  function ee(H) {
    H > S || (W(), k(H), g(!1), T("roots"));
  }
  function ve(H) {
    if (!(H === 2 && h[1] < 4) && !(H === 3 && Nn(Ta) < 4)) {
      W(), d(!1), o(H), k(h[H]), g(!1), T("roots"), z("");
      try {
        localStorage.setItem(Ra, String(H));
      } catch {
      }
    }
  }
  function _e() {
    if (!(h[2] < 4)) {
      W(), d(!0), g(!1), z("");
      try {
        localStorage.setItem(Ra, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(nk, { onBack: s, onPosition: ve }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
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
          disabled: Nn(Ta) < 4,
          onClick: () => ve(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: Al.map((H, ie) => /* @__PURE__ */ a.jsxs(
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
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${i} harjoiteltu` : Al[m].title }),
        /* @__PURE__ */ a.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Al[m].detail }),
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
              disabled: _ <= Xl,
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
              disabled: _ >= Zl,
              onClick: () => K(_ + 5),
              children: "+ 5"
            }
          ),
          _ !== as && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => K(as),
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
              onClick: () => E === "loop" ? W() : void C("loop"),
              children: E === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => E === "phrase" ? W() : void C("phrase"), children: E === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: E === "loop" ? se && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${ze(se.midi, !1, !0)} · ${tn[se.string]}-kieli, nauha ${se.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        B && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: B }),
        m >= 1 && m <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          m === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              jh.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: j === H.value,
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
          /* @__PURE__ */ a.jsx(ci, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: E, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? jh.find((H) => H.value === j).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(ci, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: E, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ a.jsx(
          uu,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: W,
            stopHandleRef: A
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ a.jsx(uf, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: x, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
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
        Nn(Ta) < 4 ? "🔒 Positio 3" : h[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const ak = ["ionian", "aeolian"], ss = {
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
}, kf = (s) => "musiikin-kartta:moodipolku:" + s + ":v1", yf = "musiikin-kartta:moodipolku:active:v1", ok = (s) => {
  const i = ss[s].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, lk = (s) => [...ok(s), ss[s].positions[0]], Sh = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ma(s) {
  try {
    const i = Number(localStorage.getItem(kf(s)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function wh() {
  try {
    return localStorage.getItem(yf) === "aeolian" && Ma("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function uk({ onBack: s }) {
  const [i, o] = b.useState(wh), [u, d] = b.useState(() => ({
    ionian: Ma("ionian"),
    aeolian: Ma("aeolian")
  })), [h, f] = b.useState(() => Ma(wh())), [m, k] = b.useState(null), [S, v] = b.useState(null), [g, j] = b.useState(!1), [T, _] = b.useState("roots"), [w, E] = b.useState(""), [D, P] = b.useState(null), [V, B] = b.useState(null), z = b.useRef(new cr()), Z = b.useRef(0), $ = b.useRef(null), A = ss[i], K = lk(i), W = m === "scale" && S !== null ? K[S] : null;
  function me() {
    $.current?.(), Z.current++, z.current.stop(), k(null), v(null);
  }
  b.useEffect(() => {
    const x = () => {
      document.hidden && (Z.current++, z.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", x), () => {
      document.removeEventListener("visibilitychange", x), Z.current++, z.current.stop();
    };
  }, []);
  async function Te(x, ee, ve = !1) {
    $.current?.();
    const _e = ++Z.current;
    z.current.stop(), v(null), E(""), k(x);
    try {
      const H = ve ? await z.current.loop(ee, void 0, 75) : await z.current.play(ee, (ie) => {
        _e === Z.current && x === "scale" && v(ie);
      });
      return _e === Z.current && H;
    } catch (H) {
      return _e === Z.current && E(Fa(H)), !1;
    } finally {
      _e === Z.current && (k(null), v(null));
    }
  }
  function X(x) {
    x > u[i] || (me(), f(x), P(null), B(null), j(!1), _("roots"), E(""));
  }
  function se() {
    me();
    const x = Math.min(5, h + 1);
    if (f(x), P(null), B(null), j(!1), _("roots"), x > u[i]) {
      d((ee) => ({ ...ee, [i]: x }));
      try {
        localStorage.setItem(kf(i), String(x));
      } catch {
      }
    }
  }
  function U(x) {
    if (!(x === "aeolian" && u.ionian < 5)) {
      me(), o(x), f(u[x]), P(null), B(null), j(!1), _("roots"), E("");
      try {
        localStorage.setItem(yf, x);
      } catch {
      }
    }
  }
  async function de() {
    me(), B(null), P(null);
    const x = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Te("comparison", ss[x].phrase) && P(x);
  }
  const ce = (x) => Je(x) === A.tonic, Q = A.positions.filter((x) => h < 2 ? !0 : h === 2 ? g && ce(x.midi) : h === 4 ? T === "all" || T === "roots" && ce(x.midi) : !1).map((x) => ({
    ...x,
    label: h === 2 || h === 4 && T === "roots" ? A.tonicName : ze(x.midi),
    kind: W?.string === x.string && W.fret === x.fret ? "playing" : ce(x.midi) ? "answer" : "shape"
  })), le = [...new Set(A.positions.map((x) => x.string))], J = Math.min(...A.positions.map((x) => x.fret)), C = Math.max(...A.positions.map((x) => x.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      me(), s();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      ak.indexOf(i) + 1,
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
      Sh.map((x, ee) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: h === ee ? "journey-step current" : "journey-step",
          "aria-current": h === ee ? "step" : void 0,
          disabled: ee > u[i],
          onClick: () => X(ee),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ee > u[i] ? "🔒" : ee < u[i] ? "✓" : ee + 1 }),
            /* @__PURE__ */ a.jsx("span", { children: x })
          ]
        },
        x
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
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: h === 5 ? "Moodi harjoiteltu" : Sh[h] }),
        /* @__PURE__ */ a.jsx("span", { children: h === 5 ? "Valmis" : "Harjoitus " + (h + 1) + " / 5" })
      ] }),
      h === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
      h === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      h === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        A.tonicName,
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
            Te("comparison", ss[D].phrase);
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
            ss[D].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      h === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
          ].map(([x, ee]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: x,
                checked: T === x,
                onChange: () => _(x)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: ee })
          ] }, x))
        ] })
      ] }),
      h === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j((x) => !x), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      h < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? me() : void Te("scale", K.map((x) => x.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      h === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? me() : void Te("accompaniment", A.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      h < 2 && m === "scale" && W && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        ze(W.midi, !1, !0),
        " · ",
        tn[W.string],
        "-kieli, nauha ",
        W.fret,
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
          caption: A.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
        uu,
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
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: se, children: h === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      h === 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          A.title,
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
function ck({ onBack: s }) {
  const [i, o] = b.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(rk, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(uk, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const Zs = [0, 2, 4, 5, 7, 9, 11], wa = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function dk({ onBack: s }) {
  const [i, o] = b.useState(0), [u, d] = b.useState([]), [h, f] = b.useState(!1), [m, k] = b.useState(""), [S, v] = b.useState(0), g = i >= Zs.length, j = Zs[Math.min(i, Zs.length - 1)], T = ds(wa.strings, wa.min, wa.max).filter((z) => Je(z.midi) === j), _ = T.filter((z) => !u.includes(qe(z))), w = _.length === 0 && !g, E = !w && h ? _[0] : void 0, D = [
    ...T.filter((z) => u.includes(qe(z))).map((z) => ({ ...z, kind: "answer", label: ze(z.midi) })),
    ...E ? [{ ...E, kind: "anchor", label: "?" }] : []
  ];
  function P(z) {
    if (g || w) return;
    const Z = qe(z);
    if (Je(z.midi) !== j) {
      v((K) => K + 1), k(`Valitsit sävelen ${ze(z.midi)}. Etsi ${ze(j)}.`);
      return;
    }
    if (u.includes(Z)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const $ = [...u, Z];
    d($), f(!1);
    const A = T.length - $.length;
    k(A ? `Oikein! ${ze(j)} löytyi ${tn[z.string]}-kieleltä (${bi(z.fret)}). Vielä ${A}.` : `Löysit kaikki ${T.length} ${ze(j)}-säveltä tällä alueella.`);
  }
  function V() {
    w && (o((z) => z + 1), d([]), f(!1), k(""));
  }
  function B() {
    o(0), d([]), f(!1), k(""), v(0);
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
        S ? `Vääriä valintoja yhteensä ${S}.` : "Kaikki valinnat osuivat oikeaan."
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
          Zs.length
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
        T.length
      ] }),
      /* @__PURE__ */ a.jsx(
        ci,
        {
          area: wa,
          marks: D,
          onAnswer: P,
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
        w && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: V, children: i === Zs.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const hk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Rl = ["C", "G", "D", "Em"], Eh = ["C", "G", "D", "Em", "Am", "E", "A"], fk = { min: 0, max: 3, fixed: "" };
function Nh(s) {
  const i = [...s];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function mk({ onBack: s }) {
  const [i, o] = b.useState(4), [u, d] = b.useState(() => Nh(Rl)), [h, f] = b.useState(0), [m, k] = b.useState(null), [S, v] = b.useState([]), [g, j] = b.useState(0), T = h >= u.length, _ = hk[u[Math.min(h, u.length - 1)]], w = i === 4 ? Rl : Eh, E = _.frets.flatMap(($, A) => $ === null ? [] : [A]), D = _.frets.flatMap(($, A) => $ === null ? [A] : []), P = { ...fk, strings: E }, V = _.frets.flatMap(($, A) => $ === null ? [] : [{
    ...We(A, $),
    kind: $ === 0 ? "anchor" : "shape",
    label: $ === 0 ? "○" : "●"
  }]);
  function B($ = i) {
    o($), d(Nh($ === 4 ? Rl : Eh)), f(0), k(null), v([]), j(0);
  }
  function z($) {
    m || T || S.includes($) || ($ === _.name ? k($) : (v((A) => [...A, $]), j((A) => A + 1)));
  }
  function Z() {
    m && (f(($) => $ + 1), k(null), v([]));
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
          area: P,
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
          children: m ? `Oikein! Tämä on ${_.name}-sointu.` : S.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Z, children: h === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Ne = (s, i) => ({ first: s, ...i ? { second: i } : {} }), os = () => [
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("B♭", "F"),
  Ne("Gm"),
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("E♭", "F"),
  Ne("Gm")
], ls = () => [
  Ne("B♭", "F"),
  Ne("Gm", "Dm"),
  Ne("E♭", "F"),
  Ne("Gm", "Dm")
], us = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], gf = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], pk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: os(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...ls(), Ne("E♭"), { ...Ne("E♭"), passingBass: "F" }],
    lyrics: us,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Ne("Gm", "F"), Ne("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: os(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...ls(), Ne("E♭"), Ne("F")],
    lyrics: us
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
    bars: os(),
    lyrics: gf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...ls(), Ne("E♭", "F"), Ne("Gm")],
    lyrics: us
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
], vk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: os(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...ls(), Ne("E♭"), Ne("E♭")],
    lyrics: us
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: os(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...ls(), Ne("E♭"), Ne("F")],
    lyrics: us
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
    bars: os(),
    lyrics: gf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...ls(), Ne("B♭", "F"), Ne("Gm"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: us
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Ne("E♭", "F"), Ne("Gm", "F"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], hs = {
  acoustic: pk,
  normal: vk
}, kk = "normal", ql = "yksi-sointu-kaksi-askelta", cu = {
  acoustic: ql + "-akustinen",
  normal: ql + "-normaali"
}, xf = (s) => s === ql || Object.values(cu).includes(s ?? "");
function yk(s) {
  const i = Object.entries(cu).find(([, o]) => o === s);
  return i ? i[0] : null;
}
const gk = (s) => cu[s], Ch = (s) => {
  const i = Math.max(0, Math.floor(Number.isFinite(s) ? s : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function du(s, i = "acoustic") {
  const o = hs[i], u = o[s], d = o[s + 1];
  return d ? (d.start - u.start) / u.bars.length : 240 / 69;
}
function hu(s, i = "acoustic") {
  const o = hs[i], u = Math.max(0, Number.isFinite(s) ? s : 0);
  let d = 0;
  for (let g = 1; g < o.length && !(u < o[g].start); g++)
    d = g;
  const h = o[d];
  let f = 0;
  for (; f + 1 < h.bars.length && u >= lr(d, f + 1, i); )
    f++;
  const m = lr(d, f, i), k = du(d, i) / 4;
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
function lr(s, i, o = "acoustic") {
  return hs[o][s].start + du(s, o) * i;
}
function xk(s) {
  return hs[s].flatMap((i, o) => i.bars.flatMap((u, d) => {
    const h = lr(o, d, s), f = { section: i, sectionIndex: o, barIndex: d, part: "first", chord: u.first, time: h };
    if (!u.second) return [f];
    const m = du(o, s) / 2;
    return [f, { ...f, part: "second", chord: u.second, time: h + m }];
  }));
}
function jk(s, i = "acoustic", o = !1) {
  const u = hs[i], d = hu(s, i), h = d.section.bars[d.barIndex], f = d.beat >= 3 && h.second ? "second" : "first", m = xk(i), k = m.findIndex((T) => T.sectionIndex === d.sectionIndex && T.barIndex === d.barIndex && T.part === f), v = [
    ...m.slice(k + 1).map((T) => ({ ...T, wrapped: !1 })),
    ...o ? m.slice(0, k + 1).map((T) => ({ ...T, wrapped: !0 })) : []
  ].find((T) => T.chord !== d.chord) ?? null;
  let g = null;
  const j = d.sectionIndex === u.length - 1;
  if (d.barIndex === d.section.bars.length - 1 && (!j || o)) {
    const T = j ? 0 : d.sectionIndex + 1, _ = u[T], w = _.bars[0].first;
    g = {
      section: _,
      sectionIndex: T,
      firstChord: w,
      wrapped: j,
      continues: w === (h.second ?? h.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function Sk(s) {
  const i = s.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), u = i.reduce((m, k) => m + o(k), 0);
  let d = 0, h = 1 / 0, f = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(u - 2 * f);
    (k < h || k === h && f >= u - f) && (d = m, h = k), m < i.length && (f += o(i[m]));
  }
  return [i.slice(0, d), i.slice(d)];
}
const eu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], jf = "musiikin-kartta:kappale-sointuvihjeet:v1", ba = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, Th = {
  showChords: !0,
  level: 0,
  fadeOrder: ba
};
function Ea(s, i) {
  return !i.showChords || i.level >= i.fadeOrder[s];
}
function Mh(s) {
  if (!s) return { ...Th, fadeOrder: { ...ba } };
  try {
    const i = JSON.parse(s);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, d = { ...ba }, h = o.fadeOrder;
    if (h && typeof h == "object") {
      const f = h;
      for (const m of eu)
        [1, 2, 3, 4].includes(f[m]) && (d[m] = f[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: d
    };
  } catch {
    return { ...Th, fadeOrder: { ...ba } };
  }
}
function wk() {
  try {
    return Mh(localStorage.getItem(jf));
  } catch {
    return Mh(null);
  }
}
const Ek = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Nk(s) {
  const i = Ek.exec(s.trim());
  if (!i) return s;
  const [, o, , u = "", d = ""] = i;
  return o + "5" + u + d;
}
const Ck = (s, i) => i === "power" ? Nk(s) : s, Tk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Mk = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function bk({ version: s, position: i, loop: o = !1, onSeek: u }) {
  const [d, h] = b.useState(wk), [f, m] = b.useState(null), [k, S] = b.useState(!1), [v, g] = b.useState("full"), j = (U) => Ck(U, v), T = hs[s], _ = hu(i, s), { section: w, sectionIndex: E, barIndex: D, beat: P, chord: V } = _, B = P >= 3 && w.bars[D].second ? "second" : "first", z = (U, de, ce) => `${s}:${U}:${de}:${ce}`, Z = (U, de) => z(w.id, U, de), $ = Z(D, B), A = Ea(V, d), K = A && f === $, W = (U, de, ce) => !Ea(U, d) || f === Z(de, ce), me = d.showChords && d.level === 0, Te = eu.filter((U) => Ea(U, d)).length, { nextSection: X } = jk(i, s, o), se = !!X && Ea(X.firstChord, d);
  return b.useEffect(() => {
    m(null);
  }, [$]), b.useEffect(() => {
    try {
      localStorage.setItem(jf, JSON.stringify(d));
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
            children: Tk.map((U) => /* @__PURE__ */ a.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Te === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Te}/6 sointua` })
    ] }),
    d.showChords && d.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: eu.map((U) => /* @__PURE__ */ a.jsxs("label", { children: [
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
            children: Mk.map((de) => /* @__PURE__ */ a.jsx("option", { value: de.value, children: de.label }, de.value))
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
              Ch(U.start),
              " · ",
              U.title
            ] }, U.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          A && !K ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: A && !K ? "?" : j(V) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            w.title,
            ", tahti ",
            D + 1,
            ", isku ",
            P,
            "/4"
          ] }),
          A && /* @__PURE__ */ a.jsx(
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
          /* @__PURE__ */ a.jsx("strong", { children: se ? "?" : j(X.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": w.title + ": tahdit", children: w.bars.map((U, de) => {
      const ce = de === D, Q = ce && (P < 3 || !U.second), le = ce && P >= 3 && !!U.second, J = W(U.first, de, "first"), C = U.second ? W(U.second, de, "second") : !1, x = (J ? j(U.first) : "sointu piilossa") + (U.second ? " " + (C ? j(U.second) : "sointu piilossa") : "") + (me && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (me && U.possibleChord ? " (" + j(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (ce ? " active" : ""),
          "aria-pressed": ce,
          "aria-label": "Tahti " + (de + 1) + ": " + x + ". Siirry kohtaan " + Ch(lr(E, de, s)),
          onClick: () => u(lr(E, de, s)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              de + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: Q && J ? "now" : "", children: J ? j(U.first) : "?" }),
              U.second && /* @__PURE__ */ a.jsx("strong", { className: le && C ? "now" : "", children: C ? j(U.second) : "?" })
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
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: Sk(T).map((U, de) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: U.map((ce) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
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
const Oa = 7, _k = { name: "bluesasteikko", base: Ke.SCALES.mp.base, add: [[6, "♭5"]] }, Ol = [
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
    scale: _k,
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
function Pk(s) {
  return Ke.scaleNotes(s).map(([i, o]) => Ke.noteName(Oa, i, o));
}
const Sf = (s) => s === "pentatonic" ? 5 : 7;
function Ak(s, i, o) {
  const u = i.filter((m) => m >= 1 && m <= Sf(s.system)), d = Ke.fingeringBoxes(Oa, s.scale, s.system, u, o);
  if (s.id !== "blues") return d;
  const h = s.scale.add.map(([m]) => (Oa + m) % 12), f = (m, k) => k >= 0 && k <= o && h.includes((Ke.OPEN_PITCHES[m] + k) % 12);
  return d.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const S = k.strings.map((g, j) => {
      if (!g.length) return g;
      const T = g[g.length - 1];
      return f(j, T + 1) ? [...g.slice(0, -1), T + 1] : g;
    }), v = S.flat();
    return { ...k, strings: S, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const bh = 17;
function Lk({ open: s }) {
  const [i, o] = b.useState("mp"), [u, d] = b.useState({ pentatonic: [], "3nps": [] }), [h, f] = b.useState(!1), [m, k] = b.useState(!1), S = b.useRef(null), v = Ol.find((E) => E.id === i) ?? Ol[0], g = u[v.system], j = Ak(v, g, bh), T = j.some((E) => E.positions.length > 0), _ = Ke.renderBoard(Oa, v.scale, bh, {
    automatic: !0,
    boxes: j,
    onlyBoxNotes: T && h,
    label: v.title + (g.length ? ", " + g.map((E) => "boksi " + E).join(", ") : "")
  });
  b.useEffect(() => {
    const E = S.current;
    !E || !s || j.length === 1 && Ke.revealPositions(E, ".box-highlight");
  }, [_, s]);
  function w(E, D) {
    d((P) => ({ ...P, [v.system]: D ? [...P[v.system], E].sort((V, B) => V - B) : P[v.system].filter((V) => V !== E) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (E) => o(E.target.value), children: Ol.map((E) => /* @__PURE__ */ a.jsx("option", { value: E.id, children: E.title }, E.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Pk(v.scale).join(" · ") })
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
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: Sf(v.system) }, (E, D) => D + 1).map((E) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": E, children: [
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
            checked: T && h,
            disabled: !T,
            onChange: (E) => f(E.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: T ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const Ct = ["backing", "guitar", "vocals"], Rk = 0.05, Ok = 5e-3;
function $k(s) {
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
const li = 1152, Ik = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], Fk = [44100, 48e3, 32e3];
function _a(s) {
  let i = 0;
  for (s.length >= 10 && s[0] === 73 && s[1] === 68 && s[2] === 51 && (i = 10 + ((s[6] & 127) << 21 | (s[7] & 127) << 14 | (s[8] & 127) << 7 | s[9] & 127) + (s[5] & 16 ? 10 : 0)); i + 4 <= s.length && !(s[i] === 255 && (s[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, d = 0, h = i;
  for (; h + 4 <= s.length && s[h] === 255 && (s[h + 1] & 224) === 224; ) {
    const T = s[h + 1], _ = s[h + 2], w = s[h + 3];
    if ((T >> 3 & 3) !== 3 || (T >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const E = Ik[_ >> 4 & 15] * 1e3, D = Fk[_ >> 2 & 3];
    if (!E || !D) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${h}`);
    const P = Math.floor(144 * E / D) + (_ >> 1 & 1);
    if (h + P > s.length) break;
    if (!u)
      u = D, d = (w >> 6 & 3) === 3 ? 1 : 2;
    else if (D !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(h), h += P;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let f = 0, m = 0, k = 0;
  const S = o[0] + 4 + (d === 1 ? 17 : 32), v = String.fromCharCode(...s.subarray(S, S + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const T = s[S + 7], _ = S + 8 + (T & 1 ? 4 : 0) + (T & 2 ? 4 : 0) + (T & 4 ? 100 : 0) + (T & 8 ? 4 : 0), w = s.subarray(_, _ + 4);
    if (_ + 24 <= o[1] && w.length === 4 && [...w].every((E) => E >= 32 && E < 127)) {
      const E = _ + 21;
      f = s[E] << 4 | s[E + 1] >> 4, m = (s[E + 1] & 15) << 8 | s[E + 2];
    }
  }
  const g = Uint32Array.from(o.slice(k)), j = Math.max(0, g.length * li - f - m);
  return { sampleRate: u, channels: d, frameOffsets: g, dataEnd: h, delay: f, padding: m, length: j };
}
const wf = 2, Dk = 1;
function $l(s, i, o, u = 0) {
  const d = i + s.delay, h = d + o, f = s.frameOffsets.length, m = Math.max(0, Math.floor(d / li) - wf), k = Math.min(f, Math.ceil(h / li) + Dk + Math.ceil(u / li));
  return { firstFrame: m, endFrame: k, skip: d - m * li + u };
}
const Bk = [[100, 160], [1e3, 1060], [3e3, 3060]], ir = 2048, In = (wf + 1) * li;
function Ef(s) {
  if (s.length < In + ir) return !1;
  let i = 0;
  for (let o = In; o < In + ir; o++) i += s[o] * s[o];
  return i >= 1e-6;
}
function zk(s, i, o, u, d = 1700) {
  if (!Ef(i)) return null;
  const h = u * li - o.delay;
  let f = null, m = 1 / 0;
  for (let S = 0; S <= d; S++) {
    const v = h - S;
    if (v + In < 0 || v + In + ir > s.length) continue;
    let g = 0;
    for (let j = In; j < In + ir && g < m; j += 8) g = Math.max(g, Math.abs(i[j] - s[v + j]));
    g < m && (m = g, f = S);
  }
  if (f === null) return null;
  let k = 0;
  for (let S = In; S < In + ir; S++) k = Math.max(k, Math.abs(i[S] - s[h - f + S]));
  return k <= 1e-4 ? f : null;
}
function Il(s, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return s.slice(i.frameOffsets[o.firstFrame], u);
}
function Vk(s, i) {
  let o;
  try {
    o = _a(s);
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
function Kk(s) {
  return s.length < 10 ? null : (s[0] === 73 && s[1] === 68 && s[2] === 51 ? 10 + ((s[6] & 127) << 21 | (s[7] & 127) << 14 | (s[8] & 127) << 7 | s[9] & 127) + (s[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class Uk {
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
const _h = 16, Hk = 0.8;
function Wk(s, i) {
  if (s.done) return !0;
  const o = s.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], d = (s.total - u) / i, h = u + d * _h + 4 * (o.frameOffsets[1] - u);
  if (s.received < h) return !1;
  const f = s.rate();
  if (f === null) return !1;
  const m = s.total - Hk * f * Math.max(0, i - _h);
  return s.received >= m;
}
const Gk = 10, Ph = 4, Qk = 6, Yk = 1, Jk = 400, Fl = 256, qs = 100, Ah = 128, Xk = 3, Zk = 0.25, qk = 5, ey = 40, ty = 0.025, ny = 480;
class Lh extends Error {
}
class Rh extends Error {
}
const Nf = (s, i) => i ? Nf(i, s % i) : s, Oh = (s, i) => i < s.frameOffsets.length ? s.frameOffsets[i] : s.dataEnd;
class Dl {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((h, f) => fetch(h, f)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((h, f) => setInterval(h, f)), this.clearIntervalImpl = o.clearInterval ?? ((h) => clearInterval(h)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((h) => new Promise((f) => setTimeout(f, h))), this.yieldTask = o.yieldTask ?? (() => new Promise((h) => setTimeout(h, 1))), this.freshClockWait = o.freshClock ?? !0, this.clockProbeTask = o.clockProbe ?? ((h) => {
      setTimeout(h, 0);
    }), this.clockKind = o.clockKind ?? null;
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
  /** #225 / L5.3: kontekstin kellon mitattu laji (null: ei vielä mitattu, käsitellään kuten tilannekuvaa). */
  clockKind = null;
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
  yieldTask;
  freshClockWait;
  clockProbeTask;
  clockProbePending = !1;
  /**
   * #225 / L5.3: viimeisin tuoreen kellon havainto: kellon arvo, seinäkello havaintohetkellä, väli edellisestä
   * muuttumattomasta luvusta (ms; kello on päivittynyt jossain sen aikana) ja kellon harppaus (s).
   */
  fresh = null;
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
        const j = await this.loadProgressive(i, u, h);
        if (!d()) return "peruttu";
        Object.assign(f, j);
      } else {
        const j = await Promise.all(Ct.map(async (T) => {
          const _ = await this.fetchImpl(i[T], { signal: u.signal });
          if (!_.ok) throw new Error(`${T}: HTTP ${_.status}`);
          const w = new Uint8Array(await _.arrayBuffer());
          return this.record("ladattu", { track: T, bytes: w.byteLength, kesto: Math.round(this.now() - h) }), w;
        }));
        if (!d()) return "peruttu";
        Ct.forEach((T, _) => {
          f[T] = { bytes: j[_], layout: _a(j[_]) };
        }), this.setState("puretaan");
      }
      if (new Set(Ct.map((j) => f[j].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = f.backing.layout.sampleRate, S = Math.max(...Ct.map((j) => f[j].layout.channels));
      (k !== this.rate || S !== this.channels) && (this.slots = []), this.rate = k, this.channels = S;
      const v = this.grid;
      if (v > ny) throw new Rh(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...Ct.map((j) => f[j].layout.length)) / v) * v, this.data = f, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(f, d), !d()) return "peruttu";
      const g = await this.obtain(0);
      if (!d()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((j) => Wk(j, this.duration)); ) {
          const j = this.streams.find((T) => T.error);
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
    }, Jk), this.pump(), !0;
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
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, Ok) : u.value = o;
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
    const h = $l(d.layout, o, u, this.decoderDelay ?? 0);
    await d.ready?.(Oh(d.layout, h.endFrame));
    const f = await this.decoder().decodeAudioData(Il(d.bytes, d.layout, h).buffer);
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
      const v = new Uk(S, this.now);
      h.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: m, bytes: S, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const g = Math.min(S, Kk(v.bytes.subarray(0, v.received)) ?? S);
      await v.waitForBytes(g), this.record("ensitavut", { track: m, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let j = Vk(v.bytes.subarray(0, Math.max(g, v.received)), S);
      if (j || (this.record("virta-ei-ennustetta", { track: m }), await v.waitForBytes(S), j = _a(v.bytes)), v.useLayout(j), v.error) throw v.error;
      return [m, { bytes: v.bytes, layout: j, ready: (T, _) => v.waitForBytes(T, _), has: (T) => v.has(T) }];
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
      const m = i[f].layout.frameOffsets.length, k = Bk.filter(([, S]) => m > S + 2);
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
      const g = await u.decodeAudioData(Il(S, v, { firstFrame: m, endFrame: k }).buffer);
      if (!o()) return;
      if (!Ef(g.getChannelData(0))) {
        d.push(`${f}@${m}: hiljainen`);
        continue;
      }
      const j = await u.decodeAudioData(S.slice(0, v.frameOffsets[k]).buffer);
      if (!o()) return;
      const T = zk(j.getChannelData(0), g.getChannelData(0), v, m);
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
    return this.rate && i !== this.rate ? this.rate / Nf(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(Gk * this.rate) / i) * i;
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
        const { bytes: g, layout: j } = o[v], T = $l(j, d, h, this.decoderDelay ?? 0), _ = await m.decodeAudioData(Il(g, j, T).buffer);
        return { track: v, buffer: _, plan: T };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: g, plan: j } of S) {
        const T = i.buffers[v];
        for (let _ = 0; _ < T.numberOfChannels; _++) {
          const w = g.getChannelData(Math.min(_, g.numberOfChannels - 1)).subarray(j.skip, j.skip + h);
          T.copyToChannel(w, _, 0), w.length < h && (T.copyToChannel(new Float32Array(h - w.length), _, w.length), this.record("pala-lyhyt", { track: v, start: d, puuttuu: h - w.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: d / this.rate, length: h / this.rate, kesto: Math.round(this.now() - f) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const d = Ct.map((h) => Oh(i[h].layout, $l(i[h].layout, o, u, this.decoderDelay ?? 0).endFrame));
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
          const o = this.context.currentTime, u = this.now();
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= Qk) return;
          let d = i.nextTimeline;
          if (d >= this.length) {
            if (!this.looping) {
              i.ending = !0, this.obtain(0).catch(() => this.record("alku-esipurku-virhe")), this.endIfFinished(i);
              return;
            }
            d = 0;
          }
          if (this.awaitBytes(i, d)) return;
          const h = await this.obtain(d);
          if (this.session !== i) return;
          if (!h) {
            this.record("allas-taynna");
            return;
          }
          if (d === 0 && i.nextTimeline >= this.length && !this.looping) {
            i.ending = !0, this.endIfFinished(i);
            return;
          }
          if (i.nextFrame === null) {
            const m = this.nextToPrepare(h, d);
            if (m !== null && !await this.prepareNext(i, h, d, m)) return;
          }
          let f = 0;
          if (this.freshClockWait && this.needsFreshClock(i)) {
            const m = await this.freshClock(i);
            if (m === null) return;
            f = m;
          } else this.freshClockWait && this.freshNow() && (f = Math.min(qs / 1e3, this.fresh.step));
          this.schedule(i, h, d, this.clockLag(o, u), f);
        }
      } catch (o) {
        this.session === i && this.fail(o);
      } finally {
        this.pumping = !1, this.pumpQueued && (this.pumpQueued = !1, this.pump());
      }
    }
  }
  /**
   * #225 / L5.2: istunnon ensimmäinen osuus on altaan palan loppu (slot kattaa kohdan start). Jos osuus soi alle
   * PREPARE_SECONDS eikä seuraava pala (kappaleen lopussa loopin alku) ole valmiina, palauttaa sen aikajanakohdan,
   * muuten null. Puuttuvia tavuja ei odoteta: verkko-odotus kulkee awaitBytesin kautta ja näkyy käyttäjälle.
   * Synkroninen, jotta tavallinen aloitus ajastuu samalla kierroksella kuin ennen korjausta.
   */
  nextToPrepare(i, o) {
    const u = i.start + i.length;
    if ((u - o) / this.rate >= Yk) return null;
    let d = u;
    if (d >= this.length) {
      if (!this.looping) return null;
      d = 0;
    }
    const h = this.data, f = this.gen;
    if (!h) return null;
    const m = (k) => k.gen === f && d >= k.start && d < k.start + k.length;
    return this.slots.some((k) => k.ready && m(k)) || !this.pending.some(m) && this.missingBytes(h, d, Math.min(this.segmentLength, this.length - d)) ? null : d;
  }
  /**
   * Purkaa seuraavan palan ennen istunnon aloitusta, jolloin molemmat ajastetaan samalla kierroksella ja saumat
   * pysyvät palarajoilla. Ensimmäisen palan paikka varataan odotuksen ajaksi, jottei seuraavan palan purku käytä
   * sitä. Palauttaa false, jos istunto vaihtui odotuksen aikana.
   */
  async prepareNext(i, o, u, d) {
    const h = this.now();
    o.users++;
    try {
      await this.obtain(d);
    } finally {
      o.users = Math.max(0, o.users - 1);
    }
    return this.record("esivalmistelu", { kohta: u / this.rate, seuraava: d / this.rate, kesto: Math.round(this.now() - h) }), this.session === i;
  }
  /**
   * Tarvitaanko tuore kello ennen ajastusta: istunnon ensimmäinen pala (tuore aloitus, L5.2), suoran kellon myöhästynyt
   * pala (L5.2) tai #225 / L5.3: muun kellon jatkopala lähellä saumaa, jos tuoretta havaintoa ei ole. Silloin päätös
   * myöhästymisestä tehdään vasta, kun kello on juuri päivittynyt (vanhentunut tilannekuva näyttäisi ennakkoa, jota ei ole).
   */
  needsFreshClock(i) {
    if (i.nextFrame === null) return !0;
    const o = this.context.sampleRate, u = i.nextFrame - Math.ceil(this.context.currentTime * o);
    return this.clockKind === "suora" ? u < Fl : u >= Math.max(Zk * o, 2 * this.lateLimit()) ? !1 : !this.freshNow();
  }
  /** Onko viimeisin tuoreen kellon havainto yhä voimassa (kello ei ole muuttunut, havainnosta ≤ FRESH_VALID_MS). */
  freshNow() {
    const i = this.fresh;
    return i !== null && this.context.currentTime === i.clock && this.now() - i.wall <= qk;
  }
  /**
   * #225 / L5.3: kuinka monta kehystä renderöinti voi olla kontekstin kellon lukeman edellä. Pala, jonka ennakko on
   * tätä pienempi, ajastetaan tuoreena aloituksena (ilmoitettu alivuoto). Ks. SNAPSHOT_STEPS.
   */
  lateLimit() {
    if (this.clockKind === "suora") return Fl;
    const i = this.context.sampleRate, o = this.fresh, u = o !== null && this.context.currentTime === o.clock, d = u && o.step > 0 ? o.step : ty, h = u ? (o.gap + Math.max(0, this.now() - o.wall)) / 1e3 : qs / 1e3;
    return Fl + Math.ceil((Xk * d + h) * i);
  }
  setClockKind(i, o, u) {
    this.clockKind !== i && (this.clockKind = i, this.record("kello", { laji: i, ms: Math.round(o * 10) / 10, peruste: u }));
  }
  /**
   * #225 / L5.3: mittaa kerran, muuttuuko kontekstin kello saman tehtävän aikana (suora) vai vain tehtävien välissä
   * (tilannekuva). Ajetaan omana tehtävänään tuoreen aloituksen jälkeen, jolloin kello käy ja aloitus on jo välitetty
   * äänigraafille. Kesto: suora kello ≤ yksi päivitysväli (Linux-CI ≤ 21 ms), tilannekuva CLOCK_PROBE_MS kerran.
   * Jos kello ei etene lainkaan (keskeytetty konteksti), laji jää tuntemattomaksi ja koe toistetaan myöhemmin.
   */
  probeClock(i) {
    if (this.clockProbePending = !1, this.clockKind !== null || this.session !== i) return;
    const o = this.context.state;
    if (o !== void 0 && o !== "running") return;
    const u = this.context.currentTime, d = this.now();
    for (let h = 0; h < 1e7; h++) {
      const f = this.now() - d;
      if (this.context.currentTime !== u) {
        this.setClockKind("suora", f, "koe");
        return;
      }
      if (f >= ey) break;
    }
    this.clockProbePending = !0, (async () => {
      const h = this.now();
      for (let f = 0; f < 100 && this.context.currentTime === u && this.now() - h < qs && this.session === i; f++)
        await this.yieldTask();
      this.clockProbePending = !1, this.clockKind === null && this.context.currentTime !== u && this.setClockKind("tilannekuva", this.now() - d, "koe");
    })();
  }
  /**
   * #225 / L5.2: odottaa, kunnes kontekstin kello päivittyy (enintään FRESH_CLOCK_MAX_MS), jolloin pääsäikeen kello on
   * tuore juuri ajastushetkellä. Palauttaa havaitun päivitysvälin sekunteina (0, jos kello ei päivittynyt; enintään
   * FRESH_CLOCK_MAX_MS) tai null, jos istunto vaihtui. Väli lisätään aloituksen ennakkoon: äänigraafi voi renderöidä
   * enintään yhden päivitysvälin pääsäikeen kellon edellä (Chromium 128 kehystä ≈ 3 ms, Firefox Linux-CI:ssä 2688).
   */
  async freshClock(i) {
    const o = this.context.currentTime, u = this.now();
    let d = u;
    for (let m = 0; m < 100 && this.context.currentTime === o && this.now() - u < qs; m++)
      if (d = this.now(), await this.yieldTask(), this.session !== i) return null;
    if (this.session !== i) return null;
    const h = this.now(), f = Math.max(0, this.context.currentTime - o);
    return this.fresh = { clock: this.context.currentTime, wall: h, gap: f > 0 ? h - d : h - u, step: f }, Math.min(qs / 1e3, f);
  }
  /**
   * #225 / L5.2: kuinka paljon kontekstin kello (pääsäikeen currentTime) jäi seinäkellosta jälkeen purun odotuksen
   * aikana. Firefoxin pääsäikeen kello voi purun jälkeen olla äänigraafia jäljessä kokonaisen kierroksen (Linux-CI:ssä
   * 2688 kehystä): 50 ms:n päähän ajastettu aloitus osui jo renderöityyn kierrokseen ja alkoi 288 kehystä myöhässä
   * (docs/qa/225-l52-saumakorjaus/). Tuore aloitus siirretään tämän verran myöhemmäksi. Chromiumissa ja WebKitissä
   * kello etenee odotuksen ajan, jolloin viive on noin 0.
   */
  clockLag(i, o) {
    return Math.max(0, (this.now() - o) / 1e3 - (this.context.currentTime - i));
  }
  /**
   * Ajastaa palan kaikki raidat samaan kehykseen. lag on purun aikainen kellon jälki (clockLag) ja step tuoreen kellon
   * havaittu päivitysväli (L5.2); ne siirtävät tuoretta aloitusta myöhemmäksi.
   */
  schedule(i, o, u, d = 0, h = 0) {
    const f = this.context.sampleRate, m = u - o.start, k = o.length - m, S = Math.round(k * f / this.rate);
    let v = this.createSources(o);
    const g = this.context.currentTime, j = this.lateLimit(), T = (P) => Math.ceil((P + d + Math.max(Rk + h, j / f)) * f);
    let _ = i.nextFrame ?? T(g);
    i.nextFrame !== null && i.nextFrame < Math.ceil(g * f) + j && (this.underrun(i.nextFrame, g, j, d + h, !1), _ = T(g)), this.startSources(v, _, S, m);
    const w = this.context.currentTime;
    w !== g && this.clockKind === null && this.setClockKind("suora", 0, "ajastus"), _ < Math.ceil(w * f) + Ah && (this.discardSources(v), this.underrun(_, w, Ah, d + h, !0), _ = T(w), v = this.createSources(o), this.startSources(v, _, S, m));
    const E = _ / f, D = { slot: o, frame: _, timelineStart: u, length: k, sources: v, done: !1 };
    o.users++, v[0].onended = () => this.finished(i, D), i.items.push(D), i.items.length === 1 ? (this.record("soitto", { when: E, offset: u / this.rate, contextTime: this.context.currentTime, kellonViive: Math.round((d + h) * 1e3) }), this.queueClockProbe(i)) : this.record("pala-ajastettu", { when: E, offset: u / this.rate, pituus: k / this.rate }), i.nextFrame = _ + S, i.nextTimeline = u + k;
  }
  underrun(i, o, u, d, h) {
    const f = this.context.sampleRate;
    this.record("alivuoto", {
      myohassa: Math.round((o * f - i) / f * 1e3),
      kellonViive: Math.round(d * 1e3),
      ennakko: i - Math.ceil(o * f),
      raja: u,
      kello: this.clockKind ?? "tuntematon",
      ...h ? { kilpailu: !0 } : {}
    });
  }
  createSources(i) {
    return Ct.map((o) => {
      const u = this.context.createBufferSource();
      return u.buffer = i.buffers[o], u.connect(this.inputs[o]), u;
    });
  }
  startSources(i, o, u, d) {
    const h = this.context.sampleRate;
    for (const f of i)
      f.start(o / h, d / this.rate), f.stop((o + u) / h);
  }
  discardSources(i) {
    for (const o of i) {
      o.onended = null;
      try {
        o.stop();
      } catch {
      }
      o.disconnect();
    }
  }
  /** #225 / L5.3: kellon lajin koe omana tehtävänään istunnon tuoreen aloituksen jälkeen (kerran soittimen elinaikana). */
  queueClockProbe(i) {
    this.clockKind !== null || this.clockProbePending || !this.clockProbeTask || !this.freshClockWait || (this.clockProbePending = !0, this.clockProbeTask(() => this.probeClock(i)));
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
const iy = 250, sy = 1e3, Cf = 0.5, ry = 2e3, ay = 4e3;
class oy {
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
  status(i = iy) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const d = this.samples[u], h = o.wall - d.wall;
      if (h < i) continue;
      return (o.context - d.context) * 1e3 < Cf * h ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function tu(s, i, o) {
  return new Promise((u, d) => {
    const h = setTimeout(() => d(new Error(`${o}: aikaraja ${i} ms`)), i);
    s.then((f) => {
      clearTimeout(h), u(f);
    }, (f) => {
      clearTimeout(h), d(f);
    });
  });
}
async function ly(s, i = ay) {
  try {
    await tu(s.resume(), i, "resume");
  } catch {
  }
}
async function uy(s, i = ry) {
  try {
    return s.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof s.suspend == "function" && s.state === "running" && await tu(s.suspend(), i, "suspend"), s.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await tu(s.resume(), i, "resume"), s.state !== "running" ? { ok: !1, reason: `tila ${s.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", d = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${d}` : d };
  }
}
async function cy(s, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (d) => new Promise((h) => setTimeout(h, d))
} = {}) {
  const d = s(), h = o();
  await u(i);
  const f = (s() - d) * 1e3, m = o() - h;
  return f >= Cf * Math.max(i, m);
}
const dy = 2e3, Bl = { visible: !1, text: "", percent: null, announce: "" };
function hy(s) {
  return s.complete ? 100 : s.total ? Math.min(99, Math.floor(s.received / s.total * 100)) : null;
}
class fy {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), Bl;
    if (!i.complete) {
      this.doneUntil = 0;
      const d = hy(i);
      if (d === null && o === "ladataan") return Bl;
      this.sawIncomplete = !0;
      const h = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, d === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: h } : { visible: !0, text: `Ladattu ${d} %`, percent: d, announce: h };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + dy, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : Bl;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const my = { visible: !1, text: "", percent: null, announce: "" }, py = 1e3;
function vy({ read: s, state: i }) {
  const o = b.useRef(new fy()), [u, d] = b.useState(my), h = b.useRef(s);
  h.current = s, b.useEffect(() => {
    const m = setInterval(() => {
      const k = h.current(), S = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      d((v) => v.visible === S.visible && v.text === S.text && v.percent === S.percent && (S.announce === "" || v.announce === S.announce) && (S.visible || v.announce === "") ? v : { ...S, announce: S.visible ? S.announce || v.announce : "" });
    }, py);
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
const ky = b.memo(vy, (s, i) => s.state === i.state), fu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), yy = fu.get("soitin") === "vanha", cn = !yy, Tf = cn && typeof navigator < "u" && navigator.webdriver === !0, gy = Tf && fu.get("naytetaajuus") === "44100" ? 44100 : 48e3, xy = cn && fu.get("lataus") !== "koko";
function jy() {
  const s = new URL(location.href);
  return s.searchParams.set("soitin", "vanha"), s.pathname + s.search + s.hash;
}
const Sy = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let Mf = null;
function wy() {
  return yk(new URLSearchParams(location.search).get("kappale")) ?? Mf ?? kk;
}
function Ey(s) {
  Mf = s;
  const i = new URL(location.href);
  xf(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", gk(s)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const Ny = {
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
function Ih(s, i) {
  try {
    s.currentTime = i;
  } catch {
  }
}
function Fh(s) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const i = Math.floor(s);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Cy({ onBack: s }) {
  const i = b.useRef(null), o = b.useRef(null), u = b.useRef(null), d = b.useRef(0), h = b.useRef(new lf()), f = b.useRef(null), m = b.useRef(null), k = b.useRef(0), S = b.useRef(new oy()), v = b.useRef(!1), g = b.useRef(!1), j = b.useRef(!1), [T, _] = b.useState(""), [w, E] = b.useState(!1), [D, P] = b.useState("tyhja"), [V, B] = b.useState(!1), [z, Z] = b.useState(wy), $ = Ny[z], [A, K] = b.useState(!1), [W, me] = b.useState(!0), [Te, X] = b.useState(!0), [se, U] = b.useState(!1), [de, ce] = b.useState(!1), [Q, le] = b.useState(!1), [J, C] = b.useState(uv), [x] = b.useState(() => wv()), ee = b.useRef(null), [ve, _e] = b.useState(""), [H, ie] = b.useState(0), [be, De] = b.useState(0), [ne, ae] = b.useState("");
  function oe(I = !1, he, re) {
    const ue = i.current;
    if (ue)
      for (const fe of [o.current, u.current])
        fe && (!he || fe === he) && h.current.align(ue, fe, I, void 0, re);
  }
  function Se() {
    return [
      ["backing", i.current, !0],
      ["guitar", o.current, W],
      ["vocals", u.current, Te]
    ];
  }
  function Pe(I = J, he) {
    if (cn) {
      const re = m.current?.player;
      if (re) for (const [ue, , fe] of Se()) re.setLevel(ue, Cl(ue, I, he?.[ue] ?? fe));
      return;
    }
    for (const [re, ue, fe] of Se()) {
      if (!ue) continue;
      const xe = Cl(re, I, he?.[re] ?? fe);
      if (x === "webaudio" && ee.current?.routed(ue))
        ee.current.setLevel(ue, xe);
      else
        try {
          ue.volume = Cl(re, I);
        } catch {
        }
    }
  }
  function ye(I) {
    C(I), cv(I), Pe(I);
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
      ie(0), De(0), ae(""), E(!1), _(""), Z(I), Ey(I);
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
    const re = Math.max(0, Math.min(I, Number.isFinite(he.duration) ? he.duration : I));
    f.current = re, ie(re), Ih(he, re);
  }
  function Ae(I) {
    const he = f.current;
    if (he === null || I !== i.current || I.seeking) return;
    const re = Number.isFinite(I.duration) ? Math.min(he, I.duration) : he;
    if (re !== he && (f.current = re, ie(re)), Math.abs(I.currentTime - re) < $h) return;
    const ue = I.seekable;
    for (let fe = 0; fe < ue.length; fe++)
      if (ue.start(fe) <= re && re <= ue.end(fe)) {
        Ih(I, re);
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
  function Ge() {
    if (m.current) return m.current;
    try {
      const I = $k({ sampleRate: gy }), he = new Dl(I, { progressive: xy });
      return he.onStateChange = P, he.onWaitingChange = B, he.onError = (re) => {
        const ue = he.position();
        f.current = ue, K(!1), ie(ue), ae(`Toisto keskeytyi (${re}). Paina Soita uudelleen.`);
      }, he.onEnded = () => {
        K(!1), ie(he.duration);
      }, I.onstatechange = () => {
        I.state === "interrupted" && (j.current = !0), I.state !== "running" && he.playing && (ie(he.pause()), K(!1));
      }, S.current.reset(), v.current = !1, m.current = { context: I, player: he }, j.current = !1, Pe(), he.setLoop(se), Tf && (window.__kappaleD1 = { context: I, player: he }), m.current;
    } catch (I) {
      return ae("Web Audio ei ole käytettävissä tässä selaimessa. " + (I instanceof Error ? I.message : "")), E(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const I = m.current;
    m.current = null, I && (I.context.onstatechange = null, I.player.dispose(), I.context.close().catch(() => {
    })), S.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function Xe(I, he) {
    g.current = !0, _("Palautetaan ääntä…");
    try {
      const re = await uy(I), ue = re.ok && await cy(() => I.currentTime);
      if (he !== k.current) return !1;
      if (S.current.reset(), ue)
        return v.current = !1, !0;
      if (re.reason?.startsWith("NotAllowedError"))
        return ae("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const fe = f.current ?? m.current?.player.position() ?? 0;
      return Fe(), f.current = fe, ie(fe), P("tyhja"), ae("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, _("");
    }
  }
  function st() {
    const I = m.current?.player, he = f.current ?? (I?.state === "valmis" ? I.position() : H);
    Fe(), f.current = he > 0 ? he : null, ie(he), P("tyhja");
  }
  async function Lt() {
    if (g.current) return;
    _("");
    const I = m.current?.player;
    if (I && (I.state === "ladataan" || I.state === "puretaan")) {
      k.current++, I.cancel();
      return;
    }
    j.current && m.current && !A && st();
    const he = Ge();
    if (!he) return;
    const { context: re, player: ue } = he;
    if (A) {
      ie(ue.pause()), K(!1);
      return;
    }
    const fe = re.state === "running" ? Promise.resolve() : ly(re);
    ae(""), E(!1);
    const xe = ++k.current;
    if (ue.state !== "valmis") {
      const tt = await ue.load({ backing: $.backing, guitar: $.guitar, vocals: $.vocals });
      if (xe !== k.current) return;
      if (tt === "virhe") {
        const vt = ue instanceof Dl ? ue.errorKind : "lataus", St = vt === "kalibrointi" || vt === "naytetaajuus";
        ae(St ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ue.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), E(St);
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
    if (re.state !== "running") {
      ae(`Ääni ei käynnistynyt (Web Audio: ${re.state}). Paina Soita uudelleen.`);
      return;
    }
    if (v.current || S.current.status() === "stalled") {
      if (!await Xe(re, xe) || xe !== k.current) return;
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
  async function rt() {
    if (cn) {
      await Lt();
      return;
    }
    const I = i.current, he = o.current, re = u.current;
    if (!I || !he || !re) return;
    if (A) {
      ge();
      return;
    }
    ae("");
    const ue = f.current ?? I.currentTime;
    if (Number.isFinite(I.duration) && ue >= I.duration - 0.05 && $e(0), Ae(I), x === "webaudio") {
      const Oe = ee.current ??= new Cv(), tt = Oe.unlock() && [I, he, re].map((vt) => Oe.route(vt)).every(Boolean);
      _e(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Pe(), he.muted = !W, re.muted = !Te, oe(!0, void 0, hv);
    const fe = ++d.current;
    W || he.pause(), Te || re.pause();
    const xe = [I, ...W ? [he] : [], ...Te ? [re] : []];
    if (!of(xe)) {
      mv(xe);
      const Oe = await pv(xe, fv, () => fe !== d.current);
      if (Oe === "ohitettu" || fe !== d.current) return;
      if (Oe === "virhe") {
        ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (h.current.hold(performance.now() + rh), await Promise.all(xe.map((Oe) => Oe.play())), fe !== d.current) return;
      if (h.current.hold(performance.now() + rh), oe(), K(!0), x === "webaudio" && ee.current?.routed(I)) {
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
  function Ve(I, he, re) {
    if (!I) return;
    if (I.muted = !he, !he) {
      I.pause();
      return;
    }
    !i.current || !A || (oe(!0, I), I.play().catch(() => ae(re + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function nt(I) {
    me(I), Pe(J, { guitar: I }), Ve(o.current, I, "Kitararaita");
  }
  function Tt(I) {
    X(I), Pe(J, { vocals: I }), Ve(u.current, I, "Lauluraita");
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
    const I = S.current, he = () => {
      I.reset(), document.hidden && m.current && (j.current = !0);
    };
    document.addEventListener("visibilitychange", he);
    const re = Sy(), ue = () => {
      re?.state === "interrupted" && m.current && (j.current = !0);
    };
    re?.addEventListener?.("statechange", ue);
    const fe = setInterval(() => {
      const xe = m.current;
      if (!xe || document.hidden || xe.context.state !== "running" || g.current) {
        I.reset();
        return;
      }
      I.sample(xe.context.currentTime, performance.now()), !(!xe.player.playing || I.status(sy) !== "stalled") && (v.current = !0, ie(xe.player.pause()), K(!1), ae("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(fe), document.removeEventListener("visibilitychange", he), re?.removeEventListener?.("statechange", ue);
    };
  }, []), b.useEffect(() => {
    Pe();
  }, [z]), b.useEffect(() => {
    m.current?.player.setLoop(se);
  }, [se]), b.useEffect(() => {
    if (!cn || !A) return;
    let I = 0, he = "", re = 0;
    const ue = () => {
      const fe = m.current?.player;
      if (fe?.playing) {
        const xe = fe.audiblePosition(), Oe = hu(xe, z), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
        (tt !== he || vt - re > 250) && (he = tt, re = vt, ie(xe));
      }
      I = requestAnimationFrame(ue);
    };
    return I = requestAnimationFrame(ue), () => cancelAnimationFrame(I);
  }, [A, z]), /* @__PURE__ */ a.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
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
          rt();
        }, children: A ? "■ Tauko" : D === "ladataan" || D === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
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
              checked: se,
              onChange: (I) => U(I.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": x, children: [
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
          /* @__PURE__ */ a.jsx("a", { href: jy(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      T && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: T }),
      cn && V && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(ky, { state: D, read: () => {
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
            loop: se,
            onLoadedMetadata: (I) => {
              I.currentTarget === i.current && (De(I.currentTarget.duration), Ae(I.currentTarget));
            },
            onProgress: (I) => Ae(I.currentTarget),
            onCanPlay: (I) => Ae(I.currentTarget),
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
            muted: !W,
            loop: se,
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
            loop: se,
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
      /* @__PURE__ */ a.jsx(bk, { version: z, position: H, loop: se, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), le((he) => !he);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(Lk, { open: Q })
    ] })
  ] });
}
const nu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Pa = (s, i = 1) => s.toFixed(i).replace(".", ",").replace("-", "−"), bf = (s) => {
  const i = Math.round(s);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, iu = (s) => s ? s.label || "Järjestelmän oletustulo" : "";
function Ty(s, i, o, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (s) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${iu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function _f({ frame: s, threshold: i }) {
  const o = s?.rms ?? 0, u = cs(o), d = (s?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${d}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${Pa(Math.max(-60, u), 0)} desibeliä${o >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${ch(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${ch(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function My({ mic: s, frame: i, heard: o, s: u, now: d }) {
  const h = hf(s.phase, i), f = o && d - o.at < 1500 ? o : null, m = h === "pitch" || h === "untuned" || f ? f ? `Kuulen: ${ze(f.midi, u.flats, !0)} · ${bf(f.cents)} senttiä${f.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : h === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : h === "silent" ? "Kuuntelen… soita sävel" : nu[h];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${h}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    s.phase === "on" && /* @__PURE__ */ a.jsx(_f, { frame: i, threshold: u.minRms })
  ] });
}
function by({ mic: s, frame: i, heard: o, accepted: u, now: d, s: h, change: f, devices: m, locked: k, calibrating: S, calibration: v, onTest: g, onStop: j, onCalibrate: T }) {
  const _ = b.useId(), w = hf(s.phase, i), E = s.purpose === "test" && s.phase !== "off" && s.phase !== "error", D = s.phase === "on", P = o && d - o.at < 1500 ? o : null, V = P && (w === "pitch" || w === "untuned"), B = D && (i?.peak ?? 0) >= 0.98, z = s.phase === "error" ? [] : Ty(w, h, s.info, B), Z = !h.device || m.some((A) => A.deviceId === h.device), $ = (A, K) => f({ ...h, [A]: K });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${_}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${_}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: h.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${w}`, "data-testid": "mic-state", "data-reading": w, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      s.phase === "error" ? s.error : nu[w],
      w === "pitch" && P ? ` ${ze(P.midi, h.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: s.phase === "on" ? `Mikrofoni kuuntelee: ${iu(s.info)}.` : s.phase === "error" ? s.error : nu[s.phase] }),
    s.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    D && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          iu(s.info),
          s.info && s.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${s.info.channels}` : "",
          s.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(_f, { frame: i, threshold: h.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Pa(Math.max(-60, cs(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: P ? ze(P.midi, h.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: P ? `${Pa(P.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: P ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          bf(P.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${P.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, P.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: P ? `${Math.round(P.clarity * 100)} %` : i?.clarity !== void 0 && w === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(h.clarity * 100)} %` : "–" })
      ] })
    ] }),
    D && u && d - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      ze(u.midi, h.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    z.length > 0 && D && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: z.map((A) => /* @__PURE__ */ a.jsx("li", { children: A }, A)) }),
    s.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      E ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: j, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: h.input === "mic" && s.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      E && D && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: S, onClick: T, children: S ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && s.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${_}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${_}-device`, value: h.device, onChange: (A) => $("device", A.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !Z && /* @__PURE__ */ a.jsx("option", { value: h.device, children: "Aiemmin valittu laite" }),
              m.map((A, K) => /* @__PURE__ */ a.jsx("option", { value: A.deviceId, children: A.label || `Äänitulo ${K + 1}` }, A.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-rms`, children: [
              "Äänikynnys · ",
              Pa(cs(h.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: h.minRms, onChange: (A) => $("minRms", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(h.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: h.clarity, onChange: (A) => $("clarity", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-stability`, children: [
              "Vakaa sävel vähintään · ",
              h.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-stability`, type: "range", min: "120", max: "800", step: "20", value: h.stability, onChange: (A) => $("stability", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-cents`, children: [
              "Vireen toleranssi · ±",
              h.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-cents`, type: "range", min: "10", max: "45", step: "1", value: h.cents, onChange: (A) => $("cents", Number(A.target.value)) })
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
const _y = (s) => s.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[s.scale]) : Mi[s.mode === "caged" ? "maj" : s.chord].tones, Dh = (s, i) => _y(s).find(([o]) => o === i)?.[1], Pf = (s) => s.mode === "scale" || s.mode === "chord" || s.mode === "caged", Py = (s) => s.direction === "up" ? "ylöspäin" : "alaspäin";
function Ay(s, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : s.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Ly(s, i, o, u, d) {
  return i.choices === "degree" ? `Oikein! ${sr(s.root, i.interval, i.degree)} on ${i.degree}. aste.` : Pf(s) ? `Oikein! ${i.degree}. aste on ${sr(s.root, i.interval, i.degree)}.` : s.mode === "interval" ? `Oikein! ${ze(i.reference, s.flats, !0)} → ${i.name} on ${rr[i.interval]} ${Py(i)}.` : s.mode === "notes" ? o === "board" && d ? `Oikein! ${ze(d.midi, s.flats)} on ${Vh[d.string]}: ${bi(d.fret)}.` : `Oikein! Soitit sävelen ${ze(u, s.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Ry(s, i, o, u, d) {
  if (o === "note") return `Ei ${ze(u, s.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${Dh(s, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!d) return "Vastaus ei osunut. Yritä uudelleen.";
  const h = Je(d.midi) === Je(i.midi);
  if (s.mode === "notes")
    return d.string !== i.position.string ? `Tuo on ${tn[d.string]}-kieli. Etsi sävel ${au[i.position.string]}.` : h ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(d.midi, s.flats)}. Etsi ${i.name}.`;
  if (Pf(s)) {
    const f = Je(d.midi - s.root), m = Dh(s, f), k = s.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? h && i.check === "pitch" && d.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : h ? `Oikea sävel, mutta ${s.mode === "caged" ? "muodon" : s.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${sr(s.root, f, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(d.midi, s.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return h ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(d.midi, s.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Oy(s, i, o) {
  const u = ze(o, s.flats, !0);
  return Je(o) === Je(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function Af(s, i = !1) {
  const o = s.split(":"), u = (f) => Number(o[f]), d = (...f) => f.every((m) => Number.isInteger(u(m))), h = (f, m) => tn[f] ? `${tn[f]}-kieli, ${bi(m)}` : null;
  switch (o[0]) {
    case "notes":
      return d(1, 2) ? h(u(1), u(2)) : null;
    case "ear-note":
      return d(1) ? `Kuultu sävel ${ze(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && d(1) ? `Kuule ja toista: ${ze(u(1), i, !0)}` : d(1, 2) && h(u(1), u(2)) ? `Kuule ja toista: ${h(u(1), u(2))}` : null;
    case "interval":
      return d(1) && rr[u(1)] ? `${rr[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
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
function Bh(s) {
  return Object.entries(s).flatMap(([i, o]) => {
    const [u, d, h, ...f] = i.split(":");
    return !f.length || !["solo", "guided"].includes(h) ? [] : [{ key: i, input: u, check: d, guided: h === "guided", item: f.join(":"), mode: f[0], stat: o }];
  });
}
const su = (s) => (s / 1e3).toFixed(1).replace(".", ",") + " s", $y = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Iy(s) {
  const i = s.solo === void 0 ? `${s.first}/${s.count} heti oikein` : s.solo ? `itsenäisesti ${s.soloFirst ?? 0}/${s.solo} heti oikein${s.count > s.solo ? ` · ${s.count - s.solo} vihjeen kanssa` : ""}` : `${s.count} vastausta vihjeen kanssa`;
  return `${new Date(s.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${rs(s.mode)}${s.hints ? ` · ${$a[s.hints].title}` : ""} · ${i} · keskimäärin ${su(s.ms / Math.max(1, s.count))}${s.complete ? "" : " · keskeytetty"}`;
}
function Fy({ store: s, s: i, locked: o, changed: u }) {
  const [d, h] = b.useState(""), f = b.useRef(null), { recent: m, sessions: k, stats: S } = s.data, v = _i(i), g = Hh(i), j = [...new Set(m.map((P) => P.mode))].map((P) => {
    const V = m.filter((B) => B.mode === P);
    return { mode: P, ...Hl(V), last: Math.max(...V.map((B) => B.at)) };
  }).sort((P, V) => V.last - P.last), T = Bh(S).filter((P) => !P.guided && P.mode === i.mode && P.input === v && P.check === g && P.stat.attempts >= 3).map((P) => ({ ...P, score: ou(P.stat), text: Af(P.item, i.flats) })).filter((P) => P.text && P.score < 0.8).sort((P, V) => P.score - V.score).slice(0, 5), _ = Bh(S).reduce((P, V) => P + V.stat.attempts, 0);
  function w() {
    const P = new Blob([JSON.stringify(s.data, null, 2)], { type: "application/json" }), V = URL.createObjectURL(P), B = document.createElement("a");
    B.href = V, B.download = "musiikin-kartta-harjoittelu.json", B.click(), setTimeout(() => URL.revokeObjectURL(V), 1e3);
  }
  async function E(P) {
    if (P)
      try {
        const V = await P.text();
        if (_ && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        s.restore(V), h("Varmuuskopio palautettu."), u();
      } catch {
        h("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        f.current && (f.current.value = "");
      }
  }
  function D() {
    window.confirm("Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät. Tätä ei voi perua.") && (s.clearProgress(), h("Harjoitustulokset poistettu."), u());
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
        /* @__PURE__ */ a.jsx("tbody", { children: j.map((P) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: rs(P.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: P.count }),
          /* @__PURE__ */ a.jsx("td", { children: P.solo ? `${P.soloFirst}/${P.solo} · ${Math.round(P.soloFirst / P.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: P.guided }),
          /* @__PURE__ */ a.jsx("td", { children: su(P.ms / P.count) })
        ] }, P.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    T.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        rs(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: T.map((P) => /* @__PURE__ */ a.jsxs("li", { children: [
        P.text,
        " · viime aikoina ",
        Math.round(ar(P.stat) * 100),
        " % heti oikein · ",
        su(or(P.stat))
      ] }, P.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: _ ? `Harjoituksessa ${rs(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        $y[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(Gp, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: S, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      k.length ? /* @__PURE__ */ a.jsx("ul", { children: k.slice(-10).reverse().map((P) => /* @__PURE__ */ a.jsx("li", { children: Iy(P) }, P.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Tulokset ovat vain tämän selaimen muistissa. Lataa varmuuskopio, jos haluat siirtää ne toiseen selaimeen tai säilyttää ne selaintietojen tyhjennyksen yli." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: w, children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => f.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: f, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (P) => {
          E(P.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !_, onClick: D, children: "Poista harjoitustulokset" })
      ] }),
      d && /* @__PURE__ */ a.jsx("p", { role: "status", children: d })
    ] }),
    s.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: s.warning })
  ] });
}
function Dy() {
  try {
    return new Xd(localStorage);
  } catch {
    return new Xd();
  }
}
const zh = (s) => ({ minRms: s.minRms, minClarity: s.clarity, stabilityMs: s.stability, centsTolerance: s.cents }), By = (s) => (s / 1e3).toFixed(1).replace(".", ",") + " s", zy = [0, 2, 4, 5, 7, 9, 11];
function Vy(s) {
  return s.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : s.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : s.mode === "chord" ? s.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : s.mode === "scale" ? ["mp", "majp"].includes(s.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Ky() {
  const [s] = b.useState(Dy), [i, o] = b.useState(() => Rp(location.search, s.data.settings)), [, u] = b.useReducer((R) => R + 1, 0), d = b.useRef(null), h = b.useRef(new Gv()), f = b.useRef(new cr()), m = b.useRef(0), k = b.useRef(), S = b.useRef(), v = b.useRef(null), g = b.useRef(0), j = b.useRef(null), T = b.useRef(i);
  T.current = i;
  const [_, w] = b.useState({ phase: "off", purpose: "none" }), E = b.useRef(_), D = (R) => {
    E.current = R, w(R);
  }, [P, V] = b.useState(null), [B, z] = b.useState(null), [Z, $] = b.useState(null), [A, K] = b.useState(0), [W, me] = b.useState([]), [Te, X] = b.useState(!1), [se, U] = b.useState(!1), [de, ce] = b.useState(""), [Q, le] = b.useState("info"), [J, C] = b.useState(""), [x, ee] = b.useState(0), [ve, _e] = b.useState([]), [H, ie] = b.useState([]), [be, De] = b.useState(null), [ne, ae] = b.useState(!1), [oe, Se] = b.useState(""), [Pe, ye] = b.useState(""), [ge, we] = b.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : xf(R.get("kappale")) ? "songs" : sv(R.get("polku"));
  }), [$e, Ae] = b.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.get("polku") === "otelauta" && R.get("harjoitus") === "savelten-etsinta";
  });
  function Be() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), Ae(!0);
  }
  function Ge() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), Ae(!1);
  }
  function Fe() {
    we(null), Ae(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Xe = () => {
    Pv().then(me).catch(() => {
    });
  };
  function st() {
    clearTimeout(S.current), v.current = null, ae(!1);
  }
  function Lt() {
    V(null), z(null), $(null);
  }
  function rt() {
    h.current.stop(), st(), D({ phase: "off", purpose: "none" }), Lt();
  }
  async function Ve(R) {
    if (h.current.active && E.current.phase === "on")
      return st(), D({ ...E.current, purpose: R }), h.current.rearm(), !0;
    D({ phase: "requesting", purpose: R }), Lt();
    try {
      const ke = await h.current.start(T.current.device, {
        ...zh(T.current),
        onFrame: (Qe) => he.current.frame(Qe),
        onStableNote: (Qe) => he.current.stable(Qe)
      }, () => he.current.lost());
      return ke ? (D({ phase: "on", purpose: R, info: ke }), Xe(), !0) : !1;
    } catch (ke) {
      return D({ phase: "error", purpose: "none", error: Wv(ke) }), !1;
    }
  }
  function nt(R) {
    v.current?.push(R.rms);
    const ke = performance.now();
    ke - g.current < 66 || (g.current = ke, V(R), K(ke), R.midi !== void 0 && R.frequency !== void 0 && z({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: ke }));
  }
  function Tt(R) {
    E.current.purpose === "test" ? $(R) : E.current.purpose === "round" && Ft(R.midi, "mic", void 0, R.heldMs);
  }
  function I() {
    const R = E.current.purpose === "round";
    st(), Lt(), D({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const ke = d.current;
    R && ke && ["active", "feedback", "paused"].includes(ke.phase) && (Oe(), U(!1), ke.pause(), C("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const he = b.useRef({ frame: nt, stable: Tt, lost: I });
  he.current = { frame: nt, stable: Tt, lost: I };
  function re(R) {
    const ke = Aa(R), Qe = ke.device !== T.current.device;
    T.current = ke, o(ke), s.settings(ke), C(""), h.current.active && (Qe && E.current.purpose === "test" ? (rt(), Ve("test")) : h.current.setOptions(zh(ke)));
  }
  function ue(R) {
    ye(""), d.current = null, Ae(!1), we(R);
  }
  function fe() {
    Se(""), Ve("test");
  }
  function xe() {
    E.current.phase !== "on" || E.current.purpose !== "test" || (st(), v.current = [], ae(!0), Se("Mitataan taustakohinaa kolme sekuntia. Älä soita."), S.current = setTimeout(() => {
      const R = v.current ?? [];
      if (st(), R.length < 10) {
        Se("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: ke, noise: Qe, loud: Jt } = Qv(R);
      re({ ...T.current, minRms: ke }), Se(`Taustakohina on ${Math.round(cs(Qe))} dB ja äänikynnys nyt ${Math.round(cs(ke))} dB. ${Jt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    m.current++, clearTimeout(k.current), f.current.stop();
  }
  function tt(R, ke) {
    if (!R.results.length) return;
    const Qe = Hl(R.results);
    s.session({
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
    _e([]), ie([]), De(null), C(""), ee(R.hintLevel), h.current.rearm(), le("info"), ce(""), u(), R.question?.sound.length && await vt(R);
  }
  async function Cn() {
    const R = T.current, ke = Kl(R);
    if (ke) {
      C(ke);
      return;
    }
    Oe();
    const Qe = m.current;
    if (C(""), Se(""), ye(""), Sa(R)) {
      X(!0);
      const ht = await Ve("round");
      if (Qe !== m.current) return;
      if (X(!1), !ht) {
        C("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else E.current.phase !== "off" && rt();
    const Jt = new iv(R, () => s.data.stats, (ht) => s.record(ht));
    try {
      Jt.start();
    } catch (ht) {
      E.current.purpose === "round" && rt(), C(ht instanceof Error ? ht.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    d.current = Jt, requestAnimationFrame(() => j.current?.scrollIntoView({ block: "start", behavior: "auto" })), await St(Jt);
  }
  function nn() {
    Oe(), X(!1), rt();
  }
  function Ft(R, ke, Qe, Jt = 0) {
    const ht = d.current, Dt = ht?.question;
    if (!ht || !Dt || ht.phase !== "active") return;
    const ks = ht.answer(R, ke, Qe, Jt);
    if (ks !== "ignored") {
      if (ks === "candidate")
        De(R), le("bad"), ce(Oy(ht.settings, Dt, R));
      else if (ks === "wrong")
        Qe ? _e((bt) => [...bt, Qe]) : ie((bt) => [...bt, R]), le("bad"), ce(Ry(ht.settings, Dt, ke, R, Qe));
      else if (De(null), le("good"), ce(Ly(ht.settings, Dt, ke, R, Qe)), tt(ht, !1), ht.settings.advance) {
        const bt = m.current;
        k.current = setTimeout(() => {
          bt === m.current && Tn();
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
    Oe(), U(!1), X(!1), (E.current.purpose === "round" || E.current.phase === "requesting") && rt();
    const ke = d.current;
    ke && (ke.stop(), tt(ke, R)), De(null), ee(0), _e([]), ie([]), C(""), ye(R ? "complete" : "stopped"), le("info"), ce(""), u();
  }
  function fs() {
    const R = d.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    Oe(), U(!1), R.pause();
    const ke = E.current.purpose === "round";
    ke && rt(), le("info"), ce(`Harjoitus on tauolla.${ke ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function dr() {
    const R = d.current;
    if (!R || R.phase !== "paused" || se) return;
    Oe();
    const ke = m.current;
    if (C(""), Sa(R.settings)) {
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
  function ms(R) {
    const ke = d.current;
    !ke || ke.phase !== "active" || (ke.useHint(R), ee(R), u());
  }
  const fi = b.useRef({ hidden: () => {
  }, restored: () => {
  } });
  fi.current = {
    hidden: () => {
      const R = d.current;
      R && ["active", "feedback"].includes(R.phase) || se ? fs() : E.current.phase !== "off" && E.current.phase !== "error" && (Oe(), X(!1), rt());
    },
    restored: () => {
      X(!1), U(!1), D({ phase: "off", purpose: "none" }), Lt(), u();
    }
  }, b.useEffect(() => {
    Xe();
    const R = () => Xe();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const ke = () => {
      m.current++, clearTimeout(k.current), clearTimeout(S.current), h.current.stop(), f.current.stop(), Hv(), d.current?.pause();
    }, Qe = () => {
      document.hidden && fi.current.hidden();
    }, Jt = (ht) => {
      ht.persisted && fi.current.restored();
    };
    return document.addEventListener("visibilitychange", Qe), window.addEventListener("pagehide", ke), window.addEventListener("pageshow", Jt), () => {
      ke(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Qe), window.removeEventListener("pagehide", ke), window.removeEventListener("pageshow", Jt);
    };
  }, []);
  const Ai = b.useRef(null), mi = `${d.current?.id}:${d.current?.index}:${d.current?.phase}:${se}`;
  b.useEffect(() => {
    const R = d.current, ke = j.current, Qe = document.activeElement;
    !R || !ke || !(Qe === document.body || ke.contains(Qe)) || (R.phase === "feedback" ? Ai.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !se && (Qe === document.body || Qe === Ai.current) && ke.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [mi]);
  const He = d.current, it = !!He && ["active", "paused", "feedback"].includes(He.phase), ot = it ? He.settings : i, kt = it ? He.question : void 0, Kt = !!kt && !!He?.answered, dn = it && He.phase === "paused" && !se && !Kt, Dn = it && He.phase === "active" && !se, ps = it ? null : Kl(i), vs = it || Te, hr = Pi(ot), Mn = Yp(ot), Bn = kt && !Kt ? x : 0, Li = kt ? nv(ot, kt, Kt ? 2 : Bn) : { marks: [], text: "" }, fr = [...new Map([...Li.marks, ...Kt ? [] : ve.map((R) => ({ ...R, label: ze(R.midi, ot.flats), kind: "wrong" }))].map((R) => [qe(R), R])).values()], mr = it && Sa(ot), pr = !!kt && !dn && (kt.choices === "position" || fr.length > 0), Mt = He ? Hl(He.results) : null, vr = !He || ot.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", kr = He && !it ? He.results.filter((R) => R.errors > 0 || R.hint) : [], [Da, dt] = Vy(ot), zn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
    zn,
    gn,
    /* @__PURE__ */ a.jsx(av, { onSelect: ue })
  ] }) : !it && ge === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx(ck, { onBack: Fe })
  ] }) : !it && ge === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    $e ? /* @__PURE__ */ a.jsx(dk, { onBack: Ge }) : /* @__PURE__ */ a.jsx(ov, { onBack: Fe, onNotes: Be })
  ] }) : !it && ge === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx(mk, { onBack: Fe })
  ] }) : !it && ge === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx(Cy, { onBack: Fe })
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
      /* @__PURE__ */ a.jsx("strong", { children: rs(ot.mode) }),
      " · ",
      th(ot)
    ] }) : ge === "legacy" ? /* @__PURE__ */ a.jsx(nh, { s: i, change: re, locked: vs, problem: ps }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(nh, { s: i, change: re, locked: vs, problem: ps })
    ] }),
    !it && (ge === "legacy" || Sa(i)) && /* @__PURE__ */ a.jsx(
      by,
      {
        mic: _,
        frame: P,
        heard: B,
        accepted: Z,
        now: A,
        s: i,
        change: re,
        devices: W,
        locked: Te,
        calibrating: ne,
        calibration: oe,
        onTest: fe,
        onStop: rt,
        onCalibrate: xe
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: j, onClickCapture: (R) => {
      R.detail > 1 && R.target.closest(".practice-board button, .answer-choices button") && R.stopPropagation();
    }, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: rs(ot.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: it ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${$a[ot.hints].title}${vr}${He.phase === "paused" && !se ? " · tauolla" : ""}` : Pe === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !it && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        He && He.results.length > 0 && Mt ? /* @__PURE__ */ a.jsxs("div", { className: "round-summary", "data-testid": "round-summary", children: [
          /* @__PURE__ */ a.jsx("h3", { children: Pe === "complete" ? "Kierros valmis" : "Harjoitus lopetettu" }),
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
              /* @__PURE__ */ a.jsx("dd", { children: By(Mt.ms / Mt.count) })
            ] })
          ] }),
          Mt.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          kr.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(kr.map((R) => Af(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: th(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Te ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: nn, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !!ps, onClick: () => {
          Cn();
        }, children: He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      it && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: dn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: dn ? "Kysymys palaa näkyviin, kun jatkat." : se ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Ay(ot, kt) }),
        He.hintLevel > 0 && !Kt && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: ot.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        mr && /* @__PURE__ */ a.jsx(My, { mic: _, frame: P, heard: B, s: ot, now: A }),
        kt.choices === "note" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (ot.accidentals ? Array.from({ length: 12 }, (R, ke) => ke) : zy).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Kt && R === kt.midi % 12 ? "right" : "", disabled: !Dn || H.includes(R), onClick: () => Ft(R, "note"), children: ze(R, ot.flats) }, R)) }),
        kt.choices === "degree" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (ot.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[ot.scale]) : Mi[ot.chord].tones).map(([R, ke]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Kt && R === kt.interval ? "right" : "", disabled: !Dn || H.includes(R), onClick: () => Ft(R, "degree"), children: ke }, R)) }),
        pr && /* @__PURE__ */ a.jsx(
          ci,
          {
            area: Mn,
            marks: fr,
            disabled: !Dn || kt.choices !== "position" || ot.input === "mic",
            onAnswer: (R) => Ft(R.midi, "board", R),
            caption: hr.fixed === "shape" ? `${ot.shape}-muodon alue` : hr.fixed === "box" ? `Boksin ${ot.box} alue` : "Otelauta"
          }
        ),
        !Kt && !dn && Bn > 0 && Li.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Li.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${Q}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: de }),
        be !== null && He.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), ce("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Ai, onClick: () => {
            Tn();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Kt && !se && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Bn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ms(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Bn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ms(2), children: "Näytä vastaus" }),
            Bn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(0), children: "Piilota vihje" })
          ] }),
          kt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !Dn, onClick: () => {
            vt(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !se ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Te, onClick: () => {
            dr();
          }, children: Te ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: fs, children: "Tauko" }),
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
        /* @__PURE__ */ a.jsx("a", { href: Op(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(Fy, { store: s, s: i, locked: vs, changed: () => {
        const R = Aa(s.data.settings);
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
Cp.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(Ky, {}));
//# sourceMappingURL=app.js.map
