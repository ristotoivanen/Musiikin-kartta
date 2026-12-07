function gp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var jl = { exports: {} }, Zr = {}, Sl = { exports: {} }, Ke = {};
var Fd;
function xp() {
  if (Fd) return Ke;
  Fd = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), f = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), S = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function x(M) {
    return M === null || typeof M != "object" ? null : (M = g && M[g] || M["@@iterator"], typeof M == "function" ? M : null);
  }
  var C = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, P = Object.assign, w = {};
  function E(M, j, te) {
    this.props = M, this.context = j, this.refs = w, this.updater = te || C;
  }
  E.prototype.isReactComponent = {}, E.prototype.setState = function(M, j) {
    if (typeof M != "object" && typeof M != "function" && M != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, M, j, "setState");
  }, E.prototype.forceUpdate = function(M) {
    this.updater.enqueueForceUpdate(this, M, "forceUpdate");
  };
  function D() {
  }
  D.prototype = E.prototype;
  function b(M, j, te) {
    this.props = M, this.context = j, this.refs = w, this.updater = te || C;
  }
  var z = b.prototype = new D();
  z.constructor = b, P(z, E.prototype), z.isPureReactComponent = !0;
  var B = Array.isArray, V = Object.prototype.hasOwnProperty, J = { current: null }, F = { key: !0, ref: !0, __self: !0, __source: !0 };
  function R(M, j, te) {
    var fe, Me = {}, H = null, me = null;
    if (j != null) for (fe in j.ref !== void 0 && (me = j.ref), j.key !== void 0 && (H = "" + j.key), j) V.call(j, fe) && !F.hasOwnProperty(fe) && (Me[fe] = j[fe]);
    var Te = arguments.length - 2;
    if (Te === 1) Me.children = te;
    else if (1 < Te) {
      for (var De = Array(Te), ie = 0; ie < Te; ie++) De[ie] = arguments[ie + 2];
      Me.children = De;
    }
    if (M && M.defaultProps) for (fe in Te = M.defaultProps, Te) Me[fe] === void 0 && (Me[fe] = Te[fe]);
    return { $$typeof: r, type: M, key: H, ref: me, props: Me, _owner: J.current };
  }
  function K(M, j) {
    return { $$typeof: r, type: M.type, key: j, ref: M.ref, props: M.props, _owner: M._owner };
  }
  function Z(M) {
    return typeof M == "object" && M !== null && M.$$typeof === r;
  }
  function re(M) {
    var j = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(te) {
      return j[te];
    });
  }
  var Ee = /\/+/g;
  function W(M, j) {
    return typeof M == "object" && M !== null && M.key != null ? re("" + M.key) : j.toString(36);
  }
  function oe(M, j, te, fe, Me) {
    var H = typeof M;
    (H === "undefined" || H === "boolean") && (M = null);
    var me = !1;
    if (M === null) me = !0;
    else switch (H) {
      case "string":
      case "number":
        me = !0;
        break;
      case "object":
        switch (M.$$typeof) {
          case r:
          case i:
            me = !0;
        }
    }
    if (me) return me = M, Me = Me(me), M = fe === "" ? "." + W(me, 0) : fe, B(Me) ? (te = "", M != null && (te = M.replace(Ee, "$&/") + "/"), oe(Me, j, te, "", function(ie) {
      return ie;
    })) : Me != null && (Z(Me) && (Me = K(Me, te + (!Me.key || me && me.key === Me.key ? "" : ("" + Me.key).replace(Ee, "$&/") + "/") + M)), j.push(Me)), 1;
    if (me = 0, fe = fe === "" ? "." : fe + ":", B(M)) for (var Te = 0; Te < M.length; Te++) {
      H = M[Te];
      var De = fe + W(H, Te);
      me += oe(H, j, te, De, Me);
    }
    else if (De = x(M), typeof De == "function") for (M = De.call(M), Te = 0; !(H = M.next()).done; ) H = H.value, De = fe + W(H, Te++), me += oe(H, j, te, De, Me);
    else if (H === "object") throw j = String(M), Error("Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead.");
    return me;
  }
  function U(M, j, te) {
    if (M == null) return M;
    var fe = [], Me = 0;
    return oe(M, fe, "", "", function(H) {
      return j.call(te, H, Me++);
    }), fe;
  }
  function le(M) {
    if (M._status === -1) {
      var j = M._result;
      j = j(), j.then(function(te) {
        (M._status === 0 || M._status === -1) && (M._status = 1, M._result = te);
      }, function(te) {
        (M._status === 0 || M._status === -1) && (M._status = 2, M._result = te);
      }), M._status === -1 && (M._status = 0, M._result = j);
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var de = { current: null }, G = { transition: null }, ue = { ReactCurrentDispatcher: de, ReactCurrentBatchConfig: G, ReactCurrentOwner: J };
  function ee() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ke.Children = { map: U, forEach: function(M, j, te) {
    U(M, function() {
      j.apply(this, arguments);
    }, te);
  }, count: function(M) {
    var j = 0;
    return U(M, function() {
      j++;
    }), j;
  }, toArray: function(M) {
    return U(M, function(j) {
      return j;
    }) || [];
  }, only: function(M) {
    if (!Z(M)) throw Error("React.Children.only expected to receive a single React element child.");
    return M;
  } }, Ke.Component = E, Ke.Fragment = o, Ke.Profiler = c, Ke.PureComponent = b, Ke.StrictMode = u, Ke.Suspense = k, Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ue, Ke.act = ee, Ke.cloneElement = function(M, j, te) {
    if (M == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + M + ".");
    var fe = P({}, M.props), Me = M.key, H = M.ref, me = M._owner;
    if (j != null) {
      if (j.ref !== void 0 && (H = j.ref, me = J.current), j.key !== void 0 && (Me = "" + j.key), M.type && M.type.defaultProps) var Te = M.type.defaultProps;
      for (De in j) V.call(j, De) && !F.hasOwnProperty(De) && (fe[De] = j[De] === void 0 && Te !== void 0 ? Te[De] : j[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) fe.children = te;
    else if (1 < De) {
      Te = Array(De);
      for (var ie = 0; ie < De; ie++) Te[ie] = arguments[ie + 2];
      fe.children = Te;
    }
    return { $$typeof: r, type: M.type, key: Me, ref: H, props: fe, _owner: me };
  }, Ke.createContext = function(M) {
    return M = { $$typeof: f, _currentValue: M, _currentValue2: M, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, M.Provider = { $$typeof: h, _context: M }, M.Consumer = M;
  }, Ke.createElement = R, Ke.createFactory = function(M) {
    var j = R.bind(null, M);
    return j.type = M, j;
  }, Ke.createRef = function() {
    return { current: null };
  }, Ke.forwardRef = function(M) {
    return { $$typeof: m, render: M };
  }, Ke.isValidElement = Z, Ke.lazy = function(M) {
    return { $$typeof: v, _payload: { _status: -1, _result: M }, _init: le };
  }, Ke.memo = function(M, j) {
    return { $$typeof: S, type: M, compare: j === void 0 ? null : j };
  }, Ke.startTransition = function(M) {
    var j = G.transition;
    G.transition = {};
    try {
      M();
    } finally {
      G.transition = j;
    }
  }, Ke.unstable_act = ee, Ke.useCallback = function(M, j) {
    return de.current.useCallback(M, j);
  }, Ke.useContext = function(M) {
    return de.current.useContext(M);
  }, Ke.useDebugValue = function() {
  }, Ke.useDeferredValue = function(M) {
    return de.current.useDeferredValue(M);
  }, Ke.useEffect = function(M, j) {
    return de.current.useEffect(M, j);
  }, Ke.useId = function() {
    return de.current.useId();
  }, Ke.useImperativeHandle = function(M, j, te) {
    return de.current.useImperativeHandle(M, j, te);
  }, Ke.useInsertionEffect = function(M, j) {
    return de.current.useInsertionEffect(M, j);
  }, Ke.useLayoutEffect = function(M, j) {
    return de.current.useLayoutEffect(M, j);
  }, Ke.useMemo = function(M, j) {
    return de.current.useMemo(M, j);
  }, Ke.useReducer = function(M, j, te) {
    return de.current.useReducer(M, j, te);
  }, Ke.useRef = function(M) {
    return de.current.useRef(M);
  }, Ke.useState = function(M) {
    return de.current.useState(M);
  }, Ke.useSyncExternalStore = function(M, j, te) {
    return de.current.useSyncExternalStore(M, j, te);
  }, Ke.useTransition = function() {
    return de.current.useTransition();
  }, Ke.version = "18.3.1", Ke;
}
var Dd;
function au() {
  return Dd || (Dd = 1, Sl.exports = xp()), Sl.exports;
}
var Bd;
function jp() {
  if (Bd) return Zr;
  Bd = 1;
  var r = au(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(m, k, S) {
    var v, g = {}, x = null, C = null;
    S !== void 0 && (x = "" + S), k.key !== void 0 && (x = "" + k.key), k.ref !== void 0 && (C = k.ref);
    for (v in k) u.call(k, v) && !h.hasOwnProperty(v) && (g[v] = k[v]);
    if (m && m.defaultProps) for (v in k = m.defaultProps, k) g[v] === void 0 && (g[v] = k[v]);
    return { $$typeof: i, type: m, key: x, ref: C, props: g, _owner: c.current };
  }
  return Zr.Fragment = o, Zr.jsx = f, Zr.jsxs = f, Zr;
}
var zd;
function Sp() {
  return zd || (zd = 1, jl.exports = jp()), jl.exports;
}
var a = Sp(), _ = au(), Sa = {}, wl = { exports: {} }, Xt = {}, El = { exports: {} }, Nl = {};
var Vd;
function wp() {
  return Vd || (Vd = 1, (function(r) {
    function i(G, ue) {
      var ee = G.length;
      G.push(ue);
      e: for (; 0 < ee; ) {
        var M = ee - 1 >>> 1, j = G[M];
        if (0 < c(j, ue)) G[M] = ue, G[ee] = j, ee = M;
        else break e;
      }
    }
    function o(G) {
      return G.length === 0 ? null : G[0];
    }
    function u(G) {
      if (G.length === 0) return null;
      var ue = G[0], ee = G.pop();
      if (ee !== ue) {
        G[0] = ee;
        e: for (var M = 0, j = G.length, te = j >>> 1; M < te; ) {
          var fe = 2 * (M + 1) - 1, Me = G[fe], H = fe + 1, me = G[H];
          if (0 > c(Me, ee)) H < j && 0 > c(me, Me) ? (G[M] = me, G[H] = ee, M = H) : (G[M] = Me, G[fe] = ee, M = fe);
          else if (H < j && 0 > c(me, ee)) G[M] = me, G[H] = ee, M = H;
          else break e;
        }
      }
      return ue;
    }
    function c(G, ue) {
      var ee = G.sortIndex - ue.sortIndex;
      return ee !== 0 ? ee : G.id - ue.id;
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
    var k = [], S = [], v = 1, g = null, x = 3, C = !1, P = !1, w = !1, E = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, b = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function z(G) {
      for (var ue = o(S); ue !== null; ) {
        if (ue.callback === null) u(S);
        else if (ue.startTime <= G) u(S), ue.sortIndex = ue.expirationTime, i(k, ue);
        else break;
        ue = o(S);
      }
    }
    function B(G) {
      if (w = !1, z(G), !P) if (o(k) !== null) P = !0, le(V);
      else {
        var ue = o(S);
        ue !== null && de(B, ue.startTime - G);
      }
    }
    function V(G, ue) {
      P = !1, w && (w = !1, D(R), R = -1), C = !0;
      var ee = x;
      try {
        for (z(ue), g = o(k); g !== null && (!(g.expirationTime > ue) || G && !re()); ) {
          var M = g.callback;
          if (typeof M == "function") {
            g.callback = null, x = g.priorityLevel;
            var j = M(g.expirationTime <= ue);
            ue = r.unstable_now(), typeof j == "function" ? g.callback = j : g === o(k) && u(k), z(ue);
          } else u(k);
          g = o(k);
        }
        if (g !== null) var te = !0;
        else {
          var fe = o(S);
          fe !== null && de(B, fe.startTime - ue), te = !1;
        }
        return te;
      } finally {
        g = null, x = ee, C = !1;
      }
    }
    var J = !1, F = null, R = -1, K = 5, Z = -1;
    function re() {
      return !(r.unstable_now() - Z < K);
    }
    function Ee() {
      if (F !== null) {
        var G = r.unstable_now();
        Z = G;
        var ue = !0;
        try {
          ue = F(!0, G);
        } finally {
          ue ? W() : (J = !1, F = null);
        }
      } else J = !1;
    }
    var W;
    if (typeof b == "function") W = function() {
      b(Ee);
    };
    else if (typeof MessageChannel < "u") {
      var oe = new MessageChannel(), U = oe.port2;
      oe.port1.onmessage = Ee, W = function() {
        U.postMessage(null);
      };
    } else W = function() {
      E(Ee, 0);
    };
    function le(G) {
      F = G, J || (J = !0, W());
    }
    function de(G, ue) {
      R = E(function() {
        G(r.unstable_now());
      }, ue);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(G) {
      G.callback = null;
    }, r.unstable_continueExecution = function() {
      P || C || (P = !0, le(V));
    }, r.unstable_forceFrameRate = function(G) {
      0 > G || 125 < G ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : K = 0 < G ? Math.floor(1e3 / G) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, r.unstable_getFirstCallbackNode = function() {
      return o(k);
    }, r.unstable_next = function(G) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var ue = 3;
          break;
        default:
          ue = x;
      }
      var ee = x;
      x = ue;
      try {
        return G();
      } finally {
        x = ee;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(G, ue) {
      switch (G) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          G = 3;
      }
      var ee = x;
      x = G;
      try {
        return ue();
      } finally {
        x = ee;
      }
    }, r.unstable_scheduleCallback = function(G, ue, ee) {
      var M = r.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? M + ee : M) : ee = M, G) {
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
      return j = ee + j, G = { id: v++, callback: ue, priorityLevel: G, startTime: ee, expirationTime: j, sortIndex: -1 }, ee > M ? (G.sortIndex = ee, i(S, G), o(k) === null && G === o(S) && (w ? (D(R), R = -1) : w = !0, de(B, ee - M))) : (G.sortIndex = j, i(k, G), P || C || (P = !0, le(V))), G;
    }, r.unstable_shouldYield = re, r.unstable_wrapCallback = function(G) {
      var ue = x;
      return function() {
        var ee = x;
        x = ue;
        try {
          return G.apply(this, arguments);
        } finally {
          x = ee;
        }
      };
    };
  })(Nl)), Nl;
}
var Kd;
function Ep() {
  return Kd || (Kd = 1, El.exports = wp()), El.exports;
}
var Ud;
function Np() {
  if (Ud) return Xt;
  Ud = 1;
  var r = au(), i = Ep();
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
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, S = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function x(e) {
    return k.call(g, e) ? !0 : k.call(v, e) ? !1 : S.test(e) ? g[e] = !0 : (v[e] = !0, !1);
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
  function P(e, t, n, s) {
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
  function b(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      D,
      b
    );
    E[t] = new w(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, b);
    E[t] = new w(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, b);
    E[t] = new w(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    E[e] = new w(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), E.xlinkHref = new w("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    E[e] = new w(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function z(e, t, n, s) {
    var l = E.hasOwnProperty(t) ? E[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (P(t, n, l, s) && (n = null), s || l === null ? x(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, s = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var B = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, V = /* @__PURE__ */ Symbol.for("react.element"), J = /* @__PURE__ */ Symbol.for("react.portal"), F = /* @__PURE__ */ Symbol.for("react.fragment"), R = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), Z = /* @__PURE__ */ Symbol.for("react.provider"), re = /* @__PURE__ */ Symbol.for("react.context"), Ee = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), oe = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), le = /* @__PURE__ */ Symbol.for("react.lazy"), de = /* @__PURE__ */ Symbol.for("react.offscreen"), G = Symbol.iterator;
  function ue(e) {
    return e === null || typeof e != "object" ? null : (e = G && e[G] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ee = Object.assign, M;
  function j(e) {
    if (M === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      M = t && t[1] || "";
    }
    return `
` + M + e;
  }
  var te = !1;
  function fe(e, t) {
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
        } catch (I) {
          var s = I;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (I) {
          s = I;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (I) {
          s = I;
        }
        e();
      }
    } catch (I) {
      if (I && s && typeof I.stack == "string") {
        for (var l = I.stack.split(`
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
      te = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? j(e) : "";
  }
  function Me(e) {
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
        return e = fe(e.type, !1), e;
      case 11:
        return e = fe(e.type.render, !1), e;
      case 1:
        return e = fe(e.type, !0), e;
      default:
        return "";
    }
  }
  function H(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case F:
        return "Fragment";
      case J:
        return "Portal";
      case K:
        return "Profiler";
      case R:
        return "StrictMode";
      case W:
        return "Suspense";
      case oe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case re:
        return (e.displayName || "Context") + ".Consumer";
      case Z:
        return (e._context.displayName || "Context") + ".Provider";
      case Ee:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case U:
        return t = e.displayName || null, t !== null ? t : H(e.type) || "Memo";
      case le:
        t = e._payload, e = e._init;
        try {
          return H(e(t));
        } catch {
        }
    }
    return null;
  }
  function me(e) {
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
        return t === R ? "StrictMode" : "Mode";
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
  function Te(e) {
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
  function ie(e) {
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
  function ce(e) {
    e._valueTracker || (e._valueTracker = ie(e));
  }
  function ae(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), s = "";
    return e && (s = De(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ge(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function be(e, t) {
    var n = t.checked;
    return ee({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function se(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    n = Te(t.value != null ? t.value : n), e._wrapperState = { initialChecked: s, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ve(e, t) {
    t = t.checked, t != null && z(e, "checked", t, !1);
  }
  function xe(e, t) {
    ve(e, t);
    var n = Te(t.value), s = t.type;
    if (n != null) s === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Re(e, t.type, n) : t.hasOwnProperty("defaultValue") && Re(e, t.type, Te(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function _e(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var s = t.type;
      if (!(s !== "submit" && s !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Re(e, t, n) {
    (t !== "number" || ge(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var $e = Array.isArray;
  function Ge(e, t, n, s) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && s && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Te(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, s && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ie(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return ee({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Qe(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if ($e(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: Te(n) };
  }
  function at(e, t) {
    var n = Te(t.value), s = Te(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), s != null && (e.defaultValue = "" + s);
  }
  function Ot(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function it(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ze(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? it(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var rt, Tt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, s, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, s, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (rt = rt || document.createElement("div"), rt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = rt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Bt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var _t = {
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
  }, Ve = ["Webkit", "ms", "Moz", "O"];
  Object.keys(_t).forEach(function(e) {
    Ve.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), _t[t] = _t[e];
    });
  });
  function Ye(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || _t.hasOwnProperty(e) && _t[e] ? ("" + t).trim() : t + "px";
  }
  function A(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var s = n.indexOf("--") === 0, l = Ye(n, t[n], s);
      n === "float" && (n = "cssFloat"), s ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Q = ee({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function he(e, t) {
    if (t) {
      if (Q[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function ke(e, t) {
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
  var Le = null;
  function Ue(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Je = null, xt = null, ht = null;
  function an(e) {
    if (e = Ir(e)) {
      if (typeof Je != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Is(t), Je(e.stateNode, e.type, t));
    }
  }
  function hi(e) {
    xt ? ht ? ht.push(e) : ht = [e] : xt = e;
  }
  function mr() {
    if (xt) {
      var e = xt, t = ht;
      if (ht = xt = null, an(e), t) for (e = 0; e < t.length; e++) an(t[e]);
    }
  }
  function hs(e, t) {
    return e(t);
  }
  function pr() {
  }
  var fi = !1;
  function Ri(e, t, n) {
    if (fi) return e(t, n);
    fi = !0;
    try {
      return hs(e, t, n);
    } finally {
      fi = !1, (xt !== null || ht !== null) && (pr(), mr());
    }
  }
  function mi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Is(n);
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
    var st = {};
    Object.defineProperty(st, "passive", { get: function() {
      He = !0;
    } }), window.addEventListener("test", st, st), window.removeEventListener("test", st, st);
  } catch {
    He = !1;
  }
  function lt(e, t, n, s, l, d, p, y, N) {
    var I = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, I);
    } catch (X) {
      this.onError(X);
    }
  }
  var yt = !1, Ht = null, fn = !1, Dn = null, vr = { onError: function(e) {
    yt = !0, Ht = e;
  } };
  function kr(e, t, n, s, l, d, p, y, N) {
    yt = !1, Ht = null, lt.apply(vr, arguments);
  }
  function fs(e, t, n, s, l, d, p, y, N) {
    if (kr.apply(this, arguments), yt) {
      if (yt) {
        var I = Ht;
        yt = !1, Ht = null;
      } else throw Error(o(198));
      fn || (fn = !0, Dn = I);
    }
  }
  function Tn(e) {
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
    if (Tn(e) !== e) throw Error(o(188));
  }
  function ms(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Tn(e), t === null) throw Error(o(188));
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
          if (d === n) return Li(l), e;
          if (d === s) return Li(l), t;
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
  function ps(e) {
    return e = ms(e), e !== null ? vs(e) : null;
  }
  function vs(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = vs(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var bt = i.unstable_scheduleCallback, ks = i.unstable_cancelCallback, ys = i.unstable_shouldYield, Ba = i.unstable_requestPaint, ft = i.unstable_now, zn = i.unstable_getCurrentPriorityLevel, jn = i.unstable_ImmediatePriority, O = i.unstable_UserBlockingPriority, ye = i.unstable_NormalPriority, Xe = i.unstable_LowPriority, Zt = i.unstable_IdlePriority, mt = null, zt = null;
  function yr(e) {
    if (zt && typeof zt.onCommitFiberRoot == "function") try {
      zt.onCommitFiberRoot(mt, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Pt = Math.clz32 ? Math.clz32 : If, Of = Math.log, $f = Math.LN2;
  function If(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Of(e) / $f | 0) | 0;
  }
  var gs = 64, xs = 4194304;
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
  function js(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var s = 0, l = e.suspendedLanes, d = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var y = p & ~l;
      y !== 0 ? s = gr(y) : (d &= p, d !== 0 && (s = gr(d)));
    } else p = n & ~l, p !== 0 ? s = gr(p) : d !== 0 && (s = gr(d));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, d = t & -t, l >= d || l === 16 && (d & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) n = 31 - Pt(t), l = 1 << n, s |= e[n], t &= ~l;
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
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, d = e.pendingLanes; 0 < d; ) {
      var p = 31 - Pt(d), y = 1 << p, N = l[p];
      N === -1 ? ((y & n) === 0 || (y & s) !== 0) && (l[p] = Ff(y, t)) : N <= t && (e.expiredLanes |= y), d &= ~y;
    }
  }
  function za(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function pu() {
    var e = gs;
    return gs <<= 1, (gs & 4194240) === 0 && (gs = 64), e;
  }
  function Va(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function xr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Pt(t), e[t] = n;
  }
  function Bf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Pt(n), d = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, n &= ~d;
    }
  }
  function Ka(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var s = 31 - Pt(n), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), n &= ~l;
    }
  }
  var nt = 0;
  function vu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ku, Ua, yu, gu, xu, Ha = !1, Ss = [], Vn = null, Kn = null, Un = null, jr = /* @__PURE__ */ new Map(), Sr = /* @__PURE__ */ new Map(), Hn = [], zf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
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
        jr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Sr.delete(t.pointerId);
    }
  }
  function wr(e, t, n, s, l, d) {
    return e === null || e.nativeEvent !== d ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: d, targetContainers: [l] }, t !== null && (t = Ir(t), t !== null && Ua(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Vf(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return Vn = wr(Vn, e, t, n, s, l), !0;
      case "dragenter":
        return Kn = wr(Kn, e, t, n, s, l), !0;
      case "mouseover":
        return Un = wr(Un, e, t, n, s, l), !0;
      case "pointerover":
        var d = l.pointerId;
        return jr.set(d, wr(jr.get(d) || null, e, t, n, s, l)), !0;
      case "gotpointercapture":
        return d = l.pointerId, Sr.set(d, wr(Sr.get(d) || null, e, t, n, s, l)), !0;
    }
    return !1;
  }
  function Su(e) {
    var t = pi(e.target);
    if (t !== null) {
      var n = Tn(t);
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
  function ws(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ga(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        Le = s, n.target.dispatchEvent(s), Le = null;
      } else return t = Ir(n), t !== null && Ua(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function wu(e, t, n) {
    ws(e) && n.delete(t);
  }
  function Kf() {
    Ha = !1, Vn !== null && ws(Vn) && (Vn = null), Kn !== null && ws(Kn) && (Kn = null), Un !== null && ws(Un) && (Un = null), jr.forEach(wu), Sr.forEach(wu);
  }
  function Er(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ha || (Ha = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Kf)));
  }
  function Nr(e) {
    function t(l) {
      return Er(l, e);
    }
    if (0 < Ss.length) {
      Er(Ss[0], e);
      for (var n = 1; n < Ss.length; n++) {
        var s = Ss[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Vn !== null && Er(Vn, e), Kn !== null && Er(Kn, e), Un !== null && Er(Un, e), jr.forEach(t), Sr.forEach(t), n = 0; n < Hn.length; n++) s = Hn[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < Hn.length && (n = Hn[0], n.blockedOn === null); ) Su(n), n.blockedOn === null && Hn.shift();
  }
  var Oi = B.ReactCurrentBatchConfig, Es = !0;
  function Uf(e, t, n, s) {
    var l = nt, d = Oi.transition;
    Oi.transition = null;
    try {
      nt = 1, Wa(e, t, n, s);
    } finally {
      nt = l, Oi.transition = d;
    }
  }
  function Hf(e, t, n, s) {
    var l = nt, d = Oi.transition;
    Oi.transition = null;
    try {
      nt = 4, Wa(e, t, n, s);
    } finally {
      nt = l, Oi.transition = d;
    }
  }
  function Wa(e, t, n, s) {
    if (Es) {
      var l = Ga(e, t, n, s);
      if (l === null) co(e, t, s, Ns, n), ju(e, s);
      else if (Vf(l, e, t, n, s)) s.stopPropagation();
      else if (ju(e, s), t & 4 && -1 < zf.indexOf(e)) {
        for (; l !== null; ) {
          var d = Ir(l);
          if (d !== null && ku(d), d = Ga(e, t, n, s), d === null && co(e, t, s, Ns, n), d === l) break;
          l = d;
        }
        l !== null && s.stopPropagation();
      } else co(e, t, s, null, n);
    }
  }
  var Ns = null;
  function Ga(e, t, n, s) {
    if (Ns = null, e = Ue(s), e = pi(e), e !== null) if (t = Tn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Bn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ns = e, null;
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
          case jn:
            return 1;
          case O:
            return 4;
          case ye:
          case Xe:
            return 16;
          case Zt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Wn = null, Qa = null, Cs = null;
  function Nu() {
    if (Cs) return Cs;
    var e, t = Qa, n = t.length, s, l = "value" in Wn ? Wn.value : Wn.textContent, d = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var p = n - e;
    for (s = 1; s <= p && t[n - s] === l[d - s]; s++) ;
    return Cs = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Ms(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ts() {
    return !0;
  }
  function Cu() {
    return !1;
  }
  function qt(e) {
    function t(n, s, l, d, p) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = d, this.target = p, this.currentTarget = null;
      for (var y in e) e.hasOwnProperty(y) && (n = e[y], this[y] = n ? n(d) : d[y]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? Ts : Cu, this.isPropagationStopped = Cu, this;
    }
    return ee(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ts);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ts);
    }, persist: function() {
    }, isPersistent: Ts }), t;
  }
  var $i = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ya = qt($i), Cr = ee({}, $i, { view: 0, detail: 0 }), Wf = qt(Cr), Ja, Xa, Mr, _s = ee({}, Cr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: qa, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Mr && (Mr && e.type === "mousemove" ? (Ja = e.screenX - Mr.screenX, Xa = e.screenY - Mr.screenY) : Xa = Ja = 0, Mr = e), Ja);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Xa;
  } }), Mu = qt(_s), Gf = ee({}, _s, { dataTransfer: 0 }), Qf = qt(Gf), Yf = ee({}, Cr, { relatedTarget: 0 }), Za = qt(Yf), Jf = ee({}, $i, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Xf = qt(Jf), Zf = ee({}, $i, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), qf = qt(Zf), em = ee({}, $i, { data: 0 }), Tu = qt(em), tm = {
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
  var sm = ee({}, Cr, { key: function(e) {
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
  } }), am = qt(sm), om = ee({}, _s, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), _u = qt(om), lm = ee({}, Cr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: qa }), um = qt(lm), cm = ee({}, $i, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), dm = qt(cm), hm = ee({}, _s, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fm = qt(hm), mm = [9, 13, 27, 32], eo = m && "CompositionEvent" in window, Tr = null;
  m && "documentMode" in document && (Tr = document.documentMode);
  var pm = m && "TextEvent" in window && !Tr, bu = m && (!eo || Tr && 8 < Tr && 11 >= Tr), Pu = " ", Au = !1;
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
  function Lu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ii = !1;
  function vm(e, t) {
    switch (e) {
      case "compositionend":
        return Lu(t);
      case "keypress":
        return t.which !== 32 ? null : (Au = !0, Pu);
      case "textInput":
        return e = t.data, e === Pu && Au ? null : e;
      default:
        return null;
    }
  }
  function km(e, t) {
    if (Ii) return e === "compositionend" || !eo && Ru(e, t) ? (e = Nu(), Cs = Qa = Wn = null, Ii = !1, e) : null;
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
  var ym = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Ou(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ym[e.type] : t === "textarea";
  }
  function $u(e, t, n, s) {
    hi(s), t = Ls(t, "onChange"), 0 < t.length && (n = new Ya("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
  }
  var _r = null, br = null;
  function gm(e) {
    ec(e, 0);
  }
  function bs(e) {
    var t = Vi(e);
    if (ae(t)) return e;
  }
  function xm(e, t) {
    if (e === "change") return t;
  }
  var Iu = !1;
  if (m) {
    var to;
    if (m) {
      var no = "oninput" in document;
      if (!no) {
        var Fu = document.createElement("div");
        Fu.setAttribute("oninput", "return;"), no = typeof Fu.oninput == "function";
      }
      to = no;
    } else to = !1;
    Iu = to && (!document.documentMode || 9 < document.documentMode);
  }
  function Du() {
    _r && (_r.detachEvent("onpropertychange", Bu), br = _r = null);
  }
  function Bu(e) {
    if (e.propertyName === "value" && bs(br)) {
      var t = [];
      $u(t, br, e, Ue(e)), Ri(gm, t);
    }
  }
  function jm(e, t, n) {
    e === "focusin" ? (Du(), _r = t, br = n, _r.attachEvent("onpropertychange", Bu)) : e === "focusout" && Du();
  }
  function Sm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return bs(br);
  }
  function wm(e, t) {
    if (e === "click") return bs(t);
  }
  function Em(e, t) {
    if (e === "input" || e === "change") return bs(t);
  }
  function Nm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mn = typeof Object.is == "function" ? Object.is : Nm;
  function Pr(e, t) {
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
    for (var e = window, t = ge(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ge(e.document);
    }
    return t;
  }
  function io(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Cm(e) {
    var t = Uu(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ku(n.ownerDocument.documentElement, n)) {
      if (s !== null && io(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, d = Math.min(s.start, l);
          s = s.end === void 0 ? d : Math.min(s.end, l), !e.extend && d > s && (l = s, s = d, d = l), l = Vu(n, d);
          var p = Vu(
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
  var Mm = m && "documentMode" in document && 11 >= document.documentMode, Fi = null, ro = null, Ar = null, so = !1;
  function Hu(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    so || Fi == null || Fi !== ge(s) || (s = Fi, "selectionStart" in s && io(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Ar && Pr(Ar, s) || (Ar = s, s = Ls(ro, "onSelect"), 0 < s.length && (t = new Ya("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Fi)));
  }
  function Ps(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Di = { animationend: Ps("Animation", "AnimationEnd"), animationiteration: Ps("Animation", "AnimationIteration"), animationstart: Ps("Animation", "AnimationStart"), transitionend: Ps("Transition", "TransitionEnd") }, ao = {}, Wu = {};
  m && (Wu = document.createElement("div").style, "AnimationEvent" in window || (delete Di.animationend.animation, delete Di.animationiteration.animation, delete Di.animationstart.animation), "TransitionEvent" in window || delete Di.transitionend.transition);
  function As(e) {
    if (ao[e]) return ao[e];
    if (!Di[e]) return e;
    var t = Di[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Wu) return ao[e] = t[n];
    return e;
  }
  var Gu = As("animationend"), Qu = As("animationiteration"), Yu = As("animationstart"), Ju = As("transitionend"), Xu = /* @__PURE__ */ new Map(), Zu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Gn(e, t) {
    Xu.set(e, t), h(t, [e]);
  }
  for (var oo = 0; oo < Zu.length; oo++) {
    var lo = Zu[oo], Tm = lo.toLowerCase(), _m = lo[0].toUpperCase() + lo.slice(1);
    Gn(Tm, "on" + _m);
  }
  Gn(Gu, "onAnimationEnd"), Gn(Qu, "onAnimationIteration"), Gn(Yu, "onAnimationStart"), Gn("dblclick", "onDoubleClick"), Gn("focusin", "onFocus"), Gn("focusout", "onBlur"), Gn(Ju, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Rr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), bm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Rr));
  function qu(e, t, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, fs(s, t, void 0, e), e.currentTarget = null;
  }
  function ec(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], l = s.event;
      s = s.listeners;
      e: {
        var d = void 0;
        if (t) for (var p = s.length - 1; 0 <= p; p--) {
          var y = s[p], N = y.instance, I = y.currentTarget;
          if (y = y.listener, N !== d && l.isPropagationStopped()) break e;
          qu(l, y, I), d = N;
        }
        else for (p = 0; p < s.length; p++) {
          if (y = s[p], N = y.instance, I = y.currentTarget, y = y.listener, N !== d && l.isPropagationStopped()) break e;
          qu(l, y, I), d = N;
        }
      }
    }
    if (fn) throw e = Dn, fn = !1, Dn = null, e;
  }
  function ut(e, t) {
    var n = t[ko];
    n === void 0 && (n = t[ko] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (tc(t, e, 2, !1), n.add(s));
  }
  function uo(e, t, n) {
    var s = 0;
    t && (s |= 4), tc(n, e, s, t);
  }
  var Rs = "_reactListening" + Math.random().toString(36).slice(2);
  function Lr(e) {
    if (!e[Rs]) {
      e[Rs] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (bm.has(n) || uo(n, !1, e), uo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Rs] || (t[Rs] = !0, uo("selectionchange", !1, t));
    }
  }
  function tc(e, t, n, s) {
    switch (Eu(t)) {
      case 1:
        var l = Uf;
        break;
      case 4:
        l = Hf;
        break;
      default:
        l = Wa;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function co(e, t, n, s, l) {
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
          if (p = pi(y), p === null) return;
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
      var I = d, X = Ue(n), q = [];
      e: {
        var Y = Xu.get(e);
        if (Y !== void 0) {
          var pe = Ya, Se = e;
          switch (e) {
            case "keypress":
              if (Ms(n) === 0) break e;
            case "keydown":
            case "keyup":
              pe = am;
              break;
            case "focusin":
              Se = "focus", pe = Za;
              break;
            case "focusout":
              Se = "blur", pe = Za;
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
            case Gu:
            case Qu:
            case Yu:
              pe = Xf;
              break;
            case Ju:
              pe = dm;
              break;
            case "scroll":
              pe = Wf;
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
          var Ne = (t & 4) !== 0, gt = !Ne && e === "scroll", L = Ne ? Y !== null ? Y + "Capture" : null : Y;
          Ne = [];
          for (var T = I, $; T !== null; ) {
            $ = T;
            var ne = $.stateNode;
            if ($.tag === 5 && ne !== null && ($ = ne, L !== null && (ne = mi(T, L), ne != null && Ne.push(Or(T, ne, $)))), gt) break;
            T = T.return;
          }
          0 < Ne.length && (Y = new pe(Y, Se, null, n, X), q.push({ event: Y, listeners: Ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Y = e === "mouseover" || e === "pointerover", pe = e === "mouseout" || e === "pointerout", Y && n !== Le && (Se = n.relatedTarget || n.fromElement) && (pi(Se) || Se[_n])) break e;
          if ((pe || Y) && (Y = X.window === X ? X : (Y = X.ownerDocument) ? Y.defaultView || Y.parentWindow : window, pe ? (Se = n.relatedTarget || n.toElement, pe = I, Se = Se ? pi(Se) : null, Se !== null && (gt = Tn(Se), Se !== gt || Se.tag !== 5 && Se.tag !== 6) && (Se = null)) : (pe = null, Se = I), pe !== Se)) {
            if (Ne = Mu, ne = "onMouseLeave", L = "onMouseEnter", T = "mouse", (e === "pointerout" || e === "pointerover") && (Ne = _u, ne = "onPointerLeave", L = "onPointerEnter", T = "pointer"), gt = pe == null ? Y : Vi(pe), $ = Se == null ? Y : Vi(Se), Y = new Ne(ne, T + "leave", pe, n, X), Y.target = gt, Y.relatedTarget = $, ne = null, pi(X) === I && (Ne = new Ne(L, T + "enter", Se, n, X), Ne.target = $, Ne.relatedTarget = gt, ne = Ne), gt = ne, pe && Se) t: {
              for (Ne = pe, L = Se, T = 0, $ = Ne; $; $ = Bi($)) T++;
              for ($ = 0, ne = L; ne; ne = Bi(ne)) $++;
              for (; 0 < T - $; ) Ne = Bi(Ne), T--;
              for (; 0 < $ - T; ) L = Bi(L), $--;
              for (; T--; ) {
                if (Ne === L || L !== null && Ne === L.alternate) break t;
                Ne = Bi(Ne), L = Bi(L);
              }
              Ne = null;
            }
            else Ne = null;
            pe !== null && nc(q, Y, pe, Ne, !1), Se !== null && gt !== null && nc(q, gt, Se, Ne, !0);
          }
        }
        e: {
          if (Y = I ? Vi(I) : window, pe = Y.nodeName && Y.nodeName.toLowerCase(), pe === "select" || pe === "input" && Y.type === "file") var Ce = xm;
          else if (Ou(Y)) if (Iu) Ce = Em;
          else {
            Ce = Sm;
            var Pe = jm;
          }
          else (pe = Y.nodeName) && pe.toLowerCase() === "input" && (Y.type === "checkbox" || Y.type === "radio") && (Ce = wm);
          if (Ce && (Ce = Ce(e, I))) {
            $u(q, Ce, n, X);
            break e;
          }
          Pe && Pe(e, Y, I), e === "focusout" && (Pe = Y._wrapperState) && Pe.controlled && Y.type === "number" && Re(Y, "number", Y.value);
        }
        switch (Pe = I ? Vi(I) : window, e) {
          case "focusin":
            (Ou(Pe) || Pe.contentEditable === "true") && (Fi = Pe, ro = I, Ar = null);
            break;
          case "focusout":
            Ar = ro = Fi = null;
            break;
          case "mousedown":
            so = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            so = !1, Hu(q, n, X);
            break;
          case "selectionchange":
            if (Mm) break;
          case "keydown":
          case "keyup":
            Hu(q, n, X);
        }
        var Ae;
        if (eo) e: {
          switch (e) {
            case "compositionstart":
              var Oe = "onCompositionStart";
              break e;
            case "compositionend":
              Oe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Oe = "onCompositionUpdate";
              break e;
          }
          Oe = void 0;
        }
        else Ii ? Ru(e, n) && (Oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Oe = "onCompositionStart");
        Oe && (bu && n.locale !== "ko" && (Ii || Oe !== "onCompositionStart" ? Oe === "onCompositionEnd" && Ii && (Ae = Nu()) : (Wn = X, Qa = "value" in Wn ? Wn.value : Wn.textContent, Ii = !0)), Pe = Ls(I, Oe), 0 < Pe.length && (Oe = new Tu(Oe, e, null, n, X), q.push({ event: Oe, listeners: Pe }), Ae ? Oe.data = Ae : (Ae = Lu(n), Ae !== null && (Oe.data = Ae)))), (Ae = pm ? vm(e, n) : km(e, n)) && (I = Ls(I, "onBeforeInput"), 0 < I.length && (X = new Tu("onBeforeInput", "beforeinput", null, n, X), q.push({ event: X, listeners: I }), X.data = Ae));
      }
      ec(q, t);
    });
  }
  function Or(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ls(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e, d = l.stateNode;
      l.tag === 5 && d !== null && (l = d, d = mi(e, n), d != null && s.unshift(Or(e, d, l)), d = mi(e, t), d != null && s.push(Or(e, d, l))), e = e.return;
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
  function nc(e, t, n, s, l) {
    for (var d = t._reactName, p = []; n !== null && n !== s; ) {
      var y = n, N = y.alternate, I = y.stateNode;
      if (N !== null && N === s) break;
      y.tag === 5 && I !== null && (y = I, l ? (N = mi(n, d), N != null && p.unshift(Or(n, N, y))) : l || (N = mi(n, d), N != null && p.push(Or(n, N, y)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Pm = /\r\n?/g, Am = /\u0000|\uFFFD/g;
  function ic(e) {
    return (typeof e == "string" ? e : "" + e).replace(Pm, `
`).replace(Am, "");
  }
  function Os(e, t, n) {
    if (t = ic(t), ic(e) !== t && n) throw Error(o(425));
  }
  function $s() {
  }
  var ho = null, fo = null;
  function mo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var po = typeof setTimeout == "function" ? setTimeout : void 0, Rm = typeof clearTimeout == "function" ? clearTimeout : void 0, rc = typeof Promise == "function" ? Promise : void 0, Lm = typeof queueMicrotask == "function" ? queueMicrotask : typeof rc < "u" ? function(e) {
    return rc.resolve(null).then(e).catch(Om);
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
  var zi = Math.random().toString(36).slice(2), Sn = "__reactFiber$" + zi, $r = "__reactProps$" + zi, _n = "__reactContainer$" + zi, ko = "__reactEvents$" + zi, $m = "__reactListeners$" + zi, Im = "__reactHandles$" + zi;
  function pi(e) {
    var t = e[Sn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[Sn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = sc(e); e !== null; ) {
          if (n = e[Sn]) return n;
          e = sc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Ir(e) {
    return e = e[Sn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Vi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Is(e) {
    return e[$r] || null;
  }
  var yo = [], Ki = -1;
  function Yn(e) {
    return { current: e };
  }
  function ct(e) {
    0 > Ki || (e.current = yo[Ki], yo[Ki] = null, Ki--);
  }
  function ot(e, t) {
    Ki++, yo[Ki] = e.current, e.current = t;
  }
  var Jn = {}, $t = Yn(Jn), Wt = Yn(!1), vi = Jn;
  function Ui(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Jn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, d;
    for (d in n) l[d] = t[d];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Gt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Fs() {
    ct(Wt), ct($t);
  }
  function ac(e, t, n) {
    if ($t.current !== Jn) throw Error(o(168));
    ot($t, t), ot(Wt, n);
  }
  function oc(e, t, n) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, me(e) || "Unknown", l));
    return ee({}, n, s);
  }
  function Ds(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Jn, vi = $t.current, ot($t, e), ot(Wt, Wt.current), !0;
  }
  function lc(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = oc(e, t, vi), s.__reactInternalMemoizedMergedChildContext = e, ct(Wt), ct($t), ot($t, e)) : ct(Wt), ot(Wt, n);
  }
  var bn = null, Bs = !1, go = !1;
  function uc(e) {
    bn === null ? bn = [e] : bn.push(e);
  }
  function Fm(e) {
    Bs = !0, uc(e);
  }
  function Xn() {
    if (!go && bn !== null) {
      go = !0;
      var e = 0, t = nt;
      try {
        var n = bn;
        for (nt = 1; e < n.length; e++) {
          var s = n[e];
          do
            s = s(!0);
          while (s !== null);
        }
        bn = null, Bs = !1;
      } catch (l) {
        throw bn !== null && (bn = bn.slice(e + 1)), bt(jn, Xn), l;
      } finally {
        nt = t, go = !1;
      }
    }
    return null;
  }
  var Hi = [], Wi = 0, zs = null, Vs = 0, on = [], ln = 0, ki = null, Pn = 1, An = "";
  function yi(e, t) {
    Hi[Wi++] = Vs, Hi[Wi++] = zs, zs = e, Vs = t;
  }
  function cc(e, t, n) {
    on[ln++] = Pn, on[ln++] = An, on[ln++] = ki, ki = e;
    var s = Pn;
    e = An;
    var l = 32 - Pt(s) - 1;
    s &= ~(1 << l), n += 1;
    var d = 32 - Pt(t) + l;
    if (30 < d) {
      var p = l - l % 5;
      d = (s & (1 << p) - 1).toString(32), s >>= p, l -= p, Pn = 1 << 32 - Pt(t) + l | n << l | s, An = d + e;
    } else Pn = 1 << d | n << l | s, An = e;
  }
  function xo(e) {
    e.return !== null && (yi(e, 1), cc(e, 1, 0));
  }
  function jo(e) {
    for (; e === zs; ) zs = Hi[--Wi], Hi[Wi] = null, Vs = Hi[--Wi], Hi[Wi] = null;
    for (; e === ki; ) ki = on[--ln], on[ln] = null, An = on[--ln], on[ln] = null, Pn = on[--ln], on[ln] = null;
  }
  var en = null, tn = null, dt = !1, pn = null;
  function dc(e, t) {
    var n = hn(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function hc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, en = e, tn = Qn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, en = e, tn = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = ki !== null ? { id: Pn, overflow: An } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = hn(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, en = e, tn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function So(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function wo(e) {
    if (dt) {
      var t = tn;
      if (t) {
        var n = t;
        if (!hc(e, t)) {
          if (So(e)) throw Error(o(418));
          t = Qn(n.nextSibling);
          var s = en;
          t && hc(e, t) ? dc(s, n) : (e.flags = e.flags & -4097 | 2, dt = !1, en = e);
        }
      } else {
        if (So(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, dt = !1, en = e;
      }
    }
  }
  function fc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    en = e;
  }
  function Ks(e) {
    if (e !== en) return !1;
    if (!dt) return fc(e), dt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !mo(e.type, e.memoizedProps)), t && (t = tn)) {
      if (So(e)) throw mc(), Error(o(418));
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
                tn = Qn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        tn = null;
      }
    } else tn = en ? Qn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function mc() {
    for (var e = tn; e; ) e = Qn(e.nextSibling);
  }
  function Gi() {
    tn = en = null, dt = !1;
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
  function Us(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function pc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function vc(e) {
    function t(L, T) {
      if (e) {
        var $ = L.deletions;
        $ === null ? (L.deletions = [T], L.flags |= 16) : $.push(T);
      }
    }
    function n(L, T) {
      if (!e) return null;
      for (; T !== null; ) t(L, T), T = T.sibling;
      return null;
    }
    function s(L, T) {
      for (L = /* @__PURE__ */ new Map(); T !== null; ) T.key !== null ? L.set(T.key, T) : L.set(T.index, T), T = T.sibling;
      return L;
    }
    function l(L, T) {
      return L = si(L, T), L.index = 0, L.sibling = null, L;
    }
    function d(L, T, $) {
      return L.index = $, e ? ($ = L.alternate, $ !== null ? ($ = $.index, $ < T ? (L.flags |= 2, T) : $) : (L.flags |= 2, T)) : (L.flags |= 1048576, T);
    }
    function p(L) {
      return e && L.alternate === null && (L.flags |= 2), L;
    }
    function y(L, T, $, ne) {
      return T === null || T.tag !== 6 ? (T = pl($, L.mode, ne), T.return = L, T) : (T = l(T, $), T.return = L, T);
    }
    function N(L, T, $, ne) {
      var Ce = $.type;
      return Ce === F ? X(L, T, $.props.children, ne, $.key) : T !== null && (T.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === le && pc(Ce) === T.type) ? (ne = l(T, $.props), ne.ref = Fr(L, T, $), ne.return = L, ne) : (ne = ma($.type, $.key, $.props, null, L.mode, ne), ne.ref = Fr(L, T, $), ne.return = L, ne);
    }
    function I(L, T, $, ne) {
      return T === null || T.tag !== 4 || T.stateNode.containerInfo !== $.containerInfo || T.stateNode.implementation !== $.implementation ? (T = vl($, L.mode, ne), T.return = L, T) : (T = l(T, $.children || []), T.return = L, T);
    }
    function X(L, T, $, ne, Ce) {
      return T === null || T.tag !== 7 ? (T = Ci($, L.mode, ne, Ce), T.return = L, T) : (T = l(T, $), T.return = L, T);
    }
    function q(L, T, $) {
      if (typeof T == "string" && T !== "" || typeof T == "number") return T = pl("" + T, L.mode, $), T.return = L, T;
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case V:
            return $ = ma(T.type, T.key, T.props, null, L.mode, $), $.ref = Fr(L, null, T), $.return = L, $;
          case J:
            return T = vl(T, L.mode, $), T.return = L, T;
          case le:
            var ne = T._init;
            return q(L, ne(T._payload), $);
        }
        if ($e(T) || ue(T)) return T = Ci(T, L.mode, $, null), T.return = L, T;
        Us(L, T);
      }
      return null;
    }
    function Y(L, T, $, ne) {
      var Ce = T !== null ? T.key : null;
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return Ce !== null ? null : y(L, T, "" + $, ne);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case V:
            return $.key === Ce ? N(L, T, $, ne) : null;
          case J:
            return $.key === Ce ? I(L, T, $, ne) : null;
          case le:
            return Ce = $._init, Y(
              L,
              T,
              Ce($._payload),
              ne
            );
        }
        if ($e($) || ue($)) return Ce !== null ? null : X(L, T, $, ne, null);
        Us(L, $);
      }
      return null;
    }
    function pe(L, T, $, ne, Ce) {
      if (typeof ne == "string" && ne !== "" || typeof ne == "number") return L = L.get($) || null, y(T, L, "" + ne, Ce);
      if (typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case V:
            return L = L.get(ne.key === null ? $ : ne.key) || null, N(T, L, ne, Ce);
          case J:
            return L = L.get(ne.key === null ? $ : ne.key) || null, I(T, L, ne, Ce);
          case le:
            var Pe = ne._init;
            return pe(L, T, $, Pe(ne._payload), Ce);
        }
        if ($e(ne) || ue(ne)) return L = L.get($) || null, X(T, L, ne, Ce, null);
        Us(T, ne);
      }
      return null;
    }
    function Se(L, T, $, ne) {
      for (var Ce = null, Pe = null, Ae = T, Oe = T = 0, Ct = null; Ae !== null && Oe < $.length; Oe++) {
        Ae.index > Oe ? (Ct = Ae, Ae = null) : Ct = Ae.sibling;
        var et = Y(L, Ae, $[Oe], ne);
        if (et === null) {
          Ae === null && (Ae = Ct);
          break;
        }
        e && Ae && et.alternate === null && t(L, Ae), T = d(et, T, Oe), Pe === null ? Ce = et : Pe.sibling = et, Pe = et, Ae = Ct;
      }
      if (Oe === $.length) return n(L, Ae), dt && yi(L, Oe), Ce;
      if (Ae === null) {
        for (; Oe < $.length; Oe++) Ae = q(L, $[Oe], ne), Ae !== null && (T = d(Ae, T, Oe), Pe === null ? Ce = Ae : Pe.sibling = Ae, Pe = Ae);
        return dt && yi(L, Oe), Ce;
      }
      for (Ae = s(L, Ae); Oe < $.length; Oe++) Ct = pe(Ae, L, Oe, $[Oe], ne), Ct !== null && (e && Ct.alternate !== null && Ae.delete(Ct.key === null ? Oe : Ct.key), T = d(Ct, T, Oe), Pe === null ? Ce = Ct : Pe.sibling = Ct, Pe = Ct);
      return e && Ae.forEach(function(ai) {
        return t(L, ai);
      }), dt && yi(L, Oe), Ce;
    }
    function Ne(L, T, $, ne) {
      var Ce = ue($);
      if (typeof Ce != "function") throw Error(o(150));
      if ($ = Ce.call($), $ == null) throw Error(o(151));
      for (var Pe = Ce = null, Ae = T, Oe = T = 0, Ct = null, et = $.next(); Ae !== null && !et.done; Oe++, et = $.next()) {
        Ae.index > Oe ? (Ct = Ae, Ae = null) : Ct = Ae.sibling;
        var ai = Y(L, Ae, et.value, ne);
        if (ai === null) {
          Ae === null && (Ae = Ct);
          break;
        }
        e && Ae && ai.alternate === null && t(L, Ae), T = d(ai, T, Oe), Pe === null ? Ce = ai : Pe.sibling = ai, Pe = ai, Ae = Ct;
      }
      if (et.done) return n(
        L,
        Ae
      ), dt && yi(L, Oe), Ce;
      if (Ae === null) {
        for (; !et.done; Oe++, et = $.next()) et = q(L, et.value, ne), et !== null && (T = d(et, T, Oe), Pe === null ? Ce = et : Pe.sibling = et, Pe = et);
        return dt && yi(L, Oe), Ce;
      }
      for (Ae = s(L, Ae); !et.done; Oe++, et = $.next()) et = pe(Ae, L, Oe, et.value, ne), et !== null && (e && et.alternate !== null && Ae.delete(et.key === null ? Oe : et.key), T = d(et, T, Oe), Pe === null ? Ce = et : Pe.sibling = et, Pe = et);
      return e && Ae.forEach(function(yp) {
        return t(L, yp);
      }), dt && yi(L, Oe), Ce;
    }
    function gt(L, T, $, ne) {
      if (typeof $ == "object" && $ !== null && $.type === F && $.key === null && ($ = $.props.children), typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case V:
            e: {
              for (var Ce = $.key, Pe = T; Pe !== null; ) {
                if (Pe.key === Ce) {
                  if (Ce = $.type, Ce === F) {
                    if (Pe.tag === 7) {
                      n(L, Pe.sibling), T = l(Pe, $.props.children), T.return = L, L = T;
                      break e;
                    }
                  } else if (Pe.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === le && pc(Ce) === Pe.type) {
                    n(L, Pe.sibling), T = l(Pe, $.props), T.ref = Fr(L, Pe, $), T.return = L, L = T;
                    break e;
                  }
                  n(L, Pe);
                  break;
                } else t(L, Pe);
                Pe = Pe.sibling;
              }
              $.type === F ? (T = Ci($.props.children, L.mode, ne, $.key), T.return = L, L = T) : (ne = ma($.type, $.key, $.props, null, L.mode, ne), ne.ref = Fr(L, T, $), ne.return = L, L = ne);
            }
            return p(L);
          case J:
            e: {
              for (Pe = $.key; T !== null; ) {
                if (T.key === Pe) if (T.tag === 4 && T.stateNode.containerInfo === $.containerInfo && T.stateNode.implementation === $.implementation) {
                  n(L, T.sibling), T = l(T, $.children || []), T.return = L, L = T;
                  break e;
                } else {
                  n(L, T);
                  break;
                }
                else t(L, T);
                T = T.sibling;
              }
              T = vl($, L.mode, ne), T.return = L, L = T;
            }
            return p(L);
          case le:
            return Pe = $._init, gt(L, T, Pe($._payload), ne);
        }
        if ($e($)) return Se(L, T, $, ne);
        if (ue($)) return Ne(L, T, $, ne);
        Us(L, $);
      }
      return typeof $ == "string" && $ !== "" || typeof $ == "number" ? ($ = "" + $, T !== null && T.tag === 6 ? (n(L, T.sibling), T = l(T, $), T.return = L, L = T) : (n(L, T), T = pl($, L.mode, ne), T.return = L, L = T), p(L)) : n(L, T);
    }
    return gt;
  }
  var Qi = vc(!0), kc = vc(!1), Hs = Yn(null), Ws = null, Yi = null, No = null;
  function Co() {
    No = Yi = Ws = null;
  }
  function Mo(e) {
    var t = Hs.current;
    ct(Hs), e._currentValue = t;
  }
  function To(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Ji(e, t) {
    Ws = e, No = Yi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Qt = !0), e.firstContext = null);
  }
  function un(e) {
    var t = e._currentValue;
    if (No !== e) if (e = { context: e, memoizedValue: t, next: null }, Yi === null) {
      if (Ws === null) throw Error(o(308));
      Yi = e, Ws.dependencies = { lanes: 0, firstContext: e };
    } else Yi = Yi.next = e;
    return t;
  }
  var gi = null;
  function _o(e) {
    gi === null ? gi = [e] : gi.push(e);
  }
  function yc(e, t, n, s) {
    var l = t.interleaved;
    return l === null ? (n.next = n, _o(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, s);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Zn = !1;
  function bo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function gc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Ln(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function qn(e, t, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (Ze & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Rn(e, n);
    }
    return l = s.interleaved, l === null ? (t.next = t, _o(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Rn(e, n);
  }
  function Gs(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ka(e, n);
    }
  }
  function xc(e, t) {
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
  function Qs(e, t, n, s) {
    var l = e.updateQueue;
    Zn = !1;
    var d = l.firstBaseUpdate, p = l.lastBaseUpdate, y = l.shared.pending;
    if (y !== null) {
      l.shared.pending = null;
      var N = y, I = N.next;
      N.next = null, p === null ? d = I : p.next = I, p = N;
      var X = e.alternate;
      X !== null && (X = X.updateQueue, y = X.lastBaseUpdate, y !== p && (y === null ? X.firstBaseUpdate = I : y.next = I, X.lastBaseUpdate = N));
    }
    if (d !== null) {
      var q = l.baseState;
      p = 0, X = I = N = null, y = d;
      do {
        var Y = y.lane, pe = y.eventTime;
        if ((s & Y) === Y) {
          X !== null && (X = X.next = {
            eventTime: pe,
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          });
          e: {
            var Se = e, Ne = y;
            switch (Y = t, pe = n, Ne.tag) {
              case 1:
                if (Se = Ne.payload, typeof Se == "function") {
                  q = Se.call(pe, q, Y);
                  break e;
                }
                q = Se;
                break e;
              case 3:
                Se.flags = Se.flags & -65537 | 128;
              case 0:
                if (Se = Ne.payload, Y = typeof Se == "function" ? Se.call(pe, q, Y) : Se, Y == null) break e;
                q = ee({}, q, Y);
                break e;
              case 2:
                Zn = !0;
            }
          }
          y.callback !== null && y.lane !== 0 && (e.flags |= 64, Y = l.effects, Y === null ? l.effects = [y] : Y.push(y));
        } else pe = { eventTime: pe, lane: Y, tag: y.tag, payload: y.payload, callback: y.callback, next: null }, X === null ? (I = X = pe, N = q) : X = X.next = pe, p |= Y;
        if (y = y.next, y === null) {
          if (y = l.shared.pending, y === null) break;
          Y = y, y = Y.next, Y.next = null, l.lastBaseUpdate = Y, l.shared.pending = null;
        }
      } while (!0);
      if (X === null && (N = q), l.baseState = N, l.firstBaseUpdate = I, l.lastBaseUpdate = X, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else d === null && (l.shared.lanes = 0);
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
  var Dr = {}, wn = Yn(Dr), Br = Yn(Dr), zr = Yn(Dr);
  function xi(e) {
    if (e === Dr) throw Error(o(174));
    return e;
  }
  function Po(e, t) {
    switch (ot(zr, t), ot(Br, e), ot(wn, Dr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ze(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ze(t, e);
    }
    ct(wn), ot(wn, t);
  }
  function Xi() {
    ct(wn), ct(Br), ct(zr);
  }
  function Sc(e) {
    xi(zr.current);
    var t = xi(wn.current), n = ze(t, e.type);
    t !== n && (ot(Br, e), ot(wn, n));
  }
  function Ao(e) {
    Br.current === e && (ct(wn), ct(Br));
  }
  var pt = Yn(0);
  function Ys(e) {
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
  function Lo() {
    for (var e = 0; e < Ro.length; e++) Ro[e]._workInProgressVersionPrimary = null;
    Ro.length = 0;
  }
  var Js = B.ReactCurrentDispatcher, Oo = B.ReactCurrentBatchConfig, ji = 0, vt = null, St = null, Et = null, Xs = !1, Vr = !1, Kr = 0, Bm = 0;
  function It() {
    throw Error(o(321));
  }
  function $o(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!mn(e[n], t[n])) return !1;
    return !0;
  }
  function Io(e, t, n, s, l, d) {
    if (ji = d, vt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Js.current = e === null || e.memoizedState === null ? Um : Hm, e = n(s, l), Vr) {
      d = 0;
      do {
        if (Vr = !1, Kr = 0, 25 <= d) throw Error(o(301));
        d += 1, Et = St = null, t.updateQueue = null, Js.current = Wm, e = n(s, l);
      } while (Vr);
    }
    if (Js.current = ea, t = St !== null && St.next !== null, ji = 0, Et = St = vt = null, Xs = !1, t) throw Error(o(300));
    return e;
  }
  function Fo() {
    var e = Kr !== 0;
    return Kr = 0, e;
  }
  function En() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Et === null ? vt.memoizedState = Et = e : Et = Et.next = e, Et;
  }
  function cn() {
    if (St === null) {
      var e = vt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = St.next;
    var t = Et === null ? vt.memoizedState : Et.next;
    if (t !== null) Et = t, St = e;
    else {
      if (e === null) throw Error(o(310));
      St = e, e = { memoizedState: St.memoizedState, baseState: St.baseState, baseQueue: St.baseQueue, queue: St.queue, next: null }, Et === null ? vt.memoizedState = Et = e : Et = Et.next = e;
    }
    return Et;
  }
  function Ur(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Do(e) {
    var t = cn(), n = t.queue;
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
      var y = p = null, N = null, I = d;
      do {
        var X = I.lane;
        if ((ji & X) === X) N !== null && (N = N.next = { lane: 0, action: I.action, hasEagerState: I.hasEagerState, eagerState: I.eagerState, next: null }), s = I.hasEagerState ? I.eagerState : e(s, I.action);
        else {
          var q = {
            lane: X,
            action: I.action,
            hasEagerState: I.hasEagerState,
            eagerState: I.eagerState,
            next: null
          };
          N === null ? (y = N = q, p = s) : N = N.next = q, vt.lanes |= X, Si |= X;
        }
        I = I.next;
      } while (I !== null && I !== d);
      N === null ? p = s : N.next = y, mn(s, t.memoizedState) || (Qt = !0), t.memoizedState = s, t.baseState = p, t.baseQueue = N, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        d = l.lane, vt.lanes |= d, Si |= d, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Bo(e) {
    var t = cn(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = n.dispatch, l = n.pending, d = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var p = l = l.next;
      do
        d = e(d, p.action), p = p.next;
      while (p !== l);
      mn(d, t.memoizedState) || (Qt = !0), t.memoizedState = d, t.baseQueue === null && (t.baseState = d), n.lastRenderedState = d;
    }
    return [d, s];
  }
  function wc() {
  }
  function Ec(e, t) {
    var n = vt, s = cn(), l = t(), d = !mn(s.memoizedState, l);
    if (d && (s.memoizedState = l, Qt = !0), s = s.queue, zo(Mc.bind(null, n, s, e), [e]), s.getSnapshot !== t || d || Et !== null && Et.memoizedState.tag & 1) {
      if (n.flags |= 2048, Hr(9, Cc.bind(null, n, s, l, t), void 0, null), Nt === null) throw Error(o(349));
      (ji & 30) !== 0 || Nc(n, t, l);
    }
    return l;
  }
  function Nc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = vt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, vt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Cc(e, t, n, s) {
    t.value = n, t.getSnapshot = s, Tc(t) && _c(e);
  }
  function Mc(e, t, n) {
    return n(function() {
      Tc(t) && _c(e);
    });
  }
  function Tc(e) {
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
  function bc(e) {
    var t = En();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ur, lastRenderedState: e }, t.queue = e, e = e.dispatch = Km.bind(null, vt, e), [t.memoizedState, e];
  }
  function Hr(e, t, n, s) {
    return e = { tag: e, create: t, destroy: n, deps: s, next: null }, t = vt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, vt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function Pc() {
    return cn().memoizedState;
  }
  function Zs(e, t, n, s) {
    var l = En();
    vt.flags |= e, l.memoizedState = Hr(1 | t, n, void 0, s === void 0 ? null : s);
  }
  function qs(e, t, n, s) {
    var l = cn();
    s = s === void 0 ? null : s;
    var d = void 0;
    if (St !== null) {
      var p = St.memoizedState;
      if (d = p.destroy, s !== null && $o(s, p.deps)) {
        l.memoizedState = Hr(t, n, d, s);
        return;
      }
    }
    vt.flags |= e, l.memoizedState = Hr(1 | t, n, d, s);
  }
  function Ac(e, t) {
    return Zs(8390656, 8, e, t);
  }
  function zo(e, t) {
    return qs(2048, 8, e, t);
  }
  function Rc(e, t) {
    return qs(4, 2, e, t);
  }
  function Lc(e, t) {
    return qs(4, 4, e, t);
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
    return n = n != null ? n.concat([e]) : null, qs(4, 4, Oc.bind(null, t, e), n);
  }
  function Vo() {
  }
  function Ic(e, t) {
    var n = cn();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && $o(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function Fc(e, t) {
    var n = cn();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && $o(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Dc(e, t, n) {
    return (ji & 21) === 0 ? (e.baseState && (e.baseState = !1, Qt = !0), e.memoizedState = n) : (mn(n, t) || (n = pu(), vt.lanes |= n, Si |= n, e.baseState = !0), t);
  }
  function zm(e, t) {
    var n = nt;
    nt = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = Oo.transition;
    Oo.transition = {};
    try {
      e(!1), t();
    } finally {
      nt = n, Oo.transition = s;
    }
  }
  function Bc() {
    return cn().memoizedState;
  }
  function Vm(e, t, n) {
    var s = ii(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, zc(e)) Vc(t, n);
    else if (n = yc(e, t, n, s), n !== null) {
      var l = Kt();
      gn(n, e, s, l), Kc(n, t, s);
    }
  }
  function Km(e, t, n) {
    var s = ii(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (zc(e)) Vc(t, l);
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
      n = yc(e, t, l, s), n !== null && (l = Kt(), gn(n, e, s, l), Kc(n, t, s));
    }
  }
  function zc(e) {
    var t = e.alternate;
    return e === vt || t !== null && t === vt;
  }
  function Vc(e, t) {
    Vr = Xs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Kc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ka(e, n);
    }
  }
  var ea = { readContext: un, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, Um = { readContext: un, useCallback: function(e, t) {
    return En().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: un, useEffect: Ac, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Zs(
      4194308,
      4,
      Oc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Zs(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Zs(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = En();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var s = En();
    return t = n !== void 0 ? n(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = Vm.bind(null, vt, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = En();
    return e = { current: e }, t.memoizedState = e;
  }, useState: bc, useDebugValue: Vo, useDeferredValue: function(e) {
    return En().memoizedState = e;
  }, useTransition: function() {
    var e = bc(!1), t = e[0];
    return e = zm.bind(null, e[1]), En().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var s = vt, l = En();
    if (dt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Nt === null) throw Error(o(349));
      (ji & 30) !== 0 || Nc(s, t, n);
    }
    l.memoizedState = n;
    var d = { value: n, getSnapshot: t };
    return l.queue = d, Ac(Mc.bind(
      null,
      s,
      d,
      e
    ), [e]), s.flags |= 2048, Hr(9, Cc.bind(null, s, d, n, t), void 0, null), n;
  }, useId: function() {
    var e = En(), t = Nt.identifierPrefix;
    if (dt) {
      var n = An, s = Pn;
      n = (s & ~(1 << 32 - Pt(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Kr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Bm++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Hm = {
    readContext: un,
    useCallback: Ic,
    useContext: un,
    useEffect: zo,
    useImperativeHandle: $c,
    useInsertionEffect: Rc,
    useLayoutEffect: Lc,
    useMemo: Fc,
    useReducer: Do,
    useRef: Pc,
    useState: function() {
      return Do(Ur);
    },
    useDebugValue: Vo,
    useDeferredValue: function(e) {
      var t = cn();
      return Dc(t, St.memoizedState, e);
    },
    useTransition: function() {
      var e = Do(Ur)[0], t = cn().memoizedState;
      return [e, t];
    },
    useMutableSource: wc,
    useSyncExternalStore: Ec,
    useId: Bc,
    unstable_isNewReconciler: !1
  }, Wm = { readContext: un, useCallback: Ic, useContext: un, useEffect: zo, useImperativeHandle: $c, useInsertionEffect: Rc, useLayoutEffect: Lc, useMemo: Fc, useReducer: Bo, useRef: Pc, useState: function() {
    return Bo(Ur);
  }, useDebugValue: Vo, useDeferredValue: function(e) {
    var t = cn();
    return St === null ? t.memoizedState = e : Dc(t, St.memoizedState, e);
  }, useTransition: function() {
    var e = Bo(Ur)[0], t = cn().memoizedState;
    return [e, t];
  }, useMutableSource: wc, useSyncExternalStore: Ec, useId: Bc, unstable_isNewReconciler: !1 };
  function vn(e, t) {
    if (e && e.defaultProps) {
      t = ee({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ko(e, t, n, s) {
    t = e.memoizedState, n = n(s, t), n = n == null ? t : ee({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ta = { isMounted: function(e) {
    return (e = e._reactInternals) ? Tn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = Kt(), l = ii(e), d = Ln(s, l);
    d.payload = t, n != null && (d.callback = n), t = qn(e, d, l), t !== null && (gn(t, e, l, s), Gs(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = Kt(), l = ii(e), d = Ln(s, l);
    d.tag = 1, d.payload = t, n != null && (d.callback = n), t = qn(e, d, l), t !== null && (gn(t, e, l, s), Gs(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Kt(), s = ii(e), l = Ln(n, s);
    l.tag = 2, t != null && (l.callback = t), t = qn(e, l, s), t !== null && (gn(t, e, s, n), Gs(t, e, s));
  } };
  function Uc(e, t, n, s, l, d, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, d, p) : t.prototype && t.prototype.isPureReactComponent ? !Pr(n, s) || !Pr(l, d) : !0;
  }
  function Hc(e, t, n) {
    var s = !1, l = Jn, d = t.contextType;
    return typeof d == "object" && d !== null ? d = un(d) : (l = Gt(t) ? vi : $t.current, s = t.contextTypes, d = (s = s != null) ? Ui(e, l) : Jn), t = new t(n, d), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ta, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = d), t;
  }
  function Wc(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && ta.enqueueReplaceState(t, t.state, null);
  }
  function Uo(e, t, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, bo(e);
    var d = t.contextType;
    typeof d == "object" && d !== null ? l.context = un(d) : (d = Gt(t) ? vi : $t.current, l.context = Ui(e, d)), l.state = e.memoizedState, d = t.getDerivedStateFromProps, typeof d == "function" && (Ko(e, t, d, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ta.enqueueReplaceState(l, l.state, null), Qs(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Zi(e, t) {
    try {
      var n = "", s = t;
      do
        n += Me(s), s = s.return;
      while (s);
      var l = n;
    } catch (d) {
      l = `
Error generating stack: ` + d.message + `
` + d.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Ho(e, t, n) {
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
  var Gm = typeof WeakMap == "function" ? WeakMap : Map;
  function Gc(e, t, n) {
    n = Ln(-1, n), n.tag = 3, n.payload = { element: null };
    var s = t.value;
    return n.callback = function() {
      la || (la = !0, ol = s), Wo(e, t);
    }, n;
  }
  function Qc(e, t, n) {
    n = Ln(-1, n), n.tag = 3;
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
      Wo(e, t), typeof s != "function" && (ti === null ? ti = /* @__PURE__ */ new Set([this]) : ti.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function Yc(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new Gm();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(n) || (l.add(n), e = op.bind(null, e, t, n), t.then(e, e));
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
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ln(-1, 1), t.tag = 2, qn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Qm = B.ReactCurrentOwner, Qt = !1;
  function Vt(e, t, n, s) {
    t.child = e === null ? kc(t, null, n, s) : Qi(t, e.child, n, s);
  }
  function Zc(e, t, n, s, l) {
    n = n.render;
    var d = t.ref;
    return Ji(t, l), s = Io(e, t, n, s, d, l), n = Fo(), e !== null && !Qt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (dt && n && xo(t), t.flags |= 1, Vt(e, t, s, l), t.child);
  }
  function qc(e, t, n, s, l) {
    if (e === null) {
      var d = n.type;
      return typeof d == "function" && !ml(d) && d.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = d, ed(e, t, d, s, l)) : (e = ma(n.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (d = e.child, (e.lanes & l) === 0) {
      var p = d.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Pr, n(p, s) && e.ref === t.ref) return On(e, t, l);
    }
    return t.flags |= 1, e = si(d, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ed(e, t, n, s, l) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (Pr(d, s) && e.ref === t.ref) if (Qt = !1, t.pendingProps = s = d, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Qt = !0);
      else return t.lanes = e.lanes, On(e, t, l);
    }
    return Go(e, t, n, s, l);
  }
  function td(e, t, n) {
    var s = t.pendingProps, l = s.children, d = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ot(er, nn), nn |= n;
    else {
      if ((n & 1073741824) === 0) return e = d !== null ? d.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ot(er, nn), nn |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = d !== null ? d.baseLanes : n, ot(er, nn), nn |= s;
    }
    else d !== null ? (s = d.baseLanes | n, t.memoizedState = null) : s = n, ot(er, nn), nn |= s;
    return Vt(e, t, l, n), t.child;
  }
  function nd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Go(e, t, n, s, l) {
    var d = Gt(n) ? vi : $t.current;
    return d = Ui(t, d), Ji(t, l), n = Io(e, t, n, s, d, l), s = Fo(), e !== null && !Qt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (dt && s && xo(t), t.flags |= 1, Vt(e, t, n, l), t.child);
  }
  function id(e, t, n, s, l) {
    if (Gt(n)) {
      var d = !0;
      Ds(t);
    } else d = !1;
    if (Ji(t, l), t.stateNode === null) ia(e, t), Hc(t, n, s), Uo(t, n, s, l), s = !0;
    else if (e === null) {
      var p = t.stateNode, y = t.memoizedProps;
      p.props = y;
      var N = p.context, I = n.contextType;
      typeof I == "object" && I !== null ? I = un(I) : (I = Gt(n) ? vi : $t.current, I = Ui(t, I));
      var X = n.getDerivedStateFromProps, q = typeof X == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      q || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== s || N !== I) && Wc(t, p, s, I), Zn = !1;
      var Y = t.memoizedState;
      p.state = Y, Qs(t, s, p, l), N = t.memoizedState, y !== s || Y !== N || Wt.current || Zn ? (typeof X == "function" && (Ko(t, n, X, s), N = t.memoizedState), (y = Zn || Uc(t, n, y, s, Y, N, I)) ? (q || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = N), p.props = s, p.state = N, p.context = I, s = y) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      p = t.stateNode, gc(e, t), y = t.memoizedProps, I = t.type === t.elementType ? y : vn(t.type, y), p.props = I, q = t.pendingProps, Y = p.context, N = n.contextType, typeof N == "object" && N !== null ? N = un(N) : (N = Gt(n) ? vi : $t.current, N = Ui(t, N));
      var pe = n.getDerivedStateFromProps;
      (X = typeof pe == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== q || Y !== N) && Wc(t, p, s, N), Zn = !1, Y = t.memoizedState, p.state = Y, Qs(t, s, p, l);
      var Se = t.memoizedState;
      y !== q || Y !== Se || Wt.current || Zn ? (typeof pe == "function" && (Ko(t, n, pe, s), Se = t.memoizedState), (I = Zn || Uc(t, n, I, s, Y, Se, N) || !1) ? (X || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(s, Se, N), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(s, Se, N)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && Y === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && Y === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Se), p.props = s, p.state = Se, p.context = N, s = I) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && Y === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && Y === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return Qo(e, t, n, s, d, l);
  }
  function Qo(e, t, n, s, l, d) {
    nd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!s && !p) return l && lc(t, n, !1), On(e, t, d);
    s = t.stateNode, Qm.current = t;
    var y = p && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && p ? (t.child = Qi(t, e.child, null, d), t.child = Qi(t, null, y, d)) : Vt(e, t, y, d), t.memoizedState = s.state, l && lc(t, n, !0), t.child;
  }
  function rd(e) {
    var t = e.stateNode;
    t.pendingContext ? ac(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ac(e, t.context, !1), Po(e, t.containerInfo);
  }
  function sd(e, t, n, s, l) {
    return Gi(), Eo(l), t.flags |= 256, Vt(e, t, n, s), t.child;
  }
  var Yo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Jo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ad(e, t, n) {
    var s = t.pendingProps, l = pt.current, d = !1, p = (t.flags & 128) !== 0, y;
    if ((y = p) || (y = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), y ? (d = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ot(pt, l & 1), e === null)
      return wo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = s.children, e = s.fallback, d ? (s = t.mode, d = t.child, p = { mode: "hidden", children: p }, (s & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = p) : d = pa(p, s, 0, null), e = Ci(e, s, n, null), d.return = t, e.return = t, d.sibling = e, t.child = d, t.child.memoizedState = Jo(n), t.memoizedState = Yo, e) : Xo(t, p));
    if (l = e.memoizedState, l !== null && (y = l.dehydrated, y !== null)) return Ym(e, t, p, s, y, l, n);
    if (d) {
      d = s.fallback, p = t.mode, l = e.child, y = l.sibling;
      var N = { mode: "hidden", children: s.children };
      return (p & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = N, t.deletions = null) : (s = si(l, N), s.subtreeFlags = l.subtreeFlags & 14680064), y !== null ? d = si(y, d) : (d = Ci(d, p, n, null), d.flags |= 2), d.return = t, s.return = t, s.sibling = d, t.child = s, s = d, d = t.child, p = e.child.memoizedState, p = p === null ? Jo(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, d.memoizedState = p, d.childLanes = e.childLanes & ~n, t.memoizedState = Yo, s;
    }
    return d = e.child, e = d.sibling, s = si(d, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function Xo(e, t) {
    return t = pa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function na(e, t, n, s) {
    return s !== null && Eo(s), Qi(t, e.child, null, n), e = Xo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Ym(e, t, n, s, l, d, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = Ho(Error(o(422))), na(e, t, p, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (d = s.fallback, l = t.mode, s = pa({ mode: "visible", children: s.children }, l, 0, null), d = Ci(d, l, p, null), d.flags |= 2, s.return = t, d.return = t, s.sibling = d, t.child = s, (t.mode & 1) !== 0 && Qi(t, e.child, null, p), t.child.memoizedState = Jo(p), t.memoizedState = Yo, d);
    if ((t.mode & 1) === 0) return na(e, t, p, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var y = s.dgst;
      return s = y, d = Error(o(419)), s = Ho(d, s, void 0), na(e, t, p, s);
    }
    if (y = (p & e.childLanes) !== 0, Qt || y) {
      if (s = Nt, s !== null) {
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
      return fl(), s = Ho(Error(o(421))), na(e, t, p, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = lp.bind(null, e), l._reactRetry = t, null) : (e = d.treeContext, tn = Qn(l.nextSibling), en = t, dt = !0, pn = null, e !== null && (on[ln++] = Pn, on[ln++] = An, on[ln++] = ki, Pn = e.id, An = e.overflow, ki = t), t = Xo(t, s.children), t.flags |= 4096, t);
  }
  function od(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), To(e.return, t, n);
  }
  function Zo(e, t, n, s, l) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = s, d.tail = n, d.tailMode = l);
  }
  function ld(e, t, n) {
    var s = t.pendingProps, l = s.revealOrder, d = s.tail;
    if (Vt(e, t, s.children, n), s = pt.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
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
    if (ot(pt, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Ys(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Zo(t, !1, l, n, d);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Ys(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Zo(t, !0, n, null, d);
        break;
      case "together":
        Zo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ia(e, t) {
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
  function Jm(e, t, n) {
    switch (t.tag) {
      case 3:
        rd(t), Gi();
        break;
      case 5:
        Sc(t);
        break;
      case 1:
        Gt(t.type) && Ds(t);
        break;
      case 4:
        Po(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        ot(Hs, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (ot(pt, pt.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? ad(e, t, n) : (ot(pt, pt.current & 1), e = On(e, t, n), e !== null ? e.sibling : null);
        ot(pt, pt.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return ld(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ot(pt, pt.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, td(e, t, n);
    }
    return On(e, t, n);
  }
  var ud, qo, cd, dd;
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
  }, qo = function() {
  }, cd = function(e, t, n, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, xi(wn.current);
      var d = null;
      switch (n) {
        case "input":
          l = be(e, l), s = be(e, s), d = [];
          break;
        case "select":
          l = ee({}, l, { value: void 0 }), s = ee({}, s, { value: void 0 }), d = [];
          break;
        case "textarea":
          l = Ie(e, l), s = Ie(e, s), d = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = $s);
      }
      he(n, s);
      var p;
      n = null;
      for (I in l) if (!s.hasOwnProperty(I) && l.hasOwnProperty(I) && l[I] != null) if (I === "style") {
        var y = l[I];
        for (p in y) y.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else I !== "dangerouslySetInnerHTML" && I !== "children" && I !== "suppressContentEditableWarning" && I !== "suppressHydrationWarning" && I !== "autoFocus" && (c.hasOwnProperty(I) ? d || (d = []) : (d = d || []).push(I, null));
      for (I in s) {
        var N = s[I];
        if (y = l?.[I], s.hasOwnProperty(I) && N !== y && (N != null || y != null)) if (I === "style") if (y) {
          for (p in y) !y.hasOwnProperty(p) || N && N.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in N) N.hasOwnProperty(p) && y[p] !== N[p] && (n || (n = {}), n[p] = N[p]);
        } else n || (d || (d = []), d.push(
          I,
          n
        )), n = N;
        else I === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, y = y ? y.__html : void 0, N != null && y !== N && (d = d || []).push(I, N)) : I === "children" ? typeof N != "string" && typeof N != "number" || (d = d || []).push(I, "" + N) : I !== "suppressContentEditableWarning" && I !== "suppressHydrationWarning" && (c.hasOwnProperty(I) ? (N != null && I === "onScroll" && ut("scroll", e), d || y === N || (d = [])) : (d = d || []).push(I, N));
      }
      n && (d = d || []).push("style", n);
      var I = d;
      (t.updateQueue = I) && (t.flags |= 4);
    }
  }, dd = function(e, t, n, s) {
    n !== s && (t.flags |= 4);
  };
  function Wr(e, t) {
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
        return Gt(t.type) && Fs(), Ft(t), null;
      case 3:
        return s = t.stateNode, Xi(), ct(Wt), ct($t), Lo(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (Ks(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pn !== null && (cl(pn), pn = null))), qo(e, t), Ft(t), null;
      case 5:
        Ao(t);
        var l = xi(zr.current);
        if (n = t.type, e !== null && t.stateNode != null) cd(e, t, n, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return Ft(t), null;
          }
          if (e = xi(wn.current), Ks(t)) {
            s = t.stateNode, n = t.type;
            var d = t.memoizedProps;
            switch (s[Sn] = t, s[$r] = d, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < Rr.length; l++) ut(Rr[l], s);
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
                se(s, d), ut("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!d.multiple }, ut("invalid", s);
                break;
              case "textarea":
                Qe(s, d), ut("invalid", s);
            }
            he(n, d), l = null;
            for (var p in d) if (d.hasOwnProperty(p)) {
              var y = d[p];
              p === "children" ? typeof y == "string" ? s.textContent !== y && (d.suppressHydrationWarning !== !0 && Os(s.textContent, y, e), l = ["children", y]) : typeof y == "number" && s.textContent !== "" + y && (d.suppressHydrationWarning !== !0 && Os(
                s.textContent,
                y,
                e
              ), l = ["children", "" + y]) : c.hasOwnProperty(p) && y != null && p === "onScroll" && ut("scroll", s);
            }
            switch (n) {
              case "input":
                ce(s), _e(s, d, !0);
                break;
              case "textarea":
                ce(s), Ot(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (s.onclick = $s);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = it(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = p.createElement(n, { is: s.is }) : (e = p.createElement(n), n === "select" && (p = e, s.multiple ? p.multiple = !0 : s.size && (p.size = s.size))) : e = p.createElementNS(e, n), e[Sn] = t, e[$r] = s, ud(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = ke(n, s), n) {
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
                  for (l = 0; l < Rr.length; l++) ut(Rr[l], e);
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
                  se(e, s), l = be(e, s), ut("invalid", e);
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = ee({}, s, { value: void 0 }), ut("invalid", e);
                  break;
                case "textarea":
                  Qe(e, s), l = Ie(e, s), ut("invalid", e);
                  break;
                default:
                  l = s;
              }
              he(n, l), y = l;
              for (d in y) if (y.hasOwnProperty(d)) {
                var N = y[d];
                d === "style" ? A(e, N) : d === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, N != null && Tt(e, N)) : d === "children" ? typeof N == "string" ? (n !== "textarea" || N !== "") && Bt(e, N) : typeof N == "number" && Bt(e, "" + N) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (c.hasOwnProperty(d) ? N != null && d === "onScroll" && ut("scroll", e) : N != null && z(e, d, N, p));
              }
              switch (n) {
                case "input":
                  ce(e), _e(e, s, !1);
                  break;
                case "textarea":
                  ce(e), Ot(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + Te(s.value));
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
                  typeof l.onClick == "function" && (e.onclick = $s);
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
        if (e && t.stateNode != null) dd(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (n = xi(zr.current), xi(wn.current), Ks(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[Sn] = t, (d = s.nodeValue !== n) && (e = en, e !== null)) switch (e.tag) {
              case 3:
                Os(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Os(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            d && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[Sn] = t, t.stateNode = s;
        }
        return Ft(t), null;
      case 13:
        if (ct(pt), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (dt && tn !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) mc(), Gi(), t.flags |= 98560, d = !1;
          else if (d = Ks(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(o(318));
              if (d = t.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(o(317));
              d[Sn] = t;
            } else Gi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), d = !1;
          } else pn !== null && (cl(pn), pn = null), d = !0;
          if (!d) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (pt.current & 1) !== 0 ? wt === 0 && (wt = 3) : fl())), t.updateQueue !== null && (t.flags |= 4), Ft(t), null);
      case 4:
        return Xi(), qo(e, t), e === null && Lr(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return Mo(t.type._context), Ft(t), null;
      case 17:
        return Gt(t.type) && Fs(), Ft(t), null;
      case 19:
        if (ct(pt), d = t.memoizedState, d === null) return Ft(t), null;
        if (s = (t.flags & 128) !== 0, p = d.rendering, p === null) if (s) Wr(d, !1);
        else {
          if (wt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Ys(e), p !== null) {
              for (t.flags |= 128, Wr(d, !1), s = p.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) d = n, e = s, d.flags &= 14680066, p = d.alternate, p === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = p.childLanes, d.lanes = p.lanes, d.child = p.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = p.memoizedProps, d.memoizedState = p.memoizedState, d.updateQueue = p.updateQueue, d.type = p.type, e = p.dependencies, d.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ot(pt, pt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          d.tail !== null && ft() > tr && (t.flags |= 128, s = !0, Wr(d, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = Ys(p), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Wr(d, !0), d.tail === null && d.tailMode === "hidden" && !p.alternate && !dt) return Ft(t), null;
          } else 2 * ft() - d.renderingStartTime > tr && n !== 1073741824 && (t.flags |= 128, s = !0, Wr(d, !1), t.lanes = 4194304);
          d.isBackwards ? (p.sibling = t.child, t.child = p) : (n = d.last, n !== null ? n.sibling = p : t.child = p, d.last = p);
        }
        return d.tail !== null ? (t = d.tail, d.rendering = t, d.tail = t.sibling, d.renderingStartTime = ft(), t.sibling = null, n = pt.current, ot(pt, s ? n & 1 | 2 : n & 1), t) : (Ft(t), null);
      case 22:
      case 23:
        return hl(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (nn & 1073741824) !== 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), null;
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
        return Gt(t.type) && Fs(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Xi(), ct(Wt), ct($t), Lo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Ao(t), null;
      case 13:
        if (ct(pt), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Gi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ct(pt), null;
      case 4:
        return Xi(), null;
      case 10:
        return Mo(t.type._context), null;
      case 22:
      case 23:
        return hl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ra = !1, Dt = !1, qm = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function qi(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      kt(e, t, s);
    }
    else n.current = null;
  }
  function el(e, t, n) {
    try {
      n();
    } catch (s) {
      kt(e, t, s);
    }
  }
  var hd = !1;
  function ep(e, t) {
    if (ho = Es, e = Uu(), io(e)) {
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
          var p = 0, y = -1, N = -1, I = 0, X = 0, q = e, Y = null;
          t: for (; ; ) {
            for (var pe; q !== n || l !== 0 && q.nodeType !== 3 || (y = p + l), q !== d || s !== 0 && q.nodeType !== 3 || (N = p + s), q.nodeType === 3 && (p += q.nodeValue.length), (pe = q.firstChild) !== null; )
              Y = q, q = pe;
            for (; ; ) {
              if (q === e) break t;
              if (Y === n && ++I === l && (y = p), Y === d && ++X === s && (N = p), (pe = q.nextSibling) !== null) break;
              q = Y, Y = q.parentNode;
            }
            q = pe;
          }
          n = y === -1 || N === -1 ? null : { start: y, end: N };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (fo = { focusedElem: e, selectionRange: n }, Es = !1, je = t; je !== null; ) if (t = je, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, je = e;
    else for (; je !== null; ) {
      t = je;
      try {
        var Se = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Se !== null) {
              var Ne = Se.memoizedProps, gt = Se.memoizedState, L = t.stateNode, T = L.getSnapshotBeforeUpdate(t.elementType === t.type ? Ne : vn(t.type, Ne), gt);
              L.__reactInternalSnapshotBeforeUpdate = T;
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
      } catch (ne) {
        kt(t, t.return, ne);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, je = e;
        break;
      }
      je = t.return;
    }
    return Se = hd, hd = !1, Se;
  }
  function Gr(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var d = l.destroy;
          l.destroy = void 0, d !== void 0 && el(t, n, d);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function sa(e, t) {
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
  function fd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, fd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Sn], delete t[$r], delete t[ko], delete t[$m], delete t[Im])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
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
  function nl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = $s));
    else if (s !== 4 && (e = e.child, e !== null)) for (nl(e, t, n), e = e.sibling; e !== null; ) nl(e, t, n), e = e.sibling;
  }
  function il(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (il(e, t, n), e = e.sibling; e !== null; ) il(e, t, n), e = e.sibling;
  }
  var At = null, kn = !1;
  function ei(e, t, n) {
    for (n = n.child; n !== null; ) vd(e, t, n), n = n.sibling;
  }
  function vd(e, t, n) {
    if (zt && typeof zt.onCommitFiberUnmount == "function") try {
      zt.onCommitFiberUnmount(mt, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Dt || qi(n, t);
      case 6:
        var s = At, l = kn;
        At = null, ei(e, t, n), At = s, kn = l, At !== null && (kn ? (e = At, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : At.removeChild(n.stateNode));
        break;
      case 18:
        At !== null && (kn ? (e = At, n = n.stateNode, e.nodeType === 8 ? vo(e.parentNode, n) : e.nodeType === 1 && vo(e, n), Nr(e)) : vo(At, n.stateNode));
        break;
      case 4:
        s = At, l = kn, At = n.stateNode.containerInfo, kn = !0, ei(e, t, n), At = s, kn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Dt && (s = n.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var d = l, p = d.destroy;
            d = d.tag, p !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && el(n, t, p), l = l.next;
          } while (l !== s);
        }
        ei(e, t, n);
        break;
      case 1:
        if (!Dt && (qi(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (y) {
          kt(n, t, y);
        }
        ei(e, t, n);
        break;
      case 21:
        ei(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Dt = (s = Dt) || n.memoizedState !== null, ei(e, t, n), Dt = s) : ei(e, t, n);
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
        var d = e, p = t, y = p;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 5:
              At = y.stateNode, kn = !1;
              break e;
            case 3:
              At = y.stateNode.containerInfo, kn = !0;
              break e;
            case 4:
              At = y.stateNode.containerInfo, kn = !0;
              break e;
          }
          y = y.return;
        }
        if (At === null) throw Error(o(160));
        vd(d, p, l), At = null, kn = !1;
        var N = l.alternate;
        N !== null && (N.return = null), l.return = null;
      } catch (I) {
        kt(l, t, I);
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
        if (yn(t, e), Nn(e), s & 4) {
          try {
            Gr(3, e, e.return), sa(3, e);
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
          try {
            Gr(5, e, e.return);
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        break;
      case 1:
        yn(t, e), Nn(e), s & 512 && n !== null && qi(n, n.return);
        break;
      case 5:
        if (yn(t, e), Nn(e), s & 512 && n !== null && qi(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Bt(l, "");
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var d = e.memoizedProps, p = n !== null ? n.memoizedProps : d, y = e.type, N = e.updateQueue;
          if (e.updateQueue = null, N !== null) try {
            y === "input" && d.type === "radio" && d.name != null && ve(l, d), ke(y, p);
            var I = ke(y, d);
            for (p = 0; p < N.length; p += 2) {
              var X = N[p], q = N[p + 1];
              X === "style" ? A(l, q) : X === "dangerouslySetInnerHTML" ? Tt(l, q) : X === "children" ? Bt(l, q) : z(l, X, q, I);
            }
            switch (y) {
              case "input":
                xe(l, d);
                break;
              case "textarea":
                at(l, d);
                break;
              case "select":
                var Y = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!d.multiple;
                var pe = d.value;
                pe != null ? Ge(l, !!d.multiple, pe, !1) : Y !== !!d.multiple && (d.defaultValue != null ? Ge(
                  l,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : Ge(l, !!d.multiple, d.multiple ? [] : "", !1));
            }
            l[$r] = d;
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        break;
      case 6:
        if (yn(t, e), Nn(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, d = e.memoizedProps;
          try {
            l.nodeValue = d;
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        break;
      case 3:
        if (yn(t, e), Nn(e), s & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Nr(t.containerInfo);
        } catch (Ne) {
          kt(e, e.return, Ne);
        }
        break;
      case 4:
        yn(t, e), Nn(e);
        break;
      case 13:
        yn(t, e), Nn(e), l = e.child, l.flags & 8192 && (d = l.memoizedState !== null, l.stateNode.isHidden = d, !d || l.alternate !== null && l.alternate.memoizedState !== null || (al = ft())), s & 4 && kd(e);
        break;
      case 22:
        if (X = n !== null && n.memoizedState !== null, e.mode & 1 ? (Dt = (I = Dt) || X, yn(t, e), Dt = I) : yn(t, e), Nn(e), s & 8192) {
          if (I = e.memoizedState !== null, (e.stateNode.isHidden = I) && !X && (e.mode & 1) !== 0) for (je = e, X = e.child; X !== null; ) {
            for (q = je = X; je !== null; ) {
              switch (Y = je, pe = Y.child, Y.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Gr(4, Y, Y.return);
                  break;
                case 1:
                  qi(Y, Y.return);
                  var Se = Y.stateNode;
                  if (typeof Se.componentWillUnmount == "function") {
                    s = Y, n = Y.return;
                    try {
                      t = s, Se.props = t.memoizedProps, Se.state = t.memoizedState, Se.componentWillUnmount();
                    } catch (Ne) {
                      kt(s, n, Ne);
                    }
                  }
                  break;
                case 5:
                  qi(Y, Y.return);
                  break;
                case 22:
                  if (Y.memoizedState !== null) {
                    jd(q);
                    continue;
                  }
              }
              pe !== null ? (pe.return = Y, je = pe) : jd(q);
            }
            X = X.sibling;
          }
          e: for (X = null, q = e; ; ) {
            if (q.tag === 5) {
              if (X === null) {
                X = q;
                try {
                  l = q.stateNode, I ? (d = l.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (y = q.stateNode, N = q.memoizedProps.style, p = N != null && N.hasOwnProperty("display") ? N.display : null, y.style.display = Ye("display", p));
                } catch (Ne) {
                  kt(e, e.return, Ne);
                }
              }
            } else if (q.tag === 6) {
              if (X === null) try {
                q.stateNode.nodeValue = I ? "" : q.memoizedProps;
              } catch (Ne) {
                kt(e, e.return, Ne);
              }
            } else if ((q.tag !== 22 && q.tag !== 23 || q.memoizedState === null || q === e) && q.child !== null) {
              q.child.return = q, q = q.child;
              continue;
            }
            if (q === e) break e;
            for (; q.sibling === null; ) {
              if (q.return === null || q.return === e) break e;
              X === q && (X = null), q = q.return;
            }
            X === q && (X = null), q.sibling.return = q.return, q = q.sibling;
          }
        }
        break;
      case 19:
        yn(t, e), Nn(e), s & 4 && kd(e);
        break;
      case 21:
        break;
      default:
        yn(
          t,
          e
        ), Nn(e);
    }
  }
  function Nn(e) {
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
            s.flags & 32 && (Bt(l, ""), s.flags &= -33);
            var d = pd(e);
            il(e, d, l);
            break;
          case 3:
          case 4:
            var p = s.stateNode.containerInfo, y = pd(e);
            nl(e, y, p);
            break;
          default:
            throw Error(o(161));
        }
      } catch (N) {
        kt(e, e.return, N);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function tp(e, t, n) {
    je = e, gd(e);
  }
  function gd(e, t, n) {
    for (var s = (e.mode & 1) !== 0; je !== null; ) {
      var l = je, d = l.child;
      if (l.tag === 22 && s) {
        var p = l.memoizedState !== null || ra;
        if (!p) {
          var y = l.alternate, N = y !== null && y.memoizedState !== null || Dt;
          y = ra;
          var I = Dt;
          if (ra = p, (Dt = N) && !I) for (je = l; je !== null; ) p = je, N = p.child, p.tag === 22 && p.memoizedState !== null ? Sd(l) : N !== null ? (N.return = p, je = N) : Sd(l);
          for (; d !== null; ) je = d, gd(d), d = d.sibling;
          je = l, ra = y, Dt = I;
        }
        xd(e);
      } else (l.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = l, je = d) : xd(e);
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
              Dt || sa(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Dt) if (n === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : vn(t.type, n.memoizedProps);
                s.componentDidUpdate(l, n.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var d = t.updateQueue;
              d !== null && jc(t, d, s);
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
                var I = t.alternate;
                if (I !== null) {
                  var X = I.memoizedState;
                  if (X !== null) {
                    var q = X.dehydrated;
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
        } catch (Y) {
          kt(t, t.return, Y);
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
              sa(4, t);
            } catch (N) {
              kt(t, n, N);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (N) {
                kt(t, l, N);
              }
            }
            var d = t.return;
            try {
              tl(t);
            } catch (N) {
              kt(t, d, N);
            }
            break;
          case 5:
            var p = t.return;
            try {
              tl(t);
            } catch (N) {
              kt(t, p, N);
            }
        }
      } catch (N) {
        kt(t, t.return, N);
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
  var np = Math.ceil, aa = B.ReactCurrentDispatcher, rl = B.ReactCurrentOwner, dn = B.ReactCurrentBatchConfig, Ze = 0, Nt = null, jt = null, Rt = 0, nn = 0, er = Yn(0), wt = 0, Qr = null, Si = 0, oa = 0, sl = 0, Yr = null, Yt = null, al = 0, tr = 1 / 0, $n = null, la = !1, ol = null, ti = null, ua = !1, ni = null, ca = 0, Jr = 0, ll = null, da = -1, ha = 0;
  function Kt() {
    return (Ze & 6) !== 0 ? ft() : da !== -1 ? da : da = ft();
  }
  function ii(e) {
    return (e.mode & 1) === 0 ? 1 : (Ze & 2) !== 0 && Rt !== 0 ? Rt & -Rt : Dm.transition !== null ? (ha === 0 && (ha = pu()), ha) : (e = nt, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Eu(e.type)), e);
  }
  function gn(e, t, n, s) {
    if (50 < Jr) throw Jr = 0, ll = null, Error(o(185));
    xr(e, n, s), ((Ze & 2) === 0 || e !== Nt) && (e === Nt && ((Ze & 2) === 0 && (oa |= n), wt === 4 && ri(e, Rt)), Jt(e, s), n === 1 && Ze === 0 && (t.mode & 1) === 0 && (tr = ft() + 500, Bs && Xn()));
  }
  function Jt(e, t) {
    var n = e.callbackNode;
    Df(e, t);
    var s = js(e, e === Nt ? Rt : 0);
    if (s === 0) n !== null && ks(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (n != null && ks(n), t === 1) e.tag === 0 ? Fm(Ed.bind(null, e)) : uc(Ed.bind(null, e)), Lm(function() {
        (Ze & 6) === 0 && Xn();
      }), n = null;
      else {
        switch (vu(s)) {
          case 1:
            n = jn;
            break;
          case 4:
            n = O;
            break;
          case 16:
            n = ye;
            break;
          case 536870912:
            n = Zt;
            break;
          default:
            n = ye;
        }
        n = Ad(n, wd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function wd(e, t) {
    if (da = -1, ha = 0, (Ze & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (nr() && e.callbackNode !== n) return null;
    var s = js(e, e === Nt ? Rt : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = fa(e, s);
    else {
      t = s;
      var l = Ze;
      Ze |= 2;
      var d = Cd();
      (Nt !== e || Rt !== t) && ($n = null, tr = ft() + 500, Ei(e, t));
      do
        try {
          sp();
          break;
        } catch (y) {
          Nd(e, y);
        }
      while (!0);
      Co(), aa.current = d, Ze = l, jt !== null ? t = 0 : (Nt = null, Rt = 0, t = wt);
    }
    if (t !== 0) {
      if (t === 2 && (l = za(e), l !== 0 && (s = l, t = ul(e, l))), t === 1) throw n = Qr, Ei(e, 0), ri(e, s), Jt(e, ft()), n;
      if (t === 6) ri(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !ip(l) && (t = fa(e, s), t === 2 && (d = za(e), d !== 0 && (s = d, t = ul(e, d))), t === 1)) throw n = Qr, Ei(e, 0), ri(e, s), Jt(e, ft()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ni(e, Yt, $n);
            break;
          case 3:
            if (ri(e, s), (s & 130023424) === s && (t = al + 500 - ft(), 10 < t)) {
              if (js(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                Kt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = po(Ni.bind(null, e, Yt, $n), t);
              break;
            }
            Ni(e, Yt, $n);
            break;
          case 4:
            if (ri(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var p = 31 - Pt(s);
              d = 1 << p, p = t[p], p > l && (l = p), s &= ~d;
            }
            if (s = l, s = ft() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * np(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = po(Ni.bind(null, e, Yt, $n), s);
              break;
            }
            Ni(e, Yt, $n);
            break;
          case 5:
            Ni(e, Yt, $n);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Jt(e, ft()), e.callbackNode === n ? wd.bind(null, e) : null;
  }
  function ul(e, t) {
    var n = Yr;
    return e.current.memoizedState.isDehydrated && (Ei(e, t).flags |= 256), e = fa(e, t), e !== 2 && (t = Yt, Yt = n, t !== null && cl(t)), e;
  }
  function cl(e) {
    Yt === null ? Yt = e : Yt.push.apply(Yt, e);
  }
  function ip(e) {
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
  function ri(e, t) {
    for (t &= ~sl, t &= ~oa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Pt(t), s = 1 << n;
      e[n] = -1, t &= ~s;
    }
  }
  function Ed(e) {
    if ((Ze & 6) !== 0) throw Error(o(327));
    nr();
    var t = js(e, 0);
    if ((t & 1) === 0) return Jt(e, ft()), null;
    var n = fa(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = za(e);
      s !== 0 && (t = s, n = ul(e, s));
    }
    if (n === 1) throw n = Qr, Ei(e, 0), ri(e, t), Jt(e, ft()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ni(e, Yt, $n), Jt(e, ft()), null;
  }
  function dl(e, t) {
    var n = Ze;
    Ze |= 1;
    try {
      return e(t);
    } finally {
      Ze = n, Ze === 0 && (tr = ft() + 500, Bs && Xn());
    }
  }
  function wi(e) {
    ni !== null && ni.tag === 0 && (Ze & 6) === 0 && nr();
    var t = Ze;
    Ze |= 1;
    var n = dn.transition, s = nt;
    try {
      if (dn.transition = null, nt = 1, e) return e();
    } finally {
      nt = s, dn.transition = n, Ze = t, (Ze & 6) === 0 && Xn();
    }
  }
  function hl() {
    nn = er.current, ct(er);
  }
  function Ei(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Rm(n)), jt !== null) for (n = jt.return; n !== null; ) {
      var s = n;
      switch (jo(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Fs();
          break;
        case 3:
          Xi(), ct(Wt), ct($t), Lo();
          break;
        case 5:
          Ao(s);
          break;
        case 4:
          Xi();
          break;
        case 13:
          ct(pt);
          break;
        case 19:
          ct(pt);
          break;
        case 10:
          Mo(s.type._context);
          break;
        case 22:
        case 23:
          hl();
      }
      n = n.return;
    }
    if (Nt = e, jt = e = si(e.current, null), Rt = nn = t, wt = 0, Qr = null, sl = oa = Si = 0, Yt = Yr = null, gi !== null) {
      for (t = 0; t < gi.length; t++) if (n = gi[t], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var l = s.next, d = n.pending;
        if (d !== null) {
          var p = d.next;
          d.next = l, s.next = p;
        }
        n.pending = s;
      }
      gi = null;
    }
    return e;
  }
  function Nd(e, t) {
    do {
      var n = jt;
      try {
        if (Co(), Js.current = ea, Xs) {
          for (var s = vt.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          Xs = !1;
        }
        if (ji = 0, Et = St = vt = null, Vr = !1, Kr = 0, rl.current = null, n === null || n.return === null) {
          wt = 1, Qr = t, jt = null;
          break;
        }
        e: {
          var d = e, p = n.return, y = n, N = t;
          if (t = Rt, y.flags |= 32768, N !== null && typeof N == "object" && typeof N.then == "function") {
            var I = N, X = y, q = X.tag;
            if ((X.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
              var Y = X.alternate;
              Y ? (X.updateQueue = Y.updateQueue, X.memoizedState = Y.memoizedState, X.lanes = Y.lanes) : (X.updateQueue = null, X.memoizedState = null);
            }
            var pe = Jc(p);
            if (pe !== null) {
              pe.flags &= -257, Xc(pe, p, y, d, t), pe.mode & 1 && Yc(d, I, t), t = pe, N = I;
              var Se = t.updateQueue;
              if (Se === null) {
                var Ne = /* @__PURE__ */ new Set();
                Ne.add(N), t.updateQueue = Ne;
              } else Se.add(N);
              break e;
            } else {
              if ((t & 1) === 0) {
                Yc(d, I, t), fl();
                break e;
              }
              N = Error(o(426));
            }
          } else if (dt && y.mode & 1) {
            var gt = Jc(p);
            if (gt !== null) {
              (gt.flags & 65536) === 0 && (gt.flags |= 256), Xc(gt, p, y, d, t), Eo(Zi(N, y));
              break e;
            }
          }
          d = N = Zi(N, y), wt !== 4 && (wt = 2), Yr === null ? Yr = [d] : Yr.push(d), d = p;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, t &= -t, d.lanes |= t;
                var L = Gc(d, N, t);
                xc(d, L);
                break e;
              case 1:
                y = N;
                var T = d.type, $ = d.stateNode;
                if ((d.flags & 128) === 0 && (typeof T.getDerivedStateFromError == "function" || $ !== null && typeof $.componentDidCatch == "function" && (ti === null || !ti.has($)))) {
                  d.flags |= 65536, t &= -t, d.lanes |= t;
                  var ne = Qc(d, y, t);
                  xc(d, ne);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        Td(n);
      } catch (Ce) {
        t = Ce, jt === n && n !== null && (jt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Cd() {
    var e = aa.current;
    return aa.current = ea, e === null ? ea : e;
  }
  function fl() {
    (wt === 0 || wt === 3 || wt === 2) && (wt = 4), Nt === null || (Si & 268435455) === 0 && (oa & 268435455) === 0 || ri(Nt, Rt);
  }
  function fa(e, t) {
    var n = Ze;
    Ze |= 2;
    var s = Cd();
    (Nt !== e || Rt !== t) && ($n = null, Ei(e, t));
    do
      try {
        rp();
        break;
      } catch (l) {
        Nd(e, l);
      }
    while (!0);
    if (Co(), Ze = n, aa.current = s, jt !== null) throw Error(o(261));
    return Nt = null, Rt = 0, wt;
  }
  function rp() {
    for (; jt !== null; ) Md(jt);
  }
  function sp() {
    for (; jt !== null && !ys(); ) Md(jt);
  }
  function Md(e) {
    var t = Pd(e.alternate, e, nn);
    e.memoizedProps = e.pendingProps, t === null ? Td(e) : jt = t, rl.current = null;
  }
  function Td(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Xm(n, t, nn), n !== null) {
          jt = n;
          return;
        }
      } else {
        if (n = Zm(n, t), n !== null) {
          n.flags &= 32767, jt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          wt = 6, jt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        jt = t;
        return;
      }
      jt = t = e;
    } while (t !== null);
    wt === 0 && (wt = 5);
  }
  function Ni(e, t, n) {
    var s = nt, l = dn.transition;
    try {
      dn.transition = null, nt = 1, ap(e, t, n, s);
    } finally {
      dn.transition = l, nt = s;
    }
    return null;
  }
  function ap(e, t, n, s) {
    do
      nr();
    while (ni !== null);
    if ((Ze & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var d = n.lanes | n.childLanes;
    if (Bf(e, d), e === Nt && (jt = Nt = null, Rt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ua || (ua = !0, Ad(ye, function() {
      return nr(), null;
    })), d = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || d) {
      d = dn.transition, dn.transition = null;
      var p = nt;
      nt = 1;
      var y = Ze;
      Ze |= 4, rl.current = null, ep(e, n), yd(n, e), Cm(fo), Es = !!ho, fo = ho = null, e.current = n, tp(n), Ba(), Ze = y, nt = p, dn.transition = d;
    } else e.current = n;
    if (ua && (ua = !1, ni = e, ca = l), d = e.pendingLanes, d === 0 && (ti = null), yr(n.stateNode), Jt(e, ft()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (la) throw la = !1, e = ol, ol = null, e;
    return (ca & 1) !== 0 && e.tag !== 0 && nr(), d = e.pendingLanes, (d & 1) !== 0 ? e === ll ? Jr++ : (Jr = 0, ll = e) : Jr = 0, Xn(), null;
  }
  function nr() {
    if (ni !== null) {
      var e = vu(ca), t = dn.transition, n = nt;
      try {
        if (dn.transition = null, nt = 16 > e ? 16 : e, ni === null) var s = !1;
        else {
          if (e = ni, ni = null, ca = 0, (Ze & 6) !== 0) throw Error(o(331));
          var l = Ze;
          for (Ze |= 4, je = e.current; je !== null; ) {
            var d = je, p = d.child;
            if ((je.flags & 16) !== 0) {
              var y = d.deletions;
              if (y !== null) {
                for (var N = 0; N < y.length; N++) {
                  var I = y[N];
                  for (je = I; je !== null; ) {
                    var X = je;
                    switch (X.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Gr(8, X, d);
                    }
                    var q = X.child;
                    if (q !== null) q.return = X, je = q;
                    else for (; je !== null; ) {
                      X = je;
                      var Y = X.sibling, pe = X.return;
                      if (fd(X), X === I) {
                        je = null;
                        break;
                      }
                      if (Y !== null) {
                        Y.return = pe, je = Y;
                        break;
                      }
                      je = pe;
                    }
                  }
                }
                var Se = d.alternate;
                if (Se !== null) {
                  var Ne = Se.child;
                  if (Ne !== null) {
                    Se.child = null;
                    do {
                      var gt = Ne.sibling;
                      Ne.sibling = null, Ne = gt;
                    } while (Ne !== null);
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
                  Gr(9, d, d.return);
              }
              var L = d.sibling;
              if (L !== null) {
                L.return = d.return, je = L;
                break e;
              }
              je = d.return;
            }
          }
          var T = e.current;
          for (je = T; je !== null; ) {
            p = je;
            var $ = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && $ !== null) $.return = p, je = $;
            else e: for (p = T; je !== null; ) {
              if (y = je, (y.flags & 2048) !== 0) try {
                switch (y.tag) {
                  case 0:
                  case 11:
                  case 15:
                    sa(9, y);
                }
              } catch (Ce) {
                kt(y, y.return, Ce);
              }
              if (y === p) {
                je = null;
                break e;
              }
              var ne = y.sibling;
              if (ne !== null) {
                ne.return = y.return, je = ne;
                break e;
              }
              je = y.return;
            }
          }
          if (Ze = l, Xn(), zt && typeof zt.onPostCommitFiberRoot == "function") try {
            zt.onPostCommitFiberRoot(mt, e);
          } catch {
          }
          s = !0;
        }
        return s;
      } finally {
        nt = n, dn.transition = t;
      }
    }
    return !1;
  }
  function _d(e, t, n) {
    t = Zi(n, t), t = Gc(e, t, 1), e = qn(e, t, 1), t = Kt(), e !== null && (xr(e, 1, t), Jt(e, t));
  }
  function kt(e, t, n) {
    if (e.tag === 3) _d(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        _d(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ti === null || !ti.has(s))) {
          e = Zi(n, e), e = Qc(t, e, 1), t = qn(t, e, 1), e = Kt(), t !== null && (xr(t, 1, e), Jt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function op(e, t, n) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = Kt(), e.pingedLanes |= e.suspendedLanes & n, Nt === e && (Rt & n) === n && (wt === 4 || wt === 3 && (Rt & 130023424) === Rt && 500 > ft() - al ? Ei(e, 0) : sl |= n), Jt(e, t);
  }
  function bd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = xs, xs <<= 1, (xs & 130023424) === 0 && (xs = 4194304)));
    var n = Kt();
    e = Rn(e, t), e !== null && (xr(e, t, n), Jt(e, n));
  }
  function lp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), bd(e, n);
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
    s !== null && s.delete(t), bd(e, n);
  }
  var Pd;
  Pd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Wt.current) Qt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Qt = !1, Jm(e, t, n);
      Qt = (e.flags & 131072) !== 0;
    }
    else Qt = !1, dt && (t.flags & 1048576) !== 0 && cc(t, Vs, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        ia(e, t), e = t.pendingProps;
        var l = Ui(t, $t.current);
        Ji(t, n), l = Io(null, t, s, e, l, n);
        var d = Fo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Gt(s) ? (d = !0, Ds(t)) : d = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, bo(t), l.updater = ta, t.stateNode = l, l._reactInternals = t, Uo(t, s, e, n), t = Qo(null, t, s, !0, d, n)) : (t.tag = 0, dt && d && xo(t), Vt(null, t, l, n), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (ia(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = dp(s), e = vn(s, e), l) {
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
              t = qc(null, t, s, vn(s.type, e), n);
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), Go(e, t, s, l, n);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), id(e, t, s, l, n);
      case 3:
        e: {
          if (rd(t), e === null) throw Error(o(387));
          s = t.pendingProps, d = t.memoizedState, l = d.element, gc(e, t), Qs(t, s, null, n);
          var p = t.memoizedState;
          if (s = p.element, d.isDehydrated) if (d = { element: s, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = d, t.memoizedState = d, t.flags & 256) {
            l = Zi(Error(o(423)), t), t = sd(e, t, s, n, l);
            break e;
          } else if (s !== l) {
            l = Zi(Error(o(424)), t), t = sd(e, t, s, n, l);
            break e;
          } else for (tn = Qn(t.stateNode.containerInfo.firstChild), en = t, dt = !0, pn = null, n = kc(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Gi(), s === l) {
              t = On(e, t, n);
              break e;
            }
            Vt(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Sc(t), e === null && wo(t), s = t.type, l = t.pendingProps, d = e !== null ? e.memoizedProps : null, p = l.children, mo(s, l) ? p = null : d !== null && mo(s, d) && (t.flags |= 32), nd(e, t), Vt(e, t, p, n), t.child;
      case 6:
        return e === null && wo(t), null;
      case 13:
        return ad(e, t, n);
      case 4:
        return Po(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = Qi(t, null, s, n) : Vt(e, t, s, n), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), Zc(e, t, s, l, n);
      case 7:
        return Vt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Vt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Vt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, d = t.memoizedProps, p = l.value, ot(Hs, s._currentValue), s._currentValue = p, d !== null) if (mn(d.value, p)) {
            if (d.children === l.children && !Wt.current) {
              t = On(e, t, n);
              break e;
            }
          } else for (d = t.child, d !== null && (d.return = t); d !== null; ) {
            var y = d.dependencies;
            if (y !== null) {
              p = d.child;
              for (var N = y.firstContext; N !== null; ) {
                if (N.context === s) {
                  if (d.tag === 1) {
                    N = Ln(-1, n & -n), N.tag = 2;
                    var I = d.updateQueue;
                    if (I !== null) {
                      I = I.shared;
                      var X = I.pending;
                      X === null ? N.next = N : (N.next = X.next, X.next = N), I.pending = N;
                    }
                  }
                  d.lanes |= n, N = d.alternate, N !== null && (N.lanes |= n), To(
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
              p.lanes |= n, y = p.alternate, y !== null && (y.lanes |= n), To(p, n, t), p = d.sibling;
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
          Vt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, Ji(t, n), l = un(l), s = s(l), t.flags |= 1, Vt(e, t, s, n), t.child;
      case 14:
        return s = t.type, l = vn(s, t.pendingProps), l = vn(s.type, l), qc(e, t, s, l, n);
      case 15:
        return ed(e, t, t.type, t.pendingProps, n);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), ia(e, t), t.tag = 1, Gt(s) ? (e = !0, Ds(t)) : e = !1, Ji(t, n), Hc(t, s, l), Uo(t, s, l, n), Qo(null, t, s, !0, e, n);
      case 19:
        return ld(e, t, n);
      case 22:
        return td(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Ad(e, t) {
    return bt(e, t);
  }
  function cp(e, t, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function hn(e, t, n, s) {
    return new cp(e, t, n, s);
  }
  function ml(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function dp(e) {
    if (typeof e == "function") return ml(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ee) return 11;
      if (e === U) return 14;
    }
    return 2;
  }
  function si(e, t) {
    var n = e.alternate;
    return n === null ? (n = hn(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ma(e, t, n, s, l, d) {
    var p = 2;
    if (s = e, typeof e == "function") ml(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case F:
        return Ci(n.children, l, d, t);
      case R:
        p = 8, l |= 8;
        break;
      case K:
        return e = hn(12, n, t, l | 2), e.elementType = K, e.lanes = d, e;
      case W:
        return e = hn(13, n, t, l), e.elementType = W, e.lanes = d, e;
      case oe:
        return e = hn(19, n, t, l), e.elementType = oe, e.lanes = d, e;
      case de:
        return pa(n, l, d, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Z:
            p = 10;
            break e;
          case re:
            p = 9;
            break e;
          case Ee:
            p = 11;
            break e;
          case U:
            p = 14;
            break e;
          case le:
            p = 16, s = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = hn(p, n, t, l), t.elementType = e, t.type = s, t.lanes = d, t;
  }
  function Ci(e, t, n, s) {
    return e = hn(7, e, s, t), e.lanes = n, e;
  }
  function pa(e, t, n, s) {
    return e = hn(22, e, s, t), e.elementType = de, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function pl(e, t, n) {
    return e = hn(6, e, null, t), e.lanes = n, e;
  }
  function vl(e, t, n) {
    return t = hn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function hp(e, t, n, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Va(0), this.expirationTimes = Va(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Va(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function kl(e, t, n, s, l, d, p, y, N) {
    return e = new hp(e, t, n, y, N), t === 1 ? (t = 1, d === !0 && (t |= 8)) : t = 0, d = hn(3, null, null, t), e.current = d, d.stateNode = e, d.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, bo(d), e;
  }
  function fp(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: J, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function Rd(e) {
    if (!e) return Jn;
    e = e._reactInternals;
    e: {
      if (Tn(e) !== e || e.tag !== 1) throw Error(o(170));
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
      if (Gt(n)) return oc(e, n, t);
    }
    return t;
  }
  function Ld(e, t, n, s, l, d, p, y, N) {
    return e = kl(n, s, !0, e, l, d, p, y, N), e.context = Rd(null), n = e.current, s = Kt(), l = ii(n), d = Ln(s, l), d.callback = t ?? null, qn(n, d, l), e.current.lanes = l, xr(e, l, s), Jt(e, s), e;
  }
  function va(e, t, n, s) {
    var l = t.current, d = Kt(), p = ii(l);
    return n = Rd(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ln(d, p), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = qn(l, t, p), e !== null && (gn(e, l, p, d), Gs(e, l, p)), p;
  }
  function ka(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Od(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function yl(e, t) {
    Od(e, t), (e = e.alternate) && Od(e, t);
  }
  function mp() {
    return null;
  }
  var $d = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function gl(e) {
    this._internalRoot = e;
  }
  ya.prototype.render = gl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    va(e, t, null, null);
  }, ya.prototype.unmount = gl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      wi(function() {
        va(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function ya(e) {
    this._internalRoot = e;
  }
  ya.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = gu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Hn.length && t !== 0 && t < Hn[n].priority; n++) ;
      Hn.splice(n, 0, e), n === 0 && Su(e);
    }
  };
  function xl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ga(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Id() {
  }
  function pp(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var d = s;
        s = function() {
          var I = ka(p);
          d.call(I);
        };
      }
      var p = Ld(t, s, e, 0, null, !1, !1, "", Id);
      return e._reactRootContainer = p, e[_n] = p.current, Lr(e.nodeType === 8 ? e.parentNode : e), wi(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var y = s;
      s = function() {
        var I = ka(N);
        y.call(I);
      };
    }
    var N = kl(e, 0, !1, null, null, !1, !1, "", Id);
    return e._reactRootContainer = N, e[_n] = N.current, Lr(e.nodeType === 8 ? e.parentNode : e), wi(function() {
      va(t, N, n, s);
    }), N;
  }
  function xa(e, t, n, s, l) {
    var d = n._reactRootContainer;
    if (d) {
      var p = d;
      if (typeof l == "function") {
        var y = l;
        l = function() {
          var N = ka(p);
          y.call(N);
        };
      }
      va(t, p, e, l);
    } else p = pp(n, t, e, l, s);
    return ka(p);
  }
  ku = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = gr(t.pendingLanes);
          n !== 0 && (Ka(t, n | 1), Jt(t, ft()), (Ze & 6) === 0 && (tr = ft() + 500, Xn()));
        }
        break;
      case 13:
        wi(function() {
          var s = Rn(e, 1);
          if (s !== null) {
            var l = Kt();
            gn(s, e, 1, l);
          }
        }), yl(e, 1);
    }
  }, Ua = function(e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = Kt();
        gn(t, e, 134217728, n);
      }
      yl(e, 134217728);
    }
  }, yu = function(e) {
    if (e.tag === 13) {
      var t = ii(e), n = Rn(e, t);
      if (n !== null) {
        var s = Kt();
        gn(n, e, t, s);
      }
      yl(e, t);
    }
  }, gu = function() {
    return nt;
  }, xu = function(e, t) {
    var n = nt;
    try {
      return nt = e, t();
    } finally {
      nt = n;
    }
  }, Je = function(e, t, n) {
    switch (t) {
      case "input":
        if (xe(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var s = n[t];
            if (s !== e && s.form === e.form) {
              var l = Is(s);
              if (!l) throw Error(o(90));
              ae(s), xe(s, l);
            }
          }
        }
        break;
      case "textarea":
        at(e, n);
        break;
      case "select":
        t = n.value, t != null && Ge(e, !!n.multiple, t, !1);
    }
  }, hs = dl, pr = wi;
  var vp = { usingClientEntryPoint: !1, Events: [Ir, Vi, Is, hi, mr, dl] }, Xr = { findFiberByHostInstance: pi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, kp = { bundleType: Xr.bundleType, version: Xr.version, rendererPackageName: Xr.rendererPackageName, rendererConfig: Xr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ps(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Xr.findFiberByHostInstance || mp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ja = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ja.isDisabled && ja.supportsFiber) try {
      mt = ja.inject(kp), zt = ja;
    } catch {
    }
  }
  return Xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = vp, Xt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!xl(t)) throw Error(o(200));
    return fp(e, t, null, n);
  }, Xt.createRoot = function(e, t) {
    if (!xl(e)) throw Error(o(299));
    var n = !1, s = "", l = $d;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = kl(e, 1, !1, null, null, n, !1, s, l), e[_n] = t.current, Lr(e.nodeType === 8 ? e.parentNode : e), new gl(t);
  }, Xt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = ps(t), e = e === null ? null : e.stateNode, e;
  }, Xt.flushSync = function(e) {
    return wi(e);
  }, Xt.hydrate = function(e, t, n) {
    if (!ga(t)) throw Error(o(200));
    return xa(null, e, t, !0, n);
  }, Xt.hydrateRoot = function(e, t, n) {
    if (!xl(e)) throw Error(o(405));
    var s = n != null && n.hydratedSources || null, l = !1, d = "", p = $d;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (d = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = Ld(t, null, e, 1, n ?? null, l, !1, d, p), e[_n] = t.current, Lr(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new ya(t);
  }, Xt.render = function(e, t, n) {
    if (!ga(t)) throw Error(o(200));
    return xa(null, e, t, !1, n);
  }, Xt.unmountComponentAtNode = function(e) {
    if (!ga(e)) throw Error(o(40));
    return e._reactRootContainer ? (wi(function() {
      xa(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Xt.unstable_batchedUpdates = dl, Xt.unstable_renderSubtreeIntoContainer = function(e, t, n, s) {
    if (!ga(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return xa(e, t, n, !1, s);
  }, Xt.version = "18.3.1-next-f1338f8080-20240426", Xt;
}
var Hd;
function Cp() {
  if (Hd) return wl.exports;
  Hd = 1;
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
function Mp() {
  if (Wd) return Sa;
  Wd = 1;
  var r = Cp();
  return Sa.createRoot = r.createRoot, Sa.hydrateRoot = r.hydrateRoot, Sa;
}
var Tp = Mp();
const _p = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, f = 7, m = [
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
  }, C = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, P = 0, w = C.rail, E = 42, D = 54, b = 34, z = 11, B = (P + w) / 2, V = E + (u.length - 1) * b + 30, J = (ie) => w + ie * D, F = (ie) => ie === 0 ? B : J(ie) - D / 2, R = (ie) => E + ie * b;
  let K = 0;
  function Z({ count: ie, cell: ce, row: ae, firstY: ge, dimmed: be = [] }) {
    const se = C.rail, ve = se + ie * ce, xe = ge - ae * 0.46, _e = ge + ae * 5.46, Re = (Ie) => se + (Ie - 0.5) * ce, $e = "neck-" + ++K;
    let Ge = `<defs><linearGradient id="${$e}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${C.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${$e}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${C.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${se}" y="${xe}" width="${ie * ce}" height="${_e - xe}" rx="3" fill="url(#${$e}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Ie = 1; Ie <= ie; Ie++) {
      const Qe = se + Ie * ce, at = Ie % 12 === 0;
      Ge += `<text x="${Re(Ie)}" y="${xe - 10}" fill="${at ? "#e7c78e" : "#afc1c9"}" font-size="${at ? 13 : 12}" font-weight="${at ? 750 : 550}" text-anchor="middle">${Ie}</text>
        <line x1="${Qe}" y1="${xe}" x2="${Qe}" y2="${_e}" stroke="${C.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ge += `<rect x="${se}" y="${xe}" width="4" height="${_e - xe}" rx="1.5" fill="url(#${$e}-nut)"/>`;
    for (const Ie of C.markers.filter((Qe) => Qe <= ie))
      for (const Qe of Ie % 12 ? [2.5] : [1.5, 3.5])
        Ge += `<circle cx="${Re(Ie)}" cy="${ge + Qe * ae}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Ie, Qe) => {
      const at = ge + Qe * ae;
      Ge += `<line x1="${se}" x2="${ve}" y1="${at}" y2="${at}" stroke="${C.string}" stroke-width="${1 + Qe * 0.32}" opacity="${be[Qe] ? ".35" : 0.49 + Qe * 0.06}"/>`;
    }), Ge;
  }
  function re(ie, ce, ae) {
    const ge = i.indexOf(r[ie][0]) + Number(ae.slice(-1)) - 1, be = ge % i.length, se = o[be] + 12 * Math.floor(ge / i.length), ve = ie + ce - se;
    return i[be] + (ve < 0 ? "♭" : "♯").repeat(Math.abs(ve));
  }
  function Ee(ie) {
    return [...ie.base, ...ie.add].sort((ce, ae) => ce[0] - ae[0]);
  }
  function W(ie, ce, ae) {
    const ge = ce + (ae ? 1 : 0), be = m[ge % m.length], se = Math.min(...be.map(([$e]) => $e)), ve = Math.max(...be.map(([, $e]) => $e));
    let Re = (ie - c % 12 + 12) % 12 - (ae ? 8 : 5) + 12 * Math.floor(ge / m.length);
    return se + Re < 0 && (Re += 12), ve + Re > h.pentatonic && (Re -= 12), {
      strings: be.map(($e) => $e.map((Ge) => Ge + Re)),
      start: se + Re,
      end: ve + Re
    };
  }
  function oe(ie, ce, ae) {
    const ge = ae[ce], be = (ie + ge - c % 12 + 12) % 12, se = c + be - ge, ve = u.map((xe, _e) => {
      const Re = ce + (u.length - 1 - _e) * 3;
      return [Re, Re + 1, Re + 2].map(($e) => {
        const Ge = Math.floor($e / ae.length), Ie = ae[$e % ae.length];
        return se + Ie + 12 * Ge - xe;
      });
    });
    return {
      strings: ve,
      start: Math.min(...ve.map((xe) => xe[0])),
      end: Math.max(...ve.map((xe) => xe.at(-1)))
    };
  }
  function U(ie, ce) {
    const ae = [], ge = Math.ceil(-ie.end / 12) * 12;
    for (let se = ge; ie.start + se <= ce; se += 12) {
      const ve = ie.strings.map((_e) => _e.map((Re) => Re + se).filter((Re) => Re >= 0 && Re <= ce)), xe = ve.flat();
      ae.push({
        strings: ve,
        start: Math.min(...xe),
        end: Math.max(...xe),
        partial: ie.start + se < 0 || ie.end + se > ce
      });
    }
    const be = ae.filter((se) => !se.partial);
    return be.length ? be : ae;
  }
  function le(ie) {
    return Ee(ie).length === f;
  }
  function de(ie, ce, ae) {
    const ge = le(ce);
    ie.querySelector('[value="3nps"]').disabled = !ge, ie.value = ge ? ae ?? "3nps" : "pentatonic";
  }
  function G(ie, ce, ae, ge, be) {
    const se = Ee(ce).map(([ve]) => ve);
    return ge.map((ve) => {
      const xe = ve - 1, _e = ae === "3nps" ? oe(ie, xe, se) : W(ie, xe, ce.base === g), Re = be === void 0 ? [_e] : U(_e, be);
      return { number: ve, positions: Re };
    });
  }
  function ue(ie, ce) {
    const ae = ie.getBoundingClientRect(), ge = ie.querySelectorAll(ce);
    let be = 1 / 0;
    ge.forEach((se) => {
      const ve = se.getBoundingClientRect();
      let xe = 0;
      ve.left < ae.left ? xe = ve.left - ae.left - 8 : ve.right > ae.right && (xe = ve.right - ae.right + 8), Math.abs(xe) < Math.abs(be) && (be = xe);
    }), Number.isFinite(be) && (ie.scrollLeft += be);
  }
  function ee(ie, ce = !1) {
    const ae = ie === "3nps" ? f : m.length;
    return Array.from({ length: ae }, (ge, be) => {
      const se = be + 1;
      return '<label class="box-toggle" data-box="' + se + '"><input type="checkbox" value="' + se + '"' + (ce && be === 0 ? " checked" : "") + "> Boksi " + se + "</label>";
    }).join("");
  }
  function M(ie, ce) {
    const ae = Ee(ce), ge = new Map(ae.map(([se, ve]) => [se, re(ie, se, ve)])), be = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return ae.flatMap(([se, ve]) => be.flatMap(({ suffix: xe, base: _e }) => {
      const Re = _e.map(([$e]) => ge.get((se + $e) % 12));
      return Re.every(Boolean) ? {
        root: (ie + se) % 12,
        degree: Number(String(ve).replace(/\D/g, "")),
        name: Re[0] + xe,
        notes: Re,
        base: _e,
        add: []
      } : [];
    }));
  }
  function j(ie, ce) {
    const ae = ie.base.map(([se]) => (ie.root + se) % 12), ge = u.map((se) => {
      const ve = [];
      for (let xe = 0; xe <= ce; xe++) {
        const _e = (se + xe) % 12;
        ae.includes(_e) && ve.push({ fret: xe, pitch: _e });
      }
      return ve;
    }), be = [];
    for (let se = 0; se <= ge.length - 3; se++)
      for (const ve of ge[se])
        for (const xe of ge[se + 1])
          if (ve.pitch !== xe.pitch)
            for (const _e of ge[se + 2]) {
              if (_e.pitch === ve.pitch || _e.pitch === xe.pitch) continue;
              const Re = [ve.fret, xe.fret, _e.fret], $e = Math.min(...Re), Ge = Math.max(...Re);
              if (Ge - $e > 3) continue;
              const Ie = Array(u.length).fill(null);
              Ie.splice(se, 3, ...Re), be.push({ strings: Ie, low: $e, high: Ge });
            }
    return be.sort((se, ve) => se.high - ve.high || se.low - ve.low);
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
  }, fe = [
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
  function Me(ie, ce) {
    const ae = te[ie + ":" + ce];
    if (ae) return { frets: ae, barre: null };
    let ge = null;
    return fe.forEach(({ string: be, openPC: se, shapes: ve }) => {
      const xe = ve[ce];
      if (!xe) return;
      let _e = (ie - se + 12) % 12;
      if (_e + Math.min(...xe.filter((Ge) => Ge !== null)) < 0 && (_e += 12), ge && ge.fret <= _e) return;
      const Re = xe.map((Ge) => Ge === null ? null : _e + Ge), $e = _e > 0 && xe.at(-1) === 0 ? { fret: _e, from: be, to: xe.length - 1 } : null;
      ge = { fret: _e, frets: Re, barre: $e };
    }), ge && { frets: ge.frets, barre: ge.barre };
  }
  function H(ie, { frets: ce, barre: ae }, ge) {
    const Re = [...u].reverse(), $e = ce.filter((ze) => ze > 0), Ie = !$e.length || Math.max(...$e) <= 4 && (ce.includes(0) || Math.min(...$e) === 1) ? 1 : Math.min(...$e), Qe = (ze) => 24 + ze * 14, at = (ze) => 30 + (ze - Ie) * 18 + 18 / 2, Ot = 102;
    let it = '<svg class="chord-svg" viewBox="0 0 108 ' + (Ot + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ge + "-ote paksusta kielestä ohueen: " + ce.map((ze) => ze ?? "x").join(" ") + '">';
    for (let ze = 0; ze <= 4; ze++)
      it += '<line class="' + (ze === 0 && Ie === 1 ? "nut" : "fret") + '" x1="' + Qe(0) + '" y1="' + (30 + ze * 18) + '" x2="' + Qe(5) + '" y2="' + (30 + ze * 18) + '"/>';
    return ce.forEach((ze, rt) => {
      it += '<line class="string" x1="' + Qe(rt) + '" y1="30" x2="' + Qe(rt) + '" y2="' + Ot + '"/>';
    }), Ie > 1 && (it += '<text class="fret-label" x="15" y="' + (at(Ie) + 4) + '">' + Ie + "</text>"), ae && (it += '<rect class="barre" x="' + (Qe(ae.from) - 6.5) + '" y="' + (at(ae.fret) - 6.5) + '" width="' + ((ae.to - ae.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ce.forEach((ze, rt) => {
      if (ze === null) {
        it += '<text class="marker" x="' + Qe(rt) + '" y="22">×</text>';
        return;
      }
      const Tt = (Re[rt] + ze) % 12 === ie;
      if (ze === 0) {
        it += '<circle class="open' + (Tt ? " root-open" : "") + '" cx="' + Qe(rt) + '" cy="18" r="4.5"/>';
        return;
      }
      ae && ze === ae.fret && rt >= ae.from && rt <= ae.to && !Tt || (it += '<circle class="' + (Tt ? "root" : "tone") + '" cx="' + Qe(rt) + '" cy="' + at(ze) + '" r="6.5"/>');
    }), it + "</svg>";
  }
  function me(ie, ce) {
    const ae = new URLSearchParams(location.search), ge = r.indexOf(ae.get("toonikka")), be = ae.get("asteikko");
    return {
      rootPC: ge === -1 ? ie : ge,
      scaleId: Object.hasOwn(x, be) ? be : ce
    };
  }
  function Te(ie, ce, ae) {
    return ie + "?" + new URLSearchParams({ toonikka: r[ce], asteikko: ae });
  }
  function De(ie, ce, ae, {
    boxes: ge = [],
    onlyBoxNotes: be = !1,
    automatic: se = !0,
    focusDegree: ve = "",
    grip: xe = null,
    barre: _e = null,
    label: Re = r[ie] + " " + ce.name,
    notes: $e = null,
    targets: Ge = !1,
    muteFret: Ie = null
  } = {}) {
    const at = J(ae) + 2, Ot = se ? 680 : Math.ceil(at * 0.64), it = ge.flatMap((Ye) => Ye.positions), ze = {};
    ce.base.forEach(([Ye, A]) => ze[(ie + Ye) % 12] = { deg: A, added: !1 }), ce.add.forEach(([Ye, A]) => ze[(ie + Ye) % 12] = { deg: A, added: !0 });
    const rt = u.map((Ye, A) => !!xe && xe[A] === null), Tt = !!xe && Ie !== null, Bt = S.filter((Ye, A) => rt[A]).reverse(), _t = Re + ". " + ae + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Bt.length ? " Soittamatta jäävät kielet: " + Bt.join(", ") + "." : "");
    let Ve = '<svg viewBox="0 0 ' + at + " " + V + '" style="min-width:' + Ot + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ge ? "group" : "img") + '" aria-label="' + _t + '">';
    if (Ve += Z({
      count: ae,
      cell: D,
      row: b,
      firstY: E,
      dimmed: rt.map((Ye) => Ye && !Tt)
    }), ge.forEach(({ number: Ye, positions: A }) => {
      A.forEach((Q) => {
        const he = Q.partial ? "box-highlight box-partial" : "box-highlight";
        Ve += '<g class="' + he + '" data-box="' + Ye + '" aria-hidden="true">';
        const ke = Q.strings.find((Ue) => Ue.length), Le = (F(ke[0]) + F(ke.at(-1))) / 2;
        Ve += '<text class="box-number" x="' + Le + '" y="' + (V - 2) + '">' + Ye + "</text>", Q.strings.forEach((Ue, Je) => {
          if (!Ue.length) return;
          const xt = F(Ue[0]) - 16, ht = F(Ue.at(-1)) - F(Ue[0]) + 32;
          Ve += '<rect class="box-band" x="' + xt + '" y="' + (R(Je) - 14) + '" width="' + ht + '" height="28" rx="14"/>';
        }), Ve += "</g>";
      });
    }), u.forEach((Ye, A) => {
      const Q = R(A);
      rt[A] && !Tt ? Ve += '<text class="muted-mark" x="' + B + '" y="' + (Q + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : rt[A] && Ie === 0 || (Ve += '<line x1="' + (P + 4) + '" y1="' + Q + '" x2="' + (w - 4) + '" y2="' + Q + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Ve += '<text x="7" y="' + (Q + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[A] + "</text>";
    }), xe && _e && _e.fret >= 1 && _e.fret <= ae) {
      const Ye = R(_e.from), A = R(_e.to), Q = Math.min(Ye, A) - 6, he = Math.max(Ye, A) + 6;
      Ve += '<rect class="barre-indicator" x="' + (F(_e.fret) - 7) + '" y="' + Q + '" width="14" height="' + (he - Q) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ge && (Ve += '<g class="fret-targets">', u.forEach((Ye, A) => {
      for (let Q = 0; Q <= ae; Q++) {
        const he = Q ? S[A] + "-kieli, " + Q + ". nauha" : "vapaa " + S[A] + "-kieli", ke = Q ? D : w;
        Ve += '<rect class="fret-target" role="button" tabindex="0" data-string="' + A + '" data-fret="' + Q + '" data-midi="' + (Ye + Q) + '" aria-label="' + he + '" x="' + (F(Q) - ke / 2) + '" y="' + (R(A) - b / 2) + '" width="' + ke + '" height="' + b + '" fill="transparent"/>';
      }
    }), Ve += "</g>"), ($e ?? []).forEach(({ string: Ye, fret: A, label: Q, kind: he }) => {
      Ve += '<g class="octave-note octave-' + he + '">', Ve += '<circle cx="' + F(A) + '" cy="' + R(Ye) + '" r="' + z + '"/>', Ve += '<text x="' + F(A) + '" y="' + (R(Ye) + 3.5) + '" font-size="' + (Q.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Q + "</text>", Ve += "</g>";
    }), xe && (Ve += '<g class="grip-notes">'), ($e ? [] : u).forEach((Ye, A) => {
      for (let Q = 0; Q <= ae; Q++) {
        const he = (Ye + Q) % 12;
        if (!(he in ze) || xe && xe[A] !== Q || be && !it.some(({ strings: ht }) => {
          const an = ht[A];
          return an.length > 0 && Q >= an[0] && Q <= an.at(-1);
        })) continue;
        const ke = ze[he], Le = ke.deg === "1", Ue = ke.added ? "#f0a13c" : Le ? "#4b2fd6" : "#6d4aff", Je = ke.added ? "#1a1430" : "#fff";
        ke.deg === ve && (Ve += '<circle class="focus-note" cx="' + F(Q) + '" cy="' + R(A) + '" r="14.5"/>');
        const xt = xe ? ' data-string="' + (A + 1) + '" data-fret="' + Q + '" data-degree="' + ke.deg + '"' : "";
        Ve += "<circle" + xt + ' cx="' + F(Q) + '" cy="' + R(A) + '" r="' + z + '" fill="' + Ue + '" stroke="' + (Le ? "#fff" : "#1a1430") + '" stroke-width="' + (Le ? 2.5 : 1) + '"/>', Ve += '<text x="' + F(Q) + '" y="' + (R(A) + 3.5) + '" font-size="' + (ke.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Je + '" text-anchor="middle">' + ke.deg + "</text>";
      }
    }), xe && (Ve += "</g>"), Tt && rt.forEach((Ye, A) => {
      if (!Ye) return;
      const Q = F(Ie), he = R(A);
      Ve += '<g class="muted-mark grip-mute" data-string="' + (A + 1) + '" data-fret="' + Ie + '">', Ve += '<circle cx="' + Q + '" cy="' + he + '" r="9" fill="' + (Ie === 0 ? "#2a2338" : "#231a12") + '"/>', Ve += '<text x="' + Q + '" y="' + (he + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Ve += "</g>";
    }), Ve += "</svg>", Ve;
  }
  return {
    neckStyle: C,
    neckSurface: Z,
    STRING_NAMES: k,
    CHROM: r,
    OPEN_PITCHES: u,
    PENT_MAJ: g,
    SCALES: x,
    noteName: re,
    scaleNotes: Ee,
    scaleTriads: M,
    triadGrips: j,
    chordGrip: Me,
    renderChordDiagram: H,
    selectionFromURL: me,
    selectionHref: Te,
    renderBoard: De,
    BOX_FRETS: h,
    supportsThreeNoteBoxes: le,
    syncBoxSystem: de,
    fingeringBoxes: G,
    boxOptions: ee,
    revealPositions: ue
  };
})();
globalThis.MusicMapFretboard = _p;
function Cl(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function bp(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function Pp(r) {
  const i = bp(r), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Be = globalThis.MusicMapFretboard, qe = (r) => (r % 12 + 12) % 12, Ap = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Rp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Fe = (r, i = !1, o = !1) => (i ? Rp : Ap)[qe(r)] + (o ? Math.floor(r / 12) - 1 : ""), ui = (r) => Be.CHROM[qe(r)], ss = (r, i, o) => Be.noteName(qe(r), i, o);
function Lp(r, i) {
  const o = Math.floor(r / 12) - 1;
  return i[0] === "B" && qe(r) < 2 ? o - 1 : i[0] === "C" && qe(r) > 9 ? o + 1 : o;
}
const sn = ["ohut E", "B", "G", "D", "A", "paksu E"], ou = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Uh = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], Op = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], bi = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, We = (r, i) => ({ string: r, fret: i, midi: Be.OPEN_PITCHES[r] + i });
function hr(r, i, o) {
  return [...r].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (c, h) => We(u, i + h)));
}
const tt = (r) => `${r.string}:${r.fret}`, _i = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Hh = (r, i) => i === "maj" ? `${ui(r)}-duurisointu` : i === "min" ? `${ui(r)}-mollisointu` : `${ui(r)}7-sointu`, as = [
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
], Gd = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Wh(r, i) {
  const o = Gd[i] ?? Gd.E, u = qe(r - o.root);
  return o.frets.flatMap((c, h) => c === null ? [] : [We(h, c + u)]);
}
const Ca = {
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
}, oi = (r, i, o, u) => typeof r == "number" && Number.isFinite(r) ? Math.max(i, Math.min(o, r)) : u, Cn = (r, i, o) => i.includes(r) ? r : o;
function Ra(r) {
  const i = { ...Ca };
  i.mode = Cn(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, u) => o - u) : i.strings, i.strings.length || (i.strings = [...Ca.strings]), i.min = Math.round(oi(r.min, 0, 24, i.min)), i.max = Math.round(oi(r.max, i.min, 24, Math.max(i.min, i.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[o] == "boolean" && (i[o] = r[o]);
  return i.check = Cn(r.check, ["class", "pitch"], i.check), i.input = Cn(r.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : i.rounds, i.root = Math.round(oi(r.root, 0, 11, i.root)), i.scale = typeof r.scale == "string" && Object.hasOwn(Be.SCALES, r.scale) ? r.scale : i.scale, i.box = Math.round(oi(r.box, 0, 5, i.box)), i.order = Cn(r.order, ["random", "up", "down"], i.order), i.chord = Cn(r.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = Cn(r.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = Cn(r.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, u) => o - u) : i.intervals, i.intervals.length || (i.intervals = [...Ca.intervals]), i.direction = Cn(r.direction, ["up", "down", "both"], i.direction), i.hints = Cn(r.hints, ["off", "always", "fade"], i.hints), i.activity = Cn(r.activity, ["play", "degree"], i.activity), i.minRms = oi(r.minRms, 1e-3, 0.15, i.minRms), i.clarity = oi(r.clarity, 0.85, 0.99, i.clarity), i.stability = oi(r.stability, 120, 800, i.stability), i.cents = oi(r.cents, 10, 45, i.cents), i.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", i;
}
function $p(r, i) {
  const o = new URLSearchParams(r), u = { ...i };
  for (const [c, h] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(c) && Object.assign(u, { [h]: o.get(c) });
  for (const [c, h] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(c) && (u[h] = Number(o.get(c)));
  o.has("kielet") && (u.strings = o.get("kielet").split(",").map((c) => Number(c) - 1)), o.has("intervallit") && (u.intervals = o.get("intervallit").split(",").map(Number));
  for (const [c, h] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(c) && (u[h] = o.get(c) === "1");
  if (o.has("toonikka")) {
    const c = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), h = c.charAt(0).toUpperCase() + c.slice(1), f = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(Be.CHROM.indexOf(h), f.indexOf(h), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(h));
    m >= 0 && (u.root = m);
  }
  return Ra(u);
}
function Ip(r) {
  return "kitaraharjoittelija.html?" + new URLSearchParams({
    tila: r.mode,
    toonikka: Be.CHROM[r.root],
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
const Pi = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Fn = (r) => r.mode === "scale" && r.order !== "random", Gh = (r) => ["note", "degree"].includes(Pi(r)) ? "class" : Fn(r) ? "pitch" : r.check, wa = (r) => Pi(r) === "mic", Qd = "musiikin-kartta:harjoittelu", Qh = 3, Vl = () => ({ version: Qh, settings: { ...Ca }, stats: {}, recent: [], sessions: [] }), Yh = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, xn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function Fp(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => xn(r[i])) && r.correct <= r.attempts && (r.errors === void 0 || xn(r.errors)) && (r.ema === void 0 || xn(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || xn(r.emaMs));
}
function Dp(r) {
  return !!r && typeof r.id == "string" && xn(r.count) && xn(r.first) && r.first <= r.count && xn(r.ms) && xn(r.at) && (r.solo === void 0 || xn(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || xn(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Yd(r) {
  if (!r) return Vl();
  const i = JSON.parse(r);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((f) => !Fp(f))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((f) => !f || typeof f.id != "string" || !xn(f.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((f) => !Dp(f)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = Ra(i.settings ?? {}), c = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (u.hints = "off");
  const h = {
    version: Qh,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([f, m]) => [f, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (h.notice = "hints-default"), h;
}
const Jd = 2500, Bp = 8e3, Xd = 0.3, os = (r) => r.ema ?? r.correct / r.attempts, ls = (r) => r.emaMs ?? r.totalMs / r.attempts;
function lu(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (ls(r) - Jd) / (Bp - Jd)));
  return os(r) * 0.65 + i * 0.35;
}
function zp(r) {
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
  data = Vl();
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
    const o = Yh(i), u = this.data.stats[o] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, c = Number(i.first), h = {
      attempts: u.attempts + 1,
      correct: u.correct + c,
      errors: u.errors + i.errors,
      totalMs: u.totalMs + i.ms,
      lastSeen: i.at,
      ema: u.attempts ? os(u) + Xd * (c - os(u)) : c,
      emaMs: u.attempts ? ls(u) + Xd * (i.ms - ls(u)) : i.ms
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
    this.data = { ...Vl(), settings: this.data.settings }, this.writable = !0, this.save();
  }
}
const Vp = 4e3, qd = 12, Kp = 1500;
function Up(r, i) {
  const o = r.left + r.stickyLeft, u = r.right;
  let c = 0;
  if (i.left < o ? c = i.left - o - qd : i.right > u && (c = i.right - u + qd), c === 0) return null;
  const h = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + c));
  return Math.abs(h - r.scrollLeft) < 1 ? null : h;
}
function Hp(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function Jh(r, i, o, { stickySelector: u, enabled: c = !0, playback: h } = {}) {
  const f = _.useRef(0), m = _.useRef(!1), k = _.useRef(""), S = _.useRef(0), v = _.useRef(h);
  _.useEffect(() => {
    const g = r.current;
    if (!g || !c) return;
    const x = () => {
      f.current = Date.now() + Vp;
    }, C = () => {
      m.current = !0, x();
    }, P = () => {
      m.current && (m.current = !1, x());
    }, w = (E) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(E.key) && x();
    };
    return g.addEventListener("pointerdown", C, { passive: !0 }), g.addEventListener("touchstart", C, { passive: !0 }), g.addEventListener("wheel", x, { passive: !0 }), g.addEventListener("keydown", w), window.addEventListener("pointerup", P, { passive: !0 }), window.addEventListener("pointercancel", P, { passive: !0 }), window.addEventListener("touchend", P, { passive: !0 }), window.addEventListener("touchcancel", P, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", C), g.removeEventListener("touchstart", C), g.removeEventListener("wheel", x), g.removeEventListener("keydown", w), window.removeEventListener("pointerup", P), window.removeEventListener("pointercancel", P), window.removeEventListener("touchend", P), window.removeEventListener("touchcancel", P);
    };
  }, [r, c]), _.useLayoutEffect(() => {
    const g = h !== void 0 && !!h && h !== v.current;
    v.current = h, g && !m.current && (f.current = 0);
  }, [h]), _.useLayoutEffect(() => {
    h === void 0 && k.current === "" && o !== "" && Date.now() - S.current > Kp && !m.current && (f.current = 0), k.current !== "" && o === "" && (S.current = Date.now()), k.current = o;
    const g = r.current;
    if (!g || !c || !o || m.current || Date.now() < f.current) return;
    const x = g.querySelector(i);
    if (!x || u && x.closest(u)) return;
    const C = g.getBoundingClientRect(), P = x.getBoundingClientRect(), w = u ? g.querySelector(u) : null, E = w && getComputedStyle(w).position === "sticky" ? w.getBoundingClientRect().width : 0, D = {
      left: C.left,
      right: C.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: E
    }, b = Up(D, P);
    if (b === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Hp(D, P);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: b, behavior: B ? "auto" : "smooth" }) : g.scrollLeft = b;
  }, [r, i, o, u, c, h]);
}
const Wp = new Set(Be.neckStyle.markers), Gp = Be.STRING_NAMES;
function Kl({ string: r }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: Gp[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Xh = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Qp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Zh({ min: r, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - r + 1 }, (o, u) => {
      const c = r + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Wp.has(c) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function ci({ area: r, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: c, caption: h = "Otelauta", follow: f = "hints", playback: m }) {
  const { strings: k, min: S, max: v } = r, g = Math.max(1, S), x = Math.max(0, v - g + 1), C = _.useMemo(() => {
    if (!x) return "";
    const R = 46, K = Be.neckStyle.rail + (g - 1) * R, Z = Be.neckSurface({ count: v, cell: R, row: R, firstY: R / 2 }), re = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${K} 0 ${x * R} ${6 * R}" preserveAspectRatio="none">${Z}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(re)}")`;
  }, [g, x, v]), P = { "--cols": x, "--neck-surface": C }, [w, E] = _.useState({ string: Math.min(...k), fret: S }), D = _.useRef(null), b = new Map(i.map((R) => [tt(R), R])), z = i.map((R) => `${tt(R)}${R.kind}`).join(",");
  _.useEffect(() => {
    if (f !== "hints") return;
    const R = D.current, K = R?.querySelector(".target, .anchor");
    R && K && !K.matches("th.open-fret") && (R.scrollLeft += K.getBoundingClientRect().left - R.getBoundingClientRect().left - R.clientWidth / 2 + K.clientWidth / 2);
  }, [z, f]), _.useEffect(() => {
    f === "playing" && D.current && (D.current.scrollLeft = 0);
  }, [f, S, v]);
  const B = i.find((R) => R.kind === "playing");
  Jh(D, ".playing", B ? tt(B) : "", { stickySelector: "tbody th", enabled: f === "playing", playback: m });
  const [V, J] = _.useState({ left: !1, right: !1 });
  _.useEffect(() => {
    const R = D.current;
    if (!R) return;
    const K = () => {
      const re = R.scrollLeft > 2, Ee = R.scrollLeft + R.clientWidth < R.scrollWidth - 2;
      J((W) => W.left === re && W.right === Ee ? W : { left: re, right: Ee });
    };
    K(), R.addEventListener("scroll", K, { passive: !0 });
    const Z = typeof ResizeObserver > "u" ? null : new ResizeObserver(K);
    return Z?.observe(R), () => {
      R.removeEventListener("scroll", K), Z?.disconnect();
    };
  }, [z, S, v]);
  const F = k.includes(w.string) && w.fret >= S && w.fret <= v ? w : { string: Math.min(...k), fret: S };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (V.left ? " more-left" : "") + (V.right ? " more-right" : ""), children: [
    (V.left || V.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      V.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      V.left && V.right ? "molemmilla puolilla" : V.right ? "oikealla" : "vasemmalla",
      V.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: D, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: P, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        h,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(Zh, { min: g, max: v }),
      /* @__PURE__ */ a.jsx("tbody", { children: Be.OPEN_PITCHES.map((R, K) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(K) ? "" : "unused", style: Xh(K), children: [
        S > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${sn[K]}${o.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(Kl, { string: K }),
          o.includes(K) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        hr([K], S, v).map((Z) => {
          const re = b.get(tt(Z)), Ee = `${sn[K]}-kieli, ${bi(Z.fret)}`, W = Z.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(W, { scope: Z.fret === 0 ? "row" : void 0, className: `${Z.fret === 0 ? "open-fret " : ""}${re ? re.kind === "answer" ? "target" : re.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": K,
              "data-fret": Z.fret,
              tabIndex: F.string === K && F.fret === Z.fret ? 0 : -1,
              onFocus: () => E(Z),
              onKeyDown: (oe) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(oe.key)) return;
                oe.preventDefault();
                const U = [...k].sort((ue, ee) => ue - ee), le = U.indexOf(K), de = oe.key === "ArrowUp" ? U[Math.max(0, le - 1)] : oe.key === "ArrowDown" ? U[Math.min(U.length - 1, le + 1)] : K, G = oe.key === "Home" ? S : oe.key === "End" ? v : Math.max(S, Math.min(v, Z.fret + (oe.key === "ArrowRight" ? 1 : oe.key === "ArrowLeft" ? -1 : 0)));
                oe.currentTarget.closest("table")?.querySelector(`button[data-string="${de}"][data-fret="${G}"]`)?.focus();
              },
              disabled: u || !k.includes(K),
              "aria-label": Ee + (re ? `, ${Qp[re.kind]}${re.label ? " " + re.label : ""}` : ""),
              onClick: () => c?.(Z),
              children: [
                Z.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(Kl, { string: K }),
                  o.includes(K) && " ×"
                ] }),
                re ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: re.label || "●" }) : null
              ]
            }
          ) }, Z.fret);
        })
      ] }, K)) })
    ] }) })
  ] });
}
function Yp({ area: r, stats: i, input: o, check: u, flats: c }) {
  const { strings: h, min: f, max: m } = r, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - f + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(Zh, { min: f, max: m }),
    /* @__PURE__ */ a.jsx("tbody", { children: Be.OPEN_PITCHES.map((S, v) => /* @__PURE__ */ a.jsxs("tr", { className: h.includes(v) ? "" : "unused", style: Xh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${sn[v]}`, children: /* @__PURE__ */ a.jsx(Kl, { string: v }) }),
      hr([v], f, m).map((g) => {
        const x = Object.hasOwn(i, k + tt(g)) ? i[k + tt(g)] : void 0, C = lu(x), P = C === null ? "unseen" : x.attempts < 3 ? "few" : C >= 0.8 ? "strong" : C >= 0.5 ? "growing" : "weak", w = `${sn[v]}-kieli, ${bi(g.fret)}, ${Fe(g.midi, c)}`, E = x ? `${Math.round(C * 100)} %, ${x.correct}/${x.attempts} heti oikein, viime aikoina ${Math.round(os(x) * 100)} % ja ${(ls(x) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${P}`, title: `${w}: ${E}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: C === null ? "·" : x.attempts < 3 ? "?" : Math.round(C * 100) }),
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
const Jp = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Fa = (r) => r.mode === "scale" ? Be.scaleNotes(Be.SCALES[r.scale]) : _i[r.mode === "caged" ? "maj" : r.chord].tones, qh = (r) => Be.fingeringBoxes(r.root, Be.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Ai(r) {
  if (r.mode === "caged") {
    const i = Wh(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = qh(r);
    return { strings: r.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function Xp(r) {
  const i = Ai(r);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function cs(r) {
  const i = Ai(r), o = hr(i.strings, i.min, i.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((h) => r.accidentals || ![1, 3, 6, 8, 10].includes(qe(h.midi)));
  if (r.mode === "caged") {
    const h = new Set(Wh(r.root, r.shape).map(tt));
    return o.filter((f) => h.has(tt(f)));
  }
  if (r.mode === "interval") return o;
  const u = o.filter((h) => Fa(r).some(([f]) => qe(h.midi - r.root) === f));
  if (r.mode !== "scale" || !r.box) return u;
  const c = qh(r);
  return u.filter((h) => {
    const f = c.strings[h.string];
    return f.length > 0 && h.fret >= f[0] && h.fret <= f.at(-1);
  });
}
function ef(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((u) => r.intervals.map((c) => ({
    iv: c,
    direction: u,
    pairs: i.flatMap((h) => i.filter((f) => f.midi === h.midi + (u === "down" ? -c : c)).map((f) => ({ reference: h, target: f })))
  }))).filter((u) => u.pairs.length);
}
function Zp(r) {
  const i = Fa(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(r.chordTone));
}
function Ul(r) {
  const i = cs(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = Zp(r).filter(([c]) => !i.some((h) => qe(h.midi - r.root) === c));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, c]) => c + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !ef(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Fn(r) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function qp(r, i) {
  const o = [...new Map([...i].sort((u, c) => u.midi - c.midi || u.string - c.string).map((u) => [u.midi, u])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function tf(r) {
  return Fn(r) ? new Set(cs(r).map((i) => i.midi)).size : r.rounds;
}
function ev(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function ir(r, i, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((f, m) => f + m, 0), c = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return r[Math.floor(c * r.length)];
  let h = c * u;
  for (let f = 0; f < r.length; f++)
    if (h -= i[f], h < 0) return r[f];
  return r.at(-1);
}
const eh = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function Mi(r, i) {
  const o = r.filter((u) => !i(u));
  return o.length ? o : r;
}
function tv(r, i, o = {}, u, c = Math.random) {
  const h = Ul(r);
  if (h) throw new Error(h);
  const f = Gh(r), m = Pi(r), k = f === "pitch", S = (F) => r.weak ? zp(o[Yh({ input: m, check: f, hint: !1, item: F })]) : 1, v = (F) => ir(F, F.map(() => 1), c), g = cs(r), x = { check: f, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const F = Mi(g, (Z) => !!u && tt(Z) === tt(u.position)), R = ir(F, F.map((Z) => S(`notes:${tt(Z)}`)), c), K = Fe(R.midi, r.flats, k);
    return {
      ...x,
      position: R,
      midi: R.midi,
      name: K,
      item: `notes:${tt(R)}`,
      prompt: `Etsi ${K} ${ou[R.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const F = (re) => `ear-note:${qe(re.midi)}${r.reference ? ":ref" : ""}`, R = Mi(g, (re) => !!u && qe(re.midi) === qe(u.midi)), K = ir(R, R.map((re) => S(F(re))), c), Z = r.reference ? 57 + 12 * Math.round((K.midi - 57) / 12) : void 0;
    return {
      ...x,
      position: K,
      midi: K.midi,
      name: Fe(K.midi, r.flats),
      item: F(K),
      choices: "note",
      reference: Z,
      sound: Z === void 0 ? [K.midi] : [Z, K.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const F = Mi(g, (K) => !!u && K.midi === u.midi), R = ir(F, F.map((K) => S(`repeat:${K.midi}`)), c);
    return {
      ...x,
      position: R,
      midi: R.midi,
      name: Fe(R.midi, r.flats, !0),
      item: `repeat:${R.midi}`,
      sound: [R.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (r.mode === "interval") {
    const F = Mi(ef(r, g), (Z) => u?.interval === Z.iv && u?.direction === Z.direction), R = ir(F, F.map((Z) => S(`interval:${Z.iv}:${Z.direction}`)), c), K = v(Mi(R.pairs, (Z) => u?.reference === Z.reference.midi));
    return {
      ...x,
      position: K.target,
      midi: K.target.midi,
      name: Fe(K.target.midi, r.flats, !0),
      item: `interval:${R.iv}:${R.direction}`,
      interval: R.iv,
      direction: R.direction,
      reference: K.reference.midi,
      sound: [K.reference.midi, K.target.midi],
      prompt: `Kuulet ${R.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${Fe(K.reference.midi, r.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const C = Fa(r);
  let P, w = 0;
  if (Fn(r)) {
    const F = qp(r, g);
    w = F.length, P = F[i % F.length];
  } else {
    const F = C.filter(([Z]) => g.some((re) => qe(re.midi - r.root) === Z)), R = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [C[i % C.length]] : C.filter(([, Z]) => Z.endsWith(r.chordTone)) : Mi(F, ([Z]) => u?.interval === Z), [K] = ir(R, R.map(([Z]) => S(eh(r, Z))), c);
    P = v(Mi(g.filter((Z) => qe(Z.midi - r.root) === K), (Z) => !!u && tt(Z) === tt(u.position)));
  }
  const E = qe(P.midi - r.root), D = C.find(([F]) => F === E)[1], b = ss(r.root, E, D), z = k ? b + Lp(P.midi, b) : b, B = r.mode === "scale" ? `${ui(r.root)}-${Be.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${ui(r.root)}-duurisointu, ${r.shape}-muoto` : Hh(r.root, r.chord), V = r.mode !== "caged" && r.activity === "degree", J = V ? `${B}: mikä aste on ${b}?` : w ? `${B} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % w + 1}/${w}: ${D}. aste (${z}).` : `${B}: etsi ${D}. aste${k ? ` (${z})` : ""}.`;
  return {
    ...x,
    position: P,
    midi: P.midi,
    name: z,
    item: eh(r, E),
    prompt: J,
    degree: D,
    interval: E,
    choices: V ? "degree" : "position"
  };
}
function Hl(r, i, o) {
  return Number.isInteger(i) && (o === "class" ? qe(r) === qe(i) : r === i);
}
function nf(r, i, o) {
  return Hl(i.midi, o.midi, i.check) ? r.mode === "notes" ? o.string === i.position.string : Jp(r) ? cs(r).some((u) => tt(u) === tt(o)) : !0 : !1;
}
function nv(r, i) {
  const o = Ai(r);
  return hr(o.strings, o.min, o.max).filter((u) => nf(r, i, u));
}
const Lt = (r, i, o) => ({ ...r, label: i, kind: o }), iv = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function rv(r, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, c = Ai(r), h = hr(c.strings, c.min, c.max), f = nv(r, i);
  if (r.mode === "notes") {
    if (u) return { marks: f.map((D) => Lt(D, i.name, "answer")), text: `${i.name} on ${Uh[i.position.string]}: ${bi(i.position.fret)}.` };
    const w = h.find((D) => D.string === i.position.string), E = Fe(w.midi, r.flats);
    return {
      marks: [Lt(w, E, "anchor")],
      text: `Apupiste: ${Op[w.string]} ${w.fret === 0 ? "vapaa sävel" : w.fret + ". nauhan sävel"} on ${E}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return u ? { marks: [Lt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Lt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${sn[i.position.string]}-kieli, ${bi(i.position.fret)}.` };
  if (r.mode === "repeat")
    return u ? { marks: f.map((w) => Lt(w, Fe(w.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${ou[i.position.string]}.` };
  if (r.mode === "interval") {
    const w = Fe(i.reference, r.flats, !0), E = h.filter((D) => D.midi === i.reference).map((D) => Lt(D, w, "anchor"));
    return u ? {
      marks: [...E, ...f.map((D) => Lt(D, Fe(D.midi, r.flats, !0), "answer"))],
      text: `${iv(as[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${w} → ${i.name}.`
    } : { marks: E, text: `Alkusävel ${w} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = cs(r), k = Fa(r), S = (w) => k.find(([E]) => E === qe(w.midi - r.root))?.[1] ?? "", v = ss(r.root, i.interval, i.degree), g = m.filter((w) => qe(w.midi - r.root) === 0), x = (w) => f.some((E) => tt(E) === tt(w)), C = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return u ? { marks: m.map((w) => Lt(w, S(w), x(w) ? "answer" : "shape")), text: C } : { marks: m.map((w) => Lt(w, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const P = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const w = m.filter((E) => qe(E.midi) === qe(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : g).map((E) => Lt(E, "1", "anchor")), ...w.map((E) => Lt(E, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: w.map((E) => Lt(E, v, "shape")), text: `Katso ${P} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((E) => Lt(E, "1", "anchor")), ...w.map((E) => Lt(E, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...g.filter((w) => !x(w)).map((w) => Lt(w, "1", "anchor")), ...f.map((w) => Lt(w, i.degree, "answer"))], text: C } : i.interval === 0 ? { marks: [], text: `1. aste on ${P} perussävel ${ui(r.root)}.` } : { marks: g.map((w) => Lt(w, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class sv {
  constructor(i, o, u, c = () => performance.now(), h = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = c, this.random = h, this.total = tf(i);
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
      this.question = tv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = ev(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
    if (!(o === "degree" ? i === h.interval : o === "note" ? Hl(h.midi, i, "class") : o === "board" ? !!u && nf(this.settings, h, u) : Hl(h.midi, i, h.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = o === "board" ? u : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${tt(m)}` : h.item,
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
    return m ? k.position = tt(m) : this.settings.mode === "notes" && (k.position = tt(h.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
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
const Gl = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], ar = (r) => Gl.find(([i]) => i === r)?.[1] ?? r;
function Ut({ label: r, children: i }) {
  const o = _.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: r }),
    _.cloneElement(i, { id: o })
  ] });
}
function th({ legend: r, name: i, value: o, options: u, onChange: c, disabled: h }) {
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
function nh(r) {
  const i = Ai(r), o = tf(r), u = Pi(r), c = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", h = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, f = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${Ia[r.hints].title} · ${c} · ${Fn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${h}${f}`;
}
function ih({ s: r, change: i, locked: o, problem: u }) {
  const c = _.useId(), h = (v, g) => i({ ...r, [v]: g }), f = Ai(r), m = Pi(r) === "note" || Pi(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), S = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Ut, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: r.mode, onChange: (v) => h("mode", v.target.value), children: Gl.map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: Gl.find(([v]) => v === r.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Ut, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: r.root, onChange: (v) => h("root", Number(v.target.value)), children: Be.CHROM.map((v, g) => /* @__PURE__ */ a.jsx("option", { value: g, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Ut, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: r.scale, onChange: (v) => h("scale", v.target.value), children: Object.entries(Be.SCALES).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Ut, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ a.jsxs("select", { value: r.box, onChange: (v) => h("box", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ a.jsx(Ut, { label: "Sävelten järjestys", children: /* @__PURE__ */ a.jsxs("select", { value: r.order, onChange: (v) => h("order", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ a.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ a.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      r.mode === "chord" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Ut, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: r.chord, onChange: (v) => h("chord", v.target.value), children: Object.entries(_i).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Ut, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ a.jsxs("select", { value: r.chordTone, onChange: (v) => h("chordTone", v.target.value), children: [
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
      r.mode === "caged" ? /* @__PURE__ */ a.jsx(Ut, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ a.jsx("select", { value: r.shape, onChange: (v) => h("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ a.jsx(Ut, { label: "Tehtävä", children: /* @__PURE__ */ a.jsxs("select", { value: r.activity, onChange: (v) => h("activity", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ a.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    r.mode === "interval" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ a.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (g) => h("intervals", g.target.checked ? [...r.intervals, v] : r.intervals.filter((x) => x !== v)) }),
        as[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Ut, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: r.direction, onChange: (v) => h("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      th,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: r.hints,
        onChange: (v) => h("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Ia[v] }))
      }
    ),
    m ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(th, { legend: "Vastaustapa", name: `${c}-input`, value: r.input, onChange: (v) => h("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Ut, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: r.rounds, disabled: Fn(r), onChange: (v) => h("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ a.jsx(Ut, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Fn(r) ? "pitch" : r.check, disabled: Fn(r), onChange: (v) => h("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Ut, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(r.flats), onChange: (v) => h("flats", v.target.value === "true"), children: [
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
          /* @__PURE__ */ a.jsx(Ut, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => h("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Ut, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => h("max", Number(v.target.value)) }) })
        ] })
      ] }),
      f.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: sn.map((v, g) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.strings.includes(g), onChange: (x) => h("strings", x.target.checked ? [...r.strings, g] : r.strings.filter((C) => C !== g)) }),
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
function av(r) {
  return r && Object.hasOwn(rh, r) ? rh[r] : null;
}
const ov = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function lv({ onSelect: r }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: ov.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(i.id), children: [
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
function uv({ onBack: r, onNotes: i }) {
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
const cv = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, Ql = 100, rf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function uu(r) {
  if (r === null || r.trim() === "") return Ql;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : Ql;
}
function dv() {
  try {
    return uu(localStorage.getItem(rf));
  } catch {
    return Ql;
  }
}
function hv(r) {
  try {
    localStorage.setItem(rf, String(uu(String(r))));
  } catch {
  }
}
function Ml(r, i, o = !0) {
  return o ? cv[r] * uu(String(i)) / 100 : 0;
}
function sf(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const af = 0.12, fv = 2e3, of = 3, sh = 1e-3, mv = af, ah = 1500, pv = 4e3;
function lf(r) {
  return r.readyState >= of && !r.seeking;
}
function uf(r) {
  return r.every(lf);
}
function vv(r) {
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
function kv(r, i, o, u = {
  set: (c, h) => setTimeout(c, h),
  clear: (c) => clearTimeout(c)
}) {
  return new Promise((c) => {
    const h = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let f = !1, m = null;
    const k = u.set(() => S("aikakatkaisu"), i);
    function S(x) {
      if (!f) {
        f = !0, u.clear(k), m !== null && u.clear(m);
        for (const C of r) for (const P of h) C.removeEventListener(P, v);
        c(x);
      }
    }
    function v() {
      o() ? S("ohitettu") : r.some((x) => x.error) ? S("virhe") : uf(r) && S("valmis");
    }
    const g = () => {
      v(), f || (m = u.set(g, 50));
    };
    for (const x of r) for (const C of h) x.addEventListener(C, v);
    v(), f || (m = u.set(g, 50));
  });
}
function yv(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= af || r.seeking || r.readyState < of ? !1 : r.msSinceLastFix >= fv;
}
const gv = 1.5, xv = 0.4, jv = 0.5;
let Yl = null, Sv = null;
function wv(r) {
  return Yl !== null ? Yl : (Sv ??= sf()) ? 0 : xv;
}
class cf {
  constructor(i = wv()) {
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
  align(i, o, u = !1, c = performance.now(), h = sh) {
    if (o.readyState < 1 || i.readyState < 1 || !u && (o.paused || i.paused) || !u && c < this.holdUntil) return !1;
    const f = o.currentTime - i.currentTime, m = Math.abs(f), k = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, S = this.lastFix.get(o);
    if (!yv({
      drift: m,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: S === void 0 ? 1 / 0 : c - S
    }, u)) return !1;
    const v = !i.paused;
    !u && v && S !== void 0 && (this.latency = Math.min(gv, Math.max(0, this.latency - jv * f)), Yl = this.latency);
    let g = i.currentTime + (v ? this.latency : 0);
    if (Number.isFinite(o.duration) && (g = Math.min(g, Math.max(0, o.duration - 0.05))), Math.abs(o.currentTime - g) < Math.max(h, sh)) return !1;
    try {
      o.currentTime = g;
    } catch {
      return !1;
    }
    return v ? this.lastFix.set(o, c) : this.lastFix.delete(o), !0;
  }
}
function Ev(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function Nv(r = Ev(), i = () => sf()) {
  return r ? "webaudio" : i() ? "element" : "webaudio";
}
function Cv(r = globalThis.navigator) {
  const i = r?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const Mv = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class Tv {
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
        Cv(this.nav);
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
const _v = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", bv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function oh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function df() {
  const r = _.useRef(null), i = _.useRef(null), [o, u] = _.useState(!1), [c, h] = _.useState(!1), [f, m] = _.useState(!1), [k, S] = _.useState(0), [v, g] = _.useState(0), [x, C] = _.useState(""), P = _.useRef(new cf());
  function w(B = !1) {
    const V = r.current, J = i.current;
    !V || !J || !Number.isFinite(V.currentTime) || P.current.align(V, J, B);
  }
  function E() {
    r.current?.pause(), i.current?.pause(), u(!1);
  }
  async function D() {
    const B = r.current, V = i.current;
    if (!(!B || !V)) {
      if (o) {
        E();
        return;
      }
      C(""), V.muted = !c, V.volume = 0.55, B.volume = 0.75, w(!0);
      try {
        await Promise.all(c ? [B.play(), V.play()] : [B.play()]), w(), u(!0);
      } catch {
        E(), C("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function b(B) {
    const V = r.current, J = i.current;
    if (!(!V || !J || !Number.isFinite(B))) {
      V.currentTime = B;
      try {
        J.currentTime = B;
      } catch {
      }
      S(B);
    }
  }
  function z(B) {
    const V = r.current, J = i.current;
    if (h(B), !!J) {
      if (J.muted = !B, !B) {
        J.pause();
        return;
      }
      !V || !o || (w(!0), J.play().catch(() => C("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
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
              onChange: (B) => z(B.target.checked)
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
          onChange: (B) => b(Number(B.target.value))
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
        src: _v,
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
        onError: () => C("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: bv,
        muted: !0,
        loop: f,
        onLoadedMetadata: () => {
          const B = r.current, V = i.current;
          B?.duration && V?.duration && Math.abs(B.duration - V.duration) > 0.15 && C("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => C("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    x && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: x }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Pv = 4e3;
class lh extends Error {
  name = "MicSetupError";
}
async function Av(r, i) {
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
  let c;
  try {
    if (c = i ? i() : new AudioContext(), c.state !== "running") {
      let S;
      await Promise.race([
        c.resume(),
        new Promise((v, g) => {
          S = setTimeout(() => g(new lh("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Pv);
        })
      ]).finally(() => clearTimeout(S));
    }
    const h = c.createMediaStreamSource(u), f = c, m = u.getAudioTracks?.()[0] ?? u.getTracks()[0], k = m?.getSettings?.() ?? {};
    return {
      context: c,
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
    throw u.getTracks().forEach((f) => f.stop()), i || await c?.close().catch(() => {
    }), h;
  }
}
async function Rv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Tl, uh;
function Lv() {
  if (uh) return Tl;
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
  return Tl = r, r.prototype.fromComplexArray = function(o, u) {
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
    var o = this._out, u = this._csize, c = this._width, h = 1 << c, f = u / h << 1, m, k, S = this._bitrev;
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
      var x = f >>> 2;
      for (m = 0; m < u; m += f)
        for (var C = m + x, P = m, w = 0; P < C; P += 2, w += h) {
          const E = P, D = E + x, b = D + x, z = b + x, B = o[E], V = o[E + 1], J = o[D], F = o[D + 1], R = o[b], K = o[b + 1], Z = o[z], re = o[z + 1], Ee = B, W = V, oe = g[w], U = v * g[w + 1], le = J * oe - F * U, de = J * U + F * oe, G = g[2 * w], ue = v * g[2 * w + 1], ee = R * G - K * ue, M = R * ue + K * G, j = g[3 * w], te = v * g[3 * w + 1], fe = Z * j - re * te, Me = Z * te + re * j, H = Ee + ee, me = W + M, Te = Ee - ee, De = W - M, ie = le + fe, ce = de + Me, ae = v * (le - fe), ge = v * (de - Me), be = H + ie, se = me + ce, ve = H - ie, xe = me - ce, _e = Te + ge, Re = De - ae, $e = Te - ge, Ge = De + ae;
          o[E] = be, o[E + 1] = se, o[D] = _e, o[D + 1] = Re, o[b] = ve, o[b + 1] = xe, o[z] = $e, o[z + 1] = Ge;
        }
    }
  }, r.prototype._singleTransform2 = function(o, u, c) {
    const h = this._out, f = this._data, m = f[u], k = f[u + 1], S = f[u + c], v = f[u + c + 1], g = m + S, x = k + v, C = m - S, P = k - v;
    h[o] = g, h[o + 1] = x, h[o + 2] = C, h[o + 3] = P;
  }, r.prototype._singleTransform4 = function(o, u, c) {
    const h = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, S = c * 3, v = f[u], g = f[u + 1], x = f[u + c], C = f[u + c + 1], P = f[u + k], w = f[u + k + 1], E = f[u + S], D = f[u + S + 1], b = v + P, z = g + w, B = v - P, V = g - w, J = x + E, F = C + D, R = m * (x - E), K = m * (C - D), Z = b + J, re = z + F, Ee = B + K, W = V - R, oe = b - J, U = z - F, le = B - K, de = V + R;
    h[o] = Z, h[o + 1] = re, h[o + 2] = Ee, h[o + 3] = W, h[o + 4] = oe, h[o + 5] = U, h[o + 6] = le, h[o + 7] = de;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, c = this._width, h = 1 << c, f = u / h << 1, m, k, S = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < u; m += f, k++) {
        const Q = S[k];
        this._singleRealTransform2(m, Q >>> 1, h >>> 1);
      }
    else
      for (m = 0, k = 0; m < u; m += f, k++) {
        const Q = S[k];
        this._singleRealTransform4(m, Q >>> 1, h >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      f = u / h << 1;
      var x = f >>> 1, C = x >>> 1, P = C >>> 1;
      for (m = 0; m < u; m += f)
        for (var w = 0, E = 0; w <= P; w += 2, E += h) {
          var D = m + w, b = D + C, z = b + C, B = z + C, V = o[D], J = o[D + 1], F = o[b], R = o[b + 1], K = o[z], Z = o[z + 1], re = o[B], Ee = o[B + 1], W = V, oe = J, U = g[E], le = v * g[E + 1], de = F * U - R * le, G = F * le + R * U, ue = g[2 * E], ee = v * g[2 * E + 1], M = K * ue - Z * ee, j = K * ee + Z * ue, te = g[3 * E], fe = v * g[3 * E + 1], Me = re * te - Ee * fe, H = re * fe + Ee * te, me = W + M, Te = oe + j, De = W - M, ie = oe - j, ce = de + Me, ae = G + H, ge = v * (de - Me), be = v * (G - H), se = me + ce, ve = Te + ae, xe = De + be, _e = ie - ge;
          if (o[D] = se, o[D + 1] = ve, o[b] = xe, o[b + 1] = _e, w === 0) {
            var Re = me - ce, $e = Te - ae;
            o[z] = Re, o[z + 1] = $e;
            continue;
          }
          if (w !== P) {
            var Ge = De, Ie = -ie, Qe = me, at = -Te, Ot = -v * be, it = -v * ge, ze = -v * ae, rt = -v * ce, Tt = Ge + Ot, Bt = Ie + it, _t = Qe + rt, Ve = at - ze, Ye = m + C - w, A = m + x - w;
            o[Ye] = Tt, o[Ye + 1] = Bt, o[A] = _t, o[A + 1] = Ve;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, u, c) {
    const h = this._out, f = this._data, m = f[u], k = f[u + c], S = m + k, v = m - k;
    h[o] = S, h[o + 1] = 0, h[o + 2] = v, h[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, u, c) {
    const h = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, S = c * 3, v = f[u], g = f[u + c], x = f[u + k], C = f[u + S], P = v + x, w = v - x, E = g + C, D = m * (g - C), b = P + E, z = w, B = -D, V = P - E, J = w, F = D;
    h[o] = b, h[o + 1] = 0, h[o + 2] = z, h[o + 3] = B, h[o + 4] = V, h[o + 5] = 0, h[o + 6] = J, h[o + 7] = F;
  }, Tl;
}
var Ov = Lv();
const $v = /* @__PURE__ */ gp(Ov);
class ts {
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
    return new ts(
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
    return new ts(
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
    return new ts(i, (o) => Array(o));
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
    this._inputLength = i, this._fft = new $v(Dv(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function Iv(r) {
  const i = [];
  let o = !1, u = -1 / 0, c = -1;
  for (let h = 1; h < r.length - 1; h++)
    r[h - 1] <= 0 && r[h] > 0 ? (o = !0, c = h, u = r[h]) : r[h - 1] > 0 && r[h] <= 0 ? (o = !1, c !== -1 && i.push(c)) : o && r[h] > u && (u = r[h], c = h);
  return i;
}
function Fv(r, i) {
  const [o, u, c] = [r - 1, r, r + 1], [h, f, m] = [i[o], i[u], i[c]], k = h / 2 - f + m / 2, S = -(h / 2) * (u + c) + f * (o + c) - m / 2 * (o + u), v = h * u * c / 2 - f * o * c + m * o * u / 2, g = -S / (2 * k), x = k * g * g + S * g + v;
  return [g, x];
}
class ns {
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
    return new ns(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new ns(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new ns(i, (o) => Array(o));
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
    this._autocorrelator = new ts(i, o), this._nsdfBuffer = o(i);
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
    const u = Iv(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const c = Math.max(...u.map((k) => this._nsdfBuffer[k])), h = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * c
    ), [f, m] = Fv(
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
function Dv(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function Bv(r) {
  const i = r * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const zv = 0.05, Vv = 1.5;
class Kv {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, c = Bv(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let f = 0; f < (this.splitter ? h : 1); f++) {
      const m = u.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, f) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(u.sampleRate * zv))), this.detector = ns.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new Uv();
  onset = new Hv();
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
      onStableNote: S
    } = this.opts, v = this.analysers.map((F, R) => (F.getFloatTimeDomainData(this.buffers[R]), ch(this.buffers[R], this.buffers[R].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * Vv && (this.channel = g);
    const x = this.buffers[this.channel], C = v[this.channel], P = Wv(x, x.length - this.shortLength), w = { rms: C, peak: P, channel: this.channel, levels: v }, E = C < u, D = this.onset.feed(C, i, u);
    if (E && ch(x, 0) < u) {
      this.gate.feed(null, i, c, !0, !1), k?.({ ...w, status: "silent" });
      return;
    }
    const [b, z] = this.detector.findPitch(x, this.mic.context.sampleRate);
    if (!isFinite(b) || z < o) {
      this.gate.feed(null, i, c, E, D), k?.({ ...w, status: E ? "silent" : "unclear", clarity: isFinite(z) ? z : 0 });
      return;
    }
    if (b < f || b > m) {
      this.gate.feed(null, i, c, E, D), k?.({ ...w, status: "out-of-range", frequency: b, clarity: z });
      return;
    }
    const { midi: B, cents: V } = Pp(b);
    if (Math.abs(V) > h) {
      this.gate.feed(null, i, c, E, D), k?.({ ...w, status: "off-pitch", frequency: b, clarity: z, midi: B, cents: V });
      return;
    }
    k?.({ ...w, status: "pitch", frequency: b, clarity: z, midi: B, cents: V });
    const J = this.gate.feed(B, i, c, E, D);
    J !== null && S?.({ midi: B, frequency: b, cents: V, clarity: z, timestamp: i, heldMs: J.heldMs });
  }
}
class Uv {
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
class Hv {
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
function ch(r, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let c = o; c < r.length; c++) u += r[c] * r[c];
  return Math.sqrt(u / Math.max(1, r.length - o));
}
function Wv(r, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < r.length; u++) {
    const c = Math.abs(r[u]);
    c > o && (o = c);
  }
  return o;
}
const dr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let rr;
function hf() {
  return (!rr || rr.state === "closed") && (rr = new AudioContext()), rr;
}
function Gv() {
  const r = rr;
  rr = void 0, r?.close().catch(() => {
  });
}
const ff = (r) => r instanceof Error ? r.name : "";
function Qv(r) {
  const i = ff(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Yv {
  constructor(i = (o) => Av(o, hf)) {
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
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(ff(m))) throw m;
      h = await this.opener(void 0), f = !0;
    }
    if (c !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new Kv(h, { ...o });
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
function mf(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const dh = (r) => Math.max(0, Math.min(1, (dr(r) + 60) / 60));
function Jv(r) {
  const i = [...r].sort((u, c) => u - c), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function _l(r) {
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
function Da(r) {
  const i = r instanceof Error ? r.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class ds {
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
    const u = this.token, c = this.provide();
    if (await _l(c), u !== this.token) return !1;
    const h = c.createGain();
    h.connect(c.destination), this.master = h;
    const f = Array.from({ length: 12 }, (S, v) => 1 / (v + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    return i.forEach((S, v) => {
      const g = c.createOscillator(), x = c.createGain(), C = c.currentTime + 0.05 + v * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Cl(S), x.gain.setValueAtTime(0, C), x.gain.linearRampToValueAtTime(0.22, C + 0.012), x.gain.exponentialRampToValueAtTime(1e-3, C + 0.7), g.connect(x), x.connect(h), g.start(C), g.stop(C + 0.72), o && this.noteTimers.push(setTimeout(() => {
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
  async playTimed(i, o, u, c) {
    if (this.stop(), !i.length) return !1;
    const h = this.token, f = this.provide();
    if (await _l(f), h !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), k = f.createGain();
    k.connect(f.destination), this.master = k;
    const S = Array.from({ length: 12 }, (P, w) => 1 / (w + 1) ** 1.3), v = f.createPeriodicWave?.(
      new Float32Array([0, ...S.map(() => 0)]),
      new Float32Array([0, ...S])
    ), g = f.currentTime + 0.05;
    let x = 0;
    return i.forEach((P, w) => {
      if (!Number.isFinite(P.beat) || P.beat < 0 || !Number.isFinite(P.duration) || P.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const E = g + P.beat * m, D = P.duration * m, b = E + Math.max(0.08, D * 0.94), z = f.createOscillator(), B = f.createGain();
      v ? z.setPeriodicWave(v) : z.type = "triangle", z.frequency.value = Cl(P.midi), B.gain.setValueAtTime(0, E), B.gain.linearRampToValueAtTime(0.22, E + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, b - 0.01), z.connect(B), B.connect(k), z.start(E), z.stop(b), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(w);
      }, 50 + P.beat * m * 1e3));
      const V = i[w + 1]?.beat ?? 1 / 0;
      c && V > P.beat + P.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && c();
      }, 50 + P.beat * m * 1e3 + D * 1e3)), x = Math.max(x, P.beat + P.duration);
    }), !await new Promise((P) => {
      this.settle = P, this.timer = setTimeout(() => P(!0), 50 + x * m * 1e3 + 150);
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
    if (await _l(h), c !== this.token) return !1;
    const f = h.createGain();
    f.connect(h.destination), this.master = f;
    const m = Array.from({ length: 12 }, (w, E) => 1 / (E + 1) ** 1.3), k = h.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let S = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (w) => {
      c === this.token && Number.isFinite(w) && (S = 60 / Math.max(40, Math.min(140, w)));
    };
    const v = 1.6;
    let g = h.currentTime + 0.05, x = 0;
    const C = [], P = () => {
      if (c === this.token) {
        if (g < h.currentTime - 0.02) {
          const w = Math.ceil((h.currentTime - g) / S);
          g += w * S, x = (x + w) % i.length, C.length = 0;
        }
        for (; g < h.currentTime + v; ) {
          const w = i[x], E = x, D = g, b = h.createOscillator(), z = h.createGain();
          k ? b.setPeriodicWave(k) : b.type = "triangle", b.frequency.value = Cl(w), z.gain.setValueAtTime(0, D), z.gain.linearRampToValueAtTime(0.22, D + 0.012), z.gain.exponentialRampToValueAtTime(1e-3, D + S * 0.975), b.connect(z), z.connect(f), b.start(D), b.stop(D + S * 0.985), C.push({ at: D, index: E }), g += S, x = (x + 1) % i.length;
        }
        for (; C.length && C[0].at <= h.currentTime + 0.01; ) {
          const w = C.shift();
          o?.(w.index);
        }
      }
    };
    return P(), this.loopTick = setInterval(P, 25), new Promise((w) => {
      this.settle = w;
    });
  }
}
function di(r, i) {
  let o = 0;
  const u = i.map(([c, h, f]) => {
    const k = { position: c === null || h === null ? null : We(c, h), beat: o, duration: f };
    return o += f, k;
  });
  return { label: r, events: u, beats: o };
}
function bl(r, ...i) {
  let o = 0;
  const u = i.flatMap((c) => {
    const h = c.events.map((f) => ({ ...f, beat: f.beat + o }));
    return o += c.beats, h;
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
]), Xv = di("C · Jatko", [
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
]), Zv = di("Oma lisä: B ratkeaa C:hen", [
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
]), qv = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [hh, fh],
    whole: bl("Melodia · A + B + C", hh, fh, Xv),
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
    bonus: Zv,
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
function ek(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const yh = ["e", "B", "G", "D", "A", "E"];
function cu({ pieceId: r, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const c = qv[r], [h, f] = _.useState(i === "fingering" ? "a" : "whole"), [m, k] = _.useState(c.tempo), [S, v] = _.useState(!1), [g, x] = _.useState(!1), [C, P] = _.useState(i !== "memory"), [w, E] = _.useState(!1), [D, b] = _.useState(null), [z, B] = _.useState(""), V = _.useRef(new ds()), J = _.useRef(0);
  function F() {
    J.current++, V.current.stop(), E(!1), b(null);
  }
  _.useEffect(() => {
    u && (u.current = F);
    const j = () => {
      document.hidden && F();
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), J.current++, V.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const R = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], K = R.find((j) => j.id === h) ?? R[0], Z = K.clip, re = ek(Z), Ee = D === null ? null : re[D]?.beat ?? null, W = Ee === null ? null : Z.events.find((j) => j.beat === Ee)?.position ?? null, oe = _.useRef(null);
  Jh(oe, ".melody-playing", w && Ee !== null ? String(Ee) : "", { enabled: S && g, playback: w });
  const U = Z.beats / 4, le = [...new Map(Z.events.filter((j) => j.position).map((j) => [tt(j.position), j.position])).values()], de = le.map((j) => j.fret), G = le.filter((j) => C || W?.string === j.string && W.fret === j.fret).map((j) => ({
    ...j,
    label: Fe(j.midi),
    kind: W?.string === j.string && W.fret === j.fret ? "playing" : qe(j.midi) === c.tonic ? "answer" : "shape"
  })), ue = {
    strings: [...new Set(le.map((j) => j.string))],
    min: Math.min(...de),
    max: Math.max(...de),
    fixed: "box"
  };
  async function ee() {
    if (w) {
      F();
      return;
    }
    o?.();
    const j = ++J.current;
    V.current.stop(), E(!0), b(null), B("");
    try {
      await V.current.playTimed(re, m, (te) => {
        j === J.current && b(te);
      }, () => {
        j === J.current && b(null);
      });
    } catch (te) {
      j === J.current && B(Da(te));
    } finally {
      j === J.current && (E(!1), b(null));
    }
  }
  function M(j) {
    F(), B(""), f(j);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (j) => {
    const te = j.currentTarget.open;
    v(te), te || F();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${c.title}` : `Valinnainen melodiaharjoitus · ${c.title}` }),
    S && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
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
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: R.map((j) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": K.id === j.id,
          onClick: () => M(j.id),
          children: j.name
        },
        j.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": w, onClick: () => {
          ee();
        }, children: w ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: m, onChange: (j) => {
            F(), k(Number(j.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((j, te) => j - te).filter((j, te, fe) => fe.indexOf(j) === te).map((j) => /* @__PURE__ */ a.jsxs("option", { value: j, children: [
            j,
            " BPM"
          ] }, j)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": g, onClick: () => x((j) => !j), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      z && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: z }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: w && D !== null ? `Nyt soi ${Fe(re[D].midi)} · ${yh[W.string]}-kieli, ${W.fret}. nauha` : w ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(ci, { area: ue, marks: G, disabled: !0, follow: "playing", playback: w, caption: `${c.title}, ${K.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": C,
              onClick: () => P((j) => !j),
              children: C ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: oe, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${K.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            Z.events.map((j, te) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: j.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: j.beat % 4 === 0 ? `T${Math.floor(j.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: j.duration === 1 ? "♩" : `${j.duration} iskua` })
            ] }, te))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: yh.map((j, te) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: j }),
            Z.events.map((fe, Me) => {
              const H = fe.position?.string === te, me = H && Ee === fe.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${fe.beat % 4 === 0 ? "bar-start " : ""}${me ? "melody-playing " : ""}${H && qe(fe.position.midi) === c.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${j}-kieli, ${fe.position.fret}. nauha, ${Fe(fe.position.midi)}` : void 0,
                  children: H ? fe.position.fret : "—"
                },
                Me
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
const Jl = Be.fingeringBoxes(9, Be.SCALES.mp, "pentatonic", [1, 2]), pf = [...new Map(Jl.flatMap((r) => r.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const c = We(o, u);
  return [tt(c), c];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), La = [5, 4, 3, 2, 1, 0].flatMap((r) => pf.filter((i) => i.string === r).sort((i, o) => i.fret - o.fret)), Xl = [
  ...La,
  ...La.slice(1, -1).reverse()
], tk = [...Xl, La[0]], gh = new Set(
  Jl[0].positions[0].strings.flatMap((r, i) => r.map((o) => {
    const u = We(i, o);
    return tt(u);
  })).filter((r) => Jl[1].positions[0].strings.flatMap((i, o) => i.map((u) => tt(We(o, u)))).includes(r))
), nk = [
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
], vf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", kf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Pl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], xh = (r) => qe(r) === 9;
function jh() {
  try {
    const r = Number(localStorage.getItem(vf));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function ik() {
  try {
    const r = Number(localStorage.getItem(kf));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function rk({ onBack: r, onPosition: i }) {
  const [o, u] = _.useState(jh), [c, h] = _.useState(jh), [f, m] = _.useState(!1), [k, S] = _.useState("roots"), [v, g] = _.useState(ik), [x, C] = _.useState(null), [P, w] = _.useState(null), [E, D] = _.useState(""), b = _.useRef(new ds()), z = _.useRef(0), B = _.useRef(null), V = P === null ? null : Xl[P];
  function J() {
    B.current?.(), z.current++, b.current.stop(), C(null), w(null);
  }
  _.useEffect(() => {
    const W = () => {
      document.hidden && (z.current++, b.current.stop(), C(null), w(null));
    };
    return document.addEventListener("visibilitychange", W), () => {
      document.removeEventListener("visibilitychange", W), z.current++, b.current.stop();
    };
  }, []);
  async function F(W) {
    B.current?.();
    const oe = ++z.current;
    b.current.stop(), w(null), D(""), C(W);
    try {
      W === "transition" ? await b.current.play(nk.map((U) => U.midi)) : W === "once" ? await b.current.play(tk.map((U) => U.midi)) : await b.current.loop(Xl.map((U) => U.midi), (U) => {
        oe === z.current && w(U);
      }, v);
    } catch (U) {
      oe === z.current && D(Da(U));
    } finally {
      oe === z.current && (C(null), w(null));
    }
  }
  function R(W) {
    const oe = Math.max(40, Math.min(140, W));
    g(oe), b.current.setLoopTempo(oe);
    try {
      localStorage.setItem(kf, String(oe));
    } catch {
    }
  }
  function K(W) {
    W > o || (J(), h(W), m(!1), S("roots"));
  }
  function Z() {
    J();
    const W = Math.min(4, c + 1);
    if (h(W), m(!1), S("roots"), W > o) {
      u(W);
      try {
        localStorage.setItem(vf, String(W));
      } catch {
      }
    }
  }
  const re = (W, oe) => c < 2 || c === 2 && f && gh.has(oe) || c === 3 && (k === "all" || k === "roots" && xh(W)), Ee = pf.filter((W) => re(W.midi, tt(W))).map((W) => ({
    ...W,
    label: c < 2 || c === 2 && f || c === 3 && k === "all" ? Fe(W.midi) : "A",
    kind: c < 2 && V?.string === W.string && V?.fret === W.fret ? "playing" : xh(W.midi) ? "answer" : gh.has(tt(W)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      J(), r();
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
        J(), i(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        J(), i(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => K(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Pl.map((W, oe) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: oe === c ? "journey-step current" : "journey-step",
        "aria-current": oe === c ? "step" : void 0,
        disabled: oe > o,
        onClick: () => K(oe),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: oe > o ? "🔒" : oe < o ? "✓" : oe + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: W.title })
        ]
      },
      W.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: Pl[c].title }),
        /* @__PURE__ */ a.jsx("span", { children: c === 4 ? "Valmis" : `Harjoitus ${c + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Pl[c].detail }),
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
        c === 2 && /* @__PURE__ */ a.jsx("p", { children: "Soita koko yhdistetty 18 paikan asteikko kuudella kielellä ylös ja alas muistista. Sävelet eivät näy oletuksena. Voit pyytää näkyviin vain molempien boksien kuusi yhteistä sävelpaikkaa. Palaa edelliseen vaiheeseen, jos tarvitset koko kuvion." }),
        c === 3 && /* @__PURE__ */ a.jsx("p", { children: "Kuuntele ensin koko yhdistetty asteikko tai lyhyt siirtymäfraasi. Soita Am-taustan päälle sitten kahden tahdin fraasi 1. positiosta ja vastaa siihen 2. positiosta. Käytä samoja yhteisiä säveliä siirtymäkohtina. Kokeile lopettaa A-säveleen ja pidä fraasien välissä taukoja." }),
        c === 2 && /* @__PURE__ */ a.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Siirtymäharjoituksen tempo", children: [
          /* @__PURE__ */ a.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => R(v - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => R(v + 5), children: "+ 5" }),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        c < 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "whole",
              onClick: () => x === "whole" ? J() : void F("whole"),
              children: x === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "once",
              onClick: () => x === "once" ? J() : void F("once"),
              children: x === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "transition",
              onClick: () => x === "transition" ? J() : void F("transition"),
              children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        c === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": f, onClick: () => m((W) => !W), children: f ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => K(1), children: "← Palaa sormitukseen" })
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
                  onChange: () => S(W.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: W.name })
            ] }, W.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x === "once" ? J() : void F("once"), children: x === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x === "transition" ? J() : void F("transition"), children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        c !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: x === "whole" ? V && c < 2 ? `Nyt soi ${Fe(V.midi, !1, !0)} · ${sn[V.string]}-kieli, nauha ${V.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : x === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : x === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        E && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: E }),
        /* @__PURE__ */ a.jsx(
          ci,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: x,
            marks: Ee,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          c === 2 ? f ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : c === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (c === 1 || c === 2) && /* @__PURE__ */ a.jsx(
          cu,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: J,
            stopHandleRef: B
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ a.jsx(df, {}),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: c === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : c === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : c === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Z, children: c === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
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
const is = "musiikin-kartta:skaalapolku:v1", Ma = "musiikin-kartta:skaalapolku:position-2:v1", Al = "musiikin-kartta:skaalapolku:position-3:v1", Ta = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Oa = "musiikin-kartta:skaalapolku:active-position:v1", yf = "musiikin-kartta:skaalapolku:tempo:v1", or = 75, Zl = 40, ql = 140;
function sk() {
  try {
    const r = localStorage.getItem(yf);
    if (r === null) return or;
    const i = Number(r);
    return Number.isInteger(i) && i >= Zl && i <= ql && i % 5 === 0 ? i : or;
  } catch {
    return or;
  }
}
const Rl = [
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
function Mn(r = is) {
  try {
    const i = Number(localStorage.getItem(r));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function Ll() {
  try {
    const r = localStorage.getItem(Oa);
    return r === "3" && Mn(Ta) === 4 ? 3 : Mn(is) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function ak() {
  try {
    return Mn(Ma) === 4 && localStorage.getItem(Oa) === "bridge";
  } catch {
    return !1;
  }
}
function ok({ onBack: r }) {
  const [i, o] = _.useState(Ll), [u, c] = _.useState(ak), [h, f] = _.useState(() => ({
    1: Mn(is),
    2: Mn(Ma),
    3: Mn(Al)
  })), [m, k] = _.useState(() => Mn(Ll() === 3 ? Al : Ll() === 2 ? Ma : is)), S = h[i], [v, g] = _.useState(!1), [x, C] = _.useState("roots"), [P, w] = _.useState(sk), [E, D] = _.useState(null), [b, z] = _.useState(null), [B, V] = _.useState(""), J = _.useRef(new ds()), F = _.useRef(0), R = _.useRef(null);
  function K(H) {
    const me = Math.max(Zl, Math.min(ql, H));
    w(me), J.current.setLoopTempo(me);
    try {
      localStorage.setItem(yf, String(me));
    } catch {
    }
  }
  function Z() {
    R.current?.(), F.current++, J.current.stop(), D(null), z(null);
  }
  _.useEffect(() => {
    const H = () => {
      document.hidden && (F.current++, J.current.stop(), D(null), z(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), F.current++, J.current.stop();
    };
  }, []);
  const re = Be.fingeringBoxes(9, Be.SCALES.mp, "pentatonic", [i])[0].positions[0], Ee = re.strings.flatMap((H, me) => H.map((Te) => We(me, Te))).sort((H, me) => H.midi - me.midi || me.string - H.string), W = [...Ee, ...Ee.slice(1, -1).reverse()], oe = b === null ? null : W[b], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], le = re.start, de = re.end, G = (H) => qe(H) === 9, ue = (H) => m < 2 ? !0 : m === 2 ? v && G(H) : x === "scale" || x === "roots" && G(H), ee = Ee.filter((H) => ue(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && x === "scale" ? Fe(H.midi) : "A",
    kind: m < 2 && oe?.string === H.string && oe.fret === H.fret ? "playing" : G(H.midi) ? "answer" : "shape"
  }));
  async function M(H) {
    R.current?.();
    const me = ++F.current;
    J.current.stop(), z(null), V(""), D(H);
    try {
      H === "phrase" ? await J.current.play(U) : await J.current.loop(W.map((Te) => Te.midi), (Te) => {
        me === F.current && z(Te);
      }, m === 2 ? P : or);
    } catch (Te) {
      me === F.current && V(Da(Te));
    } finally {
      me === F.current && (D(null), z(null));
    }
  }
  function j() {
    Z();
    const H = Math.min(4, m + 1);
    if (k(H), g(!1), C("roots"), H > S) {
      f((Te) => ({ ...Te, [i]: H }));
      const me = i === 1 ? is : i === 2 ? Ma : Al;
      try {
        localStorage.setItem(me, String(H));
      } catch {
      }
    }
  }
  function te(H) {
    H > S || (Z(), k(H), g(!1), C("roots"));
  }
  function fe(H) {
    if (!(H === 2 && h[1] < 4) && !(H === 3 && Mn(Ta) < 4)) {
      Z(), c(!1), o(H), k(h[H]), g(!1), C("roots"), V("");
      try {
        localStorage.setItem(Oa, String(H));
      } catch {
      }
    }
  }
  function Me() {
    if (!(h[2] < 4)) {
      Z(), c(!0), g(!1), V("");
      try {
        localStorage.setItem(Oa, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(rk, { onBack: r, onPosition: fe }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      Z(), r();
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
      le,
      "–",
      de,
      " · 6 kieltä"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": i === 1, onClick: () => fe(1), children: "Positio 1" }),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 2,
          disabled: h[1] < 4,
          onClick: () => fe(2),
          children: "Positio 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          disabled: h[2] < 4,
          onClick: Me,
          children: "Yhdistä 1 + 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 3,
          disabled: Mn(Ta) < 4,
          onClick: () => fe(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: Rl.map((H, me) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: me === m ? "journey-step current" : "journey-step",
        "aria-current": me === m ? "step" : void 0,
        disabled: me > S,
        onClick: () => te(me),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: me > S ? "🔒" : me < S ? "✓" : me + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: me === 4 ? `Positio ${i} harjoiteltu` : H.title })
        ]
      },
      H.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${i} harjoiteltu` : Rl[m].title }),
        /* @__PURE__ */ a.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Rl[m].detail }),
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
              disabled: P <= Zl,
              onClick: () => K(P - 5),
              children: "− 5"
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-live": "polite", "aria-label": "Nykyinen tempo", children: [
            P,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Nopeuta tempoa 5 BPM",
              disabled: P >= ql,
              onClick: () => K(P + 5),
              children: "+ 5"
            }
          ),
          P !== or && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => K(or),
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
              onClick: () => E === "loop" ? Z() : void M("loop"),
              children: E === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => E === "phrase" ? Z() : void M("phrase"), children: E === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: E === "loop" ? oe && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Fe(oe.midi, !1, !0)} · ${sn[oe.string]}-kieli, nauha ${oe.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        B && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: B }),
        m >= 1 && m <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          m === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => te(1), children: "← Palaa edelliseen opetukseen" })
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
                    onChange: () => C(H.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: H.label })
              ] }, H.value))
            ] }),
            i !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              M("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(ci, { area: { strings: [0, 1, 2, 3, 4, 5], min: le, max: de, fixed: "box" }, marks: ee, disabled: !0, follow: "playing", playback: E, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? Sh.find((H) => H.value === x).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(ci, { area: { strings: [0, 1, 2, 3, 4, 5], min: le, max: de, fixed: "box" }, marks: ee, disabled: !0, follow: "playing", playback: E, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ a.jsx(
          cu,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: Z,
            stopHandleRef: R
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ a.jsx(df, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: j, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      m === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: i === 1 ? "Valmis seuraavaan positioon" : i === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: i === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : i === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => te(2), children: "Kertaa muistiharjoitus" }),
        i === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => fe(2), children: "Siirry positioon 2 →" }) : i === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Me, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => fe(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        h[1] < 4 ? "🔒 Positio 2" : h[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        h[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Mn(Ta) < 4 ? "🔒 Positio 3" : h[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const lk = ["ionian", "aeolian"], sr = {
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
}, gf = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", xf = "musiikin-kartta:moodipolku:active:v1", uk = (r) => {
  const i = sr[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, ck = (r) => [...uk(r), sr[r].positions[0]], wh = [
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
function dk({ onBack: r }) {
  const [i, o] = _.useState(Eh), [u, c] = _.useState(() => ({
    ionian: _a("ionian"),
    aeolian: _a("aeolian")
  })), [h, f] = _.useState(() => _a(Eh())), [m, k] = _.useState(null), [S, v] = _.useState(null), [g, x] = _.useState(!1), [C, P] = _.useState("roots"), [w, E] = _.useState(""), [D, b] = _.useState(null), [z, B] = _.useState(null), V = _.useRef(new ds()), J = _.useRef(0), F = _.useRef(null), R = sr[i], K = ck(i), Z = m === "scale" && S !== null ? K[S] : null;
  function re() {
    F.current?.(), J.current++, V.current.stop(), k(null), v(null);
  }
  _.useEffect(() => {
    const j = () => {
      document.hidden && (J.current++, V.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), J.current++, V.current.stop();
    };
  }, []);
  async function Ee(j, te, fe = !1) {
    F.current?.();
    const Me = ++J.current;
    V.current.stop(), v(null), E(""), k(j);
    try {
      const H = fe ? await V.current.loop(te, void 0, 75) : await V.current.play(te, (me) => {
        Me === J.current && j === "scale" && v(me);
      });
      return Me === J.current && H;
    } catch (H) {
      return Me === J.current && E(Da(H)), !1;
    } finally {
      Me === J.current && (k(null), v(null));
    }
  }
  function W(j) {
    j > u[i] || (re(), f(j), b(null), B(null), x(!1), P("roots"), E(""));
  }
  function oe() {
    re();
    const j = Math.min(5, h + 1);
    if (f(j), b(null), B(null), x(!1), P("roots"), j > u[i]) {
      c((te) => ({ ...te, [i]: j }));
      try {
        localStorage.setItem(gf(i), String(j));
      } catch {
      }
    }
  }
  function U(j) {
    if (!(j === "aeolian" && u.ionian < 5)) {
      re(), o(j), f(u[j]), b(null), B(null), x(!1), P("roots"), E("");
      try {
        localStorage.setItem(xf, j);
      } catch {
      }
    }
  }
  async function le() {
    re(), B(null), b(null);
    const j = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Ee("comparison", sr[j].phrase) && b(j);
  }
  const de = (j) => qe(j) === R.tonic, G = R.positions.filter((j) => h < 2 ? !0 : h === 2 ? g && de(j.midi) : h === 4 ? C === "all" || C === "roots" && de(j.midi) : !1).map((j) => ({
    ...j,
    label: h === 2 || h === 4 && C === "roots" ? R.tonicName : Fe(j.midi),
    kind: Z?.string === j.string && Z.fret === j.fret ? "playing" : de(j.midi) ? "answer" : "shape"
  })), ue = [...new Set(R.positions.map((j) => j.string))], ee = Math.min(...R.positions.map((j) => j.fret)), M = Math.max(...R.positions.map((j) => j.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      re(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      lk.indexOf(i) + 1,
      " / 7"
    ] }),
    /* @__PURE__ */ a.jsxs("h2", { id: "mode-path-title", children: [
      R.title,
      " · ",
      R.alias
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: R.explanation }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: R.noteNames }),
      " · Pohjasävel ",
      R.tonicName,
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
      wh.map((j, te) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: h === te ? "journey-step current" : "journey-step",
          "aria-current": h === te ? "step" : void 0,
          disabled: te > u[i],
          onClick: () => W(te),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: te > u[i] ? "🔒" : te < u[i] ? "✓" : te + 1 }),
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
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: h === 5 ? "Moodi harjoiteltu" : wh[h] }),
        /* @__PURE__ */ a.jsx("span", { children: h === 5 ? "Valmis" : "Harjoitus " + (h + 1) + " / 5" })
      ] }),
      h === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Kuuntele asteikko ensin ylös ja sitten alas. Toisto päättyy ",
          R.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          R.contrast
        ] })
      ] }),
      h === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      h === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        R.tonicName,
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
                le();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          D !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Ee("comparison", sr[D].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        D !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: z !== null || m !== null,
                onClick: () => B("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: z !== null || m !== null,
                onClick: () => B("aeolian"),
                children: "A"
              }
            )
          ] }),
          z !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            z === D ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            sr[D].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      h === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Soita ",
          R.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          R.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          R.tonicName,
          "-sävelkeskuksen. Vertaa myöhemmin, miten samat sävelet kuulostavat toisen moodin sointupulssin päällä."
        ] }),
        /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
          /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet" }),
          [
            ["roots", "Vain pohjasävelet"],
            ["all", "Kaikki sävelet"],
            ["none", "Ei vihjeitä"]
          ].map(([j, te]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: j,
                checked: C === j,
                onChange: () => P(j)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: te })
          ] }, j))
        ] })
      ] }),
      h === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x((j) => !j), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      h < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? re() : void Ee("scale", K.map((j) => j.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      h === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? re() : void Ee("accompaniment", R.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      h < 2 && m === "scale" && Z && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        Fe(Z.midi, !1, !0),
        " · ",
        sn[Z.string],
        "-kieli, nauha ",
        Z.fret,
        "."
      ] }),
      h !== 3 && h !== 5 && /* @__PURE__ */ a.jsx(
        ci,
        {
          area: { strings: ue, min: ee, max: M, fixed: "box" },
          marks: G,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: R.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
        cu,
        {
          pieceId: "nooa",
          stage: h === 1 ? "fingering" : "memory",
          onBeforePlay: re,
          stopHandleRef: F
        },
        `nooa:${h}`
      ),
      w && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: w }),
      h < 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ a.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: oe, children: h === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      h === 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          R.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => W(2), children: "Kertaa muistiharjoitus" }),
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
function hk({ onBack: r }) {
  const [i, o] = _.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(ok, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(dk, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const qr = [0, 2, 4, 5, 7, 9, 11], Ea = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function fk({ onBack: r }) {
  const [i, o] = _.useState(0), [u, c] = _.useState([]), [h, f] = _.useState(!1), [m, k] = _.useState(""), [S, v] = _.useState(0), g = i >= qr.length, x = qr[Math.min(i, qr.length - 1)], C = hr(Ea.strings, Ea.min, Ea.max).filter((V) => qe(V.midi) === x), P = C.filter((V) => !u.includes(tt(V))), w = P.length === 0 && !g, E = !w && h ? P[0] : void 0, D = [
    ...C.filter((V) => u.includes(tt(V))).map((V) => ({ ...V, kind: "answer", label: Fe(V.midi) })),
    ...E ? [{ ...E, kind: "anchor", label: "?" }] : []
  ];
  function b(V) {
    if (g || w) return;
    const J = tt(V);
    if (qe(V.midi) !== x) {
      v((K) => K + 1), k(`Valitsit sävelen ${Fe(V.midi)}. Etsi ${Fe(x)}.`);
      return;
    }
    if (u.includes(J)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const F = [...u, J];
    c(F), f(!1);
    const R = C.length - F.length;
    k(R ? `Oikein! ${Fe(x)} löytyi ${sn[V.string]}-kieleltä (${bi(V.fret)}). Vielä ${R}.` : `Löysit kaikki ${C.length} ${Fe(x)}-säveltä tällä alueella.`);
  }
  function z() {
    w && (o((V) => V + 1), c([]), f(!1), k(""));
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
          Fe(x),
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
        Fe(x),
        "-sävelet. Löydetyt kohdat jäävät näkyviin. Voit käyttää vihjettä tarvittaessa."
      ] }),
      /* @__PURE__ */ a.jsxs("p", { className: "note-progress", role: "status", "aria-live": "polite", children: [
        "Löydetty ",
        u.length,
        " / ",
        C.length
      ] }),
      /* @__PURE__ */ a.jsx(
        ci,
        {
          area: Ea,
          marks: D,
          onAnswer: b,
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
            onClick: () => f((V) => !V),
            children: h ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        w && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: z, children: i === qr.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const mk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Ol = ["C", "G", "D", "Em"], Nh = ["C", "G", "D", "Em", "Am", "E", "A"], pk = { min: 0, max: 3, fixed: "" };
function Ch(r) {
  const i = [...r];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function vk({ onBack: r }) {
  const [i, o] = _.useState(4), [u, c] = _.useState(() => Ch(Ol)), [h, f] = _.useState(0), [m, k] = _.useState(null), [S, v] = _.useState([]), [g, x] = _.useState(0), C = h >= u.length, P = mk[u[Math.min(h, u.length - 1)]], w = i === 4 ? Ol : Nh, E = P.frets.flatMap((F, R) => F === null ? [] : [R]), D = P.frets.flatMap((F, R) => F === null ? [R] : []), b = { ...pk, strings: E }, z = P.frets.flatMap((F, R) => F === null ? [] : [{
    ...We(R, F),
    kind: F === 0 ? "anchor" : "shape",
    label: F === 0 ? "○" : "●"
  }]);
  function B(F = i) {
    o(F), c(Ch(F === 4 ? Ol : Nh)), f(0), k(null), v([]), x(0);
  }
  function V(F) {
    m || C || S.includes(F) || (F === P.name ? k(F) : (v((R) => [...R, F]), x((R) => R + 1)));
  }
  function J() {
    m && (f((F) => F + 1), k(null), v([]));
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
        ci,
        {
          area: b,
          marks: z,
          mutedStrings: D,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: w.map((F) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: m === F ? "right" : S.includes(F) ? "wrong" : "",
          disabled: !!m || S.includes(F),
          "aria-pressed": m === F,
          onClick: () => V(F),
          children: F
        },
        F
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: m ? "feedback good" : S.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: m ? `Oikein! Tämä on ${P.name}-sointu.` : S.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: J, children: h === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const we = (r, i) => ({ first: r, ...i ? { second: i } : {} }), lr = () => [
  we("Gm", "F"),
  we("Gm"),
  we("B♭", "F"),
  we("Gm"),
  we("Gm", "F"),
  we("Gm"),
  we("E♭", "F"),
  we("Gm")
], ur = () => [
  we("B♭", "F"),
  we("Gm", "Dm"),
  we("E♭", "F"),
  we("Gm", "Dm")
], cr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], jf = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], kk = [
  { id: "intro", title: "Intro", start: 0, bars: [we("Gm", "F"), we("Gm"), we("B♭", "F"), we("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: lr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...ur(), we("E♭"), { ...we("E♭"), passingBass: "F" }],
    lyrics: cr,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [we("Gm", "F"), we("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: lr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...ur(), we("E♭"), we("F")],
    lyrics: cr
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 122,
    bars: [we("Gm"), we("Dm"), we("F"), we("C"), we("Gm"), we("Dm"), we("E♭"), we("F")]
  },
  {
    id: "verse3",
    title: "Väliosa (laulu)",
    start: 151,
    bars: lr(),
    lyrics: jf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...ur(), we("E♭", "F"), we("Gm")],
    lyrics: cr
  },
  {
    id: "outro",
    title: "Outro",
    start: 201,
    bars: [
      we("E♭", "F"),
      { ...we("Gm"), possibleChord: "Dm" },
      we("E♭", "F"),
      we("Gm", "F"),
      { ...we("Gm"), possibleChord: "Dm" },
      we("Gm", "F"),
      we("Gm")
    ],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Merkintä Dm? on epävarma kitaran sävelistä tehty tulkinta, ei vahvistettu sointu."
  }
], yk = [
  { id: "intro", title: "Intro", start: 0, bars: [we("Gm", "F"), we("Gm"), we("B♭", "F"), we("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: lr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...ur(), we("E♭"), we("E♭")],
    lyrics: cr
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: lr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...ur(), we("E♭"), we("F")],
    lyrics: cr
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 111,
    bars: [we("Gm"), we("Dm"), we("F"), we("C"), we("Gm"), we("Dm"), we("E♭"), we("F")]
  },
  // Tekninen huomio (ei näytetä käyttäjälle): basso on tauolla noin 2:23–2:44,
  // ja laulu sijoittuu tämän kitaravetoisen jakson päälle.
  {
    id: "verse3",
    title: "Väliosa (laulu, kitara)",
    start: 139,
    bars: lr(),
    lyrics: jf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...ur(), we("B♭", "F"), we("Gm"), we("E♭", "F"), we("Gm")],
    lyrics: cr
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [we("E♭", "F"), we("Gm", "F"), we("E♭", "F"), we("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], fr = {
  acoustic: kk,
  normal: yk
}, gk = "normal", eu = "yksi-sointu-kaksi-askelta", du = {
  acoustic: eu + "-akustinen",
  normal: eu + "-normaali"
}, Sf = (r) => r === eu || Object.values(du).includes(r ?? "");
function xk(r) {
  const i = Object.entries(du).find(([, o]) => o === r);
  return i ? i[0] : null;
}
const jk = (r) => du[r], Mh = (r) => {
  const i = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function hu(r, i = "acoustic") {
  const o = fr[i], u = o[r], c = o[r + 1];
  return c ? (c.start - u.start) / u.bars.length : 240 / 69;
}
function fu(r, i = "acoustic") {
  const o = fr[i], u = Math.max(0, Number.isFinite(r) ? r : 0);
  let c = 0;
  for (let g = 1; g < o.length && !(u < o[g].start); g++)
    c = g;
  const h = o[c];
  let f = 0;
  for (; f + 1 < h.bars.length && u >= us(c, f + 1, i); )
    f++;
  const m = us(c, f, i), k = hu(c, i) / 4;
  let S = 1;
  for (; S < 4 && u >= m + S * k; ) S++;
  const v = h.bars[f];
  return {
    section: h,
    sectionIndex: c,
    barIndex: f,
    beat: S,
    chord: v.second && S >= 3 ? v.second : v.first
  };
}
function us(r, i, o = "acoustic") {
  return fr[o][r].start + hu(r, o) * i;
}
function Sk(r) {
  return fr[r].flatMap((i, o) => i.bars.flatMap((u, c) => {
    const h = us(o, c, r), f = { section: i, sectionIndex: o, barIndex: c, part: "first", chord: u.first, time: h };
    if (!u.second) return [f];
    const m = hu(o, r) / 2;
    return [f, { ...f, part: "second", chord: u.second, time: h + m }];
  }));
}
function wk(r, i = "acoustic", o = !1) {
  const u = fr[i], c = fu(r, i), h = c.section.bars[c.barIndex], f = c.beat >= 3 && h.second ? "second" : "first", m = Sk(i), k = m.findIndex((C) => C.sectionIndex === c.sectionIndex && C.barIndex === c.barIndex && C.part === f), v = [
    ...m.slice(k + 1).map((C) => ({ ...C, wrapped: !1 })),
    ...o ? m.slice(0, k + 1).map((C) => ({ ...C, wrapped: !0 })) : []
  ].find((C) => C.chord !== c.chord) ?? null;
  let g = null;
  const x = c.sectionIndex === u.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!x || o)) {
    const C = x ? 0 : c.sectionIndex + 1, P = u[C], w = P.bars[0].first;
    g = {
      section: P,
      sectionIndex: C,
      firstChord: w,
      wrapped: x,
      continues: w === (h.second ?? h.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function Ek(r) {
  const i = r.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), u = i.reduce((m, k) => m + o(k), 0);
  let c = 0, h = 1 / 0, f = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(u - 2 * f);
    (k < h || k === h && f >= u - f) && (c = m, h = k), m < i.length && (f += o(i[m]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const tu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], wf = "musiikin-kartta:kappale-sointuvihjeet:v1", ba = {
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
function Na(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function _h(r) {
  if (!r) return { ...Th, fadeOrder: { ...ba } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, c = { ...ba }, h = o.fadeOrder;
    if (h && typeof h == "object") {
      const f = h;
      for (const m of tu)
        [1, 2, 3, 4].includes(f[m]) && (c[m] = f[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: c
    };
  } catch {
    return { ...Th, fadeOrder: { ...ba } };
  }
}
function Nk() {
  try {
    return _h(localStorage.getItem(wf));
  } catch {
    return _h(null);
  }
}
const Ck = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Mk(r) {
  const i = Ck.exec(r.trim());
  if (!i) return r;
  const [, o, , u = "", c = ""] = i;
  return o + "5" + u + c;
}
const Tk = (r, i) => i === "power" ? Mk(r) : r, _k = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], bk = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Pk({ version: r, position: i, loop: o = !1, onSeek: u }) {
  const [c, h] = _.useState(Nk), [f, m] = _.useState(null), [k, S] = _.useState(!1), [v, g] = _.useState("full"), x = (U) => Tk(U, v), C = fr[r], P = fu(i, r), { section: w, sectionIndex: E, barIndex: D, beat: b, chord: z } = P, B = b >= 3 && w.bars[D].second ? "second" : "first", V = (U, le, de) => `${r}:${U}:${le}:${de}`, J = (U, le) => V(w.id, U, le), F = J(D, B), R = Na(z, c), K = R && f === F, Z = (U, le, de) => !Na(U, c) || f === J(le, de), re = c.showChords && c.level === 0, Ee = tu.filter((U) => Na(U, c)).length, { nextSection: W } = wk(i, r, o), oe = !!W && Na(W.firstChord, c);
  return _.useEffect(() => {
    m(null);
  }, [F]), _.useEffect(() => {
    try {
      localStorage.setItem(wf, JSON.stringify(c));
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
              h((le) => ({ ...le, showChords: U.target.checked })), m(null);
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
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([U, le]) => /* @__PURE__ */ a.jsxs("label", { children: [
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
          /* @__PURE__ */ a.jsx("span", { children: le })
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
              const le = Number(U.target.value);
              h((de) => ({ ...de, level: le })), m(null);
            },
            children: _k.map((U) => /* @__PURE__ */ a.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Ee === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Ee}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: tu.map((U) => /* @__PURE__ */ a.jsxs("label", { children: [
        U,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": U + ": piilotusvaihe",
            value: c.fadeOrder[U],
            onChange: (le) => {
              const de = Number(le.target.value);
              h((G) => ({ ...G, fadeOrder: { ...G.fadeOrder, [U]: de } })), m(null);
            },
            children: bk.map((le) => /* @__PURE__ */ a.jsx("option", { value: le.value, children: le.label }, le.value))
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
              const le = C.find((de) => de.id === U.target.value);
              le && u(le.start);
            },
            children: C.map((U) => /* @__PURE__ */ a.jsxs("option", { value: U.id, children: [
              Mh(U.start),
              " · ",
              U.title
            ] }, U.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          R && !K ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: R && !K ? "?" : x(z) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            w.title,
            ", tahti ",
            D + 1,
            ", isku ",
            b,
            "/4"
          ] }),
          R && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => m(K ? null : F),
              children: K ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        W && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: oe ? "?" : x(W.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": w.title + ": tahdit", children: w.bars.map((U, le) => {
      const de = le === D, G = de && (b < 3 || !U.second), ue = de && b >= 3 && !!U.second, ee = Z(U.first, le, "first"), M = U.second ? Z(U.second, le, "second") : !1, j = (ee ? x(U.first) : "sointu piilossa") + (U.second ? " " + (M ? x(U.second) : "sointu piilossa") : "") + (re && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (re && U.possibleChord ? " (" + x(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (de ? " active" : ""),
          "aria-pressed": de,
          "aria-label": "Tahti " + (le + 1) + ": " + j + ". Siirry kohtaan " + Mh(us(E, le, r)),
          onClick: () => u(us(E, le, r)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              le + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: G && ee ? "now" : "", children: ee ? x(U.first) : "?" }),
              U.second && /* @__PURE__ */ a.jsx("strong", { className: ue && M ? "now" : "", children: M ? x(U.second) : "?" })
            ] }),
            re && U.passingBass && /* @__PURE__ */ a.jsxs("small", { children: [
              "Basso: (",
              U.passingBass,
              "), isku 4"
            ] }),
            re && U.possibleChord && /* @__PURE__ */ a.jsxs("small", { children: [
              "Mahdollinen (",
              x(U.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        le
      );
    }) }),
    k ? /* @__PURE__ */ a.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ a.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: Ek(C).map((U, le) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: U.map((de) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ a.jsx("h5", { children: de.title }),
        de.lyrics?.map((G, ue) => /* @__PURE__ */ a.jsx("p", { children: G }, ue))
      ] }, de.id)) }, le)) }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : w.lyrics && /* @__PURE__ */ a.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ a.jsxs("h4", { children: [
        w.title,
        ": sanat"
      ] }),
      w.lyrics.map((U, le) => /* @__PURE__ */ a.jsx("p", { children: U }, le))
    ] }),
    re && w.note && /* @__PURE__ */ a.jsx("p", { className: "song-chord-note", children: w.note })
  ] });
}
const $a = 7, Ak = { name: "bluesasteikko", base: Be.SCALES.mp.base, add: [[6, "♭5"]] }, $l = [
  {
    id: "mp",
    title: "G-mollipentatoninen",
    scale: Be.SCALES.mp,
    system: "pentatonic",
    note: "G-mollipentatoninen on hyvä lähtökohta kappaleen improvisointiin. Kuuntele, miten eri sävelet sopivat kulloinkin soivaan sointuun."
  },
  {
    id: "blues",
    title: "G-bluesasteikko",
    scale: Ak,
    system: "pentatonic",
    note: "Bluesille ominainen lisäsävel D♭ (♭5) on jännite- ja ohitussävel: soita se ohimennen C:n ja D:n välissä, älä jää siihen pitkäksi kohdesäveleksi."
  },
  {
    id: "aeolian",
    title: "G-luonnollinen molli (aiolinen)",
    scale: Be.SCALES.aeolian,
    system: "3nps",
    note: "Kappaleen mollisävellajin kaikki seitsemän säveltä. Kitarasoolon C-soinnun aikana E♭ hankaa soinnun E-säveltä vastaan."
  }
];
function Rk(r) {
  return Be.scaleNotes(r).map(([i, o]) => Be.noteName($a, i, o));
}
const Ef = (r) => r === "pentatonic" ? 5 : 7;
function Lk(r, i, o) {
  const u = i.filter((m) => m >= 1 && m <= Ef(r.system)), c = Be.fingeringBoxes($a, r.scale, r.system, u, o);
  if (r.id !== "blues") return c;
  const h = r.scale.add.map(([m]) => ($a + m) % 12), f = (m, k) => k >= 0 && k <= o && h.includes((Be.OPEN_PITCHES[m] + k) % 12);
  return c.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const S = k.strings.map((g, x) => {
      if (!g.length) return g;
      const C = g[g.length - 1];
      return f(x, C + 1) ? [...g.slice(0, -1), C + 1] : g;
    }), v = S.flat();
    return { ...k, strings: S, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const bh = 17;
function Ok({ open: r }) {
  const [i, o] = _.useState("mp"), [u, c] = _.useState({ pentatonic: [], "3nps": [] }), [h, f] = _.useState(!1), [m, k] = _.useState(!1), S = _.useRef(null), v = $l.find((E) => E.id === i) ?? $l[0], g = u[v.system], x = Lk(v, g, bh), C = x.some((E) => E.positions.length > 0), P = Be.renderBoard($a, v.scale, bh, {
    automatic: !0,
    boxes: x,
    onlyBoxNotes: C && h,
    label: v.title + (g.length ? ", " + g.map((E) => "boksi " + E).join(", ") : "")
  });
  _.useEffect(() => {
    const E = S.current;
    !E || !r || x.length === 1 && Be.revealPositions(E, ".box-highlight");
  }, [P, r]);
  function w(E, D) {
    c((b) => ({ ...b, [v.system]: D ? [...b[v.system], E].sort((z, B) => z - B) : b[v.system].filter((z) => z !== E) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (E) => o(E.target.value), children: $l.map((E) => /* @__PURE__ */ a.jsx("option", { value: E.id, children: E.title }, E.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Rk(v.scale).join(" · ") })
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
        dangerouslySetInnerHTML: { __html: P }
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
            onChange: (E) => f(E.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: C ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const Mt = ["backing", "guitar", "vocals"], $k = 0.05, Ik = 5e-3;
function Fk(r) {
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
const li = 1152, Dk = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], Bk = [44100, 48e3, 32e3];
function Pa(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, c = 0, h = i;
  for (; h + 4 <= r.length && r[h] === 255 && (r[h + 1] & 224) === 224; ) {
    const C = r[h + 1], P = r[h + 2], w = r[h + 3];
    if ((C >> 3 & 3) !== 3 || (C >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const E = Dk[P >> 4 & 15] * 1e3, D = Bk[P >> 2 & 3];
    if (!E || !D) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${h}`);
    const b = Math.floor(144 * E / D) + (P >> 1 & 1);
    if (h + b > r.length) break;
    if (!u)
      u = D, c = (w >> 6 & 3) === 3 ? 1 : 2;
    else if (D !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(h), h += b;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let f = 0, m = 0, k = 0;
  const S = o[0] + 4 + (c === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(S, S + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const C = r[S + 7], P = S + 8 + (C & 1 ? 4 : 0) + (C & 2 ? 4 : 0) + (C & 4 ? 100 : 0) + (C & 8 ? 4 : 0), w = r.subarray(P, P + 4);
    if (P + 24 <= o[1] && w.length === 4 && [...w].every((E) => E >= 32 && E < 127)) {
      const E = P + 21;
      f = r[E] << 4 | r[E + 1] >> 4, m = (r[E + 1] & 15) << 8 | r[E + 2];
    }
  }
  const g = Uint32Array.from(o.slice(k)), x = Math.max(0, g.length * li - f - m);
  return { sampleRate: u, channels: c, frameOffsets: g, dataEnd: h, delay: f, padding: m, length: x };
}
const Nf = 2, zk = 1;
function Il(r, i, o, u = 0) {
  const c = i + r.delay, h = c + o, f = r.frameOffsets.length, m = Math.max(0, Math.floor(c / li) - Nf), k = Math.min(f, Math.ceil(h / li) + zk + Math.ceil(u / li));
  return { firstFrame: m, endFrame: k, skip: c - m * li + u };
}
const Vk = [[100, 160], [1e3, 1060], [3e3, 3060]], rs = 2048, In = (Nf + 1) * li;
function Cf(r) {
  if (r.length < In + rs) return !1;
  let i = 0;
  for (let o = In; o < In + rs; o++) i += r[o] * r[o];
  return i >= 1e-6;
}
function Kk(r, i, o, u, c = 1700) {
  if (!Cf(i)) return null;
  const h = u * li - o.delay;
  let f = null, m = 1 / 0;
  for (let S = 0; S <= c; S++) {
    const v = h - S;
    if (v + In < 0 || v + In + rs > r.length) continue;
    let g = 0;
    for (let x = In; x < In + rs && g < m; x += 8) g = Math.max(g, Math.abs(i[x] - r[v + x]));
    g < m && (m = g, f = S);
  }
  if (f === null) return null;
  let k = 0;
  for (let S = In; S < In + rs; S++) k = Math.max(k, Math.abs(i[S] - r[h - f + S]));
  return k <= 1e-4 ? f : null;
}
function Fl(r, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[o.firstFrame], u);
}
function Uk(r, i) {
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
  return { ...o, frameOffsets: m, dataEnd: i, length: Math.max(0, f * li - o.delay - o.padding) };
}
function Hk(r) {
  return r.length < 10 ? null : (r[0] === 73 && r[1] === 68 && r[2] === 51 ? 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class Wk {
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
const Ph = 16, Gk = 0.8;
function Qk(r, i) {
  if (r.done) return !0;
  const o = r.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], c = (r.total - u) / i, h = u + c * Ph + 4 * (o.frameOffsets[1] - u);
  if (r.received < h) return !1;
  const f = r.rate();
  if (f === null) return !1;
  const m = r.total - Gk * f * Math.max(0, i - Ph);
  return r.received >= m;
}
const Yk = 10, Ah = 4, Jk = 6, Xk = 1, Zk = 400, Rh = 256, es = 100, Ti = 128, qk = 3, ey = 0.25, ty = 5, Dl = 40, ny = 1, iy = 3, Lh = 4096, ry = 0.025, sy = 2048, ay = 480;
class Oh extends Error {
}
class $h extends Error {
}
const Mf = (r, i) => i ? Mf(i, r % i) : r, Ih = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class Bl {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((h, f) => fetch(h, f)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((h, f) => setInterval(h, f)), this.clearIntervalImpl = o.clearInterval ?? ((h) => clearInterval(h)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((h) => new Promise((f) => setTimeout(f, h))), this.yieldTask = o.yieldTask ?? (() => new Promise((h) => setTimeout(h, 1))), this.freshClockWait = o.freshClock ?? !0, this.clockProbeEnabled = o.clockProbe ?? !0, this.clockKind = o.clockKind ?? null, this.clockKind === "suora" && (this.clockBurst = o.clockBurst ?? Ti);
    const u = {}, c = {};
    for (const h of Mt)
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
  /**
   * #225 / L5.3: alivuoto (pala ajastettiin tuoreena aloituksena, saumaan tuli aukko). myohassa = kuinka paljon pala oli
   * myöhässä päätöshetkellä (ms, negatiivinen = ennakko jäi alle rajan); verkko = sauma odotti tavuja juuri ennen.
   */
  onUnderrun;
  waiting = !1;
  /** #225 / L5.3: kontekstin kellon mitattu laji (null: ei vielä mitattu, käsitellään kuten tilannekuvaa). */
  clockKind = null;
  /** #225 / L5.3: suoran kellon mitattu renderöintipurske kehyksinä (kellon suurin eteneminen yhdellä kertaa). */
  clockBurst = null;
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
  clockProbeEnabled;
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
    return this.slots.reduce((i, o) => i + Mt.reduce((u, c) => {
      const h = o.buffers[c];
      return u + h.length * h.numberOfChannels * 4;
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
    const h = this.now();
    this.record("lataus-alku");
    try {
      const f = {};
      if (this.progressive) {
        const x = await this.loadProgressive(i, u, h);
        if (!c()) return "peruttu";
        Object.assign(f, x);
      } else {
        const x = await Promise.all(Mt.map(async (C) => {
          const P = await this.fetchImpl(i[C], { signal: u.signal });
          if (!P.ok) throw new Error(`${C}: HTTP ${P.status}`);
          const w = new Uint8Array(await P.arrayBuffer());
          return this.record("ladattu", { track: C, bytes: w.byteLength, kesto: Math.round(this.now() - h) }), w;
        }));
        if (!c()) return "peruttu";
        Mt.forEach((C, P) => {
          f[C] = { bytes: x[P], layout: Pa(x[P]) };
        }), this.setState("puretaan");
      }
      if (new Set(Mt.map((x) => f[x].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = f.backing.layout.sampleRate, S = Math.max(...Mt.map((x) => f[x].layout.channels));
      (k !== this.rate || S !== this.channels) && (this.slots = []), this.rate = k, this.channels = S;
      const v = this.grid;
      if (v > ay) throw new $h(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...Mt.map((x) => f[x].layout.length)) / v) * v, this.data = f, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(f, c), !c()) return "peruttu";
      const g = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((x) => Qk(x, this.duration)); ) {
          const x = this.streams.find((C) => C.error);
          if (x) throw x.error;
          if (await this.sleep(100), !c()) return "peruttu";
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
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = f instanceof Error ? f.message : String(f), this.errorKind = f instanceof Oh ? "kalibrointi" : f instanceof $h ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    }, Zk), this.pump(), !0;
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
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, Ik) : u.value = o;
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
    const h = Il(c.layout, o, u, this.decoderDelay ?? 0);
    await c.ready?.(Ih(c.layout, h.endFrame));
    const f = await this.decoder().decodeAudioData(Fl(c.bytes, c.layout, h).buffer);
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
    const f = await Promise.all(Mt.map(async (m) => {
      const k = await this.fetchImpl(i[m], { signal: c.signal });
      if (!k.ok) throw new Error(`${m}: HTTP ${k.status}`);
      const S = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(S) || S <= 0) {
        const C = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: C.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [m, { bytes: C, layout: Pa(C) }];
      }
      const v = new Wk(S, this.now);
      h.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: m, bytes: S, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const g = Math.min(S, Hk(v.bytes.subarray(0, v.received)) ?? S);
      await v.waitForBytes(g), this.record("ensitavut", { track: m, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let x = Uk(v.bytes.subarray(0, Math.max(g, v.received)), S);
      if (x || (this.record("virta-ei-ennustetta", { track: m }), await v.waitForBytes(S), x = Pa(v.bytes)), v.useLayout(x), v.error) throw v.error;
      return [m, { bytes: v.bytes, layout: x, ready: (C, P) => v.waitForBytes(C, P), has: (C) => v.has(C) }];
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
    const u = this.decoder(), c = [], h = [];
    for (const f of Mt) {
      const m = i[f].layout.frameOffsets.length, k = Vk.filter(([, S]) => m > S + 2);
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
      if (!Cf(g.getChannelData(0))) {
        c.push(`${f}@${m}: hiljainen`);
        continue;
      }
      const x = await u.decodeAudioData(S.slice(0, v.frameOffsets[k]).buffer);
      if (!o()) return;
      const C = Kk(x.getChannelData(0), g.getChannelData(0), v, m);
      if (C !== null) {
        this.decoderDelay = C, this.record("kalibroitu", { track: f, kehys: m, dekooderiviive: C });
        return;
      }
      c.push(`${f}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new Oh("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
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
    return Math.floor(Math.round(Yk * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), o = i.find((u) => !u.ready || u.gen !== this.gen);
    if (o) return o;
    if (i.length && this.slots.length >= Ah) return i.reduce((u, c) => u.used <= c.used ? u : c);
    if (this.slots.length < Ah) {
      const u = {};
      for (const h of Mt) u[h] = this.context.createBuffer(this.channels, this.segmentLength, this.rate);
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
    const o = this.gen, u = this.slots.find((S) => S.ready && S.gen === o && i >= S.start && i < S.start + S.length);
    if (u)
      return u.used = ++this.useCounter, Promise.resolve(u);
    const c = this.pending.find((S) => S.gen === o && i >= S.start && i < S.start + S.length);
    if (c) return c.promise;
    const h = this.data, f = this.freeSlot();
    if (!f || !h) return Promise.resolve(null);
    const m = Math.min(this.segmentLength, this.length - i), k = { gen: o, start: i, length: m, promise: Promise.resolve(null) };
    return k.promise = this.fill(f, h, o, i, m).finally(() => {
      this.pending = this.pending.filter((S) => S !== k);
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
      const S = await Promise.all(Mt.map(async (v) => {
        const { bytes: g, layout: x } = o[v], C = Il(x, c, h, this.decoderDelay ?? 0), P = await m.decodeAudioData(Fl(g, x, C).buffer);
        return { track: v, buffer: P, plan: C };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: g, plan: x } of S) {
        const C = i.buffers[v];
        for (let P = 0; P < C.numberOfChannels; P++) {
          const w = g.getChannelData(Math.min(P, g.numberOfChannels - 1)).subarray(x.skip, x.skip + h);
          C.copyToChannel(w, P, 0), w.length < h && (C.copyToChannel(new Float32Array(h - w.length), P, w.length), this.record("pala-lyhyt", { track: v, start: c, puuttuu: h - w.length })), h < C.length && C.copyToChannel(new Float32Array(Math.min(sy, C.length - h)), P, h);
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: h / this.rate, kesto: Math.round(this.now() - f) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const c = Mt.map((h) => Ih(i[h].layout, Il(i[h].layout, o, u, this.decoderDelay ?? 0).endFrame));
    return Mt.every((h, f) => i[h].has?.(c[f]) ?? !0) ? null : (h) => Promise.all(Mt.map((f, m) => i[f].ready?.(c[m], h)));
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
      this.session === i && (i.byteWait = void 0, i.afterByteWait = !0, this.setWaiting(!1), this.pump());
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
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= Jk) return;
          let c = i.nextTimeline;
          if (c >= this.length) {
            if (!this.looping) {
              i.ending = !0, this.obtain(0).catch(() => this.record("alku-esipurku-virhe")), this.endIfFinished(i);
              return;
            }
            c = 0;
          }
          if (this.awaitBytes(i, c)) return;
          const h = await this.obtain(c);
          if (this.session !== i) return;
          if (!h) {
            this.record("allas-taynna");
            return;
          }
          if (c === 0 && i.nextTimeline >= this.length && !this.looping) {
            i.ending = !0, this.endIfFinished(i);
            return;
          }
          if (i.nextFrame === null) {
            const m = this.nextToPrepare(h, c);
            if (m !== null && !await this.prepareNext(i, h, c, m)) return;
          }
          let f = 0;
          if (this.freshClockWait && this.needsFreshClock(i)) {
            const m = await this.freshClock(i);
            if (m === null) return;
            f = m;
          } else this.freshClockWait && this.freshNow() && (f = Math.min(es / 1e3, this.fresh.step));
          this.schedule(i, h, c, this.clockLag(o, u), f);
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
    if ((u - o) / this.rate >= Xk) return null;
    let c = u;
    if (c >= this.length) {
      if (!this.looping) return null;
      c = 0;
    }
    const h = this.data, f = this.gen;
    if (!h) return null;
    const m = (k) => k.gen === f && c >= k.start && c < k.start + k.length;
    return this.slots.some((k) => k.ready && m(k)) || !this.pending.some(m) && this.missingBytes(h, c, Math.min(this.segmentLength, this.length - c)) ? null : c;
  }
  /**
   * Purkaa seuraavan palan ennen istunnon aloitusta, jolloin molemmat ajastetaan samalla kierroksella ja saumat
   * pysyvät palarajoilla. Ensimmäisen palan paikka varataan odotuksen ajaksi, jottei seuraavan palan purku käytä
   * sitä. Palauttaa false, jos istunto vaihtui odotuksen aikana.
   */
  async prepareNext(i, o, u, c) {
    const h = this.now();
    o.users++;
    try {
      await this.obtain(c);
    } finally {
      o.users = Math.max(0, o.users - 1);
    }
    return this.record("esivalmistelu", { kohta: u / this.rate, seuraava: c / this.rate, kesto: Math.round(this.now() - h) }), this.session === i;
  }
  /**
   * Tarvitaanko tuore kello ennen ajastusta: istunnon ensimmäinen pala (tuore aloitus, L5.2), suoran kellon myöhästynyt
   * pala (L5.2) tai #225 / L5.3: muun kellon jatkopala lähellä saumaa, jos tuoretta havaintoa ei ole. Silloin päätös
   * myöhästymisestä tehdään vasta, kun kello on juuri päivittynyt (vanhentunut tilannekuva näyttäisi ennakkoa, jota ei ole).
   */
  needsFreshClock(i) {
    if (i.nextFrame === null) return !0;
    const o = this.context.sampleRate, u = i.nextFrame - Math.ceil(this.context.currentTime * o);
    return this.clockKind === "suora" ? u < this.lateLimit() : u >= Math.max(ey * o, 2 * this.lateLimit()) ? !1 : !this.freshNow();
  }
  /** Onko viimeisin tuoreen kellon havainto yhä voimassa (kello ei ole muuttunut, havainnosta ≤ FRESH_VALID_MS). */
  freshNow() {
    const i = this.fresh;
    return i !== null && this.context.currentTime === i.clock && this.now() - i.wall <= ty;
  }
  /**
   * #225 / L5.3: kuinka monta kehystä renderöinti voi olla kontekstin kellon lukeman edellä. Pala, jonka ennakko on
   * tätä pienempi, ajastetaan tuoreena aloituksena (ilmoitettu alivuoto). Ks. SNAPSHOT_STEPS.
   */
  lateLimit() {
    if (this.clockKind === "suora") return Math.max(Rh, (this.clockBurst ?? Ti) + 2 * Ti);
    const i = this.context.sampleRate, o = this.fresh, u = o !== null && this.context.currentTime === o.clock, c = u && o.step > 0 ? o.step : ry, h = u ? (o.gap + Math.max(0, this.now() - o.wall)) / 1e3 : es / 1e3;
    return Rh + Math.ceil((qk * c + h) * i);
  }
  setClockKind(i, o, u) {
    this.clockKind = i, this.clockBurst = u, this.record("kello", { laji: i, ms: Math.round(o * 10) / 10, ...u !== null ? { purske: u } : {} });
  }
  /**
   * #225 / L5.3: mittaa kerran soittimen elinaikana, muuttuuko kontekstin kello saman tehtävän aikana (suora) vai vain
   * tehtävien välissä (tilannekuva). Ajetaan ensimmäisessä tuoreessa aloituksessa heti, kun kellon on todettu etenevän
   * tehtävien välissä (freshClock), ennen ensimmäistäkään ajastusta: lajia ei tarvitse arvata ensimmäisille saumoille
   * (sovellusvaihdon tai versionvaihdon uusi soitin). Kesto: suora kello noin kaksi purskeväliä (Linux-Chromium
   * ≤ 25 ms), tilannekuva CLOCK_PROBE_MS. Keskeytetyssä kontekstissa koetta ei tehdä (laji jää tuntemattomaksi).
   */
  probeClock() {
    const i = this.context.state;
    if (i !== void 0 && i !== "running") return;
    const o = this.context.sampleRate, u = this.now(), c = this.context.currentTime;
    if (this.spinUntilChange(c, u, Dl) !== null) {
      let h = Math.round((this.settle(u) - c) * o);
      for (let f = 1; f < iy; f++) {
        const m = this.context.currentTime;
        if (this.spinUntilChange(m, u, 3 * Dl) === null) break;
        h = Math.max(h, Math.round((this.settle(u) - m) * o));
      }
      this.setClockKind("suora", this.now() - u, Math.min(Lh, Math.max(Ti, h)));
      return;
    }
    this.setClockKind("tilannekuva", this.now() - u, null);
  }
  /** Lukee kelloa synkronisesti, kunnes se poikkeaa arvosta clock (palauttaa uuden arvon) tai aika (ms kokeen alusta) loppuu. */
  spinUntilChange(i, o, u) {
    for (let c = 0; c < 1e7 && this.now() - o < u; c++) {
      const h = this.context.currentTime;
      if (h !== i) return h;
    }
    return null;
  }
  /** Lukee kelloa, kunnes se on pysynyt paikallaan BURST_GAP_MS (purske päättyi); palauttaa arvon. */
  settle(i) {
    let o = this.context.currentTime, u = this.now();
    for (let c = 0; c < 1e7; c++) {
      const h = this.context.currentTime, f = this.now();
      if (h !== o)
        o = h, u = f;
      else if (f - u >= ny) break;
      if (f - i >= 4 * Dl) break;
    }
    return o;
  }
  /**
   * #225 / L5.2: odottaa, kunnes kontekstin kello päivittyy (enintään FRESH_CLOCK_MAX_MS), jolloin pääsäikeen kello on
   * tuore juuri ajastushetkellä. Palauttaa havaitun päivitysvälin sekunteina (0, jos kello ei päivittynyt; enintään
   * FRESH_CLOCK_MAX_MS) tai null, jos istunto vaihtui. Väli lisätään aloituksen ennakkoon: äänigraafi voi renderöidä
   * enintään yhden päivitysvälin pääsäikeen kellon edellä (Chromium 128 kehystä ≈ 3 ms, Firefox Linux-CI:ssä 2688).
   */
  async freshClock(i) {
    const o = await this.waitClockChange(i);
    return o === null ? null : o > 0 && this.clockKind === null && this.clockProbeEnabled && (this.probeClock(), this.clockKind === "tilannekuva") ? this.waitClockChange(i).then((u) => u === null ? null : Math.min(es / 1e3, u)) : Math.min(es / 1e3, o);
  }
  /** Odottaa kontekstin kellon päivitystä (enintään FRESH_CLOCK_MAX_MS) ja kirjaa havainnon; palauttaa harppauksen (s). */
  async waitClockChange(i) {
    const o = this.context.currentTime, u = this.now();
    let c = u;
    for (let m = 0; m < 100 && this.context.currentTime === o && this.now() - u < es; m++)
      if (c = this.now(), await this.yieldTask(), this.session !== i) return null;
    if (this.session !== i) return null;
    const h = this.now(), f = Math.max(0, this.context.currentTime - o);
    return this.fresh = { clock: this.context.currentTime, wall: h, gap: f > 0 ? h - c : h - u, step: f }, f;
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
  schedule(i, o, u, c = 0, h = 0) {
    const f = this.context.sampleRate, m = u - o.start, k = o.length - m, S = Math.round(k * f / this.rate);
    let v = this.createSources(o);
    const g = this.context.currentTime, x = this.lateLimit(), C = this.clockKind === "suora" ? { purske: this.clockBurst } : {}, P = (J) => Math.ceil((J + c + Math.max($k + h, x / f)) * f);
    let w = i.nextFrame ?? P(g), E = i.nextFrame === null;
    const D = i.afterByteWait === !0;
    i.afterByteWait = !1, i.nextFrame !== null && i.nextFrame < Math.ceil(g * f) + x && (this.underrun(i.nextFrame, g, x, c + h, { verkko: D, ...C }), w = P(g), E = !0);
    let b = 0;
    const z = this.startSources(v, w, S, m, E ? 0 : x);
    if (this.learnBurst(g), z !== null) {
      const J = w - Math.ceil(this.context.currentTime * f);
      this.discardSources(v);
      const F = this.context.currentTime, R = z > 0 ? Math.max(0, Math.ceil(F * f) + Ti - w) : 0;
      b = Math.min(k - this.grid, Math.ceil(R * this.rate / f / this.grid) * this.grid), this.underrun(w, F, x, c + h, { verkko: D, ...C, kilpailu: !0, raita: z, tarkistusEnnakko: J, ohitettu: b }), w = P(this.context.currentTime), v = this.createSources(o), this.startSources(v, w, Math.round((k - b) * f / this.rate), m + b, 0);
    }
    const B = w / f, V = { slot: o, frame: w, timelineStart: u + b, length: k - b, sources: v, done: !1 };
    o.users++, v[0].onended = () => this.finished(i, V), i.items.push(V), i.items.length === 1 ? this.record("soitto", { when: B, offset: u / this.rate, contextTime: this.context.currentTime, kellonViive: Math.round((c + h) * 1e3) }) : this.record("pala-ajastettu", { when: B, offset: u / this.rate, pituus: k / this.rate }), i.nextFrame = w + Math.round((k - b) * f / this.rate), i.nextTimeline = u + k;
  }
  /**
   * #225 / L5.3: suora kello eteni ajastuksen aikana (kellon luvusta start()-kutsujen jälkeen) enemmän kuin mitattu
   * purske: arvio nostetaan havaittuun (renderöintijaksoon pyöristettynä, enintään MAX_BURST). Raja pysyy mitattuna,
   * vaikka kokeen purskeet olisivat olleet tavallista pienempiä.
   */
  learnBurst(i) {
    if (this.clockKind !== "suora" || this.clockBurst === null) return;
    const o = Math.ceil(Math.round((this.context.currentTime - i) * this.context.sampleRate) / Ti) * Ti;
    o <= this.clockBurst || (this.clockBurst = Math.min(Lh, o), this.record("purske", { purske: this.clockBurst }));
  }
  /** Kirjaa alivuodon diagnostiikkaan (kaikki alivuodot) ja ilmoittaa käyttöliittymälle (onUnderrun). */
  underrun(i, o, u, c, h) {
    const f = this.context.sampleRate, m = Math.round((o * f - i) / f * 1e3);
    this.record("alivuoto", {
      myohassa: m,
      kellonViive: Math.round(c * 1e3),
      ennakko: i - Math.ceil(o * f),
      kello: this.clockKind ?? "tuntematon",
      ...h,
      raja: u
    }), this.onUnderrun?.({ myohassa: m, verkko: h.verkko, kilpailu: h.kilpailu === !0 });
  }
  createSources(i) {
    return Mt.map((o) => {
      const u = this.context.createBufferSource();
      return u.buffer = i.buffers[o], u.connect(this.inputs[o]), u;
    });
  }
  /**
   * Käynnistää raidat kehyksestä frame. guard > 0: ennen jokaista start()-kutsua tarkistetaan, että kello on yhä
   * vähintään guard kehystä palan alun edellä; muuten palautetaan raidan indeksi, jota ei käynnistetty (null: kaikki).
   */
  startSources(i, o, u, c, h) {
    const f = this.context.sampleRate;
    for (const [m, k] of i.entries()) {
      if (h > 0 && o - Math.ceil(this.context.currentTime * f) < h) return m;
      k.start(o / f, c / this.rate), k.stop((o + u) / f);
    }
    return null;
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
const oy = 250, ly = 1e3, Tf = 0.5, uy = 2e3, cy = 4e3;
class dy {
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
  status(i = oy) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const c = this.samples[u], h = o.wall - c.wall;
      if (h < i) continue;
      return (o.context - c.context) * 1e3 < Tf * h ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function nu(r, i, o) {
  return new Promise((u, c) => {
    const h = setTimeout(() => c(new Error(`${o}: aikaraja ${i} ms`)), i);
    r.then((f) => {
      clearTimeout(h), u(f);
    }, (f) => {
      clearTimeout(h), c(f);
    });
  });
}
async function hy(r, i = cy) {
  try {
    await nu(r.resume(), i, "resume");
  } catch {
  }
}
async function fy(r, i = uy) {
  try {
    return r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof r.suspend == "function" && r.state === "running" && await nu(r.suspend(), i, "suspend"), r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await nu(r.resume(), i, "resume"), r.state !== "running" ? { ok: !1, reason: `tila ${r.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", c = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${c}` : c };
  }
}
async function my(r, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (c) => new Promise((h) => setTimeout(h, c))
} = {}) {
  const c = r(), h = o();
  await u(i);
  const f = (r() - c) * 1e3, m = o() - h;
  return f >= Tf * Math.max(i, m);
}
const py = 2e3, zl = { visible: !1, text: "", percent: null, announce: "" };
function vy(r) {
  return r.complete ? 100 : r.total ? Math.min(99, Math.floor(r.received / r.total * 100)) : null;
}
class ky {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), zl;
    if (!i.complete) {
      this.doneUntil = 0;
      const c = vy(i);
      if (c === null && o === "ladataan") return zl;
      this.sawIncomplete = !0;
      const h = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, c === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: h } : { visible: !0, text: `Ladattu ${c} %`, percent: c, announce: h };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + py, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : zl;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const yy = { visible: !1, text: "", percent: null, announce: "" }, gy = 1e3;
function xy({ read: r, state: i }) {
  const o = _.useRef(new ky()), [u, c] = _.useState(yy), h = _.useRef(r);
  h.current = r, _.useEffect(() => {
    const m = setInterval(() => {
      const k = h.current(), S = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      c((v) => v.visible === S.visible && v.text === S.text && v.percent === S.percent && (S.announce === "" || v.announce === S.announce) && (S.visible || v.announce === "") ? v : { ...S, announce: S.visible ? S.announce || v.announce : "" });
    }, gy);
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
const jy = _.memo(xy, (r, i) => r.state === i.state), mu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), Sy = mu.get("soitin") === "vanha", rn = !Sy, _f = rn && typeof navigator < "u" && navigator.webdriver === !0, wy = _f && mu.get("naytetaajuus") === "44100" ? 44100 : 48e3, Ey = 250, Ny = 3, Cy = 2e4, My = 6e3, Ty = rn && mu.get("lataus") !== "koko";
function _y() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const by = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let bf = null;
function Py() {
  return xk(new URLSearchParams(location.search).get("kappale")) ?? bf ?? gk;
}
function Ay(r) {
  bf = r;
  const i = new URL(location.href);
  Sf(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", jk(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const Ry = {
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
}, Fh = 1e-3;
function Dh(r, i) {
  try {
    r.currentTime = i;
  } catch {
  }
}
function Bh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Ly({ onBack: r }) {
  const i = _.useRef(null), o = _.useRef(null), u = _.useRef(null), c = _.useRef(0), h = _.useRef(new cf()), f = _.useRef(null), m = _.useRef(null), k = _.useRef(0), S = _.useRef(new dy()), v = _.useRef(!1), g = _.useRef(!1), x = _.useRef(!1), [C, P] = _.useState(""), [w, E] = _.useState(!1), [D, b] = _.useState("tyhja"), [z, B] = _.useState(!1), [V, J] = _.useState(""), F = _.useRef([]), R = _.useRef(null);
  _.useEffect(() => () => {
    R.current !== null && clearTimeout(R.current);
  }, []);
  const [K, Z] = _.useState(Py), re = Ry[K], [Ee, W] = _.useState(!1), [oe, U] = _.useState(!0), [le, de] = _.useState(!0), [G, ue] = _.useState(!1), [ee, M] = _.useState(!1), [j, te] = _.useState(!1), [fe, Me] = _.useState(dv), [H] = _.useState(() => Nv()), me = _.useRef(null), [Te, De] = _.useState(""), [ie, ce] = _.useState(0), [ae, ge] = _.useState(0), [be, se] = _.useState("");
  function ve(A = !1, Q, he) {
    const ke = i.current;
    if (ke)
      for (const Le of [o.current, u.current])
        Le && (!Q || Le === Q) && h.current.align(ke, Le, A, void 0, he);
  }
  function xe() {
    return [
      ["backing", i.current, !0],
      ["guitar", o.current, oe],
      ["vocals", u.current, le]
    ];
  }
  function _e(A = fe, Q) {
    if (rn) {
      const he = m.current?.player;
      if (he) for (const [ke, , Le] of xe()) he.setLevel(ke, Ml(ke, A, Q?.[ke] ?? Le));
      return;
    }
    for (const [he, ke, Le] of xe()) {
      if (!ke) continue;
      const Ue = Ml(he, A, Q?.[he] ?? Le);
      if (H === "webaudio" && me.current?.routed(ke))
        me.current.setLevel(ke, Ue);
      else
        try {
          ke.volume = Ml(he, A);
        } catch {
        }
    }
  }
  function Re(A) {
    Me(A), hv(A), _e(A);
  }
  function $e() {
    if (rn) {
      const A = m.current?.player;
      A?.playing && ce(A.pause());
    }
    c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), W(!1);
  }
  function Ge(A) {
    if (A !== K) {
      rn && (k.current++, m.current?.player.release()), f.current = null, $e();
      for (const Q of [i.current, o.current, u.current])
        if (Q)
          try {
            Q.currentTime = 0;
          } catch {
          }
      ce(0), ge(0), se(""), E(!1), P(""), Z(A), Ay(A);
    }
  }
  function Ie(A) {
    if (rn) {
      const ke = m.current?.player, Le = Math.max(0, Math.min(A, ae > 0 ? ae : A));
      ce(Le), ke?.state === "valmis" ? (f.current = null, ke.seek(Le)) : f.current = Le;
      return;
    }
    const Q = i.current;
    if (!Q || !Number.isFinite(A)) return;
    const he = Math.max(0, Math.min(A, Number.isFinite(Q.duration) ? Q.duration : A));
    f.current = he, ce(he), Dh(Q, he);
  }
  function Qe(A) {
    const Q = f.current;
    if (Q === null || A !== i.current || A.seeking) return;
    const he = Number.isFinite(A.duration) ? Math.min(Q, A.duration) : Q;
    if (he !== Q && (f.current = he, ce(he)), Math.abs(A.currentTime - he) < Fh) return;
    const ke = A.seekable;
    for (let Le = 0; Le < ke.length; Le++)
      if (ke.start(Le) <= he && he <= ke.end(Le)) {
        Dh(A, he);
        return;
      }
  }
  function at(A) {
    if (A !== i.current) return;
    const Q = f.current;
    if (Q === null)
      ce(A.currentTime);
    else if (A.readyState >= 1 && !A.seeking && Math.abs(A.currentTime - Q) < Fh) {
      f.current = null, ve(!0);
      return;
    }
    A.paused || ve();
  }
  function Ot() {
    if (m.current) return m.current;
    try {
      const A = Fk({ sampleRate: wy }), Q = new Bl(A, { progressive: Ty });
      return Q.onStateChange = b, Q.onWaitingChange = B, Q.onUnderrun = ({ myohassa: he, verkko: ke }) => {
        const Le = performance.now();
        F.current = [...F.current.filter((Je) => Le - Je < Cy), Le], !(!(F.current.length >= Ny) && (ke || he < Ey)) && (J(ke ? "Yhteys on hidas: toisto pysähtyy hetkittäin, kun kappaletta ladataan." : "Toisto katkesi hetkeksi, koska laite ei ehtinyt valmistella ääntä ajoissa."), R.current !== null && clearTimeout(R.current), R.current = setTimeout(() => {
          R.current = null, J("");
        }, My));
      }, Q.onError = (he) => {
        const ke = Q.position();
        f.current = ke, W(!1), ce(ke), se(`Toisto keskeytyi (${he}). Paina Soita uudelleen.`);
      }, Q.onEnded = () => {
        W(!1), ce(Q.duration);
      }, A.onstatechange = () => {
        A.state === "interrupted" && (x.current = !0), A.state !== "running" && Q.playing && (ce(Q.pause()), W(!1));
      }, S.current.reset(), v.current = !1, m.current = { context: A, player: Q }, x.current = !1, _e(), Q.setLoop(G), _f && (window.__kappaleD1 = { context: A, player: Q }), m.current;
    } catch (A) {
      return se("Web Audio ei ole käytettävissä tässä selaimessa. " + (A instanceof Error ? A.message : "")), E(!0), null;
    }
  }
  function it() {
    k.current++;
    const A = m.current;
    m.current = null, A && (A.context.onstatechange = null, A.player.dispose(), A.context.close().catch(() => {
    })), S.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function ze(A, Q) {
    g.current = !0, P("Palautetaan ääntä…");
    try {
      const he = await fy(A), ke = he.ok && await my(() => A.currentTime);
      if (Q !== k.current) return !1;
      if (S.current.reset(), ke)
        return v.current = !1, !0;
      if (he.reason?.startsWith("NotAllowedError"))
        return se("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const Le = f.current ?? m.current?.player.position() ?? 0;
      return it(), f.current = Le, ce(Le), b("tyhja"), se("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, P("");
    }
  }
  function rt() {
    const A = m.current?.player, Q = f.current ?? (A?.state === "valmis" ? A.position() : ie);
    it(), f.current = Q > 0 ? Q : null, ce(Q), b("tyhja");
  }
  async function Tt() {
    if (g.current) return;
    P("");
    const A = m.current?.player;
    if (A && (A.state === "ladataan" || A.state === "puretaan")) {
      k.current++, A.cancel();
      return;
    }
    x.current && m.current && !Ee && rt();
    const Q = Ot();
    if (!Q) return;
    const { context: he, player: ke } = Q;
    if (Ee) {
      ce(ke.pause()), W(!1);
      return;
    }
    const Le = he.state === "running" ? Promise.resolve() : hy(he);
    se(""), E(!1);
    const Ue = ++k.current;
    if (ke.state !== "valmis") {
      const xt = await ke.load({ backing: re.backing, guitar: re.guitar, vocals: re.vocals });
      if (Ue !== k.current) return;
      if (xt === "virhe") {
        const ht = ke instanceof Bl ? ke.errorKind : "lataus", an = ht === "kalibrointi" || ht === "naytetaajuus";
        se(an ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ke.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), E(an);
        return;
      }
      if (xt !== "valmis") return;
      ge(ke.duration);
    }
    if (await Le, Ue !== k.current) return;
    if (x.current) {
      P("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (he.state !== "running") {
      se(`Ääni ei käynnistynyt (Web Audio: ${he.state}). Paina Soita uudelleen.`);
      return;
    }
    if (v.current || S.current.status() === "stalled") {
      if (!await ze(he, Ue) || Ue !== k.current) return;
      if (x.current) {
        P("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
        return;
      }
    }
    f.current !== null && (ke.seek(f.current), f.current = null);
    let Je = ke.position();
    if (Je >= ke.duration - 0.05 && (Je = 0), !ke.play(Je)) {
      se("Toisto epäonnistui. Paina Soita uudelleen.");
      return;
    }
    ce(Je), W(!0);
  }
  async function Bt() {
    if (rn) {
      await Tt();
      return;
    }
    const A = i.current, Q = o.current, he = u.current;
    if (!A || !Q || !he) return;
    if (Ee) {
      $e();
      return;
    }
    se("");
    const ke = f.current ?? A.currentTime;
    if (Number.isFinite(A.duration) && ke >= A.duration - 0.05 && Ie(0), Qe(A), H === "webaudio") {
      const Je = me.current ??= new Tv(), xt = Je.unlock() && [A, Q, he].map((ht) => Je.route(ht)).every(Boolean);
      De(xt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Je.lastError);
    }
    _e(), Q.muted = !oe, he.muted = !le, ve(!0, void 0, mv);
    const Le = ++c.current;
    oe || Q.pause(), le || he.pause();
    const Ue = [A, ...oe ? [Q] : [], ...le ? [he] : []];
    if (!uf(Ue)) {
      vv(Ue);
      const Je = await kv(Ue, pv, () => Le !== c.current);
      if (Je === "ohitettu" || Le !== c.current) return;
      if (Je === "virhe") {
        $e(), se("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (h.current.hold(performance.now() + ah), await Promise.all(Ue.map((Je) => Je.play())), Le !== c.current) return;
      if (h.current.hold(performance.now() + ah), ve(), W(!0), H === "webaudio" && me.current?.routed(A)) {
        const Je = me.current;
        setTimeout(() => {
          Le === c.current && Je.state !== "running" && se(`Ääni ei käynnistynyt (Web Audio: ${Je.state}). Pysäytä ja soita uudelleen.${Je.lastError ? " " + Je.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (Le !== c.current) return;
      $e(), se("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function _t(A, Q, he) {
    if (!A) return;
    if (A.muted = !Q, !Q) {
      A.pause();
      return;
    }
    !i.current || !Ee || (ve(!0, A), A.play().catch(() => se(he + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function Ve(A) {
    U(A), _e(fe, { guitar: A }), _t(o.current, A, "Kitararaita");
  }
  function Ye(A) {
    de(A), _e(fe, { vocals: A }), _t(u.current, A, "Lauluraita");
  }
  return _.useEffect(() => {
    const A = () => {
      document.hidden && $e();
    };
    return document.addEventListener("visibilitychange", A), () => {
      document.removeEventListener("visibilitychange", A), c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), me.current?.close(), it();
    };
  }, []), _.useEffect(() => {
    if (!rn) return;
    const A = S.current, Q = () => {
      A.reset(), document.hidden && m.current && (x.current = !0);
    };
    document.addEventListener("visibilitychange", Q);
    const he = by(), ke = () => {
      he?.state === "interrupted" && m.current && (x.current = !0);
    };
    he?.addEventListener?.("statechange", ke);
    const Le = setInterval(() => {
      const Ue = m.current;
      if (!Ue || document.hidden || Ue.context.state !== "running" || g.current) {
        A.reset();
        return;
      }
      A.sample(Ue.context.currentTime, performance.now()), !(!Ue.player.playing || A.status(ly) !== "stalled") && (v.current = !0, ce(Ue.player.pause()), W(!1), se("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(Le), document.removeEventListener("visibilitychange", Q), he?.removeEventListener?.("statechange", ke);
    };
  }, []), _.useEffect(() => {
    _e();
  }, [K]), _.useEffect(() => {
    m.current?.player.setLoop(G);
  }, [G]), _.useEffect(() => {
    if (!rn || !Ee) return;
    let A = 0, Q = "", he = 0;
    const ke = () => {
      const Le = m.current?.player;
      if (Le?.playing) {
        const Ue = Le.audiblePosition(), Je = fu(Ue, K), xt = `${Je.sectionIndex}:${Je.barIndex}:${Je.beat}`, ht = performance.now();
        (xt !== Q || ht - he > 250) && (Q = xt, he = ht, ce(Ue));
      }
      A = requestAnimationFrame(ke);
    };
    return A = requestAnimationFrame(ke), () => cancelAnimationFrame(A);
  }, [Ee, K]), /* @__PURE__ */ a.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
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
          value: K,
          onChange: (A) => Ge(A.target.value),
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
          re.label,
          " · ",
          re.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          Bt();
        }, children: Ee ? "■ Tauko" : D === "ladataan" || D === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: ae > 0 ? ae : 1,
            step: 0.1,
            value: Math.min(ie, ae > 0 ? ae : 1),
            disabled: ae <= 0,
            onChange: (A) => Ie(Number(A.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          Bh(ie),
          " / ",
          Bh(ae)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: oe,
              onChange: (A) => Ve(A.target.checked)
            }
          ),
          " Kitara kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: le,
              onChange: (A) => Ye(A.target.checked)
            }
          ),
          " Laulu kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: G,
              onChange: (A) => ue(A.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": H, children: [
          /* @__PURE__ */ a.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ a.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            fe > 0 && /* @__PURE__ */ a.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            fe > 50 && /* @__PURE__ */ a.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: fe,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": fe + " %",
              onChange: (A) => Re(Number(A.target.value))
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-hidden": "true", children: [
            fe,
            " %"
          ] })
        ] })
      ] }),
      Te && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: Te }),
      /* @__PURE__ */ a.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ a.jsxs("a", { href: re.download, download: re.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ a.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ a.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          re.label,
          ", koko kappale · ",
          re.downloadSize
        ] })
      ] }),
      be && /* @__PURE__ */ a.jsxs("p", { className: "backing-error", role: "alert", children: [
        be,
        w && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          " ",
          /* @__PURE__ */ a.jsx("a", { href: _y(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      C && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: C }),
      rn && z && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      rn && V && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-interruption", role: "status", children: V }),
      rn && /* @__PURE__ */ a.jsx(jy, { state: D, read: () => {
        const A = m.current?.player;
        return A instanceof Bl ? { status: A.downloadStatus, state: A.state } : null;
      } }),
      !rn && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: i,
            src: re.backing,
            preload: "metadata",
            loop: G,
            onLoadedMetadata: (A) => {
              A.currentTarget === i.current && (ge(A.currentTarget.duration), Qe(A.currentTarget));
            },
            onProgress: (A) => Qe(A.currentTarget),
            onCanPlay: (A) => Qe(A.currentTarget),
            onTimeUpdate: (A) => at(A.currentTarget),
            onEnded: (A) => {
              A.currentTarget !== i.current || A.currentTarget.loop || (f.current = null, o.current?.pause(), u.current?.pause(), W(!1), ce(A.currentTarget.duration));
            },
            onPause: (A) => {
              A.currentTarget === i.current && W(!1);
            },
            onError: () => se(re.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          K + "-backing"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: o,
            src: re.guitar,
            preload: "metadata",
            muted: !oe,
            loop: G,
            onLoadedMetadata: () => {
              i.current?.paused && ve(!0);
            },
            onError: () => se(re.label + ": kitararaita puuttuu tai ei lataudu.")
          },
          K + "-guitar"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: u,
            src: re.vocals,
            preload: "metadata",
            muted: !le,
            loop: G,
            onLoadedMetadata: () => {
              i.current?.paused && ve(!0);
            },
            onError: () => se(re.label + ": lauluraita puuttuu tai ei lataudu.")
          },
          K + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: ee, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (A) => {
        A.preventDefault(), M((Q) => !Q);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(Pk, { version: K, position: ie, loop: G, onSeek: Ie })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: j, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (A) => {
        A.preventDefault(), te((Q) => !Q);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(Ok, { open: j })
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
}, Aa = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), Pf = (r) => {
  const i = Math.round(r);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, ru = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function Oy(r, i, o, u) {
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
function Af({ frame: r, threshold: i }) {
  const o = r?.rms ?? 0, u = dr(o), c = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${c}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${Aa(Math.max(-60, u), 0)} desibeliä${o >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${dh(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${dh(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function $y({ mic: r, frame: i, heard: o, s: u, now: c }) {
  const h = mf(r.phase, i), f = o && c - o.at < 1500 ? o : null, m = h === "pitch" || h === "untuned" || f ? f ? `Kuulen: ${Fe(f.midi, u.flats, !0)} · ${Pf(f.cents)} senttiä${f.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : h === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : h === "silent" ? "Kuuntelen… soita sävel" : iu[h];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${h}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ a.jsx(Af, { frame: i, threshold: u.minRms })
  ] });
}
function Iy({ mic: r, frame: i, heard: o, accepted: u, now: c, s: h, change: f, devices: m, locked: k, calibrating: S, calibration: v, onTest: g, onStop: x, onCalibrate: C }) {
  const P = _.useId(), w = mf(r.phase, i), E = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", D = r.phase === "on", b = o && c - o.at < 1500 ? o : null, z = b && (w === "pitch" || w === "untuned"), B = D && (i?.peak ?? 0) >= 0.98, V = r.phase === "error" ? [] : Oy(w, h, r.info, B), J = !h.device || m.some((R) => R.deviceId === h.device), F = (R, K) => f({ ...h, [R]: K });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${P}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${P}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: h.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${w}`, "data-testid": "mic-state", "data-reading": w, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : iu[w],
      w === "pitch" && b ? ` ${Fe(b.midi, h.flats, !0)}.` : ""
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
          /* @__PURE__ */ a.jsx(Af, { frame: i, threshold: h.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Aa(Math.max(-60, dr(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: z ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: b ? Fe(b.midi, h.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: z ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: b ? `${Aa(b.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: z ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: b ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          Pf(b.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${b.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, b.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: z ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: b ? `${Math.round(b.clarity * 100)} %` : i?.clarity !== void 0 && w === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(h.clarity * 100)} %` : "–" })
      ] })
    ] }),
    D && u && c - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Fe(u.midi, h.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    V.length > 0 && D && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: V.map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) }),
    r.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      E ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: x, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: h.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      E && D && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: S, onClick: C, children: S ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && r.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${P}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${P}-device`, value: h.device, onChange: (R) => F("device", R.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !J && /* @__PURE__ */ a.jsx("option", { value: h.device, children: "Aiemmin valittu laite" }),
              m.map((R, K) => /* @__PURE__ */ a.jsx("option", { value: R.deviceId, children: R.label || `Äänitulo ${K + 1}` }, R.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${P}-rms`, children: [
              "Äänikynnys · ",
              Aa(dr(h.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${P}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: h.minRms, onChange: (R) => F("minRms", Number(R.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${P}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(h.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${P}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: h.clarity, onChange: (R) => F("clarity", Number(R.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${P}-stability`, children: [
              "Vakaa sävel vähintään · ",
              h.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${P}-stability`, type: "range", min: "120", max: "800", step: "20", value: h.stability, onChange: (R) => F("stability", Number(R.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${P}-cents`, children: [
              "Vireen toleranssi · ±",
              h.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${P}-cents`, type: "range", min: "10", max: "45", step: "1", value: h.cents, onChange: (R) => F("cents", Number(R.target.value)) })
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
const Fy = (r) => r.mode === "scale" ? Be.scaleNotes(Be.SCALES[r.scale]) : _i[r.mode === "caged" ? "maj" : r.chord].tones, zh = (r, i) => Fy(r).find(([o]) => o === i)?.[1], Rf = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Dy = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function By(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function zy(r, i, o, u, c) {
  return i.choices === "degree" ? `Oikein! ${ss(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : Rf(r) ? `Oikein! ${i.degree}. aste on ${ss(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${Fe(i.reference, r.flats, !0)} → ${i.name} on ${as[i.interval]} ${Dy(i)}.` : r.mode === "notes" ? o === "board" && c ? `Oikein! ${Fe(c.midi, r.flats)} on ${Uh[c.string]}: ${bi(c.fret)}.` : `Oikein! Soitit sävelen ${Fe(u, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Vy(r, i, o, u, c) {
  if (o === "note") return `Ei ${Fe(u, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${zh(r, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const h = qe(c.midi) === qe(i.midi);
  if (r.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${sn[c.string]}-kieli. Etsi sävel ${ou[i.position.string]}.` : h ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${Fe(c.midi, r.flats)}. Etsi ${i.name}.`;
  if (Rf(r)) {
    const f = qe(c.midi - r.root), m = zh(r, f), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? h && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : h ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${ss(r.root, f, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${Fe(c.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return h ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Fe(c.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Ky(r, i, o) {
  const u = Fe(o, r.flats, !0);
  return qe(o) === qe(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function Lf(r, i = !1) {
  const o = r.split(":"), u = (f) => Number(o[f]), c = (...f) => f.every((m) => Number.isInteger(u(m))), h = (f, m) => sn[f] ? `${sn[f]}-kieli, ${bi(m)}` : null;
  switch (o[0]) {
    case "notes":
      return c(1, 2) ? h(u(1), u(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${Fe(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && c(1) ? `Kuule ja toista: ${Fe(u(1), i, !0)}` : c(1, 2) && h(u(1), u(2)) ? `Kuule ja toista: ${h(u(1), u(2))}` : null;
    case "interval":
      return c(1) && as[u(1)] ? `${as[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const f = o[2];
      if (!c(1, 3) || !_i[f]) return null;
      const m = _i[f].tones.find(([k]) => k === u(3))?.[1];
      return m ? `${Hh(u(1), f)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const f = Be.SCALES[o[2]];
      if (!c(1) || !f) return null;
      const m = `${ui(u(1))}-${f.name}`;
      if (o.length === 5 && c(3)) {
        const k = Be.scaleNotes(f).find(([S]) => S === u(3))?.[1];
        return k ? `${m}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && h(u(3), u(4)) ? `${m}: ${h(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const f = `${ui(u(1))}-duuri, ${o[2]}-muoto`;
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
function Vh(r) {
  return Object.entries(r).flatMap(([i, o]) => {
    const [u, c, h, ...f] = i.split(":");
    return !f.length || !["solo", "guided"].includes(h) ? [] : [{ key: i, input: u, check: c, guided: h === "guided", item: f.join(":"), mode: f[0], stat: o }];
  });
}
const su = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Uy = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Hy(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${ar(r.mode)}${r.hints ? ` · ${Ia[r.hints].title}` : ""} · ${i} · keskimäärin ${su(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function Wy({ store: r, s: i, locked: o, changed: u }) {
  const [c, h] = _.useState(""), f = _.useRef(null), { recent: m, sessions: k, stats: S } = r.data, v = Pi(i), g = Gh(i), x = [...new Set(m.map((b) => b.mode))].map((b) => {
    const z = m.filter((B) => B.mode === b);
    return { mode: b, ...Wl(z), last: Math.max(...z.map((B) => B.at)) };
  }).sort((b, z) => z.last - b.last), C = Vh(S).filter((b) => !b.guided && b.mode === i.mode && b.input === v && b.check === g && b.stat.attempts >= 3).map((b) => ({ ...b, score: lu(b.stat), text: Lf(b.item, i.flats) })).filter((b) => b.text && b.score < 0.8).sort((b, z) => b.score - z.score).slice(0, 5), P = Vh(S).reduce((b, z) => b + z.stat.attempts, 0);
  function w() {
    const b = new Blob([JSON.stringify(r.data, null, 2)], { type: "application/json" }), z = URL.createObjectURL(b), B = document.createElement("a");
    B.href = z, B.download = "musiikin-kartta-harjoittelu.json", B.click(), setTimeout(() => URL.revokeObjectURL(z), 1e3);
  }
  async function E(b) {
    if (b)
      try {
        const z = await b.text();
        if (P && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        r.restore(z), h("Varmuuskopio palautettu."), u();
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
    P === 0 ? /* @__PURE__ */ a.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        P,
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
        /* @__PURE__ */ a.jsx("tbody", { children: x.map((b) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: ar(b.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: b.count }),
          /* @__PURE__ */ a.jsx("td", { children: b.solo ? `${b.soloFirst}/${b.solo} · ${Math.round(b.soloFirst / b.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: b.guided }),
          /* @__PURE__ */ a.jsx("td", { children: su(b.ms / b.count) })
        ] }, b.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    C.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        ar(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: C.map((b) => /* @__PURE__ */ a.jsxs("li", { children: [
        b.text,
        " · viime aikoina ",
        Math.round(os(b.stat) * 100),
        " % heti oikein · ",
        su(ls(b.stat))
      ] }, b.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: P ? `Harjoituksessa ${ar(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Uy[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(Yp, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: S, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      k.length ? /* @__PURE__ */ a.jsx("ul", { children: k.slice(-10).reverse().map((b) => /* @__PURE__ */ a.jsx("li", { children: Hy(b) }, b.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Tulokset ovat vain tämän selaimen muistissa. Lataa varmuuskopio, jos haluat siirtää ne toiseen selaimeen tai säilyttää ne selaintietojen tyhjennyksen yli." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: w, children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => f.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: f, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (b) => {
          E(b.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !P, onClick: D, children: "Poista harjoitustulokset" })
      ] }),
      c && /* @__PURE__ */ a.jsx("p", { role: "status", children: c })
    ] }),
    r.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: r.warning })
  ] });
}
function Gy() {
  try {
    return new Zd(localStorage);
  } catch {
    return new Zd();
  }
}
const Kh = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), Qy = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Yy = [0, 2, 4, 5, 7, 9, 11];
function Jy(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Xy() {
  const [r] = _.useState(Gy), [i, o] = _.useState(() => $p(location.search, r.data.settings)), [, u] = _.useReducer((O) => O + 1, 0), c = _.useRef(null), h = _.useRef(new Yv()), f = _.useRef(new ds()), m = _.useRef(0), k = _.useRef(), S = _.useRef(), v = _.useRef(null), g = _.useRef(0), x = _.useRef(null), C = _.useRef(i);
  C.current = i;
  const [P, w] = _.useState({ phase: "off", purpose: "none" }), E = _.useRef(P), D = (O) => {
    E.current = O, w(O);
  }, [b, z] = _.useState(null), [B, V] = _.useState(null), [J, F] = _.useState(null), [R, K] = _.useState(0), [Z, re] = _.useState([]), [Ee, W] = _.useState(!1), [oe, U] = _.useState(!1), [le, de] = _.useState(""), [G, ue] = _.useState("info"), [ee, M] = _.useState(""), [j, te] = _.useState(0), [fe, Me] = _.useState([]), [H, me] = _.useState([]), [Te, De] = _.useState(null), [ie, ce] = _.useState(!1), [ae, ge] = _.useState(""), [be, se] = _.useState(""), [ve, xe] = _.useState(() => {
    const O = new URLSearchParams(location.search);
    return O.has("tila") || O.has("vanha") ? "legacy" : Sf(O.get("kappale")) ? "songs" : av(O.get("polku"));
  }), [_e, Re] = _.useState(() => {
    const O = new URLSearchParams(location.search);
    return O.get("polku") === "otelauta" && O.get("harjoitus") === "savelten-etsinta";
  });
  function $e() {
    const O = new URL(location.href);
    O.searchParams.set("polku", "otelauta"), O.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", O.pathname + O.search + O.hash), Re(!0);
  }
  function Ge() {
    const O = new URL(location.href);
    O.searchParams.set("polku", "otelauta"), O.searchParams.delete("harjoitus"), history.replaceState(history.state, "", O.pathname + O.search + O.hash), Re(!1);
  }
  function Ie() {
    xe(null), Re(!1);
    const O = new URL(location.href);
    O.searchParams.delete("polku"), O.searchParams.delete("harjoitus"), history.replaceState(history.state, "", O.pathname + O.search + O.hash);
  }
  const Qe = () => {
    Rv().then(re).catch(() => {
    });
  };
  function at() {
    clearTimeout(S.current), v.current = null, ce(!1);
  }
  function Ot() {
    z(null), V(null), F(null);
  }
  function it() {
    h.current.stop(), at(), D({ phase: "off", purpose: "none" }), Ot();
  }
  async function ze(O) {
    if (h.current.active && E.current.phase === "on")
      return at(), D({ ...E.current, purpose: O }), h.current.rearm(), !0;
    D({ phase: "requesting", purpose: O }), Ot();
    try {
      const ye = await h.current.start(C.current.device, {
        ...Kh(C.current),
        onFrame: (Xe) => _t.current.frame(Xe),
        onStableNote: (Xe) => _t.current.stable(Xe)
      }, () => _t.current.lost());
      return ye ? (D({ phase: "on", purpose: O, info: ye }), Qe(), !0) : !1;
    } catch (ye) {
      return D({ phase: "error", purpose: "none", error: Qv(ye) }), !1;
    }
  }
  function rt(O) {
    v.current?.push(O.rms);
    const ye = performance.now();
    ye - g.current < 66 || (g.current = ye, z(O), K(ye), O.midi !== void 0 && O.frequency !== void 0 && V({ midi: O.midi, frequency: O.frequency, cents: O.cents ?? 0, clarity: O.clarity ?? 0, tuned: O.status === "pitch", at: ye }));
  }
  function Tt(O) {
    E.current.purpose === "test" ? F(O) : E.current.purpose === "round" && ht(O.midi, "mic", void 0, O.heldMs);
  }
  function Bt() {
    const O = E.current.purpose === "round";
    at(), Ot(), D({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const ye = c.current;
    O && ye && ["active", "feedback", "paused"].includes(ye.phase) && (he(), U(!1), ye.pause(), M("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const _t = _.useRef({ frame: rt, stable: Tt, lost: Bt });
  _t.current = { frame: rt, stable: Tt, lost: Bt };
  function Ve(O) {
    const ye = Ra(O), Xe = ye.device !== C.current.device;
    C.current = ye, o(ye), r.settings(ye), M(""), h.current.active && (Xe && E.current.purpose === "test" ? (it(), ze("test")) : h.current.setOptions(Kh(ye)));
  }
  function Ye(O) {
    se(""), c.current = null, Re(!1), xe(O);
  }
  function A() {
    ge(""), ze("test");
  }
  function Q() {
    E.current.phase !== "on" || E.current.purpose !== "test" || (at(), v.current = [], ce(!0), ge("Mitataan taustakohinaa kolme sekuntia. Älä soita."), S.current = setTimeout(() => {
      const O = v.current ?? [];
      if (at(), O.length < 10) {
        ge("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: ye, noise: Xe, loud: Zt } = Jv(O);
      Ve({ ...C.current, minRms: ye }), ge(`Taustakohina on ${Math.round(dr(Xe))} dB ja äänikynnys nyt ${Math.round(dr(ye))} dB. ${Zt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function he() {
    m.current++, clearTimeout(k.current), f.current.stop();
  }
  function ke(O, ye) {
    if (!O.results.length) return;
    const Xe = Wl(O.results);
    r.session({
      id: O.id,
      mode: O.settings.mode,
      count: Xe.count,
      first: Xe.first,
      ms: Xe.ms,
      solo: Xe.solo,
      soloFirst: Xe.soloFirst,
      hints: O.settings.hints,
      at: Date.now(),
      complete: ye
    });
  }
  async function Le(O) {
    if (!O.question?.sound.length || O.phase !== "active") return;
    he();
    const ye = m.current;
    O.pause(), h.current.pause(), U(!0), ue("info"), de("Kuuntele…"), u();
    try {
      await f.current.play(O.question.sound);
    } catch {
      ye === m.current && M("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    ye !== m.current || c.current !== O || (O.resume(), h.current.resume(), U(!1), de(""), u());
  }
  async function Ue(O) {
    Me([]), me([]), De(null), M(""), te(O.hintLevel), h.current.rearm(), ue("info"), de(""), u(), O.question?.sound.length && await Le(O);
  }
  async function Je() {
    const O = C.current, ye = Ul(O);
    if (ye) {
      M(ye);
      return;
    }
    he();
    const Xe = m.current;
    if (M(""), ge(""), se(""), wa(O)) {
      W(!0);
      const mt = await ze("round");
      if (Xe !== m.current) return;
      if (W(!1), !mt) {
        M("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else E.current.phase !== "off" && it();
    const Zt = new sv(O, () => r.data.stats, (mt) => r.record(mt));
    try {
      Zt.start();
    } catch (mt) {
      E.current.purpose === "round" && it(), M(mt instanceof Error ? mt.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = Zt, requestAnimationFrame(() => x.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Ue(Zt);
  }
  function xt() {
    he(), W(!1), it();
  }
  function ht(O, ye, Xe, Zt = 0) {
    const mt = c.current, zt = mt?.question;
    if (!mt || !zt || mt.phase !== "active") return;
    const yr = mt.answer(O, ye, Xe, Zt);
    if (yr !== "ignored") {
      if (yr === "candidate")
        De(O), ue("bad"), de(Ky(mt.settings, zt, O));
      else if (yr === "wrong")
        Xe ? Me((Pt) => [...Pt, Xe]) : me((Pt) => [...Pt, O]), ue("bad"), de(Vy(mt.settings, zt, ye, O, Xe));
      else if (De(null), ue("good"), de(zy(mt.settings, zt, ye, O, Xe)), ke(mt, !1), mt.settings.advance) {
        const Pt = m.current;
        k.current = setTimeout(() => {
          Pt === m.current && an();
        }, ye === "mic" ? 1800 : 1400);
      }
      u();
    }
  }
  async function an() {
    const O = c.current;
    if (!(!O || O.phase !== "feedback")) {
      he();
      try {
        O.next();
      } catch (ye) {
        hi(!1), M(ye instanceof Error ? ye.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (O.phase === "done") {
        hi(!0);
        return;
      }
      await Ue(O);
    }
  }
  function hi(O = !1) {
    he(), U(!1), W(!1), (E.current.purpose === "round" || E.current.phase === "requesting") && it();
    const ye = c.current;
    ye && (ye.stop(), ke(ye, O)), De(null), te(0), Me([]), me([]), M(""), se(O ? "complete" : "stopped"), ue("info"), de(""), u();
  }
  function mr() {
    const O = c.current;
    if (!O || !["active", "feedback", "paused"].includes(O.phase)) return;
    he(), U(!1), O.pause();
    const ye = E.current.purpose === "round";
    ye && it(), ue("info"), de(`Harjoitus on tauolla.${ye ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function hs() {
    const O = c.current;
    if (!O || O.phase !== "paused" || oe) return;
    he();
    const ye = m.current;
    if (M(""), wa(O.settings)) {
      W(!0);
      const Xe = await ze("round");
      if (ye !== m.current) return;
      if (W(!1), !Xe) {
        M("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    O.resume(), ue("info"), de(""), u(), O.phase === "active" && (h.current.rearm(), O.question?.sound.length && await Le(O));
  }
  function pr(O) {
    const ye = c.current;
    !ye || ye.phase !== "active" || (ye.useHint(O), te(O), u());
  }
  const fi = _.useRef({ hidden: () => {
  }, restored: () => {
  } });
  fi.current = {
    hidden: () => {
      const O = c.current;
      O && ["active", "feedback"].includes(O.phase) || oe ? mr() : E.current.phase !== "off" && E.current.phase !== "error" && (he(), W(!1), it());
    },
    restored: () => {
      W(!1), U(!1), D({ phase: "off", purpose: "none" }), Ot(), u();
    }
  }, _.useEffect(() => {
    Qe();
    const O = () => Qe();
    navigator.mediaDevices?.addEventListener?.("devicechange", O);
    const ye = () => {
      m.current++, clearTimeout(k.current), clearTimeout(S.current), h.current.stop(), f.current.stop(), Gv(), c.current?.pause();
    }, Xe = () => {
      document.hidden && fi.current.hidden();
    }, Zt = (mt) => {
      mt.persisted && fi.current.restored();
    };
    return document.addEventListener("visibilitychange", Xe), window.addEventListener("pagehide", ye), window.addEventListener("pageshow", Zt), () => {
      ye(), navigator.mediaDevices?.removeEventListener?.("devicechange", O), document.removeEventListener("visibilitychange", Xe), window.removeEventListener("pagehide", ye), window.removeEventListener("pageshow", Zt);
    };
  }, []);
  const Ri = _.useRef(null), mi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${oe}`;
  _.useEffect(() => {
    const O = c.current, ye = x.current, Xe = document.activeElement;
    !O || !ye || !(Xe === document.body || ye.contains(Xe)) || (O.phase === "feedback" ? Ri.current?.focus({ preventScroll: !0 }) : O.phase === "active" && !oe && (Xe === document.body || Xe === Ri.current) && ye.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [mi]);
  const He = c.current, st = !!He && ["active", "paused", "feedback"].includes(He.phase), lt = st ? He.settings : i, yt = st ? He.question : void 0, Ht = !!yt && !!He?.answered, fn = st && He.phase === "paused" && !oe && !Ht, Dn = st && He.phase === "active" && !oe, vr = st ? null : Ul(i), kr = st || Ee, fs = Ai(lt), Tn = Xp(lt), Bn = yt && !Ht ? j : 0, Li = yt ? rv(lt, yt, Ht ? 2 : Bn) : { marks: [], text: "" }, ms = [...new Map([...Li.marks, ...Ht ? [] : fe.map((O) => ({ ...O, label: Fe(O.midi, lt.flats), kind: "wrong" }))].map((O) => [tt(O), O])).values()], ps = st && wa(lt), vs = !!yt && !fn && (yt.choices === "position" || ms.length > 0), bt = He ? Wl(He.results) : null, ks = !He || lt.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", ys = He && !st ? He.results.filter((O) => O.errors > 0 || O.hint) : [], [Ba, ft] = Jy(lt), zn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "LÖYDÄ · KUUNTELE · SOITA" }),
    /* @__PURE__ */ a.jsx("h1", { children: "Kitaraharjoittelija" }),
    /* @__PURE__ */ a.jsx("p", { children: "Harjoittele yksi taito kerrallaan: opi otelauta, kuuntele ja soita." })
  ] }), jn = r.data.notice === "hints-default" && /* @__PURE__ */ a.jsxs("div", { className: "notice", role: "status", "data-testid": "hints-notice", children: [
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
  return !st && ve === null ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    jn,
    /* @__PURE__ */ a.jsx(lv, { onSelect: Ye })
  ] }) : !st && ve === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    jn,
    /* @__PURE__ */ a.jsx(hk, { onBack: Ie })
  ] }) : !st && ve === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    jn,
    _e ? /* @__PURE__ */ a.jsx(fk, { onBack: Ge }) : /* @__PURE__ */ a.jsx(uv, { onBack: Ie, onNotes: $e })
  ] }) : !st && ve === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    jn,
    /* @__PURE__ */ a.jsx(vk, { onBack: Ie })
  ] }) : !st && ve === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    jn,
    /* @__PURE__ */ a.jsx(Ly, { onBack: Ie })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    jn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: Ba, children: [
      "Lue tämän harjoituksen teoria: ",
      ft,
      " →"
    ] }) }),
    ve !== "legacy" && /* @__PURE__ */ a.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
        st && hi(), Ie();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ a.jsx("h2", { children: ve === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ a.jsx("p", { children: ve === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    st ? /* @__PURE__ */ a.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ a.jsx("strong", { children: ar(lt.mode) }),
      " · ",
      nh(lt)
    ] }) : ve === "legacy" ? /* @__PURE__ */ a.jsx(ih, { s: i, change: Ve, locked: kr, problem: vr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(ih, { s: i, change: Ve, locked: kr, problem: vr })
    ] }),
    !st && (ve === "legacy" || wa(i)) && /* @__PURE__ */ a.jsx(
      Iy,
      {
        mic: P,
        frame: b,
        heard: B,
        accepted: J,
        now: R,
        s: i,
        change: Ve,
        devices: Z,
        locked: Ee,
        calibrating: ie,
        calibration: ae,
        onTest: A,
        onStop: it,
        onCalibrate: Q
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: x, onClickCapture: (O) => {
      O.detail > 1 && O.target.closest(".practice-board button, .answer-choices button") && O.stopPropagation();
    }, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: ar(lt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: st ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${Ia[lt.hints].title}${ks}${He.phase === "paused" && !oe ? " · tauolla" : ""}` : be === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !st && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        He && He.results.length > 0 && bt ? /* @__PURE__ */ a.jsxs("div", { className: "round-summary", "data-testid": "round-summary", children: [
          /* @__PURE__ */ a.jsx("h3", { children: be === "complete" ? "Kierros valmis" : "Harjoitus lopetettu" }),
          /* @__PURE__ */ a.jsxs("dl", { children: [
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Itsenäisesti heti oikein" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-solo", children: bt.solo ? `${bt.soloFirst} / ${bt.solo}` : "–" })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Vihjeen kanssa" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-guided", children: bt.guided })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Keskimääräinen aika" }),
              /* @__PURE__ */ a.jsx("dd", { children: Qy(bt.ms / bt.count) })
            ] })
          ] }),
          bt.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          ys.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(ys.map((O) => Lf(O.item, i.flats)).filter(Boolean))].slice(0, 6).map((O) => /* @__PURE__ */ a.jsx("li", { children: O }, O)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: nh(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Ee ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: xt, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !!vr, onClick: () => {
          Je();
        }, children: He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      st && yt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: fn ? "Harjoitus on tauolla." : yt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: fn ? "Kysymys palaa näkyviin, kun jatkat." : oe ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : By(lt, yt) }),
        He.hintLevel > 0 && !Ht && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: lt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        ps && /* @__PURE__ */ a.jsx($y, { mic: P, frame: b, heard: B, s: lt, now: R }),
        yt.choices === "note" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (lt.accidentals ? Array.from({ length: 12 }, (O, ye) => ye) : Yy).map((O) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(O) ? "wrong" : Ht && O === yt.midi % 12 ? "right" : "", disabled: !Dn || H.includes(O), onClick: () => ht(O, "note"), children: Fe(O, lt.flats) }, O)) }),
        yt.choices === "degree" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (lt.mode === "scale" ? Be.scaleNotes(Be.SCALES[lt.scale]) : _i[lt.chord].tones).map(([O, ye]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(O) ? "wrong" : Ht && O === yt.interval ? "right" : "", disabled: !Dn || H.includes(O), onClick: () => ht(O, "degree"), children: ye }, O)) }),
        vs && /* @__PURE__ */ a.jsx(
          ci,
          {
            area: Tn,
            marks: ms,
            disabled: !Dn || yt.choices !== "position" || lt.input === "mic",
            onAnswer: (O) => ht(O.midi, "board", O),
            caption: fs.fixed === "shape" ? `${lt.shape}-muodon alue` : fs.fixed === "box" ? `Boksin ${lt.box} alue` : "Otelauta"
          }
        ),
        !Ht && !fn && Bn > 0 && Li.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Li.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${G}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: le }),
        Te !== null && He.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), de("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        ee && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: ee }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Ri, onClick: () => {
            an();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Ht && !oe && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Bn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => pr(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Bn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => pr(2), children: "Näytä vastaus" }),
            Bn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => te(0), children: "Piilota vihje" })
          ] }),
          yt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !Dn, onClick: () => {
            Le(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !oe ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Ee, onClick: () => {
            hs();
          }, children: Ee ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: mr, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => hi(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && lt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: bt?.count ? `Vastattu ${bt.count} · itsenäisesti heti oikein ${bt.soloFirst}/${bt.solo}${bt.guided ? ` · vihjeen kanssa ${bt.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !st && ee && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: ee })
    ] }),
    !st && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Be.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: Ip(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(Wy, { store: r, s: i, locked: kr, changed: () => {
        const O = Ra(r.data.settings);
        C.current = O, o(O), u();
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
Tp.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(Xy, {}));
//# sourceMappingURL=app.js.map
