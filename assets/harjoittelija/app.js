function pp(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Al = { exports: {} }, is = {}, Pl = { exports: {} }, Oe = {};
var Ud;
function vp() {
  if (Ud) return Oe;
  Ud = 1;
  var i = /* @__PURE__ */ Symbol.for("react.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), h = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), w = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function S(C) {
    return C === null || typeof C != "object" ? null : (C = g && C[g] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, N = {};
  function x(C, j, ie) {
    this.props = C, this.context = j, this.refs = N, this.updater = ie || M;
  }
  x.prototype.isReactComponent = {}, x.prototype.setState = function(C, j) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, j, "setState");
  }, x.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function D() {
  }
  D.prototype = x.prototype;
  function z(C, j, ie) {
    this.props = C, this.context = j, this.refs = N, this.updater = ie || M;
  }
  var _ = z.prototype = new D();
  _.constructor = z, b(_, x.prototype), _.isPureReactComponent = !0;
  var V = Array.isArray, B = Object.prototype.hasOwnProperty, I = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function $(C, j, ie) {
    var fe, we = {}, G = null, U = null;
    if (j != null) for (fe in j.ref !== void 0 && (U = j.ref), j.key !== void 0 && (G = "" + j.key), j) B.call(j, fe) && !O.hasOwnProperty(fe) && (we[fe] = j[fe]);
    var te = arguments.length - 2;
    if (te === 1) we.children = ie;
    else if (1 < te) {
      for (var X = Array(te), ve = 0; ve < te; ve++) X[ve] = arguments[ve + 2];
      we.children = X;
    }
    if (C && C.defaultProps) for (fe in te = C.defaultProps, te) we[fe] === void 0 && (we[fe] = te[fe]);
    return { $$typeof: i, type: C, key: G, ref: U, props: we, _owner: I.current };
  }
  function re(C, j) {
    return { $$typeof: i, type: C.type, key: j, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function ee(C) {
    return typeof C == "object" && C !== null && C.$$typeof === i;
  }
  function xe(C) {
    var j = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(ie) {
      return j[ie];
    });
  }
  var Ee = /\/+/g;
  function J(C, j) {
    return typeof C == "object" && C !== null && C.key != null ? xe("" + C.key) : j.toString(36);
  }
  function ce(C, j, ie, fe, we) {
    var G = typeof C;
    (G === "undefined" || G === "boolean") && (C = null);
    var U = !1;
    if (C === null) U = !0;
    else switch (G) {
      case "string":
      case "number":
        U = !0;
        break;
      case "object":
        switch (C.$$typeof) {
          case i:
          case r:
            U = !0;
        }
    }
    if (U) return U = C, we = we(U), C = fe === "" ? "." + J(U, 0) : fe, V(we) ? (ie = "", C != null && (ie = C.replace(Ee, "$&/") + "/"), ce(we, j, ie, "", function(ve) {
      return ve;
    })) : we != null && (ee(we) && (we = re(we, ie + (!we.key || U && U.key === we.key ? "" : ("" + we.key).replace(Ee, "$&/") + "/") + C)), j.push(we)), 1;
    if (U = 0, fe = fe === "" ? "." : fe + ":", V(C)) for (var te = 0; te < C.length; te++) {
      G = C[te];
      var X = fe + J(G, te);
      U += ce(G, j, ie, X, we);
    }
    else if (X = S(C), typeof X == "function") for (C = X.call(C), te = 0; !(G = C.next()).done; ) G = G.value, X = fe + J(G, te++), U += ce(G, j, ie, X, we);
    else if (G === "object") throw j = String(C), Error("Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead.");
    return U;
  }
  function H(C, j, ie) {
    if (C == null) return C;
    var fe = [], we = 0;
    return ce(C, fe, "", "", function(G) {
      return j.call(ie, G, we++);
    }), fe;
  }
  function ue(C) {
    if (C._status === -1) {
      var j = C._result;
      j = j(), j.then(function(ie) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = ie);
      }, function(ie) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = ie);
      }), C._status === -1 && (C._status = 0, C._result = j);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var oe = { current: null }, W = { transition: null }, le = { ReactCurrentDispatcher: oe, ReactCurrentBatchConfig: W, ReactCurrentOwner: I };
  function q() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Oe.Children = { map: H, forEach: function(C, j, ie) {
    H(C, function() {
      j.apply(this, arguments);
    }, ie);
  }, count: function(C) {
    var j = 0;
    return H(C, function() {
      j++;
    }), j;
  }, toArray: function(C) {
    return H(C, function(j) {
      return j;
    }) || [];
  }, only: function(C) {
    if (!ee(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, Oe.Component = x, Oe.Fragment = o, Oe.Profiler = d, Oe.PureComponent = z, Oe.StrictMode = c, Oe.Suspense = k, Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Oe.act = q, Oe.cloneElement = function(C, j, ie) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var fe = b({}, C.props), we = C.key, G = C.ref, U = C._owner;
    if (j != null) {
      if (j.ref !== void 0 && (G = j.ref, U = I.current), j.key !== void 0 && (we = "" + j.key), C.type && C.type.defaultProps) var te = C.type.defaultProps;
      for (X in j) B.call(j, X) && !O.hasOwnProperty(X) && (fe[X] = j[X] === void 0 && te !== void 0 ? te[X] : j[X]);
    }
    var X = arguments.length - 2;
    if (X === 1) fe.children = ie;
    else if (1 < X) {
      te = Array(X);
      for (var ve = 0; ve < X; ve++) te[ve] = arguments[ve + 2];
      fe.children = te;
    }
    return { $$typeof: i, type: C.type, key: we, ref: G, props: fe, _owner: U };
  }, Oe.createContext = function(C) {
    return C = { $$typeof: p, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: f, _context: C }, C.Consumer = C;
  }, Oe.createElement = $, Oe.createFactory = function(C) {
    var j = $.bind(null, C);
    return j.type = C, j;
  }, Oe.createRef = function() {
    return { current: null };
  }, Oe.forwardRef = function(C) {
    return { $$typeof: h, render: C };
  }, Oe.isValidElement = ee, Oe.lazy = function(C) {
    return { $$typeof: v, _payload: { _status: -1, _result: C }, _init: ue };
  }, Oe.memo = function(C, j) {
    return { $$typeof: w, type: C, compare: j === void 0 ? null : j };
  }, Oe.startTransition = function(C) {
    var j = W.transition;
    W.transition = {};
    try {
      C();
    } finally {
      W.transition = j;
    }
  }, Oe.unstable_act = q, Oe.useCallback = function(C, j) {
    return oe.current.useCallback(C, j);
  }, Oe.useContext = function(C) {
    return oe.current.useContext(C);
  }, Oe.useDebugValue = function() {
  }, Oe.useDeferredValue = function(C) {
    return oe.current.useDeferredValue(C);
  }, Oe.useEffect = function(C, j) {
    return oe.current.useEffect(C, j);
  }, Oe.useId = function() {
    return oe.current.useId();
  }, Oe.useImperativeHandle = function(C, j, ie) {
    return oe.current.useImperativeHandle(C, j, ie);
  }, Oe.useInsertionEffect = function(C, j) {
    return oe.current.useInsertionEffect(C, j);
  }, Oe.useLayoutEffect = function(C, j) {
    return oe.current.useLayoutEffect(C, j);
  }, Oe.useMemo = function(C, j) {
    return oe.current.useMemo(C, j);
  }, Oe.useReducer = function(C, j, ie) {
    return oe.current.useReducer(C, j, ie);
  }, Oe.useRef = function(C) {
    return oe.current.useRef(C);
  }, Oe.useState = function(C) {
    return oe.current.useState(C);
  }, Oe.useSyncExternalStore = function(C, j, ie) {
    return oe.current.useSyncExternalStore(C, j, ie);
  }, Oe.useTransition = function() {
    return oe.current.useTransition();
  }, Oe.version = "18.3.1", Oe;
}
var Hd;
function fu() {
  return Hd || (Hd = 1, Pl.exports = vp()), Pl.exports;
}
var Gd;
function kp() {
  if (Gd) return is;
  Gd = 1;
  var i = fu(), r = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, d = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(h, k, w) {
    var v, g = {}, S = null, M = null;
    w !== void 0 && (S = "" + w), k.key !== void 0 && (S = "" + k.key), k.ref !== void 0 && (M = k.ref);
    for (v in k) c.call(k, v) && !f.hasOwnProperty(v) && (g[v] = k[v]);
    if (h && h.defaultProps) for (v in k = h.defaultProps, k) g[v] === void 0 && (g[v] = k[v]);
    return { $$typeof: r, type: h, key: S, ref: M, props: g, _owner: d.current };
  }
  return is.Fragment = o, is.jsx = p, is.jsxs = p, is;
}
var Wd;
function yp() {
  return Wd || (Wd = 1, Al.exports = kp()), Al.exports;
}
var a = yp(), A = fu(), ba = {}, Ll = { exports: {} }, Ht = {}, Rl = { exports: {} }, Ol = {};
var Qd;
function gp() {
  return Qd || (Qd = 1, (function(i) {
    function r(W, le) {
      var q = W.length;
      W.push(le);
      e: for (; 0 < q; ) {
        var C = q - 1 >>> 1, j = W[C];
        if (0 < d(j, le)) W[C] = le, W[q] = j, q = C;
        else break e;
      }
    }
    function o(W) {
      return W.length === 0 ? null : W[0];
    }
    function c(W) {
      if (W.length === 0) return null;
      var le = W[0], q = W.pop();
      if (q !== le) {
        W[0] = q;
        e: for (var C = 0, j = W.length, ie = j >>> 1; C < ie; ) {
          var fe = 2 * (C + 1) - 1, we = W[fe], G = fe + 1, U = W[G];
          if (0 > d(we, q)) G < j && 0 > d(U, we) ? (W[C] = U, W[G] = q, C = G) : (W[C] = we, W[fe] = q, C = fe);
          else if (G < j && 0 > d(U, q)) W[C] = U, W[G] = q, C = G;
          else break e;
        }
      }
      return le;
    }
    function d(W, le) {
      var q = W.sortIndex - le.sortIndex;
      return q !== 0 ? q : W.id - le.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      i.unstable_now = function() {
        return f.now();
      };
    } else {
      var p = Date, h = p.now();
      i.unstable_now = function() {
        return p.now() - h;
      };
    }
    var k = [], w = [], v = 1, g = null, S = 3, M = !1, b = !1, N = !1, x = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, z = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function _(W) {
      for (var le = o(w); le !== null; ) {
        if (le.callback === null) c(w);
        else if (le.startTime <= W) c(w), le.sortIndex = le.expirationTime, r(k, le);
        else break;
        le = o(w);
      }
    }
    function V(W) {
      if (N = !1, _(W), !b) if (o(k) !== null) b = !0, ue(B);
      else {
        var le = o(w);
        le !== null && oe(V, le.startTime - W);
      }
    }
    function B(W, le) {
      b = !1, N && (N = !1, D($), $ = -1), M = !0;
      var q = S;
      try {
        for (_(le), g = o(k); g !== null && (!(g.expirationTime > le) || W && !xe()); ) {
          var C = g.callback;
          if (typeof C == "function") {
            g.callback = null, S = g.priorityLevel;
            var j = C(g.expirationTime <= le);
            le = i.unstable_now(), typeof j == "function" ? g.callback = j : g === o(k) && c(k), _(le);
          } else c(k);
          g = o(k);
        }
        if (g !== null) var ie = !0;
        else {
          var fe = o(w);
          fe !== null && oe(V, fe.startTime - le), ie = !1;
        }
        return ie;
      } finally {
        g = null, S = q, M = !1;
      }
    }
    var I = !1, O = null, $ = -1, re = 5, ee = -1;
    function xe() {
      return !(i.unstable_now() - ee < re);
    }
    function Ee() {
      if (O !== null) {
        var W = i.unstable_now();
        ee = W;
        var le = !0;
        try {
          le = O(!0, W);
        } finally {
          le ? J() : (I = !1, O = null);
        }
      } else I = !1;
    }
    var J;
    if (typeof z == "function") J = function() {
      z(Ee);
    };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), H = ce.port2;
      ce.port1.onmessage = Ee, J = function() {
        H.postMessage(null);
      };
    } else J = function() {
      x(Ee, 0);
    };
    function ue(W) {
      O = W, I || (I = !0, J());
    }
    function oe(W, le) {
      $ = x(function() {
        W(i.unstable_now());
      }, le);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, i.unstable_continueExecution = function() {
      b || M || (b = !0, ue(B));
    }, i.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : re = 0 < W ? Math.floor(1e3 / W) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, i.unstable_getFirstCallbackNode = function() {
      return o(k);
    }, i.unstable_next = function(W) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var le = 3;
          break;
        default:
          le = S;
      }
      var q = S;
      S = le;
      try {
        return W();
      } finally {
        S = q;
      }
    }, i.unstable_pauseExecution = function() {
    }, i.unstable_requestPaint = function() {
    }, i.unstable_runWithPriority = function(W, le) {
      switch (W) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          W = 3;
      }
      var q = S;
      S = W;
      try {
        return le();
      } finally {
        S = q;
      }
    }, i.unstable_scheduleCallback = function(W, le, q) {
      var C = i.unstable_now();
      switch (typeof q == "object" && q !== null ? (q = q.delay, q = typeof q == "number" && 0 < q ? C + q : C) : q = C, W) {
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
      return j = q + j, W = { id: v++, callback: le, priorityLevel: W, startTime: q, expirationTime: j, sortIndex: -1 }, q > C ? (W.sortIndex = q, r(w, W), o(k) === null && W === o(w) && (N ? (D($), $ = -1) : N = !0, oe(V, q - C))) : (W.sortIndex = j, r(k, W), b || M || (b = !0, ue(B))), W;
    }, i.unstable_shouldYield = xe, i.unstable_wrapCallback = function(W) {
      var le = S;
      return function() {
        var q = S;
        S = le;
        try {
          return W.apply(this, arguments);
        } finally {
          S = q;
        }
      };
    };
  })(Ol)), Ol;
}
var Yd;
function jp() {
  return Yd || (Yd = 1, Rl.exports = gp()), Rl.exports;
}
var Jd;
function xp() {
  if (Jd) return Ht;
  Jd = 1;
  var i = fu(), r = jp();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var c = /* @__PURE__ */ new Set(), d = {};
  function f(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) c.add(t[e]);
  }
  var h = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, w = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function S(e) {
    return k.call(g, e) ? !0 : k.call(v, e) ? !1 : w.test(e) ? g[e] = !0 : (v[e] = !0, !1);
  }
  function M(e, t, n, s) {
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
    if (t === null || typeof t > "u" || M(e, t, n, s)) return !0;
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
  function N(e, t, n, s, l, u, m) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = m;
  }
  var x = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    x[e] = new N(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    x[t] = new N(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    x[e] = new N(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    x[e] = new N(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    x[e] = new N(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    x[e] = new N(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    x[e] = new N(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    x[e] = new N(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    x[e] = new N(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var D = /[\-:]([a-z])/g;
  function z(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      D,
      z
    );
    x[t] = new N(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, z);
    x[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, z);
    x[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    x[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), x.xlinkHref = new N("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    x[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function _(e, t, n, s) {
    var l = x.hasOwnProperty(t) ? x[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, s) && (n = null), s || l === null ? S(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, s = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var V = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, B = /* @__PURE__ */ Symbol.for("react.element"), I = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.fragment"), $ = /* @__PURE__ */ Symbol.for("react.strict_mode"), re = /* @__PURE__ */ Symbol.for("react.profiler"), ee = /* @__PURE__ */ Symbol.for("react.provider"), xe = /* @__PURE__ */ Symbol.for("react.context"), Ee = /* @__PURE__ */ Symbol.for("react.forward_ref"), J = /* @__PURE__ */ Symbol.for("react.suspense"), ce = /* @__PURE__ */ Symbol.for("react.suspense_list"), H = /* @__PURE__ */ Symbol.for("react.memo"), ue = /* @__PURE__ */ Symbol.for("react.lazy"), oe = /* @__PURE__ */ Symbol.for("react.offscreen"), W = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var q = Object.assign, C;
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
  var ie = !1;
  function fe(e, t) {
    if (!e || ie) return "";
    ie = !0;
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
`), u = s.stack.split(`
`), m = l.length - 1, y = u.length - 1; 1 <= m && 0 <= y && l[m] !== u[y]; ) y--;
        for (; 1 <= m && 0 <= y; m--, y--) if (l[m] !== u[y]) {
          if (m !== 1 || y !== 1)
            do
              if (m--, y--, 0 > y || l[m] !== u[y]) {
                var E = `
` + l[m].replace(" at new ", " at ");
                return e.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", e.displayName)), E;
              }
            while (1 <= m && 0 <= y);
          break;
        }
      }
    } finally {
      ie = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? j(e) : "";
  }
  function we(e) {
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
  function G(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case O:
        return "Fragment";
      case I:
        return "Portal";
      case re:
        return "Profiler";
      case $:
        return "StrictMode";
      case J:
        return "Suspense";
      case ce:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case xe:
        return (e.displayName || "Context") + ".Consumer";
      case ee:
        return (e._context.displayName || "Context") + ".Provider";
      case Ee:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case H:
        return t = e.displayName || null, t !== null ? t : G(e.type) || "Memo";
      case ue:
        t = e._payload, e = e._init;
        try {
          return G(e(t));
        } catch {
        }
    }
    return null;
  }
  function U(e) {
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
        return t === $ ? "StrictMode" : "Mode";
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
  function te(e) {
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
  function X(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ve(e) {
    var t = X(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), s = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, u = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(m) {
        s = "" + m, u.call(this, m);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return s;
      }, setValue: function(m) {
        s = "" + m;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function K(e) {
    e._valueTracker || (e._valueTracker = ve(e));
  }
  function ne(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), s = "";
    return e && (s = X(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ae(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function de(e, t) {
    var n = t.checked;
    return q({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Ne(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    n = te(t.value != null ? t.value : n), e._wrapperState = { initialChecked: s, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Se(e, t) {
    t = t.checked, t != null && _(e, "checked", t, !1);
  }
  function Le(e, t) {
    Se(e, t);
    var n = te(t.value), s = t.type;
    if (n != null) s === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? He(e, t.type, n) : t.hasOwnProperty("defaultValue") && He(e, t.type, te(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Xe(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var s = t.type;
      if (!(s !== "submit" && s !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function He(e, t, n) {
    (t !== "number" || ae(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var et = Array.isArray;
  function st(e, t, n, s) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && s && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + te(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, s && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function gt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return q({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Qe(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (et(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: te(n) };
  }
  function Ie(e, t) {
    var n = te(t.value), s = te(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), s != null && (e.defaultValue = "" + s);
  }
  function Ze(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function pt(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Zt(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? pt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var It, qt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, s, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, s, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (It = It || document.createElement("div"), It.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = It.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Gt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Lt = {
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
  }, yn = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Lt).forEach(function(e) {
    yn.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Lt[t] = Lt[e];
    });
  });
  function Ce(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Lt.hasOwnProperty(e) && Lt[e] ? ("" + t).trim() : t + "px";
  }
  function ln(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var s = n.indexOf("--") === 0, l = Ce(n, t[n], s);
      n === "float" && (n = "cssFloat"), s ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var be = q({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function _e(e, t) {
    if (t) {
      if (be[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function Re(e, t) {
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
  var Ge = null;
  function at(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var un = null, Nt = null, Rt = null;
  function Tn(e) {
    if (e = Br(e)) {
      if (typeof un != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Us(t), un(e.stateNode, e.type, t));
    }
  }
  function cn(e) {
    Nt ? Rt ? Rt.push(e) : Rt = [e] : Nt = e;
  }
  function Mn() {
    if (Nt) {
      var e = Nt, t = Rt;
      if (Rt = Nt = null, Tn(e), t) for (e = 0; e < t.length; e++) Tn(t[e]);
    }
  }
  function gs(e, t) {
    return e(t);
  }
  function xr() {
  }
  var mi = !1;
  function Fi(e, t, n) {
    if (mi) return e(t, n);
    mi = !0;
    try {
      return gs(e, t, n);
    } finally {
      mi = !1, (Nt !== null || Rt !== null) && (xr(), Mn());
    }
  }
  function pi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Us(n);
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
  var $e = !1;
  if (h) try {
    var Ye = {};
    Object.defineProperty(Ye, "passive", { get: function() {
      $e = !0;
    } }), window.addEventListener("test", Ye, Ye), window.removeEventListener("test", Ye, Ye);
  } catch {
    $e = !1;
  }
  function tt(e, t, n, s, l, u, m, y, E) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var dt = !1, Dt = null, dn = !1, zn = null, wr = { onError: function(e) {
    dt = !0, Dt = e;
  } };
  function Sr(e, t, n, s, l, u, m, y, E) {
    dt = !1, Dt = null, tt.apply(wr, arguments);
  }
  function js(e, t, n, s, l, u, m, y, E) {
    if (Sr.apply(this, arguments), dt) {
      if (dt) {
        var F = Dt;
        dt = !1, Dt = null;
      } else throw Error(o(198));
      dn || (dn = !0, zn = F);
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
  function Ii(e) {
    if (bn(e) !== e) throw Error(o(188));
  }
  function xs(e) {
    var t = e.alternate;
    if (!t) {
      if (t = bn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, s = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var u = l.alternate;
      if (u === null) {
        if (s = l.return, s !== null) {
          n = s;
          continue;
        }
        break;
      }
      if (l.child === u.child) {
        for (u = l.child; u; ) {
          if (u === n) return Ii(l), e;
          if (u === s) return Ii(l), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) n = l, s = u;
      else {
        for (var m = !1, y = l.child; y; ) {
          if (y === n) {
            m = !0, n = l, s = u;
            break;
          }
          if (y === s) {
            m = !0, s = l, n = u;
            break;
          }
          y = y.sibling;
        }
        if (!m) {
          for (y = u.child; y; ) {
            if (y === n) {
              m = !0, n = u, s = l;
              break;
            }
            if (y === s) {
              m = !0, s = u, n = l;
              break;
            }
            y = y.sibling;
          }
          if (!m) throw Error(o(189));
        }
      }
      if (n.alternate !== s) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function ws(e) {
    return e = xs(e), e !== null ? Ss(e) : null;
  }
  function Ss(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ss(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Et = r.unstable_scheduleCallback, Ns = r.unstable_cancelCallback, Es = r.unstable_shouldYield, Ja = r.unstable_requestPaint, ot = r.unstable_now, Bn = r.unstable_getCurrentPriorityLevel, gn = r.unstable_ImmediatePriority, L = r.unstable_UserBlockingPriority, he = r.unstable_NormalPriority, Ke = r.unstable_LowPriority, vt = r.unstable_IdlePriority, Je = null, jt = null;
  function Kn(e) {
    if (jt && typeof jt.onCommitFiberRoot == "function") try {
      jt.onCommitFiberRoot(Je, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var ht = Math.clz32 ? Math.clz32 : Lh, vi = Math.log, Di = Math.LN2;
  function Lh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (vi(e) / Di | 0) | 0;
  }
  var Cs = 64, Ts = 4194304;
  function Nr(e) {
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
  function Ms(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var s = 0, l = e.suspendedLanes, u = e.pingedLanes, m = n & 268435455;
    if (m !== 0) {
      var y = m & ~l;
      y !== 0 ? s = Nr(y) : (u &= m, u !== 0 && (s = Nr(u)));
    } else m = n & ~l, m !== 0 ? s = Nr(m) : u !== 0 && (s = Nr(u));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) n = 31 - ht(t), l = 1 << n, s |= e[n], t &= ~l;
    return s;
  }
  function Rh(e, t) {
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
  function Oh(e, t) {
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var m = 31 - ht(u), y = 1 << m, E = l[m];
      E === -1 ? ((y & n) === 0 || (y & s) !== 0) && (l[m] = Rh(y, t)) : E <= t && (e.expiredLanes |= y), u &= ~y;
    }
  }
  function Xa(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function xu() {
    var e = Cs;
    return Cs <<= 1, (Cs & 4194240) === 0 && (Cs = 64), e;
  }
  function Za(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Er(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ht(t), e[t] = n;
  }
  function $h(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - ht(n), u = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, n &= ~u;
    }
  }
  function qa(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var s = 31 - ht(n), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), n &= ~l;
    }
  }
  var We = 0;
  function wu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Su, eo, Nu, Eu, Cu, to = !1, bs = [], Un = null, Hn = null, Gn = null, Cr = /* @__PURE__ */ new Map(), Tr = /* @__PURE__ */ new Map(), Wn = [], Fh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Tu(e, t) {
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
        Gn = null;
        break;
      case "pointerover":
      case "pointerout":
        Cr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Tr.delete(t.pointerId);
    }
  }
  function Mr(e, t, n, s, l, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: u, targetContainers: [l] }, t !== null && (t = Br(t), t !== null && eo(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Ih(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return Un = Mr(Un, e, t, n, s, l), !0;
      case "dragenter":
        return Hn = Mr(Hn, e, t, n, s, l), !0;
      case "mouseover":
        return Gn = Mr(Gn, e, t, n, s, l), !0;
      case "pointerover":
        var u = l.pointerId;
        return Cr.set(u, Mr(Cr.get(u) || null, e, t, n, s, l)), !0;
      case "gotpointercapture":
        return u = l.pointerId, Tr.set(u, Mr(Tr.get(u) || null, e, t, n, s, l)), !0;
    }
    return !1;
  }
  function Mu(e) {
    var t = ki(e.target);
    if (t !== null) {
      var n = bn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Vn(n), t !== null) {
            e.blockedOn = t, Cu(e.priority, function() {
              Nu(n);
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
  function _s(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = io(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        Ge = s, n.target.dispatchEvent(s), Ge = null;
      } else return t = Br(n), t !== null && eo(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function bu(e, t, n) {
    _s(e) && n.delete(t);
  }
  function Dh() {
    to = !1, Un !== null && _s(Un) && (Un = null), Hn !== null && _s(Hn) && (Hn = null), Gn !== null && _s(Gn) && (Gn = null), Cr.forEach(bu), Tr.forEach(bu);
  }
  function br(e, t) {
    e.blockedOn === t && (e.blockedOn = null, to || (to = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, Dh)));
  }
  function _r(e) {
    function t(l) {
      return br(l, e);
    }
    if (0 < bs.length) {
      br(bs[0], e);
      for (var n = 1; n < bs.length; n++) {
        var s = bs[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Un !== null && br(Un, e), Hn !== null && br(Hn, e), Gn !== null && br(Gn, e), Cr.forEach(t), Tr.forEach(t), n = 0; n < Wn.length; n++) s = Wn[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < Wn.length && (n = Wn[0], n.blockedOn === null); ) Mu(n), n.blockedOn === null && Wn.shift();
  }
  var zi = V.ReactCurrentBatchConfig, As = !0;
  function zh(e, t, n, s) {
    var l = We, u = zi.transition;
    zi.transition = null;
    try {
      We = 1, no(e, t, n, s);
    } finally {
      We = l, zi.transition = u;
    }
  }
  function Vh(e, t, n, s) {
    var l = We, u = zi.transition;
    zi.transition = null;
    try {
      We = 4, no(e, t, n, s);
    } finally {
      We = l, zi.transition = u;
    }
  }
  function no(e, t, n, s) {
    if (As) {
      var l = io(e, t, n, s);
      if (l === null) xo(e, t, s, Ps, n), Tu(e, s);
      else if (Ih(l, e, t, n, s)) s.stopPropagation();
      else if (Tu(e, s), t & 4 && -1 < Fh.indexOf(e)) {
        for (; l !== null; ) {
          var u = Br(l);
          if (u !== null && Su(u), u = io(e, t, n, s), u === null && xo(e, t, s, Ps, n), u === l) break;
          l = u;
        }
        l !== null && s.stopPropagation();
      } else xo(e, t, s, null, n);
    }
  }
  var Ps = null;
  function io(e, t, n, s) {
    if (Ps = null, e = at(s), e = ki(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Vn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ps = e, null;
  }
  function _u(e) {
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
        switch (Bn()) {
          case gn:
            return 1;
          case L:
            return 4;
          case he:
          case Ke:
            return 16;
          case vt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Qn = null, ro = null, Ls = null;
  function Au() {
    if (Ls) return Ls;
    var e, t = ro, n = t.length, s, l = "value" in Qn ? Qn.value : Qn.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var m = n - e;
    for (s = 1; s <= m && t[n - s] === l[u - s]; s++) ;
    return Ls = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Rs(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Os() {
    return !0;
  }
  function Pu() {
    return !1;
  }
  function Wt(e) {
    function t(n, s, l, u, m) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = u, this.target = m, this.currentTarget = null;
      for (var y in e) e.hasOwnProperty(y) && (n = e[y], this[y] = n ? n(u) : u[y]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Os : Pu, this.isPropagationStopped = Pu, this;
    }
    return q(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Os);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Os);
    }, persist: function() {
    }, isPersistent: Os }), t;
  }
  var Vi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, so = Wt(Vi), Ar = q({}, Vi, { view: 0, detail: 0 }), Bh = Wt(Ar), ao, oo, Pr, $s = q({}, Ar, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: uo, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Pr && (Pr && e.type === "mousemove" ? (ao = e.screenX - Pr.screenX, oo = e.screenY - Pr.screenY) : oo = ao = 0, Pr = e), ao);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : oo;
  } }), Lu = Wt($s), Kh = q({}, $s, { dataTransfer: 0 }), Uh = Wt(Kh), Hh = q({}, Ar, { relatedTarget: 0 }), lo = Wt(Hh), Gh = q({}, Vi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Wh = Wt(Gh), Qh = q({}, Vi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Yh = Wt(Qh), Jh = q({}, Vi, { data: 0 }), Ru = Wt(Jh), Xh = {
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
  }, Zh = {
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
  }, qh = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function em(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = qh[e]) ? !!t[e] : !1;
  }
  function uo() {
    return em;
  }
  var tm = q({}, Ar, { key: function(e) {
    if (e.key) {
      var t = Xh[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Rs(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Zh[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: uo, charCode: function(e) {
    return e.type === "keypress" ? Rs(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Rs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), nm = Wt(tm), im = q({}, $s, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ou = Wt(im), rm = q({}, Ar, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: uo }), sm = Wt(rm), am = q({}, Vi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), om = Wt(am), lm = q({}, $s, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), um = Wt(lm), cm = [9, 13, 27, 32], co = h && "CompositionEvent" in window, Lr = null;
  h && "documentMode" in document && (Lr = document.documentMode);
  var dm = h && "TextEvent" in window && !Lr, $u = h && (!co || Lr && 8 < Lr && 11 >= Lr), Fu = " ", Iu = !1;
  function Du(e, t) {
    switch (e) {
      case "keyup":
        return cm.indexOf(t.keyCode) !== -1;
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
  function zu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Bi = !1;
  function fm(e, t) {
    switch (e) {
      case "compositionend":
        return zu(t);
      case "keypress":
        return t.which !== 32 ? null : (Iu = !0, Fu);
      case "textInput":
        return e = t.data, e === Fu && Iu ? null : e;
      default:
        return null;
    }
  }
  function hm(e, t) {
    if (Bi) return e === "compositionend" || !co && Du(e, t) ? (e = Au(), Ls = ro = Qn = null, Bi = !1, e) : null;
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
        return $u && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var mm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Vu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!mm[e.type] : t === "textarea";
  }
  function Bu(e, t, n, s) {
    cn(s), t = Vs(t, "onChange"), 0 < t.length && (n = new so("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
  }
  var Rr = null, Or = null;
  function pm(e) {
    ac(e, 0);
  }
  function Fs(e) {
    var t = Wi(e);
    if (ne(t)) return e;
  }
  function vm(e, t) {
    if (e === "change") return t;
  }
  var Ku = !1;
  if (h) {
    var fo;
    if (h) {
      var ho = "oninput" in document;
      if (!ho) {
        var Uu = document.createElement("div");
        Uu.setAttribute("oninput", "return;"), ho = typeof Uu.oninput == "function";
      }
      fo = ho;
    } else fo = !1;
    Ku = fo && (!document.documentMode || 9 < document.documentMode);
  }
  function Hu() {
    Rr && (Rr.detachEvent("onpropertychange", Gu), Or = Rr = null);
  }
  function Gu(e) {
    if (e.propertyName === "value" && Fs(Or)) {
      var t = [];
      Bu(t, Or, e, at(e)), Fi(pm, t);
    }
  }
  function km(e, t, n) {
    e === "focusin" ? (Hu(), Rr = t, Or = n, Rr.attachEvent("onpropertychange", Gu)) : e === "focusout" && Hu();
  }
  function ym(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Fs(Or);
  }
  function gm(e, t) {
    if (e === "click") return Fs(t);
  }
  function jm(e, t) {
    if (e === "input" || e === "change") return Fs(t);
  }
  function xm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var fn = typeof Object.is == "function" ? Object.is : xm;
  function $r(e, t) {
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
  function Wu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Qu(e, t) {
    var n = Wu(e);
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
      n = Wu(n);
    }
  }
  function Yu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Yu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ju() {
    for (var e = window, t = ae(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ae(e.document);
    }
    return t;
  }
  function mo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function wm(e) {
    var t = Ju(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Yu(n.ownerDocument.documentElement, n)) {
      if (s !== null && mo(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, u = Math.min(s.start, l);
          s = s.end === void 0 ? u : Math.min(s.end, l), !e.extend && u > s && (l = s, s = u, u = l), l = Qu(n, u);
          var m = Qu(
            n,
            s
          );
          l && m && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== m.node || e.focusOffset !== m.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), u > s ? (e.addRange(t), e.extend(m.node, m.offset)) : (t.setEnd(m.node, m.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Sm = h && "documentMode" in document && 11 >= document.documentMode, Ki = null, po = null, Fr = null, vo = !1;
  function Xu(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    vo || Ki == null || Ki !== ae(s) || (s = Ki, "selectionStart" in s && mo(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Fr && $r(Fr, s) || (Fr = s, s = Vs(po, "onSelect"), 0 < s.length && (t = new so("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Ki)));
  }
  function Is(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ui = { animationend: Is("Animation", "AnimationEnd"), animationiteration: Is("Animation", "AnimationIteration"), animationstart: Is("Animation", "AnimationStart"), transitionend: Is("Transition", "TransitionEnd") }, ko = {}, Zu = {};
  h && (Zu = document.createElement("div").style, "AnimationEvent" in window || (delete Ui.animationend.animation, delete Ui.animationiteration.animation, delete Ui.animationstart.animation), "TransitionEvent" in window || delete Ui.transitionend.transition);
  function Ds(e) {
    if (ko[e]) return ko[e];
    if (!Ui[e]) return e;
    var t = Ui[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Zu) return ko[e] = t[n];
    return e;
  }
  var qu = Ds("animationend"), ec = Ds("animationiteration"), tc = Ds("animationstart"), nc = Ds("transitionend"), ic = /* @__PURE__ */ new Map(), rc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Yn(e, t) {
    ic.set(e, t), f(t, [e]);
  }
  for (var yo = 0; yo < rc.length; yo++) {
    var go = rc[yo], Nm = go.toLowerCase(), Em = go[0].toUpperCase() + go.slice(1);
    Yn(Nm, "on" + Em);
  }
  Yn(qu, "onAnimationEnd"), Yn(ec, "onAnimationIteration"), Yn(tc, "onAnimationStart"), Yn("dblclick", "onDoubleClick"), Yn("focusin", "onFocus"), Yn("focusout", "onBlur"), Yn(nc, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ir = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Cm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ir));
  function sc(e, t, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, js(s, t, void 0, e), e.currentTarget = null;
  }
  function ac(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], l = s.event;
      s = s.listeners;
      e: {
        var u = void 0;
        if (t) for (var m = s.length - 1; 0 <= m; m--) {
          var y = s[m], E = y.instance, F = y.currentTarget;
          if (y = y.listener, E !== u && l.isPropagationStopped()) break e;
          sc(l, y, F), u = E;
        }
        else for (m = 0; m < s.length; m++) {
          if (y = s[m], E = y.instance, F = y.currentTarget, y = y.listener, E !== u && l.isPropagationStopped()) break e;
          sc(l, y, F), u = E;
        }
      }
    }
    if (dn) throw e = zn, dn = !1, zn = null, e;
  }
  function nt(e, t) {
    var n = t[To];
    n === void 0 && (n = t[To] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (oc(t, e, 2, !1), n.add(s));
  }
  function jo(e, t, n) {
    var s = 0;
    t && (s |= 4), oc(n, e, s, t);
  }
  var zs = "_reactListening" + Math.random().toString(36).slice(2);
  function Dr(e) {
    if (!e[zs]) {
      e[zs] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (Cm.has(n) || jo(n, !1, e), jo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[zs] || (t[zs] = !0, jo("selectionchange", !1, t));
    }
  }
  function oc(e, t, n, s) {
    switch (_u(t)) {
      case 1:
        var l = zh;
        break;
      case 4:
        l = Vh;
        break;
      default:
        l = no;
    }
    n = l.bind(null, t, n, e), l = void 0, !$e || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function xo(e, t, n, s, l) {
    var u = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var m = s.tag;
      if (m === 3 || m === 4) {
        var y = s.stateNode.containerInfo;
        if (y === l || y.nodeType === 8 && y.parentNode === l) break;
        if (m === 4) for (m = s.return; m !== null; ) {
          var E = m.tag;
          if ((E === 3 || E === 4) && (E = m.stateNode.containerInfo, E === l || E.nodeType === 8 && E.parentNode === l)) return;
          m = m.return;
        }
        for (; y !== null; ) {
          if (m = ki(y), m === null) return;
          if (E = m.tag, E === 5 || E === 6) {
            s = u = m;
            continue e;
          }
          y = y.parentNode;
        }
      }
      s = s.return;
    }
    Fi(function() {
      var F = u, Y = at(n), Z = [];
      e: {
        var Q = ic.get(e);
        if (Q !== void 0) {
          var me = so, ke = e;
          switch (e) {
            case "keypress":
              if (Rs(n) === 0) break e;
            case "keydown":
            case "keyup":
              me = nm;
              break;
            case "focusin":
              ke = "focus", me = lo;
              break;
            case "focusout":
              ke = "blur", me = lo;
              break;
            case "beforeblur":
            case "afterblur":
              me = lo;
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
              me = Lu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              me = Uh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              me = sm;
              break;
            case qu:
            case ec:
            case tc:
              me = Wh;
              break;
            case nc:
              me = om;
              break;
            case "scroll":
              me = Bh;
              break;
            case "wheel":
              me = um;
              break;
            case "copy":
            case "cut":
            case "paste":
              me = Yh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              me = Ou;
          }
          var ge = (t & 4) !== 0, ft = !ge && e === "scroll", P = ge ? Q !== null ? Q + "Capture" : null : Q;
          ge = [];
          for (var T = F, R; T !== null; ) {
            R = T;
            var se = R.stateNode;
            if (R.tag === 5 && se !== null && (R = se, P !== null && (se = pi(T, P), se != null && ge.push(zr(T, se, R)))), ft) break;
            T = T.return;
          }
          0 < ge.length && (Q = new me(Q, ke, null, n, Y), Z.push({ event: Q, listeners: ge }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Q = e === "mouseover" || e === "pointerover", me = e === "mouseout" || e === "pointerout", Q && n !== Ge && (ke = n.relatedTarget || n.fromElement) && (ki(ke) || ke[_n])) break e;
          if ((me || Q) && (Q = Y.window === Y ? Y : (Q = Y.ownerDocument) ? Q.defaultView || Q.parentWindow : window, me ? (ke = n.relatedTarget || n.toElement, me = F, ke = ke ? ki(ke) : null, ke !== null && (ft = bn(ke), ke !== ft || ke.tag !== 5 && ke.tag !== 6) && (ke = null)) : (me = null, ke = F), me !== ke)) {
            if (ge = Lu, se = "onMouseLeave", P = "onMouseEnter", T = "mouse", (e === "pointerout" || e === "pointerover") && (ge = Ou, se = "onPointerLeave", P = "onPointerEnter", T = "pointer"), ft = me == null ? Q : Wi(me), R = ke == null ? Q : Wi(ke), Q = new ge(se, T + "leave", me, n, Y), Q.target = ft, Q.relatedTarget = R, se = null, ki(Y) === F && (ge = new ge(P, T + "enter", ke, n, Y), ge.target = R, ge.relatedTarget = ft, se = ge), ft = se, me && ke) t: {
              for (ge = me, P = ke, T = 0, R = ge; R; R = Hi(R)) T++;
              for (R = 0, se = P; se; se = Hi(se)) R++;
              for (; 0 < T - R; ) ge = Hi(ge), T--;
              for (; 0 < R - T; ) P = Hi(P), R--;
              for (; T--; ) {
                if (ge === P || P !== null && ge === P.alternate) break t;
                ge = Hi(ge), P = Hi(P);
              }
              ge = null;
            }
            else ge = null;
            me !== null && lc(Z, Q, me, ge, !1), ke !== null && ft !== null && lc(Z, ft, ke, ge, !0);
          }
        }
        e: {
          if (Q = F ? Wi(F) : window, me = Q.nodeName && Q.nodeName.toLowerCase(), me === "select" || me === "input" && Q.type === "file") var je = vm;
          else if (Vu(Q)) if (Ku) je = jm;
          else {
            je = ym;
            var Te = km;
          }
          else (me = Q.nodeName) && me.toLowerCase() === "input" && (Q.type === "checkbox" || Q.type === "radio") && (je = gm);
          if (je && (je = je(e, F))) {
            Bu(Z, je, n, Y);
            break e;
          }
          Te && Te(e, Q, F), e === "focusout" && (Te = Q._wrapperState) && Te.controlled && Q.type === "number" && He(Q, "number", Q.value);
        }
        switch (Te = F ? Wi(F) : window, e) {
          case "focusin":
            (Vu(Te) || Te.contentEditable === "true") && (Ki = Te, po = F, Fr = null);
            break;
          case "focusout":
            Fr = po = Ki = null;
            break;
          case "mousedown":
            vo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vo = !1, Xu(Z, n, Y);
            break;
          case "selectionchange":
            if (Sm) break;
          case "keydown":
          case "keyup":
            Xu(Z, n, Y);
        }
        var Me;
        if (co) e: {
          switch (e) {
            case "compositionstart":
              var Ae = "onCompositionStart";
              break e;
            case "compositionend":
              Ae = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Ae = "onCompositionUpdate";
              break e;
          }
          Ae = void 0;
        }
        else Bi ? Du(e, n) && (Ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && ($u && n.locale !== "ko" && (Bi || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && Bi && (Me = Au()) : (Qn = Y, ro = "value" in Qn ? Qn.value : Qn.textContent, Bi = !0)), Te = Vs(F, Ae), 0 < Te.length && (Ae = new Ru(Ae, e, null, n, Y), Z.push({ event: Ae, listeners: Te }), Me ? Ae.data = Me : (Me = zu(n), Me !== null && (Ae.data = Me)))), (Me = dm ? fm(e, n) : hm(e, n)) && (F = Vs(F, "onBeforeInput"), 0 < F.length && (Y = new Ru("onBeforeInput", "beforeinput", null, n, Y), Z.push({ event: Y, listeners: F }), Y.data = Me));
      }
      ac(Z, t);
    });
  }
  function zr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Vs(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e, u = l.stateNode;
      l.tag === 5 && u !== null && (l = u, u = pi(e, n), u != null && s.unshift(zr(e, u, l)), u = pi(e, t), u != null && s.push(zr(e, u, l))), e = e.return;
    }
    return s;
  }
  function Hi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function lc(e, t, n, s, l) {
    for (var u = t._reactName, m = []; n !== null && n !== s; ) {
      var y = n, E = y.alternate, F = y.stateNode;
      if (E !== null && E === s) break;
      y.tag === 5 && F !== null && (y = F, l ? (E = pi(n, u), E != null && m.unshift(zr(n, E, y))) : l || (E = pi(n, u), E != null && m.push(zr(n, E, y)))), n = n.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var Tm = /\r\n?/g, Mm = /\u0000|\uFFFD/g;
  function uc(e) {
    return (typeof e == "string" ? e : "" + e).replace(Tm, `
`).replace(Mm, "");
  }
  function Bs(e, t, n) {
    if (t = uc(t), uc(e) !== t && n) throw Error(o(425));
  }
  function Ks() {
  }
  var wo = null, So = null;
  function No(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Eo = typeof setTimeout == "function" ? setTimeout : void 0, bm = typeof clearTimeout == "function" ? clearTimeout : void 0, cc = typeof Promise == "function" ? Promise : void 0, _m = typeof queueMicrotask == "function" ? queueMicrotask : typeof cc < "u" ? function(e) {
    return cc.resolve(null).then(e).catch(Am);
  } : Eo;
  function Am(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Co(e, t) {
    var n = t, s = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (s === 0) {
          e.removeChild(l), _r(t);
          return;
        }
        s--;
      } else n !== "$" && n !== "$?" && n !== "$!" || s++;
      n = l;
    } while (n);
    _r(t);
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
  function dc(e) {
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
  var Gi = Math.random().toString(36).slice(2), jn = "__reactFiber$" + Gi, Vr = "__reactProps$" + Gi, _n = "__reactContainer$" + Gi, To = "__reactEvents$" + Gi, Pm = "__reactListeners$" + Gi, Lm = "__reactHandles$" + Gi;
  function ki(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = dc(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = dc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Br(e) {
    return e = e[jn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Wi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Us(e) {
    return e[Vr] || null;
  }
  var Mo = [], Qi = -1;
  function Xn(e) {
    return { current: e };
  }
  function it(e) {
    0 > Qi || (e.current = Mo[Qi], Mo[Qi] = null, Qi--);
  }
  function qe(e, t) {
    Qi++, Mo[Qi] = e.current, e.current = t;
  }
  var Zn = {}, bt = Xn(Zn), zt = Xn(!1), yi = Zn;
  function Yi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Zn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, u;
    for (u in n) l[u] = t[u];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Vt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Hs() {
    it(zt), it(bt);
  }
  function fc(e, t, n) {
    if (bt.current !== Zn) throw Error(o(168));
    qe(bt, t), qe(zt, n);
  }
  function hc(e, t, n) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, U(e) || "Unknown", l));
    return q({}, n, s);
  }
  function Gs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Zn, yi = bt.current, qe(bt, e), qe(zt, zt.current), !0;
  }
  function mc(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = hc(e, t, yi), s.__reactInternalMemoizedMergedChildContext = e, it(zt), it(bt), qe(bt, e)) : it(zt), qe(zt, n);
  }
  var An = null, Ws = !1, bo = !1;
  function pc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function Rm(e) {
    Ws = !0, pc(e);
  }
  function qn() {
    if (!bo && An !== null) {
      bo = !0;
      var e = 0, t = We;
      try {
        var n = An;
        for (We = 1; e < n.length; e++) {
          var s = n[e];
          do
            s = s(!0);
          while (s !== null);
        }
        An = null, Ws = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), Et(gn, qn), l;
      } finally {
        We = t, bo = !1;
      }
    }
    return null;
  }
  var Ji = [], Xi = 0, Qs = null, Ys = 0, en = [], tn = 0, gi = null, Pn = 1, Ln = "";
  function ji(e, t) {
    Ji[Xi++] = Ys, Ji[Xi++] = Qs, Qs = e, Ys = t;
  }
  function vc(e, t, n) {
    en[tn++] = Pn, en[tn++] = Ln, en[tn++] = gi, gi = e;
    var s = Pn;
    e = Ln;
    var l = 32 - ht(s) - 1;
    s &= ~(1 << l), n += 1;
    var u = 32 - ht(t) + l;
    if (30 < u) {
      var m = l - l % 5;
      u = (s & (1 << m) - 1).toString(32), s >>= m, l -= m, Pn = 1 << 32 - ht(t) + l | n << l | s, Ln = u + e;
    } else Pn = 1 << u | n << l | s, Ln = e;
  }
  function _o(e) {
    e.return !== null && (ji(e, 1), vc(e, 1, 0));
  }
  function Ao(e) {
    for (; e === Qs; ) Qs = Ji[--Xi], Ji[Xi] = null, Ys = Ji[--Xi], Ji[Xi] = null;
    for (; e === gi; ) gi = en[--tn], en[tn] = null, Ln = en[--tn], en[tn] = null, Pn = en[--tn], en[tn] = null;
  }
  var Qt = null, Yt = null, rt = !1, hn = null;
  function kc(e, t) {
    var n = an(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function yc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = Jn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = gi !== null ? { id: Pn, overflow: Ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = an(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Qt = e, Yt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Po(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Lo(e) {
    if (rt) {
      var t = Yt;
      if (t) {
        var n = t;
        if (!yc(e, t)) {
          if (Po(e)) throw Error(o(418));
          t = Jn(n.nextSibling);
          var s = Qt;
          t && yc(e, t) ? kc(s, n) : (e.flags = e.flags & -4097 | 2, rt = !1, Qt = e);
        }
      } else {
        if (Po(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, rt = !1, Qt = e;
      }
    }
  }
  function gc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Qt = e;
  }
  function Js(e) {
    if (e !== Qt) return !1;
    if (!rt) return gc(e), rt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !No(e.type, e.memoizedProps)), t && (t = Yt)) {
      if (Po(e)) throw jc(), Error(o(418));
      for (; t; ) kc(e, t), t = Jn(t.nextSibling);
    }
    if (gc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Yt = Jn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Yt = null;
      }
    } else Yt = Qt ? Jn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function jc() {
    for (var e = Yt; e; ) e = Jn(e.nextSibling);
  }
  function Zi() {
    Yt = Qt = null, rt = !1;
  }
  function Ro(e) {
    hn === null ? hn = [e] : hn.push(e);
  }
  var Om = V.ReactCurrentBatchConfig;
  function Kr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, u = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === u ? t.ref : (t = function(m) {
          var y = l.refs;
          m === null ? delete y[u] : y[u] = m;
        }, t._stringRef = u, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Xs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function xc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function wc(e) {
    function t(P, T) {
      if (e) {
        var R = P.deletions;
        R === null ? (P.deletions = [T], P.flags |= 16) : R.push(T);
      }
    }
    function n(P, T) {
      if (!e) return null;
      for (; T !== null; ) t(P, T), T = T.sibling;
      return null;
    }
    function s(P, T) {
      for (P = /* @__PURE__ */ new Map(); T !== null; ) T.key !== null ? P.set(T.key, T) : P.set(T.index, T), T = T.sibling;
      return P;
    }
    function l(P, T) {
      return P = oi(P, T), P.index = 0, P.sibling = null, P;
    }
    function u(P, T, R) {
      return P.index = R, e ? (R = P.alternate, R !== null ? (R = R.index, R < T ? (P.flags |= 2, T) : R) : (P.flags |= 2, T)) : (P.flags |= 1048576, T);
    }
    function m(P) {
      return e && P.alternate === null && (P.flags |= 2), P;
    }
    function y(P, T, R, se) {
      return T === null || T.tag !== 6 ? (T = El(R, P.mode, se), T.return = P, T) : (T = l(T, R), T.return = P, T);
    }
    function E(P, T, R, se) {
      var je = R.type;
      return je === O ? Y(P, T, R.props.children, se, R.key) : T !== null && (T.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && xc(je) === T.type) ? (se = l(T, R.props), se.ref = Kr(P, T, R), se.return = P, se) : (se = xa(R.type, R.key, R.props, null, P.mode, se), se.ref = Kr(P, T, R), se.return = P, se);
    }
    function F(P, T, R, se) {
      return T === null || T.tag !== 4 || T.stateNode.containerInfo !== R.containerInfo || T.stateNode.implementation !== R.implementation ? (T = Cl(R, P.mode, se), T.return = P, T) : (T = l(T, R.children || []), T.return = P, T);
    }
    function Y(P, T, R, se, je) {
      return T === null || T.tag !== 7 ? (T = Mi(R, P.mode, se, je), T.return = P, T) : (T = l(T, R), T.return = P, T);
    }
    function Z(P, T, R) {
      if (typeof T == "string" && T !== "" || typeof T == "number") return T = El("" + T, P.mode, R), T.return = P, T;
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case B:
            return R = xa(T.type, T.key, T.props, null, P.mode, R), R.ref = Kr(P, null, T), R.return = P, R;
          case I:
            return T = Cl(T, P.mode, R), T.return = P, T;
          case ue:
            var se = T._init;
            return Z(P, se(T._payload), R);
        }
        if (et(T) || le(T)) return T = Mi(T, P.mode, R, null), T.return = P, T;
        Xs(P, T);
      }
      return null;
    }
    function Q(P, T, R, se) {
      var je = T !== null ? T.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number") return je !== null ? null : y(P, T, "" + R, se);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case B:
            return R.key === je ? E(P, T, R, se) : null;
          case I:
            return R.key === je ? F(P, T, R, se) : null;
          case ue:
            return je = R._init, Q(
              P,
              T,
              je(R._payload),
              se
            );
        }
        if (et(R) || le(R)) return je !== null ? null : Y(P, T, R, se, null);
        Xs(P, R);
      }
      return null;
    }
    function me(P, T, R, se, je) {
      if (typeof se == "string" && se !== "" || typeof se == "number") return P = P.get(R) || null, y(T, P, "" + se, je);
      if (typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case B:
            return P = P.get(se.key === null ? R : se.key) || null, E(T, P, se, je);
          case I:
            return P = P.get(se.key === null ? R : se.key) || null, F(T, P, se, je);
          case ue:
            var Te = se._init;
            return me(P, T, R, Te(se._payload), je);
        }
        if (et(se) || le(se)) return P = P.get(R) || null, Y(T, P, se, je, null);
        Xs(T, se);
      }
      return null;
    }
    function ke(P, T, R, se) {
      for (var je = null, Te = null, Me = T, Ae = T = 0, St = null; Me !== null && Ae < R.length; Ae++) {
        Me.index > Ae ? (St = Me, Me = null) : St = Me.sibling;
        var Be = Q(P, Me, R[Ae], se);
        if (Be === null) {
          Me === null && (Me = St);
          break;
        }
        e && Me && Be.alternate === null && t(P, Me), T = u(Be, T, Ae), Te === null ? je = Be : Te.sibling = Be, Te = Be, Me = St;
      }
      if (Ae === R.length) return n(P, Me), rt && ji(P, Ae), je;
      if (Me === null) {
        for (; Ae < R.length; Ae++) Me = Z(P, R[Ae], se), Me !== null && (T = u(Me, T, Ae), Te === null ? je = Me : Te.sibling = Me, Te = Me);
        return rt && ji(P, Ae), je;
      }
      for (Me = s(P, Me); Ae < R.length; Ae++) St = me(Me, P, Ae, R[Ae], se), St !== null && (e && St.alternate !== null && Me.delete(St.key === null ? Ae : St.key), T = u(St, T, Ae), Te === null ? je = St : Te.sibling = St, Te = St);
      return e && Me.forEach(function(li) {
        return t(P, li);
      }), rt && ji(P, Ae), je;
    }
    function ge(P, T, R, se) {
      var je = le(R);
      if (typeof je != "function") throw Error(o(150));
      if (R = je.call(R), R == null) throw Error(o(151));
      for (var Te = je = null, Me = T, Ae = T = 0, St = null, Be = R.next(); Me !== null && !Be.done; Ae++, Be = R.next()) {
        Me.index > Ae ? (St = Me, Me = null) : St = Me.sibling;
        var li = Q(P, Me, Be.value, se);
        if (li === null) {
          Me === null && (Me = St);
          break;
        }
        e && Me && li.alternate === null && t(P, Me), T = u(li, T, Ae), Te === null ? je = li : Te.sibling = li, Te = li, Me = St;
      }
      if (Be.done) return n(
        P,
        Me
      ), rt && ji(P, Ae), je;
      if (Me === null) {
        for (; !Be.done; Ae++, Be = R.next()) Be = Z(P, Be.value, se), Be !== null && (T = u(Be, T, Ae), Te === null ? je = Be : Te.sibling = Be, Te = Be);
        return rt && ji(P, Ae), je;
      }
      for (Me = s(P, Me); !Be.done; Ae++, Be = R.next()) Be = me(Me, P, Ae, Be.value, se), Be !== null && (e && Be.alternate !== null && Me.delete(Be.key === null ? Ae : Be.key), T = u(Be, T, Ae), Te === null ? je = Be : Te.sibling = Be, Te = Be);
      return e && Me.forEach(function(mp) {
        return t(P, mp);
      }), rt && ji(P, Ae), je;
    }
    function ft(P, T, R, se) {
      if (typeof R == "object" && R !== null && R.type === O && R.key === null && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case B:
            e: {
              for (var je = R.key, Te = T; Te !== null; ) {
                if (Te.key === je) {
                  if (je = R.type, je === O) {
                    if (Te.tag === 7) {
                      n(P, Te.sibling), T = l(Te, R.props.children), T.return = P, P = T;
                      break e;
                    }
                  } else if (Te.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && xc(je) === Te.type) {
                    n(P, Te.sibling), T = l(Te, R.props), T.ref = Kr(P, Te, R), T.return = P, P = T;
                    break e;
                  }
                  n(P, Te);
                  break;
                } else t(P, Te);
                Te = Te.sibling;
              }
              R.type === O ? (T = Mi(R.props.children, P.mode, se, R.key), T.return = P, P = T) : (se = xa(R.type, R.key, R.props, null, P.mode, se), se.ref = Kr(P, T, R), se.return = P, P = se);
            }
            return m(P);
          case I:
            e: {
              for (Te = R.key; T !== null; ) {
                if (T.key === Te) if (T.tag === 4 && T.stateNode.containerInfo === R.containerInfo && T.stateNode.implementation === R.implementation) {
                  n(P, T.sibling), T = l(T, R.children || []), T.return = P, P = T;
                  break e;
                } else {
                  n(P, T);
                  break;
                }
                else t(P, T);
                T = T.sibling;
              }
              T = Cl(R, P.mode, se), T.return = P, P = T;
            }
            return m(P);
          case ue:
            return Te = R._init, ft(P, T, Te(R._payload), se);
        }
        if (et(R)) return ke(P, T, R, se);
        if (le(R)) return ge(P, T, R, se);
        Xs(P, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" ? (R = "" + R, T !== null && T.tag === 6 ? (n(P, T.sibling), T = l(T, R), T.return = P, P = T) : (n(P, T), T = El(R, P.mode, se), T.return = P, P = T), m(P)) : n(P, T);
    }
    return ft;
  }
  var qi = wc(!0), Sc = wc(!1), Zs = Xn(null), qs = null, er = null, Oo = null;
  function $o() {
    Oo = er = qs = null;
  }
  function Fo(e) {
    var t = Zs.current;
    it(Zs), e._currentValue = t;
  }
  function Io(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function tr(e, t) {
    qs = e, Oo = er = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Bt = !0), e.firstContext = null);
  }
  function nn(e) {
    var t = e._currentValue;
    if (Oo !== e) if (e = { context: e, memoizedValue: t, next: null }, er === null) {
      if (qs === null) throw Error(o(308));
      er = e, qs.dependencies = { lanes: 0, firstContext: e };
    } else er = er.next = e;
    return t;
  }
  var xi = null;
  function Do(e) {
    xi === null ? xi = [e] : xi.push(e);
  }
  function Nc(e, t, n, s) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Do(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, s);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ei = !1;
  function zo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ec(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ti(e, t, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (ze & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Rn(e, n);
    }
    return l = s.interleaved, l === null ? (t.next = t, Do(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Rn(e, n);
  }
  function ea(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, qa(e, n);
    }
  }
  function Cc(e, t) {
    var n = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, n === s)) {
      var l = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var m = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          u === null ? l = u = m : u = u.next = m, n = n.next;
        } while (n !== null);
        u === null ? l = u = t : u = u.next = t;
      } else l = u = t;
      n = { baseState: s.baseState, firstBaseUpdate: l, lastBaseUpdate: u, shared: s.shared, effects: s.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function ta(e, t, n, s) {
    var l = e.updateQueue;
    ei = !1;
    var u = l.firstBaseUpdate, m = l.lastBaseUpdate, y = l.shared.pending;
    if (y !== null) {
      l.shared.pending = null;
      var E = y, F = E.next;
      E.next = null, m === null ? u = F : m.next = F, m = E;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, y = Y.lastBaseUpdate, y !== m && (y === null ? Y.firstBaseUpdate = F : y.next = F, Y.lastBaseUpdate = E));
    }
    if (u !== null) {
      var Z = l.baseState;
      m = 0, Y = F = E = null, y = u;
      do {
        var Q = y.lane, me = y.eventTime;
        if ((s & Q) === Q) {
          Y !== null && (Y = Y.next = {
            eventTime: me,
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          });
          e: {
            var ke = e, ge = y;
            switch (Q = t, me = n, ge.tag) {
              case 1:
                if (ke = ge.payload, typeof ke == "function") {
                  Z = ke.call(me, Z, Q);
                  break e;
                }
                Z = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = ge.payload, Q = typeof ke == "function" ? ke.call(me, Z, Q) : ke, Q == null) break e;
                Z = q({}, Z, Q);
                break e;
              case 2:
                ei = !0;
            }
          }
          y.callback !== null && y.lane !== 0 && (e.flags |= 64, Q = l.effects, Q === null ? l.effects = [y] : Q.push(y));
        } else me = { eventTime: me, lane: Q, tag: y.tag, payload: y.payload, callback: y.callback, next: null }, Y === null ? (F = Y = me, E = Z) : Y = Y.next = me, m |= Q;
        if (y = y.next, y === null) {
          if (y = l.shared.pending, y === null) break;
          Q = y, y = Q.next, Q.next = null, l.lastBaseUpdate = Q, l.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (E = Z), l.baseState = E, l.firstBaseUpdate = F, l.lastBaseUpdate = Y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          m |= l.lane, l = l.next;
        while (l !== t);
      } else u === null && (l.shared.lanes = 0);
      Ni |= m, e.lanes = m, e.memoizedState = Z;
    }
  }
  function Tc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = n, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var Ur = {}, xn = Xn(Ur), Hr = Xn(Ur), Gr = Xn(Ur);
  function wi(e) {
    if (e === Ur) throw Error(o(174));
    return e;
  }
  function Vo(e, t) {
    switch (qe(Gr, t), qe(Hr, e), qe(xn, Ur), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Zt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Zt(t, e);
    }
    it(xn), qe(xn, t);
  }
  function nr() {
    it(xn), it(Hr), it(Gr);
  }
  function Mc(e) {
    wi(Gr.current);
    var t = wi(xn.current), n = Zt(t, e.type);
    t !== n && (qe(Hr, e), qe(xn, n));
  }
  function Bo(e) {
    Hr.current === e && (it(xn), it(Hr));
  }
  var lt = Xn(0);
  function na(e) {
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
  var Ko = [];
  function Uo() {
    for (var e = 0; e < Ko.length; e++) Ko[e]._workInProgressVersionPrimary = null;
    Ko.length = 0;
  }
  var ia = V.ReactCurrentDispatcher, Ho = V.ReactCurrentBatchConfig, Si = 0, ut = null, kt = null, xt = null, ra = !1, Wr = !1, Qr = 0, $m = 0;
  function _t() {
    throw Error(o(321));
  }
  function Go(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
    return !0;
  }
  function Wo(e, t, n, s, l, u) {
    if (Si = u, ut = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ia.current = e === null || e.memoizedState === null ? zm : Vm, e = n(s, l), Wr) {
      u = 0;
      do {
        if (Wr = !1, Qr = 0, 25 <= u) throw Error(o(301));
        u += 1, xt = kt = null, t.updateQueue = null, ia.current = Bm, e = n(s, l);
      } while (Wr);
    }
    if (ia.current = oa, t = kt !== null && kt.next !== null, Si = 0, xt = kt = ut = null, ra = !1, t) throw Error(o(300));
    return e;
  }
  function Qo() {
    var e = Qr !== 0;
    return Qr = 0, e;
  }
  function wn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return xt === null ? ut.memoizedState = xt = e : xt = xt.next = e, xt;
  }
  function rn() {
    if (kt === null) {
      var e = ut.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = kt.next;
    var t = xt === null ? ut.memoizedState : xt.next;
    if (t !== null) xt = t, kt = e;
    else {
      if (e === null) throw Error(o(310));
      kt = e, e = { memoizedState: kt.memoizedState, baseState: kt.baseState, baseQueue: kt.baseQueue, queue: kt.queue, next: null }, xt === null ? ut.memoizedState = xt = e : xt = xt.next = e;
    }
    return xt;
  }
  function Yr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Yo(e) {
    var t = rn(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = kt, l = s.baseQueue, u = n.pending;
    if (u !== null) {
      if (l !== null) {
        var m = l.next;
        l.next = u.next, u.next = m;
      }
      s.baseQueue = l = u, n.pending = null;
    }
    if (l !== null) {
      u = l.next, s = s.baseState;
      var y = m = null, E = null, F = u;
      do {
        var Y = F.lane;
        if ((Si & Y) === Y) E !== null && (E = E.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), s = F.hasEagerState ? F.eagerState : e(s, F.action);
        else {
          var Z = {
            lane: Y,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          E === null ? (y = E = Z, m = s) : E = E.next = Z, ut.lanes |= Y, Ni |= Y;
        }
        F = F.next;
      } while (F !== null && F !== u);
      E === null ? m = s : E.next = y, fn(s, t.memoizedState) || (Bt = !0), t.memoizedState = s, t.baseState = m, t.baseQueue = E, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        u = l.lane, ut.lanes |= u, Ni |= u, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Jo(e) {
    var t = rn(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = n.dispatch, l = n.pending, u = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var m = l = l.next;
      do
        u = e(u, m.action), m = m.next;
      while (m !== l);
      fn(u, t.memoizedState) || (Bt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, s];
  }
  function bc() {
  }
  function _c(e, t) {
    var n = ut, s = rn(), l = t(), u = !fn(s.memoizedState, l);
    if (u && (s.memoizedState = l, Bt = !0), s = s.queue, Xo(Lc.bind(null, n, s, e), [e]), s.getSnapshot !== t || u || xt !== null && xt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Jr(9, Pc.bind(null, n, s, l, t), void 0, null), wt === null) throw Error(o(349));
      (Si & 30) !== 0 || Ac(n, t, l);
    }
    return l;
  }
  function Ac(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Pc(e, t, n, s) {
    t.value = n, t.getSnapshot = s, Rc(t) && Oc(e);
  }
  function Lc(e, t, n) {
    return n(function() {
      Rc(t) && Oc(e);
    });
  }
  function Rc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !fn(e, n);
    } catch {
      return !0;
    }
  }
  function Oc(e) {
    var t = Rn(e, 1);
    t !== null && kn(t, e, 1, -1);
  }
  function $c(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Yr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Dm.bind(null, ut, e), [t.memoizedState, e];
  }
  function Jr(e, t, n, s) {
    return e = { tag: e, create: t, destroy: n, deps: s, next: null }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function Fc() {
    return rn().memoizedState;
  }
  function sa(e, t, n, s) {
    var l = wn();
    ut.flags |= e, l.memoizedState = Jr(1 | t, n, void 0, s === void 0 ? null : s);
  }
  function aa(e, t, n, s) {
    var l = rn();
    s = s === void 0 ? null : s;
    var u = void 0;
    if (kt !== null) {
      var m = kt.memoizedState;
      if (u = m.destroy, s !== null && Go(s, m.deps)) {
        l.memoizedState = Jr(t, n, u, s);
        return;
      }
    }
    ut.flags |= e, l.memoizedState = Jr(1 | t, n, u, s);
  }
  function Ic(e, t) {
    return sa(8390656, 8, e, t);
  }
  function Xo(e, t) {
    return aa(2048, 8, e, t);
  }
  function Dc(e, t) {
    return aa(4, 2, e, t);
  }
  function zc(e, t) {
    return aa(4, 4, e, t);
  }
  function Vc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Bc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, aa(4, 4, Vc.bind(null, t, e), n);
  }
  function Zo() {
  }
  function Kc(e, t) {
    var n = rn();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Go(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function Uc(e, t) {
    var n = rn();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Go(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Hc(e, t, n) {
    return (Si & 21) === 0 ? (e.baseState && (e.baseState = !1, Bt = !0), e.memoizedState = n) : (fn(n, t) || (n = xu(), ut.lanes |= n, Ni |= n, e.baseState = !0), t);
  }
  function Fm(e, t) {
    var n = We;
    We = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = Ho.transition;
    Ho.transition = {};
    try {
      e(!1), t();
    } finally {
      We = n, Ho.transition = s;
    }
  }
  function Gc() {
    return rn().memoizedState;
  }
  function Im(e, t, n) {
    var s = si(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, Wc(e)) Qc(t, n);
    else if (n = Nc(e, t, n, s), n !== null) {
      var l = $t();
      kn(n, e, s, l), Yc(n, t, s);
    }
  }
  function Dm(e, t, n) {
    var s = si(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Wc(e)) Qc(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
        var m = t.lastRenderedState, y = u(m, n);
        if (l.hasEagerState = !0, l.eagerState = y, fn(y, m)) {
          var E = t.interleaved;
          E === null ? (l.next = l, Do(t)) : (l.next = E.next, E.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Nc(e, t, l, s), n !== null && (l = $t(), kn(n, e, s, l), Yc(n, t, s));
    }
  }
  function Wc(e) {
    var t = e.alternate;
    return e === ut || t !== null && t === ut;
  }
  function Qc(e, t) {
    Wr = ra = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Yc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, qa(e, n);
    }
  }
  var oa = { readContext: nn, useCallback: _t, useContext: _t, useEffect: _t, useImperativeHandle: _t, useInsertionEffect: _t, useLayoutEffect: _t, useMemo: _t, useReducer: _t, useRef: _t, useState: _t, useDebugValue: _t, useDeferredValue: _t, useTransition: _t, useMutableSource: _t, useSyncExternalStore: _t, useId: _t, unstable_isNewReconciler: !1 }, zm = { readContext: nn, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: nn, useEffect: Ic, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, sa(
      4194308,
      4,
      Vc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return sa(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return sa(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var s = wn();
    return t = n !== void 0 ? n(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = Im.bind(null, ut, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: $c, useDebugValue: Zo, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = $c(!1), t = e[0];
    return e = Fm.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var s = ut, l = wn();
    if (rt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), wt === null) throw Error(o(349));
      (Si & 30) !== 0 || Ac(s, t, n);
    }
    l.memoizedState = n;
    var u = { value: n, getSnapshot: t };
    return l.queue = u, Ic(Lc.bind(
      null,
      s,
      u,
      e
    ), [e]), s.flags |= 2048, Jr(9, Pc.bind(null, s, u, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = wt.identifierPrefix;
    if (rt) {
      var n = Ln, s = Pn;
      n = (s & ~(1 << 32 - ht(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Qr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = $m++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Vm = {
    readContext: nn,
    useCallback: Kc,
    useContext: nn,
    useEffect: Xo,
    useImperativeHandle: Bc,
    useInsertionEffect: Dc,
    useLayoutEffect: zc,
    useMemo: Uc,
    useReducer: Yo,
    useRef: Fc,
    useState: function() {
      return Yo(Yr);
    },
    useDebugValue: Zo,
    useDeferredValue: function(e) {
      var t = rn();
      return Hc(t, kt.memoizedState, e);
    },
    useTransition: function() {
      var e = Yo(Yr)[0], t = rn().memoizedState;
      return [e, t];
    },
    useMutableSource: bc,
    useSyncExternalStore: _c,
    useId: Gc,
    unstable_isNewReconciler: !1
  }, Bm = { readContext: nn, useCallback: Kc, useContext: nn, useEffect: Xo, useImperativeHandle: Bc, useInsertionEffect: Dc, useLayoutEffect: zc, useMemo: Uc, useReducer: Jo, useRef: Fc, useState: function() {
    return Jo(Yr);
  }, useDebugValue: Zo, useDeferredValue: function(e) {
    var t = rn();
    return kt === null ? t.memoizedState = e : Hc(t, kt.memoizedState, e);
  }, useTransition: function() {
    var e = Jo(Yr)[0], t = rn().memoizedState;
    return [e, t];
  }, useMutableSource: bc, useSyncExternalStore: _c, useId: Gc, unstable_isNewReconciler: !1 };
  function mn(e, t) {
    if (e && e.defaultProps) {
      t = q({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function qo(e, t, n, s) {
    t = e.memoizedState, n = n(s, t), n = n == null ? t : q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var la = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = $t(), l = si(e), u = On(s, l);
    u.payload = t, n != null && (u.callback = n), t = ti(e, u, l), t !== null && (kn(t, e, l, s), ea(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = $t(), l = si(e), u = On(s, l);
    u.tag = 1, u.payload = t, n != null && (u.callback = n), t = ti(e, u, l), t !== null && (kn(t, e, l, s), ea(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = $t(), s = si(e), l = On(n, s);
    l.tag = 2, t != null && (l.callback = t), t = ti(e, l, s), t !== null && (kn(t, e, s, n), ea(t, e, s));
  } };
  function Jc(e, t, n, s, l, u, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, u, m) : t.prototype && t.prototype.isPureReactComponent ? !$r(n, s) || !$r(l, u) : !0;
  }
  function Xc(e, t, n) {
    var s = !1, l = Zn, u = t.contextType;
    return typeof u == "object" && u !== null ? u = nn(u) : (l = Vt(t) ? yi : bt.current, s = t.contextTypes, u = (s = s != null) ? Yi(e, l) : Zn), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = la, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function Zc(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && la.enqueueReplaceState(t, t.state, null);
  }
  function el(e, t, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, zo(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? l.context = nn(u) : (u = Vt(t) ? yi : bt.current, l.context = Yi(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (qo(e, t, u, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && la.enqueueReplaceState(l, l.state, null), ta(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function ir(e, t) {
    try {
      var n = "", s = t;
      do
        n += we(s), s = s.return;
      while (s);
      var l = n;
    } catch (u) {
      l = `
Error generating stack: ` + u.message + `
` + u.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function tl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function nl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Km = typeof WeakMap == "function" ? WeakMap : Map;
  function qc(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var s = t.value;
    return n.callback = function() {
      pa || (pa = !0, kl = s), nl(e, t);
    }, n;
  }
  function ed(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      n.payload = function() {
        return s(l);
      }, n.callback = function() {
        nl(e, t);
      };
    }
    var u = e.stateNode;
    return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
      nl(e, t), typeof s != "function" && (ii === null ? ii = /* @__PURE__ */ new Set([this]) : ii.add(this));
      var m = t.stack;
      this.componentDidCatch(t.value, { componentStack: m !== null ? m : "" });
    }), n;
  }
  function td(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new Km();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(n) || (l.add(n), e = ip.bind(null, e, t, n), t.then(e, e));
  }
  function nd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function id(e, t, n, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ti(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Um = V.ReactCurrentOwner, Bt = !1;
  function Ot(e, t, n, s) {
    t.child = e === null ? Sc(t, null, n, s) : qi(t, e.child, n, s);
  }
  function rd(e, t, n, s, l) {
    n = n.render;
    var u = t.ref;
    return tr(t, l), s = Wo(e, t, n, s, u, l), n = Qo(), e !== null && !Bt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (rt && n && _o(t), t.flags |= 1, Ot(e, t, s, l), t.child);
  }
  function sd(e, t, n, s, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Nl(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, ad(e, t, u, s, l)) : (e = xa(n.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & l) === 0) {
      var m = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : $r, n(m, s) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = oi(u, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ad(e, t, n, s, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if ($r(u, s) && e.ref === t.ref) if (Bt = !1, t.pendingProps = s = u, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Bt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return il(e, t, n, s, l);
  }
  function od(e, t, n) {
    var s = t.pendingProps, l = s.children, u = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, qe(sr, Jt), Jt |= n;
    else {
      if ((n & 1073741824) === 0) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, qe(sr, Jt), Jt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = u !== null ? u.baseLanes : n, qe(sr, Jt), Jt |= s;
    }
    else u !== null ? (s = u.baseLanes | n, t.memoizedState = null) : s = n, qe(sr, Jt), Jt |= s;
    return Ot(e, t, l, n), t.child;
  }
  function ld(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function il(e, t, n, s, l) {
    var u = Vt(n) ? yi : bt.current;
    return u = Yi(t, u), tr(t, l), n = Wo(e, t, n, s, u, l), s = Qo(), e !== null && !Bt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (rt && s && _o(t), t.flags |= 1, Ot(e, t, n, l), t.child);
  }
  function ud(e, t, n, s, l) {
    if (Vt(n)) {
      var u = !0;
      Gs(t);
    } else u = !1;
    if (tr(t, l), t.stateNode === null) ca(e, t), Xc(t, n, s), el(t, n, s, l), s = !0;
    else if (e === null) {
      var m = t.stateNode, y = t.memoizedProps;
      m.props = y;
      var E = m.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = nn(F) : (F = Vt(n) ? yi : bt.current, F = Yi(t, F));
      var Y = n.getDerivedStateFromProps, Z = typeof Y == "function" || typeof m.getSnapshotBeforeUpdate == "function";
      Z || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (y !== s || E !== F) && Zc(t, m, s, F), ei = !1;
      var Q = t.memoizedState;
      m.state = Q, ta(t, s, m, l), E = t.memoizedState, y !== s || Q !== E || zt.current || ei ? (typeof Y == "function" && (qo(t, n, Y, s), E = t.memoizedState), (y = ei || Jc(t, n, y, s, Q, E, F)) ? (Z || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount()), typeof m.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof m.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = E), m.props = s, m.state = E, m.context = F, s = y) : (typeof m.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      m = t.stateNode, Ec(e, t), y = t.memoizedProps, F = t.type === t.elementType ? y : mn(t.type, y), m.props = F, Z = t.pendingProps, Q = m.context, E = n.contextType, typeof E == "object" && E !== null ? E = nn(E) : (E = Vt(n) ? yi : bt.current, E = Yi(t, E));
      var me = n.getDerivedStateFromProps;
      (Y = typeof me == "function" || typeof m.getSnapshotBeforeUpdate == "function") || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (y !== Z || Q !== E) && Zc(t, m, s, E), ei = !1, Q = t.memoizedState, m.state = Q, ta(t, s, m, l);
      var ke = t.memoizedState;
      y !== Z || Q !== ke || zt.current || ei ? (typeof me == "function" && (qo(t, n, me, s), ke = t.memoizedState), (F = ei || Jc(t, n, F, s, Q, ke, E) || !1) ? (Y || typeof m.UNSAFE_componentWillUpdate != "function" && typeof m.componentWillUpdate != "function" || (typeof m.componentWillUpdate == "function" && m.componentWillUpdate(s, ke, E), typeof m.UNSAFE_componentWillUpdate == "function" && m.UNSAFE_componentWillUpdate(s, ke, E)), typeof m.componentDidUpdate == "function" && (t.flags |= 4), typeof m.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof m.componentDidUpdate != "function" || y === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = ke), m.props = s, m.state = ke, m.context = E, s = F) : (typeof m.componentDidUpdate != "function" || y === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return rl(e, t, n, s, u, l);
  }
  function rl(e, t, n, s, l, u) {
    ld(e, t);
    var m = (t.flags & 128) !== 0;
    if (!s && !m) return l && mc(t, n, !1), $n(e, t, u);
    s = t.stateNode, Um.current = t;
    var y = m && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && m ? (t.child = qi(t, e.child, null, u), t.child = qi(t, null, y, u)) : Ot(e, t, y, u), t.memoizedState = s.state, l && mc(t, n, !0), t.child;
  }
  function cd(e) {
    var t = e.stateNode;
    t.pendingContext ? fc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && fc(e, t.context, !1), Vo(e, t.containerInfo);
  }
  function dd(e, t, n, s, l) {
    return Zi(), Ro(l), t.flags |= 256, Ot(e, t, n, s), t.child;
  }
  var sl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function al(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function fd(e, t, n) {
    var s = t.pendingProps, l = lt.current, u = !1, m = (t.flags & 128) !== 0, y;
    if ((y = m) || (y = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), y ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), qe(lt, l & 1), e === null)
      return Lo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (m = s.children, e = s.fallback, u ? (s = t.mode, u = t.child, m = { mode: "hidden", children: m }, (s & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = m) : u = wa(m, s, 0, null), e = Mi(e, s, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = al(n), t.memoizedState = sl, e) : ol(t, m));
    if (l = e.memoizedState, l !== null && (y = l.dehydrated, y !== null)) return Hm(e, t, m, s, y, l, n);
    if (u) {
      u = s.fallback, m = t.mode, l = e.child, y = l.sibling;
      var E = { mode: "hidden", children: s.children };
      return (m & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = E, t.deletions = null) : (s = oi(l, E), s.subtreeFlags = l.subtreeFlags & 14680064), y !== null ? u = oi(y, u) : (u = Mi(u, m, n, null), u.flags |= 2), u.return = t, s.return = t, s.sibling = u, t.child = s, s = u, u = t.child, m = e.child.memoizedState, m = m === null ? al(n) : { baseLanes: m.baseLanes | n, cachePool: null, transitions: m.transitions }, u.memoizedState = m, u.childLanes = e.childLanes & ~n, t.memoizedState = sl, s;
    }
    return u = e.child, e = u.sibling, s = oi(u, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function ol(e, t) {
    return t = wa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ua(e, t, n, s) {
    return s !== null && Ro(s), qi(t, e.child, null, n), e = ol(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Hm(e, t, n, s, l, u, m) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = tl(Error(o(422))), ua(e, t, m, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = s.fallback, l = t.mode, s = wa({ mode: "visible", children: s.children }, l, 0, null), u = Mi(u, l, m, null), u.flags |= 2, s.return = t, u.return = t, s.sibling = u, t.child = s, (t.mode & 1) !== 0 && qi(t, e.child, null, m), t.child.memoizedState = al(m), t.memoizedState = sl, u);
    if ((t.mode & 1) === 0) return ua(e, t, m, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var y = s.dgst;
      return s = y, u = Error(o(419)), s = tl(u, s, void 0), ua(e, t, m, s);
    }
    if (y = (m & e.childLanes) !== 0, Bt || y) {
      if (s = wt, s !== null) {
        switch (m & -m) {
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
        l = (l & (s.suspendedLanes | m)) !== 0 ? 0 : l, l !== 0 && l !== u.retryLane && (u.retryLane = l, Rn(e, l), kn(s, e, l, -1));
      }
      return Sl(), s = tl(Error(o(421))), ua(e, t, m, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = rp.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, Yt = Jn(l.nextSibling), Qt = t, rt = !0, hn = null, e !== null && (en[tn++] = Pn, en[tn++] = Ln, en[tn++] = gi, Pn = e.id, Ln = e.overflow, gi = t), t = ol(t, s.children), t.flags |= 4096, t);
  }
  function hd(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), Io(e.return, t, n);
  }
  function ll(e, t, n, s, l) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = s, u.tail = n, u.tailMode = l);
  }
  function md(e, t, n) {
    var s = t.pendingProps, l = s.revealOrder, u = s.tail;
    if (Ot(e, t, s.children, n), s = lt.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && hd(e, n, t);
        else if (e.tag === 19) hd(e, n, t);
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
    if (qe(lt, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && na(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ll(t, !1, l, n, u);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && na(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        ll(t, !0, n, null, u);
        break;
      case "together":
        ll(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ca(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function $n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Ni |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = oi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = oi(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Gm(e, t, n) {
    switch (t.tag) {
      case 3:
        cd(t), Zi();
        break;
      case 5:
        Mc(t);
        break;
      case 1:
        Vt(t.type) && Gs(t);
        break;
      case 4:
        Vo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        qe(Zs, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (qe(lt, lt.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? fd(e, t, n) : (qe(lt, lt.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        qe(lt, lt.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return md(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), qe(lt, lt.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, od(e, t, n);
    }
    return $n(e, t, n);
  }
  var pd, ul, vd, kd;
  pd = function(e, t) {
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
  }, ul = function() {
  }, vd = function(e, t, n, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, wi(xn.current);
      var u = null;
      switch (n) {
        case "input":
          l = de(e, l), s = de(e, s), u = [];
          break;
        case "select":
          l = q({}, l, { value: void 0 }), s = q({}, s, { value: void 0 }), u = [];
          break;
        case "textarea":
          l = gt(e, l), s = gt(e, s), u = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Ks);
      }
      _e(n, s);
      var m;
      n = null;
      for (F in l) if (!s.hasOwnProperty(F) && l.hasOwnProperty(F) && l[F] != null) if (F === "style") {
        var y = l[F];
        for (m in y) y.hasOwnProperty(m) && (n || (n = {}), n[m] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (d.hasOwnProperty(F) ? u || (u = []) : (u = u || []).push(F, null));
      for (F in s) {
        var E = s[F];
        if (y = l?.[F], s.hasOwnProperty(F) && E !== y && (E != null || y != null)) if (F === "style") if (y) {
          for (m in y) !y.hasOwnProperty(m) || E && E.hasOwnProperty(m) || (n || (n = {}), n[m] = "");
          for (m in E) E.hasOwnProperty(m) && y[m] !== E[m] && (n || (n = {}), n[m] = E[m]);
        } else n || (u || (u = []), u.push(
          F,
          n
        )), n = E;
        else F === "dangerouslySetInnerHTML" ? (E = E ? E.__html : void 0, y = y ? y.__html : void 0, E != null && y !== E && (u = u || []).push(F, E)) : F === "children" ? typeof E != "string" && typeof E != "number" || (u = u || []).push(F, "" + E) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (d.hasOwnProperty(F) ? (E != null && F === "onScroll" && nt("scroll", e), u || y === E || (u = [])) : (u = u || []).push(F, E));
      }
      n && (u = u || []).push("style", n);
      var F = u;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, kd = function(e, t, n, s) {
    n !== s && (t.flags |= 4);
  };
  function Xr(e, t) {
    if (!rt) switch (e.tailMode) {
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
  function At(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, s = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, s |= l.subtreeFlags & 14680064, s |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, s |= l.subtreeFlags, s |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= s, e.childLanes = n, t;
  }
  function Wm(e, t, n) {
    var s = t.pendingProps;
    switch (Ao(t), t.tag) {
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
        return At(t), null;
      case 1:
        return Vt(t.type) && Hs(), At(t), null;
      case 3:
        return s = t.stateNode, nr(), it(zt), it(bt), Uo(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (Js(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, hn !== null && (jl(hn), hn = null))), ul(e, t), At(t), null;
      case 5:
        Bo(t);
        var l = wi(Gr.current);
        if (n = t.type, e !== null && t.stateNode != null) vd(e, t, n, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return At(t), null;
          }
          if (e = wi(xn.current), Js(t)) {
            s = t.stateNode, n = t.type;
            var u = t.memoizedProps;
            switch (s[jn] = t, s[Vr] = u, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                nt("cancel", s), nt("close", s);
                break;
              case "iframe":
              case "object":
              case "embed":
                nt("load", s);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Ir.length; l++) nt(Ir[l], s);
                break;
              case "source":
                nt("error", s);
                break;
              case "img":
              case "image":
              case "link":
                nt(
                  "error",
                  s
                ), nt("load", s);
                break;
              case "details":
                nt("toggle", s);
                break;
              case "input":
                Ne(s, u), nt("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!u.multiple }, nt("invalid", s);
                break;
              case "textarea":
                Qe(s, u), nt("invalid", s);
            }
            _e(n, u), l = null;
            for (var m in u) if (u.hasOwnProperty(m)) {
              var y = u[m];
              m === "children" ? typeof y == "string" ? s.textContent !== y && (u.suppressHydrationWarning !== !0 && Bs(s.textContent, y, e), l = ["children", y]) : typeof y == "number" && s.textContent !== "" + y && (u.suppressHydrationWarning !== !0 && Bs(
                s.textContent,
                y,
                e
              ), l = ["children", "" + y]) : d.hasOwnProperty(m) && y != null && m === "onScroll" && nt("scroll", s);
            }
            switch (n) {
              case "input":
                K(s), Xe(s, u, !0);
                break;
              case "textarea":
                K(s), Ze(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof u.onClick == "function" && (s.onclick = Ks);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            m = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = pt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = m.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = m.createElement(n, { is: s.is }) : (e = m.createElement(n), n === "select" && (m = e, s.multiple ? m.multiple = !0 : s.size && (m.size = s.size))) : e = m.createElementNS(e, n), e[jn] = t, e[Vr] = s, pd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (m = Re(n, s), n) {
                case "dialog":
                  nt("cancel", e), nt("close", e), l = s;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  nt("load", e), l = s;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Ir.length; l++) nt(Ir[l], e);
                  l = s;
                  break;
                case "source":
                  nt("error", e), l = s;
                  break;
                case "img":
                case "image":
                case "link":
                  nt(
                    "error",
                    e
                  ), nt("load", e), l = s;
                  break;
                case "details":
                  nt("toggle", e), l = s;
                  break;
                case "input":
                  Ne(e, s), l = de(e, s), nt("invalid", e);
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = q({}, s, { value: void 0 }), nt("invalid", e);
                  break;
                case "textarea":
                  Qe(e, s), l = gt(e, s), nt("invalid", e);
                  break;
                default:
                  l = s;
              }
              _e(n, l), y = l;
              for (u in y) if (y.hasOwnProperty(u)) {
                var E = y[u];
                u === "style" ? ln(e, E) : u === "dangerouslySetInnerHTML" ? (E = E ? E.__html : void 0, E != null && qt(e, E)) : u === "children" ? typeof E == "string" ? (n !== "textarea" || E !== "") && Gt(e, E) : typeof E == "number" && Gt(e, "" + E) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (d.hasOwnProperty(u) ? E != null && u === "onScroll" && nt("scroll", e) : E != null && _(e, u, E, m));
              }
              switch (n) {
                case "input":
                  K(e), Xe(e, s, !1);
                  break;
                case "textarea":
                  K(e), Ze(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + te(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, u = s.value, u != null ? st(e, !!s.multiple, u, !1) : s.defaultValue != null && st(
                    e,
                    !!s.multiple,
                    s.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Ks);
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
        return At(t), null;
      case 6:
        if (e && t.stateNode != null) kd(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (n = wi(Gr.current), wi(xn.current), Js(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[jn] = t, (u = s.nodeValue !== n) && (e = Qt, e !== null)) switch (e.tag) {
              case 3:
                Bs(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Bs(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[jn] = t, t.stateNode = s;
        }
        return At(t), null;
      case 13:
        if (it(lt), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (rt && Yt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) jc(), Zi(), t.flags |= 98560, u = !1;
          else if (u = Js(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[jn] = t;
            } else Zi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            At(t), u = !1;
          } else hn !== null && (jl(hn), hn = null), u = !0;
          if (!u) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (lt.current & 1) !== 0 ? yt === 0 && (yt = 3) : Sl())), t.updateQueue !== null && (t.flags |= 4), At(t), null);
      case 4:
        return nr(), ul(e, t), e === null && Dr(t.stateNode.containerInfo), At(t), null;
      case 10:
        return Fo(t.type._context), At(t), null;
      case 17:
        return Vt(t.type) && Hs(), At(t), null;
      case 19:
        if (it(lt), u = t.memoizedState, u === null) return At(t), null;
        if (s = (t.flags & 128) !== 0, m = u.rendering, m === null) if (s) Xr(u, !1);
        else {
          if (yt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (m = na(e), m !== null) {
              for (t.flags |= 128, Xr(u, !1), s = m.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) u = n, e = s, u.flags &= 14680066, m = u.alternate, m === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = m.childLanes, u.lanes = m.lanes, u.child = m.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = m.memoizedProps, u.memoizedState = m.memoizedState, u.updateQueue = m.updateQueue, u.type = m.type, e = m.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return qe(lt, lt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && ot() > ar && (t.flags |= 128, s = !0, Xr(u, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = na(m), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Xr(u, !0), u.tail === null && u.tailMode === "hidden" && !m.alternate && !rt) return At(t), null;
          } else 2 * ot() - u.renderingStartTime > ar && n !== 1073741824 && (t.flags |= 128, s = !0, Xr(u, !1), t.lanes = 4194304);
          u.isBackwards ? (m.sibling = t.child, t.child = m) : (n = u.last, n !== null ? n.sibling = m : t.child = m, u.last = m);
        }
        return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = ot(), t.sibling = null, n = lt.current, qe(lt, s ? n & 1 | 2 : n & 1), t) : (At(t), null);
      case 22:
      case 23:
        return wl(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (Jt & 1073741824) !== 0 && (At(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : At(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Qm(e, t) {
    switch (Ao(t), t.tag) {
      case 1:
        return Vt(t.type) && Hs(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return nr(), it(zt), it(bt), Uo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Bo(t), null;
      case 13:
        if (it(lt), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Zi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return it(lt), null;
      case 4:
        return nr(), null;
      case 10:
        return Fo(t.type._context), null;
      case 22:
      case 23:
        return wl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var da = !1, Pt = !1, Ym = typeof WeakSet == "function" ? WeakSet : Set, pe = null;
  function rr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      ct(e, t, s);
    }
    else n.current = null;
  }
  function cl(e, t, n) {
    try {
      n();
    } catch (s) {
      ct(e, t, s);
    }
  }
  var yd = !1;
  function Jm(e, t) {
    if (wo = As, e = Ju(), mo(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var s = n.getSelection && n.getSelection();
        if (s && s.rangeCount !== 0) {
          n = s.anchorNode;
          var l = s.anchorOffset, u = s.focusNode;
          s = s.focusOffset;
          try {
            n.nodeType, u.nodeType;
          } catch {
            n = null;
            break e;
          }
          var m = 0, y = -1, E = -1, F = 0, Y = 0, Z = e, Q = null;
          t: for (; ; ) {
            for (var me; Z !== n || l !== 0 && Z.nodeType !== 3 || (y = m + l), Z !== u || s !== 0 && Z.nodeType !== 3 || (E = m + s), Z.nodeType === 3 && (m += Z.nodeValue.length), (me = Z.firstChild) !== null; )
              Q = Z, Z = me;
            for (; ; ) {
              if (Z === e) break t;
              if (Q === n && ++F === l && (y = m), Q === u && ++Y === s && (E = m), (me = Z.nextSibling) !== null) break;
              Z = Q, Q = Z.parentNode;
            }
            Z = me;
          }
          n = y === -1 || E === -1 ? null : { start: y, end: E };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (So = { focusedElem: e, selectionRange: n }, As = !1, pe = t; pe !== null; ) if (t = pe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, pe = e;
    else for (; pe !== null; ) {
      t = pe;
      try {
        var ke = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (ke !== null) {
              var ge = ke.memoizedProps, ft = ke.memoizedState, P = t.stateNode, T = P.getSnapshotBeforeUpdate(t.elementType === t.type ? ge : mn(t.type, ge), ft);
              P.__reactInternalSnapshotBeforeUpdate = T;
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
      } catch (se) {
        ct(t, t.return, se);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, pe = e;
        break;
      }
      pe = t.return;
    }
    return ke = yd, yd = !1, ke;
  }
  function Zr(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var u = l.destroy;
          l.destroy = void 0, u !== void 0 && cl(t, n, u);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function fa(e, t) {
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
  function dl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function gd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, gd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[Vr], delete t[To], delete t[Pm], delete t[Lm])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function jd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function xd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || jd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function fl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ks));
    else if (s !== 4 && (e = e.child, e !== null)) for (fl(e, t, n), e = e.sibling; e !== null; ) fl(e, t, n), e = e.sibling;
  }
  function hl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (hl(e, t, n), e = e.sibling; e !== null; ) hl(e, t, n), e = e.sibling;
  }
  var Ct = null, pn = !1;
  function ni(e, t, n) {
    for (n = n.child; n !== null; ) wd(e, t, n), n = n.sibling;
  }
  function wd(e, t, n) {
    if (jt && typeof jt.onCommitFiberUnmount == "function") try {
      jt.onCommitFiberUnmount(Je, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Pt || rr(n, t);
      case 6:
        var s = Ct, l = pn;
        Ct = null, ni(e, t, n), Ct = s, pn = l, Ct !== null && (pn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ct.removeChild(n.stateNode));
        break;
      case 18:
        Ct !== null && (pn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? Co(e.parentNode, n) : e.nodeType === 1 && Co(e, n), _r(e)) : Co(Ct, n.stateNode));
        break;
      case 4:
        s = Ct, l = pn, Ct = n.stateNode.containerInfo, pn = !0, ni(e, t, n), Ct = s, pn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Pt && (s = n.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var u = l, m = u.destroy;
            u = u.tag, m !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && cl(n, t, m), l = l.next;
          } while (l !== s);
        }
        ni(e, t, n);
        break;
      case 1:
        if (!Pt && (rr(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (y) {
          ct(n, t, y);
        }
        ni(e, t, n);
        break;
      case 21:
        ni(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Pt = (s = Pt) || n.memoizedState !== null, ni(e, t, n), Pt = s) : ni(e, t, n);
        break;
      default:
        ni(e, t, n);
    }
  }
  function Sd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Ym()), t.forEach(function(s) {
        var l = sp.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(l, l));
      });
    }
  }
  function vn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var s = 0; s < n.length; s++) {
      var l = n[s];
      try {
        var u = e, m = t, y = m;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 5:
              Ct = y.stateNode, pn = !1;
              break e;
            case 3:
              Ct = y.stateNode.containerInfo, pn = !0;
              break e;
            case 4:
              Ct = y.stateNode.containerInfo, pn = !0;
              break e;
          }
          y = y.return;
        }
        if (Ct === null) throw Error(o(160));
        wd(u, m, l), Ct = null, pn = !1;
        var E = l.alternate;
        E !== null && (E.return = null), l.return = null;
      } catch (F) {
        ct(l, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Nd(t, e), t = t.sibling;
  }
  function Nd(e, t) {
    var n = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (vn(t, e), Sn(e), s & 4) {
          try {
            Zr(3, e, e.return), fa(3, e);
          } catch (ge) {
            ct(e, e.return, ge);
          }
          try {
            Zr(5, e, e.return);
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 1:
        vn(t, e), Sn(e), s & 512 && n !== null && rr(n, n.return);
        break;
      case 5:
        if (vn(t, e), Sn(e), s & 512 && n !== null && rr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Gt(l, "");
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var u = e.memoizedProps, m = n !== null ? n.memoizedProps : u, y = e.type, E = e.updateQueue;
          if (e.updateQueue = null, E !== null) try {
            y === "input" && u.type === "radio" && u.name != null && Se(l, u), Re(y, m);
            var F = Re(y, u);
            for (m = 0; m < E.length; m += 2) {
              var Y = E[m], Z = E[m + 1];
              Y === "style" ? ln(l, Z) : Y === "dangerouslySetInnerHTML" ? qt(l, Z) : Y === "children" ? Gt(l, Z) : _(l, Y, Z, F);
            }
            switch (y) {
              case "input":
                Le(l, u);
                break;
              case "textarea":
                Ie(l, u);
                break;
              case "select":
                var Q = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!u.multiple;
                var me = u.value;
                me != null ? st(l, !!u.multiple, me, !1) : Q !== !!u.multiple && (u.defaultValue != null ? st(
                  l,
                  !!u.multiple,
                  u.defaultValue,
                  !0
                ) : st(l, !!u.multiple, u.multiple ? [] : "", !1));
            }
            l[Vr] = u;
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 6:
        if (vn(t, e), Sn(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, u = e.memoizedProps;
          try {
            l.nodeValue = u;
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 3:
        if (vn(t, e), Sn(e), s & 4 && n !== null && n.memoizedState.isDehydrated) try {
          _r(t.containerInfo);
        } catch (ge) {
          ct(e, e.return, ge);
        }
        break;
      case 4:
        vn(t, e), Sn(e);
        break;
      case 13:
        vn(t, e), Sn(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (vl = ot())), s & 4 && Sd(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Pt = (F = Pt) || Y, vn(t, e), Pt = F) : vn(t, e), Sn(e), s & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !Y && (e.mode & 1) !== 0) for (pe = e, Y = e.child; Y !== null; ) {
            for (Z = pe = Y; pe !== null; ) {
              switch (Q = pe, me = Q.child, Q.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Zr(4, Q, Q.return);
                  break;
                case 1:
                  rr(Q, Q.return);
                  var ke = Q.stateNode;
                  if (typeof ke.componentWillUnmount == "function") {
                    s = Q, n = Q.return;
                    try {
                      t = s, ke.props = t.memoizedProps, ke.state = t.memoizedState, ke.componentWillUnmount();
                    } catch (ge) {
                      ct(s, n, ge);
                    }
                  }
                  break;
                case 5:
                  rr(Q, Q.return);
                  break;
                case 22:
                  if (Q.memoizedState !== null) {
                    Td(Z);
                    continue;
                  }
              }
              me !== null ? (me.return = Q, pe = me) : Td(Z);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, Z = e; ; ) {
            if (Z.tag === 5) {
              if (Y === null) {
                Y = Z;
                try {
                  l = Z.stateNode, F ? (u = l.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (y = Z.stateNode, E = Z.memoizedProps.style, m = E != null && E.hasOwnProperty("display") ? E.display : null, y.style.display = Ce("display", m));
                } catch (ge) {
                  ct(e, e.return, ge);
                }
              }
            } else if (Z.tag === 6) {
              if (Y === null) try {
                Z.stateNode.nodeValue = F ? "" : Z.memoizedProps;
              } catch (ge) {
                ct(e, e.return, ge);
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
        vn(t, e), Sn(e), s & 4 && Sd(e);
        break;
      case 21:
        break;
      default:
        vn(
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
            if (jd(n)) {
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
            s.flags & 32 && (Gt(l, ""), s.flags &= -33);
            var u = xd(e);
            hl(e, u, l);
            break;
          case 3:
          case 4:
            var m = s.stateNode.containerInfo, y = xd(e);
            fl(e, y, m);
            break;
          default:
            throw Error(o(161));
        }
      } catch (E) {
        ct(e, e.return, E);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Xm(e, t, n) {
    pe = e, Ed(e);
  }
  function Ed(e, t, n) {
    for (var s = (e.mode & 1) !== 0; pe !== null; ) {
      var l = pe, u = l.child;
      if (l.tag === 22 && s) {
        var m = l.memoizedState !== null || da;
        if (!m) {
          var y = l.alternate, E = y !== null && y.memoizedState !== null || Pt;
          y = da;
          var F = Pt;
          if (da = m, (Pt = E) && !F) for (pe = l; pe !== null; ) m = pe, E = m.child, m.tag === 22 && m.memoizedState !== null ? Md(l) : E !== null ? (E.return = m, pe = E) : Md(l);
          for (; u !== null; ) pe = u, Ed(u), u = u.sibling;
          pe = l, da = y, Pt = F;
        }
        Cd(e);
      } else (l.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = l, pe = u) : Cd(e);
    }
  }
  function Cd(e) {
    for (; pe !== null; ) {
      var t = pe;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Pt || fa(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Pt) if (n === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : mn(t.type, n.memoizedProps);
                s.componentDidUpdate(l, n.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && Tc(t, u, s);
              break;
            case 3:
              var m = t.updateQueue;
              if (m !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Tc(t, m, n);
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
                    var Z = Y.dehydrated;
                    Z !== null && _r(Z);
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
          Pt || t.flags & 512 && dl(t);
        } catch (Q) {
          ct(t, t.return, Q);
        }
      }
      if (t === e) {
        pe = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, pe = n;
        break;
      }
      pe = t.return;
    }
  }
  function Td(e) {
    for (; pe !== null; ) {
      var t = pe;
      if (t === e) {
        pe = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, pe = n;
        break;
      }
      pe = t.return;
    }
  }
  function Md(e) {
    for (; pe !== null; ) {
      var t = pe;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              fa(4, t);
            } catch (E) {
              ct(t, n, E);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (E) {
                ct(t, l, E);
              }
            }
            var u = t.return;
            try {
              dl(t);
            } catch (E) {
              ct(t, u, E);
            }
            break;
          case 5:
            var m = t.return;
            try {
              dl(t);
            } catch (E) {
              ct(t, m, E);
            }
        }
      } catch (E) {
        ct(t, t.return, E);
      }
      if (t === e) {
        pe = null;
        break;
      }
      var y = t.sibling;
      if (y !== null) {
        y.return = t.return, pe = y;
        break;
      }
      pe = t.return;
    }
  }
  var Zm = Math.ceil, ha = V.ReactCurrentDispatcher, ml = V.ReactCurrentOwner, sn = V.ReactCurrentBatchConfig, ze = 0, wt = null, mt = null, Tt = 0, Jt = 0, sr = Xn(0), yt = 0, qr = null, Ni = 0, ma = 0, pl = 0, es = null, Kt = null, vl = 0, ar = 1 / 0, Fn = null, pa = !1, kl = null, ii = null, va = !1, ri = null, ka = 0, ts = 0, yl = null, ya = -1, ga = 0;
  function $t() {
    return (ze & 6) !== 0 ? ot() : ya !== -1 ? ya : ya = ot();
  }
  function si(e) {
    return (e.mode & 1) === 0 ? 1 : (ze & 2) !== 0 && Tt !== 0 ? Tt & -Tt : Om.transition !== null ? (ga === 0 && (ga = xu()), ga) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : _u(e.type)), e);
  }
  function kn(e, t, n, s) {
    if (50 < ts) throw ts = 0, yl = null, Error(o(185));
    Er(e, n, s), ((ze & 2) === 0 || e !== wt) && (e === wt && ((ze & 2) === 0 && (ma |= n), yt === 4 && ai(e, Tt)), Ut(e, s), n === 1 && ze === 0 && (t.mode & 1) === 0 && (ar = ot() + 500, Ws && qn()));
  }
  function Ut(e, t) {
    var n = e.callbackNode;
    Oh(e, t);
    var s = Ms(e, e === wt ? Tt : 0);
    if (s === 0) n !== null && Ns(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (n != null && Ns(n), t === 1) e.tag === 0 ? Rm(_d.bind(null, e)) : pc(_d.bind(null, e)), _m(function() {
        (ze & 6) === 0 && qn();
      }), n = null;
      else {
        switch (wu(s)) {
          case 1:
            n = gn;
            break;
          case 4:
            n = L;
            break;
          case 16:
            n = he;
            break;
          case 536870912:
            n = vt;
            break;
          default:
            n = he;
        }
        n = Id(n, bd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function bd(e, t) {
    if (ya = -1, ga = 0, (ze & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (or() && e.callbackNode !== n) return null;
    var s = Ms(e, e === wt ? Tt : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = ja(e, s);
    else {
      t = s;
      var l = ze;
      ze |= 2;
      var u = Pd();
      (wt !== e || Tt !== t) && (Fn = null, ar = ot() + 500, Ci(e, t));
      do
        try {
          tp();
          break;
        } catch (y) {
          Ad(e, y);
        }
      while (!0);
      $o(), ha.current = u, ze = l, mt !== null ? t = 0 : (wt = null, Tt = 0, t = yt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Xa(e), l !== 0 && (s = l, t = gl(e, l))), t === 1) throw n = qr, Ci(e, 0), ai(e, s), Ut(e, ot()), n;
      if (t === 6) ai(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !qm(l) && (t = ja(e, s), t === 2 && (u = Xa(e), u !== 0 && (s = u, t = gl(e, u))), t === 1)) throw n = qr, Ci(e, 0), ai(e, s), Ut(e, ot()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ti(e, Kt, Fn);
            break;
          case 3:
            if (ai(e, s), (s & 130023424) === s && (t = vl + 500 - ot(), 10 < t)) {
              if (Ms(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                $t(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Eo(Ti.bind(null, e, Kt, Fn), t);
              break;
            }
            Ti(e, Kt, Fn);
            break;
          case 4:
            if (ai(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var m = 31 - ht(s);
              u = 1 << m, m = t[m], m > l && (l = m), s &= ~u;
            }
            if (s = l, s = ot() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * Zm(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = Eo(Ti.bind(null, e, Kt, Fn), s);
              break;
            }
            Ti(e, Kt, Fn);
            break;
          case 5:
            Ti(e, Kt, Fn);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Ut(e, ot()), e.callbackNode === n ? bd.bind(null, e) : null;
  }
  function gl(e, t) {
    var n = es;
    return e.current.memoizedState.isDehydrated && (Ci(e, t).flags |= 256), e = ja(e, t), e !== 2 && (t = Kt, Kt = n, t !== null && jl(t)), e;
  }
  function jl(e) {
    Kt === null ? Kt = e : Kt.push.apply(Kt, e);
  }
  function qm(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var s = 0; s < n.length; s++) {
          var l = n[s], u = l.getSnapshot;
          l = l.value;
          try {
            if (!fn(u(), l)) return !1;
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
    for (t &= ~pl, t &= ~ma, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - ht(t), s = 1 << n;
      e[n] = -1, t &= ~s;
    }
  }
  function _d(e) {
    if ((ze & 6) !== 0) throw Error(o(327));
    or();
    var t = Ms(e, 0);
    if ((t & 1) === 0) return Ut(e, ot()), null;
    var n = ja(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = Xa(e);
      s !== 0 && (t = s, n = gl(e, s));
    }
    if (n === 1) throw n = qr, Ci(e, 0), ai(e, t), Ut(e, ot()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ti(e, Kt, Fn), Ut(e, ot()), null;
  }
  function xl(e, t) {
    var n = ze;
    ze |= 1;
    try {
      return e(t);
    } finally {
      ze = n, ze === 0 && (ar = ot() + 500, Ws && qn());
    }
  }
  function Ei(e) {
    ri !== null && ri.tag === 0 && (ze & 6) === 0 && or();
    var t = ze;
    ze |= 1;
    var n = sn.transition, s = We;
    try {
      if (sn.transition = null, We = 1, e) return e();
    } finally {
      We = s, sn.transition = n, ze = t, (ze & 6) === 0 && qn();
    }
  }
  function wl() {
    Jt = sr.current, it(sr);
  }
  function Ci(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, bm(n)), mt !== null) for (n = mt.return; n !== null; ) {
      var s = n;
      switch (Ao(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Hs();
          break;
        case 3:
          nr(), it(zt), it(bt), Uo();
          break;
        case 5:
          Bo(s);
          break;
        case 4:
          nr();
          break;
        case 13:
          it(lt);
          break;
        case 19:
          it(lt);
          break;
        case 10:
          Fo(s.type._context);
          break;
        case 22:
        case 23:
          wl();
      }
      n = n.return;
    }
    if (wt = e, mt = e = oi(e.current, null), Tt = Jt = t, yt = 0, qr = null, pl = ma = Ni = 0, Kt = es = null, xi !== null) {
      for (t = 0; t < xi.length; t++) if (n = xi[t], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var l = s.next, u = n.pending;
        if (u !== null) {
          var m = u.next;
          u.next = l, s.next = m;
        }
        n.pending = s;
      }
      xi = null;
    }
    return e;
  }
  function Ad(e, t) {
    do {
      var n = mt;
      try {
        if ($o(), ia.current = oa, ra) {
          for (var s = ut.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          ra = !1;
        }
        if (Si = 0, xt = kt = ut = null, Wr = !1, Qr = 0, ml.current = null, n === null || n.return === null) {
          yt = 1, qr = t, mt = null;
          break;
        }
        e: {
          var u = e, m = n.return, y = n, E = t;
          if (t = Tt, y.flags |= 32768, E !== null && typeof E == "object" && typeof E.then == "function") {
            var F = E, Y = y, Z = Y.tag;
            if ((Y.mode & 1) === 0 && (Z === 0 || Z === 11 || Z === 15)) {
              var Q = Y.alternate;
              Q ? (Y.updateQueue = Q.updateQueue, Y.memoizedState = Q.memoizedState, Y.lanes = Q.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var me = nd(m);
            if (me !== null) {
              me.flags &= -257, id(me, m, y, u, t), me.mode & 1 && td(u, F, t), t = me, E = F;
              var ke = t.updateQueue;
              if (ke === null) {
                var ge = /* @__PURE__ */ new Set();
                ge.add(E), t.updateQueue = ge;
              } else ke.add(E);
              break e;
            } else {
              if ((t & 1) === 0) {
                td(u, F, t), Sl();
                break e;
              }
              E = Error(o(426));
            }
          } else if (rt && y.mode & 1) {
            var ft = nd(m);
            if (ft !== null) {
              (ft.flags & 65536) === 0 && (ft.flags |= 256), id(ft, m, y, u, t), Ro(ir(E, y));
              break e;
            }
          }
          u = E = ir(E, y), yt !== 4 && (yt = 2), es === null ? es = [u] : es.push(u), u = m;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var P = qc(u, E, t);
                Cc(u, P);
                break e;
              case 1:
                y = E;
                var T = u.type, R = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof T.getDerivedStateFromError == "function" || R !== null && typeof R.componentDidCatch == "function" && (ii === null || !ii.has(R)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var se = ed(u, y, t);
                  Cc(u, se);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        Rd(n);
      } catch (je) {
        t = je, mt === n && n !== null && (mt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Pd() {
    var e = ha.current;
    return ha.current = oa, e === null ? oa : e;
  }
  function Sl() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), wt === null || (Ni & 268435455) === 0 && (ma & 268435455) === 0 || ai(wt, Tt);
  }
  function ja(e, t) {
    var n = ze;
    ze |= 2;
    var s = Pd();
    (wt !== e || Tt !== t) && (Fn = null, Ci(e, t));
    do
      try {
        ep();
        break;
      } catch (l) {
        Ad(e, l);
      }
    while (!0);
    if ($o(), ze = n, ha.current = s, mt !== null) throw Error(o(261));
    return wt = null, Tt = 0, yt;
  }
  function ep() {
    for (; mt !== null; ) Ld(mt);
  }
  function tp() {
    for (; mt !== null && !Es(); ) Ld(mt);
  }
  function Ld(e) {
    var t = Fd(e.alternate, e, Jt);
    e.memoizedProps = e.pendingProps, t === null ? Rd(e) : mt = t, ml.current = null;
  }
  function Rd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Wm(n, t, Jt), n !== null) {
          mt = n;
          return;
        }
      } else {
        if (n = Qm(n, t), n !== null) {
          n.flags &= 32767, mt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          yt = 6, mt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        mt = t;
        return;
      }
      mt = t = e;
    } while (t !== null);
    yt === 0 && (yt = 5);
  }
  function Ti(e, t, n) {
    var s = We, l = sn.transition;
    try {
      sn.transition = null, We = 1, np(e, t, n, s);
    } finally {
      sn.transition = l, We = s;
    }
    return null;
  }
  function np(e, t, n, s) {
    do
      or();
    while (ri !== null);
    if ((ze & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = n.lanes | n.childLanes;
    if ($h(e, u), e === wt && (mt = wt = null, Tt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || va || (va = !0, Id(he, function() {
      return or(), null;
    })), u = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || u) {
      u = sn.transition, sn.transition = null;
      var m = We;
      We = 1;
      var y = ze;
      ze |= 4, ml.current = null, Jm(e, n), Nd(n, e), wm(So), As = !!wo, So = wo = null, e.current = n, Xm(n), Ja(), ze = y, We = m, sn.transition = u;
    } else e.current = n;
    if (va && (va = !1, ri = e, ka = l), u = e.pendingLanes, u === 0 && (ii = null), Kn(n.stateNode), Ut(e, ot()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (pa) throw pa = !1, e = kl, kl = null, e;
    return (ka & 1) !== 0 && e.tag !== 0 && or(), u = e.pendingLanes, (u & 1) !== 0 ? e === yl ? ts++ : (ts = 0, yl = e) : ts = 0, qn(), null;
  }
  function or() {
    if (ri !== null) {
      var e = wu(ka), t = sn.transition, n = We;
      try {
        if (sn.transition = null, We = 16 > e ? 16 : e, ri === null) var s = !1;
        else {
          if (e = ri, ri = null, ka = 0, (ze & 6) !== 0) throw Error(o(331));
          var l = ze;
          for (ze |= 4, pe = e.current; pe !== null; ) {
            var u = pe, m = u.child;
            if ((pe.flags & 16) !== 0) {
              var y = u.deletions;
              if (y !== null) {
                for (var E = 0; E < y.length; E++) {
                  var F = y[E];
                  for (pe = F; pe !== null; ) {
                    var Y = pe;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Zr(8, Y, u);
                    }
                    var Z = Y.child;
                    if (Z !== null) Z.return = Y, pe = Z;
                    else for (; pe !== null; ) {
                      Y = pe;
                      var Q = Y.sibling, me = Y.return;
                      if (gd(Y), Y === F) {
                        pe = null;
                        break;
                      }
                      if (Q !== null) {
                        Q.return = me, pe = Q;
                        break;
                      }
                      pe = me;
                    }
                  }
                }
                var ke = u.alternate;
                if (ke !== null) {
                  var ge = ke.child;
                  if (ge !== null) {
                    ke.child = null;
                    do {
                      var ft = ge.sibling;
                      ge.sibling = null, ge = ft;
                    } while (ge !== null);
                  }
                }
                pe = u;
              }
            }
            if ((u.subtreeFlags & 2064) !== 0 && m !== null) m.return = u, pe = m;
            else e: for (; pe !== null; ) {
              if (u = pe, (u.flags & 2048) !== 0) switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  Zr(9, u, u.return);
              }
              var P = u.sibling;
              if (P !== null) {
                P.return = u.return, pe = P;
                break e;
              }
              pe = u.return;
            }
          }
          var T = e.current;
          for (pe = T; pe !== null; ) {
            m = pe;
            var R = m.child;
            if ((m.subtreeFlags & 2064) !== 0 && R !== null) R.return = m, pe = R;
            else e: for (m = T; pe !== null; ) {
              if (y = pe, (y.flags & 2048) !== 0) try {
                switch (y.tag) {
                  case 0:
                  case 11:
                  case 15:
                    fa(9, y);
                }
              } catch (je) {
                ct(y, y.return, je);
              }
              if (y === m) {
                pe = null;
                break e;
              }
              var se = y.sibling;
              if (se !== null) {
                se.return = y.return, pe = se;
                break e;
              }
              pe = y.return;
            }
          }
          if (ze = l, qn(), jt && typeof jt.onPostCommitFiberRoot == "function") try {
            jt.onPostCommitFiberRoot(Je, e);
          } catch {
          }
          s = !0;
        }
        return s;
      } finally {
        We = n, sn.transition = t;
      }
    }
    return !1;
  }
  function Od(e, t, n) {
    t = ir(n, t), t = qc(e, t, 1), e = ti(e, t, 1), t = $t(), e !== null && (Er(e, 1, t), Ut(e, t));
  }
  function ct(e, t, n) {
    if (e.tag === 3) Od(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Od(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ii === null || !ii.has(s))) {
          e = ir(n, e), e = ed(t, e, 1), t = ti(t, e, 1), e = $t(), t !== null && (Er(t, 1, e), Ut(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function ip(e, t, n) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = $t(), e.pingedLanes |= e.suspendedLanes & n, wt === e && (Tt & n) === n && (yt === 4 || yt === 3 && (Tt & 130023424) === Tt && 500 > ot() - vl ? Ci(e, 0) : pl |= n), Ut(e, t);
  }
  function $d(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ts, Ts <<= 1, (Ts & 130023424) === 0 && (Ts = 4194304)));
    var n = $t();
    e = Rn(e, t), e !== null && (Er(e, t, n), Ut(e, n));
  }
  function rp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), $d(e, n);
  }
  function sp(e, t) {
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
    s !== null && s.delete(t), $d(e, n);
  }
  var Fd;
  Fd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || zt.current) Bt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Bt = !1, Gm(e, t, n);
      Bt = (e.flags & 131072) !== 0;
    }
    else Bt = !1, rt && (t.flags & 1048576) !== 0 && vc(t, Ys, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        ca(e, t), e = t.pendingProps;
        var l = Yi(t, bt.current);
        tr(t, n), l = Wo(null, t, s, e, l, n);
        var u = Qo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Vt(s) ? (u = !0, Gs(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, zo(t), l.updater = la, t.stateNode = l, l._reactInternals = t, el(t, s, e, n), t = rl(null, t, s, !0, u, n)) : (t.tag = 0, rt && u && _o(t), Ot(null, t, l, n), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (ca(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = op(s), e = mn(s, e), l) {
            case 0:
              t = il(null, t, s, e, n);
              break e;
            case 1:
              t = ud(null, t, s, e, n);
              break e;
            case 11:
              t = rd(null, t, s, e, n);
              break e;
            case 14:
              t = sd(null, t, s, mn(s.type, e), n);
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : mn(s, l), il(e, t, s, l, n);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : mn(s, l), ud(e, t, s, l, n);
      case 3:
        e: {
          if (cd(t), e === null) throw Error(o(387));
          s = t.pendingProps, u = t.memoizedState, l = u.element, Ec(e, t), ta(t, s, null, n);
          var m = t.memoizedState;
          if (s = m.element, u.isDehydrated) if (u = { element: s, isDehydrated: !1, cache: m.cache, pendingSuspenseBoundaries: m.pendingSuspenseBoundaries, transitions: m.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            l = ir(Error(o(423)), t), t = dd(e, t, s, n, l);
            break e;
          } else if (s !== l) {
            l = ir(Error(o(424)), t), t = dd(e, t, s, n, l);
            break e;
          } else for (Yt = Jn(t.stateNode.containerInfo.firstChild), Qt = t, rt = !0, hn = null, n = Sc(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Zi(), s === l) {
              t = $n(e, t, n);
              break e;
            }
            Ot(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Mc(t), e === null && Lo(t), s = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, m = l.children, No(s, l) ? m = null : u !== null && No(s, u) && (t.flags |= 32), ld(e, t), Ot(e, t, m, n), t.child;
      case 6:
        return e === null && Lo(t), null;
      case 13:
        return fd(e, t, n);
      case 4:
        return Vo(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = qi(t, null, s, n) : Ot(e, t, s, n), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : mn(s, l), rd(e, t, s, l, n);
      case 7:
        return Ot(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, u = t.memoizedProps, m = l.value, qe(Zs, s._currentValue), s._currentValue = m, u !== null) if (fn(u.value, m)) {
            if (u.children === l.children && !zt.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
            var y = u.dependencies;
            if (y !== null) {
              m = u.child;
              for (var E = y.firstContext; E !== null; ) {
                if (E.context === s) {
                  if (u.tag === 1) {
                    E = On(-1, n & -n), E.tag = 2;
                    var F = u.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var Y = F.pending;
                      Y === null ? E.next = E : (E.next = Y.next, Y.next = E), F.pending = E;
                    }
                  }
                  u.lanes |= n, E = u.alternate, E !== null && (E.lanes |= n), Io(
                    u.return,
                    n,
                    t
                  ), y.lanes |= n;
                  break;
                }
                E = E.next;
              }
            } else if (u.tag === 10) m = u.type === t.type ? null : u.child;
            else if (u.tag === 18) {
              if (m = u.return, m === null) throw Error(o(341));
              m.lanes |= n, y = m.alternate, y !== null && (y.lanes |= n), Io(m, n, t), m = u.sibling;
            } else m = u.child;
            if (m !== null) m.return = u;
            else for (m = u; m !== null; ) {
              if (m === t) {
                m = null;
                break;
              }
              if (u = m.sibling, u !== null) {
                u.return = m.return, m = u;
                break;
              }
              m = m.return;
            }
            u = m;
          }
          Ot(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, tr(t, n), l = nn(l), s = s(l), t.flags |= 1, Ot(e, t, s, n), t.child;
      case 14:
        return s = t.type, l = mn(s, t.pendingProps), l = mn(s.type, l), sd(e, t, s, l, n);
      case 15:
        return ad(e, t, t.type, t.pendingProps, n);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : mn(s, l), ca(e, t), t.tag = 1, Vt(s) ? (e = !0, Gs(t)) : e = !1, tr(t, n), Xc(t, s, l), el(t, s, l, n), rl(null, t, s, !0, e, n);
      case 19:
        return md(e, t, n);
      case 22:
        return od(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Id(e, t) {
    return Et(e, t);
  }
  function ap(e, t, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function an(e, t, n, s) {
    return new ap(e, t, n, s);
  }
  function Nl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function op(e) {
    if (typeof e == "function") return Nl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ee) return 11;
      if (e === H) return 14;
    }
    return 2;
  }
  function oi(e, t) {
    var n = e.alternate;
    return n === null ? (n = an(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function xa(e, t, n, s, l, u) {
    var m = 2;
    if (s = e, typeof e == "function") Nl(e) && (m = 1);
    else if (typeof e == "string") m = 5;
    else e: switch (e) {
      case O:
        return Mi(n.children, l, u, t);
      case $:
        m = 8, l |= 8;
        break;
      case re:
        return e = an(12, n, t, l | 2), e.elementType = re, e.lanes = u, e;
      case J:
        return e = an(13, n, t, l), e.elementType = J, e.lanes = u, e;
      case ce:
        return e = an(19, n, t, l), e.elementType = ce, e.lanes = u, e;
      case oe:
        return wa(n, l, u, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case ee:
            m = 10;
            break e;
          case xe:
            m = 9;
            break e;
          case Ee:
            m = 11;
            break e;
          case H:
            m = 14;
            break e;
          case ue:
            m = 16, s = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = an(m, n, t, l), t.elementType = e, t.type = s, t.lanes = u, t;
  }
  function Mi(e, t, n, s) {
    return e = an(7, e, s, t), e.lanes = n, e;
  }
  function wa(e, t, n, s) {
    return e = an(22, e, s, t), e.elementType = oe, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function El(e, t, n) {
    return e = an(6, e, null, t), e.lanes = n, e;
  }
  function Cl(e, t, n) {
    return t = an(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function lp(e, t, n, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Za(0), this.expirationTimes = Za(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Za(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Tl(e, t, n, s, l, u, m, y, E) {
    return e = new lp(e, t, n, y, E), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = an(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, zo(u), e;
  }
  function up(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: I, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function Dd(e) {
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
            if (Vt(t.type)) {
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
      if (Vt(n)) return hc(e, n, t);
    }
    return t;
  }
  function zd(e, t, n, s, l, u, m, y, E) {
    return e = Tl(n, s, !0, e, l, u, m, y, E), e.context = Dd(null), n = e.current, s = $t(), l = si(n), u = On(s, l), u.callback = t ?? null, ti(n, u, l), e.current.lanes = l, Er(e, l, s), Ut(e, s), e;
  }
  function Sa(e, t, n, s) {
    var l = t.current, u = $t(), m = si(l);
    return n = Dd(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(u, m), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = ti(l, t, m), e !== null && (kn(e, l, m, u), ea(e, l, m)), m;
  }
  function Na(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Vd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ml(e, t) {
    Vd(e, t), (e = e.alternate) && Vd(e, t);
  }
  function cp() {
    return null;
  }
  var Bd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function bl(e) {
    this._internalRoot = e;
  }
  Ea.prototype.render = bl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Sa(e, t, null, null);
  }, Ea.prototype.unmount = bl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ei(function() {
        Sa(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function Ea(e) {
    this._internalRoot = e;
  }
  Ea.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Eu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Wn.length && t !== 0 && t < Wn[n].priority; n++) ;
      Wn.splice(n, 0, e), n === 0 && Mu(e);
    }
  };
  function _l(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ca(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Kd() {
  }
  function dp(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var u = s;
        s = function() {
          var F = Na(m);
          u.call(F);
        };
      }
      var m = zd(t, s, e, 0, null, !1, !1, "", Kd);
      return e._reactRootContainer = m, e[_n] = m.current, Dr(e.nodeType === 8 ? e.parentNode : e), Ei(), m;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var y = s;
      s = function() {
        var F = Na(E);
        y.call(F);
      };
    }
    var E = Tl(e, 0, !1, null, null, !1, !1, "", Kd);
    return e._reactRootContainer = E, e[_n] = E.current, Dr(e.nodeType === 8 ? e.parentNode : e), Ei(function() {
      Sa(t, E, n, s);
    }), E;
  }
  function Ta(e, t, n, s, l) {
    var u = n._reactRootContainer;
    if (u) {
      var m = u;
      if (typeof l == "function") {
        var y = l;
        l = function() {
          var E = Na(m);
          y.call(E);
        };
      }
      Sa(t, m, e, l);
    } else m = dp(n, t, e, l, s);
    return Na(m);
  }
  Su = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Nr(t.pendingLanes);
          n !== 0 && (qa(t, n | 1), Ut(t, ot()), (ze & 6) === 0 && (ar = ot() + 500, qn()));
        }
        break;
      case 13:
        Ei(function() {
          var s = Rn(e, 1);
          if (s !== null) {
            var l = $t();
            kn(s, e, 1, l);
          }
        }), Ml(e, 1);
    }
  }, eo = function(e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = $t();
        kn(t, e, 134217728, n);
      }
      Ml(e, 134217728);
    }
  }, Nu = function(e) {
    if (e.tag === 13) {
      var t = si(e), n = Rn(e, t);
      if (n !== null) {
        var s = $t();
        kn(n, e, t, s);
      }
      Ml(e, t);
    }
  }, Eu = function() {
    return We;
  }, Cu = function(e, t) {
    var n = We;
    try {
      return We = e, t();
    } finally {
      We = n;
    }
  }, un = function(e, t, n) {
    switch (t) {
      case "input":
        if (Le(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var s = n[t];
            if (s !== e && s.form === e.form) {
              var l = Us(s);
              if (!l) throw Error(o(90));
              ne(s), Le(s, l);
            }
          }
        }
        break;
      case "textarea":
        Ie(e, n);
        break;
      case "select":
        t = n.value, t != null && st(e, !!n.multiple, t, !1);
    }
  }, gs = xl, xr = Ei;
  var fp = { usingClientEntryPoint: !1, Events: [Br, Wi, Us, cn, Mn, xl] }, ns = { findFiberByHostInstance: ki, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, hp = { bundleType: ns.bundleType, version: ns.version, rendererPackageName: ns.rendererPackageName, rendererConfig: ns.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: V.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ws(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ns.findFiberByHostInstance || cp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ma = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ma.isDisabled && Ma.supportsFiber) try {
      Je = Ma.inject(hp), jt = Ma;
    } catch {
    }
  }
  return Ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = fp, Ht.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_l(t)) throw Error(o(200));
    return up(e, t, null, n);
  }, Ht.createRoot = function(e, t) {
    if (!_l(e)) throw Error(o(299));
    var n = !1, s = "", l = Bd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Tl(e, 1, !1, null, null, n, !1, s, l), e[_n] = t.current, Dr(e.nodeType === 8 ? e.parentNode : e), new bl(t);
  }, Ht.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = ws(t), e = e === null ? null : e.stateNode, e;
  }, Ht.flushSync = function(e) {
    return Ei(e);
  }, Ht.hydrate = function(e, t, n) {
    if (!Ca(t)) throw Error(o(200));
    return Ta(null, e, t, !0, n);
  }, Ht.hydrateRoot = function(e, t, n) {
    if (!_l(e)) throw Error(o(405));
    var s = n != null && n.hydratedSources || null, l = !1, u = "", m = Bd;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (m = n.onRecoverableError)), t = zd(t, null, e, 1, n ?? null, l, !1, u, m), e[_n] = t.current, Dr(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Ea(t);
  }, Ht.render = function(e, t, n) {
    if (!Ca(t)) throw Error(o(200));
    return Ta(null, e, t, !1, n);
  }, Ht.unmountComponentAtNode = function(e) {
    if (!Ca(e)) throw Error(o(40));
    return e._reactRootContainer ? (Ei(function() {
      Ta(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Ht.unstable_batchedUpdates = xl, Ht.unstable_renderSubtreeIntoContainer = function(e, t, n, s) {
    if (!Ca(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Ta(e, t, n, !1, s);
  }, Ht.version = "18.3.1-next-f1338f8080-20240426", Ht;
}
var Xd;
function wp() {
  if (Xd) return Ll.exports;
  Xd = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return i(), Ll.exports = xp(), Ll.exports;
}
var Zd;
function Sp() {
  if (Zd) return ba;
  Zd = 1;
  var i = wp();
  return ba.createRoot = i.createRoot, ba.hydrateRoot = i.hydrateRoot, ba;
}
var Np = Sp();
const Ep = (() => {
  const i = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], r = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], c = [64, 59, 55, 50, 45, 40], d = c.at(-1), f = { pentatonic: 15, "3nps": 17 }, p = 7, h = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], w = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], S = {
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
  }, M = 26, b = 72, N = 30, x = 54, D = 34, z = 11, _ = (M + b) / 2, V = N + (c.length - 1) * D + 30, B = (U) => b + U * x, I = (U) => U === 0 ? _ : B(U) - x / 2, O = (U) => N + U * D;
  function $(U, te, X) {
    const ve = r.indexOf(i[U][0]) + Number(X.slice(-1)) - 1, K = ve % r.length, ne = o[K] + 12 * Math.floor(ve / r.length), ae = U + te - ne;
    return r[K] + (ae < 0 ? "♭" : "♯").repeat(Math.abs(ae));
  }
  function re(U) {
    return [...U.base, ...U.add].sort((te, X) => te[0] - X[0]);
  }
  function ee(U, te, X) {
    const ve = te + (X ? 1 : 0), K = h[ve % h.length], ne = Math.min(...K.map(([Le]) => Le)), ae = Math.max(...K.map(([, Le]) => Le));
    let Se = (U - d % 12 + 12) % 12 - (X ? 8 : 5) + 12 * Math.floor(ve / h.length);
    return ne + Se < 0 && (Se += 12), ae + Se > f.pentatonic && (Se -= 12), {
      strings: K.map((Le) => Le.map((Xe) => Xe + Se)),
      start: ne + Se,
      end: ae + Se
    };
  }
  function xe(U, te, X) {
    const ve = X[te], K = (U + ve - d % 12 + 12) % 12, ne = d + K - ve, ae = c.map((de, Ne) => {
      const Se = te + (c.length - 1 - Ne) * 3;
      return [Se, Se + 1, Se + 2].map((Le) => {
        const Xe = Math.floor(Le / X.length), He = X[Le % X.length];
        return ne + He + 12 * Xe - de;
      });
    });
    return {
      strings: ae,
      start: Math.min(...ae.map((de) => de[0])),
      end: Math.max(...ae.map((de) => de.at(-1)))
    };
  }
  function Ee(U, te) {
    const X = [], ve = Math.ceil(-U.end / 12) * 12;
    for (let ne = ve; U.start + ne <= te; ne += 12) {
      const ae = U.strings.map((Ne) => Ne.map((Se) => Se + ne).filter((Se) => Se >= 0 && Se <= te)), de = ae.flat();
      X.push({
        strings: ae,
        start: Math.min(...de),
        end: Math.max(...de),
        partial: U.start + ne < 0 || U.end + ne > te
      });
    }
    const K = X.filter((ne) => !ne.partial);
    return K.length ? K : X;
  }
  function J(U) {
    return re(U).length === p;
  }
  function ce(U, te, X) {
    const ve = J(te);
    U.querySelector('[value="3nps"]').disabled = !ve, U.value = ve ? X ?? "3nps" : "pentatonic";
  }
  function H(U, te, X, ve, K) {
    const ne = re(te).map(([ae]) => ae);
    return ve.map((ae) => {
      const de = ae - 1, Ne = X === "3nps" ? xe(U, de, ne) : ee(U, de, te.base === g), Se = K === void 0 ? [Ne] : Ee(Ne, K);
      return { number: ae, positions: Se };
    });
  }
  function ue(U, te) {
    const X = U.getBoundingClientRect(), ve = U.querySelectorAll(te);
    let K = 1 / 0;
    ve.forEach((ne) => {
      const ae = ne.getBoundingClientRect();
      let de = 0;
      ae.left < X.left ? de = ae.left - X.left - 8 : ae.right > X.right && (de = ae.right - X.right + 8), Math.abs(de) < Math.abs(K) && (K = de);
    }), Number.isFinite(K) && (U.scrollLeft += K);
  }
  function oe(U, te = !1) {
    const X = U === "3nps" ? p : h.length;
    return Array.from({ length: X }, (ve, K) => {
      const ne = K + 1;
      return '<label class="box-toggle" data-box="' + ne + '"><input type="checkbox" value="' + ne + '"' + (te && K === 0 ? " checked" : "") + "> Boksi " + ne + "</label>";
    }).join("");
  }
  function W(U, te) {
    const X = re(te), ve = new Map(X.map(([ne, ae]) => [ne, $(U, ne, ae)])), K = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return X.flatMap(([ne, ae]) => K.flatMap(({ suffix: de, base: Ne }) => {
      const Se = Ne.map(([Le]) => ve.get((ne + Le) % 12));
      return Se.every(Boolean) ? {
        root: (U + ne) % 12,
        degree: Number(String(ae).replace(/\D/g, "")),
        name: Se[0] + de,
        notes: Se,
        base: Ne,
        add: []
      } : [];
    }));
  }
  function le(U, te) {
    const X = U.base.map(([ne]) => (U.root + ne) % 12), ve = c.map((ne) => {
      const ae = [];
      for (let de = 0; de <= te; de++) {
        const Ne = (ne + de) % 12;
        X.includes(Ne) && ae.push({ fret: de, pitch: Ne });
      }
      return ae;
    }), K = [];
    for (let ne = 0; ne <= ve.length - 3; ne++)
      for (const ae of ve[ne])
        for (const de of ve[ne + 1])
          if (ae.pitch !== de.pitch)
            for (const Ne of ve[ne + 2]) {
              if (Ne.pitch === ae.pitch || Ne.pitch === de.pitch) continue;
              const Se = [ae.fret, de.fret, Ne.fret], Le = Math.min(...Se), Xe = Math.max(...Se);
              if (Xe - Le > 3) continue;
              const He = Array(c.length).fill(null);
              He.splice(ne, 3, ...Se), K.push({ strings: He, low: Le, high: Xe });
            }
    return K.sort((ne, ae) => ne.high - ae.high || ne.low - ae.low);
  }
  const q = {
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
  }, C = [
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
  function j(U, te) {
    const X = q[U + ":" + te];
    if (X) return { frets: X, barre: null };
    let ve = null;
    return C.forEach(({ string: K, openPC: ne, shapes: ae }) => {
      const de = ae[te];
      if (!de) return;
      let Ne = (U - ne + 12) % 12;
      if (Ne + Math.min(...de.filter((Xe) => Xe !== null)) < 0 && (Ne += 12), ve && ve.fret <= Ne) return;
      const Se = de.map((Xe) => Xe === null ? null : Ne + Xe), Le = Ne > 0 && de.at(-1) === 0 ? { fret: Ne, from: K, to: de.length - 1 } : null;
      ve = { fret: Ne, frets: Se, barre: Le };
    }), ve && { frets: ve.frets, barre: ve.barre };
  }
  function ie(U, { frets: te, barre: X }, ve) {
    const Se = [...c].reverse(), Le = te.filter((Ie) => Ie > 0), He = !Le.length || Math.max(...Le) <= 4 && (te.includes(0) || Math.min(...Le) === 1) ? 1 : Math.min(...Le), et = (Ie) => 24 + Ie * 14, st = (Ie) => 30 + (Ie - He) * 18 + 18 / 2, gt = 102;
    let Qe = '<svg class="chord-svg" viewBox="0 0 108 ' + (gt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ve + "-ote paksusta kielestä ohueen: " + te.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      Qe += '<line class="' + (Ie === 0 && He === 1 ? "nut" : "fret") + '" x1="' + et(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + et(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return te.forEach((Ie, Ze) => {
      Qe += '<line class="string" x1="' + et(Ze) + '" y1="30" x2="' + et(Ze) + '" y2="' + gt + '"/>';
    }), He > 1 && (Qe += '<text class="fret-label" x="15" y="' + (st(He) + 4) + '">' + He + "</text>"), X && (Qe += '<rect class="barre" x="' + (et(X.from) - 6.5) + '" y="' + (st(X.fret) - 6.5) + '" width="' + ((X.to - X.from) * 14 + 13) + '" height="13" rx="6.5"/>'), te.forEach((Ie, Ze) => {
      if (Ie === null) {
        Qe += '<text class="marker" x="' + et(Ze) + '" y="22">×</text>';
        return;
      }
      const pt = (Se[Ze] + Ie) % 12 === U;
      if (Ie === 0) {
        Qe += '<circle class="open' + (pt ? " root-open" : "") + '" cx="' + et(Ze) + '" cy="18" r="4.5"/>';
        return;
      }
      X && Ie === X.fret && Ze >= X.from && Ze <= X.to && !pt || (Qe += '<circle class="' + (pt ? "root" : "tone") + '" cx="' + et(Ze) + '" cy="' + st(Ie) + '" r="6.5"/>');
    }), Qe + "</svg>";
  }
  function fe(U, te) {
    const X = new URLSearchParams(location.search), ve = i.indexOf(X.get("toonikka")), K = X.get("asteikko");
    return {
      rootPC: ve === -1 ? U : ve,
      scaleId: Object.hasOwn(S, K) ? K : te
    };
  }
  function we(U, te, X) {
    return U + "?" + new URLSearchParams({ toonikka: i[te], asteikko: X });
  }
  function G(U, te, X, {
    boxes: ve = [],
    onlyBoxNotes: K = !1,
    automatic: ne = !0,
    focusDegree: ae = "",
    grip: de = null,
    barre: Ne = null,
    label: Se = i[U] + " " + te.name,
    notes: Le = null,
    targets: Xe = !1,
    muteFret: He = null
  } = {}) {
    const et = B(X), st = et + 48, gt = st + 28, Qe = N - 14, Ie = O(c.length - 1) + 14, Ze = Ie - Qe, pt = ne ? 680 : Math.ceil(gt * 0.64), Zt = ve.flatMap((be) => be.positions), It = {};
    te.base.forEach(([be, _e]) => It[(U + be) % 12] = { deg: _e, added: !1 }), te.add.forEach(([be, _e]) => It[(U + be) % 12] = { deg: _e, added: !0 });
    const qt = c.map((be, _e) => !!de && de[_e] === null), Gt = !!de && He !== null, Lt = w.filter((be, _e) => qt[_e]).reverse(), yn = Se + ". " + X + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Lt.length ? " Soittamatta jäävät kielet: " + Lt.join(", ") + "." : "");
    let Ce = '<svg viewBox="0 0 ' + gt + " " + V + '" style="min-width:' + pt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Xe ? "group" : "img") + '" aria-label="' + yn + '">';
    Ce += '<rect x="' + M + '" y="' + Qe + '" width="' + (b - M) + '" height="' + Ze + '" rx="6" fill="#2a2338"/>', Ce += '<rect x="' + b + '" y="' + Qe + '" width="' + (et - b) + '" height="' + Ze + '" fill="#231a12"/>', Ce += '<rect x="' + et + '" y="' + Qe + '" width="' + (gt - et - 4) + '" height="' + Ze + '" rx="8" fill="#32251e"/>';
    for (let be = 1; be <= X; be++)
      Ce += '<line x1="' + B(be) + '" y1="' + Qe + '" x2="' + B(be) + '" y2="' + Ie + '" stroke="#6f5b47" stroke-width="2"/>';
    Ce += '<rect x="' + (b - 3) + '" y="' + Qe + '" width="6" height="' + Ze + '" rx="2" fill="#d8cbb6"/>', Ce += '<rect x="' + (st - 11) + '" y="' + (Qe + 3) + '" width="22" height="' + (Ze - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', Ce += '<rect x="' + (st - 4) + '" y="' + (Qe + 7) + '" width="3" height="' + (Ze - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const ln = (Qe + Ie) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((be) => be <= X).forEach((be) => Ce += '<circle cx="' + I(be) + '" cy="' + ln + '" r="5.5" fill="#7a6550"/>');
    for (let be = 12; be <= X; be += 12)
      Ce += '<circle cx="' + I(be) + '" cy="' + (ln - D) + '" r="5.5" fill="#7a6550"/>', Ce += '<circle cx="' + I(be) + '" cy="' + (ln + D) + '" r="5.5" fill="#7a6550"/>';
    Ce += '<text x="' + _ + '" y="' + (V - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', Ce += '<text x="' + b + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', Ce += '<text x="' + st + '" y="' + (V - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let be = 1; be <= X; be++)
      Ce += '<text x="' + I(be) + '" y="' + (V - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + be + "</text>";
    if (ve.forEach(({ number: be, positions: _e }) => {
      _e.forEach((Re) => {
        const Ge = Re.partial ? "box-highlight box-partial" : "box-highlight";
        Ce += '<g class="' + Ge + '" data-box="' + be + '" aria-hidden="true">';
        const at = Re.strings.find((Nt) => Nt.length), un = (I(at[0]) + I(at.at(-1))) / 2;
        Ce += '<text class="box-number" x="' + un + '" y="12">' + be + "</text>", Re.strings.forEach((Nt, Rt) => {
          if (!Nt.length) return;
          const Tn = I(Nt[0]) - 16, cn = I(Nt.at(-1)) - I(Nt[0]) + 32;
          Ce += '<rect class="box-band" x="' + Tn + '" y="' + (O(Rt) - 14) + '" width="' + cn + '" height="28" rx="14"/>';
        }), Ce += "</g>";
      });
    }), c.forEach((be, _e) => {
      const Re = 1 + _e * 0.45, Ge = O(_e), at = qt[_e] && !Gt;
      at ? Ce += '<text class="muted-mark" x="' + _ + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : qt[_e] && He === 0 || (Ce += '<line x1="' + (M + 4) + '" y1="' + Ge + '" x2="' + (b - 4) + '" y2="' + Ge + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Ce += "<g" + (at ? ' opacity=".35"' : "") + ">", Ce += '<line x1="' + b + '" y1="' + Ge + '" x2="' + (st + 5) + '" y2="' + Ge + '" stroke="#b9b9c4" stroke-width="' + Re.toFixed(2) + '"/>', Ce += '<circle cx="' + (st + 5) + '" cy="' + Ge + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', Ce += "</g>", Ce += '<text x="13" y="' + (Ge + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[_e] + "</text>";
    }), de && Ne && Ne.fret >= 1 && Ne.fret <= X) {
      const be = O(Ne.from), _e = O(Ne.to), Re = Math.min(be, _e) - 6, Ge = Math.max(be, _e) + 6;
      Ce += '<rect class="barre-indicator" x="' + (I(Ne.fret) - 7) + '" y="' + Re + '" width="14" height="' + (Ge - Re) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Xe && (Ce += '<g class="fret-targets">', c.forEach((be, _e) => {
      for (let Re = 0; Re <= X; Re++) {
        const Ge = Re ? w[_e] + "-kieli, " + Re + ". nauha" : "vapaa " + w[_e] + "-kieli", at = Re ? x : b - M - 6;
        Ce += '<rect class="fret-target" role="button" tabindex="0" data-string="' + _e + '" data-fret="' + Re + '" data-midi="' + (be + Re) + '" aria-label="' + Ge + '" x="' + (I(Re) - at / 2) + '" y="' + (O(_e) - D / 2) + '" width="' + at + '" height="' + D + '" fill="transparent"/>';
      }
    }), Ce += "</g>"), (Le ?? []).forEach(({ string: be, fret: _e, label: Re, kind: Ge }) => {
      Ce += '<g class="octave-note octave-' + Ge + '">', Ce += '<circle cx="' + I(_e) + '" cy="' + O(be) + '" r="' + z + '"/>', Ce += '<text x="' + I(_e) + '" y="' + (O(be) + 3.5) + '" font-size="' + (Re.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Re + "</text>", Ce += "</g>";
    }), de && (Ce += '<g class="grip-notes">'), (Le ? [] : c).forEach((be, _e) => {
      for (let Re = 0; Re <= X; Re++) {
        const Ge = (be + Re) % 12;
        if (!(Ge in It) || de && de[_e] !== Re || K && !Zt.some(({ strings: cn }) => {
          const Mn = cn[_e];
          return Mn.length > 0 && Re >= Mn[0] && Re <= Mn.at(-1);
        })) continue;
        const at = It[Ge], un = at.deg === "1", Nt = at.added ? "#f0a13c" : un ? "#4b2fd6" : "#6d4aff", Rt = at.added ? "#1a1430" : "#fff";
        at.deg === ae && (Ce += '<circle class="focus-note" cx="' + I(Re) + '" cy="' + O(_e) + '" r="14.5"/>');
        const Tn = de ? ' data-string="' + (_e + 1) + '" data-fret="' + Re + '" data-degree="' + at.deg + '"' : "";
        Ce += "<circle" + Tn + ' cx="' + I(Re) + '" cy="' + O(_e) + '" r="' + z + '" fill="' + Nt + '" stroke="' + (un ? "#fff" : "#1a1430") + '" stroke-width="' + (un ? 2.5 : 1) + '"/>', Ce += '<text x="' + I(Re) + '" y="' + (O(_e) + 3.5) + '" font-size="' + (at.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Rt + '" text-anchor="middle">' + at.deg + "</text>";
      }
    }), de && (Ce += "</g>"), Gt && qt.forEach((be, _e) => {
      if (!be) return;
      const Re = I(He), Ge = O(_e);
      Ce += '<g class="muted-mark grip-mute" data-string="' + (_e + 1) + '" data-fret="' + He + '">', Ce += '<circle cx="' + Re + '" cy="' + Ge + '" r="9" fill="' + (He === 0 ? "#2a2338" : "#231a12") + '"/>', Ce += '<text x="' + Re + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Ce += "</g>";
    }), Ce += "</svg>", Ce;
  }
  return {
    CHROM: i,
    OPEN_PITCHES: c,
    PENT_MAJ: g,
    SCALES: S,
    noteName: $,
    scaleNotes: re,
    scaleTriads: W,
    triadGrips: le,
    chordGrip: j,
    renderChordDiagram: ie,
    selectionFromURL: fe,
    selectionHref: we,
    renderBoard: G,
    BOX_FRETS: f,
    supportsThreeNoteBoxes: J,
    syncBoxSystem: ce,
    fingeringBoxes: H,
    boxOptions: oe,
    revealPositions: ue
  };
})();
globalThis.MusicMapFretboard = Ep;
function $l(i) {
  return 440 * Math.pow(2, (i - 69) / 12);
}
function Cp(i) {
  return 69 + 12 * Math.log2(i / 440);
}
function Tp(i) {
  const r = Cp(i), o = Math.round(r), c = (r - o) * 100;
  return { midi: o, cents: c };
}
const De = globalThis.MusicMapFretboard, Ve = (i) => (i % 12 + 12) % 12, Mp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], bp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Pe = (i, r = !1, o = !1) => (r ? bp : Mp)[Ve(i)] + (o ? Math.floor(i / 12) - 1 : ""), ci = (i) => De.CHROM[Ve(i)], us = (i, r, o) => De.noteName(Ve(i), r, o);
function _p(i, r) {
  const o = Math.floor(i / 12) - 1;
  return r[0] === "B" && Ve(i) < 2 ? o - 1 : r[0] === "C" && Ve(i) > 9 ? o + 1 : o;
}
const Xt = ["ohut E", "B", "G", "D", "A", "paksu E"], hu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Bf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], Ap = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Li = (i) => i === 0 ? "vapaa kieli" : `${i}. nauha`, Fe = (i, r) => ({ string: i, fret: r, midi: De.OPEN_PITCHES[i] + r });
function gr(i, r, o) {
  return [...i].sort((c, d) => c - d).flatMap((c) => Array.from({ length: Math.max(0, o - r + 1) }, (d, f) => Fe(c, r + f)));
}
const Ue = (i) => `${i.string}:${i.fret}`, Pi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Kf = (i, r) => r === "maj" ? `${ci(i)}-duurisointu` : r === "min" ? `${ci(i)}-mollisointu` : `${ci(i)}7-sointu`, cs = [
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
], qd = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Uf(i, r) {
  const o = qd[r] ?? qd.E, c = Ve(i - o.root);
  return o.frets.flatMap((d, f) => d === null ? [] : [Fe(f, d + c)]);
}
const Ql = "writes", Hf = "writeRevision", Gf = "writeId", Ri = 2e3, Pp = 5e3, Wf = 2e3;
let bi;
function ps() {
  if (bi) return bi;
  const i = new Promise((r, o) => {
    let c = !0;
    const d = () => {
      c = !1, clearTimeout(p);
    }, f = (k) => {
      d(), o(new Error(k));
    }, p = setTimeout(() => f("Selaintietokanta ei vastannut."), Ri), h = () => f("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      k.onupgradeneeded = (w) => {
        c ? w.oldVersion === 0 && k.result.createObjectStore(Ql) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const w = k.result;
        if (!c) {
          w.close();
          return;
        }
        d(), w.onversionchange = w.onclose = () => {
          w.close(), bi === i && (bi = void 0);
        }, r(w);
      }, k.onerror = k.onblocked = h;
    } catch {
      h();
    }
  });
  return bi = i, i.catch(() => {
    bi === i && (bi = void 0);
  }), i;
}
const Lp = new Uint32Array([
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
function di(i) {
  const r = new TextEncoder().encode(i), o = r.length + 9 + 63 >>> 6, c = new Uint32Array(o * 16);
  for (let h = 0; h < r.length; h++) c[h >>> 2] |= r[h] << 24 - (h & 3) * 8;
  c[r.length >>> 2] |= 128 << 24 - (r.length & 3) * 8;
  const d = r.length * 8;
  c[o * 16 - 1] = d >>> 0, c[o * 16 - 2] = Math.floor(d / 4294967296);
  const f = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), p = new Uint32Array(64);
  for (let h = 0; h < o; h++) {
    for (let x = 0; x < 16; x++) p[x] = c[h * 16 + x];
    for (let x = 16; x < 64; x++) {
      const D = p[x - 15], z = p[x - 2];
      p[x] = p[x - 16] + ((D >>> 7 | D << 25) ^ (D >>> 18 | D << 14) ^ D >>> 3) + p[x - 7] + ((z >>> 17 | z << 15) ^ (z >>> 19 | z << 13) ^ z >>> 10);
    }
    let k = f[0], w = f[1], v = f[2], g = f[3], S = f[4], M = f[5], b = f[6], N = f[7];
    for (let x = 0; x < 64; x++) {
      const D = N + ((S >>> 6 | S << 26) ^ (S >>> 11 | S << 21) ^ (S >>> 25 | S << 7)) + (S & M ^ ~S & b) + Lp[x] + p[x] | 0, z = ((k >>> 2 | k << 30) ^ (k >>> 13 | k << 19) ^ (k >>> 22 | k << 10)) + (k & w ^ k & v ^ w & v) | 0;
      N = b, b = M, M = S, S = g + D | 0, g = v, v = w, w = k, k = D + z | 0;
    }
    f[0] += k, f[1] += w, f[2] += v, f[3] += g, f[4] += S, f[5] += M, f[6] += b, f[7] += N;
  }
  return Array.from(f, (h) => h.toString(16).padStart(8, "0")).join("");
}
function fr(i) {
  try {
    const r = JSON.parse(i ?? "null"), o = r?.[Hf];
    return {
      version: r?.version,
      id: r?.[Gf],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function Rp(i, r, o) {
  return r === void 0 ? i : { ...i, [Hf]: r, [Gf]: o };
}
function Op(i) {
  return i ? "revision" in i ? { last: { ...i, version: fr(i.raw ?? null).version } } : i : {};
}
function La(i, r) {
  return i.revision === r.revision && i.id === r.id;
}
function Cn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Ha(i, r, o, c) {
  return new Promise((d, f) => {
    const p = o - Date.now();
    if (p <= 0) {
      f(Cn());
      return;
    }
    const h = i.transaction(Ql, "readwrite", { durability: "strict" });
    let k = !0, w;
    const v = () => {
      k = !1, clearTimeout(S);
    }, g = (M) => {
      if (k) {
        v();
        try {
          h.abort();
        } catch {
        }
        f(M);
      }
    }, S = setTimeout(() => g(Cn()), p);
    h.oncomplete = () => {
      k && (v(), d(w));
    }, h.onabort = () => {
      k && (v(), f(h.error ?? Cn()));
    };
    try {
      const M = h.objectStore(Ql), b = M.get(r);
      b.onsuccess = () => {
        if (k) {
          if (Date.now() >= o) {
            g(Cn());
            return;
          }
          try {
            w = c(Op(b.result), M);
          } catch (N) {
            g(N);
          }
        }
      };
    } catch (M) {
      g(M);
    }
  });
}
function mu(i, r) {
  if (i === null) return "tyhja";
  let o;
  try {
    o = JSON.parse(i);
  } catch {
    return "rikkinainen";
  }
  return !o || typeof o != "object" || Array.isArray(o) ? "rikkinainen" : r ? r.includes(o.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function $p(i, r) {
  const o = new Set((i.known ?? []).map((d) => d.digest)), c = i.confirmed?.predecessor;
  return c && o.add(c), r !== void 0 && o.add(di(r)), o;
}
function Yl(i, r, o, c, d) {
  if (o === r) return { kind: "ajantasainen" };
  if (o === null) return { kind: "puuttuu" };
  const f = di(o);
  if ($p(i, d).has(f)) return { kind: "vanhempi", digest: f };
  const p = i.kept?.find((k) => k.digest === f);
  if (p) return { kind: p.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: f };
  const h = mu(o, c);
  return { kind: h === "tunnettu" ? "eriava" : h === "tyhja" ? "puuttuu" : h, digest: f };
}
const Jl = (i) => i === "eriava" || i === "tuntematon" || i === "rikkinainen";
function Ra(i, r, o, c, d) {
  const f = i ?? [];
  return f.some((p) => p.digest === o) ? f : [...f, { digest: o, raw: r, reason: c, at: Date.now(), revision: d }].slice(-3);
}
function Fl(i, ...r) {
  let o = i ?? [];
  for (const c of r)
    c && !o.some((d) => d.digest === c.digest) && (o = [...o, c]);
  return o.slice(-16);
}
function ur(i, r, o, c) {
  const d = {
    raw: o,
    mirrored: r === "ajantasainen",
    mirror: r,
    kept: (i.kept ?? []).map(({ digest: f, reason: p, at: h, raw: k }) => ({ digest: f, reason: p, at: h, bytes: k.length }))
  };
  return i.ambiguous && (d.ambiguous = i.ambiguous), c && (d.unknown = c), d;
}
function Ai(i) {
  const r = {};
  for (const [o, c] of Object.entries(i))
    c !== void 0 && !(Array.isArray(c) && !c.length) && (r[o] = c);
  return r;
}
function Qf(i, r, o) {
  const c = fr(r), d = i.intent;
  let f = i.ambiguous;
  const p = Math.max(i.last?.revision ?? 0, d?.revision ?? 0, c.revision ?? 0), h = Date.now() - o >= Wf;
  if (d && La(d, c)) return { raw: r, floor: p, ambiguous: f };
  if (d) {
    if (!h) return { raw: r, floor: p, ambiguous: f, wait: !0 };
    f = { kind: "aie", revision: d.revision, id: d.id, mirror: r === null ? null : di(r), at: Date.now() };
  }
  const k = i.last;
  return !k || La(k, c) ? { raw: r, floor: p, ambiguous: f } : k.raw !== void 0 && La(k, fr(k.raw)) ? { raw: k.raw, floor: p, ambiguous: f, predecessor: k.predecessor, authoritative: !0 } : h ? (f ??= { kind: "kuittaus", revision: k.revision, id: k.id, mirror: r === null ? null : di(r), at: Date.now() }, { raw: r, floor: p, ambiguous: f }) : { raw: r, floor: p, ambiguous: f, wait: !0 };
}
const Yf = /* @__PURE__ */ Symbol("näkyvyysraja");
function Jf(i, r) {
  try {
    return i.getItem(r);
  } catch {
    return;
  }
}
function Fp(i, r, o, c, d, f, p, h) {
  const k = Jf(c, o);
  if (h.forget && k === void 0) throw Cn();
  const w = i.confirmed;
  let { kept: v, known: g, ambiguous: S } = i, M, b;
  if (w) {
    if (M = w.raw, b = w.revision, k !== void 0) {
      const _ = Yl(i, w.raw, k, h.versions);
      Jl(_.kind) && (v = Ra(v, k, _.digest, _.kind, w.revision));
    }
    g = Fl(
      g,
      { revision: w.revision, digest: w.digest ?? di(w.raw) },
      w.predecessor ? { revision: 0, digest: w.predecessor } : void 0
    );
  } else {
    if (k === void 0) throw Cn();
    const _ = Qf(i, k, p);
    if (_.wait) return Yf;
    if ({ raw: M, floor: b, ambiguous: S } = _, _.authoritative) {
      const V = Yl(i, M, k, h.versions, _.predecessor);
      Jl(V.kind) && (v = Ra(v, k, V.digest, V.kind, b));
    }
  }
  const N = M === null ? null : w?.digest ?? di(M);
  !w && N && (g = Fl(g, { revision: fr(M).revision ?? 0, digest: N }));
  const x = mu(M, h.versions);
  if (h.replace !== void 0 ? h.replace !== N : x === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const D = Math.max(b, fr(M).revision ?? 0, S?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(D)) throw Cn();
  const z = d(M, D, f);
  if (z === void 0) {
    const _ = Ai(w ? { ...i, kept: v, known: i.known } : { ...i, intent: S && i.intent ? void 0 : i.intent, ambiguous: S, kept: v });
    return JSON.stringify(_) !== JSON.stringify(Ai(i)) && r.put(_, o), { raw: M };
  }
  if (!La({ revision: D, id: f }, fr(z))) throw Cn();
  if (M !== null && (x === "tuntematon" || x === "rikkinainen") && (v = Ra(v, M, N, x, b)), h.forget) {
    const _ = [...i.kept ?? [], ...v ?? []].filter((V) => V.reason !== "tuntematon");
    g = Fl(g, ..._.map((V) => ({ revision: 0, digest: V.digest }))), v = void 0, S = void 0;
  }
  return r.put(Ai({
    confirmed: { revision: D, id: f, raw: z, predecessor: N, mirrored: !1, digest: di(z) },
    known: g,
    kept: v,
    ambiguous: S
  }), o), { raw: z };
}
const Xf = /* @__PURE__ */ Symbol("julkaise uudelleen");
function Ip(i, r, o, c, d, f) {
  const p = i.confirmed, h = Jf(c, o);
  if (!p) {
    if (h === void 0) throw Cn();
    const g = Qf(i, h, f), M = mu(g.raw, d.versions) === "tuntematon" && g.raw !== null ? { digest: di(g.raw), where: "tallenne" } : void 0;
    return ur(
      { ...i, ambiguous: g.wait ? i.ambiguous : g.ambiguous },
      g.raw === h ? "ajantasainen" : "odottaa",
      g.raw,
      M
    );
  }
  if (h === void 0) return ur(i, "lukuvirhe", p.raw);
  const k = Yl(i, p.raw, h, d.versions), w = d.forget && (k.kind === "eriava" || k.kind === "rikkinainen");
  if (Jl(k.kind) && !w && !i.kept?.some((g) => g.digest === k.digest))
    return r.put(Ai({ ...i, kept: Ra(i.kept, h, k.digest, k.kind, p.revision) }), o), Xf;
  if (k.kind === "tuntematon" && d.replace !== k.digest)
    return ur(i, "tuntematon", p.raw, { digest: k.digest, where: "peili" });
  if (k.kind !== "ajantasainen")
    try {
      c.setItem(o, p.raw);
    } catch {
      return ur(i, "odottaa", p.raw);
    }
  const v = p.mirrored ? i : { ...i, confirmed: { ...p, mirrored: !0 } };
  return v !== i && r.put(Ai(v), o), ur(v, "ajantasainen", p.raw);
}
async function Ga(i, r, o, c, d = {}) {
  const f = Date.now();
  for (let p = 0; p < 3; p++) {
    const h = await Ha(i, r, c, (k, w) => Ip(k, w, r, o, d, f));
    if (h !== Xf) return h;
  }
  throw Cn();
}
const Dp = (i) => new Promise((r) => setTimeout(r, i));
function zp(i, r, o, c = {}) {
  return vs(i, async () => {
    const d = await ps();
    return Ga(d, i, r, Date.now() + Ri, { versions: c.versions });
  }, o);
}
function Vp(i, r, o, c, d = {}) {
  return vs(i, async () => {
    const f = await ps(), p = Date.now();
    let h = p + Ri;
    const k = crypto.randomUUID();
    let w;
    for (; !w; ) {
      const v = await Ha(
        f,
        i,
        h,
        (g, S) => Fp(g, S, i, r, o, k, p, d)
      );
      v !== Yf ? w = v : (h = Math.max(h, p + Wf + Ri), await Dp(25));
    }
    try {
      return await Ga(f, i, r, Math.max(h, Date.now() + 500), d);
    } catch {
      return { ...ur({}, "odottaa", w.raw), unread: !0 };
    }
  }, c);
}
function Bp(i, r) {
  return vs(i, async () => {
    const o = await ps();
    return Ha(o, i, Date.now() + Ri, (c) => ({ copies: c.kept ?? [], ambiguous: c.ambiguous }));
  }, r);
}
function Kp(i) {
  const r = { digests: i.kept.filter((o) => o.reason !== "tuntematon").map((o) => o.digest) };
  if (i.ambiguous) {
    const { kind: o, revision: c, id: d } = i.ambiguous;
    r.ambiguous = { kind: o, revision: c, id: d };
  }
  return r;
}
const Up = (i, r) => i.kind === r.kind && i.revision === r.revision && i.id === r.id;
function Hp(i, r, o, c, d = {}) {
  return vs(i, async () => {
    const f = await ps(), p = Date.now() + Ri, h = new Set(o.digests);
    return await Ha(f, i, p, (k, w) => {
      const v = k.kept?.filter((S) => !h.has(S.digest)), g = k.ambiguous && o.ambiguous && Up(k.ambiguous, o.ambiguous) ? void 0 : k.ambiguous;
      (v?.length !== k.kept?.length || g !== k.ambiguous) && w.put(Ai({ ...k, kept: v, ambiguous: g }), i);
    }), Ga(f, i, r, p, { versions: d.versions });
  }, c);
}
function Gp(i, r, o, c, d = {}) {
  return vs(i, async () => {
    const f = await ps();
    return Ga(f, i, r, Date.now() + Ri, { versions: d.versions, replace: o });
  }, c);
}
async function vs(i, r, o) {
  if (!o) return r();
  const c = new AbortController();
  let d = !1, f;
  try {
    return await new Promise((p, h) => {
      f = setTimeout(() => {
        h(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), c.abort();
      }, Pp), o.request(i, { signal: c.signal }, () => {
        if (!c.signal.aborted)
          return d = !0, clearTimeout(f), r().then(p, h);
      }).catch(h);
    });
  } catch (p) {
    if (clearTimeout(f), d || c.signal.aborted) throw p;
    return r();
  }
}
const Oa = {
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
}, Wa = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, ui = (i, r, o, c) => typeof i == "number" && Number.isFinite(i) ? Math.max(r, Math.min(o, i)) : c, Nn = (i, r, o) => r.includes(i) ? i : o;
function ds(i) {
  const r = { ...Oa };
  r.mode = Nn(i.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], r.mode), r.strings = Array.isArray(i.strings) ? [...new Set(i.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, c) => o - c) : r.strings, r.strings.length || (r.strings = [...Oa.strings]), r.min = Math.round(ui(i.min, 0, 24, r.min)), r.max = Math.round(ui(i.max, r.min, 24, Math.max(r.min, r.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof i[o] == "boolean" && (r[o] = i[o]);
  return r.check = Nn(i.check, ["class", "pitch"], r.check), r.input = Nn(i.input, ["mic", "board"], r.input), r.rounds = [0, 10, 20].includes(i.rounds) ? i.rounds : r.rounds, r.root = Math.round(ui(i.root, 0, 11, r.root)), r.scale = typeof i.scale == "string" && Object.hasOwn(De.SCALES, i.scale) ? i.scale : r.scale, r.box = Math.round(ui(i.box, 0, 5, r.box)), r.order = Nn(i.order, ["random", "up", "down"], r.order), r.chord = Nn(i.chord, ["maj", "min", "dom7"], r.chord), r.chordTone = Nn(i.chordTone, ["build", "random", "1", "3", "5", "7"], r.chordTone), r.chord !== "dom7" && r.chordTone === "7" && (r.chordTone = "build"), r.shape = Nn(i.shape, ["C", "A", "G", "E", "D"], r.shape), r.intervals = Array.isArray(i.intervals) ? [...new Set(i.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, c) => o - c) : r.intervals, r.intervals.length || (r.intervals = [...Oa.intervals]), r.direction = Nn(i.direction, ["up", "down", "both"], r.direction), r.hints = Nn(i.hints, ["off", "always", "fade"], r.hints), r.activity = Nn(i.activity, ["play", "degree"], r.activity), r.minRms = ui(i.minRms, 1e-3, 0.15, r.minRms), r.clarity = ui(i.clarity, 0.85, 0.99, r.clarity), r.stability = ui(i.stability, 120, 800, r.stability), r.cents = ui(i.cents, 10, 45, r.cents), r.device = typeof i.device == "string" ? i.device.slice(0, 256) : "", r;
}
function ef(i, r) {
  const o = new URLSearchParams(i), c = { ...r };
  for (const [d, f] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(d) && Object.assign(c, { [f]: o.get(d) });
  for (const [d, f] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(d) && (c[f] = Number(o.get(d)));
  o.has("kielet") && (c.strings = o.get("kielet").split(",").map((d) => Number(d) - 1)), o.has("intervallit") && (c.intervals = o.get("intervallit").split(",").map(Number));
  for (const [d, f] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(d) && (c[f] = o.get(d) === "1");
  if (o.has("toonikka")) {
    const d = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), f = d.charAt(0).toUpperCase() + d.slice(1), p = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], h = Math.max(De.CHROM.indexOf(f), p.indexOf(f), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(f));
    h >= 0 && (c.root = h);
  }
  return ds(c);
}
function Wp(i) {
  return "kitaraharjoittelija.html?" + new URLSearchParams({
    tila: i.mode,
    toonikka: De.CHROM[i.root],
    asteikko: i.scale,
    alku: String(i.min),
    loppu: String(i.max),
    boksi: String(i.box),
    kierros: String(i.rounds),
    tarkistus: i.check,
    muoto: i.shape,
    sointu: i.chord,
    jarjestys: i.order,
    vastaus: i.input,
    vihjeet: i.hints,
    tehtava: i.activity,
    sointuaste: i.chordTone,
    suunta: i.direction,
    kielet: i.strings.map((r) => r + 1).join(","),
    intervallit: i.intervals.join(","),
    kromaattinen: i.accidentals ? "1" : "0",
    alennukset: i.flats ? "1" : "0",
    kertaus: i.weak ? "1" : "0",
    vertailu: i.reference ? "1" : "0"
  });
}
const Oi = (i) => i.mode === "ear-note" ? "note" : ["scale", "chord"].includes(i.mode) && i.activity === "degree" ? "degree" : i.input, Dn = (i) => i.mode === "scale" && i.order !== "random", Zf = (i) => ["note", "degree"].includes(Oi(i)) ? "class" : Dn(i) ? "pitch" : i.check, _a = (i) => Oi(i) === "mic", In = "musiikin-kartta:harjoittelu", pu = 3, rs = [1, 2, pu], $a = () => ({ version: pu, settings: { ...Oa }, stats: {}, recent: [], sessions: [] }), qf = (i) => `${i.input}:${i.check}:${i.hint ? "guided" : "solo"}:${i.item}`, on = (i) => typeof i == "number" && Number.isFinite(i) && i >= 0;
function Qp(i) {
  return !!i && ["attempts", "correct", "totalMs", "lastSeen"].every((r) => on(i[r])) && i.correct <= i.attempts && (i.errors === void 0 || on(i.errors)) && (i.ema === void 0 || on(i.ema) && i.ema <= 1) && (i.emaMs === void 0 || on(i.emaMs));
}
function Yp(i) {
  return !!i && typeof i.id == "string" && on(i.count) && on(i.first) && i.first <= i.count && on(i.ms) && on(i.at) && (i.solo === void 0 || on(i.solo) && i.solo <= i.count) && (i.soloFirst === void 0 || on(i.soloFirst) && i.soloFirst <= (i.solo ?? i.count));
}
function Il(i) {
  if (!i) return $a();
  const r = JSON.parse(i);
  if (!r || ![1, 2, 3].includes(r.version) || !r.stats || typeof r.stats != "object" || Array.isArray(r.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(r.stats).some((p) => !Qp(p))) throw new Error("Virheellisiä tilastoja");
  if (r.recent !== void 0 && (!Array.isArray(r.recent) || r.recent.some((p) => !p || typeof p.id != "string" || !on(p.ms)))) throw new Error("Virheellisiä tuloksia");
  if (r.sessions !== void 0 && (!Array.isArray(r.sessions) || r.sessions.some((p) => !Yp(p)))) throw new Error("Virheellisiä kierroksia");
  const o = r.version < 3, c = ds(r.settings ?? {}), d = o && r.settings?.hints !== "always" && r.settings?.hints !== "off";
  d && (c.hints = "off");
  const f = {
    version: pu,
    settings: c,
    stats: Object.fromEntries(Object.entries(r.stats).map(([p, h]) => [p, { ...h, errors: h.errors ?? 0 }])),
    recent: (r.recent ?? []).slice(-500),
    sessions: (r.sessions ?? []).slice(-200)
  };
  return (d || r.notice === "hints-default") && (f.notice = "hints-default"), on(r.replacedAt) && (f.replacedAt = r.replacedAt), f;
}
const tf = 2500, Jp = 8e3, nf = 0.3, fs = (i) => i.ema ?? i.correct / i.attempts, hs = (i) => i.emaMs ?? i.totalMs / i.attempts;
function vu(i) {
  if (!i?.attempts) return null;
  const r = Math.max(0, Math.min(1, 1 - (hs(i) - tf) / (Jp - tf)));
  return fs(i) * 0.65 + r * 0.35;
}
function Xp(i) {
  return !i || i.attempts < 3 ? 3 : 0.25 + (1 - vu(i)) * 3;
}
class rf {
  constructor(r, o) {
    this.storage = r, this.locks = o;
    try {
      this.show(r?.getItem(In) ?? null);
    } catch {
      this.warn();
    }
    this.loading = this.ordered, this.ready = this.loading ? this.recover().finally(() => {
      this.loading = !1, this.notify();
    }) : Promise.resolve();
  }
  storage;
  locks;
  data = $a();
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
    this.listeners.forEach((r) => r());
  }
  warn() {
    this.warning = "Selaintallennusta ei voitu vahvistaa. Auki olevan kierroksen vahvistamattomat vastaukset voi ladata erikseen.";
  }
  subscribe(r) {
    return this.listeners.add(r), () => {
      this.listeners.delete(r);
    };
  }
  get unconfirmedResults() {
    return [...this.pending.values()].filter(({ failed: r, result: o }) => r && o.at > (this.data.replacedAt ?? -1) && !this.data.recent.some((c) => c.id === o.id)).map(({ result: r }) => ({ result: r }));
  }
  show(r) {
    this.data = Il(r), this.cached = r;
  }
  applyResult(r) {
    const { mirror: o, kept: c, ambiguous: d, unknown: f } = r;
    this.evidence = r.unread ? { ...this.evidence, mirror: o } : { mirror: o, kept: c, ambiguous: d, unknown: f }, this.stored = r.raw;
    try {
      this.show(r.raw);
    } catch {
      this.warning = "Selaimessa on tuntematon tai vioittunut harjoitustallenne. Sitä ei korvata tavallisella tallennuksella. Tämän käynnin vastaukset voi ladata erikseen.";
      return;
    }
    for (const [p, h] of this.pending)
      (h.result.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((k) => k.id === p)) && this.pending.delete(p);
    this.warning = o === "ajantasainen" || o === "tuntematon" ? "" : "Tiedot ovat selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
  }
  /** Lukee vahvistetun sisällön. false = lukua ei saatu vahvistettua. */
  async recovered() {
    if (!this.storage) return !1;
    try {
      return this.applyResult(await zp(In, this.storage, this.locks, { versions: rs })), !0;
    } catch {
      return this.warn(), !1;
    }
  }
  async recover() {
    await this.recovered();
  }
  evidenceAction(r) {
    const o = this.storage;
    return !o || !this.ordered ? Promise.resolve() : (this.queue = this.queue.then(async () => {
      try {
        this.applyResult(await r(o));
      } catch {
        this.warn();
      }
      this.notify();
    }), this.queue);
  }
  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne yhtenä vientitiedostona. */
  async evidenceExport() {
    const { copies: r, ambiguous: o } = await Bp(In, this.locks);
    return {
      type: "eriavat-selaintallenteet",
      key: In,
      exportedAt: Date.now(),
      copies: r.map(({ reason: c, at: d, revision: f, digest: p, raw: h }) => ({ reason: c, at: d, revision: f, digest: p, raw: h })),
      ambiguous: o ?? null,
      current: this.evidence.unknown?.where === "tallenne" ? this.stored : null
    };
  }
  /** Käyttäjä poistaa ilmoituksessa näytetyt kopiot ja epäselvän aikeen. Myöhemmin talletetut säilyvät. */
  forgetEvidence(r) {
    return this.evidenceAction((o) => Hp(In, o, r, this.locks, { versions: rs }));
  }
  /** Erikseen vahvistettu korvaus: tuntematon yhteensopivuuskopio korvataan vahvistetulla sisällöllä. */
  replaceUnknownMirror() {
    const r = this.evidence.unknown?.where === "peili" ? this.evidence.unknown.digest : void 0;
    return r ? this.evidenceAction((o) => Gp(In, o, r, this.locks, { versions: rs })) : Promise.resolve();
  }
  /** Erikseen vahvistettu korvaus: tuntematon tallenne korvataan tyhjillä tuloksilla. Alkuperäinen jää talteen. */
  replaceUnknownStored() {
    const r = this.evidence.unknown?.where === "tallenne" ? this.evidence.unknown.digest : void 0;
    if (!r) return Promise.resolve();
    const o = Date.now();
    return this.edit((c) => ({ ...$a(), settings: c.settings, replacedAt: o }), void 0, !0, { replace: r });
  }
  retryStorage() {
    return this.queue = this.queue.then(async () => {
      await this.recover(), this.notify();
    }), this.queue;
  }
  edit(r, o, c = !1, d = {}, f) {
    const p = () => {
      const w = o && this.pending.get(o);
      w && (w.failed = !0), this.warn(), f?.();
    }, h = (w, v, g) => {
      let S;
      try {
        S = Il(w);
      } catch (b) {
        if (!c) throw b;
        let N;
        try {
          N = JSON.parse(w ?? "null")?.version;
        } catch {
        }
        if (N !== void 0 && !rs.includes(N) && d.replace === void 0) throw b;
        S = this.data;
      }
      const M = r(S);
      return M && JSON.stringify(Rp(M, v, g));
    };
    if (!this.ordered || !this.storage) {
      try {
        const w = h(this.storage?.getItem(In) ?? this.cached);
        w !== void 0 && this.storage ? (this.storage.setItem(In, w), this.show(w)) : w !== void 0 && typeof window > "u" ? this.show(w) : !this.storage && typeof window < "u" && p(), o && (this.storage || typeof window > "u") && this.pending.delete(o);
      } catch {
        p();
      }
      this.notify();
      return;
    }
    const k = this.storage;
    return this.queue = this.queue.then(async () => {
      await this.ready;
      try {
        this.applyResult(await Vp(In, k, h, this.locks, { ...d, versions: rs })), o && this.pending.delete(o);
      } catch {
        p();
      }
      this.notify();
    }), this.queue;
  }
  settings(r, o = this.data.settings) {
    const c = Object.keys(r).filter((f) => JSON.stringify(r[f]) !== JSON.stringify(o[f])), d = Object.fromEntries(c.map((f) => [f, r[f]]));
    return this.edit((f) => ({ ...f, settings: ds({ ...f.settings, ...d }) }));
  }
  dismissNotice() {
    return this.edit((r) => (delete r.notice, r));
  }
  record(r, o) {
    return this.pending.set(r.id, { result: r, failed: !1 }), this.notify(), this.edit((c) => {
      if (r.at <= (c.replacedAt ?? -1) || c.recent.some((k) => k.id === r.id)) return;
      const d = qf(r), f = c.stats[d] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, p = Number(r.first), h = {
        attempts: f.attempts + 1,
        correct: f.correct + p,
        errors: f.errors + r.errors,
        totalMs: f.totalMs + r.ms,
        lastSeen: r.at,
        ema: f.attempts ? fs(f) + nf * (p - fs(f)) : p,
        emaMs: f.attempts ? hs(f) + nf * (r.ms - hs(f)) : r.ms
      };
      return Object.defineProperty(c.stats, d, { value: h, writable: !0, configurable: !0, enumerable: !0 }), c.recent = [...c.recent, r].slice(-500), this.putSession(c, o?.(c.replacedAt, c.recent)), c;
    }, r.id);
  }
  putSession(r, o) {
    if (o)
      return r.sessions = [...r.sessions.filter((c) => c.id !== o.id), o].slice(-200), r;
  }
  session(r) {
    return this.edit((o) => this.putSession(o, typeof r == "function" ? r(o.replacedAt, o.recent) : r));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(r) {
    if (!r.trim()) throw new Error("Tyhjä tiedosto");
    const o = Il(r), c = Date.now();
    return this.edit(() => ({ ...o, replacedAt: c }), void 0, !0);
  }
  /**
   * Poistaa tulokset ja tilastot. Asetukset säilyvät. Epäonnistumisen jälkeen vahvistettu sisältö luetaan uudelleen,
   * jotta käyttäjälle ei kerrota tietojen säilyneen, jos nollaus ehti vahvistua (UUSI-01.6, Y1).
   */
  async clearProgress() {
    const r = Date.now();
    let o = !1;
    await this.edit(
      (f) => ({ ...$a(), settings: f.settings, replacedAt: r }),
      void 0,
      !0,
      { forget: !0 },
      () => {
        o = !0;
      }
    );
    const c = () => this.evidence.mirror === "odottaa" || this.evidence.mirror === "lukuvirhe";
    if (!o) return this.ordered && c() ? "peili-odottaa" : "poistettu";
    if (!this.ordered || !this.storage) return "ei-poistettu";
    let d = !1;
    return this.queue = this.queue.then(async () => {
      d = await this.recovered(), this.notify();
    }), await this.queue, d ? this.data.replacedAt !== r ? "ei-poistettu" : c() ? "peili-odottaa" : "poistettu" : "epavarma";
  }
}
const Zp = 4e3, sf = 12, qp = 1500;
function ev(i, r) {
  const o = i.left + i.stickyLeft, c = i.right;
  let d = 0;
  if (r.left < o ? d = r.left - o - sf : r.right > c && (d = r.right - c + sf), d === 0) return null;
  const f = Math.max(0, Math.min(i.maxScroll, i.scrollLeft + d));
  return Math.abs(f - i.scrollLeft) < 1 ? null : f;
}
function tv(i, r) {
  return r.right <= i.left + i.stickyLeft || r.left >= i.right;
}
function eh(i, r, o, { stickySelector: c, enabled: d = !0, playback: f } = {}) {
  const p = A.useRef(0), h = A.useRef(!1), k = A.useRef(""), w = A.useRef(0), v = A.useRef(f);
  A.useEffect(() => {
    const g = i.current;
    if (!g || !d) return;
    const S = () => {
      p.current = Date.now() + Zp;
    }, M = () => {
      h.current = !0, S();
    }, b = () => {
      h.current && (h.current = !1, S());
    }, N = (x) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(x.key) && S();
    };
    return g.addEventListener("pointerdown", M, { passive: !0 }), g.addEventListener("touchstart", M, { passive: !0 }), g.addEventListener("wheel", S, { passive: !0 }), g.addEventListener("keydown", N), window.addEventListener("pointerup", b, { passive: !0 }), window.addEventListener("pointercancel", b, { passive: !0 }), window.addEventListener("touchend", b, { passive: !0 }), window.addEventListener("touchcancel", b, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", M), g.removeEventListener("touchstart", M), g.removeEventListener("wheel", S), g.removeEventListener("keydown", N), window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), window.removeEventListener("touchend", b), window.removeEventListener("touchcancel", b);
    };
  }, [i, d]), A.useLayoutEffect(() => {
    const g = f !== void 0 && !!f && f !== v.current;
    v.current = f, g && !h.current && (p.current = 0);
  }, [f]), A.useLayoutEffect(() => {
    f === void 0 && k.current === "" && o !== "" && Date.now() - w.current > qp && !h.current && (p.current = 0), k.current !== "" && o === "" && (w.current = Date.now()), k.current = o;
    const g = i.current;
    if (!g || !d || !o || h.current || Date.now() < p.current) return;
    const S = g.querySelector(r);
    if (!S) return;
    const M = g.getBoundingClientRect(), b = S.getBoundingClientRect(), N = c ? g.querySelector(c) : null, x = N && getComputedStyle(N).position === "sticky" ? N.getBoundingClientRect().width : 0, D = {
      left: M.left,
      right: M.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: x
    }, z = ev(D, b);
    if (z === null) return;
    const V = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || tv(D, b);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: z, behavior: V ? "auto" : "smooth" }) : g.scrollLeft = z;
  }, [i, r, o, c, d, f]);
}
const nv = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), iv = ["e", "B", "G", "D", "A", "E"];
function th({ string: i }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      i + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: iv[i] })
    ] }),
    i === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : i === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const nh = (i) => ({ "--string-thickness": 1.25 + i * 0.45 + "px" }), rv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function ih({ min: i, max: r }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: r - i + 1 }, (o, c) => {
      const d = i + c;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : nv.has(d) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function fi({ area: i, marks: r = [], mutedStrings: o = [], disabled: c = !1, onAnswer: d, caption: f = "Otelauta", follow: p = "hints", playback: h }) {
  const k = { "--cols": i.max - i.min + 1 }, { strings: w, min: v, max: g } = i, [S, M] = A.useState({ string: Math.min(...w), fret: v }), b = A.useRef(null), N = new Map(r.map((B) => [Ue(B), B])), x = r.map((B) => `${Ue(B)}${B.kind}`).join(",");
  A.useEffect(() => {
    if (p !== "hints") return;
    const B = b.current, I = B?.querySelector(".target, .anchor");
    B && I && (B.scrollLeft += I.getBoundingClientRect().left - B.getBoundingClientRect().left - B.clientWidth / 2 + I.clientWidth / 2);
  }, [x, p]), A.useEffect(() => {
    p === "playing" && b.current && (b.current.scrollLeft = 0);
  }, [p, v, g]);
  const D = r.find((B) => B.kind === "playing");
  eh(b, ".playing", D ? Ue(D) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: h });
  const [z, _] = A.useState({ left: !1, right: !1 });
  A.useEffect(() => {
    const B = b.current;
    if (!B) return;
    const I = () => {
      const $ = B.scrollLeft > 2, re = B.scrollLeft + B.clientWidth < B.scrollWidth - 2;
      _((ee) => ee.left === $ && ee.right === re ? ee : { left: $, right: re });
    };
    I(), B.addEventListener("scroll", I, { passive: !0 });
    const O = typeof ResizeObserver > "u" ? null : new ResizeObserver(I);
    return O?.observe(B), () => {
      B.removeEventListener("scroll", I), O?.disconnect();
    };
  }, [x, v, g]);
  const V = w.includes(S.string) && S.fret >= v && S.fret <= g ? S : { string: Math.min(...w), fret: v };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (z.left ? " more-left" : "") + (z.right ? " more-right" : ""), children: [
    (z.left || z.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      z.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      z.left && z.right ? "molemmilla puolilla" : z.right ? "oikealla" : "vasemmalla",
      z.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: b, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board", style: k, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        f,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(ih, { min: v, max: g }),
      /* @__PURE__ */ a.jsx("tbody", { children: De.OPEN_PITCHES.map((B, I) => /* @__PURE__ */ a.jsxs("tr", { className: w.includes(I) ? "" : "unused", style: nh(I), children: [
        /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${I + 1}. kieli: ${Xt[I]}${o.includes(I) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(th, { string: I }),
          o.includes(I) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        gr([I], v, g).map((O) => {
          const $ = N.get(Ue(O)), re = `${Xt[I]}-kieli, ${Li(O.fret)}`;
          return /* @__PURE__ */ a.jsx("td", { className: `${O.fret === 0 ? "open-fret " : ""}${$ ? $.kind === "answer" ? "target" : $.kind : ""}`, children: /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "data-string": I,
              "data-fret": O.fret,
              tabIndex: V.string === I && V.fret === O.fret ? 0 : -1,
              onFocus: () => M(O),
              onKeyDown: (ee) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(ee.key)) return;
                ee.preventDefault();
                const xe = [...w].sort((H, ue) => H - ue), Ee = xe.indexOf(I), J = ee.key === "ArrowUp" ? xe[Math.max(0, Ee - 1)] : ee.key === "ArrowDown" ? xe[Math.min(xe.length - 1, Ee + 1)] : I, ce = ee.key === "Home" ? v : ee.key === "End" ? g : Math.max(v, Math.min(g, O.fret + (ee.key === "ArrowRight" ? 1 : ee.key === "ArrowLeft" ? -1 : 0)));
                ee.currentTarget.closest("table")?.querySelector(`button[data-string="${J}"][data-fret="${ce}"]`)?.focus();
              },
              disabled: c || !w.includes(I),
              "aria-label": re + ($ ? `, ${rv[$.kind]}${$.label ? " " + $.label : ""}` : ""),
              onClick: () => d?.(O),
              children: $ ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: $.label || "●" }) : null
            }
          ) }, O.fret);
        })
      ] }, I)) })
    ] }) })
  ] });
}
function sv({ area: i, stats: r, input: o, check: c, flats: d }) {
  const { strings: f, min: p, max: h } = i, k = `${o}:${c}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": h - p + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(ih, { min: p, max: h }),
    /* @__PURE__ */ a.jsx("tbody", { children: De.OPEN_PITCHES.map((w, v) => /* @__PURE__ */ a.jsxs("tr", { className: f.includes(v) ? "" : "unused", style: nh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${Xt[v]}`, children: /* @__PURE__ */ a.jsx(th, { string: v }) }),
      gr([v], p, h).map((g) => {
        const S = Object.hasOwn(r, k + Ue(g)) ? r[k + Ue(g)] : void 0, M = vu(S), b = M === null ? "unseen" : S.attempts < 3 ? "few" : M >= 0.8 ? "strong" : M >= 0.5 ? "growing" : "weak", N = `${Xt[v]}-kieli, ${Li(g.fret)}, ${Pe(g.midi, d)}`, x = S ? `${Math.round(M * 100)} %, ${S.correct}/${S.attempts} heti oikein, viime aikoina ${Math.round(fs(S) * 100)} % ja ${(hs(S) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${b}`, title: `${N}: ${x}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: M === null ? "·" : S.attempts < 3 ? "?" : Math.round(M * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            N,
            ": ",
            x
          ] })
        ] }, g.fret);
      })
    ] }, v)) })
  ] }) });
}
const av = (i) => i.mode === "scale" || i.mode === "chord" || i.mode === "caged", Qa = (i) => i.mode === "scale" ? De.scaleNotes(De.SCALES[i.scale]) : Pi[i.mode === "caged" ? "maj" : i.chord].tones, rh = (i) => De.fingeringBoxes(i.root, De.SCALES[i.scale], "pentatonic", [i.box])[0].positions[0];
function $i(i) {
  if (i.mode === "caged") {
    const r = Uf(i.root, i.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...r), max: Math.max(...r), fixed: "shape" };
  }
  if (i.mode === "scale" && i.box) {
    const r = rh(i);
    return { strings: i.strings, min: r.start, max: r.end, fixed: "box" };
  }
  return { strings: i.strings, min: i.min, max: i.max, fixed: "" };
}
function ov(i) {
  const r = $i(i);
  return r.fixed ? { ...r, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, r.min - 1), max: Math.min(24, r.max + 1) } : r;
}
function ks(i) {
  const r = $i(i), o = gr(r.strings, r.min, r.max);
  if (i.mode === "notes" || i.mode === "ear-note" || i.mode === "repeat")
    return o.filter((f) => i.accidentals || ![1, 3, 6, 8, 10].includes(Ve(f.midi)));
  if (i.mode === "caged") {
    const f = new Set(Uf(i.root, i.shape).map(Ue));
    return o.filter((p) => f.has(Ue(p)));
  }
  if (i.mode === "interval") return o;
  const c = o.filter((f) => Qa(i).some(([p]) => Ve(f.midi - i.root) === p));
  if (i.mode !== "scale" || !i.box) return c;
  const d = rh(i);
  return c.filter((f) => {
    const p = d.strings[f.string];
    return p.length > 0 && f.fret >= p[0] && f.fret <= p.at(-1);
  });
}
function sh(i, r) {
  return (i.direction === "both" ? ["up", "down"] : [i.direction]).flatMap((c) => i.intervals.map((d) => ({
    iv: d,
    direction: c,
    pairs: r.flatMap((f) => r.filter((p) => p.midi === f.midi + (c === "down" ? -d : d)).map((p) => ({ reference: f, target: p })))
  }))).filter((c) => c.pairs.length);
}
function lv(i) {
  const r = Qa(i);
  return i.mode !== "chord" || i.chordTone === "random" ? [] : i.chordTone === "build" ? r : r.filter(([, o]) => o.endsWith(i.chordTone));
}
function Xl(i) {
  const r = ks(i), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!r.length)
    return i.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${i.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : i.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : i.mode !== "interval" && !i.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const c = lv(i).filter(([d]) => !r.some((f) => Ve(f.midi - i.root) === d));
  return c.length ? `Valitulta alueelta puuttuu soinnun ${c.map(([, d]) => d + ". aste").join(" ja ")}. ${o}` : i.mode === "interval" && !sh(i, r).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Dn(i) && new Set(r.map((d) => d.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function uv(i, r) {
  const o = [...new Map([...r].sort((c, d) => c.midi - d.midi || c.string - d.string).map((c) => [c.midi, c])).values()];
  return i.order === "down" ? o.reverse() : o;
}
function ah(i) {
  return Dn(i) ? new Set(ks(i).map((r) => r.midi)).size : i.rounds;
}
function cv(i, r) {
  return i.hints === "always" ? 2 : i.hints === "fade" ? r <= 3 ? 2 : r <= 6 ? 1 : 0 : 0;
}
function lr(i, r, o = Math.random) {
  if (!i.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const c = r.reduce((p, h) => p + h, 0), d = Math.min(0.999999999, Math.max(0, o()));
  if (!(c > 0)) return i[Math.floor(d * i.length)];
  let f = d * c;
  for (let p = 0; p < i.length; p++)
    if (f -= r[p], f < 0) return i[p];
  return i.at(-1);
}
const af = (i, r) => i.mode === "caged" ? `caged:${i.root}:${i.shape}:${r}` : i.mode === "chord" ? `chord:${i.root}:${i.chord}:${r}:${i.activity}` : `scale:${i.root}:${i.scale}:${r}:${i.activity}`;
function _i(i, r) {
  const o = i.filter((c) => !r(c));
  return o.length ? o : i;
}
function dv(i, r, o = {}, c, d = Math.random) {
  const f = Xl(i);
  if (f) throw new Error(f);
  const p = Zf(i), h = Oi(i), k = p === "pitch", w = (O) => i.weak ? Xp(o[qf({ input: h, check: p, hint: !1, item: O })]) : 1, v = (O) => lr(O, O.map(() => 1), d), g = ks(i), S = { check: p, sound: [], choices: "position" };
  if (i.mode === "notes") {
    const O = _i(g, (ee) => !!c && Ue(ee) === Ue(c.position)), $ = lr(O, O.map((ee) => w(`notes:${Ue(ee)}`)), d), re = Pe($.midi, i.flats, k);
    return {
      ...S,
      position: $,
      midi: $.midi,
      name: re,
      item: `notes:${Ue($)}`,
      prompt: `Etsi ${re} ${hu[$.string]}.`
    };
  }
  if (i.mode === "ear-note") {
    const O = (xe) => `ear-note:${Ve(xe.midi)}${i.reference ? ":ref" : ""}`, $ = _i(g, (xe) => !!c && Ve(xe.midi) === Ve(c.midi)), re = lr($, $.map((xe) => w(O(xe))), d), ee = i.reference ? 57 + 12 * Math.round((re.midi - 57) / 12) : void 0;
    return {
      ...S,
      position: re,
      midi: re.midi,
      name: Pe(re.midi, i.flats),
      item: O(re),
      choices: "note",
      reference: ee,
      sound: ee === void 0 ? [re.midi] : [ee, re.midi],
      prompt: i.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (i.mode === "repeat") {
    const O = _i(g, (re) => !!c && re.midi === c.midi), $ = lr(O, O.map((re) => w(`repeat:${re.midi}`)), d);
    return {
      ...S,
      position: $,
      midi: $.midi,
      name: Pe($.midi, i.flats, !0),
      item: `repeat:${$.midi}`,
      sound: [$.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (i.mode === "interval") {
    const O = _i(sh(i, g), (ee) => c?.interval === ee.iv && c?.direction === ee.direction), $ = lr(O, O.map((ee) => w(`interval:${ee.iv}:${ee.direction}`)), d), re = v(_i($.pairs, (ee) => c?.reference === ee.reference.midi));
    return {
      ...S,
      position: re.target,
      midi: re.target.midi,
      name: Pe(re.target.midi, i.flats, !0),
      item: `interval:${$.iv}:${$.direction}`,
      interval: $.iv,
      direction: $.direction,
      reference: re.reference.midi,
      sound: [re.reference.midi, re.target.midi],
      prompt: `Kuulet ${$.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${Pe(re.reference.midi, i.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const M = Qa(i);
  let b, N = 0;
  if (Dn(i)) {
    const O = uv(i, g);
    N = O.length, b = O[r % O.length];
  } else {
    const O = M.filter(([ee]) => g.some((xe) => Ve(xe.midi - i.root) === ee)), $ = i.mode === "chord" && i.chordTone !== "random" ? i.chordTone === "build" ? [M[r % M.length]] : M.filter(([, ee]) => ee.endsWith(i.chordTone)) : _i(O, ([ee]) => c?.interval === ee), [re] = lr($, $.map(([ee]) => w(af(i, ee))), d);
    b = v(_i(g.filter((ee) => Ve(ee.midi - i.root) === re), (ee) => !!c && Ue(ee) === Ue(c.position)));
  }
  const x = Ve(b.midi - i.root), D = M.find(([O]) => O === x)[1], z = us(i.root, x, D), _ = k ? z + _p(b.midi, z) : z, V = i.mode === "scale" ? `${ci(i.root)}-${De.SCALES[i.scale].name}${i.box ? `, boksi ${i.box}` : ""}` : i.mode === "caged" ? `${ci(i.root)}-duurisointu, ${i.shape}-muoto` : Kf(i.root, i.chord), B = i.mode !== "caged" && i.activity === "degree", I = B ? `${V}: mikä aste on ${z}?` : N ? `${V} ${i.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${r % N + 1}/${N}: ${D}. aste (${_}).` : `${V}: etsi ${D}. aste${k ? ` (${_})` : ""}.`;
  return {
    ...S,
    position: b,
    midi: b.midi,
    name: _,
    item: af(i, x),
    prompt: I,
    degree: D,
    interval: x,
    choices: B ? "degree" : "position"
  };
}
function Zl(i, r, o) {
  return Number.isInteger(r) && (o === "class" ? Ve(i) === Ve(r) : i === r);
}
function oh(i, r, o) {
  return Zl(r.midi, o.midi, r.check) ? i.mode === "notes" ? o.string === r.position.string : av(i) ? ks(i).some((c) => Ue(c) === Ue(o)) : !0 : !1;
}
function fv(i, r) {
  const o = $i(i);
  return gr(o.strings, o.min, o.max).filter((c) => oh(i, r, c));
}
const Mt = (i, r, o) => ({ ...i, label: r, kind: o }), hv = (i) => i.charAt(0).toUpperCase() + i.slice(1);
function mv(i, r, o) {
  if (o <= 0) return { marks: [], text: "" };
  const c = o >= 2, d = $i(i), f = gr(d.strings, d.min, d.max), p = fv(i, r);
  if (i.mode === "notes") {
    if (c) return { marks: p.map((D) => Mt(D, r.name, "answer")), text: `${r.name} on ${Bf[r.position.string]}: ${Li(r.position.fret)}.` };
    const N = f.find((D) => D.string === r.position.string), x = Pe(N.midi, i.flats);
    return {
      marks: [Mt(N, x, "anchor")],
      text: `Apupiste: ${Ap[N.string]} ${N.fret === 0 ? "vapaa sävel" : N.fret + ". nauhan sävel"} on ${x}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (i.mode === "ear-note")
    return c ? { marks: [Mt(r.position, r.name, "answer")], text: `Sävel on ${r.name}.` } : { marks: [Mt(r.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${Xt[r.position.string]}-kieli, ${Li(r.position.fret)}.` };
  if (i.mode === "repeat")
    return c ? { marks: p.map((N) => Mt(N, Pe(N.midi, i.flats, r.check === "pitch"), "answer")), text: `Sävel on ${r.name}.` } : { marks: [], text: `Sävel löytyy ${hu[r.position.string]}.` };
  if (i.mode === "interval") {
    const N = Pe(r.reference, i.flats, !0), x = f.filter((D) => D.midi === r.reference).map((D) => Mt(D, N, "anchor"));
    return c ? {
      marks: [...x, ...p.map((D) => Mt(D, Pe(D.midi, i.flats, !0), "answer"))],
      text: `${hv(cs[r.interval])} ${r.direction === "up" ? "ylöspäin" : "alaspäin"}: ${N} → ${r.name}.`
    } : { marks: x, text: `Alkusävel ${N} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${r.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const h = ks(i), k = Qa(i), w = (N) => k.find(([x]) => x === Ve(N.midi - i.root))?.[1] ?? "", v = us(i.root, r.interval, r.degree), g = h.filter((N) => Ve(N.midi - i.root) === 0), S = (N) => p.some((x) => Ue(x) === Ue(N)), M = `${r.degree}. aste on ${v}.`;
  if (i.mode === "caged")
    return c ? { marks: h.map((N) => Mt(N, w(N), S(N) ? "answer" : "shape")), text: M } : { marks: h.map((N) => Mt(N, "", "shape")), text: `${i.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${r.degree}. aste?` };
  const b = i.mode === "scale" ? "asteikon" : "soinnun";
  if (r.choices === "degree") {
    const N = h.filter((x) => Ve(x.midi) === Ve(r.midi));
    return c ? { marks: [...(r.interval === 0 ? [] : g).map((x) => Mt(x, "1", "anchor")), ...N.map((x) => Mt(x, r.degree, "answer"))], text: `${v} on ${r.degree}. aste.` } : r.interval === 0 ? { marks: N.map((x) => Mt(x, v, "shape")), text: `Katso ${b} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((x) => Mt(x, "1", "anchor")), ...N.map((x) => Mt(x, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return c ? { marks: [...g.filter((N) => !S(N)).map((N) => Mt(N, "1", "anchor")), ...p.map((N) => Mt(N, r.degree, "answer"))], text: M } : r.interval === 0 ? { marks: [], text: `1. aste on ${b} perussävel ${ci(i.root)}.` } : { marks: g.map((N) => Mt(N, "1", "anchor")), text: `Apupiste: perussävelet (1). ${r.degree}. aste on ${r.interval} puoliaskelta perussävelen yläpuolella.` };
}
class pv {
  constructor(r, o, c, d = () => performance.now(), f = Math.random) {
    this.settings = r, this.stats = o, this.record = c, this.now = d, this.random = f, this.total = ah(r);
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
      this.question = dv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = cv(this.settings, this.index), this.started = this.now(), this.phase = "active";
    }
  }
  pause() {
    ["active", "feedback"].includes(this.phase) && (this.prior = this.phase, this.pausedAt = this.now(), this.phase = "paused");
  }
  resume() {
    this.phase === "paused" && (this.started += this.now() - this.pausedAt, this.phase = this.prior);
  }
  /** Vihjeen käyttö jää voimaan, vaikka vihje piilotettaisiin näkyvistä. */
  useHint(r) {
    this.phase === "active" && (this.hintLevel = Math.max(this.hintLevel, Math.min(2, Math.round(r))));
  }
  /** heldMs: kuinka kauan mikrofonin sävel oli soinut ennen hyväksymistä. Se ei kuulu vastausaikaan. */
  answer(r, o, c, d = 0) {
    if (this.phase !== "active" || !this.question) return "ignored";
    const f = this.question;
    if (!(o === "degree" ? r === f.interval : o === "note" ? Zl(f.midi, r, "class") : o === "board" ? !!c && oh(this.settings, f, c) : Zl(f.midi, r, f.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const h = o === "board" ? c : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: h && this.settings.mode === "notes" ? `notes:${Ue(h)}` : f.item,
      mode: this.settings.mode,
      input: o,
      check: f.check,
      expected: f.midi,
      played: r,
      first: this.errors === 0,
      errors: this.errors,
      ms: Math.max(0, this.now() - this.started - Math.max(0, d)),
      hint: this.hintLevel > 0,
      hintLevel: this.hintLevel,
      mismatches: this.mismatches,
      at: Date.now()
    };
    return h ? k.position = Ue(h) : this.settings.mode === "notes" && (k.position = Ue(f.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function ql(i) {
  const r = i.filter((o) => !o.hint);
  return {
    count: i.length,
    first: i.filter((o) => o.first).length,
    solo: r.length,
    soloFirst: r.filter((o) => o.first).length,
    guided: i.length - r.length,
    ms: i.reduce((o, c) => o + c.ms, 0)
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
], hr = (i) => eu.find(([r]) => r === i)?.[1] ?? i;
function Ft({ label: i, children: r }) {
  const o = A.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: i }),
    A.cloneElement(r, { id: o })
  ] });
}
function of({ legend: i, name: r, value: o, options: c, onChange: d, disabled: f }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: f, children: [
    /* @__PURE__ */ a.jsx("legend", { children: i }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: c.map((p) => /* @__PURE__ */ a.jsxs("label", { className: p.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: r, value: p.value, checked: p.value === o, onChange: () => d(p.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: p.title }),
        /* @__PURE__ */ a.jsx("small", { children: p.summary })
      ] })
    ] }, p.value)) })
  ] });
}
function lf(i) {
  const r = $i(i), o = ah(i), c = Oi(i), d = c === "mic" ? "soita kitaralla" : c === "board" ? "vastaa otelaudalta" : c === "note" ? "vastaa sävelnimellä" : "vastaa asteella", f = r.fixed === "shape" ? `${i.shape}-muoto, nauhat ${r.min}–${r.max}` : r.fixed === "box" ? `boksi ${i.box}, nauhat ${r.min}–${r.max}` : `nauhat ${r.min}–${r.max}`, p = r.strings.length === 6 ? "" : ` · kielet ${r.strings.map((h) => h + 1).join(", ")}`;
  return `${Wa[i.hints].title} · ${d} · ${Dn(i) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${f}${p}`;
}
function uf({ s: i, change: r, locked: o, problem: c }) {
  const d = A.useId(), f = (v, g) => r({ ...i, [v]: g }), p = $i(i), h = Oi(i) === "note" || Oi(i) === "degree", k = ["scale", "chord", "caged"].includes(i.mode), w = ["notes", "ear-note", "repeat"].includes(i.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Ft, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: i.mode, onChange: (v) => f("mode", v.target.value), children: eu.map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: eu.find(([v]) => v === i.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Ft, { label: i.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: i.root, onChange: (v) => f("root", Number(v.target.value)), children: De.CHROM.map((v, g) => /* @__PURE__ */ a.jsx("option", { value: g, children: v }, v)) }) }),
      i.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Ft, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: i.scale, onChange: (v) => f("scale", v.target.value), children: Object.entries(De.SCALES).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Ft, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ a.jsxs("select", { value: i.box, onChange: (v) => f("box", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ a.jsx(Ft, { label: "Sävelten järjestys", children: /* @__PURE__ */ a.jsxs("select", { value: i.order, onChange: (v) => f("order", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ a.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ a.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      i.mode === "chord" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Ft, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: i.chord, onChange: (v) => f("chord", v.target.value), children: Object.entries(Pi).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Ft, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ a.jsxs("select", { value: i.chordTone, onChange: (v) => f("chordTone", v.target.value), children: [
          /* @__PURE__ */ a.jsxs("option", { value: "build", children: [
            "Rakenna: 1 → 3 → 5",
            i.chord === "dom7" ? " → ♭7" : ""
          ] }),
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen sointusävel" }),
          /* @__PURE__ */ a.jsx("option", { value: "1", children: "Perussävel · 1" }),
          /* @__PURE__ */ a.jsxs("option", { value: "3", children: [
            "Terssi · ",
            i.chord === "min" ? "♭3" : "3"
          ] }),
          /* @__PURE__ */ a.jsx("option", { value: "5", children: "Kvintti · 5" }),
          i.chord === "dom7" && /* @__PURE__ */ a.jsx("option", { value: "7", children: "Septimi · ♭7" })
        ] }) })
      ] }),
      i.mode === "caged" ? /* @__PURE__ */ a.jsx(Ft, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ a.jsx("select", { value: i.shape, onChange: (v) => f("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ a.jsx(Ft, { label: "Tehtävä", children: /* @__PURE__ */ a.jsxs("select", { value: i.activity, onChange: (v) => f("activity", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ a.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    i.mode === "interval" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ a.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: i.intervals.includes(v), onChange: (g) => f("intervals", g.target.checked ? [...i.intervals, v] : i.intervals.filter((S) => S !== v)) }),
        cs[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Ft, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: i.direction, onChange: (v) => f("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      of,
      {
        legend: "Harjoittelutapa",
        name: `${d}-way`,
        value: i.hints,
        onChange: (v) => f("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Wa[v] }))
      }
    ),
    h ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(of, { legend: "Vastaustapa", name: `${d}-input`, value: i.input, onChange: (v) => f("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Ft, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: i.rounds, disabled: Dn(i), onChange: (v) => f("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !h && /* @__PURE__ */ a.jsx(Ft, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Dn(i) ? "pitch" : i.check, disabled: Dn(i), onChange: (v) => f("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Ft, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(i.flats), onChange: (v) => f("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Dn(i) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      p.fixed ? /* @__PURE__ */ a.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        p.fixed === "shape" ? `${i.shape}-muoto` : `Boksi ${i.box}`,
        " määrää harjoitusalueen: nauhat ",
        p.min,
        "–",
        p.max,
        "."
      ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((v) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": i.min === 0 && i.max === v, onClick: () => r({ ...i, min: 0, max: v }), children: [
          "Nauhat 0–",
          v,
          v === 24 ? " · koko otelauta" : ""
        ] }, v)) }),
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsx(Ft, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: i.min, onChange: (v) => f("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Ft, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: i.min, max: "24", value: i.max, onChange: (v) => f("max", Number(v.target.value)) }) })
        ] })
      ] }),
      p.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: Xt.map((v, g) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: i.strings.includes(g), onChange: (S) => f("strings", S.target.checked ? [...i.strings, g] : i.strings.filter((M) => M !== g)) }),
          g + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        w && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: i.accidentals, onChange: (v) => f("accidentals", v.target.checked) }),
          " Myös ylennetyt ja alennetut sävelet"
        ] }),
        i.mode === "ear-note" && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: i.reference, onChange: (v) => f("reference", v.target.checked) }),
          " Soita ensin vertailusävel A"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: i.weak, onChange: (v) => f("weak", v.target.checked) }),
          " Kysy useammin heikkoja ja vähän harjoiteltuja kohteita"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: i.advance, onChange: (v) => f("advance", v.target.checked) }),
          " Siirry oikean vastauksen jälkeen itse seuraavaan kysymykseen"
        ] })
      ] })
    ] }),
    c && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: c })
  ] });
}
const cf = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function vv(i) {
  return i && Object.hasOwn(cf, i) ? cf[i] : null;
}
const kv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function yv({ onSelect: i }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: kv.map((r) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => i(r.id), children: [
      /* @__PURE__ */ a.jsx("span", { className: "learning-number", "aria-hidden": "true", children: r.number }),
      /* @__PURE__ */ a.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ a.jsx("strong", { children: r.title }),
        /* @__PURE__ */ a.jsx("span", { children: r.description }),
        /* @__PURE__ */ a.jsx("small", { children: r.example })
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, r.id)) })
  ] });
}
function gv({ onBack: i, onNotes: r }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home ear-exercise-menu", "aria-labelledby": "ear-exercise-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: i, children: "← Oppimispolut" }),
    /* @__PURE__ */ a.jsx("h2", { id: "ear-exercise-title", children: "Sävelkorva ja otelauta" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse harjoitus. Voit aloittaa sävelten paikoista tai opetella kuuntelemalla." }),
    /* @__PURE__ */ a.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: r, children: [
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
          /* @__PURE__ */ a.jsx("span", { children: "Kuuntele kappaleita ja löydä melodian kotisävel viiden kappaleen ensikeikassa." }),
          /* @__PURE__ */ a.jsx("small", { children: "Avaa peli" })
        ] }),
        /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] });
}
const jv = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, tu = 100, lh = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function ku(i) {
  if (i === null || i.trim() === "") return tu;
  const r = Number(i);
  return Number.isFinite(r) ? Math.round(Math.min(100, Math.max(0, r))) : tu;
}
function xv() {
  try {
    return ku(localStorage.getItem(lh));
  } catch {
    return tu;
  }
}
function wv(i) {
  try {
    localStorage.setItem(lh, String(ku(String(i))));
  } catch {
  }
}
function df(i, r, o = !0) {
  return o ? jv[i] * ku(String(r)) / 100 : 0;
}
function uh(i = () => new Audio()) {
  try {
    const r = i();
    return r.volume = 0.5, Math.abs(r.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Sv = 0.12, Nv = 2e3, Ev = 3;
function Cv(i, r = !1) {
  return r ? !0 : i.atLoopBoundary || i.drift <= Sv || i.seeking || i.readyState < Ev ? !1 : i.msSinceLastFix >= Nv;
}
const Tv = 1.5, Mv = 0.4, bv = 0.5;
let nu = null, _v = null;
function Av(i) {
  return nu !== null ? nu : (_v ??= uh()) ? 0 : Mv;
}
class ch {
  constructor(r = Av()) {
    this.latency = r;
  }
  latency;
  lastFix = /* @__PURE__ */ new WeakMap();
  /** Palauttaa true, jos raita kelattiin. force = toiston alku, käyttäjän kelaus tai raidan päälle kytkentä. */
  align(r, o, c = !1, d = performance.now()) {
    if (o.readyState < 1 || r.readyState < 1 || !c && (o.paused || r.paused)) return !1;
    const f = o.currentTime - r.currentTime, p = Math.abs(f), h = r.loop && Number.isFinite(r.duration) && Math.abs(p - r.duration) < 0.35, k = this.lastFix.get(o);
    if (!Cv({
      drift: p,
      atLoopBoundary: h,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: k === void 0 ? 1 / 0 : d - k
    }, c)) return !1;
    const w = !r.paused;
    !c && w && k !== void 0 && (this.latency = Math.min(Tv, Math.max(0, this.latency - bv * f)), nu = this.latency);
    let v = r.currentTime + (w ? this.latency : 0);
    Number.isFinite(o.duration) && (v = Math.min(v, Math.max(0, o.duration - 0.05)));
    try {
      o.currentTime = v;
    } catch {
      return !1;
    }
    return w ? this.lastFix.set(o, d) : this.lastFix.delete(o), !0;
  }
}
function Pv(i = globalThis.navigator) {
  return i ? /iPhone|iPad|iPod/.test(i.userAgent) || i.platform === "MacIntel" && i.maxTouchPoints > 1 : !1;
}
function Lv(i = Pv(), r = () => uh()) {
  return i ? "webaudio" : r() ? "element" : "webaudio";
}
function Rv(i = globalThis.navigator) {
  const r = i?.audioSession;
  r && r.type !== "playback" && (r.type = "playback");
}
const Ov = () => {
  const i = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!i) throw new Error("Web Audio API puuttuu");
  return new i();
};
class $v {
  constructor(r = Ov, o = globalThis.navigator) {
    this.create = r, this.nav = o;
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
        Rv(this.nav);
      } catch (r) {
        this.lastError = "Ääni-istunnon asetus epäonnistui: " + String(r);
      }
      return (!this.context || this.context.state === "closed") && (this.context = this.create(), this.gains = /* @__PURE__ */ new WeakMap()), this.context.state !== "running" && this.context.resume().catch((r) => {
        this.lastError = "Web Audio ei käynnistynyt: " + String(r);
      }), !0;
    } catch (r) {
      return this.lastError = "Web Audio ei ole käytettävissä: " + String(r), !1;
    }
  }
  /** Kytkee elementin yhden kerran: elementin oma ääni kulkee sen jälkeen vain GainNoden kautta. */
  route(r) {
    if (this.gains.has(r)) return !0;
    if (!this.context) return !1;
    try {
      const o = this.context.createMediaElementSource(r), c = this.context.createGain();
      return o.connect(c), c.connect(this.context.destination), this.gains.set(r, c), !0;
    } catch (o) {
      return this.lastError = "Raidan kytkentä äänenvoimakkuussäätimeen epäonnistui: " + String(o), !1;
    }
  }
  routed(r) {
    return !!r && this.gains.has(r);
  }
  setLevel(r, o) {
    const c = this.gains.get(r);
    c && (c.gain.value = o);
  }
  /** Raidan nykyinen GainNode-taso tai null, jos raitaa ei ole kytketty. */
  level(r) {
    const o = r ? this.gains.get(r) : void 0;
    return o ? o.gain.value : null;
  }
  close() {
    const r = this.context;
    this.context = null, this.gains = /* @__PURE__ */ new WeakMap(), r?.close().catch(() => {
    });
  }
}
const Fv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Iv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function ff(i) {
  if (!Number.isFinite(i) || i < 0) return "0:00";
  const r = Math.floor(i);
  return String(Math.floor(r / 60)) + ":" + String(r % 60).padStart(2, "0");
}
function dh() {
  const i = A.useRef(null), r = A.useRef(null), [o, c] = A.useState(!1), [d, f] = A.useState(!1), [p, h] = A.useState(!1), [k, w] = A.useState(0), [v, g] = A.useState(0), [S, M] = A.useState(""), b = A.useRef(new ch());
  function N(V = !1) {
    const B = i.current, I = r.current;
    !B || !I || !Number.isFinite(B.currentTime) || b.current.align(B, I, V);
  }
  function x() {
    i.current?.pause(), r.current?.pause(), c(!1);
  }
  async function D() {
    const V = i.current, B = r.current;
    if (!(!V || !B)) {
      if (o) {
        x();
        return;
      }
      M(""), B.muted = !d, B.volume = 0.55, V.volume = 0.75, N(!0);
      try {
        await Promise.all(d ? [V.play(), B.play()] : [V.play()]), N(), c(!0);
      } catch {
        x(), M("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function z(V) {
    const B = i.current, I = r.current;
    if (!(!B || !I || !Number.isFinite(V))) {
      B.currentTime = V;
      try {
        I.currentTime = V;
      } catch {
      }
      w(V);
    }
  }
  function _(V) {
    const B = i.current, I = r.current;
    if (f(V), !!I) {
      if (I.muted = !V, !V) {
        I.pause();
        return;
      }
      !B || !o || (N(!0), I.play().catch(() => M("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return A.useEffect(() => {
    const V = () => {
      document.hidden && (i.current?.pause(), r.current?.pause(), c(!1));
    };
    return document.addEventListener("visibilitychange", V), () => {
      document.removeEventListener("visibilitychange", V), i.current?.pause(), r.current?.pause();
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
              onChange: (V) => _(V.target.checked)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: "Kitara kuuluu" })
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "guitar-toggle", children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: p,
              onChange: (V) => h(V.target.checked)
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
          onChange: (V) => z(Number(V.target.value))
        }
      ),
      /* @__PURE__ */ a.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        ff(k),
        " / ",
        ff(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: Fv,
        loop: p,
        onLoadedMetadata: (V) => g(V.currentTarget.duration),
        onTimeUpdate: (V) => {
          w(V.currentTarget.currentTime), V.currentTarget.paused || N();
        },
        onEnded: () => {
          i.current?.loop || (r.current?.pause(), c(!1), w(v));
        },
        onPause: () => {
          r.current?.pause(), c(!1);
        },
        onError: () => M("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: Iv,
        muted: !0,
        loop: p,
        onLoadedMetadata: () => {
          const V = i.current, B = r.current;
          V?.duration && B?.duration && Math.abs(V.duration - B.duration) > 0.15 && M("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => M("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    S && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: S }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Dv = 4e3;
class hf extends Error {
  name = "MicSetupError";
}
async function zv(i, r) {
  if (!navigator.mediaDevices?.getUserMedia) throw new hf("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const o = {
    audio: {
      deviceId: i ? { exact: i } : void 0,
      // Selaimen puheenkäsittely vääristäisi kitaran sävelkorkeuden ja vaimentaisi soivan sävelen.
      echoCancellation: !1,
      noiseSuppression: !1,
      autoGainControl: !1,
      // Äänikortin soitintulo voi olla toinen kanava; mono-pyyntö summaisi kanavat puoleen tasoon.
      channelCount: { ideal: 2 }
    },
    video: !1
  }, c = await navigator.mediaDevices.getUserMedia(o);
  let d;
  try {
    if (d = r ? r() : new AudioContext(), d.state !== "running") {
      let w;
      await Promise.race([
        d.resume(),
        new Promise((v, g) => {
          w = setTimeout(() => g(new hf("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Dv);
        })
      ]).finally(() => clearTimeout(w));
    }
    const f = d.createMediaStreamSource(c), p = d, h = c.getAudioTracks?.()[0] ?? c.getTracks()[0], k = h?.getSettings?.() ?? {};
    return {
      context: d,
      source: f,
      stream: c,
      label: h?.label ?? "",
      deviceId: k.deviceId ?? "",
      channelCount: k.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((w) => w.stop()), f.disconnect(), r || p.close().catch(() => {
        });
      }
    };
  } catch (f) {
    throw c.getTracks().forEach((p) => p.stop()), r || await d?.close().catch(() => {
    }), f;
  }
}
async function Vv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((r) => r.kind === "audioinput" && r.deviceId) : [];
}
var Dl, mf;
function Bv() {
  if (mf) return Dl;
  mf = 1;
  function i(r) {
    if (this.size = r | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = r << 1;
    for (var o = new Array(this.size * 2), c = 0; c < o.length; c += 2) {
      const w = Math.PI * c / this.size;
      o[c] = Math.cos(w), o[c + 1] = -Math.sin(w);
    }
    this.table = o;
    for (var d = 0, f = 1; this.size > f; f <<= 1)
      d++;
    this._width = d % 2 === 0 ? d - 1 : d, this._bitrev = new Array(1 << this._width);
    for (var p = 0; p < this._bitrev.length; p++) {
      this._bitrev[p] = 0;
      for (var h = 0; h < this._width; h += 2) {
        var k = this._width - h - 2;
        this._bitrev[p] |= (p >>> h & 3) << k;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Dl = i, i.prototype.fromComplexArray = function(o, c) {
    for (var d = c || new Array(o.length >>> 1), f = 0; f < o.length; f += 2)
      d[f >>> 1] = o[f];
    return d;
  }, i.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var c = 0; c < o.length; c++)
      o[c] = 0;
    return o;
  }, i.prototype.toComplexArray = function(o, c) {
    for (var d = c || this.createComplexArray(), f = 0; f < d.length; f += 2)
      d[f] = o[f >>> 1], d[f + 1] = 0;
    return d;
  }, i.prototype.completeSpectrum = function(o) {
    for (var c = this._csize, d = c >>> 1, f = 2; f < d; f += 2)
      o[c - f] = o[f], o[c - f + 1] = -o[f + 1];
  }, i.prototype.transform = function(o, c) {
    if (o === c)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = c, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, i.prototype.realTransform = function(o, c) {
    if (o === c)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = c, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, i.prototype.inverseTransform = function(o, c) {
    if (o === c)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = c, this._inv = 1, this._transform4();
    for (var d = 0; d < o.length; d++)
      o[d] /= this.size;
    this._out = null, this._data = null;
  }, i.prototype._transform4 = function() {
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, h, k, w = this._bitrev;
    if (p === 4)
      for (h = 0, k = 0; h < c; h += p, k++) {
        const x = w[k];
        this._singleTransform2(h, x, f);
      }
    else
      for (h = 0, k = 0; h < c; h += p, k++) {
        const x = w[k];
        this._singleTransform4(h, x, f);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var S = p >>> 2;
      for (h = 0; h < c; h += p)
        for (var M = h + S, b = h, N = 0; b < M; b += 2, N += f) {
          const x = b, D = x + S, z = D + S, _ = z + S, V = o[x], B = o[x + 1], I = o[D], O = o[D + 1], $ = o[z], re = o[z + 1], ee = o[_], xe = o[_ + 1], Ee = V, J = B, ce = g[N], H = v * g[N + 1], ue = I * ce - O * H, oe = I * H + O * ce, W = g[2 * N], le = v * g[2 * N + 1], q = $ * W - re * le, C = $ * le + re * W, j = g[3 * N], ie = v * g[3 * N + 1], fe = ee * j - xe * ie, we = ee * ie + xe * j, G = Ee + q, U = J + C, te = Ee - q, X = J - C, ve = ue + fe, K = oe + we, ne = v * (ue - fe), ae = v * (oe - we), de = G + ve, Ne = U + K, Se = G - ve, Le = U - K, Xe = te + ae, He = X - ne, et = te - ae, st = X + ne;
          o[x] = de, o[x + 1] = Ne, o[D] = Xe, o[D + 1] = He, o[z] = Se, o[z + 1] = Le, o[_] = et, o[_ + 1] = st;
        }
    }
  }, i.prototype._singleTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, h = p[c], k = p[c + 1], w = p[c + d], v = p[c + d + 1], g = h + w, S = k + v, M = h - w, b = k - v;
    f[o] = g, f[o + 1] = S, f[o + 2] = M, f[o + 3] = b;
  }, i.prototype._singleTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, h = this._inv ? -1 : 1, k = d * 2, w = d * 3, v = p[c], g = p[c + 1], S = p[c + d], M = p[c + d + 1], b = p[c + k], N = p[c + k + 1], x = p[c + w], D = p[c + w + 1], z = v + b, _ = g + N, V = v - b, B = g - N, I = S + x, O = M + D, $ = h * (S - x), re = h * (M - D), ee = z + I, xe = _ + O, Ee = V + re, J = B - $, ce = z - I, H = _ - O, ue = V - re, oe = B + $;
    f[o] = ee, f[o + 1] = xe, f[o + 2] = Ee, f[o + 3] = J, f[o + 4] = ce, f[o + 5] = H, f[o + 6] = ue, f[o + 7] = oe;
  }, i.prototype._realTransform4 = function() {
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, h, k, w = this._bitrev;
    if (p === 4)
      for (h = 0, k = 0; h < c; h += p, k++) {
        const be = w[k];
        this._singleRealTransform2(h, be >>> 1, f >>> 1);
      }
    else
      for (h = 0, k = 0; h < c; h += p, k++) {
        const be = w[k];
        this._singleRealTransform4(h, be >>> 1, f >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var S = p >>> 1, M = S >>> 1, b = M >>> 1;
      for (h = 0; h < c; h += p)
        for (var N = 0, x = 0; N <= b; N += 2, x += f) {
          var D = h + N, z = D + M, _ = z + M, V = _ + M, B = o[D], I = o[D + 1], O = o[z], $ = o[z + 1], re = o[_], ee = o[_ + 1], xe = o[V], Ee = o[V + 1], J = B, ce = I, H = g[x], ue = v * g[x + 1], oe = O * H - $ * ue, W = O * ue + $ * H, le = g[2 * x], q = v * g[2 * x + 1], C = re * le - ee * q, j = re * q + ee * le, ie = g[3 * x], fe = v * g[3 * x + 1], we = xe * ie - Ee * fe, G = xe * fe + Ee * ie, U = J + C, te = ce + j, X = J - C, ve = ce - j, K = oe + we, ne = W + G, ae = v * (oe - we), de = v * (W - G), Ne = U + K, Se = te + ne, Le = X + de, Xe = ve - ae;
          if (o[D] = Ne, o[D + 1] = Se, o[z] = Le, o[z + 1] = Xe, N === 0) {
            var He = U - K, et = te - ne;
            o[_] = He, o[_ + 1] = et;
            continue;
          }
          if (N !== b) {
            var st = X, gt = -ve, Qe = U, Ie = -te, Ze = -v * de, pt = -v * ae, Zt = -v * ne, It = -v * K, qt = st + Ze, Gt = gt + pt, Lt = Qe + It, yn = Ie - Zt, Ce = h + M - N, ln = h + S - N;
            o[Ce] = qt, o[Ce + 1] = Gt, o[ln] = Lt, o[ln + 1] = yn;
          }
        }
    }
  }, i.prototype._singleRealTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, h = p[c], k = p[c + d], w = h + k, v = h - k;
    f[o] = w, f[o + 1] = 0, f[o + 2] = v, f[o + 3] = 0;
  }, i.prototype._singleRealTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, h = this._inv ? -1 : 1, k = d * 2, w = d * 3, v = p[c], g = p[c + d], S = p[c + k], M = p[c + w], b = v + S, N = v - S, x = g + M, D = h * (g - M), z = b + x, _ = N, V = -D, B = b - x, I = N, O = D;
    f[o] = z, f[o + 1] = 0, f[o + 2] = _, f[o + 3] = V, f[o + 4] = B, f[o + 5] = 0, f[o + 6] = I, f[o + 7] = O;
  }, Dl;
}
var Kv = Bv();
const Uv = /* @__PURE__ */ pp(Kv);
class as {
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
  static forFloat32Array(r) {
    return new as(
      r,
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
  static forFloat64Array(r) {
    return new as(
      r,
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
  static forNumberArray(r) {
    return new as(r, (o) => Array(o));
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
  constructor(r, o) {
    if (r < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = r, this._fft = new Uv(Wv(2 * r)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
  autocorrelate(r, o = this._bufferSupplier(r.length)) {
    if (r.length !== this._inputLength)
      throw new Error(
        `Input must have length ${this._inputLength} but had length ${r.length}`
      );
    for (let d = 0; d < r.length; d++)
      this._paddedInputBuffer[d] = r[d];
    for (let d = r.length; d < this._paddedInputBuffer.length; d++)
      this._paddedInputBuffer[d] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const c = this._transformBuffer;
    for (let d = 0; d < c.length; d += 2)
      c[d] = c[d] * c[d] + c[d + 1] * c[d + 1], c[d + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let d = 0; d < r.length; d++)
      o[d] = this._inverseBuffer[2 * d];
    return o;
  }
}
function Hv(i) {
  const r = [];
  let o = !1, c = -1 / 0, d = -1;
  for (let f = 1; f < i.length - 1; f++)
    i[f - 1] <= 0 && i[f] > 0 ? (o = !0, d = f, c = i[f]) : i[f - 1] > 0 && i[f] <= 0 ? (o = !1, d !== -1 && r.push(d)) : o && i[f] > c && (c = i[f], d = f);
  return r;
}
function Gv(i, r) {
  const [o, c, d] = [i - 1, i, i + 1], [f, p, h] = [r[o], r[c], r[d]], k = f / 2 - p + h / 2, w = -(f / 2) * (c + d) + p * (o + d) - h / 2 * (o + c), v = f * c * d / 2 - p * o * d + h * o * c / 2, g = -w / (2 * k), S = k * g * g + w * g + v;
  return [g, S];
}
class os {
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
  static forFloat32Array(r) {
    return new os(r, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(r) {
    return new os(r, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(r) {
    return new os(r, (o) => Array(o));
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
  constructor(r, o) {
    this._autocorrelator = new as(r, o), this._nsdfBuffer = o(r);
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
  set clarityThreshold(r) {
    if (!Number.isFinite(r) || r <= 0 || r > 1)
      throw new Error("clarityThreshold must be a number in the range (0, 1]");
    this._clarityThreshold = r;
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
  set minVolumeAbsolute(r) {
    if (!Number.isFinite(r) || r < 0 || r > this._maxInputAmplitude)
      throw new Error(
        `minVolumeAbsolute must be a number in the range [0, ${this._maxInputAmplitude}]`
      );
    this._minVolumeAbsolute = r;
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
  set minVolumeDecibels(r) {
    if (!Number.isFinite(r) || r > 0)
      throw new Error("minVolumeDecibels must be a number <= 0");
    this._minVolumeAbsolute = this._maxInputAmplitude * 10 ** (r / 10);
  }
  /**
   * Sets the maximum amplitude of an input reading. Must be greater than 0.
   *
   * @param amplitude {number} the maximum amplitude (absolute value) of an input reading
   */
  set maxInputAmplitude(r) {
    if (!Number.isFinite(r) || r <= 0)
      throw new Error("maxInputAmplitude must be a number > 0");
    this._maxInputAmplitude = r;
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
  findPitch(r, o) {
    if (this._belowMinimumVolume(r)) return [0, 0];
    this._nsdf(r);
    const c = Hv(this._nsdfBuffer);
    if (c.length === 0)
      return [0, 0];
    const d = Math.max(...c.map((k) => this._nsdfBuffer[k])), f = c.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * d
    ), [p, h] = Gv(
      // @ts-expect-error resultIndex is guaranteed to be defined
      f,
      this._nsdfBuffer
    );
    return [o / p, Math.min(h, 1)];
  }
  /**
   * Returns whether the input audio data is below the minimum volume allowed by
   * the pitch detector.
   *
   * @private
   * @param input {ArrayLike<number>}
   * @returns {boolean}
   */
  _belowMinimumVolume(r) {
    if (this._minVolumeAbsolute === 0) return !1;
    let o = 0;
    for (let c = 0; c < r.length; c++)
      o += r[c] ** 2;
    return Math.sqrt(o / r.length) < this._minVolumeAbsolute;
  }
  /**
   * Computes the NSDF of the input and stores it in the internal buffer. This
   * is equation (9) in the McLeod pitch method paper.
   *
   * @private
   * @param input {ArrayLike<number>}
   */
  _nsdf(r) {
    this._autocorrelator.autocorrelate(r, this._nsdfBuffer);
    let o = 2 * this._nsdfBuffer[0], c;
    for (c = 0; c < this._nsdfBuffer.length && o > 0; c++)
      this._nsdfBuffer[c] = 2 * this._nsdfBuffer[c] / o, o -= r[c] ** 2 + r[r.length - c - 1] ** 2;
    for (; c < this._nsdfBuffer.length; c++)
      this._nsdfBuffer[c] = 0;
  }
}
function Wv(i) {
  return i--, i |= i >> 1, i |= i >> 2, i |= i >> 4, i |= i >> 8, i |= i >> 16, i++, i;
}
function Qv(i) {
  const r = i * 0.17;
  let o = 2048;
  for (; o < r && o < 32768; ) o *= 2;
  return o;
}
const Yv = 0.05, Jv = 1.5;
class Xv {
  constructor(r, o = {}) {
    this.mic = r, this.opts = o;
    const c = r.context, d = Qv(c.sampleRate), f = Math.max(1, Math.min(2, r.channelCount ?? 1));
    f > 1 && typeof c.createChannelSplitter == "function" && (this.splitter = c.createChannelSplitter(f), r.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? f : 1); p++) {
      const h = c.createAnalyser();
      h.fftSize = d, h.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(h, p) : r.source.connect(h), this.analysers.push(h), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(c.sampleRate * Yv))), this.detector = os.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new Zv();
  onset = new qv();
  /** Kynnysten muuttaminen kesken kuuntelun, esimerkiksi mikrofonitestin liukusäätimistä. */
  setOptions(r) {
    Object.assign(this.opts, r);
  }
  start() {
    if (this.running) return;
    this.running = !0, this.gate.reset(), this.onset.reset();
    const r = () => {
      this.running && (this.paused || this.processFrame(performance.now()), this.rafId = requestAnimationFrame(r));
    };
    this.rafId = requestAnimationFrame(r);
  }
  stop() {
    this.running = !1, this.rafId !== null && cancelAnimationFrame(this.rafId), this.rafId = null, this.gate.reset(), this.onset.reset();
    for (const r of this.analysers) r.disconnect();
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
  processFrame(r) {
    const {
      minClarity: o = 0.9,
      minRms: c = 0.01,
      stabilityMs: d = 240,
      centsTolerance: f = 35,
      minFreq: p = 70,
      maxFreq: h = 1450,
      onFrame: k,
      onStableNote: w
    } = this.opts, v = this.analysers.map((O, $) => (O.getFloatTimeDomainData(this.buffers[$]), pf(this.buffers[$], this.buffers[$].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * Jv && (this.channel = g);
    const S = this.buffers[this.channel], M = v[this.channel], b = ek(S, S.length - this.shortLength), N = { rms: M, peak: b, channel: this.channel, levels: v }, x = M < c, D = this.onset.feed(M, r, c);
    if (x && pf(S, 0) < c) {
      this.gate.feed(null, r, d, !0, !1), k?.({ ...N, status: "silent" });
      return;
    }
    const [z, _] = this.detector.findPitch(S, this.mic.context.sampleRate);
    if (!isFinite(z) || _ < o) {
      this.gate.feed(null, r, d, x, D), k?.({ ...N, status: x ? "silent" : "unclear", clarity: isFinite(_) ? _ : 0 });
      return;
    }
    if (z < p || z > h) {
      this.gate.feed(null, r, d, x, D), k?.({ ...N, status: "out-of-range", frequency: z, clarity: _ });
      return;
    }
    const { midi: V, cents: B } = Tp(z);
    if (Math.abs(B) > f) {
      this.gate.feed(null, r, d, x, D), k?.({ ...N, status: "off-pitch", frequency: z, clarity: _, midi: V, cents: B });
      return;
    }
    k?.({ ...N, status: "pitch", frequency: z, clarity: _, midi: V, cents: B });
    const I = this.gate.feed(V, r, d, x, D);
    I !== null && w?.({ midi: V, frequency: z, cents: B, clarity: _, timestamp: r, heldMs: I.heldMs });
  }
}
class Zv {
  constructor(r = 120, o = 80) {
    this.releaseMs = r, this.gapMs = o;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(r, o, c, d, f) {
    if (d ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, f && (this.armed = !0, this.current = null)), r === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== r) && (this.current = { midi: r, since: o, seen: o }), this.current.seen = o;
    const p = o - this.current.since;
    return p < c ? null : (this.armed = !1, this.current = null, { midi: r, heldMs: p });
  }
}
class qv {
  constructor(r = 2, o = 300, c = 150) {
    this.ratio = r, this.windowMs = o, this.refractoryMs = c;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(r, o, c) {
    if (o - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: o, rms: r }], !1;
    for (; this.history.length && o - this.history[0].time > this.windowMs; ) this.history.shift();
    const d = this.history.length ? Math.min(...this.history.map((f) => f.rms)) : r;
    return this.history.push({ time: o, rms: r }), r < c * 1.5 || r < d * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: r }], !0);
  }
}
function pf(i, r = 0) {
  const o = Math.max(0, r);
  let c = 0;
  for (let d = o; d < i.length; d++) c += i[d] * i[d];
  return Math.sqrt(c / Math.max(1, i.length - o));
}
function ek(i, r = 0) {
  let o = 0;
  for (let c = Math.max(0, r); c < i.length; c++) {
    const d = Math.abs(i[c]);
    d > o && (o = d);
  }
  return o;
}
const yr = (i) => i > 0 ? Math.max(-90, 20 * Math.log10(i)) : -90;
let cr;
function fh() {
  return (!cr || cr.state === "closed") && (cr = new AudioContext()), cr;
}
function tk() {
  const i = cr;
  cr = void 0, i?.close().catch(() => {
  });
}
const hh = (i) => i instanceof Error ? i.name : "";
function nk(i) {
  const r = hh(i);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(r) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : r === "NotFoundError" || r === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : r === "NotReadableError" || r === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : r === "MicSetupError" ? i.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class ik {
  constructor(r = (o) => zv(o, fh)) {
    this.opener = r;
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
  async start(r, o, c) {
    this.stop();
    const d = this.generation;
    let f, p = !1;
    try {
      f = await this.opener(r || void 0);
    } catch (h) {
      if (!r || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(hh(h))) throw h;
      f = await this.opener(void 0), p = !0;
    }
    if (d !== this.generation)
      return f.stop(), null;
    this.mic = f;
    try {
      this.loop = new Xv(f, { ...o });
      const h = () => {
        this.mic === f && (this.stop(), c());
      }, k = this.listeners = new AbortController();
      return f.stream.getTracks().forEach((w) => w.addEventListener("ended", h, { once: !0, signal: k.signal })), f.context.addEventListener?.("statechange", () => {
        f.context.state !== "running" && h();
      }, { signal: k.signal }), this.loop.start(), { label: f.label, deviceId: f.deviceId, channels: f.channelCount, sampleRate: f.context.sampleRate, fallback: p };
    } catch (h) {
      throw this.stop(), h;
    }
  }
  setOptions(r) {
    this.loop?.setOptions(r);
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
function mh(i, r) {
  return i !== "on" ? i : !r || r.status === "silent" ? "silent" : r.status === "pitch" ? "pitch" : r.status === "off-pitch" ? "untuned" : "noise";
}
const vf = (i) => Math.max(0, Math.min(1, (yr(i) + 60) / 60));
function rk(i) {
  const r = [...i].sort((c, d) => c - d), o = r[Math.min(r.length - 1, Math.floor(r.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function zl(i) {
  const r = () => i.state === "running";
  if (r()) return;
  let o;
  try {
    await Promise.race([
      i.resume(),
      new Promise((c, d) => {
        o = setTimeout(() => d(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!r()) throw new Error("reference-audio-not-running");
}
function Ya(i) {
  const r = i instanceof Error ? i.message : "";
  return r === "reference-audio-resume-timeout" || r === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : i instanceof Error && i.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class ys {
  constructor(r = fh) {
    this.provide = r;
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
  async play(r, o) {
    this.stop();
    const c = this.token, d = this.provide();
    if (await zl(d), c !== this.token) return !1;
    const f = d.createGain();
    f.connect(d.destination), this.master = f;
    const p = Array.from({ length: 12 }, (w, v) => 1 / (v + 1) ** 1.3), h = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return r.forEach((w, v) => {
      const g = d.createOscillator(), S = d.createGain(), M = d.currentTime + 0.05 + v * 0.8;
      h ? g.setPeriodicWave(h) : g.type = "triangle", g.frequency.value = $l(w), S.gain.setValueAtTime(0, M), S.gain.linearRampToValueAtTime(0.22, M + 0.012), S.gain.exponentialRampToValueAtTime(1e-3, M + 0.7), g.connect(S), S.connect(f), g.start(M), g.stop(M + 0.72), o && this.noteTimers.push(setTimeout(() => {
        c === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((w) => {
      this.settle = w, this.timer = setTimeout(() => w(!0), r.length * 800 + 350);
    }) || c !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], f.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(r, o, c, d) {
    if (this.stop(), !r.length) return !1;
    const f = this.token, p = this.provide();
    if (await zl(p), f !== this.token) return !1;
    const h = 60 / Math.max(40, Math.min(140, o)), k = p.createGain();
    k.connect(p.destination), this.master = k;
    const w = Array.from({ length: 12 }, (b, N) => 1 / (N + 1) ** 1.3), v = p.createPeriodicWave?.(
      new Float32Array([0, ...w.map(() => 0)]),
      new Float32Array([0, ...w])
    ), g = p.currentTime + 0.05;
    let S = 0;
    return r.forEach((b, N) => {
      if (!Number.isFinite(b.beat) || b.beat < 0 || !Number.isFinite(b.duration) || b.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const x = g + b.beat * h, D = b.duration * h, z = x + Math.max(0.08, D * 0.94), _ = p.createOscillator(), V = p.createGain();
      v ? _.setPeriodicWave(v) : _.type = "triangle", _.frequency.value = $l(b.midi), V.gain.setValueAtTime(0, x), V.gain.linearRampToValueAtTime(0.22, x + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, z - 0.01), _.connect(V), V.connect(k), _.start(x), _.stop(z), c && this.noteTimers.push(setTimeout(() => {
        f === this.token && c(N);
      }, 50 + b.beat * h * 1e3));
      const B = r[N + 1]?.beat ?? 1 / 0;
      d && B > b.beat + b.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        f === this.token && d();
      }, 50 + b.beat * h * 1e3 + D * 1e3)), S = Math.max(S, b.beat + b.duration);
    }), !await new Promise((b) => {
      this.settle = b, this.timer = setTimeout(() => b(!0), 50 + S * h * 1e3 + 150);
    }) || f !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], k.disconnect(), this.master = void 0, !0);
  }
  /**
   * Yhtenäinen asteikkolooppi. Sävelet ajastetaan AudioContextin kellolla etukäteen,
   * ei toistokierroksen päättymistä odottavalla JavaScript-silmukalla.
   * onNote kertoo saman audiokellon mukaisen sävelindeksin otelautaa varten.
   * Toisto päättyy vain stop()-kutsuun (tai audioalustan virheeseen).
   */
  /** Muuta käynnissä olevan asteikkoloopin tempoa ilman äänivirran katkaisua. */
  setLoopTempo(r) {
    this.adjustLoopTempo?.(r);
  }
  async loop(r, o, c = 75) {
    if (this.stop(), !r.length) return !1;
    const d = this.token, f = this.provide();
    if (await zl(f), d !== this.token) return !1;
    const p = f.createGain();
    p.connect(f.destination), this.master = p;
    const h = Array.from({ length: 12 }, (N, x) => 1 / (x + 1) ** 1.3), k = f.createPeriodicWave?.(new Float32Array([0, ...h.map(() => 0)]), new Float32Array([0, ...h]));
    let w = 60 / Math.max(40, Math.min(140, c));
    this.adjustLoopTempo = (N) => {
      d === this.token && Number.isFinite(N) && (w = 60 / Math.max(40, Math.min(140, N)));
    };
    const v = 1.6;
    let g = f.currentTime + 0.05, S = 0;
    const M = [], b = () => {
      if (d === this.token) {
        if (g < f.currentTime - 0.02) {
          const N = Math.ceil((f.currentTime - g) / w);
          g += N * w, S = (S + N) % r.length, M.length = 0;
        }
        for (; g < f.currentTime + v; ) {
          const N = r[S], x = S, D = g, z = f.createOscillator(), _ = f.createGain();
          k ? z.setPeriodicWave(k) : z.type = "triangle", z.frequency.value = $l(N), _.gain.setValueAtTime(0, D), _.gain.linearRampToValueAtTime(0.22, D + 0.012), _.gain.exponentialRampToValueAtTime(1e-3, D + w * 0.975), z.connect(_), _.connect(p), z.start(D), z.stop(D + w * 0.985), M.push({ at: D, index: x }), g += w, S = (S + 1) % r.length;
        }
        for (; M.length && M[0].at <= f.currentTime + 0.01; ) {
          const N = M.shift();
          o?.(N.index);
        }
      }
    };
    return b(), this.loopTick = setInterval(b, 25), new Promise((N) => {
      this.settle = N;
    });
  }
}
function hi(i, r) {
  let o = 0;
  const c = r.map(([d, f, p]) => {
    const k = { position: d === null || f === null ? null : Fe(d, f), beat: o, duration: p };
    return o += p, k;
  });
  return { label: i, events: c, beats: o };
}
function Vl(i, ...r) {
  let o = 0;
  const c = r.flatMap((d) => {
    const f = d.events.map((p) => ({ ...p, beat: p.beat + o }));
    return o += d.beats, f;
  });
  return { label: i, events: c, beats: o };
}
const kf = hi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), yf = hi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), sk = hi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), gf = hi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), jf = hi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), ak = hi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), xf = hi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), wf = hi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), ok = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [kf, yf],
    whole: Vl("Melodia · A + B + C", kf, yf, sk),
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
    fragments: [gf, jf],
    whole: Vl("Ukko Nooa · A + B", gf, jf),
    bonus: ak,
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
    fragments: [xf, wf],
    whole: Vl("Siirtymämelodia · A + B", xf, wf),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function lk(i) {
  return i.events.filter((r) => r.position !== null).map((r) => ({ midi: r.position.midi, beat: r.beat, duration: r.duration }));
}
const Sf = ["e", "B", "G", "D", "A", "E"];
function yu({ pieceId: i, stage: r, onBeforePlay: o, stopHandleRef: c }) {
  const d = ok[i], [f, p] = A.useState(r === "fingering" ? "a" : "whole"), [h, k] = A.useState(d.tempo), [w, v] = A.useState(!1), [g, S] = A.useState(!1), [M, b] = A.useState(r !== "memory"), [N, x] = A.useState(!1), [D, z] = A.useState(null), [_, V] = A.useState(""), B = A.useRef(new ys()), I = A.useRef(0);
  function O() {
    I.current++, B.current.stop(), x(!1), z(null);
  }
  A.useEffect(() => {
    c && (c.current = O);
    const j = () => {
      document.hidden && O();
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), I.current++, B.current.stop(), c && (c.current = null);
    };
  }, [c]);
  const $ = r === "memory" ? [{ id: "whole", name: "Koko melodia", clip: d.whole }] : [
    { id: "a", name: "Osa A", clip: d.fragments[0] },
    { id: "b", name: "Osa B", clip: d.fragments[1] },
    ...d.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: d.bonus }] : []
  ], re = $.find((j) => j.id === f) ?? $[0], ee = re.clip, xe = lk(ee), Ee = D === null ? null : xe[D]?.beat ?? null, J = Ee === null ? null : ee.events.find((j) => j.beat === Ee)?.position ?? null, ce = A.useRef(null);
  eh(ce, ".melody-playing", N && Ee !== null ? String(Ee) : "", { enabled: w && g, playback: N });
  const H = ee.beats / 4, ue = [...new Map(ee.events.filter((j) => j.position).map((j) => [Ue(j.position), j.position])).values()], oe = ue.map((j) => j.fret), W = ue.filter((j) => M || J?.string === j.string && J.fret === j.fret).map((j) => ({
    ...j,
    label: Pe(j.midi),
    kind: J?.string === j.string && J.fret === j.fret ? "playing" : Ve(j.midi) === d.tonic ? "answer" : "shape"
  })), le = {
    strings: [...new Set(ue.map((j) => j.string))],
    min: Math.min(...oe),
    max: Math.max(...oe),
    fixed: "box"
  };
  async function q() {
    if (N) {
      O();
      return;
    }
    o?.();
    const j = ++I.current;
    B.current.stop(), x(!0), z(null), V("");
    try {
      await B.current.playTimed(xe, h, (ie) => {
        j === I.current && z(ie);
      }, () => {
        j === I.current && z(null);
      });
    } catch (ie) {
      j === I.current && V(Ya(ie));
    } finally {
      j === I.current && (x(!1), z(null));
    }
  }
  function C(j) {
    O(), V(""), p(j);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${d.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (j) => {
    const ie = j.currentTarget.open;
    v(ie), ie || O();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: r === "memory" ? `Valinnainen: pidempi melodia muistista · ${d.title}` : `Valinnainen melodiaharjoitus · ${d.title}` }),
    w && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: r === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ a.jsx("h4", { children: d.title }),
      /* @__PURE__ */ a.jsxs("p", { className: "melody-subtitle", children: [
        d.qualifier,
        " · 4/4 · ",
        H.toString().replace(".", ","),
        " tahtia ",
        r === "memory" ? "yhdistetyssä melodiassa" : "valitussa osassa"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-instruction", children: r === "fingering" ? "Kokeile osia A ja B erikseen. Kuuntele ja seuraa keltaisella korostettua säveltä otelaudalla." : "Yhdistä aiemmin harjoitellut osat ja soita koko melodia alusta loppuun muistista. Sävelvihjeet ja tabulatuuri ovat aluksi piilossa. Kuunnellessa soiva sävel korostuu otelaudalla. Siirry tämän jälkeen improvisoimaan." }),
      r === "fingering" && d.bonus && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
        "Oma B → C -lisä on ",
        /* @__PURE__ */ a.jsx("strong", { children: "erillinen harjoitus" }),
        ", ei osa ",
        d.title,
        " -sävelmää."
      ] }),
      r !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: $.map((j) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": re.id === j.id,
          onClick: () => C(j.id),
          children: j.name
        },
        j.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": N, onClick: () => {
          q();
        }, children: N ? "■ Pysäytä melodia" : r === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: h, onChange: (j) => {
            O(), k(Number(j.target.value));
          }, children: [60, 75, 84, 96, 108].concat([d.tempo]).sort((j, ie) => j - ie).filter((j, ie, fe) => fe.indexOf(j) === ie).map((j) => /* @__PURE__ */ a.jsxs("option", { value: j, children: [
            j,
            " BPM"
          ] }, j)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": g, onClick: () => S((j) => !j), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      _ && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: _ }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: N && D !== null ? `Nyt soi ${Pe(xe[D].midi)} · ${Sf[J.string]}-kieli, ${J.fret}. nauha` : N ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(fi, { area: le, marks: W, disabled: !0, follow: "playing", playback: N, caption: `${d.title}, ${re.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": M,
              onClick: () => b((j) => !j),
              children: M ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: ce, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${d.title}, ${re.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            ee.events.map((j, ie) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: j.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: j.beat % 4 === 0 ? `T${Math.floor(j.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: j.duration === 1 ? "♩" : `${j.duration} iskua` })
            ] }, ie))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: Sf.map((j, ie) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: j }),
            ee.events.map((fe, we) => {
              const G = fe.position?.string === ie, U = G && Ee === fe.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${fe.beat % 4 === 0 ? "bar-start " : ""}${U ? "melody-playing " : ""}${G && Ve(fe.position.midi) === d.tonic ? "melody-root" : ""}`,
                  "aria-label": G ? `${j}-kieli, ${fe.position.fret}. nauha, ${Pe(fe.position.midi)}` : void 0,
                  children: G ? fe.position.fret : "—"
                },
                we
              );
            })
          ] }, ie)) })
        ] }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: d.note }),
      d.source && /* @__PURE__ */ a.jsx("p", { className: "melody-source", children: /* @__PURE__ */ a.jsx("a", { href: d.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const iu = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [1, 2]), ph = [...new Map(iu.flatMap((i) => i.positions[0].strings.flatMap((r, o) => r.map((c) => {
  const d = Fe(o, c);
  return [Ue(d), d];
})))).values()].sort((i, r) => i.midi - r.midi || r.string - i.string), Ba = [5, 4, 3, 2, 1, 0].flatMap((i) => ph.filter((r) => r.string === i).sort((r, o) => r.fret - o.fret)), ru = [
  ...Ba,
  ...Ba.slice(1, -1).reverse()
], uk = [...ru, Ba[0]], Nf = new Set(
  iu[0].positions[0].strings.flatMap((i, r) => i.map((o) => {
    const c = Fe(r, o);
    return Ue(c);
  })).filter((i) => iu[1].positions[0].strings.flatMap((r, o) => r.map((c) => Ue(Fe(o, c)))).includes(i))
), ck = [
  Fe(5, 5),
  Fe(5, 8),
  Fe(5, 10),
  Fe(4, 7),
  Fe(4, 10),
  Fe(3, 7),
  Fe(3, 10),
  Fe(3, 7),
  Fe(4, 10),
  Fe(4, 7),
  Fe(5, 10),
  Fe(5, 8),
  Fe(5, 5)
], vh = "musiikin-kartta:skaalapolku:bridge-1-2:v1", kh = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Bl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], Ef = (i) => Ve(i) === 9;
function Cf() {
  try {
    const i = Number(localStorage.getItem(vh));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function dk() {
  try {
    const i = Number(localStorage.getItem(kh));
    return Number.isInteger(i) && i >= 40 && i <= 140 && i % 5 === 0 ? i : 75;
  } catch {
    return 75;
  }
}
function fk({ onBack: i, onPosition: r }) {
  const [o, c] = A.useState(Cf), [d, f] = A.useState(Cf), [p, h] = A.useState(!1), [k, w] = A.useState("roots"), [v, g] = A.useState(dk), [S, M] = A.useState(null), [b, N] = A.useState(null), [x, D] = A.useState(""), z = A.useRef(new ys()), _ = A.useRef(0), V = A.useRef(null), B = b === null ? null : ru[b];
  function I() {
    V.current?.(), _.current++, z.current.stop(), M(null), N(null);
  }
  A.useEffect(() => {
    const J = () => {
      document.hidden && (_.current++, z.current.stop(), M(null), N(null));
    };
    return document.addEventListener("visibilitychange", J), () => {
      document.removeEventListener("visibilitychange", J), _.current++, z.current.stop();
    };
  }, []);
  async function O(J) {
    V.current?.();
    const ce = ++_.current;
    z.current.stop(), N(null), D(""), M(J);
    try {
      J === "transition" ? await z.current.play(ck.map((H) => H.midi)) : J === "once" ? await z.current.play(uk.map((H) => H.midi)) : await z.current.loop(ru.map((H) => H.midi), (H) => {
        ce === _.current && N(H);
      }, v);
    } catch (H) {
      ce === _.current && D(Ya(H));
    } finally {
      ce === _.current && (M(null), N(null));
    }
  }
  function $(J) {
    const ce = Math.max(40, Math.min(140, J));
    g(ce), z.current.setLoopTempo(ce);
    try {
      localStorage.setItem(kh, String(ce));
    } catch {
    }
  }
  function re(J) {
    J > o || (I(), f(J), h(!1), w("roots"));
  }
  function ee() {
    I();
    const J = Math.min(4, d + 1);
    if (f(J), h(!1), w("roots"), J > o) {
      c(J);
      try {
        localStorage.setItem(vh, String(J));
      } catch {
      }
    }
  }
  const xe = (J, ce) => d < 2 || d === 2 && p && Nf.has(ce) || d === 3 && (k === "all" || k === "roots" && Ef(J)), Ee = ph.filter((J) => xe(J.midi, Ue(J))).map((J) => ({
    ...J,
    label: d < 2 || d === 2 && p || d === 3 && k === "all" ? Pe(J.midi) : "A",
    kind: d < 2 && B?.string === J.string && B?.fret === J.fret ? "playing" : Ef(J.midi) ? "answer" : Nf.has(Ue(J)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      I(), i();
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
        I(), r(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        I(), r(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => re(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Bl.map((J, ce) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: ce === d ? "journey-step current" : "journey-step",
        "aria-current": ce === d ? "step" : void 0,
        disabled: ce > o,
        onClick: () => re(ce),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ce > o ? "🔒" : ce < o ? "✓" : ce + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: J.title })
        ]
      },
      J.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: Bl[d].title }),
        /* @__PURE__ */ a.jsx("span", { children: d === 4 ? "Valmis" : `Harjoitus ${d + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Bl[d].detail }),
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
              Ba.length,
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
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => $(v - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => $(v + 5), children: "+ 5" }),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        d < 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S === "whole",
              onClick: () => S === "whole" ? I() : void O("whole"),
              children: S === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S === "once",
              onClick: () => S === "once" ? I() : void O("once"),
              children: S === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S === "transition",
              onClick: () => S === "transition" ? I() : void O("transition"),
              children: S === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        d === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": p, onClick: () => h((J) => !J), children: p ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => re(1), children: "← Palaa sormitukseen" })
        ] }),
        d === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
            /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
            [
              { value: "roots", name: "Vain A-pohjasävelet" },
              { value: "all", name: "Molemmat positiot" },
              { value: "none", name: "Ei vihjeitä" }
            ].map((J) => /* @__PURE__ */ a.jsxs("label", { children: [
              /* @__PURE__ */ a.jsx(
                "input",
                {
                  type: "radio",
                  name: "bridge-hints",
                  value: J.value,
                  checked: k === J.value,
                  onChange: () => w(J.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: J.name })
            ] }, J.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S === "once" ? I() : void O("once"), children: S === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S === "transition" ? I() : void O("transition"), children: S === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        d !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: S === "whole" ? B && d < 2 ? `Nyt soi ${Pe(B.midi, !1, !0)} · ${Xt[B.string]}-kieli, nauha ${B.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : S === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : S === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        x && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: x }),
        /* @__PURE__ */ a.jsx(
          fi,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: S,
            marks: Ee,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          d === 2 ? p ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : d === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
          yu,
          {
            pieceId: "pentatonic-bridge",
            stage: d === 1 ? "fingering" : "memory",
            onBeforePlay: I,
            stopHandleRef: V
          },
          `bridge:${d}`
        ),
        d === 3 && /* @__PURE__ */ a.jsx(dh, {}),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: d === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : d === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : d === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: ee, children: d === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Hallussa: kaksi positiota" }),
        /* @__PURE__ */ a.jsx("p", { children: "Olet harjoitellut kahden boksin yhdistämistä. Kolmas positio on nyt käytettävissä. Voit myös palata muistiharjoitukseen ja kerrata kumpaa tahansa aikaisempaa positiota." }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => re(2), children: "Kertaa muistiharjoitus" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => r(1), children: "Kertaa positio 1" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => r(2), children: "Kertaa positio 2" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => r(3), children: "Siirry positioon 3 →" })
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
const ls = "musiikin-kartta:skaalapolku:v1", Fa = "musiikin-kartta:skaalapolku:position-2:v1", Kl = "musiikin-kartta:skaalapolku:position-3:v1", Ia = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ka = "musiikin-kartta:skaalapolku:active-position:v1", yh = "musiikin-kartta:skaalapolku:tempo:v1", mr = 75, su = 40, au = 140;
function hk() {
  try {
    const i = localStorage.getItem(yh);
    if (i === null) return mr;
    const r = Number(i);
    return Number.isInteger(r) && r >= su && r <= au && r % 5 === 0 ? r : mr;
  } catch {
    return mr;
  }
}
const Ul = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Tf = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function En(i = ls) {
  try {
    const r = Number(localStorage.getItem(i));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function Hl() {
  try {
    const i = localStorage.getItem(Ka);
    return i === "3" && En(Ia) === 4 ? 3 : En(ls) === 4 && (i === "2" || i === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function mk() {
  try {
    return En(Fa) === 4 && localStorage.getItem(Ka) === "bridge";
  } catch {
    return !1;
  }
}
function pk({ onBack: i }) {
  const [r, o] = A.useState(Hl), [c, d] = A.useState(mk), [f, p] = A.useState(() => ({
    1: En(ls),
    2: En(Fa),
    3: En(Kl)
  })), [h, k] = A.useState(() => En(Hl() === 3 ? Kl : Hl() === 2 ? Fa : ls)), w = f[r], [v, g] = A.useState(!1), [S, M] = A.useState("roots"), [b, N] = A.useState(hk), [x, D] = A.useState(null), [z, _] = A.useState(null), [V, B] = A.useState(""), I = A.useRef(new ys()), O = A.useRef(0), $ = A.useRef(null);
  function re(G) {
    const U = Math.max(su, Math.min(au, G));
    N(U), I.current.setLoopTempo(U);
    try {
      localStorage.setItem(yh, String(U));
    } catch {
    }
  }
  function ee() {
    $.current?.(), O.current++, I.current.stop(), D(null), _(null);
  }
  A.useEffect(() => {
    const G = () => {
      document.hidden && (O.current++, I.current.stop(), D(null), _(null));
    };
    return document.addEventListener("visibilitychange", G), () => {
      document.removeEventListener("visibilitychange", G), O.current++, I.current.stop();
    };
  }, []);
  const xe = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [r])[0].positions[0], Ee = xe.strings.flatMap((G, U) => G.map((te) => Fe(U, te))).sort((G, U) => G.midi - U.midi || U.string - G.string), J = [...Ee, ...Ee.slice(1, -1).reverse()], ce = z === null ? null : J[z], H = r === 1 ? [69, 72, 69, 67, 64, 67, 69] : r === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], ue = xe.start, oe = xe.end, W = (G) => Ve(G) === 9, le = (G) => h < 2 ? !0 : h === 2 ? v && W(G) : S === "scale" || S === "roots" && W(G), q = Ee.filter((G) => le(G.midi)).map((G) => ({
    ...G,
    label: h < 2 || h === 3 && S === "scale" ? Pe(G.midi) : "A",
    kind: h < 2 && ce?.string === G.string && ce.fret === G.fret ? "playing" : W(G.midi) ? "answer" : "shape"
  }));
  async function C(G) {
    $.current?.();
    const U = ++O.current;
    I.current.stop(), _(null), B(""), D(G);
    try {
      G === "phrase" ? await I.current.play(H) : await I.current.loop(J.map((te) => te.midi), (te) => {
        U === O.current && _(te);
      }, h === 2 ? b : mr);
    } catch (te) {
      U === O.current && B(Ya(te));
    } finally {
      U === O.current && (D(null), _(null));
    }
  }
  function j() {
    ee();
    const G = Math.min(4, h + 1);
    if (k(G), g(!1), M("roots"), G > w) {
      p((te) => ({ ...te, [r]: G }));
      const U = r === 1 ? ls : r === 2 ? Fa : Kl;
      try {
        localStorage.setItem(U, String(G));
      } catch {
      }
    }
  }
  function ie(G) {
    G > w || (ee(), k(G), g(!1), M("roots"));
  }
  function fe(G) {
    if (!(G === 2 && f[1] < 4) && !(G === 3 && En(Ia) < 4)) {
      ee(), d(!1), o(G), k(f[G]), g(!1), M("roots"), B("");
      try {
        localStorage.setItem(Ka, String(G));
      } catch {
      }
    }
  }
  function we() {
    if (!(f[2] < 4)) {
      ee(), d(!0), g(!1), B("");
      try {
        localStorage.setItem(Ka, "bridge");
      } catch {
      }
    }
  }
  return c ? /* @__PURE__ */ a.jsx(fk, { onBack: i, onPosition: fe }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      ee(), i();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · VAIHE ",
      r
    ] }),
    /* @__PURE__ */ a.jsxs("h2", { id: "scale-path-title", children: [
      "A-mollipentatoninen · positio ",
      r
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-8.html#pentatoniikka", children: "Lue tämän harjoituksen teoria: Pentatoniikka →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Yksi asteikko, yksi positio. Kuuntele, opettele, soita muistista ja kokeile sitten omia melodioita." }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: "A · C · D · E · G" }),
      " · Nauhat ",
      ue,
      "–",
      oe,
      " · 6 kieltä"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": r === 1, onClick: () => fe(1), children: "Positio 1" }),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": r === 2,
          disabled: f[1] < 4,
          onClick: () => fe(2),
          children: "Positio 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          disabled: f[2] < 4,
          onClick: we,
          children: "Yhdistä 1 + 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": r === 3,
          disabled: En(Ia) < 4,
          onClick: () => fe(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${r} harjoitukset`, children: Ul.map((G, U) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: U === h ? "journey-step current" : "journey-step",
        "aria-current": U === h ? "step" : void 0,
        disabled: U > w,
        onClick: () => ie(U),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: U > w ? "🔒" : U < w ? "✓" : U + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: U === 4 ? `Positio ${r} harjoiteltu` : G.title })
        ]
      },
      G.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: h === 4 ? `Positio ${r} harjoiteltu` : Ul[h].title }),
        /* @__PURE__ */ a.jsx("span", { children: h === 4 ? "Valmis" : `Harjoitus ${h + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Ul[h].detail }),
      h < 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        h === 0 && /* @__PURE__ */ a.jsxs("p", { children: [
          "Toista asteikkoa jatkuvasti ja seuraa, miten juuri soiva sävel korostuu otelaudalla. Asteikko jatkuu tauotta ylös ja alas, kunnes pysäytät sen. ",
          r === 1 ? "Tässä vaiheessa keskitytään vain asteikon säveliin." : "Kuuntele myös lyhyt mallifraasi.",
          " Ääni on syntetisoitu."
        ] }),
        h === 0 && r === 2 && /* @__PURE__ */ a.jsx("p", { children: "Positio 2 alkaa paksun E-kielen C-sävelestä (8. nauha), ei A:sta. A-pohjasävelet löytyvät D-kielen 7. ja B-kielen 10. nauhalta. Huomaa, miten kuvio jatkuu position 1 yläreunasta." }),
        h === 0 && r === 3 && /* @__PURE__ */ a.jsx("p", { children: "Positio 3 alkaa paksun E-kielen D-sävelestä 10. nauhalta ja jatkuu nauhoille 9–13. B-kielen 10. ja A-kielen 12. nauha ovat A-pohjasäveliä. Position 2 ylimmät sävelet ovat tämän position alempia säveliä, joten voit liikkua tutun yhteisen sävelen kautta ilman sävellajin vaihtumista." }),
        h === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita paksulta E-kieleltä alkaen jokaisen kielen alempi ja ylempi sävel, kunnes saavut ohuelle E-kielelle. Palaa samaa reittiä alas. Jatkuva mallisoitto etenee tasaisessa sykkeessä, ja otelauta näyttää juuri soivan sävelen. Soita mukana ja pysäytä toisto tarvittaessa." }),
        h === 2 && /* @__PURE__ */ a.jsx("p", { children: "Soita positio ylös ja alas ulkomuistista. Otelauta on aluksi ilman merkintöjä. Säädä mallisoiton tempo itsellesi sopivaksi. Jos tarvitset apua, näytä vain A-pohjasävelet. Jos koko kuvio unohtui, palaa edelliseen opetukseen." }),
        h === 3 && /* @__PURE__ */ a.jsxs("p", { children: [
          r === 1 ? "Käytä aiemmin muistista soitettua melodiaa omien fraasien lähtökohtana. " : "Kuuntele mallifraasi. ",
          "Käynnistä sitten Am-tausta ilman sähkökitaraa ja soita aluksi vain 2–3 eri säveltä. Halutessasi voit kytkeä mallikitaran mukaan kesken toiston. Kokeile taukoja, toistoa ja pitkää lopetussäveltä A."
        ] }),
        h === 2 && /* @__PURE__ */ a.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Asteikon toiston tempo", children: [
          /* @__PURE__ */ a.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Hidasta tempoa 5 BPM",
              disabled: b <= su,
              onClick: () => re(b - 5),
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
              disabled: b >= au,
              onClick: () => re(b + 5),
              children: "+ 5"
            }
          ),
          b !== mr && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => re(mr),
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
              "aria-pressed": x === "loop",
              onClick: () => x === "loop" ? ee() : void C("loop"),
              children: x === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          r !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x === "phrase" ? ee() : void C("phrase"), children: x === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        h !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: x === "loop" ? ce && h < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Pe(ce.midi, !1, !0)} · ${Xt[ce.string]}-kieli, nauha ${ce.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        V && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: V }),
        h >= 1 && h <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          h === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((G) => !G), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ie(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          h === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Tf.map((G) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: G.value,
                    checked: S === G.value,
                    onChange: () => M(G.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: G.label })
              ] }, G.value))
            ] }),
            r !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              C("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(fi, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: oe, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: x, caption: `A-mollipentatoninen, positio ${r}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            h < 2 ? "Vihreällä merkitty A on pohjasävel." : h === 3 ? Tf.find((G) => G.value === S).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        h === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(fi, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: oe, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: x, caption: `Position ${r} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        r === 1 && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
          yu,
          {
            pieceId: "wayfaring",
            stage: h === 1 ? "fingering" : "memory",
            onBeforePlay: ee,
            stopHandleRef: $
          },
          `wayfaring:${h}`
        ),
        h === 3 && /* @__PURE__ */ a.jsx(dh, {}, r),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: h === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : h === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : h === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: j, children: h === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      h === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: r === 1 ? "Valmis seuraavaan positioon" : r === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: r === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : r === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ie(2), children: "Kertaa muistiharjoitus" }),
        r === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => fe(2), children: "Siirry positioon 2 →" }) : r === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: we, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => fe(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        f[1] < 4 ? "🔒 Positio 2" : f[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        f[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        En(Ia) < 4 ? "🔒 Positio 3" : f[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const vk = ["ionian", "aeolian"], dr = {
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
      Fe(4, 3),
      Fe(4, 5),
      Fe(3, 2),
      Fe(3, 3),
      Fe(3, 5),
      Fe(2, 2),
      Fe(2, 4),
      Fe(2, 5)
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
      Fe(5, 5),
      Fe(5, 7),
      Fe(5, 8),
      Fe(4, 5),
      Fe(4, 7),
      Fe(4, 8),
      Fe(3, 5),
      Fe(3, 7)
    ],
    phrase: [45, 48, 52, 55, 57, 55, 52, 48, 45],
    accompaniment: [45, 48, 52, 48]
  }
}, gh = (i) => "musiikin-kartta:moodipolku:" + i + ":v1", jh = "musiikin-kartta:moodipolku:active:v1", kk = (i) => {
  const r = dr[i].positions;
  return [...r, ...r.slice(1, -1).reverse()];
}, yk = (i) => [...kk(i), dr[i].positions[0]], Mf = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Da(i) {
  try {
    const r = Number(localStorage.getItem(gh(i)));
    return Number.isInteger(r) ? Math.max(0, Math.min(5, r)) : 0;
  } catch {
    return 0;
  }
}
function bf() {
  try {
    return localStorage.getItem(jh) === "aeolian" && Da("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function gk({ onBack: i }) {
  const [r, o] = A.useState(bf), [c, d] = A.useState(() => ({
    ionian: Da("ionian"),
    aeolian: Da("aeolian")
  })), [f, p] = A.useState(() => Da(bf())), [h, k] = A.useState(null), [w, v] = A.useState(null), [g, S] = A.useState(!1), [M, b] = A.useState("roots"), [N, x] = A.useState(""), [D, z] = A.useState(null), [_, V] = A.useState(null), B = A.useRef(new ys()), I = A.useRef(0), O = A.useRef(null), $ = dr[r], re = yk(r), ee = h === "scale" && w !== null ? re[w] : null;
  function xe() {
    O.current?.(), I.current++, B.current.stop(), k(null), v(null);
  }
  A.useEffect(() => {
    const j = () => {
      document.hidden && (I.current++, B.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), I.current++, B.current.stop();
    };
  }, []);
  async function Ee(j, ie, fe = !1) {
    O.current?.();
    const we = ++I.current;
    B.current.stop(), v(null), x(""), k(j);
    try {
      const G = fe ? await B.current.loop(ie, void 0, 75) : await B.current.play(ie, (U) => {
        we === I.current && j === "scale" && v(U);
      });
      return we === I.current && G;
    } catch (G) {
      return we === I.current && x(Ya(G)), !1;
    } finally {
      we === I.current && (k(null), v(null));
    }
  }
  function J(j) {
    j > c[r] || (xe(), p(j), z(null), V(null), S(!1), b("roots"), x(""));
  }
  function ce() {
    xe();
    const j = Math.min(5, f + 1);
    if (p(j), z(null), V(null), S(!1), b("roots"), j > c[r]) {
      d((ie) => ({ ...ie, [r]: j }));
      try {
        localStorage.setItem(gh(r), String(j));
      } catch {
      }
    }
  }
  function H(j) {
    if (!(j === "aeolian" && c.ionian < 5)) {
      xe(), o(j), p(c[j]), z(null), V(null), S(!1), b("roots"), x("");
      try {
        localStorage.setItem(jh, j);
      } catch {
      }
    }
  }
  async function ue() {
    xe(), V(null), z(null);
    const j = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Ee("comparison", dr[j].phrase) && z(j);
  }
  const oe = (j) => Ve(j) === $.tonic, W = $.positions.filter((j) => f < 2 ? !0 : f === 2 ? g && oe(j.midi) : f === 4 ? M === "all" || M === "roots" && oe(j.midi) : !1).map((j) => ({
    ...j,
    label: f === 2 || f === 4 && M === "roots" ? $.tonicName : Pe(j.midi),
    kind: ee?.string === j.string && ee.fret === j.fret ? "playing" : oe(j.midi) ? "answer" : "shape"
  })), le = [...new Set($.positions.map((j) => j.string))], q = Math.min(...$.positions.map((j) => j.fret)), C = Math.max(...$.positions.map((j) => j.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      xe(), i();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      vk.indexOf(r) + 1,
      " / 7"
    ] }),
    /* @__PURE__ */ a.jsxs("h2", { id: "mode-path-title", children: [
      $.title,
      " · ",
      $.alias
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: $.explanation }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: $.noteNames }),
      " · Pohjasävel ",
      $.tonicName,
      " · Yksi oktaavi"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava moodi", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": r === "ionian", onClick: () => H("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": r === "aeolian",
          disabled: c.ionian < 5,
          onClick: () => H("aeolian"),
          children: [
            "2. A-aiolinen ",
            c.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ a.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      Mf.map((j, ie) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: f === ie ? "journey-step current" : "journey-step",
          "aria-current": f === ie ? "step" : void 0,
          disabled: ie > c[r],
          onClick: () => J(ie),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ie > c[r] ? "🔒" : ie < c[r] ? "✓" : ie + 1 }),
            /* @__PURE__ */ a.jsx("span", { children: j })
          ]
        },
        j
      )),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: f === 5 ? "journey-step current" : "journey-step",
          disabled: c[r] < 5,
          "aria-current": f === 5 ? "step" : void 0,
          onClick: () => J(5),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: c[r] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ a.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: f === 5 ? "Moodi harjoiteltu" : Mf[f] }),
        /* @__PURE__ */ a.jsx("span", { children: f === 5 ? "Valmis" : "Harjoitus " + (f + 1) + " / 5" })
      ] }),
      f === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Kuuntele asteikko ensin ylös ja sitten alas. Toisto päättyy ",
          $.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          $.contrast
        ] })
      ] }),
      f === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      f === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        $.tonicName,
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
                ue();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          D !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Ee("comparison", dr[D].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        D !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: _ !== null || h !== null,
                onClick: () => V("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: _ !== null || h !== null,
                onClick: () => V("aeolian"),
                children: "A"
              }
            )
          ] }),
          _ !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            _ === D ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            dr[D].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      f === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Soita ",
          $.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          $.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          $.tonicName,
          "-sävelkeskuksen. Vertaa myöhemmin, miten samat sävelet kuulostavat toisen moodin sointupulssin päällä."
        ] }),
        /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
          /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet" }),
          [
            ["roots", "Vain pohjasävelet"],
            ["all", "Kaikki sävelet"],
            ["none", "Ei vihjeitä"]
          ].map(([j, ie]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: j,
                checked: M === j,
                onChange: () => b(j)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: ie })
          ] }, j))
        ] })
      ] }),
      f === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S((j) => !j), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      f < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": h === "scale",
          onClick: () => h === "scale" ? xe() : void Ee("scale", re.map((j) => j.midi)),
          children: h === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      f === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": h === "accompaniment",
          onClick: () => h === "accompaniment" ? xe() : void Ee("accompaniment", $.accompaniment, !0),
          children: h === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      f < 2 && h === "scale" && ee && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        Pe(ee.midi, !1, !0),
        " · ",
        Xt[ee.string],
        "-kieli, nauha ",
        ee.fret,
        "."
      ] }),
      f !== 3 && f !== 5 && /* @__PURE__ */ a.jsx(
        fi,
        {
          area: { strings: le, min: q, max: C, fixed: "box" },
          marks: W,
          follow: "playing",
          playback: h,
          disabled: !0,
          caption: $.title + " – yhden oktaavin sormitus"
        }
      ),
      r === "ionian" && (f === 1 || f === 2) && /* @__PURE__ */ a.jsx(
        yu,
        {
          pieceId: "nooa",
          stage: f === 1 ? "fingering" : "memory",
          onBeforePlay: xe,
          stopHandleRef: O
        },
        `nooa:${f}`
      ),
      N && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: N }),
      f < 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ a.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: ce, children: f === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      f === 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          $.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => J(2), children: "Kertaa muistiharjoitus" }),
        r === "ionian" && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => H("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        r === "aeolian" && /* @__PURE__ */ a.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function jk({ onBack: i }) {
  const [r, o] = A.useState(null);
  return r === "pentatonic" ? /* @__PURE__ */ a.jsx(pk, { onBack: () => o(null) }) : r === "modes" ? /* @__PURE__ */ a.jsx(gk, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: i, children: "← Oppimispolut" }),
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
const ss = [0, 2, 4, 5, 7, 9, 11], Aa = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function xk({ onBack: i }) {
  const [r, o] = A.useState(0), [c, d] = A.useState([]), [f, p] = A.useState(!1), [h, k] = A.useState(""), [w, v] = A.useState(0), g = r >= ss.length, S = ss[Math.min(r, ss.length - 1)], M = gr(Aa.strings, Aa.min, Aa.max).filter((B) => Ve(B.midi) === S), b = M.filter((B) => !c.includes(Ue(B))), N = b.length === 0 && !g, x = !N && f ? b[0] : void 0, D = [
    ...M.filter((B) => c.includes(Ue(B))).map((B) => ({ ...B, kind: "answer", label: Pe(B.midi) })),
    ...x ? [{ ...x, kind: "anchor", label: "?" }] : []
  ];
  function z(B) {
    if (g || N) return;
    const I = Ue(B);
    if (Ve(B.midi) !== S) {
      v((re) => re + 1), k(`Valitsit sävelen ${Pe(B.midi)}. Etsi ${Pe(S)}.`);
      return;
    }
    if (c.includes(I)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const O = [...c, I];
    d(O), p(!1);
    const $ = M.length - O.length;
    k($ ? `Oikein! ${Pe(S)} löytyi ${Xt[B.string]}-kieleltä (${Li(B.fret)}). Vielä ${$}.` : `Löysit kaikki ${M.length} ${Pe(S)}-säveltä tällä alueella.`);
  }
  function _() {
    N && (o((B) => B + 1), d([]), p(!1), k(""));
  }
  function V() {
    o(0), d([]), p(!1), k(""), v(0);
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "note-journey", "aria-labelledby": "note-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: i, children: "← Harjoitusvalikko" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "SÄVELKORVA JA OTELAUTA · VAIHE 1" }),
    /* @__PURE__ */ a.jsx("h2", { id: "note-journey-title", children: "Etsi sävelet otelaudalta" }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-5.html#otelauta", children: "Lue tämän harjoituksen teoria: Otelauta ja sävelet →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Etsi kaikkien seitsemän luonnollisen sävelen sijainnit nauhoilta 0–5. Aloita C-sävelestä." }),
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: g ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Otelautakierros valmis" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Löysit kaikkien seitsemän luonnollisen sävelen sijainnit. ",
        w ? `Vääriä valintoja yhteensä ${w}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: V, children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          "Etsi kaikki ",
          Pe(S),
          "-sävelet"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          "Sävel ",
          r + 1,
          " / ",
          ss.length
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Napauta otelaudalta kaikki ",
        Pe(S),
        "-sävelet. Löydetyt kohdat jäävät näkyviin. Voit käyttää vihjettä tarvittaessa."
      ] }),
      /* @__PURE__ */ a.jsxs("p", { className: "note-progress", role: "status", "aria-live": "polite", children: [
        "Löydetty ",
        c.length,
        " / ",
        M.length
      ] }),
      /* @__PURE__ */ a.jsx(
        fi,
        {
          area: Aa,
          marks: D,
          onAnswer: z,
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
          children: h
        }
      ),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        !N && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": f,
            onClick: () => p((B) => !B),
            children: f ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        N && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: _, children: r === ss.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const wk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Gl = ["C", "G", "D", "Em"], _f = ["C", "G", "D", "Em", "Am", "E", "A"], Sk = { min: 0, max: 3, fixed: "" };
function Af(i) {
  const r = [...i];
  for (let o = r.length - 1; o > 0; o--) {
    const c = Math.floor(Math.random() * (o + 1));
    [r[o], r[c]] = [r[c], r[o]];
  }
  return r;
}
function Nk({ onBack: i }) {
  const [r, o] = A.useState(4), [c, d] = A.useState(() => Af(Gl)), [f, p] = A.useState(0), [h, k] = A.useState(null), [w, v] = A.useState([]), [g, S] = A.useState(0), M = f >= c.length, b = wk[c[Math.min(f, c.length - 1)]], N = r === 4 ? Gl : _f, x = b.frets.flatMap((O, $) => O === null ? [] : [$]), D = b.frets.flatMap((O, $) => O === null ? [$] : []), z = { ...Sk, strings: x }, _ = b.frets.flatMap((O, $) => O === null ? [] : [{
    ...Fe($, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function V(O = r) {
    o(O), d(Af(O === 4 ? Gl : _f)), p(0), k(null), v([]), S(0);
  }
  function B(O) {
    h || M || w.includes(O) || (O === b.name ? k(O) : (v(($) => [...$, O]), S(($) => $ + 1)));
  }
  function I() {
    h && (p((O) => O + 1), k(null), v([]));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "chord-journey", "aria-labelledby": "chord-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: i, children: "← Oppimispolut" }),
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
            checked: r === 4,
            onChange: () => V(4)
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
            checked: r === 7,
            onChange: () => V(7)
          }
        ),
        " 7 sointua (lisäksi Am, E, A)"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Valinnan vaihtaminen aloittaa harjoituksen alusta." })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: M ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Avosointukierros valmis" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Tunnistit kaikki ",
        r,
        " sointua. ",
        g ? `Vääriä valintoja yhteensä ${g}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => V(), children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Mikä avoin sointu?" }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          "Sointu ",
          f + 1,
          " / ",
          c.length
        ] })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Katso merkityt kielet ja nauhat. Mikä sointu tässä otteessa on?" }),
      /* @__PURE__ */ a.jsx(
        fi,
        {
          area: z,
          marks: _,
          mutedStrings: D,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: N.map((O) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: h === O ? "right" : w.includes(O) ? "wrong" : "",
          disabled: !!h || w.includes(O),
          "aria-pressed": h === O,
          onClick: () => B(O),
          children: O
        },
        O
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: h ? "feedback good" : w.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: h ? `Oikein! Tämä on ${b.name}-sointu.` : w.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      h && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: I, children: f === c.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const ye = (i, r) => ({ first: i, ...r ? { second: r } : {} }), pr = () => [
  ye("Gm", "F"),
  ye("Gm"),
  ye("B♭", "F"),
  ye("Gm"),
  ye("Gm", "F"),
  ye("Gm"),
  ye("E♭", "F"),
  ye("Gm")
], vr = () => [
  ye("B♭", "F"),
  ye("Gm", "Dm"),
  ye("E♭", "F"),
  ye("Gm", "Dm")
], kr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], xh = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], Ek = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: pr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...vr(), ye("E♭"), { ...ye("E♭"), passingBass: "F" }],
    lyrics: kr,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [ye("Gm", "F"), ye("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: pr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...vr(), ye("E♭"), ye("F")],
    lyrics: kr
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 122,
    bars: [ye("Gm"), ye("Dm"), ye("F"), ye("C"), ye("Gm"), ye("Dm"), ye("E♭"), ye("F")]
  },
  {
    id: "verse3",
    title: "Väliosa (laulu)",
    start: 151,
    bars: pr(),
    lyrics: xh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...vr(), ye("E♭", "F"), ye("Gm")],
    lyrics: kr
  },
  {
    id: "outro",
    title: "Outro",
    start: 201,
    bars: [
      ye("E♭", "F"),
      { ...ye("Gm"), possibleChord: "Dm" },
      ye("E♭", "F"),
      ye("Gm", "F"),
      { ...ye("Gm"), possibleChord: "Dm" },
      ye("Gm", "F"),
      ye("Gm")
    ],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Merkintä Dm? on epävarma kitaran sävelistä tehty tulkinta, ei vahvistettu sointu."
  }
], Ck = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: pr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...vr(), ye("E♭"), ye("E♭")],
    lyrics: kr
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: pr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...vr(), ye("E♭"), ye("F")],
    lyrics: kr
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 111,
    bars: [ye("Gm"), ye("Dm"), ye("F"), ye("C"), ye("Gm"), ye("Dm"), ye("E♭"), ye("F")]
  },
  // Tekninen huomio (ei näytetä käyttäjälle): basso on tauolla noin 2:23–2:44,
  // ja laulu sijoittuu tämän kitaravetoisen jakson päälle.
  {
    id: "verse3",
    title: "Väliosa (laulu, kitara)",
    start: 139,
    bars: pr(),
    lyrics: xh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...vr(), ye("B♭", "F"), ye("Gm"), ye("E♭", "F"), ye("Gm")],
    lyrics: kr
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [ye("E♭", "F"), ye("Gm", "F"), ye("E♭", "F"), ye("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], jr = {
  acoustic: Ek,
  normal: Ck
}, Tk = "normal", ou = "yksi-sointu-kaksi-askelta", gu = {
  acoustic: ou + "-akustinen",
  normal: ou + "-normaali"
}, wh = (i) => i === ou || Object.values(gu).includes(i ?? "");
function Mk(i) {
  const r = Object.entries(gu).find(([, o]) => o === i);
  return r ? r[0] : null;
}
const bk = (i) => gu[i], Pf = (i) => {
  const r = Math.max(0, Math.floor(Number.isFinite(i) ? i : 0));
  return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
};
function ju(i, r = "acoustic") {
  const o = jr[r], c = o[i], d = o[i + 1];
  return d ? (d.start - c.start) / c.bars.length : 240 / 69;
}
function Sh(i, r = "acoustic") {
  const o = jr[r], c = Math.max(0, Number.isFinite(i) ? i : 0);
  let d = 0;
  for (let g = 1; g < o.length && !(c < o[g].start); g++)
    d = g;
  const f = o[d];
  let p = 0;
  for (; p + 1 < f.bars.length && c >= ms(d, p + 1, r); )
    p++;
  const h = ms(d, p, r), k = ju(d, r) / 4;
  let w = 1;
  for (; w < 4 && c >= h + w * k; ) w++;
  const v = f.bars[p];
  return {
    section: f,
    sectionIndex: d,
    barIndex: p,
    beat: w,
    chord: v.second && w >= 3 ? v.second : v.first
  };
}
function ms(i, r, o = "acoustic") {
  return jr[o][i].start + ju(i, o) * r;
}
function _k(i) {
  return jr[i].flatMap((r, o) => r.bars.flatMap((c, d) => {
    const f = ms(o, d, i), p = { section: r, sectionIndex: o, barIndex: d, part: "first", chord: c.first, time: f };
    if (!c.second) return [p];
    const h = ju(o, i) / 2;
    return [p, { ...p, part: "second", chord: c.second, time: f + h }];
  }));
}
function Ak(i, r = "acoustic", o = !1) {
  const c = jr[r], d = Sh(i, r), f = d.section.bars[d.barIndex], p = d.beat >= 3 && f.second ? "second" : "first", h = _k(r), k = h.findIndex((M) => M.sectionIndex === d.sectionIndex && M.barIndex === d.barIndex && M.part === p), v = [
    ...h.slice(k + 1).map((M) => ({ ...M, wrapped: !1 })),
    ...o ? h.slice(0, k + 1).map((M) => ({ ...M, wrapped: !0 })) : []
  ].find((M) => M.chord !== d.chord) ?? null;
  let g = null;
  const S = d.sectionIndex === c.length - 1;
  if (d.barIndex === d.section.bars.length - 1 && (!S || o)) {
    const M = S ? 0 : d.sectionIndex + 1, b = c[M], N = b.bars[0].first;
    g = {
      section: b,
      sectionIndex: M,
      firstChord: N,
      wrapped: S,
      continues: N === (f.second ?? f.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function Pk(i) {
  const r = i.filter((h) => h.lyrics?.length), o = (h) => 1 + (h.lyrics?.length ?? 0), c = r.reduce((h, k) => h + o(k), 0);
  let d = 0, f = 1 / 0, p = 0;
  for (let h = 0; h <= r.length; h++) {
    const k = Math.abs(c - 2 * p);
    (k < f || k === f && p >= c - p) && (d = h, f = k), h < r.length && (p += o(r[h]));
  }
  return [r.slice(0, d), r.slice(d)];
}
const lu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], Nh = "musiikin-kartta:kappale-sointuvihjeet:v1", za = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, Lf = {
  showChords: !0,
  level: 0,
  fadeOrder: za
};
function Pa(i, r) {
  return !r.showChords || r.level >= r.fadeOrder[i];
}
function Rf(i) {
  if (!i) return { ...Lf, fadeOrder: { ...za } };
  try {
    const r = JSON.parse(i);
    if (!r || typeof r != "object") throw new Error("Invalid settings");
    const o = r, c = o.level, d = { ...za }, f = o.fadeOrder;
    if (f && typeof f == "object") {
      const p = f;
      for (const h of lu)
        [1, 2, 3, 4].includes(p[h]) && (d[h] = p[h]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof c == "number" && [0, 1, 2, 3, 4].includes(c) ? c : 0,
      fadeOrder: d
    };
  } catch {
    return { ...Lf, fadeOrder: { ...za } };
  }
}
function Lk() {
  try {
    return Rf(localStorage.getItem(Nh));
  } catch {
    return Rf(null);
  }
}
const Rk = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Ok(i) {
  const r = Rk.exec(i.trim());
  if (!r) return i;
  const [, o, , c = "", d = ""] = r;
  return o + "5" + c + d;
}
const $k = (i, r) => r === "power" ? Ok(i) : i, Fk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Ik = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Dk({ version: i, position: r, loop: o = !1, onSeek: c }) {
  const [d, f] = A.useState(Lk), [p, h] = A.useState(null), [k, w] = A.useState(!1), [v, g] = A.useState("full"), S = (H) => $k(H, v), M = jr[i], b = Sh(r, i), { section: N, sectionIndex: x, barIndex: D, beat: z, chord: _ } = b, V = z >= 3 && N.bars[D].second ? "second" : "first", B = (H, ue, oe) => `${i}:${H}:${ue}:${oe}`, I = (H, ue) => B(N.id, H, ue), O = I(D, V), $ = Pa(_, d), re = $ && p === O, ee = (H, ue, oe) => !Pa(H, d) || p === I(ue, oe), xe = d.showChords && d.level === 0, Ee = lu.filter((H) => Pa(H, d)).length, { nextSection: J } = Ak(r, i, o), ce = !!J && Pa(J.firstChord, d);
  return A.useEffect(() => {
    h(null);
  }, [O]), A.useEffect(() => {
    try {
      localStorage.setItem(Nh, JSON.stringify(d));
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
            onChange: (H) => {
              f((ue) => ({ ...ue, showChords: H.target.checked })), h(null);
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
            onChange: (H) => w(H.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([H, ue]) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "radio",
              name: "song-chord-display",
              value: H,
              checked: v === H,
              onChange: () => g(H)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: ue })
        ] }, H))
      ] }),
      /* @__PURE__ */ a.jsxs("label", { className: "song-hint-level", htmlFor: "song-hint-level", children: [
        "Harjoitustaso",
        /* @__PURE__ */ a.jsx(
          "select",
          {
            id: "song-hint-level",
            value: d.level,
            disabled: !d.showChords,
            onChange: (H) => {
              const ue = Number(H.target.value);
              f((oe) => ({ ...oe, level: ue })), h(null);
            },
            children: Fk.map((H) => /* @__PURE__ */ a.jsx("option", { value: H.value, children: H.label }, H.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Ee === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Ee}/6 sointua` })
    ] }),
    d.showChords && d.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: lu.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
        H,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": H + ": piilotusvaihe",
            value: d.fadeOrder[H],
            onChange: (ue) => {
              const oe = Number(ue.target.value);
              f((W) => ({ ...W, fadeOrder: { ...W.fadeOrder, [H]: oe } })), h(null);
            },
            children: Ik.map((ue) => /* @__PURE__ */ a.jsx("option", { value: ue.value, children: ue.label }, ue.value))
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
            value: N.id,
            onChange: (H) => {
              const ue = M.find((oe) => oe.id === H.target.value);
              ue && c(ue.start);
            },
            children: M.map((H) => /* @__PURE__ */ a.jsxs("option", { value: H.id, children: [
              Pf(H.start),
              " · ",
              H.title
            ] }, H.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          $ && !re ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: $ && !re ? "?" : S(_) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            N.title,
            ", tahti ",
            D + 1,
            ", isku ",
            z,
            "/4"
          ] }),
          $ && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => h(re ? null : O),
              children: re ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        J && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: ce ? "?" : S(J.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": N.title + ": tahdit", children: N.bars.map((H, ue) => {
      const oe = ue === D, W = oe && (z < 3 || !H.second), le = oe && z >= 3 && !!H.second, q = ee(H.first, ue, "first"), C = H.second ? ee(H.second, ue, "second") : !1, j = (q ? S(H.first) : "sointu piilossa") + (H.second ? " " + (C ? S(H.second) : "sointu piilossa") : "") + (xe && H.passingBass ? " (basson kulku " + H.passingBass + ")" : "") + (xe && H.possibleChord ? " (" + S(H.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (oe ? " active" : ""),
          "aria-pressed": oe,
          "aria-label": "Tahti " + (ue + 1) + ": " + j + ". Siirry kohtaan " + Pf(ms(x, ue, i)),
          onClick: () => c(ms(x, ue, i)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              ue + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: W && q ? "now" : "", children: q ? S(H.first) : "?" }),
              H.second && /* @__PURE__ */ a.jsx("strong", { className: le && C ? "now" : "", children: C ? S(H.second) : "?" })
            ] }),
            xe && H.passingBass && /* @__PURE__ */ a.jsxs("small", { children: [
              "Basso: (",
              H.passingBass,
              "), isku 4"
            ] }),
            xe && H.possibleChord && /* @__PURE__ */ a.jsxs("small", { children: [
              "Mahdollinen (",
              S(H.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        ue
      );
    }) }),
    k ? /* @__PURE__ */ a.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ a.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: Pk(M).map((H, ue) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: H.map((oe) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ a.jsx("h5", { children: oe.title }),
        oe.lyrics?.map((W, le) => /* @__PURE__ */ a.jsx("p", { children: W }, le))
      ] }, oe.id)) }, ue)) }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : N.lyrics && /* @__PURE__ */ a.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ a.jsxs("h4", { children: [
        N.title,
        ": sanat"
      ] }),
      N.lyrics.map((H, ue) => /* @__PURE__ */ a.jsx("p", { children: H }, ue))
    ] }),
    xe && N.note && /* @__PURE__ */ a.jsx("p", { className: "song-chord-note", children: N.note })
  ] });
}
const Ua = 7, zk = { name: "bluesasteikko", base: De.SCALES.mp.base, add: [[6, "♭5"]] }, Wl = [
  {
    id: "mp",
    title: "G-mollipentatoninen",
    scale: De.SCALES.mp,
    system: "pentatonic",
    note: "G-mollipentatoninen on hyvä lähtökohta kappaleen improvisointiin. Kuuntele, miten eri sävelet sopivat kulloinkin soivaan sointuun."
  },
  {
    id: "blues",
    title: "G-bluesasteikko",
    scale: zk,
    system: "pentatonic",
    note: "Bluesille ominainen lisäsävel D♭ (♭5) on jännite- ja ohitussävel: soita se ohimennen C:n ja D:n välissä, älä jää siihen pitkäksi kohdesäveleksi."
  },
  {
    id: "aeolian",
    title: "G-luonnollinen molli (aiolinen)",
    scale: De.SCALES.aeolian,
    system: "3nps",
    note: "Kappaleen mollisävellajin kaikki seitsemän säveltä. Kitarasoolon C-soinnun aikana E♭ hankaa soinnun E-säveltä vastaan."
  }
];
function Vk(i) {
  return De.scaleNotes(i).map(([r, o]) => De.noteName(Ua, r, o));
}
const Eh = (i) => i === "pentatonic" ? 5 : 7;
function Bk(i, r, o) {
  const c = r.filter((h) => h >= 1 && h <= Eh(i.system)), d = De.fingeringBoxes(Ua, i.scale, i.system, c, o);
  if (i.id !== "blues") return d;
  const f = i.scale.add.map(([h]) => (Ua + h) % 12), p = (h, k) => k >= 0 && k <= o && f.includes((De.OPEN_PITCHES[h] + k) % 12);
  return d.map((h) => ({ ...h, positions: h.positions.map((k) => {
    const w = k.strings.map((g, S) => {
      if (!g.length) return g;
      const M = g[g.length - 1];
      return p(S, M + 1) ? [...g.slice(0, -1), M + 1] : g;
    }), v = w.flat();
    return { ...k, strings: w, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const Of = 17;
function Kk({ open: i }) {
  const [r, o] = A.useState("mp"), [c, d] = A.useState({ pentatonic: [], "3nps": [] }), [f, p] = A.useState(!1), [h, k] = A.useState(!1), w = A.useRef(null), v = Wl.find((x) => x.id === r) ?? Wl[0], g = c[v.system], S = Bk(v, g, Of), M = S.some((x) => x.positions.length > 0), b = De.renderBoard(Ua, v.scale, Of, {
    automatic: !0,
    boxes: S,
    onlyBoxNotes: M && f,
    label: v.title + (g.length ? ", " + g.map((x) => "boksi " + x).join(", ") : "")
  });
  A.useEffect(() => {
    const x = w.current;
    !x || !i || S.length === 1 && De.revealPositions(x, ".box-highlight");
  }, [b, i]);
  function N(x, D) {
    d((z) => ({ ...z, [v.system]: D ? [...z[v.system], x].sort((_, V) => _ - V) : z[v.system].filter((_) => _ !== x) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: r, onChange: (x) => o(x.target.value), children: Wl.map((x) => /* @__PURE__ */ a.jsx("option", { value: x.id, children: x.title }, x.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Vk(v.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "song-scale-note", children: v.note }),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: w,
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
      /* @__PURE__ */ a.jsx("summary", { onClick: (x) => {
        x.preventDefault(), k((D) => !D);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: Eh(v.system) }, (x, D) => D + 1).map((x) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": x, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: x,
            checked: g.includes(x),
            onChange: (D) => N(x, D.target.checked)
          }
        ),
        " Boksi ",
        x
      ] }, v.system + x)) }),
      /* @__PURE__ */ a.jsxs("label", { className: "box-toggle box-filter", children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            checked: M && f,
            disabled: !M,
            onChange: (x) => p(x.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: M ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
let Ch = null;
function Uk() {
  return Mk(new URLSearchParams(location.search).get("kappale")) ?? Ch ?? Tk;
}
function Hk(i) {
  Ch = i;
  const r = new URL(location.href);
  wh(r.searchParams.get("kappale")) && (r.searchParams.set("kappale", bk(i)), history.replaceState(history.state, "", r.pathname + r.search + r.hash));
}
const Gk = {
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
}, $f = 1e-3;
function Ff(i, r) {
  try {
    i.currentTime = r;
  } catch {
  }
}
function If(i) {
  if (!Number.isFinite(i) || i < 0) return "0:00";
  const r = Math.floor(i);
  return String(Math.floor(r / 60)) + ":" + String(r % 60).padStart(2, "0");
}
function Wk({ onBack: i }) {
  const r = A.useRef(null), o = A.useRef(null), c = A.useRef(null), d = A.useRef(0), f = A.useRef(new ch()), p = A.useRef(null), [h, k] = A.useState(Uk), w = Gk[h], [v, g] = A.useState(!1), [S, M] = A.useState(!0), [b, N] = A.useState(!0), [x, D] = A.useState(!1), [z, _] = A.useState(!1), [V, B] = A.useState(!1), [I, O] = A.useState(xv), [$] = A.useState(() => Lv()), re = A.useRef(null), [ee, xe] = A.useState(""), [Ee, J] = A.useState(0), [ce, H] = A.useState(0), [ue, oe] = A.useState("");
  function W(K = !1, ne) {
    const ae = r.current;
    if (ae)
      for (const de of [o.current, c.current])
        de && (!ne || de === ne) && f.current.align(ae, de, K);
  }
  function le() {
    return [
      ["backing", r.current, !0],
      ["guitar", o.current, S],
      ["vocals", c.current, b]
    ];
  }
  function q(K = I, ne) {
    for (const [ae, de, Ne] of le()) {
      if (!de) continue;
      const Se = df(ae, K, ne?.[ae] ?? Ne);
      if ($ === "webaudio" && re.current?.routed(de))
        re.current.setLevel(de, Se);
      else
        try {
          de.volume = df(ae, K);
        } catch {
        }
    }
  }
  function C(K) {
    O(K), wv(K), q(K);
  }
  function j() {
    d.current++, r.current?.pause(), o.current?.pause(), c.current?.pause(), g(!1);
  }
  function ie(K) {
    if (K !== h) {
      p.current = null, j();
      for (const ne of [r.current, o.current, c.current])
        if (ne)
          try {
            ne.currentTime = 0;
          } catch {
          }
      J(0), H(0), oe(""), k(K), Hk(K);
    }
  }
  function fe(K) {
    const ne = r.current;
    if (!ne || !Number.isFinite(K)) return;
    const ae = Math.max(0, Math.min(K, Number.isFinite(ne.duration) ? ne.duration : K));
    p.current = ae, J(ae), Ff(ne, ae);
  }
  function we(K) {
    const ne = p.current;
    if (ne === null || K !== r.current || K.seeking) return;
    const ae = Number.isFinite(K.duration) ? Math.min(ne, K.duration) : ne;
    if (ae !== ne && (p.current = ae, J(ae)), Math.abs(K.currentTime - ae) < $f) return;
    const de = K.seekable;
    for (let Ne = 0; Ne < de.length; Ne++)
      if (de.start(Ne) <= ae && ae <= de.end(Ne)) {
        Ff(K, ae);
        return;
      }
  }
  function G(K) {
    if (K !== r.current) return;
    const ne = p.current;
    if (ne === null)
      J(K.currentTime);
    else if (K.readyState >= 1 && !K.seeking && Math.abs(K.currentTime - ne) < $f) {
      p.current = null, W(!0);
      return;
    }
    K.paused || W();
  }
  async function U() {
    const K = r.current, ne = o.current, ae = c.current;
    if (!K || !ne || !ae) return;
    if (v) {
      j();
      return;
    }
    oe("");
    const de = p.current ?? K.currentTime;
    if (Number.isFinite(K.duration) && de >= K.duration - 0.05 && fe(0), we(K), $ === "webaudio") {
      const Se = re.current ??= new $v(), Le = Se.unlock() && [K, ne, ae].map((Xe) => Se.route(Xe)).every(Boolean);
      xe(Le ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Se.lastError);
    }
    q(), ne.muted = !S, ae.muted = !b, W(!0);
    const Ne = ++d.current;
    try {
      S || ne.pause(), b || ae.pause();
      const Se = [K.play(), ...S ? [ne.play()] : [], ...b ? [ae.play()] : []];
      if (await Promise.all(Se), Ne !== d.current) return;
      if (W(), g(!0), $ === "webaudio" && re.current?.routed(K)) {
        const Le = re.current;
        setTimeout(() => {
          Ne === d.current && Le.state !== "running" && oe(`Ääni ei käynnistynyt (Web Audio: ${Le.state}). Pysäytä ja soita uudelleen.${Le.lastError ? " " + Le.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (Ne !== d.current) return;
      j(), oe("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function te(K, ne, ae) {
    if (!K) return;
    if (K.muted = !ne, !ne) {
      K.pause();
      return;
    }
    !r.current || !v || (W(!0, K), K.play().catch(() => oe(ae + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function X(K) {
    M(K), q(I, { guitar: K }), te(o.current, K, "Kitararaita");
  }
  function ve(K) {
    N(K), q(I, { vocals: K }), te(c.current, K, "Lauluraita");
  }
  return A.useEffect(() => {
    const K = () => {
      document.hidden && j();
    };
    return document.addEventListener("visibilitychange", K), () => {
      document.removeEventListener("visibilitychange", K), d.current++, r.current?.pause(), o.current?.pause(), c.current?.pause(), re.current?.close();
    };
  }, []), A.useEffect(() => {
    q();
  }, [h]), /* @__PURE__ */ a.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: i, children: "← Oppimispolut" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "KAPPALEHARJOITTELU · MALLIKAPPALE 01" }),
    /* @__PURE__ */ a.jsx("h2", { id: "song-journey-title", children: "Yksi sointu, kaksi askelta" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead song-lead", children: "Avaa sointukartta nähdäksesi soinnut ja sanat tai harjoitellaksesi sointuja muistista. Voit myös mykistää mallikitaran tai laulun ja toistaa kappaletta looppina." }),
    /* @__PURE__ */ a.jsxs("label", { className: "song-version", htmlFor: "song-version-select", children: [
      /* @__PURE__ */ a.jsx("span", { children: "Versio" }),
      /* @__PURE__ */ a.jsxs(
        "select",
        {
          id: "song-version-select",
          value: h,
          onChange: (K) => ie(K.target.value),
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
          w.label,
          " · ",
          w.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          U();
        }, children: v ? "■ Tauko" : "▶ Soita kappale" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: ce > 0 ? ce : 1,
            step: 0.1,
            value: Math.min(Ee, ce > 0 ? ce : 1),
            disabled: ce <= 0,
            onChange: (K) => fe(Number(K.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          If(Ee),
          " / ",
          If(ce)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: S,
              onChange: (K) => X(K.target.checked)
            }
          ),
          " Kitara kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: b,
              onChange: (K) => ve(K.target.checked)
            }
          ),
          " Laulu kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: x,
              onChange: (K) => D(K.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": $, children: [
          /* @__PURE__ */ a.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ a.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            I > 0 && /* @__PURE__ */ a.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            I > 50 && /* @__PURE__ */ a.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: I,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": I + " %",
              onChange: (K) => C(Number(K.target.value))
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-hidden": "true", children: [
            I,
            " %"
          ] })
        ] })
      ] }),
      ee && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: ee }),
      /* @__PURE__ */ a.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ a.jsxs("a", { href: w.download, download: w.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ a.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ a.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          w.label,
          ", koko kappale · ",
          w.downloadSize
        ] })
      ] }),
      ue && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: ue }),
      /* @__PURE__ */ a.jsx(
        "audio",
        {
          ref: r,
          src: w.backing,
          preload: "metadata",
          loop: x,
          onLoadedMetadata: (K) => {
            K.currentTarget === r.current && (H(K.currentTarget.duration), we(K.currentTarget));
          },
          onProgress: (K) => we(K.currentTarget),
          onCanPlay: (K) => we(K.currentTarget),
          onTimeUpdate: (K) => G(K.currentTarget),
          onEnded: (K) => {
            K.currentTarget !== r.current || K.currentTarget.loop || (p.current = null, o.current?.pause(), c.current?.pause(), g(!1), J(K.currentTarget.duration));
          },
          onPause: (K) => {
            K.currentTarget === r.current && g(!1);
          },
          onError: () => oe(w.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
        },
        h + "-backing"
      ),
      /* @__PURE__ */ a.jsx(
        "audio",
        {
          ref: o,
          src: w.guitar,
          preload: "metadata",
          muted: !S,
          loop: x,
          onLoadedMetadata: () => {
            r.current?.paused && W(!0);
          },
          onError: () => oe(w.label + ": kitararaita puuttuu tai ei lataudu.")
        },
        h + "-guitar"
      ),
      /* @__PURE__ */ a.jsx(
        "audio",
        {
          ref: c,
          src: w.vocals,
          preload: "metadata",
          muted: !b,
          loop: x,
          onLoadedMetadata: () => {
            r.current?.paused && W(!0);
          },
          onError: () => oe(w.label + ": lauluraita puuttuu tai ei lataudu.")
        },
        h + "-vocals"
      )
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: z, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (K) => {
        K.preventDefault(), _((ne) => !ne);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(Dk, { version: h, position: Ee, loop: x, onSeek: fe })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: V, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (K) => {
        K.preventDefault(), B((ne) => !ne);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(Kk, { open: V })
    ] })
  ] });
}
const uu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Va = (i, r = 1) => i.toFixed(r).replace(".", ",").replace("-", "−"), Th = (i) => {
  const r = Math.round(i);
  return (r > 0 ? "+" : r < 0 ? "−" : "±") + Math.abs(r);
}, cu = (i) => i ? i.label || "Järjestelmän oletustulo" : "";
function Qk(i, r, o, c) {
  if (c) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (i) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${cu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
      return [`Viritä kitara. Sävel hyväksytään, kun poikkeama on enintään ±${r.cents} senttiä.`];
    case "pitch":
      return [`Mikrofoni toimii. Harjoituksessa sävel hyväksytään, kun se soi vakaana ${r.stability} ms.`];
    default:
      return [];
  }
}
function Mh({ frame: i, threshold: r }) {
  const o = i?.rms ?? 0, c = yr(o), d = (i?.peak ?? 0) >= 0.98 ? "clip" : o >= r ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${d}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, c)),
      "aria-valuetext": `${Va(Math.max(-60, c), 0)} desibeliä${o >= r ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${vf(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${vf(r) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function Yk({ mic: i, frame: r, heard: o, s: c, now: d }) {
  const f = mh(i.phase, r), p = o && d - o.at < 1500 ? o : null, h = f === "pitch" || f === "untuned" || p ? p ? `Kuulen: ${Pe(p.midi, c.flats, !0)} · ${Th(p.cents)} senttiä${p.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : f === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : f === "silent" ? "Kuuntelen… soita sävel" : uu[f];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${f}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: h }),
    i.phase === "on" && /* @__PURE__ */ a.jsx(Mh, { frame: r, threshold: c.minRms })
  ] });
}
function Jk({ mic: i, frame: r, heard: o, accepted: c, now: d, s: f, change: p, devices: h, locked: k, calibrating: w, calibration: v, onTest: g, onStop: S, onCalibrate: M }) {
  const b = A.useId(), N = mh(i.phase, r), x = i.purpose === "test" && i.phase !== "off" && i.phase !== "error", D = i.phase === "on", z = o && d - o.at < 1500 ? o : null, _ = z && (N === "pitch" || N === "untuned"), V = D && (r?.peak ?? 0) >= 0.98, B = i.phase === "error" ? [] : Qk(N, f, i.info, V), I = !f.device || h.some(($) => $.deviceId === f.device), O = ($, re) => p({ ...f, [$]: re });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${b}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: f.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${N}`, "data-testid": "mic-state", "data-reading": N, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      i.phase === "error" ? i.error : uu[N],
      N === "pitch" && z ? ` ${Pe(z.midi, f.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: i.phase === "on" ? `Mikrofoni kuuntelee: ${cu(i.info)}.` : i.phase === "error" ? i.error : uu[i.phase] }),
    i.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    D && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          cu(i.info),
          i.info && i.info.channels > 1 ? ` · kanava ${(r?.channel ?? 0) + 1}/${i.info.channels}` : "",
          i.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(Mh, { frame: r, threshold: f.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Va(Math.max(-60, yr(r?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: _ ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: z ? Pe(z.midi, f.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: _ ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: z ? `${Va(z.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: _ ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: z ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          Th(z.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${z.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, z.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: _ ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: z ? `${Math.round(z.clarity * 100)} %` : r?.clarity !== void 0 && N === "noise" ? `${Math.round(r.clarity * 100)} % · alle rajan ${Math.round(f.clarity * 100)} %` : "–" })
      ] })
    ] }),
    D && c && d - c.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Pe(c.midi, f.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    B.length > 0 && D && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: B.map(($) => /* @__PURE__ */ a.jsx("li", { children: $ }, $)) }),
    i.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      x ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: S, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: f.input === "mic" && i.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      x && D && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: w, onClick: M, children: w ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && i.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${b}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${b}-device`, value: f.device, onChange: ($) => O("device", $.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !I && /* @__PURE__ */ a.jsx("option", { value: f.device, children: "Aiemmin valittu laite" }),
              h.map(($, re) => /* @__PURE__ */ a.jsx("option", { value: $.deviceId, children: $.label || `Äänitulo ${re + 1}` }, $.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-rms`, children: [
              "Äänikynnys · ",
              Va(yr(f.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: f.minRms, onChange: ($) => O("minRms", Number($.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(f.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: f.clarity, onChange: ($) => O("clarity", Number($.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-stability`, children: [
              "Vakaa sävel vähintään · ",
              f.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-stability`, type: "range", min: "120", max: "800", step: "20", value: f.stability, onChange: ($) => O("stability", Number($.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-cents`, children: [
              "Vireen toleranssi · ±",
              f.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-cents`, type: "range", min: "10", max: "45", step: "1", value: f.cents, onChange: ($) => O("cents", Number($.target.value)) })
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
function Xk(i, r) {
  const o = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" }), c = URL.createObjectURL(o), d = document.createElement("a");
  d.href = c, d.download = i, d.click(), setTimeout(() => URL.revokeObjectURL(c), 1e3);
}
function Zk({ notice: i, label: r, file: o, actions: c, unknownRemoval: d, disabled: f = !1, changed: p }) {
  const { kept: h, ambiguous: k, unknown: w } = i, v = h.filter((x) => x.reason !== "tuntematon").length, g = h.length - v;
  if (!h.length && !k && !w) return null;
  const S = async () => Xk(o, await c.exportEvidence()), M = Kp(i), b = async () => {
    const D = [v === 1 ? "tallessa oleva eriävä kopio" : v > 1 ? `${v} tallessa olevaa eriävää kopiota` : "", k ? `epäselvän tallennuksen merkintä (revisio ${k.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${r}: poistetaanko ${D}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await c.forget(M), p?.());
  }, N = async () => {
    const x = w?.where === "peili" ? "yhteensopivuuskopion" : "tallenteen";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${x} (${r})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${d} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await c.replace?.(), p?.());
  };
  return /* @__PURE__ */ a.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    w && /* @__PURE__ */ a.jsxs("p", { children: [
      w.where === "peili" ? `${r}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${r}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    v > 0 && /* @__PURE__ */ a.jsxs("p", { children: [
      r,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      v,
      " kpl, enintään 3 uusinta säilyy)."
    ] }),
    g > 0 && /* @__PURE__ */ a.jsxs("p", { "data-testid": "unknown-copies", children: [
      r,
      ": tallessa on ",
      g === 1 ? "tuntemattoman tallennusversion kopio" : `${g} tuntemattoman tallennusversion kopiota`,
      ". Sen on voinut kirjoittaa esimerkiksi uudempi sivuversio. Sitä ei yhdistetty tietoihisi, eikä painike Poista eriävät kopiot poista sitä. ",
      d,
      " Kaikkia kopioita säilyy yhteensä enintään kolme uusinta. Lataa kopio, jos haluat säilyttää sen."
    ] }),
    k && /* @__PURE__ */ a.jsxs("p", { children: [
      r,
      ": aiemman sivuversion keskeneräinen tallennus (revisio ",
      k.revision,
      ") jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu."
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        S();
      }, children: "Lataa eriävät kopiot" }),
      w && c.replace && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: f, onClick: () => {
        N();
      }, children: w.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (v > 0 || k) && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: f, onClick: () => {
        b();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
const qk = (i) => i.mode === "scale" ? De.scaleNotes(De.SCALES[i.scale]) : Pi[i.mode === "caged" ? "maj" : i.chord].tones, Df = (i, r) => qk(i).find(([o]) => o === r)?.[1], bh = (i) => i.mode === "scale" || i.mode === "chord" || i.mode === "caged", ey = (i) => i.direction === "up" ? "ylöspäin" : "alaspäin";
function ty(i, r) {
  return r.choices === "note" ? "Valitse sävelnimi." : r.choices === "degree" ? "Valitse aste." : i.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function ny(i, r, o, c, d) {
  return r.choices === "degree" ? `Oikein! ${us(i.root, r.interval, r.degree)} on ${r.degree}. aste.` : bh(i) ? `Oikein! ${r.degree}. aste on ${us(i.root, r.interval, r.degree)}.` : i.mode === "interval" ? `Oikein! ${Pe(r.reference, i.flats, !0)} → ${r.name} on ${cs[r.interval]} ${ey(r)}.` : i.mode === "notes" ? o === "board" && d ? `Oikein! ${Pe(d.midi, i.flats)} on ${Bf[d.string]}: ${Li(d.fret)}.` : `Oikein! Soitit sävelen ${Pe(c, i.flats, !0)}.` : `Oikein! Sävel oli ${r.name}.`;
}
function iy(i, r, o, c, d) {
  if (o === "note") return `Ei ${Pe(c, i.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${Df(i, c) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!d) return "Vastaus ei osunut. Yritä uudelleen.";
  const f = Ve(d.midi) === Ve(r.midi);
  if (i.mode === "notes")
    return d.string !== r.position.string ? `Tuo on ${Xt[d.string]}-kieli. Etsi sävel ${hu[r.position.string]}.` : f ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${r.name}.` : `Tuo on ${Pe(d.midi, i.flats)}. Etsi ${r.name}.`;
  if (bh(i)) {
    const p = Ve(d.midi - i.root), h = Df(i, p), k = i.mode === "scale" ? "asteikkoon" : "sointuun";
    return h ? f && r.check === "pitch" && d.midi !== r.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${r.name}.` : f ? `Oikea sävel, mutta ${i.mode === "caged" ? "muodon" : i.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${r.degree}. aste sen sisältä.` : `Tuo on ${us(i.root, p, h)} eli ${h}. aste. Etsi ${r.degree}. aste.` : `Tuo on ${Pe(d.midi, i.flats)}, joka ei kuulu ${k}. Etsi ${r.degree}. aste.`;
  }
  return f ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Pe(d.midi, i.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function ry(i, r, o) {
  const c = Pe(o, i.flats, !0);
  return Ve(o) === Ve(r.midi) ? `Kuulin sävelen ${c}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${c}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function _h(i, r = !1) {
  const o = i.split(":"), c = (p) => Number(o[p]), d = (...p) => p.every((h) => Number.isInteger(c(h))), f = (p, h) => Xt[p] ? `${Xt[p]}-kieli, ${Li(h)}` : null;
  switch (o[0]) {
    case "notes":
      return d(1, 2) ? f(c(1), c(2)) : null;
    case "ear-note":
      return d(1) ? `Kuultu sävel ${Pe(c(1), r)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && d(1) ? `Kuule ja toista: ${Pe(c(1), r, !0)}` : d(1, 2) && f(c(1), c(2)) ? `Kuule ja toista: ${f(c(1), c(2))}` : null;
    case "interval":
      return d(1) && cs[c(1)] ? `${cs[c(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const p = o[2];
      if (!d(1, 3) || !Pi[p]) return null;
      const h = Pi[p].tones.find(([k]) => k === c(3))?.[1];
      return h ? `${Kf(c(1), p)}: ${h}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const p = De.SCALES[o[2]];
      if (!d(1) || !p) return null;
      const h = `${ci(c(1))}-${p.name}`;
      if (o.length === 5 && d(3)) {
        const k = De.scaleNotes(p).find(([w]) => w === c(3))?.[1];
        return k ? `${h}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return d(3, 4) && f(c(3), c(4)) ? `${h}: ${f(c(3), c(4))}` : null;
    }
    case "caged": {
      if (!d(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const p = `${ci(c(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && d(3)) {
        const h = Pi.maj.tones.find(([k]) => k === c(3))?.[1];
        return h ? `${p}: ${h}. aste` : null;
      }
      return d(3, 4) && f(c(3), c(4)) ? `${p}: ${f(c(3), c(4))}` : null;
    }
    default:
      return null;
  }
}
function zf(i) {
  return Object.entries(i).flatMap(([r, o]) => {
    const [c, d, f, ...p] = r.split(":");
    return !p.length || !["solo", "guided"].includes(f) ? [] : [{ key: r, input: c, check: d, guided: f === "guided", item: p.join(":"), mode: p[0], stat: o }];
  });
}
const du = (i) => (i / 1e3).toFixed(1).replace(".", ",") + " s", sy = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function ay(i) {
  const r = i.solo === void 0 ? `${i.first}/${i.count} heti oikein` : i.solo ? `itsenäisesti ${i.soloFirst ?? 0}/${i.solo} heti oikein${i.count > i.solo ? ` · ${i.count - i.solo} vihjeen kanssa` : ""}` : `${i.count} vastausta vihjeen kanssa`;
  return `${new Date(i.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${hr(i.mode)}${i.hints ? ` · ${Wa[i.hints].title}` : ""} · ${r} · keskimäärin ${du(i.ms / Math.max(1, i.count))}${i.complete ? "" : " · keskeytetty"}`;
}
const oy = "Kitaraharjoittelijassa kopio poistuu, kun poistat harjoitustulokset. Se poistuu myös, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta.", ly = {
  poistettu: "Harjoitustulokset poistettu.",
  "peili-odottaa": "Harjoitustulokset poistettiin selaintietokannasta, mutta selaimen yhteensopivuuskopiota ei voitu vielä päivittää. Vanhempi sivuversio voi näyttää poistetut tulokset, kunnes päivitys onnistuu. Valitse Tarkista selaintallennus uudelleen.",
  "ei-poistettu": "Tuloksia ei poistettu, koska selaintallennusta ei voitu lukea tai vahvistaa. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.",
  epavarma: "Nollausta ei voitu vahvistaa, eikä selaimesta voitu tarkistaa, poistettiinko tulokset. Näkyvät tiedot voivat olla vanhentuneita. Valitse Tarkista selaintallennus uudelleen ja yritä sitten nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta."
};
function Ah(i, r) {
  const o = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" }), c = URL.createObjectURL(o), d = document.createElement("a");
  d.href = c, d.download = i, d.click(), setTimeout(() => URL.revokeObjectURL(c), 1e3);
}
function Ph({ store: i, warning: r = !1 }) {
  const o = i.unconfirmedResults;
  return o.length ? /* @__PURE__ */ a.jsxs("div", { children: [
    r && /* @__PURE__ */ a.jsx("p", { role: "status", children: i.warning }),
    /* @__PURE__ */ a.jsxs("p", { children: [
      o.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Ah(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: o }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function uy({ store: i, s: r, locked: o, changed: c }) {
  const [d, f] = A.useState(""), [p, h] = A.useState(!1), k = A.useRef(null), { recent: w, sessions: v, stats: g } = i.data, S = Oi(r), M = Zf(r), b = [...new Set(w.map((_) => _.mode))].map((_) => {
    const V = w.filter((B) => B.mode === _);
    return { mode: _, ...ql(V), last: Math.max(...V.map((B) => B.at)) };
  }).sort((_, V) => V.last - _.last), N = zf(g).filter((_) => !_.guided && _.mode === r.mode && _.input === S && _.check === M && _.stat.attempts >= 3).map((_) => ({ ..._, score: vu(_.stat), text: _h(_.item, r.flats) })).filter((_) => _.text && _.score < 0.8).sort((_, V) => _.score - V.score).slice(0, 5), x = zf(g).reduce((_, V) => _ + V.stat.attempts, 0);
  async function D(_) {
    if (_)
      try {
        const V = await _.text();
        if (x && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await i.restore(V), f(i.warning ? "" : "Varmuuskopio palautettu."), h(!1), c();
      } catch {
        f("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio."), h(!0);
      } finally {
        k.current && (k.current.value = "");
      }
  }
  async function z() {
    const { kept: _, ambiguous: V } = i.evidence, B = _.filter(($) => $.reason === "tuntematon").length, I = [
      _.length > B || V ? " Myös tallessa olevat eriävät kopiot poistetaan." : "",
      B ? ` Myös ${B === 1 ? "tallessa oleva tuntemattoman tallennusversion kopio poistetaan" : `${B} tallessa olevaa tuntemattoman tallennusversion kopiota poistetaan`}. Sen on voinut kirjoittaa uudempi sivuversio.` : "",
      _.length || V ? " Jos haluat säilyttää kopiot, valitse Peruuta ja lataa ne ensin painikkeella Lataa eriävät kopiot." : ""
    ].join("");
    if (!window.confirm(`Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät.${I} Tätä ei voi perua.`)) return;
    const O = await i.clearProgress();
    f(ly[O]), h(O !== "poistettu"), c();
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    x === 0 ? /* @__PURE__ */ a.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        x,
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
        /* @__PURE__ */ a.jsx("tbody", { children: b.map((_) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: hr(_.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: _.count }),
          /* @__PURE__ */ a.jsx("td", { children: _.solo ? `${_.soloFirst}/${_.solo} · ${Math.round(_.soloFirst / _.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: _.guided }),
          /* @__PURE__ */ a.jsx("td", { children: du(_.ms / _.count) })
        ] }, _.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    N.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        hr(r.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: N.map((_) => /* @__PURE__ */ a.jsxs("li", { children: [
        _.text,
        " · viime aikoina ",
        Math.round(fs(_.stat) * 100),
        " % heti oikein · ",
        du(hs(_.stat))
      ] }, _.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: x ? `Harjoituksessa ${hr(r.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        sy[r.input],
        ") ja tarkistuksella (",
        r.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(sv, { area: { strings: r.strings, min: r.min, max: r.max, fixed: "" }, stats: g, input: r.input, check: r.check, flats: r.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      v.length ? /* @__PURE__ */ a.jsx("ul", { children: v.slice(-10).reverse().map((_) => /* @__PURE__ */ a.jsx("li", { children: ay(_) }, _.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: i.loading, onClick: () => Ah("musiikin-kartta-harjoittelu.json", i.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => k.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: k, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (_) => {
          D(_.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !x, onClick: z, children: "Poista harjoitustulokset" })
      ] }),
      d && /* @__PURE__ */ a.jsx("p", { role: "status", className: p ? "error" : void 0, "data-testid": "progress-note", children: d })
    ] }),
    /* @__PURE__ */ a.jsx(
      Zk,
      {
        notice: i.evidence,
        label: "Kitaraharjoittelija",
        file: "musiikin-kartta-eriavat-kopiot.json",
        disabled: o,
        unknownRemoval: oy,
        changed: c,
        actions: {
          exportEvidence: () => i.evidenceExport(),
          forget: (_) => i.forgetEvidence(_),
          replace: i.evidence.unknown?.where === "peili" ? () => i.replaceUnknownMirror() : async () => {
            await i.replaceUnknownStored();
          }
        }
      }
    ),
    i.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: i.warning }),
    i.warning && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => {
      i.retryStorage();
    }, children: "Tarkista selaintallennus uudelleen" }),
    /* @__PURE__ */ a.jsx(Ph, { store: i })
  ] });
}
function cy() {
  try {
    return new rf(localStorage, navigator.locks);
  } catch {
    return new rf();
  }
}
const Vf = (i) => ({ minRms: i.minRms, minClarity: i.clarity, stabilityMs: i.stability, centsTolerance: i.cents }), dy = (i) => (i / 1e3).toFixed(1).replace(".", ",") + " s", fy = [0, 2, 4, 5, 7, 9, 11];
function hy(i) {
  return i.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : i.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : i.mode === "chord" ? i.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : i.mode === "scale" ? ["mp", "majp"].includes(i.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function my() {
  const [i] = A.useState(cy), [r, o] = A.useState(() => ef(location.search, i.data.settings)), [, c] = A.useReducer((L) => L + 1, 0);
  A.useEffect(() => {
    let L = !0;
    const he = i.subscribe(c);
    return i.ready.then(() => {
      L && o(ef(location.search, i.data.settings));
    }), () => {
      L = !1, he();
    };
  }, [i]);
  const d = A.useRef(null), f = A.useRef(new ik()), p = A.useRef(new ys()), h = A.useRef(0), k = A.useRef(), w = A.useRef(), v = A.useRef(null), g = A.useRef(0), S = A.useRef(null), M = A.useRef(r);
  M.current = r;
  const [b, N] = A.useState({ phase: "off", purpose: "none" }), x = A.useRef(b), D = (L) => {
    x.current = L, N(L);
  }, [z, _] = A.useState(null), [V, B] = A.useState(null), [I, O] = A.useState(null), [$, re] = A.useState(0), [ee, xe] = A.useState([]), [Ee, J] = A.useState(!1), [ce, H] = A.useState(!1), [ue, oe] = A.useState(""), [W, le] = A.useState("info"), [q, C] = A.useState(""), [j, ie] = A.useState(0), [fe, we] = A.useState([]), [G, U] = A.useState([]), [te, X] = A.useState(null), [ve, K] = A.useState(!1), [ne, ae] = A.useState(""), [de, Ne] = A.useState(""), [Se, Le] = A.useState(() => {
    const L = new URLSearchParams(location.search);
    return L.has("tila") || L.has("vanha") ? "legacy" : wh(L.get("kappale")) ? "songs" : vv(L.get("polku"));
  }), [Xe, He] = A.useState(() => {
    const L = new URLSearchParams(location.search);
    return L.get("polku") === "otelauta" && L.get("harjoitus") === "savelten-etsinta";
  });
  function et() {
    const L = new URL(location.href);
    L.searchParams.set("polku", "otelauta"), L.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", L.pathname + L.search + L.hash), He(!0);
  }
  function st() {
    const L = new URL(location.href);
    L.searchParams.set("polku", "otelauta"), L.searchParams.delete("harjoitus"), history.replaceState(history.state, "", L.pathname + L.search + L.hash), He(!1);
  }
  function gt() {
    Le(null), He(!1);
    const L = new URL(location.href);
    L.searchParams.delete("polku"), L.searchParams.delete("harjoitus"), history.replaceState(history.state, "", L.pathname + L.search + L.hash);
  }
  const Qe = () => {
    Vv().then(xe).catch(() => {
    });
  };
  function Ie() {
    clearTimeout(w.current), v.current = null, K(!1);
  }
  function Ze() {
    _(null), B(null), O(null);
  }
  function pt() {
    f.current.stop(), Ie(), D({ phase: "off", purpose: "none" }), Ze();
  }
  async function Zt(L) {
    if (f.current.active && x.current.phase === "on")
      return Ie(), D({ ...x.current, purpose: L }), f.current.rearm(), !0;
    D({ phase: "requesting", purpose: L }), Ze();
    try {
      const he = await f.current.start(M.current.device, {
        ...Vf(M.current),
        onFrame: (Ke) => Lt.current.frame(Ke),
        onStableNote: (Ke) => Lt.current.stable(Ke)
      }, () => Lt.current.lost());
      return he ? (D({ phase: "on", purpose: L, info: he }), Qe(), !0) : !1;
    } catch (he) {
      return D({ phase: "error", purpose: "none", error: nk(he) }), !1;
    }
  }
  function It(L) {
    v.current?.push(L.rms);
    const he = performance.now();
    he - g.current < 66 || (g.current = he, _(L), re(he), L.midi !== void 0 && L.frequency !== void 0 && B({ midi: L.midi, frequency: L.frequency, cents: L.cents ?? 0, clarity: L.clarity ?? 0, tuned: L.status === "pitch", at: he }));
  }
  function qt(L) {
    x.current.purpose === "test" ? O(L) : x.current.purpose === "round" && Rt(L.midi, "mic", void 0, L.heldMs);
  }
  function Gt() {
    const L = x.current.purpose === "round";
    Ie(), Ze(), D({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const he = d.current;
    L && he && ["active", "feedback", "paused"].includes(he.phase) && (_e(), H(!1), he.pause(), C("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), c());
  }
  const Lt = A.useRef({ frame: It, stable: qt, lost: Gt });
  Lt.current = { frame: It, stable: qt, lost: Gt };
  function yn(L) {
    const he = ds(L), Ke = he.device !== M.current.device;
    i.settings(he, M.current), M.current = he, o(he), C(""), f.current.active && (Ke && x.current.purpose === "test" ? (pt(), Zt("test")) : f.current.setOptions(Vf(he)));
  }
  function Ce(L) {
    Ne(""), d.current = null, He(!1), Le(L);
  }
  function ln() {
    ae(""), Zt("test");
  }
  function be() {
    x.current.phase !== "on" || x.current.purpose !== "test" || (Ie(), v.current = [], K(!0), ae("Mitataan taustakohinaa kolme sekuntia. Älä soita."), w.current = setTimeout(() => {
      const L = v.current ?? [];
      if (Ie(), L.length < 10) {
        ae("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: he, noise: Ke, loud: vt } = rk(L);
      yn({ ...M.current, minRms: he }), ae(`Taustakohina on ${Math.round(yr(Ke))} dB ja äänikynnys nyt ${Math.round(yr(he))} dB. ${vt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function _e() {
    h.current++, clearTimeout(k.current), p.current.stop();
  }
  function Re(L, he) {
    const Ke = [...L.results], vt = Date.now();
    return (Je, jt) => {
      const Kn = jt && new Set(jt.map((Di) => Di.id)), ht = Ke.filter((Di) => Di.at > (Je ?? -1) && (!Kn || Kn.has(Di.id)));
      if (!ht.length) return null;
      const vi = ql(ht);
      return {
        id: L.id,
        mode: L.settings.mode,
        count: vi.count,
        first: vi.first,
        ms: vi.ms,
        solo: vi.solo,
        soloFirst: vi.soloFirst,
        hints: L.settings.hints,
        at: vt,
        complete: he
      };
    };
  }
  async function Ge(L) {
    if (!L.question?.sound.length || L.phase !== "active") return;
    _e();
    const he = h.current;
    L.pause(), f.current.pause(), H(!0), le("info"), oe("Kuuntele…"), c();
    try {
      await p.current.play(L.question.sound);
    } catch {
      he === h.current && C("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    he !== h.current || d.current !== L || (L.resume(), f.current.resume(), H(!1), oe(""), c());
  }
  async function at(L) {
    we([]), U([]), X(null), C(""), ie(L.hintLevel), f.current.rearm(), le("info"), oe(""), c(), L.question?.sound.length && await Ge(L);
  }
  async function un() {
    const L = M.current, he = Xl(L);
    if (he) {
      C(he);
      return;
    }
    _e();
    const Ke = h.current;
    if (C(""), ae(""), Ne(""), _a(L)) {
      J(!0);
      const Je = await Zt("round");
      if (Ke !== h.current) return;
      if (J(!1), !Je) {
        C("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else x.current.phase !== "off" && pt();
    const vt = new pv(
      L,
      () => i.data.stats,
      (Je) => {
        i.record(Je, Re(vt, !1));
      }
    );
    try {
      vt.start();
    } catch (Je) {
      x.current.purpose === "round" && pt(), C(Je instanceof Error ? Je.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    d.current = vt, requestAnimationFrame(() => S.current?.scrollIntoView({ block: "start", behavior: "auto" })), await at(vt);
  }
  function Nt() {
    _e(), J(!1), pt();
  }
  function Rt(L, he, Ke, vt = 0) {
    const Je = d.current, jt = Je?.question;
    if (!Je || !jt || Je.phase !== "active") return;
    const Kn = Je.answer(L, he, Ke, vt);
    if (Kn !== "ignored") {
      if (Kn === "candidate")
        X(L), le("bad"), oe(ry(Je.settings, jt, L));
      else if (Kn === "wrong")
        Ke ? we((ht) => [...ht, Ke]) : U((ht) => [...ht, L]), le("bad"), oe(iy(Je.settings, jt, he, L, Ke));
      else if (X(null), le("good"), oe(ny(Je.settings, jt, he, L, Ke)), Je.settings.advance) {
        const ht = h.current;
        k.current = setTimeout(() => {
          ht === h.current && Tn();
        }, he === "mic" ? 1800 : 1400);
      }
      c();
    }
  }
  async function Tn() {
    const L = d.current;
    if (!(!L || L.phase !== "feedback")) {
      _e();
      try {
        L.next();
      } catch (he) {
        cn(!1), C(he instanceof Error ? he.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (L.phase === "done") {
        cn(!0);
        return;
      }
      await at(L);
    }
  }
  function cn(L = !1) {
    _e(), H(!1), J(!1), (x.current.purpose === "round" || x.current.phase === "requesting") && pt();
    const he = d.current, Ke = h.current;
    he?.stop(), X(null), ie(0), we([]), U([]), C("");
    const vt = () => {
      Ke === h.current && (Ne(L ? "complete" : "stopped"), le("info"), oe(""), c());
    }, Je = he && i.session(Re(he, L));
    Je ? Je.then(vt) : vt();
  }
  function Mn() {
    const L = d.current;
    if (!L || !["active", "feedback", "paused"].includes(L.phase)) return;
    _e(), H(!1), L.pause();
    const he = x.current.purpose === "round";
    he && pt(), le("info"), oe(`Harjoitus on tauolla.${he ? " Mikrofoni on suljettu." : ""}`), c();
  }
  async function gs() {
    const L = d.current;
    if (!L || L.phase !== "paused" || ce) return;
    _e();
    const he = h.current;
    if (C(""), _a(L.settings)) {
      J(!0);
      const Ke = await Zt("round");
      if (he !== h.current) return;
      if (J(!1), !Ke) {
        C("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    L.resume(), le("info"), oe(""), c(), L.phase === "active" && (f.current.rearm(), L.question?.sound.length && await Ge(L));
  }
  function xr(L) {
    const he = d.current;
    !he || he.phase !== "active" || (he.useHint(L), ie(L), c());
  }
  const mi = A.useRef({ hidden: () => {
  }, restored: () => {
  } });
  mi.current = {
    hidden: () => {
      const L = d.current;
      L && ["active", "feedback"].includes(L.phase) || ce ? Mn() : x.current.phase !== "off" && x.current.phase !== "error" && (_e(), J(!1), pt());
    },
    restored: () => {
      J(!1), H(!1), D({ phase: "off", purpose: "none" }), Ze(), c();
    }
  }, A.useEffect(() => {
    Qe();
    const L = () => Qe();
    navigator.mediaDevices?.addEventListener?.("devicechange", L);
    const he = () => {
      h.current++, clearTimeout(k.current), clearTimeout(w.current), f.current.stop(), p.current.stop(), tk(), d.current?.pause();
    }, Ke = () => {
      document.hidden && mi.current.hidden();
    }, vt = (Je) => {
      Je.persisted && mi.current.restored();
    };
    return document.addEventListener("visibilitychange", Ke), window.addEventListener("pagehide", he), window.addEventListener("pageshow", vt), () => {
      he(), navigator.mediaDevices?.removeEventListener?.("devicechange", L), document.removeEventListener("visibilitychange", Ke), window.removeEventListener("pagehide", he), window.removeEventListener("pageshow", vt);
    };
  }, []);
  const Fi = A.useRef(null), pi = `${d.current?.id}:${d.current?.index}:${d.current?.phase}:${ce}`;
  A.useEffect(() => {
    const L = d.current, he = S.current, Ke = document.activeElement;
    !L || !he || !(Ke === document.body || he.contains(Ke)) || (L.phase === "feedback" ? Fi.current?.focus({ preventScroll: !0 }) : L.phase === "active" && !ce && (Ke === document.body || Ke === Fi.current) && he.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [pi]);
  const $e = d.current, Ye = !!$e && ["active", "paused", "feedback"].includes($e.phase), tt = Ye ? $e.settings : r, dt = Ye ? $e.question : void 0, Dt = !!dt && !!$e?.answered, dn = Ye && $e.phase === "paused" && !ce && !Dt, zn = Ye && $e.phase === "active" && !ce, wr = Ye ? null : Xl(r), Sr = Ye || Ee || i.loading, js = $i(tt), bn = ov(tt), Vn = dt && !Dt ? j : 0, Ii = dt ? mv(tt, dt, Dt ? 2 : Vn) : { marks: [], text: "" }, xs = [...new Map([...Ii.marks, ...Dt ? [] : fe.map((L) => ({ ...L, label: Pe(L.midi, tt.flats), kind: "wrong" }))].map((L) => [Ue(L), L])).values()], ws = Ye && _a(tt), Ss = !!dt && !dn && (dt.choices === "position" || xs.length > 0), Et = $e ? ql($e.results) : null, Ns = !$e || tt.hints !== "fade" ? "" : $e.index <= 3 ? " · vastaus näkyy" : $e.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", Es = $e && !Ye ? $e.results.filter((L) => L.errors > 0 || L.hint) : [], [Ja, ot] = hy(tt), Bn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "LÖYDÄ · KUUNTELE · SOITA" }),
    /* @__PURE__ */ a.jsx("h1", { children: "Kitaraharjoittelija" }),
    /* @__PURE__ */ a.jsx("p", { children: "Harjoittele yksi taito kerrallaan: opi otelauta, kuuntele ja soita." })
  ] }), gn = i.data.notice === "hints-default" && /* @__PURE__ */ a.jsxs("div", { className: "notice", role: "status", "data-testid": "hints-notice", children: [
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
      i.dismissNotice(), c();
    }, children: "Selvä" })
  ] });
  return !Ye && Se === null ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Bn,
    gn,
    /* @__PURE__ */ a.jsx(yv, { onSelect: Ce })
  ] }) : !Ye && Se === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Bn,
    gn,
    /* @__PURE__ */ a.jsx(jk, { onBack: gt })
  ] }) : !Ye && Se === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Bn,
    gn,
    Xe ? /* @__PURE__ */ a.jsx(xk, { onBack: st }) : /* @__PURE__ */ a.jsx(gv, { onBack: gt, onNotes: et })
  ] }) : !Ye && Se === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Bn,
    gn,
    /* @__PURE__ */ a.jsx(Nk, { onBack: gt })
  ] }) : !Ye && Se === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Bn,
    gn,
    /* @__PURE__ */ a.jsx(Wk, { onBack: gt })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Bn,
    gn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: Ja, children: [
      "Lue tämän harjoituksen teoria: ",
      ot,
      " →"
    ] }) }),
    Se !== "legacy" && /* @__PURE__ */ a.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
        Ye && cn(), gt();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ a.jsx("h2", { children: Se === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ a.jsx("p", { children: Se === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    Ye ? /* @__PURE__ */ a.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ a.jsx("strong", { children: hr(tt.mode) }),
      " · ",
      lf(tt)
    ] }) : Se === "legacy" ? /* @__PURE__ */ a.jsx(uf, { s: r, change: yn, locked: Sr, problem: wr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(uf, { s: r, change: yn, locked: Sr, problem: wr })
    ] }),
    !Ye && (Se === "legacy" || _a(r)) && /* @__PURE__ */ a.jsx(
      Jk,
      {
        mic: b,
        frame: z,
        heard: V,
        accepted: I,
        now: $,
        s: r,
        change: yn,
        devices: ee,
        locked: Ee || i.loading,
        calibrating: ve,
        calibration: ne,
        onTest: ln,
        onStop: pt,
        onCalibrate: be
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: S, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: hr(tt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: Ye ? `Kysymys ${$e.index}${$e.total ? " / " + $e.total : " · vapaa harjoittelu"} · ${Wa[tt.hints].title}${Ns}${$e.phase === "paused" && !ce ? " · tauolla" : ""}` : de === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !Ye && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        $e && $e.results.length > 0 && Et ? /* @__PURE__ */ a.jsxs("div", { className: "round-summary", "data-testid": "round-summary", children: [
          /* @__PURE__ */ a.jsx("h3", { children: de === "complete" ? "Kierros valmis" : "Harjoitus lopetettu" }),
          /* @__PURE__ */ a.jsxs("dl", { children: [
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Itsenäisesti heti oikein" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-solo", children: Et.solo ? `${Et.soloFirst} / ${Et.solo}` : "–" })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Vihjeen kanssa" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-guided", children: Et.guided })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Keskimääräinen aika" }),
              /* @__PURE__ */ a.jsx("dd", { children: dy(Et.ms / Et.count) })
            ] })
          ] }),
          Et.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          Es.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(Es.map((L) => _h(L.item, r.flats)).filter(Boolean))].slice(0, 6).map((L) => /* @__PURE__ */ a.jsx("li", { children: L }, L)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: lf(r) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Ee ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Nt, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: i.loading || !!wr, onClick: () => {
          un();
        }, children: i.loading ? "Tarkistetaan selaintallennus…" : $e?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !$e && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      Ye && dt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: dn ? "Harjoitus on tauolla." : dt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: dn ? "Kysymys palaa näkyviin, kun jatkat." : ce ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : ty(tt, dt) }),
        $e.hintLevel > 0 && !Dt && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: tt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        ws && /* @__PURE__ */ a.jsx(Yk, { mic: b, frame: z, heard: V, s: tt, now: $ }),
        dt.choices === "note" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (tt.accidentals ? Array.from({ length: 12 }, (L, he) => he) : fy).map((L) => /* @__PURE__ */ a.jsx("button", { type: "button", className: G.includes(L) ? "wrong" : Dt && L === dt.midi % 12 ? "right" : "", disabled: !zn || G.includes(L), onClick: () => Rt(L, "note"), children: Pe(L, tt.flats) }, L)) }),
        dt.choices === "degree" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (tt.mode === "scale" ? De.scaleNotes(De.SCALES[tt.scale]) : Pi[tt.chord].tones).map(([L, he]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: G.includes(L) ? "wrong" : Dt && L === dt.interval ? "right" : "", disabled: !zn || G.includes(L), onClick: () => Rt(L, "degree"), children: he }, L)) }),
        Ss && /* @__PURE__ */ a.jsx(
          fi,
          {
            area: bn,
            marks: xs,
            disabled: !zn || dt.choices !== "position" || tt.input === "mic",
            onAnswer: (L) => Rt(L.midi, "board", L),
            caption: js.fixed === "shape" ? `${tt.shape}-muodon alue` : js.fixed === "box" ? `Boksin ${tt.box} alue` : "Otelauta"
          }
        ),
        !Dt && !dn && Vn > 0 && Ii.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Ii.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${W}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: ue }),
        te !== null && $e.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            $e.confirmWrong(), X(null), oe("Kirjattu virheeksi. Etsi sävel uudelleen."), c();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        q && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: q }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          $e.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Fi, onClick: () => {
            Tn();
          }, children: $e.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          $e.phase === "active" && !Dt && !ce && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Vn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => xr(Math.max(1, $e.hintLevel)), children: $e.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Vn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => xr(2), children: "Näytä vastaus" }),
            Vn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ie(0), children: "Piilota vihje" })
          ] }),
          dt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !zn, onClick: () => {
            Ge($e);
          }, children: "Kuuntele uudelleen" }),
          $e.phase === "paused" && !ce ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Ee, onClick: () => {
            gs();
          }, children: Ee ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Mn, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => cn(), children: "Lopeta harjoitus" })
        ] }),
        $e.phase === "feedback" && tt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx(Ph, { store: i, warning: !0 }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: Et?.count ? `Vastattu ${Et.count} · itsenäisesti heti oikein ${Et.soloFirst}/${Et.solo}${Et.guided ? ` · vihjeen kanssa ${Et.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !Ye && q && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: q })
    ] }),
    !Ye && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        r.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(De.CHROM[r.root])}&asteikko=${r.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: Wp(r), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(uy, { store: i, s: r, locked: Sr, changed: () => {
        const L = ds(i.data.settings);
        M.current = L, o(L), c();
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
Np.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(my, {}));
//# sourceMappingURL=app.js.map
