function yp(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Al = { exports: {} }, ir = {}, Pl = { exports: {} }, Oe = {};
var Hd;
function gp() {
  if (Hd) return Oe;
  Hd = 1;
  var i = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), h = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), y = Symbol.iterator;
  function S(C) {
    return C === null || typeof C != "object" ? null : (C = y && C[y] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var b = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, _ = Object.assign, N = {};
  function w(C, j, se) {
    this.props = C, this.context = j, this.refs = N, this.updater = se || b;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(C, j) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, j, "setState");
  }, w.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function I() {
  }
  I.prototype = w.prototype;
  function D(C, j, se) {
    this.props = C, this.context = j, this.refs = N, this.updater = se || b;
  }
  var K = D.prototype = new I();
  K.constructor = D, _(K, w.prototype), K.isPureReactComponent = !0;
  var V = Array.isArray, B = Object.prototype.hasOwnProperty, F = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function T(C, j, se) {
    var fe, we = {}, G = null, U = null;
    if (j != null) for (fe in j.ref !== void 0 && (U = j.ref), j.key !== void 0 && (G = "" + j.key), j) B.call(j, fe) && !O.hasOwnProperty(fe) && (we[fe] = j[fe]);
    var ne = arguments.length - 2;
    if (ne === 1) we.children = se;
    else if (1 < ne) {
      for (var q = Array(ne), ve = 0; ve < ne; ve++) q[ve] = arguments[ve + 2];
      we.children = q;
    }
    if (C && C.defaultProps) for (fe in ne = C.defaultProps, ne) we[fe] === void 0 && (we[fe] = ne[fe]);
    return { $$typeof: i, type: C, key: G, ref: U, props: we, _owner: F.current };
  }
  function Y(C, j) {
    return { $$typeof: i, type: C.type, key: j, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function X(C) {
    return typeof C == "object" && C !== null && C.$$typeof === i;
  }
  function xe(C) {
    var j = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(se) {
      return j[se];
    });
  }
  var Ee = /\/+/g;
  function Z(C, j) {
    return typeof C == "object" && C !== null && C.key != null ? xe("" + C.key) : j.toString(36);
  }
  function ce(C, j, se, fe, we) {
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
          case s:
            U = !0;
        }
    }
    if (U) return U = C, we = we(U), C = fe === "" ? "." + Z(U, 0) : fe, V(we) ? (se = "", C != null && (se = C.replace(Ee, "$&/") + "/"), ce(we, j, se, "", function(ve) {
      return ve;
    })) : we != null && (X(we) && (we = Y(we, se + (!we.key || U && U.key === we.key ? "" : ("" + we.key).replace(Ee, "$&/") + "/") + C)), j.push(we)), 1;
    if (U = 0, fe = fe === "" ? "." : fe + ":", V(C)) for (var ne = 0; ne < C.length; ne++) {
      G = C[ne];
      var q = fe + Z(G, ne);
      U += ce(G, j, se, q, we);
    }
    else if (q = S(C), typeof q == "function") for (C = q.call(C), ne = 0; !(G = C.next()).done; ) G = G.value, q = fe + Z(G, ne++), U += ce(G, j, se, q, we);
    else if (G === "object") throw j = String(C), Error("Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead.");
    return U;
  }
  function H(C, j, se) {
    if (C == null) return C;
    var fe = [], we = 0;
    return ce(C, fe, "", "", function(G) {
      return j.call(se, G, we++);
    }), fe;
  }
  function ue(C) {
    if (C._status === -1) {
      var j = C._result;
      j = j(), j.then(function(se) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = se);
      }, function(se) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = se);
      }), C._status === -1 && (C._status = 0, C._result = j);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var oe = { current: null }, W = { transition: null }, le = { ReactCurrentDispatcher: oe, ReactCurrentBatchConfig: W, ReactCurrentOwner: F };
  function te() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Oe.Children = { map: H, forEach: function(C, j, se) {
    H(C, function() {
      j.apply(this, arguments);
    }, se);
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
    if (!X(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, Oe.Component = w, Oe.Fragment = o, Oe.Profiler = d, Oe.PureComponent = D, Oe.StrictMode = c, Oe.Suspense = k, Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Oe.act = te, Oe.cloneElement = function(C, j, se) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var fe = _({}, C.props), we = C.key, G = C.ref, U = C._owner;
    if (j != null) {
      if (j.ref !== void 0 && (G = j.ref, U = F.current), j.key !== void 0 && (we = "" + j.key), C.type && C.type.defaultProps) var ne = C.type.defaultProps;
      for (q in j) B.call(j, q) && !O.hasOwnProperty(q) && (fe[q] = j[q] === void 0 && ne !== void 0 ? ne[q] : j[q]);
    }
    var q = arguments.length - 2;
    if (q === 1) fe.children = se;
    else if (1 < q) {
      ne = Array(q);
      for (var ve = 0; ve < q; ve++) ne[ve] = arguments[ve + 2];
      fe.children = ne;
    }
    return { $$typeof: i, type: C.type, key: we, ref: G, props: fe, _owner: U };
  }, Oe.createContext = function(C) {
    return C = { $$typeof: p, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: f, _context: C }, C.Consumer = C;
  }, Oe.createElement = T, Oe.createFactory = function(C) {
    var j = T.bind(null, C);
    return j.type = C, j;
  }, Oe.createRef = function() {
    return { current: null };
  }, Oe.forwardRef = function(C) {
    return { $$typeof: h, render: C };
  }, Oe.isValidElement = X, Oe.lazy = function(C) {
    return { $$typeof: v, _payload: { _status: -1, _result: C }, _init: ue };
  }, Oe.memo = function(C, j) {
    return { $$typeof: x, type: C, compare: j === void 0 ? null : j };
  }, Oe.startTransition = function(C) {
    var j = W.transition;
    W.transition = {};
    try {
      C();
    } finally {
      W.transition = j;
    }
  }, Oe.unstable_act = te, Oe.useCallback = function(C, j) {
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
  }, Oe.useImperativeHandle = function(C, j, se) {
    return oe.current.useImperativeHandle(C, j, se);
  }, Oe.useInsertionEffect = function(C, j) {
    return oe.current.useInsertionEffect(C, j);
  }, Oe.useLayoutEffect = function(C, j) {
    return oe.current.useLayoutEffect(C, j);
  }, Oe.useMemo = function(C, j) {
    return oe.current.useMemo(C, j);
  }, Oe.useReducer = function(C, j, se) {
    return oe.current.useReducer(C, j, se);
  }, Oe.useRef = function(C) {
    return oe.current.useRef(C);
  }, Oe.useState = function(C) {
    return oe.current.useState(C);
  }, Oe.useSyncExternalStore = function(C, j, se) {
    return oe.current.useSyncExternalStore(C, j, se);
  }, Oe.useTransition = function() {
    return oe.current.useTransition();
  }, Oe.version = "18.3.1", Oe;
}
var Gd;
function hu() {
  return Gd || (Gd = 1, Pl.exports = gp()), Pl.exports;
}
var Wd;
function jp() {
  if (Wd) return ir;
  Wd = 1;
  var i = hu(), s = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, d = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(h, k, x) {
    var v, y = {}, S = null, b = null;
    x !== void 0 && (S = "" + x), k.key !== void 0 && (S = "" + k.key), k.ref !== void 0 && (b = k.ref);
    for (v in k) c.call(k, v) && !f.hasOwnProperty(v) && (y[v] = k[v]);
    if (h && h.defaultProps) for (v in k = h.defaultProps, k) y[v] === void 0 && (y[v] = k[v]);
    return { $$typeof: s, type: h, key: S, ref: b, props: y, _owner: d.current };
  }
  return ir.Fragment = o, ir.jsx = p, ir.jsxs = p, ir;
}
var Qd;
function xp() {
  return Qd || (Qd = 1, Al.exports = jp()), Al.exports;
}
var a = xp(), A = hu(), ba = {}, Rl = { exports: {} }, Ht = {}, Ll = { exports: {} }, Ol = {};
var Yd;
function wp() {
  return Yd || (Yd = 1, (function(i) {
    function s(W, le) {
      var te = W.length;
      W.push(le);
      e: for (; 0 < te; ) {
        var C = te - 1 >>> 1, j = W[C];
        if (0 < d(j, le)) W[C] = le, W[te] = j, te = C;
        else break e;
      }
    }
    function o(W) {
      return W.length === 0 ? null : W[0];
    }
    function c(W) {
      if (W.length === 0) return null;
      var le = W[0], te = W.pop();
      if (te !== le) {
        W[0] = te;
        e: for (var C = 0, j = W.length, se = j >>> 1; C < se; ) {
          var fe = 2 * (C + 1) - 1, we = W[fe], G = fe + 1, U = W[G];
          if (0 > d(we, te)) G < j && 0 > d(U, we) ? (W[C] = U, W[G] = te, C = G) : (W[C] = we, W[fe] = te, C = fe);
          else if (G < j && 0 > d(U, te)) W[C] = U, W[G] = te, C = G;
          else break e;
        }
      }
      return le;
    }
    function d(W, le) {
      var te = W.sortIndex - le.sortIndex;
      return te !== 0 ? te : W.id - le.id;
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
    var k = [], x = [], v = 1, y = null, S = 3, b = !1, _ = !1, N = !1, w = typeof setTimeout == "function" ? setTimeout : null, I = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function K(W) {
      for (var le = o(x); le !== null; ) {
        if (le.callback === null) c(x);
        else if (le.startTime <= W) c(x), le.sortIndex = le.expirationTime, s(k, le);
        else break;
        le = o(x);
      }
    }
    function V(W) {
      if (N = !1, K(W), !_) if (o(k) !== null) _ = !0, ue(B);
      else {
        var le = o(x);
        le !== null && oe(V, le.startTime - W);
      }
    }
    function B(W, le) {
      _ = !1, N && (N = !1, I(T), T = -1), b = !0;
      var te = S;
      try {
        for (K(le), y = o(k); y !== null && (!(y.expirationTime > le) || W && !xe()); ) {
          var C = y.callback;
          if (typeof C == "function") {
            y.callback = null, S = y.priorityLevel;
            var j = C(y.expirationTime <= le);
            le = i.unstable_now(), typeof j == "function" ? y.callback = j : y === o(k) && c(k), K(le);
          } else c(k);
          y = o(k);
        }
        if (y !== null) var se = !0;
        else {
          var fe = o(x);
          fe !== null && oe(V, fe.startTime - le), se = !1;
        }
        return se;
      } finally {
        y = null, S = te, b = !1;
      }
    }
    var F = !1, O = null, T = -1, Y = 5, X = -1;
    function xe() {
      return !(i.unstable_now() - X < Y);
    }
    function Ee() {
      if (O !== null) {
        var W = i.unstable_now();
        X = W;
        var le = !0;
        try {
          le = O(!0, W);
        } finally {
          le ? Z() : (F = !1, O = null);
        }
      } else F = !1;
    }
    var Z;
    if (typeof D == "function") Z = function() {
      D(Ee);
    };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), H = ce.port2;
      ce.port1.onmessage = Ee, Z = function() {
        H.postMessage(null);
      };
    } else Z = function() {
      w(Ee, 0);
    };
    function ue(W) {
      O = W, F || (F = !0, Z());
    }
    function oe(W, le) {
      T = w(function() {
        W(i.unstable_now());
      }, le);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, i.unstable_continueExecution = function() {
      _ || b || (_ = !0, ue(B));
    }, i.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Y = 0 < W ? Math.floor(1e3 / W) : 5;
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
      var te = S;
      S = le;
      try {
        return W();
      } finally {
        S = te;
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
      var te = S;
      S = W;
      try {
        return le();
      } finally {
        S = te;
      }
    }, i.unstable_scheduleCallback = function(W, le, te) {
      var C = i.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? C + te : C) : te = C, W) {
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
      return j = te + j, W = { id: v++, callback: le, priorityLevel: W, startTime: te, expirationTime: j, sortIndex: -1 }, te > C ? (W.sortIndex = te, s(x, W), o(k) === null && W === o(x) && (N ? (I(T), T = -1) : N = !0, oe(V, te - C))) : (W.sortIndex = j, s(k, W), _ || b || (_ = !0, ue(B))), W;
    }, i.unstable_shouldYield = xe, i.unstable_wrapCallback = function(W) {
      var le = S;
      return function() {
        var te = S;
        S = le;
        try {
          return W.apply(this, arguments);
        } finally {
          S = te;
        }
      };
    };
  })(Ol)), Ol;
}
var Jd;
function Sp() {
  return Jd || (Jd = 1, Ll.exports = wp()), Ll.exports;
}
var Xd;
function Np() {
  if (Xd) return Ht;
  Xd = 1;
  var i = hu(), s = Sp();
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
  var h = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, x = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, y = {};
  function S(e) {
    return k.call(y, e) ? !0 : k.call(v, e) ? !1 : x.test(e) ? y[e] = !0 : (v[e] = !0, !1);
  }
  function b(e, t, n, r) {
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
    if (t === null || typeof t > "u" || b(e, t, n, r)) return !0;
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
  function N(e, t, n, r, l, u, m) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = m;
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
  function D(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      I,
      D
    );
    w[t] = new N(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(I, D);
    w[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(I, D);
    w[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    w[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), w.xlinkHref = new N("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    w[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function K(e, t, n, r) {
    var l = w.hasOwnProperty(t) ? w[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (_(t, n, l, r) && (n = null), r || l === null ? S(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var V = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, B = /* @__PURE__ */ Symbol.for("react.element"), F = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.fragment"), T = /* @__PURE__ */ Symbol.for("react.strict_mode"), Y = /* @__PURE__ */ Symbol.for("react.profiler"), X = /* @__PURE__ */ Symbol.for("react.provider"), xe = /* @__PURE__ */ Symbol.for("react.context"), Ee = /* @__PURE__ */ Symbol.for("react.forward_ref"), Z = /* @__PURE__ */ Symbol.for("react.suspense"), ce = /* @__PURE__ */ Symbol.for("react.suspense_list"), H = /* @__PURE__ */ Symbol.for("react.memo"), ue = /* @__PURE__ */ Symbol.for("react.lazy"), oe = /* @__PURE__ */ Symbol.for("react.offscreen"), W = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var te = Object.assign, C;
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
  var se = !1;
  function fe(e, t) {
    if (!e || se) return "";
    se = !0;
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
        } catch ($) {
          var r = $;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch ($) {
          r = $;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch ($) {
          r = $;
        }
        e();
      }
    } catch ($) {
      if ($ && r && typeof $.stack == "string") {
        for (var l = $.stack.split(`
`), u = r.stack.split(`
`), m = l.length - 1, g = u.length - 1; 1 <= m && 0 <= g && l[m] !== u[g]; ) g--;
        for (; 1 <= m && 0 <= g; m--, g--) if (l[m] !== u[g]) {
          if (m !== 1 || g !== 1)
            do
              if (m--, g--, 0 > g || l[m] !== u[g]) {
                var E = `
` + l[m].replace(" at new ", " at ");
                return e.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", e.displayName)), E;
              }
            while (1 <= m && 0 <= g);
          break;
        }
      }
    } finally {
      se = !1, Error.prepareStackTrace = n;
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
      case F:
        return "Portal";
      case Y:
        return "Profiler";
      case T:
        return "StrictMode";
      case Z:
        return "Suspense";
      case ce:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case xe:
        return (e.displayName || "Context") + ".Consumer";
      case X:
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
        return t === T ? "StrictMode" : "Mode";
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
  function ne(e) {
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
  function q(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ve(e) {
    var t = q(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, u = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(m) {
        r = "" + m, u.call(this, m);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(m) {
        r = "" + m;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function z(e) {
    e._valueTracker || (e._valueTracker = ve(e));
  }
  function ie(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = q(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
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
    return te({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Ne(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ne(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Se(e, t) {
    t = t.checked, t != null && K(e, "checked", t, !1);
  }
  function Re(e, t) {
    Se(e, t);
    var n = ne(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? He(e, t.type, n) : t.hasOwnProperty("defaultValue") && He(e, t.type, ne(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Xe(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function He(e, t, n) {
    (t !== "number" || ae(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var et = Array.isArray;
  function rt(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ne(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function gt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return te({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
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
    e._wrapperState = { initialValue: ne(n) };
  }
  function Ie(e, t) {
    var n = ne(t.value), r = ne(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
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
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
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
  var Rt = {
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
  Object.keys(Rt).forEach(function(e) {
    yn.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Rt[t] = Rt[e];
    });
  });
  function Ce(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Rt.hasOwnProperty(e) && Rt[e] ? ("" + t).trim() : t + "px";
  }
  function ln(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Ce(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var be = te({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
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
  function Le(e, t) {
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
  var un = null, Nt = null, Lt = null;
  function Tn(e) {
    if (e = Vs(e)) {
      if (typeof un != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Ur(t), un(e.stateNode, e.type, t));
    }
  }
  function cn(e) {
    Nt ? Lt ? Lt.push(e) : Lt = [e] : Nt = e;
  }
  function Mn() {
    if (Nt) {
      var e = Nt, t = Lt;
      if (Lt = Nt = null, Tn(e), t) for (e = 0; e < t.length; e++) Tn(t[e]);
    }
  }
  function gr(e, t) {
    return e(t);
  }
  function xs() {
  }
  var mi = !1;
  function Fi(e, t, n) {
    if (mi) return e(t, n);
    mi = !0;
    try {
      return gr(e, t, n);
    } finally {
      mi = !1, (Nt !== null || Lt !== null) && (xs(), Mn());
    }
  }
  function pi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Ur(n);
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
  var $e = !1;
  if (h) try {
    var Ye = {};
    Object.defineProperty(Ye, "passive", { get: function() {
      $e = !0;
    } }), window.addEventListener("test", Ye, Ye), window.removeEventListener("test", Ye, Ye);
  } catch {
    $e = !1;
  }
  function tt(e, t, n, r, l, u, m, g, E) {
    var $ = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, $);
    } catch (J) {
      this.onError(J);
    }
  }
  var dt = !1, Dt = null, dn = !1, zn = null, ws = { onError: function(e) {
    dt = !0, Dt = e;
  } };
  function Ss(e, t, n, r, l, u, m, g, E) {
    dt = !1, Dt = null, tt.apply(ws, arguments);
  }
  function jr(e, t, n, r, l, u, m, g, E) {
    if (Ss.apply(this, arguments), dt) {
      if (dt) {
        var $ = Dt;
        dt = !1, Dt = null;
      } else throw Error(o(198));
      dn || (dn = !0, zn = $);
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
  function Bn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Ii(e) {
    if (bn(e) !== e) throw Error(o(188));
  }
  function xr(e) {
    var t = e.alternate;
    if (!t) {
      if (t = bn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var u = l.alternate;
      if (u === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === u.child) {
        for (u = l.child; u; ) {
          if (u === n) return Ii(l), e;
          if (u === r) return Ii(l), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== r.return) n = l, r = u;
      else {
        for (var m = !1, g = l.child; g; ) {
          if (g === n) {
            m = !0, n = l, r = u;
            break;
          }
          if (g === r) {
            m = !0, r = l, n = u;
            break;
          }
          g = g.sibling;
        }
        if (!m) {
          for (g = u.child; g; ) {
            if (g === n) {
              m = !0, n = u, r = l;
              break;
            }
            if (g === r) {
              m = !0, r = u, n = l;
              break;
            }
            g = g.sibling;
          }
          if (!m) throw Error(o(189));
        }
      }
      if (n.alternate !== r) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function wr(e) {
    return e = xr(e), e !== null ? Sr(e) : null;
  }
  function Sr(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Sr(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Et = s.unstable_scheduleCallback, Nr = s.unstable_cancelCallback, Er = s.unstable_shouldYield, Ja = s.unstable_requestPaint, ot = s.unstable_now, Vn = s.unstable_getCurrentPriorityLevel, gn = s.unstable_ImmediatePriority, R = s.unstable_UserBlockingPriority, he = s.unstable_NormalPriority, Ke = s.unstable_LowPriority, vt = s.unstable_IdlePriority, Je = null, jt = null;
  function Kn(e) {
    if (jt && typeof jt.onCommitFiberRoot == "function") try {
      jt.onCommitFiberRoot(Je, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var ht = Math.clz32 ? Math.clz32 : $h, vi = Math.log, Di = Math.LN2;
  function $h(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (vi(e) / Di | 0) | 0;
  }
  var Cr = 64, Tr = 4194304;
  function Ns(e) {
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
  function Mr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, u = e.pingedLanes, m = n & 268435455;
    if (m !== 0) {
      var g = m & ~l;
      g !== 0 ? r = Ns(g) : (u &= m, u !== 0 && (r = Ns(u)));
    } else m = n & ~l, m !== 0 ? r = Ns(m) : u !== 0 && (r = Ns(u));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - ht(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Fh(e, t) {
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
  function Ih(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var m = 31 - ht(u), g = 1 << m, E = l[m];
      E === -1 ? ((g & n) === 0 || (g & r) !== 0) && (l[m] = Fh(g, t)) : E <= t && (e.expiredLanes |= g), u &= ~g;
    }
  }
  function Xa(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function wu() {
    var e = Cr;
    return Cr <<= 1, (Cr & 4194240) === 0 && (Cr = 64), e;
  }
  function Za(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Es(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ht(t), e[t] = n;
  }
  function Dh(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - ht(n), u = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~u;
    }
  }
  function qa(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - ht(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var We = 0;
  function Su(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Nu, eo, Eu, Cu, Tu, to = !1, br = [], Un = null, Hn = null, Gn = null, Cs = /* @__PURE__ */ new Map(), Ts = /* @__PURE__ */ new Map(), Wn = [], zh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Mu(e, t) {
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
        Cs.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ts.delete(t.pointerId);
    }
  }
  function Ms(e, t, n, r, l, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: u, targetContainers: [l] }, t !== null && (t = Vs(t), t !== null && eo(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Bh(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Un = Ms(Un, e, t, n, r, l), !0;
      case "dragenter":
        return Hn = Ms(Hn, e, t, n, r, l), !0;
      case "mouseover":
        return Gn = Ms(Gn, e, t, n, r, l), !0;
      case "pointerover":
        var u = l.pointerId;
        return Cs.set(u, Ms(Cs.get(u) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return u = l.pointerId, Ts.set(u, Ms(Ts.get(u) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function bu(e) {
    var t = ki(e.target);
    if (t !== null) {
      var n = bn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Bn(n), t !== null) {
            e.blockedOn = t, Tu(e.priority, function() {
              Eu(n);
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
  function _r(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = io(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Ge = r, n.target.dispatchEvent(r), Ge = null;
      } else return t = Vs(n), t !== null && eo(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function _u(e, t, n) {
    _r(e) && n.delete(t);
  }
  function Vh() {
    to = !1, Un !== null && _r(Un) && (Un = null), Hn !== null && _r(Hn) && (Hn = null), Gn !== null && _r(Gn) && (Gn = null), Cs.forEach(_u), Ts.forEach(_u);
  }
  function bs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, to || (to = !0, s.unstable_scheduleCallback(s.unstable_NormalPriority, Vh)));
  }
  function _s(e) {
    function t(l) {
      return bs(l, e);
    }
    if (0 < br.length) {
      bs(br[0], e);
      for (var n = 1; n < br.length; n++) {
        var r = br[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Un !== null && bs(Un, e), Hn !== null && bs(Hn, e), Gn !== null && bs(Gn, e), Cs.forEach(t), Ts.forEach(t), n = 0; n < Wn.length; n++) r = Wn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Wn.length && (n = Wn[0], n.blockedOn === null); ) bu(n), n.blockedOn === null && Wn.shift();
  }
  var zi = V.ReactCurrentBatchConfig, Ar = !0;
  function Kh(e, t, n, r) {
    var l = We, u = zi.transition;
    zi.transition = null;
    try {
      We = 1, no(e, t, n, r);
    } finally {
      We = l, zi.transition = u;
    }
  }
  function Uh(e, t, n, r) {
    var l = We, u = zi.transition;
    zi.transition = null;
    try {
      We = 4, no(e, t, n, r);
    } finally {
      We = l, zi.transition = u;
    }
  }
  function no(e, t, n, r) {
    if (Ar) {
      var l = io(e, t, n, r);
      if (l === null) xo(e, t, r, Pr, n), Mu(e, r);
      else if (Bh(l, e, t, n, r)) r.stopPropagation();
      else if (Mu(e, r), t & 4 && -1 < zh.indexOf(e)) {
        for (; l !== null; ) {
          var u = Vs(l);
          if (u !== null && Nu(u), u = io(e, t, n, r), u === null && xo(e, t, r, Pr, n), u === l) break;
          l = u;
        }
        l !== null && r.stopPropagation();
      } else xo(e, t, r, null, n);
    }
  }
  var Pr = null;
  function io(e, t, n, r) {
    if (Pr = null, e = at(r), e = ki(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Bn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Pr = e, null;
  }
  function Au(e) {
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
          case gn:
            return 1;
          case R:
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
  var Qn = null, so = null, Rr = null;
  function Pu() {
    if (Rr) return Rr;
    var e, t = so, n = t.length, r, l = "value" in Qn ? Qn.value : Qn.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var m = n - e;
    for (r = 1; r <= m && t[n - r] === l[u - r]; r++) ;
    return Rr = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Lr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Or() {
    return !0;
  }
  function Ru() {
    return !1;
  }
  function Wt(e) {
    function t(n, r, l, u, m) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = u, this.target = m, this.currentTarget = null;
      for (var g in e) e.hasOwnProperty(g) && (n = e[g], this[g] = n ? n(u) : u[g]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Or : Ru, this.isPropagationStopped = Ru, this;
    }
    return te(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Or);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Or);
    }, persist: function() {
    }, isPersistent: Or }), t;
  }
  var Bi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ro = Wt(Bi), As = te({}, Bi, { view: 0, detail: 0 }), Hh = Wt(As), ao, oo, Ps, $r = te({}, As, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: uo, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Ps && (Ps && e.type === "mousemove" ? (ao = e.screenX - Ps.screenX, oo = e.screenY - Ps.screenY) : oo = ao = 0, Ps = e), ao);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : oo;
  } }), Lu = Wt($r), Gh = te({}, $r, { dataTransfer: 0 }), Wh = Wt(Gh), Qh = te({}, As, { relatedTarget: 0 }), lo = Wt(Qh), Yh = te({}, Bi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Jh = Wt(Yh), Xh = te({}, Bi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Zh = Wt(Xh), qh = te({}, Bi, { data: 0 }), Ou = Wt(qh), em = {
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
  }, tm = {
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
  }, nm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function im(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = nm[e]) ? !!t[e] : !1;
  }
  function uo() {
    return im;
  }
  var sm = te({}, As, { key: function(e) {
    if (e.key) {
      var t = em[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Lr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? tm[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: uo, charCode: function(e) {
    return e.type === "keypress" ? Lr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Lr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), rm = Wt(sm), am = te({}, $r, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), $u = Wt(am), om = te({}, As, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: uo }), lm = Wt(om), um = te({}, Bi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), cm = Wt(um), dm = te({}, $r, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fm = Wt(dm), hm = [9, 13, 27, 32], co = h && "CompositionEvent" in window, Rs = null;
  h && "documentMode" in document && (Rs = document.documentMode);
  var mm = h && "TextEvent" in window && !Rs, Fu = h && (!co || Rs && 8 < Rs && 11 >= Rs), Iu = " ", Du = !1;
  function zu(e, t) {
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
  function Bu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Vi = !1;
  function pm(e, t) {
    switch (e) {
      case "compositionend":
        return Bu(t);
      case "keypress":
        return t.which !== 32 ? null : (Du = !0, Iu);
      case "textInput":
        return e = t.data, e === Iu && Du ? null : e;
      default:
        return null;
    }
  }
  function vm(e, t) {
    if (Vi) return e === "compositionend" || !co && zu(e, t) ? (e = Pu(), Rr = so = Qn = null, Vi = !1, e) : null;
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
  var km = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Vu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!km[e.type] : t === "textarea";
  }
  function Ku(e, t, n, r) {
    cn(r), t = Br(t, "onChange"), 0 < t.length && (n = new ro("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Ls = null, Os = null;
  function ym(e) {
    oc(e, 0);
  }
  function Fr(e) {
    var t = Wi(e);
    if (ie(t)) return e;
  }
  function gm(e, t) {
    if (e === "change") return t;
  }
  var Uu = !1;
  if (h) {
    var fo;
    if (h) {
      var ho = "oninput" in document;
      if (!ho) {
        var Hu = document.createElement("div");
        Hu.setAttribute("oninput", "return;"), ho = typeof Hu.oninput == "function";
      }
      fo = ho;
    } else fo = !1;
    Uu = fo && (!document.documentMode || 9 < document.documentMode);
  }
  function Gu() {
    Ls && (Ls.detachEvent("onpropertychange", Wu), Os = Ls = null);
  }
  function Wu(e) {
    if (e.propertyName === "value" && Fr(Os)) {
      var t = [];
      Ku(t, Os, e, at(e)), Fi(ym, t);
    }
  }
  function jm(e, t, n) {
    e === "focusin" ? (Gu(), Ls = t, Os = n, Ls.attachEvent("onpropertychange", Wu)) : e === "focusout" && Gu();
  }
  function xm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Fr(Os);
  }
  function wm(e, t) {
    if (e === "click") return Fr(t);
  }
  function Sm(e, t) {
    if (e === "input" || e === "change") return Fr(t);
  }
  function Nm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var fn = typeof Object.is == "function" ? Object.is : Nm;
  function $s(e, t) {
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
  function Qu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Yu(e, t) {
    var n = Qu(e);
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
      n = Qu(n);
    }
  }
  function Ju(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ju(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Xu() {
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
  function Em(e) {
    var t = Xu(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ju(n.ownerDocument.documentElement, n)) {
      if (r !== null && mo(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, u = Math.min(r.start, l);
          r = r.end === void 0 ? u : Math.min(r.end, l), !e.extend && u > r && (l = r, r = u, u = l), l = Yu(n, u);
          var m = Yu(
            n,
            r
          );
          l && m && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== m.node || e.focusOffset !== m.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), u > r ? (e.addRange(t), e.extend(m.node, m.offset)) : (t.setEnd(m.node, m.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Cm = h && "documentMode" in document && 11 >= document.documentMode, Ki = null, po = null, Fs = null, vo = !1;
  function Zu(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    vo || Ki == null || Ki !== ae(r) || (r = Ki, "selectionStart" in r && mo(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Fs && $s(Fs, r) || (Fs = r, r = Br(po, "onSelect"), 0 < r.length && (t = new ro("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Ki)));
  }
  function Ir(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ui = { animationend: Ir("Animation", "AnimationEnd"), animationiteration: Ir("Animation", "AnimationIteration"), animationstart: Ir("Animation", "AnimationStart"), transitionend: Ir("Transition", "TransitionEnd") }, ko = {}, qu = {};
  h && (qu = document.createElement("div").style, "AnimationEvent" in window || (delete Ui.animationend.animation, delete Ui.animationiteration.animation, delete Ui.animationstart.animation), "TransitionEvent" in window || delete Ui.transitionend.transition);
  function Dr(e) {
    if (ko[e]) return ko[e];
    if (!Ui[e]) return e;
    var t = Ui[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in qu) return ko[e] = t[n];
    return e;
  }
  var ec = Dr("animationend"), tc = Dr("animationiteration"), nc = Dr("animationstart"), ic = Dr("transitionend"), sc = /* @__PURE__ */ new Map(), rc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Yn(e, t) {
    sc.set(e, t), f(t, [e]);
  }
  for (var yo = 0; yo < rc.length; yo++) {
    var go = rc[yo], Tm = go.toLowerCase(), Mm = go[0].toUpperCase() + go.slice(1);
    Yn(Tm, "on" + Mm);
  }
  Yn(ec, "onAnimationEnd"), Yn(tc, "onAnimationIteration"), Yn(nc, "onAnimationStart"), Yn("dblclick", "onDoubleClick"), Yn("focusin", "onFocus"), Yn("focusout", "onBlur"), Yn(ic, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Is = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), bm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Is));
  function ac(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, jr(r, t, void 0, e), e.currentTarget = null;
  }
  function oc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var u = void 0;
        if (t) for (var m = r.length - 1; 0 <= m; m--) {
          var g = r[m], E = g.instance, $ = g.currentTarget;
          if (g = g.listener, E !== u && l.isPropagationStopped()) break e;
          ac(l, g, $), u = E;
        }
        else for (m = 0; m < r.length; m++) {
          if (g = r[m], E = g.instance, $ = g.currentTarget, g = g.listener, E !== u && l.isPropagationStopped()) break e;
          ac(l, g, $), u = E;
        }
      }
    }
    if (dn) throw e = zn, dn = !1, zn = null, e;
  }
  function nt(e, t) {
    var n = t[To];
    n === void 0 && (n = t[To] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (lc(t, e, 2, !1), n.add(r));
  }
  function jo(e, t, n) {
    var r = 0;
    t && (r |= 4), lc(n, e, r, t);
  }
  var zr = "_reactListening" + Math.random().toString(36).slice(2);
  function Ds(e) {
    if (!e[zr]) {
      e[zr] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (bm.has(n) || jo(n, !1, e), jo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[zr] || (t[zr] = !0, jo("selectionchange", !1, t));
    }
  }
  function lc(e, t, n, r) {
    switch (Au(t)) {
      case 1:
        var l = Kh;
        break;
      case 4:
        l = Uh;
        break;
      default:
        l = no;
    }
    n = l.bind(null, t, n, e), l = void 0, !$e || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function xo(e, t, n, r, l) {
    var u = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var m = r.tag;
      if (m === 3 || m === 4) {
        var g = r.stateNode.containerInfo;
        if (g === l || g.nodeType === 8 && g.parentNode === l) break;
        if (m === 4) for (m = r.return; m !== null; ) {
          var E = m.tag;
          if ((E === 3 || E === 4) && (E = m.stateNode.containerInfo, E === l || E.nodeType === 8 && E.parentNode === l)) return;
          m = m.return;
        }
        for (; g !== null; ) {
          if (m = ki(g), m === null) return;
          if (E = m.tag, E === 5 || E === 6) {
            r = u = m;
            continue e;
          }
          g = g.parentNode;
        }
      }
      r = r.return;
    }
    Fi(function() {
      var $ = u, J = at(n), ee = [];
      e: {
        var Q = sc.get(e);
        if (Q !== void 0) {
          var me = ro, ke = e;
          switch (e) {
            case "keypress":
              if (Lr(n) === 0) break e;
            case "keydown":
            case "keyup":
              me = rm;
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
              me = Wh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              me = lm;
              break;
            case ec:
            case tc:
            case nc:
              me = Jh;
              break;
            case ic:
              me = cm;
              break;
            case "scroll":
              me = Hh;
              break;
            case "wheel":
              me = fm;
              break;
            case "copy":
            case "cut":
            case "paste":
              me = Zh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              me = $u;
          }
          var ge = (t & 4) !== 0, ft = !ge && e === "scroll", P = ge ? Q !== null ? Q + "Capture" : null : Q;
          ge = [];
          for (var M = $, L; M !== null; ) {
            L = M;
            var re = L.stateNode;
            if (L.tag === 5 && re !== null && (L = re, P !== null && (re = pi(M, P), re != null && ge.push(zs(M, re, L)))), ft) break;
            M = M.return;
          }
          0 < ge.length && (Q = new me(Q, ke, null, n, J), ee.push({ event: Q, listeners: ge }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Q = e === "mouseover" || e === "pointerover", me = e === "mouseout" || e === "pointerout", Q && n !== Ge && (ke = n.relatedTarget || n.fromElement) && (ki(ke) || ke[_n])) break e;
          if ((me || Q) && (Q = J.window === J ? J : (Q = J.ownerDocument) ? Q.defaultView || Q.parentWindow : window, me ? (ke = n.relatedTarget || n.toElement, me = $, ke = ke ? ki(ke) : null, ke !== null && (ft = bn(ke), ke !== ft || ke.tag !== 5 && ke.tag !== 6) && (ke = null)) : (me = null, ke = $), me !== ke)) {
            if (ge = Lu, re = "onMouseLeave", P = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (ge = $u, re = "onPointerLeave", P = "onPointerEnter", M = "pointer"), ft = me == null ? Q : Wi(me), L = ke == null ? Q : Wi(ke), Q = new ge(re, M + "leave", me, n, J), Q.target = ft, Q.relatedTarget = L, re = null, ki(J) === $ && (ge = new ge(P, M + "enter", ke, n, J), ge.target = L, ge.relatedTarget = ft, re = ge), ft = re, me && ke) t: {
              for (ge = me, P = ke, M = 0, L = ge; L; L = Hi(L)) M++;
              for (L = 0, re = P; re; re = Hi(re)) L++;
              for (; 0 < M - L; ) ge = Hi(ge), M--;
              for (; 0 < L - M; ) P = Hi(P), L--;
              for (; M--; ) {
                if (ge === P || P !== null && ge === P.alternate) break t;
                ge = Hi(ge), P = Hi(P);
              }
              ge = null;
            }
            else ge = null;
            me !== null && uc(ee, Q, me, ge, !1), ke !== null && ft !== null && uc(ee, ft, ke, ge, !0);
          }
        }
        e: {
          if (Q = $ ? Wi($) : window, me = Q.nodeName && Q.nodeName.toLowerCase(), me === "select" || me === "input" && Q.type === "file") var je = gm;
          else if (Vu(Q)) if (Uu) je = Sm;
          else {
            je = xm;
            var Te = jm;
          }
          else (me = Q.nodeName) && me.toLowerCase() === "input" && (Q.type === "checkbox" || Q.type === "radio") && (je = wm);
          if (je && (je = je(e, $))) {
            Ku(ee, je, n, J);
            break e;
          }
          Te && Te(e, Q, $), e === "focusout" && (Te = Q._wrapperState) && Te.controlled && Q.type === "number" && He(Q, "number", Q.value);
        }
        switch (Te = $ ? Wi($) : window, e) {
          case "focusin":
            (Vu(Te) || Te.contentEditable === "true") && (Ki = Te, po = $, Fs = null);
            break;
          case "focusout":
            Fs = po = Ki = null;
            break;
          case "mousedown":
            vo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vo = !1, Zu(ee, n, J);
            break;
          case "selectionchange":
            if (Cm) break;
          case "keydown":
          case "keyup":
            Zu(ee, n, J);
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
        else Vi ? zu(e, n) && (Ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (Fu && n.locale !== "ko" && (Vi || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && Vi && (Me = Pu()) : (Qn = J, so = "value" in Qn ? Qn.value : Qn.textContent, Vi = !0)), Te = Br($, Ae), 0 < Te.length && (Ae = new Ou(Ae, e, null, n, J), ee.push({ event: Ae, listeners: Te }), Me ? Ae.data = Me : (Me = Bu(n), Me !== null && (Ae.data = Me)))), (Me = mm ? pm(e, n) : vm(e, n)) && ($ = Br($, "onBeforeInput"), 0 < $.length && (J = new Ou("onBeforeInput", "beforeinput", null, n, J), ee.push({ event: J, listeners: $ }), J.data = Me));
      }
      oc(ee, t);
    });
  }
  function zs(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Br(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, u = l.stateNode;
      l.tag === 5 && u !== null && (l = u, u = pi(e, n), u != null && r.unshift(zs(e, u, l)), u = pi(e, t), u != null && r.push(zs(e, u, l))), e = e.return;
    }
    return r;
  }
  function Hi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function uc(e, t, n, r, l) {
    for (var u = t._reactName, m = []; n !== null && n !== r; ) {
      var g = n, E = g.alternate, $ = g.stateNode;
      if (E !== null && E === r) break;
      g.tag === 5 && $ !== null && (g = $, l ? (E = pi(n, u), E != null && m.unshift(zs(n, E, g))) : l || (E = pi(n, u), E != null && m.push(zs(n, E, g)))), n = n.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var _m = /\r\n?/g, Am = /\u0000|\uFFFD/g;
  function cc(e) {
    return (typeof e == "string" ? e : "" + e).replace(_m, `
`).replace(Am, "");
  }
  function Vr(e, t, n) {
    if (t = cc(t), cc(e) !== t && n) throw Error(o(425));
  }
  function Kr() {
  }
  var wo = null, So = null;
  function No(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Eo = typeof setTimeout == "function" ? setTimeout : void 0, Pm = typeof clearTimeout == "function" ? clearTimeout : void 0, dc = typeof Promise == "function" ? Promise : void 0, Rm = typeof queueMicrotask == "function" ? queueMicrotask : typeof dc < "u" ? function(e) {
    return dc.resolve(null).then(e).catch(Lm);
  } : Eo;
  function Lm(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Co(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), _s(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    _s(t);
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
  function fc(e) {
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
  var Gi = Math.random().toString(36).slice(2), jn = "__reactFiber$" + Gi, Bs = "__reactProps$" + Gi, _n = "__reactContainer$" + Gi, To = "__reactEvents$" + Gi, Om = "__reactListeners$" + Gi, $m = "__reactHandles$" + Gi;
  function ki(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fc(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = fc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Vs(e) {
    return e = e[jn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Wi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ur(e) {
    return e[Bs] || null;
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
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, u;
    for (u in n) l[u] = t[u];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Bt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Hr() {
    it(zt), it(bt);
  }
  function hc(e, t, n) {
    if (bt.current !== Zn) throw Error(o(168));
    qe(bt, t), qe(zt, n);
  }
  function mc(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(o(108, U(e) || "Unknown", l));
    return te({}, n, r);
  }
  function Gr(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Zn, yi = bt.current, qe(bt, e), qe(zt, zt.current), !0;
  }
  function pc(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = mc(e, t, yi), r.__reactInternalMemoizedMergedChildContext = e, it(zt), it(bt), qe(bt, e)) : it(zt), qe(zt, n);
  }
  var An = null, Wr = !1, bo = !1;
  function vc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function Fm(e) {
    Wr = !0, vc(e);
  }
  function qn() {
    if (!bo && An !== null) {
      bo = !0;
      var e = 0, t = We;
      try {
        var n = An;
        for (We = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        An = null, Wr = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), Et(gn, qn), l;
      } finally {
        We = t, bo = !1;
      }
    }
    return null;
  }
  var Ji = [], Xi = 0, Qr = null, Yr = 0, en = [], tn = 0, gi = null, Pn = 1, Rn = "";
  function ji(e, t) {
    Ji[Xi++] = Yr, Ji[Xi++] = Qr, Qr = e, Yr = t;
  }
  function kc(e, t, n) {
    en[tn++] = Pn, en[tn++] = Rn, en[tn++] = gi, gi = e;
    var r = Pn;
    e = Rn;
    var l = 32 - ht(r) - 1;
    r &= ~(1 << l), n += 1;
    var u = 32 - ht(t) + l;
    if (30 < u) {
      var m = l - l % 5;
      u = (r & (1 << m) - 1).toString(32), r >>= m, l -= m, Pn = 1 << 32 - ht(t) + l | n << l | r, Rn = u + e;
    } else Pn = 1 << u | n << l | r, Rn = e;
  }
  function _o(e) {
    e.return !== null && (ji(e, 1), kc(e, 1, 0));
  }
  function Ao(e) {
    for (; e === Qr; ) Qr = Ji[--Xi], Ji[Xi] = null, Yr = Ji[--Xi], Ji[Xi] = null;
    for (; e === gi; ) gi = en[--tn], en[tn] = null, Rn = en[--tn], en[tn] = null, Pn = en[--tn], en[tn] = null;
  }
  var Qt = null, Yt = null, st = !1, hn = null;
  function yc(e, t) {
    var n = an(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function gc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = Jn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = gi !== null ? { id: Pn, overflow: Rn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = an(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Qt = e, Yt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Po(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Ro(e) {
    if (st) {
      var t = Yt;
      if (t) {
        var n = t;
        if (!gc(e, t)) {
          if (Po(e)) throw Error(o(418));
          t = Jn(n.nextSibling);
          var r = Qt;
          t && gc(e, t) ? yc(r, n) : (e.flags = e.flags & -4097 | 2, st = !1, Qt = e);
        }
      } else {
        if (Po(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, st = !1, Qt = e;
      }
    }
  }
  function jc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Qt = e;
  }
  function Jr(e) {
    if (e !== Qt) return !1;
    if (!st) return jc(e), st = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !No(e.type, e.memoizedProps)), t && (t = Yt)) {
      if (Po(e)) throw xc(), Error(o(418));
      for (; t; ) yc(e, t), t = Jn(t.nextSibling);
    }
    if (jc(e), e.tag === 13) {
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
  function xc() {
    for (var e = Yt; e; ) e = Jn(e.nextSibling);
  }
  function Zi() {
    Yt = Qt = null, st = !1;
  }
  function Lo(e) {
    hn === null ? hn = [e] : hn.push(e);
  }
  var Im = V.ReactCurrentBatchConfig;
  function Ks(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(o(147, e));
        var l = r, u = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === u ? t.ref : (t = function(m) {
          var g = l.refs;
          m === null ? delete g[u] : g[u] = m;
        }, t._stringRef = u, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Xr(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function wc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Sc(e) {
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
      return P = oi(P, M), P.index = 0, P.sibling = null, P;
    }
    function u(P, M, L) {
      return P.index = L, e ? (L = P.alternate, L !== null ? (L = L.index, L < M ? (P.flags |= 2, M) : L) : (P.flags |= 2, M)) : (P.flags |= 1048576, M);
    }
    function m(P) {
      return e && P.alternate === null && (P.flags |= 2), P;
    }
    function g(P, M, L, re) {
      return M === null || M.tag !== 6 ? (M = El(L, P.mode, re), M.return = P, M) : (M = l(M, L), M.return = P, M);
    }
    function E(P, M, L, re) {
      var je = L.type;
      return je === O ? J(P, M, L.props.children, re, L.key) : M !== null && (M.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && wc(je) === M.type) ? (re = l(M, L.props), re.ref = Ks(P, M, L), re.return = P, re) : (re = xa(L.type, L.key, L.props, null, P.mode, re), re.ref = Ks(P, M, L), re.return = P, re);
    }
    function $(P, M, L, re) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== L.containerInfo || M.stateNode.implementation !== L.implementation ? (M = Cl(L, P.mode, re), M.return = P, M) : (M = l(M, L.children || []), M.return = P, M);
    }
    function J(P, M, L, re, je) {
      return M === null || M.tag !== 7 ? (M = Mi(L, P.mode, re, je), M.return = P, M) : (M = l(M, L), M.return = P, M);
    }
    function ee(P, M, L) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = El("" + M, P.mode, L), M.return = P, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case B:
            return L = xa(M.type, M.key, M.props, null, P.mode, L), L.ref = Ks(P, null, M), L.return = P, L;
          case F:
            return M = Cl(M, P.mode, L), M.return = P, M;
          case ue:
            var re = M._init;
            return ee(P, re(M._payload), L);
        }
        if (et(M) || le(M)) return M = Mi(M, P.mode, L, null), M.return = P, M;
        Xr(P, M);
      }
      return null;
    }
    function Q(P, M, L, re) {
      var je = M !== null ? M.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number") return je !== null ? null : g(P, M, "" + L, re);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case B:
            return L.key === je ? E(P, M, L, re) : null;
          case F:
            return L.key === je ? $(P, M, L, re) : null;
          case ue:
            return je = L._init, Q(
              P,
              M,
              je(L._payload),
              re
            );
        }
        if (et(L) || le(L)) return je !== null ? null : J(P, M, L, re, null);
        Xr(P, L);
      }
      return null;
    }
    function me(P, M, L, re, je) {
      if (typeof re == "string" && re !== "" || typeof re == "number") return P = P.get(L) || null, g(M, P, "" + re, je);
      if (typeof re == "object" && re !== null) {
        switch (re.$$typeof) {
          case B:
            return P = P.get(re.key === null ? L : re.key) || null, E(M, P, re, je);
          case F:
            return P = P.get(re.key === null ? L : re.key) || null, $(M, P, re, je);
          case ue:
            var Te = re._init;
            return me(P, M, L, Te(re._payload), je);
        }
        if (et(re) || le(re)) return P = P.get(L) || null, J(M, P, re, je, null);
        Xr(M, re);
      }
      return null;
    }
    function ke(P, M, L, re) {
      for (var je = null, Te = null, Me = M, Ae = M = 0, St = null; Me !== null && Ae < L.length; Ae++) {
        Me.index > Ae ? (St = Me, Me = null) : St = Me.sibling;
        var Ve = Q(P, Me, L[Ae], re);
        if (Ve === null) {
          Me === null && (Me = St);
          break;
        }
        e && Me && Ve.alternate === null && t(P, Me), M = u(Ve, M, Ae), Te === null ? je = Ve : Te.sibling = Ve, Te = Ve, Me = St;
      }
      if (Ae === L.length) return n(P, Me), st && ji(P, Ae), je;
      if (Me === null) {
        for (; Ae < L.length; Ae++) Me = ee(P, L[Ae], re), Me !== null && (M = u(Me, M, Ae), Te === null ? je = Me : Te.sibling = Me, Te = Me);
        return st && ji(P, Ae), je;
      }
      for (Me = r(P, Me); Ae < L.length; Ae++) St = me(Me, P, Ae, L[Ae], re), St !== null && (e && St.alternate !== null && Me.delete(St.key === null ? Ae : St.key), M = u(St, M, Ae), Te === null ? je = St : Te.sibling = St, Te = St);
      return e && Me.forEach(function(li) {
        return t(P, li);
      }), st && ji(P, Ae), je;
    }
    function ge(P, M, L, re) {
      var je = le(L);
      if (typeof je != "function") throw Error(o(150));
      if (L = je.call(L), L == null) throw Error(o(151));
      for (var Te = je = null, Me = M, Ae = M = 0, St = null, Ve = L.next(); Me !== null && !Ve.done; Ae++, Ve = L.next()) {
        Me.index > Ae ? (St = Me, Me = null) : St = Me.sibling;
        var li = Q(P, Me, Ve.value, re);
        if (li === null) {
          Me === null && (Me = St);
          break;
        }
        e && Me && li.alternate === null && t(P, Me), M = u(li, M, Ae), Te === null ? je = li : Te.sibling = li, Te = li, Me = St;
      }
      if (Ve.done) return n(
        P,
        Me
      ), st && ji(P, Ae), je;
      if (Me === null) {
        for (; !Ve.done; Ae++, Ve = L.next()) Ve = ee(P, Ve.value, re), Ve !== null && (M = u(Ve, M, Ae), Te === null ? je = Ve : Te.sibling = Ve, Te = Ve);
        return st && ji(P, Ae), je;
      }
      for (Me = r(P, Me); !Ve.done; Ae++, Ve = L.next()) Ve = me(Me, P, Ae, Ve.value, re), Ve !== null && (e && Ve.alternate !== null && Me.delete(Ve.key === null ? Ae : Ve.key), M = u(Ve, M, Ae), Te === null ? je = Ve : Te.sibling = Ve, Te = Ve);
      return e && Me.forEach(function(kp) {
        return t(P, kp);
      }), st && ji(P, Ae), je;
    }
    function ft(P, M, L, re) {
      if (typeof L == "object" && L !== null && L.type === O && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case B:
            e: {
              for (var je = L.key, Te = M; Te !== null; ) {
                if (Te.key === je) {
                  if (je = L.type, je === O) {
                    if (Te.tag === 7) {
                      n(P, Te.sibling), M = l(Te, L.props.children), M.return = P, P = M;
                      break e;
                    }
                  } else if (Te.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && wc(je) === Te.type) {
                    n(P, Te.sibling), M = l(Te, L.props), M.ref = Ks(P, Te, L), M.return = P, P = M;
                    break e;
                  }
                  n(P, Te);
                  break;
                } else t(P, Te);
                Te = Te.sibling;
              }
              L.type === O ? (M = Mi(L.props.children, P.mode, re, L.key), M.return = P, P = M) : (re = xa(L.type, L.key, L.props, null, P.mode, re), re.ref = Ks(P, M, L), re.return = P, P = re);
            }
            return m(P);
          case F:
            e: {
              for (Te = L.key; M !== null; ) {
                if (M.key === Te) if (M.tag === 4 && M.stateNode.containerInfo === L.containerInfo && M.stateNode.implementation === L.implementation) {
                  n(P, M.sibling), M = l(M, L.children || []), M.return = P, P = M;
                  break e;
                } else {
                  n(P, M);
                  break;
                }
                else t(P, M);
                M = M.sibling;
              }
              M = Cl(L, P.mode, re), M.return = P, P = M;
            }
            return m(P);
          case ue:
            return Te = L._init, ft(P, M, Te(L._payload), re);
        }
        if (et(L)) return ke(P, M, L, re);
        if (le(L)) return ge(P, M, L, re);
        Xr(P, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" ? (L = "" + L, M !== null && M.tag === 6 ? (n(P, M.sibling), M = l(M, L), M.return = P, P = M) : (n(P, M), M = El(L, P.mode, re), M.return = P, P = M), m(P)) : n(P, M);
    }
    return ft;
  }
  var qi = Sc(!0), Nc = Sc(!1), Zr = Xn(null), qr = null, es = null, Oo = null;
  function $o() {
    Oo = es = qr = null;
  }
  function Fo(e) {
    var t = Zr.current;
    it(Zr), e._currentValue = t;
  }
  function Io(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ts(e, t) {
    qr = e, Oo = es = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Vt = !0), e.firstContext = null);
  }
  function nn(e) {
    var t = e._currentValue;
    if (Oo !== e) if (e = { context: e, memoizedValue: t, next: null }, es === null) {
      if (qr === null) throw Error(o(308));
      es = e, qr.dependencies = { lanes: 0, firstContext: e };
    } else es = es.next = e;
    return t;
  }
  var xi = null;
  function Do(e) {
    xi === null ? xi = [e] : xi.push(e);
  }
  function Ec(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Do(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ln(e, r);
  }
  function Ln(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ei = !1;
  function zo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Cc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ti(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ze & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ln(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Do(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ln(e, n);
  }
  function ea(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, qa(e, n);
    }
  }
  function Tc(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var m = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          u === null ? l = u = m : u = u.next = m, n = n.next;
        } while (n !== null);
        u === null ? l = u = t : u = u.next = t;
      } else l = u = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: u, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function ta(e, t, n, r) {
    var l = e.updateQueue;
    ei = !1;
    var u = l.firstBaseUpdate, m = l.lastBaseUpdate, g = l.shared.pending;
    if (g !== null) {
      l.shared.pending = null;
      var E = g, $ = E.next;
      E.next = null, m === null ? u = $ : m.next = $, m = E;
      var J = e.alternate;
      J !== null && (J = J.updateQueue, g = J.lastBaseUpdate, g !== m && (g === null ? J.firstBaseUpdate = $ : g.next = $, J.lastBaseUpdate = E));
    }
    if (u !== null) {
      var ee = l.baseState;
      m = 0, J = $ = E = null, g = u;
      do {
        var Q = g.lane, me = g.eventTime;
        if ((r & Q) === Q) {
          J !== null && (J = J.next = {
            eventTime: me,
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          });
          e: {
            var ke = e, ge = g;
            switch (Q = t, me = n, ge.tag) {
              case 1:
                if (ke = ge.payload, typeof ke == "function") {
                  ee = ke.call(me, ee, Q);
                  break e;
                }
                ee = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = ge.payload, Q = typeof ke == "function" ? ke.call(me, ee, Q) : ke, Q == null) break e;
                ee = te({}, ee, Q);
                break e;
              case 2:
                ei = !0;
            }
          }
          g.callback !== null && g.lane !== 0 && (e.flags |= 64, Q = l.effects, Q === null ? l.effects = [g] : Q.push(g));
        } else me = { eventTime: me, lane: Q, tag: g.tag, payload: g.payload, callback: g.callback, next: null }, J === null ? ($ = J = me, E = ee) : J = J.next = me, m |= Q;
        if (g = g.next, g === null) {
          if (g = l.shared.pending, g === null) break;
          Q = g, g = Q.next, Q.next = null, l.lastBaseUpdate = Q, l.shared.pending = null;
        }
      } while (!0);
      if (J === null && (E = ee), l.baseState = E, l.firstBaseUpdate = $, l.lastBaseUpdate = J, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          m |= l.lane, l = l.next;
        while (l !== t);
      } else u === null && (l.shared.lanes = 0);
      Ni |= m, e.lanes = m, e.memoizedState = ee;
    }
  }
  function Mc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(o(191, l));
        l.call(r);
      }
    }
  }
  var Us = {}, xn = Xn(Us), Hs = Xn(Us), Gs = Xn(Us);
  function wi(e) {
    if (e === Us) throw Error(o(174));
    return e;
  }
  function Bo(e, t) {
    switch (qe(Gs, t), qe(Hs, e), qe(xn, Us), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Zt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Zt(t, e);
    }
    it(xn), qe(xn, t);
  }
  function ns() {
    it(xn), it(Hs), it(Gs);
  }
  function bc(e) {
    wi(Gs.current);
    var t = wi(xn.current), n = Zt(t, e.type);
    t !== n && (qe(Hs, e), qe(xn, n));
  }
  function Vo(e) {
    Hs.current === e && (it(xn), it(Hs));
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
  var ia = V.ReactCurrentDispatcher, Ho = V.ReactCurrentBatchConfig, Si = 0, ut = null, kt = null, xt = null, sa = !1, Ws = !1, Qs = 0, Dm = 0;
  function _t() {
    throw Error(o(321));
  }
  function Go(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
    return !0;
  }
  function Wo(e, t, n, r, l, u) {
    if (Si = u, ut = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ia.current = e === null || e.memoizedState === null ? Km : Um, e = n(r, l), Ws) {
      u = 0;
      do {
        if (Ws = !1, Qs = 0, 25 <= u) throw Error(o(301));
        u += 1, xt = kt = null, t.updateQueue = null, ia.current = Hm, e = n(r, l);
      } while (Ws);
    }
    if (ia.current = oa, t = kt !== null && kt.next !== null, Si = 0, xt = kt = ut = null, sa = !1, t) throw Error(o(300));
    return e;
  }
  function Qo() {
    var e = Qs !== 0;
    return Qs = 0, e;
  }
  function wn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return xt === null ? ut.memoizedState = xt = e : xt = xt.next = e, xt;
  }
  function sn() {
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
  function Ys(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Yo(e) {
    var t = sn(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = kt, l = r.baseQueue, u = n.pending;
    if (u !== null) {
      if (l !== null) {
        var m = l.next;
        l.next = u.next, u.next = m;
      }
      r.baseQueue = l = u, n.pending = null;
    }
    if (l !== null) {
      u = l.next, r = r.baseState;
      var g = m = null, E = null, $ = u;
      do {
        var J = $.lane;
        if ((Si & J) === J) E !== null && (E = E.next = { lane: 0, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }), r = $.hasEagerState ? $.eagerState : e(r, $.action);
        else {
          var ee = {
            lane: J,
            action: $.action,
            hasEagerState: $.hasEagerState,
            eagerState: $.eagerState,
            next: null
          };
          E === null ? (g = E = ee, m = r) : E = E.next = ee, ut.lanes |= J, Ni |= J;
        }
        $ = $.next;
      } while ($ !== null && $ !== u);
      E === null ? m = r : E.next = g, fn(r, t.memoizedState) || (Vt = !0), t.memoizedState = r, t.baseState = m, t.baseQueue = E, n.lastRenderedState = r;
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
    var t = sn(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, u = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var m = l = l.next;
      do
        u = e(u, m.action), m = m.next;
      while (m !== l);
      fn(u, t.memoizedState) || (Vt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, r];
  }
  function _c() {
  }
  function Ac(e, t) {
    var n = ut, r = sn(), l = t(), u = !fn(r.memoizedState, l);
    if (u && (r.memoizedState = l, Vt = !0), r = r.queue, Xo(Lc.bind(null, n, r, e), [e]), r.getSnapshot !== t || u || xt !== null && xt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Js(9, Rc.bind(null, n, r, l, t), void 0, null), wt === null) throw Error(o(349));
      (Si & 30) !== 0 || Pc(n, t, l);
    }
    return l;
  }
  function Pc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Rc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Oc(t) && $c(e);
  }
  function Lc(e, t, n) {
    return n(function() {
      Oc(t) && $c(e);
    });
  }
  function Oc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !fn(e, n);
    } catch {
      return !0;
    }
  }
  function $c(e) {
    var t = Ln(e, 1);
    t !== null && kn(t, e, 1, -1);
  }
  function Fc(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ys, lastRenderedState: e }, t.queue = e, e = e.dispatch = Vm.bind(null, ut, e), [t.memoizedState, e];
  }
  function Js(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ic() {
    return sn().memoizedState;
  }
  function ra(e, t, n, r) {
    var l = wn();
    ut.flags |= e, l.memoizedState = Js(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function aa(e, t, n, r) {
    var l = sn();
    r = r === void 0 ? null : r;
    var u = void 0;
    if (kt !== null) {
      var m = kt.memoizedState;
      if (u = m.destroy, r !== null && Go(r, m.deps)) {
        l.memoizedState = Js(t, n, u, r);
        return;
      }
    }
    ut.flags |= e, l.memoizedState = Js(1 | t, n, u, r);
  }
  function Dc(e, t) {
    return ra(8390656, 8, e, t);
  }
  function Xo(e, t) {
    return aa(2048, 8, e, t);
  }
  function zc(e, t) {
    return aa(4, 2, e, t);
  }
  function Bc(e, t) {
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
  function Kc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, aa(4, 4, Vc.bind(null, t, e), n);
  }
  function Zo() {
  }
  function Uc(e, t) {
    var n = sn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Go(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Hc(e, t) {
    var n = sn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Go(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Gc(e, t, n) {
    return (Si & 21) === 0 ? (e.baseState && (e.baseState = !1, Vt = !0), e.memoizedState = n) : (fn(n, t) || (n = wu(), ut.lanes |= n, Ni |= n, e.baseState = !0), t);
  }
  function zm(e, t) {
    var n = We;
    We = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Ho.transition;
    Ho.transition = {};
    try {
      e(!1), t();
    } finally {
      We = n, Ho.transition = r;
    }
  }
  function Wc() {
    return sn().memoizedState;
  }
  function Bm(e, t, n) {
    var r = ri(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Qc(e)) Yc(t, n);
    else if (n = Ec(e, t, n, r), n !== null) {
      var l = $t();
      kn(n, e, r, l), Jc(n, t, r);
    }
  }
  function Vm(e, t, n) {
    var r = ri(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Qc(e)) Yc(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
        var m = t.lastRenderedState, g = u(m, n);
        if (l.hasEagerState = !0, l.eagerState = g, fn(g, m)) {
          var E = t.interleaved;
          E === null ? (l.next = l, Do(t)) : (l.next = E.next, E.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Ec(e, t, l, r), n !== null && (l = $t(), kn(n, e, r, l), Jc(n, t, r));
    }
  }
  function Qc(e) {
    var t = e.alternate;
    return e === ut || t !== null && t === ut;
  }
  function Yc(e, t) {
    Ws = sa = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Jc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, qa(e, n);
    }
  }
  var oa = { readContext: nn, useCallback: _t, useContext: _t, useEffect: _t, useImperativeHandle: _t, useInsertionEffect: _t, useLayoutEffect: _t, useMemo: _t, useReducer: _t, useRef: _t, useState: _t, useDebugValue: _t, useDeferredValue: _t, useTransition: _t, useMutableSource: _t, useSyncExternalStore: _t, useId: _t, unstable_isNewReconciler: !1 }, Km = { readContext: nn, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: nn, useEffect: Dc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ra(
      4194308,
      4,
      Vc.bind(null, t, e),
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
    var r = wn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Bm.bind(null, ut, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Fc, useDebugValue: Zo, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = Fc(!1), t = e[0];
    return e = zm.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = ut, l = wn();
    if (st) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), wt === null) throw Error(o(349));
      (Si & 30) !== 0 || Pc(r, t, n);
    }
    l.memoizedState = n;
    var u = { value: n, getSnapshot: t };
    return l.queue = u, Dc(Lc.bind(
      null,
      r,
      u,
      e
    ), [e]), r.flags |= 2048, Js(9, Rc.bind(null, r, u, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = wt.identifierPrefix;
    if (st) {
      var n = Rn, r = Pn;
      n = (r & ~(1 << 32 - ht(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Qs++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Dm++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Um = {
    readContext: nn,
    useCallback: Uc,
    useContext: nn,
    useEffect: Xo,
    useImperativeHandle: Kc,
    useInsertionEffect: zc,
    useLayoutEffect: Bc,
    useMemo: Hc,
    useReducer: Yo,
    useRef: Ic,
    useState: function() {
      return Yo(Ys);
    },
    useDebugValue: Zo,
    useDeferredValue: function(e) {
      var t = sn();
      return Gc(t, kt.memoizedState, e);
    },
    useTransition: function() {
      var e = Yo(Ys)[0], t = sn().memoizedState;
      return [e, t];
    },
    useMutableSource: _c,
    useSyncExternalStore: Ac,
    useId: Wc,
    unstable_isNewReconciler: !1
  }, Hm = { readContext: nn, useCallback: Uc, useContext: nn, useEffect: Xo, useImperativeHandle: Kc, useInsertionEffect: zc, useLayoutEffect: Bc, useMemo: Hc, useReducer: Jo, useRef: Ic, useState: function() {
    return Jo(Ys);
  }, useDebugValue: Zo, useDeferredValue: function(e) {
    var t = sn();
    return kt === null ? t.memoizedState = e : Gc(t, kt.memoizedState, e);
  }, useTransition: function() {
    var e = Jo(Ys)[0], t = sn().memoizedState;
    return [e, t];
  }, useMutableSource: _c, useSyncExternalStore: Ac, useId: Wc, unstable_isNewReconciler: !1 };
  function mn(e, t) {
    if (e && e.defaultProps) {
      t = te({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function qo(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : te({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var la = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = $t(), l = ri(e), u = On(r, l);
    u.payload = t, n != null && (u.callback = n), t = ti(e, u, l), t !== null && (kn(t, e, l, r), ea(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = $t(), l = ri(e), u = On(r, l);
    u.tag = 1, u.payload = t, n != null && (u.callback = n), t = ti(e, u, l), t !== null && (kn(t, e, l, r), ea(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = $t(), r = ri(e), l = On(n, r);
    l.tag = 2, t != null && (l.callback = t), t = ti(e, l, r), t !== null && (kn(t, e, r, n), ea(t, e, r));
  } };
  function Xc(e, t, n, r, l, u, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, u, m) : t.prototype && t.prototype.isPureReactComponent ? !$s(n, r) || !$s(l, u) : !0;
  }
  function Zc(e, t, n) {
    var r = !1, l = Zn, u = t.contextType;
    return typeof u == "object" && u !== null ? u = nn(u) : (l = Bt(t) ? yi : bt.current, r = t.contextTypes, u = (r = r != null) ? Yi(e, l) : Zn), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = la, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function qc(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && la.enqueueReplaceState(t, t.state, null);
  }
  function el(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, zo(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? l.context = nn(u) : (u = Bt(t) ? yi : bt.current, l.context = Yi(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (qo(e, t, u, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && la.enqueueReplaceState(l, l.state, null), ta(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function is(e, t) {
    try {
      var n = "", r = t;
      do
        n += we(r), r = r.return;
      while (r);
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
  var Gm = typeof WeakMap == "function" ? WeakMap : Map;
  function ed(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      pa || (pa = !0, kl = r), nl(e, t);
    }, n;
  }
  function td(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        nl(e, t);
      };
    }
    var u = e.stateNode;
    return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
      nl(e, t), typeof r != "function" && (ii === null ? ii = /* @__PURE__ */ new Set([this]) : ii.add(this));
      var m = t.stack;
      this.componentDidCatch(t.value, { componentStack: m !== null ? m : "" });
    }), n;
  }
  function nd(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Gm();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = ap.bind(null, e, t, n), t.then(e, e));
  }
  function id(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function sd(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ti(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Wm = V.ReactCurrentOwner, Vt = !1;
  function Ot(e, t, n, r) {
    t.child = e === null ? Nc(t, null, n, r) : qi(t, e.child, n, r);
  }
  function rd(e, t, n, r, l) {
    n = n.render;
    var u = t.ref;
    return ts(t, l), r = Wo(e, t, n, r, u, l), n = Qo(), e !== null && !Vt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (st && n && _o(t), t.flags |= 1, Ot(e, t, r, l), t.child);
  }
  function ad(e, t, n, r, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Nl(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, od(e, t, u, r, l)) : (e = xa(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & l) === 0) {
      var m = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : $s, n(m, r) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = oi(u, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function od(e, t, n, r, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if ($s(u, r) && e.ref === t.ref) if (Vt = !1, t.pendingProps = r = u, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Vt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return il(e, t, n, r, l);
  }
  function ld(e, t, n) {
    var r = t.pendingProps, l = r.children, u = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, qe(rs, Jt), Jt |= n;
    else {
      if ((n & 1073741824) === 0) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, qe(rs, Jt), Jt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = u !== null ? u.baseLanes : n, qe(rs, Jt), Jt |= r;
    }
    else u !== null ? (r = u.baseLanes | n, t.memoizedState = null) : r = n, qe(rs, Jt), Jt |= r;
    return Ot(e, t, l, n), t.child;
  }
  function ud(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function il(e, t, n, r, l) {
    var u = Bt(n) ? yi : bt.current;
    return u = Yi(t, u), ts(t, l), n = Wo(e, t, n, r, u, l), r = Qo(), e !== null && !Vt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (st && r && _o(t), t.flags |= 1, Ot(e, t, n, l), t.child);
  }
  function cd(e, t, n, r, l) {
    if (Bt(n)) {
      var u = !0;
      Gr(t);
    } else u = !1;
    if (ts(t, l), t.stateNode === null) ca(e, t), Zc(t, n, r), el(t, n, r, l), r = !0;
    else if (e === null) {
      var m = t.stateNode, g = t.memoizedProps;
      m.props = g;
      var E = m.context, $ = n.contextType;
      typeof $ == "object" && $ !== null ? $ = nn($) : ($ = Bt(n) ? yi : bt.current, $ = Yi(t, $));
      var J = n.getDerivedStateFromProps, ee = typeof J == "function" || typeof m.getSnapshotBeforeUpdate == "function";
      ee || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (g !== r || E !== $) && qc(t, m, r, $), ei = !1;
      var Q = t.memoizedState;
      m.state = Q, ta(t, r, m, l), E = t.memoizedState, g !== r || Q !== E || zt.current || ei ? (typeof J == "function" && (qo(t, n, J, r), E = t.memoizedState), (g = ei || Xc(t, n, g, r, Q, E, $)) ? (ee || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount()), typeof m.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof m.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = E), m.props = r, m.state = E, m.context = $, r = g) : (typeof m.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      m = t.stateNode, Cc(e, t), g = t.memoizedProps, $ = t.type === t.elementType ? g : mn(t.type, g), m.props = $, ee = t.pendingProps, Q = m.context, E = n.contextType, typeof E == "object" && E !== null ? E = nn(E) : (E = Bt(n) ? yi : bt.current, E = Yi(t, E));
      var me = n.getDerivedStateFromProps;
      (J = typeof me == "function" || typeof m.getSnapshotBeforeUpdate == "function") || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (g !== ee || Q !== E) && qc(t, m, r, E), ei = !1, Q = t.memoizedState, m.state = Q, ta(t, r, m, l);
      var ke = t.memoizedState;
      g !== ee || Q !== ke || zt.current || ei ? (typeof me == "function" && (qo(t, n, me, r), ke = t.memoizedState), ($ = ei || Xc(t, n, $, r, Q, ke, E) || !1) ? (J || typeof m.UNSAFE_componentWillUpdate != "function" && typeof m.componentWillUpdate != "function" || (typeof m.componentWillUpdate == "function" && m.componentWillUpdate(r, ke, E), typeof m.UNSAFE_componentWillUpdate == "function" && m.UNSAFE_componentWillUpdate(r, ke, E)), typeof m.componentDidUpdate == "function" && (t.flags |= 4), typeof m.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof m.componentDidUpdate != "function" || g === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = ke), m.props = r, m.state = ke, m.context = E, r = $) : (typeof m.componentDidUpdate != "function" || g === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return sl(e, t, n, r, u, l);
  }
  function sl(e, t, n, r, l, u) {
    ud(e, t);
    var m = (t.flags & 128) !== 0;
    if (!r && !m) return l && pc(t, n, !1), $n(e, t, u);
    r = t.stateNode, Wm.current = t;
    var g = m && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && m ? (t.child = qi(t, e.child, null, u), t.child = qi(t, null, g, u)) : Ot(e, t, g, u), t.memoizedState = r.state, l && pc(t, n, !0), t.child;
  }
  function dd(e) {
    var t = e.stateNode;
    t.pendingContext ? hc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && hc(e, t.context, !1), Bo(e, t.containerInfo);
  }
  function fd(e, t, n, r, l) {
    return Zi(), Lo(l), t.flags |= 256, Ot(e, t, n, r), t.child;
  }
  var rl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function al(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function hd(e, t, n) {
    var r = t.pendingProps, l = lt.current, u = !1, m = (t.flags & 128) !== 0, g;
    if ((g = m) || (g = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), g ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), qe(lt, l & 1), e === null)
      return Ro(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (m = r.children, e = r.fallback, u ? (r = t.mode, u = t.child, m = { mode: "hidden", children: m }, (r & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = m) : u = wa(m, r, 0, null), e = Mi(e, r, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = al(n), t.memoizedState = rl, e) : ol(t, m));
    if (l = e.memoizedState, l !== null && (g = l.dehydrated, g !== null)) return Qm(e, t, m, r, g, l, n);
    if (u) {
      u = r.fallback, m = t.mode, l = e.child, g = l.sibling;
      var E = { mode: "hidden", children: r.children };
      return (m & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = E, t.deletions = null) : (r = oi(l, E), r.subtreeFlags = l.subtreeFlags & 14680064), g !== null ? u = oi(g, u) : (u = Mi(u, m, n, null), u.flags |= 2), u.return = t, r.return = t, r.sibling = u, t.child = r, r = u, u = t.child, m = e.child.memoizedState, m = m === null ? al(n) : { baseLanes: m.baseLanes | n, cachePool: null, transitions: m.transitions }, u.memoizedState = m, u.childLanes = e.childLanes & ~n, t.memoizedState = rl, r;
    }
    return u = e.child, e = u.sibling, r = oi(u, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ol(e, t) {
    return t = wa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ua(e, t, n, r) {
    return r !== null && Lo(r), qi(t, e.child, null, n), e = ol(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Qm(e, t, n, r, l, u, m) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = tl(Error(o(422))), ua(e, t, m, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = r.fallback, l = t.mode, r = wa({ mode: "visible", children: r.children }, l, 0, null), u = Mi(u, l, m, null), u.flags |= 2, r.return = t, u.return = t, r.sibling = u, t.child = r, (t.mode & 1) !== 0 && qi(t, e.child, null, m), t.child.memoizedState = al(m), t.memoizedState = rl, u);
    if ((t.mode & 1) === 0) return ua(e, t, m, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var g = r.dgst;
      return r = g, u = Error(o(419)), r = tl(u, r, void 0), ua(e, t, m, r);
    }
    if (g = (m & e.childLanes) !== 0, Vt || g) {
      if (r = wt, r !== null) {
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
        l = (l & (r.suspendedLanes | m)) !== 0 ? 0 : l, l !== 0 && l !== u.retryLane && (u.retryLane = l, Ln(e, l), kn(r, e, l, -1));
      }
      return Sl(), r = tl(Error(o(421))), ua(e, t, m, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = op.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, Yt = Jn(l.nextSibling), Qt = t, st = !0, hn = null, e !== null && (en[tn++] = Pn, en[tn++] = Rn, en[tn++] = gi, Pn = e.id, Rn = e.overflow, gi = t), t = ol(t, r.children), t.flags |= 4096, t);
  }
  function md(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Io(e.return, t, n);
  }
  function ll(e, t, n, r, l) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = r, u.tail = n, u.tailMode = l);
  }
  function pd(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, u = r.tail;
    if (Ot(e, t, r.children, n), r = lt.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && md(e, n, t);
        else if (e.tag === 19) md(e, n, t);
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
    if (qe(lt, r), (t.mode & 1) === 0) t.memoizedState = null;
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
  function Ym(e, t, n) {
    switch (t.tag) {
      case 3:
        dd(t), Zi();
        break;
      case 5:
        bc(t);
        break;
      case 1:
        Bt(t.type) && Gr(t);
        break;
      case 4:
        Bo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        qe(Zr, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (qe(lt, lt.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? hd(e, t, n) : (qe(lt, lt.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        qe(lt, lt.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return pd(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), qe(lt, lt.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, ld(e, t, n);
    }
    return $n(e, t, n);
  }
  var vd, ul, kd, yd;
  vd = function(e, t) {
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
  }, kd = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, wi(xn.current);
      var u = null;
      switch (n) {
        case "input":
          l = de(e, l), r = de(e, r), u = [];
          break;
        case "select":
          l = te({}, l, { value: void 0 }), r = te({}, r, { value: void 0 }), u = [];
          break;
        case "textarea":
          l = gt(e, l), r = gt(e, r), u = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Kr);
      }
      _e(n, r);
      var m;
      n = null;
      for ($ in l) if (!r.hasOwnProperty($) && l.hasOwnProperty($) && l[$] != null) if ($ === "style") {
        var g = l[$];
        for (m in g) g.hasOwnProperty(m) && (n || (n = {}), n[m] = "");
      } else $ !== "dangerouslySetInnerHTML" && $ !== "children" && $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && $ !== "autoFocus" && (d.hasOwnProperty($) ? u || (u = []) : (u = u || []).push($, null));
      for ($ in r) {
        var E = r[$];
        if (g = l?.[$], r.hasOwnProperty($) && E !== g && (E != null || g != null)) if ($ === "style") if (g) {
          for (m in g) !g.hasOwnProperty(m) || E && E.hasOwnProperty(m) || (n || (n = {}), n[m] = "");
          for (m in E) E.hasOwnProperty(m) && g[m] !== E[m] && (n || (n = {}), n[m] = E[m]);
        } else n || (u || (u = []), u.push(
          $,
          n
        )), n = E;
        else $ === "dangerouslySetInnerHTML" ? (E = E ? E.__html : void 0, g = g ? g.__html : void 0, E != null && g !== E && (u = u || []).push($, E)) : $ === "children" ? typeof E != "string" && typeof E != "number" || (u = u || []).push($, "" + E) : $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && (d.hasOwnProperty($) ? (E != null && $ === "onScroll" && nt("scroll", e), u || g === E || (u = [])) : (u = u || []).push($, E));
      }
      n && (u = u || []).push("style", n);
      var $ = u;
      (t.updateQueue = $) && (t.flags |= 4);
    }
  }, yd = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Xs(e, t) {
    if (!st) switch (e.tailMode) {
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
  function At(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Jm(e, t, n) {
    var r = t.pendingProps;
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
        return Bt(t.type) && Hr(), At(t), null;
      case 3:
        return r = t.stateNode, ns(), it(zt), it(bt), Uo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Jr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, hn !== null && (jl(hn), hn = null))), ul(e, t), At(t), null;
      case 5:
        Vo(t);
        var l = wi(Gs.current);
        if (n = t.type, e !== null && t.stateNode != null) kd(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return At(t), null;
          }
          if (e = wi(xn.current), Jr(t)) {
            r = t.stateNode, n = t.type;
            var u = t.memoizedProps;
            switch (r[jn] = t, r[Bs] = u, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                nt("cancel", r), nt("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                nt("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Is.length; l++) nt(Is[l], r);
                break;
              case "source":
                nt("error", r);
                break;
              case "img":
              case "image":
              case "link":
                nt(
                  "error",
                  r
                ), nt("load", r);
                break;
              case "details":
                nt("toggle", r);
                break;
              case "input":
                Ne(r, u), nt("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!u.multiple }, nt("invalid", r);
                break;
              case "textarea":
                Qe(r, u), nt("invalid", r);
            }
            _e(n, u), l = null;
            for (var m in u) if (u.hasOwnProperty(m)) {
              var g = u[m];
              m === "children" ? typeof g == "string" ? r.textContent !== g && (u.suppressHydrationWarning !== !0 && Vr(r.textContent, g, e), l = ["children", g]) : typeof g == "number" && r.textContent !== "" + g && (u.suppressHydrationWarning !== !0 && Vr(
                r.textContent,
                g,
                e
              ), l = ["children", "" + g]) : d.hasOwnProperty(m) && g != null && m === "onScroll" && nt("scroll", r);
            }
            switch (n) {
              case "input":
                z(r), Xe(r, u, !0);
                break;
              case "textarea":
                z(r), Ze(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof u.onClick == "function" && (r.onclick = Kr);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            m = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = pt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = m.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = m.createElement(n, { is: r.is }) : (e = m.createElement(n), n === "select" && (m = e, r.multiple ? m.multiple = !0 : r.size && (m.size = r.size))) : e = m.createElementNS(e, n), e[jn] = t, e[Bs] = r, vd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (m = Le(n, r), n) {
                case "dialog":
                  nt("cancel", e), nt("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  nt("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Is.length; l++) nt(Is[l], e);
                  l = r;
                  break;
                case "source":
                  nt("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  nt(
                    "error",
                    e
                  ), nt("load", e), l = r;
                  break;
                case "details":
                  nt("toggle", e), l = r;
                  break;
                case "input":
                  Ne(e, r), l = de(e, r), nt("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = te({}, r, { value: void 0 }), nt("invalid", e);
                  break;
                case "textarea":
                  Qe(e, r), l = gt(e, r), nt("invalid", e);
                  break;
                default:
                  l = r;
              }
              _e(n, l), g = l;
              for (u in g) if (g.hasOwnProperty(u)) {
                var E = g[u];
                u === "style" ? ln(e, E) : u === "dangerouslySetInnerHTML" ? (E = E ? E.__html : void 0, E != null && qt(e, E)) : u === "children" ? typeof E == "string" ? (n !== "textarea" || E !== "") && Gt(e, E) : typeof E == "number" && Gt(e, "" + E) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (d.hasOwnProperty(u) ? E != null && u === "onScroll" && nt("scroll", e) : E != null && K(e, u, E, m));
              }
              switch (n) {
                case "input":
                  z(e), Xe(e, r, !1);
                  break;
                case "textarea":
                  z(e), Ze(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ne(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, u = r.value, u != null ? rt(e, !!r.multiple, u, !1) : r.defaultValue != null && rt(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Kr);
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
        return At(t), null;
      case 6:
        if (e && t.stateNode != null) yd(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = wi(Gs.current), wi(xn.current), Jr(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[jn] = t, (u = r.nodeValue !== n) && (e = Qt, e !== null)) switch (e.tag) {
              case 3:
                Vr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Vr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[jn] = t, t.stateNode = r;
        }
        return At(t), null;
      case 13:
        if (it(lt), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (st && Yt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) xc(), Zi(), t.flags |= 98560, u = !1;
          else if (u = Jr(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[jn] = t;
            } else Zi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            At(t), u = !1;
          } else hn !== null && (jl(hn), hn = null), u = !0;
          if (!u) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (lt.current & 1) !== 0 ? yt === 0 && (yt = 3) : Sl())), t.updateQueue !== null && (t.flags |= 4), At(t), null);
      case 4:
        return ns(), ul(e, t), e === null && Ds(t.stateNode.containerInfo), At(t), null;
      case 10:
        return Fo(t.type._context), At(t), null;
      case 17:
        return Bt(t.type) && Hr(), At(t), null;
      case 19:
        if (it(lt), u = t.memoizedState, u === null) return At(t), null;
        if (r = (t.flags & 128) !== 0, m = u.rendering, m === null) if (r) Xs(u, !1);
        else {
          if (yt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (m = na(e), m !== null) {
              for (t.flags |= 128, Xs(u, !1), r = m.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) u = n, e = r, u.flags &= 14680066, m = u.alternate, m === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = m.childLanes, u.lanes = m.lanes, u.child = m.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = m.memoizedProps, u.memoizedState = m.memoizedState, u.updateQueue = m.updateQueue, u.type = m.type, e = m.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return qe(lt, lt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && ot() > as && (t.flags |= 128, r = !0, Xs(u, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = na(m), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Xs(u, !0), u.tail === null && u.tailMode === "hidden" && !m.alternate && !st) return At(t), null;
          } else 2 * ot() - u.renderingStartTime > as && n !== 1073741824 && (t.flags |= 128, r = !0, Xs(u, !1), t.lanes = 4194304);
          u.isBackwards ? (m.sibling = t.child, t.child = m) : (n = u.last, n !== null ? n.sibling = m : t.child = m, u.last = m);
        }
        return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = ot(), t.sibling = null, n = lt.current, qe(lt, r ? n & 1 | 2 : n & 1), t) : (At(t), null);
      case 22:
      case 23:
        return wl(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Jt & 1073741824) !== 0 && (At(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : At(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Xm(e, t) {
    switch (Ao(t), t.tag) {
      case 1:
        return Bt(t.type) && Hr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ns(), it(zt), it(bt), Uo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Vo(t), null;
      case 13:
        if (it(lt), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Zi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return it(lt), null;
      case 4:
        return ns(), null;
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
  var da = !1, Pt = !1, Zm = typeof WeakSet == "function" ? WeakSet : Set, pe = null;
  function ss(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      ct(e, t, r);
    }
    else n.current = null;
  }
  function cl(e, t, n) {
    try {
      n();
    } catch (r) {
      ct(e, t, r);
    }
  }
  var gd = !1;
  function qm(e, t) {
    if (wo = Ar, e = Xu(), mo(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, u = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, u.nodeType;
          } catch {
            n = null;
            break e;
          }
          var m = 0, g = -1, E = -1, $ = 0, J = 0, ee = e, Q = null;
          t: for (; ; ) {
            for (var me; ee !== n || l !== 0 && ee.nodeType !== 3 || (g = m + l), ee !== u || r !== 0 && ee.nodeType !== 3 || (E = m + r), ee.nodeType === 3 && (m += ee.nodeValue.length), (me = ee.firstChild) !== null; )
              Q = ee, ee = me;
            for (; ; ) {
              if (ee === e) break t;
              if (Q === n && ++$ === l && (g = m), Q === u && ++J === r && (E = m), (me = ee.nextSibling) !== null) break;
              ee = Q, Q = ee.parentNode;
            }
            ee = me;
          }
          n = g === -1 || E === -1 ? null : { start: g, end: E };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (So = { focusedElem: e, selectionRange: n }, Ar = !1, pe = t; pe !== null; ) if (t = pe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, pe = e;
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
              var ge = ke.memoizedProps, ft = ke.memoizedState, P = t.stateNode, M = P.getSnapshotBeforeUpdate(t.elementType === t.type ? ge : mn(t.type, ge), ft);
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
      } catch (re) {
        ct(t, t.return, re);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, pe = e;
        break;
      }
      pe = t.return;
    }
    return ke = gd, gd = !1, ke;
  }
  function Zs(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var u = l.destroy;
          l.destroy = void 0, u !== void 0 && cl(t, n, u);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function fa(e, t) {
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
  function dl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function jd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, jd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[Bs], delete t[To], delete t[Om], delete t[$m])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function xd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function wd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || xd(e.return)) return null;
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
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Kr));
    else if (r !== 4 && (e = e.child, e !== null)) for (fl(e, t, n), e = e.sibling; e !== null; ) fl(e, t, n), e = e.sibling;
  }
  function hl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (hl(e, t, n), e = e.sibling; e !== null; ) hl(e, t, n), e = e.sibling;
  }
  var Ct = null, pn = !1;
  function ni(e, t, n) {
    for (n = n.child; n !== null; ) Sd(e, t, n), n = n.sibling;
  }
  function Sd(e, t, n) {
    if (jt && typeof jt.onCommitFiberUnmount == "function") try {
      jt.onCommitFiberUnmount(Je, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Pt || ss(n, t);
      case 6:
        var r = Ct, l = pn;
        Ct = null, ni(e, t, n), Ct = r, pn = l, Ct !== null && (pn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ct.removeChild(n.stateNode));
        break;
      case 18:
        Ct !== null && (pn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? Co(e.parentNode, n) : e.nodeType === 1 && Co(e, n), _s(e)) : Co(Ct, n.stateNode));
        break;
      case 4:
        r = Ct, l = pn, Ct = n.stateNode.containerInfo, pn = !0, ni(e, t, n), Ct = r, pn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Pt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var u = l, m = u.destroy;
            u = u.tag, m !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && cl(n, t, m), l = l.next;
          } while (l !== r);
        }
        ni(e, t, n);
        break;
      case 1:
        if (!Pt && (ss(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (g) {
          ct(n, t, g);
        }
        ni(e, t, n);
        break;
      case 21:
        ni(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Pt = (r = Pt) || n.memoizedState !== null, ni(e, t, n), Pt = r) : ni(e, t, n);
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
      n === null && (n = e.stateNode = new Zm()), t.forEach(function(r) {
        var l = lp.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function vn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var u = e, m = t, g = m;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 5:
              Ct = g.stateNode, pn = !1;
              break e;
            case 3:
              Ct = g.stateNode.containerInfo, pn = !0;
              break e;
            case 4:
              Ct = g.stateNode.containerInfo, pn = !0;
              break e;
          }
          g = g.return;
        }
        if (Ct === null) throw Error(o(160));
        Sd(u, m, l), Ct = null, pn = !1;
        var E = l.alternate;
        E !== null && (E.return = null), l.return = null;
      } catch ($) {
        ct(l, t, $);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Ed(t, e), t = t.sibling;
  }
  function Ed(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (vn(t, e), Sn(e), r & 4) {
          try {
            Zs(3, e, e.return), fa(3, e);
          } catch (ge) {
            ct(e, e.return, ge);
          }
          try {
            Zs(5, e, e.return);
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 1:
        vn(t, e), Sn(e), r & 512 && n !== null && ss(n, n.return);
        break;
      case 5:
        if (vn(t, e), Sn(e), r & 512 && n !== null && ss(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Gt(l, "");
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var u = e.memoizedProps, m = n !== null ? n.memoizedProps : u, g = e.type, E = e.updateQueue;
          if (e.updateQueue = null, E !== null) try {
            g === "input" && u.type === "radio" && u.name != null && Se(l, u), Le(g, m);
            var $ = Le(g, u);
            for (m = 0; m < E.length; m += 2) {
              var J = E[m], ee = E[m + 1];
              J === "style" ? ln(l, ee) : J === "dangerouslySetInnerHTML" ? qt(l, ee) : J === "children" ? Gt(l, ee) : K(l, J, ee, $);
            }
            switch (g) {
              case "input":
                Re(l, u);
                break;
              case "textarea":
                Ie(l, u);
                break;
              case "select":
                var Q = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!u.multiple;
                var me = u.value;
                me != null ? rt(l, !!u.multiple, me, !1) : Q !== !!u.multiple && (u.defaultValue != null ? rt(
                  l,
                  !!u.multiple,
                  u.defaultValue,
                  !0
                ) : rt(l, !!u.multiple, u.multiple ? [] : "", !1));
            }
            l[Bs] = u;
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 6:
        if (vn(t, e), Sn(e), r & 4) {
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
        if (vn(t, e), Sn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          _s(t.containerInfo);
        } catch (ge) {
          ct(e, e.return, ge);
        }
        break;
      case 4:
        vn(t, e), Sn(e);
        break;
      case 13:
        vn(t, e), Sn(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (vl = ot())), r & 4 && Nd(e);
        break;
      case 22:
        if (J = n !== null && n.memoizedState !== null, e.mode & 1 ? (Pt = ($ = Pt) || J, vn(t, e), Pt = $) : vn(t, e), Sn(e), r & 8192) {
          if ($ = e.memoizedState !== null, (e.stateNode.isHidden = $) && !J && (e.mode & 1) !== 0) for (pe = e, J = e.child; J !== null; ) {
            for (ee = pe = J; pe !== null; ) {
              switch (Q = pe, me = Q.child, Q.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Zs(4, Q, Q.return);
                  break;
                case 1:
                  ss(Q, Q.return);
                  var ke = Q.stateNode;
                  if (typeof ke.componentWillUnmount == "function") {
                    r = Q, n = Q.return;
                    try {
                      t = r, ke.props = t.memoizedProps, ke.state = t.memoizedState, ke.componentWillUnmount();
                    } catch (ge) {
                      ct(r, n, ge);
                    }
                  }
                  break;
                case 5:
                  ss(Q, Q.return);
                  break;
                case 22:
                  if (Q.memoizedState !== null) {
                    Md(ee);
                    continue;
                  }
              }
              me !== null ? (me.return = Q, pe = me) : Md(ee);
            }
            J = J.sibling;
          }
          e: for (J = null, ee = e; ; ) {
            if (ee.tag === 5) {
              if (J === null) {
                J = ee;
                try {
                  l = ee.stateNode, $ ? (u = l.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (g = ee.stateNode, E = ee.memoizedProps.style, m = E != null && E.hasOwnProperty("display") ? E.display : null, g.style.display = Ce("display", m));
                } catch (ge) {
                  ct(e, e.return, ge);
                }
              }
            } else if (ee.tag === 6) {
              if (J === null) try {
                ee.stateNode.nodeValue = $ ? "" : ee.memoizedProps;
              } catch (ge) {
                ct(e, e.return, ge);
              }
            } else if ((ee.tag !== 22 && ee.tag !== 23 || ee.memoizedState === null || ee === e) && ee.child !== null) {
              ee.child.return = ee, ee = ee.child;
              continue;
            }
            if (ee === e) break e;
            for (; ee.sibling === null; ) {
              if (ee.return === null || ee.return === e) break e;
              J === ee && (J = null), ee = ee.return;
            }
            J === ee && (J = null), ee.sibling.return = ee.return, ee = ee.sibling;
          }
        }
        break;
      case 19:
        vn(t, e), Sn(e), r & 4 && Nd(e);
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
            if (xd(n)) {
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
            r.flags & 32 && (Gt(l, ""), r.flags &= -33);
            var u = wd(e);
            hl(e, u, l);
            break;
          case 3:
          case 4:
            var m = r.stateNode.containerInfo, g = wd(e);
            fl(e, g, m);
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
  function ep(e, t, n) {
    pe = e, Cd(e);
  }
  function Cd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; pe !== null; ) {
      var l = pe, u = l.child;
      if (l.tag === 22 && r) {
        var m = l.memoizedState !== null || da;
        if (!m) {
          var g = l.alternate, E = g !== null && g.memoizedState !== null || Pt;
          g = da;
          var $ = Pt;
          if (da = m, (Pt = E) && !$) for (pe = l; pe !== null; ) m = pe, E = m.child, m.tag === 22 && m.memoizedState !== null ? bd(l) : E !== null ? (E.return = m, pe = E) : bd(l);
          for (; u !== null; ) pe = u, Cd(u), u = u.sibling;
          pe = l, da = g, Pt = $;
        }
        Td(e);
      } else (l.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = l, pe = u) : Td(e);
    }
  }
  function Td(e) {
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
              var r = t.stateNode;
              if (t.flags & 4 && !Pt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : mn(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && Mc(t, u, r);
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
                Mc(t, m, n);
              }
              break;
            case 5:
              var g = t.stateNode;
              if (n === null && t.flags & 4) {
                n = g;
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
                var $ = t.alternate;
                if ($ !== null) {
                  var J = $.memoizedState;
                  if (J !== null) {
                    var ee = J.dehydrated;
                    ee !== null && _s(ee);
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
  function Md(e) {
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
  function bd(e) {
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
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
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
      var g = t.sibling;
      if (g !== null) {
        g.return = t.return, pe = g;
        break;
      }
      pe = t.return;
    }
  }
  var tp = Math.ceil, ha = V.ReactCurrentDispatcher, ml = V.ReactCurrentOwner, rn = V.ReactCurrentBatchConfig, ze = 0, wt = null, mt = null, Tt = 0, Jt = 0, rs = Xn(0), yt = 0, qs = null, Ni = 0, ma = 0, pl = 0, er = null, Kt = null, vl = 0, as = 1 / 0, Fn = null, pa = !1, kl = null, ii = null, va = !1, si = null, ka = 0, tr = 0, yl = null, ya = -1, ga = 0;
  function $t() {
    return (ze & 6) !== 0 ? ot() : ya !== -1 ? ya : ya = ot();
  }
  function ri(e) {
    return (e.mode & 1) === 0 ? 1 : (ze & 2) !== 0 && Tt !== 0 ? Tt & -Tt : Im.transition !== null ? (ga === 0 && (ga = wu()), ga) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Au(e.type)), e);
  }
  function kn(e, t, n, r) {
    if (50 < tr) throw tr = 0, yl = null, Error(o(185));
    Es(e, n, r), ((ze & 2) === 0 || e !== wt) && (e === wt && ((ze & 2) === 0 && (ma |= n), yt === 4 && ai(e, Tt)), Ut(e, r), n === 1 && ze === 0 && (t.mode & 1) === 0 && (as = ot() + 500, Wr && qn()));
  }
  function Ut(e, t) {
    var n = e.callbackNode;
    Ih(e, t);
    var r = Mr(e, e === wt ? Tt : 0);
    if (r === 0) n !== null && Nr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Nr(n), t === 1) e.tag === 0 ? Fm(Ad.bind(null, e)) : vc(Ad.bind(null, e)), Rm(function() {
        (ze & 6) === 0 && qn();
      }), n = null;
      else {
        switch (Su(r)) {
          case 1:
            n = gn;
            break;
          case 4:
            n = R;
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
        n = Dd(n, _d.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function _d(e, t) {
    if (ya = -1, ga = 0, (ze & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (os() && e.callbackNode !== n) return null;
    var r = Mr(e, e === wt ? Tt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ja(e, r);
    else {
      t = r;
      var l = ze;
      ze |= 2;
      var u = Rd();
      (wt !== e || Tt !== t) && (Fn = null, as = ot() + 500, Ci(e, t));
      do
        try {
          sp();
          break;
        } catch (g) {
          Pd(e, g);
        }
      while (!0);
      $o(), ha.current = u, ze = l, mt !== null ? t = 0 : (wt = null, Tt = 0, t = yt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Xa(e), l !== 0 && (r = l, t = gl(e, l))), t === 1) throw n = qs, Ci(e, 0), ai(e, r), Ut(e, ot()), n;
      if (t === 6) ai(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !np(l) && (t = ja(e, r), t === 2 && (u = Xa(e), u !== 0 && (r = u, t = gl(e, u))), t === 1)) throw n = qs, Ci(e, 0), ai(e, r), Ut(e, ot()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ti(e, Kt, Fn);
            break;
          case 3:
            if (ai(e, r), (r & 130023424) === r && (t = vl + 500 - ot(), 10 < t)) {
              if (Mr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                $t(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Eo(Ti.bind(null, e, Kt, Fn), t);
              break;
            }
            Ti(e, Kt, Fn);
            break;
          case 4:
            if (ai(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var m = 31 - ht(r);
              u = 1 << m, m = t[m], m > l && (l = m), r &= ~u;
            }
            if (r = l, r = ot() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * tp(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Eo(Ti.bind(null, e, Kt, Fn), r);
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
    return Ut(e, ot()), e.callbackNode === n ? _d.bind(null, e) : null;
  }
  function gl(e, t) {
    var n = er;
    return e.current.memoizedState.isDehydrated && (Ci(e, t).flags |= 256), e = ja(e, t), e !== 2 && (t = Kt, Kt = n, t !== null && jl(t)), e;
  }
  function jl(e) {
    Kt === null ? Kt = e : Kt.push.apply(Kt, e);
  }
  function np(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], u = l.getSnapshot;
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
      var n = 31 - ht(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Ad(e) {
    if ((ze & 6) !== 0) throw Error(o(327));
    os();
    var t = Mr(e, 0);
    if ((t & 1) === 0) return Ut(e, ot()), null;
    var n = ja(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Xa(e);
      r !== 0 && (t = r, n = gl(e, r));
    }
    if (n === 1) throw n = qs, Ci(e, 0), ai(e, t), Ut(e, ot()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ti(e, Kt, Fn), Ut(e, ot()), null;
  }
  function xl(e, t) {
    var n = ze;
    ze |= 1;
    try {
      return e(t);
    } finally {
      ze = n, ze === 0 && (as = ot() + 500, Wr && qn());
    }
  }
  function Ei(e) {
    si !== null && si.tag === 0 && (ze & 6) === 0 && os();
    var t = ze;
    ze |= 1;
    var n = rn.transition, r = We;
    try {
      if (rn.transition = null, We = 1, e) return e();
    } finally {
      We = r, rn.transition = n, ze = t, (ze & 6) === 0 && qn();
    }
  }
  function wl() {
    Jt = rs.current, it(rs);
  }
  function Ci(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Pm(n)), mt !== null) for (n = mt.return; n !== null; ) {
      var r = n;
      switch (Ao(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Hr();
          break;
        case 3:
          ns(), it(zt), it(bt), Uo();
          break;
        case 5:
          Vo(r);
          break;
        case 4:
          ns();
          break;
        case 13:
          it(lt);
          break;
        case 19:
          it(lt);
          break;
        case 10:
          Fo(r.type._context);
          break;
        case 22:
        case 23:
          wl();
      }
      n = n.return;
    }
    if (wt = e, mt = e = oi(e.current, null), Tt = Jt = t, yt = 0, qs = null, pl = ma = Ni = 0, Kt = er = null, xi !== null) {
      for (t = 0; t < xi.length; t++) if (n = xi[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, u = n.pending;
        if (u !== null) {
          var m = u.next;
          u.next = l, r.next = m;
        }
        n.pending = r;
      }
      xi = null;
    }
    return e;
  }
  function Pd(e, t) {
    do {
      var n = mt;
      try {
        if ($o(), ia.current = oa, sa) {
          for (var r = ut.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          sa = !1;
        }
        if (Si = 0, xt = kt = ut = null, Ws = !1, Qs = 0, ml.current = null, n === null || n.return === null) {
          yt = 1, qs = t, mt = null;
          break;
        }
        e: {
          var u = e, m = n.return, g = n, E = t;
          if (t = Tt, g.flags |= 32768, E !== null && typeof E == "object" && typeof E.then == "function") {
            var $ = E, J = g, ee = J.tag;
            if ((J.mode & 1) === 0 && (ee === 0 || ee === 11 || ee === 15)) {
              var Q = J.alternate;
              Q ? (J.updateQueue = Q.updateQueue, J.memoizedState = Q.memoizedState, J.lanes = Q.lanes) : (J.updateQueue = null, J.memoizedState = null);
            }
            var me = id(m);
            if (me !== null) {
              me.flags &= -257, sd(me, m, g, u, t), me.mode & 1 && nd(u, $, t), t = me, E = $;
              var ke = t.updateQueue;
              if (ke === null) {
                var ge = /* @__PURE__ */ new Set();
                ge.add(E), t.updateQueue = ge;
              } else ke.add(E);
              break e;
            } else {
              if ((t & 1) === 0) {
                nd(u, $, t), Sl();
                break e;
              }
              E = Error(o(426));
            }
          } else if (st && g.mode & 1) {
            var ft = id(m);
            if (ft !== null) {
              (ft.flags & 65536) === 0 && (ft.flags |= 256), sd(ft, m, g, u, t), Lo(is(E, g));
              break e;
            }
          }
          u = E = is(E, g), yt !== 4 && (yt = 2), er === null ? er = [u] : er.push(u), u = m;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var P = ed(u, E, t);
                Tc(u, P);
                break e;
              case 1:
                g = E;
                var M = u.type, L = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || L !== null && typeof L.componentDidCatch == "function" && (ii === null || !ii.has(L)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var re = td(u, g, t);
                  Tc(u, re);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        Od(n);
      } catch (je) {
        t = je, mt === n && n !== null && (mt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Rd() {
    var e = ha.current;
    return ha.current = oa, e === null ? oa : e;
  }
  function Sl() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), wt === null || (Ni & 268435455) === 0 && (ma & 268435455) === 0 || ai(wt, Tt);
  }
  function ja(e, t) {
    var n = ze;
    ze |= 2;
    var r = Rd();
    (wt !== e || Tt !== t) && (Fn = null, Ci(e, t));
    do
      try {
        ip();
        break;
      } catch (l) {
        Pd(e, l);
      }
    while (!0);
    if ($o(), ze = n, ha.current = r, mt !== null) throw Error(o(261));
    return wt = null, Tt = 0, yt;
  }
  function ip() {
    for (; mt !== null; ) Ld(mt);
  }
  function sp() {
    for (; mt !== null && !Er(); ) Ld(mt);
  }
  function Ld(e) {
    var t = Id(e.alternate, e, Jt);
    e.memoizedProps = e.pendingProps, t === null ? Od(e) : mt = t, ml.current = null;
  }
  function Od(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Jm(n, t, Jt), n !== null) {
          mt = n;
          return;
        }
      } else {
        if (n = Xm(n, t), n !== null) {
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
    var r = We, l = rn.transition;
    try {
      rn.transition = null, We = 1, rp(e, t, n, r);
    } finally {
      rn.transition = l, We = r;
    }
    return null;
  }
  function rp(e, t, n, r) {
    do
      os();
    while (si !== null);
    if ((ze & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = n.lanes | n.childLanes;
    if (Dh(e, u), e === wt && (mt = wt = null, Tt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || va || (va = !0, Dd(he, function() {
      return os(), null;
    })), u = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || u) {
      u = rn.transition, rn.transition = null;
      var m = We;
      We = 1;
      var g = ze;
      ze |= 4, ml.current = null, qm(e, n), Ed(n, e), Em(So), Ar = !!wo, So = wo = null, e.current = n, ep(n), Ja(), ze = g, We = m, rn.transition = u;
    } else e.current = n;
    if (va && (va = !1, si = e, ka = l), u = e.pendingLanes, u === 0 && (ii = null), Kn(n.stateNode), Ut(e, ot()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (pa) throw pa = !1, e = kl, kl = null, e;
    return (ka & 1) !== 0 && e.tag !== 0 && os(), u = e.pendingLanes, (u & 1) !== 0 ? e === yl ? tr++ : (tr = 0, yl = e) : tr = 0, qn(), null;
  }
  function os() {
    if (si !== null) {
      var e = Su(ka), t = rn.transition, n = We;
      try {
        if (rn.transition = null, We = 16 > e ? 16 : e, si === null) var r = !1;
        else {
          if (e = si, si = null, ka = 0, (ze & 6) !== 0) throw Error(o(331));
          var l = ze;
          for (ze |= 4, pe = e.current; pe !== null; ) {
            var u = pe, m = u.child;
            if ((pe.flags & 16) !== 0) {
              var g = u.deletions;
              if (g !== null) {
                for (var E = 0; E < g.length; E++) {
                  var $ = g[E];
                  for (pe = $; pe !== null; ) {
                    var J = pe;
                    switch (J.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Zs(8, J, u);
                    }
                    var ee = J.child;
                    if (ee !== null) ee.return = J, pe = ee;
                    else for (; pe !== null; ) {
                      J = pe;
                      var Q = J.sibling, me = J.return;
                      if (jd(J), J === $) {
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
                  Zs(9, u, u.return);
              }
              var P = u.sibling;
              if (P !== null) {
                P.return = u.return, pe = P;
                break e;
              }
              pe = u.return;
            }
          }
          var M = e.current;
          for (pe = M; pe !== null; ) {
            m = pe;
            var L = m.child;
            if ((m.subtreeFlags & 2064) !== 0 && L !== null) L.return = m, pe = L;
            else e: for (m = M; pe !== null; ) {
              if (g = pe, (g.flags & 2048) !== 0) try {
                switch (g.tag) {
                  case 0:
                  case 11:
                  case 15:
                    fa(9, g);
                }
              } catch (je) {
                ct(g, g.return, je);
              }
              if (g === m) {
                pe = null;
                break e;
              }
              var re = g.sibling;
              if (re !== null) {
                re.return = g.return, pe = re;
                break e;
              }
              pe = g.return;
            }
          }
          if (ze = l, qn(), jt && typeof jt.onPostCommitFiberRoot == "function") try {
            jt.onPostCommitFiberRoot(Je, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        We = n, rn.transition = t;
      }
    }
    return !1;
  }
  function $d(e, t, n) {
    t = is(n, t), t = ed(e, t, 1), e = ti(e, t, 1), t = $t(), e !== null && (Es(e, 1, t), Ut(e, t));
  }
  function ct(e, t, n) {
    if (e.tag === 3) $d(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        $d(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ii === null || !ii.has(r))) {
          e = is(n, e), e = td(t, e, 1), t = ti(t, e, 1), e = $t(), t !== null && (Es(t, 1, e), Ut(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function ap(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = $t(), e.pingedLanes |= e.suspendedLanes & n, wt === e && (Tt & n) === n && (yt === 4 || yt === 3 && (Tt & 130023424) === Tt && 500 > ot() - vl ? Ci(e, 0) : pl |= n), Ut(e, t);
  }
  function Fd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Tr, Tr <<= 1, (Tr & 130023424) === 0 && (Tr = 4194304)));
    var n = $t();
    e = Ln(e, t), e !== null && (Es(e, t, n), Ut(e, n));
  }
  function op(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Fd(e, n);
  }
  function lp(e, t) {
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
    r !== null && r.delete(t), Fd(e, n);
  }
  var Id;
  Id = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || zt.current) Vt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Vt = !1, Ym(e, t, n);
      Vt = (e.flags & 131072) !== 0;
    }
    else Vt = !1, st && (t.flags & 1048576) !== 0 && kc(t, Yr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        ca(e, t), e = t.pendingProps;
        var l = Yi(t, bt.current);
        ts(t, n), l = Wo(null, t, r, e, l, n);
        var u = Qo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Bt(r) ? (u = !0, Gr(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, zo(t), l.updater = la, t.stateNode = l, l._reactInternals = t, el(t, r, e, n), t = sl(null, t, r, !0, u, n)) : (t.tag = 0, st && u && _o(t), Ot(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (ca(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = cp(r), e = mn(r, e), l) {
            case 0:
              t = il(null, t, r, e, n);
              break e;
            case 1:
              t = cd(null, t, r, e, n);
              break e;
            case 11:
              t = rd(null, t, r, e, n);
              break e;
            case 14:
              t = ad(null, t, r, mn(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), il(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), cd(e, t, r, l, n);
      case 3:
        e: {
          if (dd(t), e === null) throw Error(o(387));
          r = t.pendingProps, u = t.memoizedState, l = u.element, Cc(e, t), ta(t, r, null, n);
          var m = t.memoizedState;
          if (r = m.element, u.isDehydrated) if (u = { element: r, isDehydrated: !1, cache: m.cache, pendingSuspenseBoundaries: m.pendingSuspenseBoundaries, transitions: m.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            l = is(Error(o(423)), t), t = fd(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = is(Error(o(424)), t), t = fd(e, t, r, n, l);
            break e;
          } else for (Yt = Jn(t.stateNode.containerInfo.firstChild), Qt = t, st = !0, hn = null, n = Nc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Zi(), r === l) {
              t = $n(e, t, n);
              break e;
            }
            Ot(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return bc(t), e === null && Ro(t), r = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, m = l.children, No(r, l) ? m = null : u !== null && No(r, u) && (t.flags |= 32), ud(e, t), Ot(e, t, m, n), t.child;
      case 6:
        return e === null && Ro(t), null;
      case 13:
        return hd(e, t, n);
      case 4:
        return Bo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = qi(t, null, r, n) : Ot(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), rd(e, t, r, l, n);
      case 7:
        return Ot(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, u = t.memoizedProps, m = l.value, qe(Zr, r._currentValue), r._currentValue = m, u !== null) if (fn(u.value, m)) {
            if (u.children === l.children && !zt.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
            var g = u.dependencies;
            if (g !== null) {
              m = u.child;
              for (var E = g.firstContext; E !== null; ) {
                if (E.context === r) {
                  if (u.tag === 1) {
                    E = On(-1, n & -n), E.tag = 2;
                    var $ = u.updateQueue;
                    if ($ !== null) {
                      $ = $.shared;
                      var J = $.pending;
                      J === null ? E.next = E : (E.next = J.next, J.next = E), $.pending = E;
                    }
                  }
                  u.lanes |= n, E = u.alternate, E !== null && (E.lanes |= n), Io(
                    u.return,
                    n,
                    t
                  ), g.lanes |= n;
                  break;
                }
                E = E.next;
              }
            } else if (u.tag === 10) m = u.type === t.type ? null : u.child;
            else if (u.tag === 18) {
              if (m = u.return, m === null) throw Error(o(341));
              m.lanes |= n, g = m.alternate, g !== null && (g.lanes |= n), Io(m, n, t), m = u.sibling;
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
        return l = t.type, r = t.pendingProps.children, ts(t, n), l = nn(l), r = r(l), t.flags |= 1, Ot(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = mn(r, t.pendingProps), l = mn(r.type, l), ad(e, t, r, l, n);
      case 15:
        return od(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), ca(e, t), t.tag = 1, Bt(r) ? (e = !0, Gr(t)) : e = !1, ts(t, n), Zc(t, r, l), el(t, r, l, n), sl(null, t, r, !0, e, n);
      case 19:
        return pd(e, t, n);
      case 22:
        return ld(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Dd(e, t) {
    return Et(e, t);
  }
  function up(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function an(e, t, n, r) {
    return new up(e, t, n, r);
  }
  function Nl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function cp(e) {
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
  function xa(e, t, n, r, l, u) {
    var m = 2;
    if (r = e, typeof e == "function") Nl(e) && (m = 1);
    else if (typeof e == "string") m = 5;
    else e: switch (e) {
      case O:
        return Mi(n.children, l, u, t);
      case T:
        m = 8, l |= 8;
        break;
      case Y:
        return e = an(12, n, t, l | 2), e.elementType = Y, e.lanes = u, e;
      case Z:
        return e = an(13, n, t, l), e.elementType = Z, e.lanes = u, e;
      case ce:
        return e = an(19, n, t, l), e.elementType = ce, e.lanes = u, e;
      case oe:
        return wa(n, l, u, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case X:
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
            m = 16, r = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = an(m, n, t, l), t.elementType = e, t.type = r, t.lanes = u, t;
  }
  function Mi(e, t, n, r) {
    return e = an(7, e, r, t), e.lanes = n, e;
  }
  function wa(e, t, n, r) {
    return e = an(22, e, r, t), e.elementType = oe, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function El(e, t, n) {
    return e = an(6, e, null, t), e.lanes = n, e;
  }
  function Cl(e, t, n) {
    return t = an(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function dp(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Za(0), this.expirationTimes = Za(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Za(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Tl(e, t, n, r, l, u, m, g, E) {
    return e = new dp(e, t, n, g, E), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = an(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, zo(u), e;
  }
  function fp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: F, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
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
            if (Bt(t.type)) {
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
      if (Bt(n)) return mc(e, n, t);
    }
    return t;
  }
  function Bd(e, t, n, r, l, u, m, g, E) {
    return e = Tl(n, r, !0, e, l, u, m, g, E), e.context = zd(null), n = e.current, r = $t(), l = ri(n), u = On(r, l), u.callback = t ?? null, ti(n, u, l), e.current.lanes = l, Es(e, l, r), Ut(e, r), e;
  }
  function Sa(e, t, n, r) {
    var l = t.current, u = $t(), m = ri(l);
    return n = zd(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(u, m), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ti(l, t, m), e !== null && (kn(e, l, m, u), ea(e, l, m)), m;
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
  function hp() {
    return null;
  }
  var Kd = typeof reportError == "function" ? reportError : function(e) {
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
      var t = Cu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Wn.length && t !== 0 && t < Wn[n].priority; n++) ;
      Wn.splice(n, 0, e), n === 0 && bu(e);
    }
  };
  function _l(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ca(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Ud() {
  }
  function mp(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var u = r;
        r = function() {
          var $ = Na(m);
          u.call($);
        };
      }
      var m = Bd(t, r, e, 0, null, !1, !1, "", Ud);
      return e._reactRootContainer = m, e[_n] = m.current, Ds(e.nodeType === 8 ? e.parentNode : e), Ei(), m;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var g = r;
      r = function() {
        var $ = Na(E);
        g.call($);
      };
    }
    var E = Tl(e, 0, !1, null, null, !1, !1, "", Ud);
    return e._reactRootContainer = E, e[_n] = E.current, Ds(e.nodeType === 8 ? e.parentNode : e), Ei(function() {
      Sa(t, E, n, r);
    }), E;
  }
  function Ta(e, t, n, r, l) {
    var u = n._reactRootContainer;
    if (u) {
      var m = u;
      if (typeof l == "function") {
        var g = l;
        l = function() {
          var E = Na(m);
          g.call(E);
        };
      }
      Sa(t, m, e, l);
    } else m = mp(n, t, e, l, r);
    return Na(m);
  }
  Nu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Ns(t.pendingLanes);
          n !== 0 && (qa(t, n | 1), Ut(t, ot()), (ze & 6) === 0 && (as = ot() + 500, qn()));
        }
        break;
      case 13:
        Ei(function() {
          var r = Ln(e, 1);
          if (r !== null) {
            var l = $t();
            kn(r, e, 1, l);
          }
        }), Ml(e, 1);
    }
  }, eo = function(e) {
    if (e.tag === 13) {
      var t = Ln(e, 134217728);
      if (t !== null) {
        var n = $t();
        kn(t, e, 134217728, n);
      }
      Ml(e, 134217728);
    }
  }, Eu = function(e) {
    if (e.tag === 13) {
      var t = ri(e), n = Ln(e, t);
      if (n !== null) {
        var r = $t();
        kn(n, e, t, r);
      }
      Ml(e, t);
    }
  }, Cu = function() {
    return We;
  }, Tu = function(e, t) {
    var n = We;
    try {
      return We = e, t();
    } finally {
      We = n;
    }
  }, un = function(e, t, n) {
    switch (t) {
      case "input":
        if (Re(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Ur(r);
              if (!l) throw Error(o(90));
              ie(r), Re(r, l);
            }
          }
        }
        break;
      case "textarea":
        Ie(e, n);
        break;
      case "select":
        t = n.value, t != null && rt(e, !!n.multiple, t, !1);
    }
  }, gr = xl, xs = Ei;
  var pp = { usingClientEntryPoint: !1, Events: [Vs, Wi, Ur, cn, Mn, xl] }, nr = { findFiberByHostInstance: ki, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, vp = { bundleType: nr.bundleType, version: nr.version, rendererPackageName: nr.rendererPackageName, rendererConfig: nr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: V.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = wr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: nr.findFiberByHostInstance || hp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ma = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ma.isDisabled && Ma.supportsFiber) try {
      Je = Ma.inject(vp), jt = Ma;
    } catch {
    }
  }
  return Ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = pp, Ht.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_l(t)) throw Error(o(200));
    return fp(e, t, null, n);
  }, Ht.createRoot = function(e, t) {
    if (!_l(e)) throw Error(o(299));
    var n = !1, r = "", l = Kd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Tl(e, 1, !1, null, null, n, !1, r, l), e[_n] = t.current, Ds(e.nodeType === 8 ? e.parentNode : e), new bl(t);
  }, Ht.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = wr(t), e = e === null ? null : e.stateNode, e;
  }, Ht.flushSync = function(e) {
    return Ei(e);
  }, Ht.hydrate = function(e, t, n) {
    if (!Ca(t)) throw Error(o(200));
    return Ta(null, e, t, !0, n);
  }, Ht.hydrateRoot = function(e, t, n) {
    if (!_l(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, l = !1, u = "", m = Kd;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (m = n.onRecoverableError)), t = Bd(t, null, e, 1, n ?? null, l, !1, u, m), e[_n] = t.current, Ds(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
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
  }, Ht.unstable_batchedUpdates = xl, Ht.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ca(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Ta(e, t, n, !1, r);
  }, Ht.version = "18.3.1-next-f1338f8080-20240426", Ht;
}
var Zd;
function Ep() {
  if (Zd) return Rl.exports;
  Zd = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (s) {
        console.error(s);
      }
  }
  return i(), Rl.exports = Np(), Rl.exports;
}
var qd;
function Cp() {
  if (qd) return ba;
  qd = 1;
  var i = Ep();
  return ba.createRoot = i.createRoot, ba.hydrateRoot = i.hydrateRoot, ba;
}
var Tp = Cp();
const Mp = (() => {
  const i = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], s = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], c = [64, 59, 55, 50, 45, 40], d = c.at(-1), f = { pentatonic: 15, "3nps": 17 }, p = 7, h = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], x = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], y = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], S = {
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
  }, b = 26, _ = 72, N = 30, w = 54, I = 34, D = 11, K = (b + _) / 2, V = N + (c.length - 1) * I + 30, B = (U) => _ + U * w, F = (U) => U === 0 ? K : B(U) - w / 2, O = (U) => N + U * I;
  function T(U, ne, q) {
    const ve = s.indexOf(i[U][0]) + Number(q.slice(-1)) - 1, z = ve % s.length, ie = o[z] + 12 * Math.floor(ve / s.length), ae = U + ne - ie;
    return s[z] + (ae < 0 ? "♭" : "♯").repeat(Math.abs(ae));
  }
  function Y(U) {
    return [...U.base, ...U.add].sort((ne, q) => ne[0] - q[0]);
  }
  function X(U, ne, q) {
    const ve = ne + (q ? 1 : 0), z = h[ve % h.length], ie = Math.min(...z.map(([Re]) => Re)), ae = Math.max(...z.map(([, Re]) => Re));
    let Se = (U - d % 12 + 12) % 12 - (q ? 8 : 5) + 12 * Math.floor(ve / h.length);
    return ie + Se < 0 && (Se += 12), ae + Se > f.pentatonic && (Se -= 12), {
      strings: z.map((Re) => Re.map((Xe) => Xe + Se)),
      start: ie + Se,
      end: ae + Se
    };
  }
  function xe(U, ne, q) {
    const ve = q[ne], z = (U + ve - d % 12 + 12) % 12, ie = d + z - ve, ae = c.map((de, Ne) => {
      const Se = ne + (c.length - 1 - Ne) * 3;
      return [Se, Se + 1, Se + 2].map((Re) => {
        const Xe = Math.floor(Re / q.length), He = q[Re % q.length];
        return ie + He + 12 * Xe - de;
      });
    });
    return {
      strings: ae,
      start: Math.min(...ae.map((de) => de[0])),
      end: Math.max(...ae.map((de) => de.at(-1)))
    };
  }
  function Ee(U, ne) {
    const q = [], ve = Math.ceil(-U.end / 12) * 12;
    for (let ie = ve; U.start + ie <= ne; ie += 12) {
      const ae = U.strings.map((Ne) => Ne.map((Se) => Se + ie).filter((Se) => Se >= 0 && Se <= ne)), de = ae.flat();
      q.push({
        strings: ae,
        start: Math.min(...de),
        end: Math.max(...de),
        partial: U.start + ie < 0 || U.end + ie > ne
      });
    }
    const z = q.filter((ie) => !ie.partial);
    return z.length ? z : q;
  }
  function Z(U) {
    return Y(U).length === p;
  }
  function ce(U, ne, q) {
    const ve = Z(ne);
    U.querySelector('[value="3nps"]').disabled = !ve, U.value = ve ? q ?? "3nps" : "pentatonic";
  }
  function H(U, ne, q, ve, z) {
    const ie = Y(ne).map(([ae]) => ae);
    return ve.map((ae) => {
      const de = ae - 1, Ne = q === "3nps" ? xe(U, de, ie) : X(U, de, ne.base === y), Se = z === void 0 ? [Ne] : Ee(Ne, z);
      return { number: ae, positions: Se };
    });
  }
  function ue(U, ne) {
    const q = U.getBoundingClientRect(), ve = U.querySelectorAll(ne);
    let z = 1 / 0;
    ve.forEach((ie) => {
      const ae = ie.getBoundingClientRect();
      let de = 0;
      ae.left < q.left ? de = ae.left - q.left - 8 : ae.right > q.right && (de = ae.right - q.right + 8), Math.abs(de) < Math.abs(z) && (z = de);
    }), Number.isFinite(z) && (U.scrollLeft += z);
  }
  function oe(U, ne = !1) {
    const q = U === "3nps" ? p : h.length;
    return Array.from({ length: q }, (ve, z) => {
      const ie = z + 1;
      return '<label class="box-toggle" data-box="' + ie + '"><input type="checkbox" value="' + ie + '"' + (ne && z === 0 ? " checked" : "") + "> Boksi " + ie + "</label>";
    }).join("");
  }
  function W(U, ne) {
    const q = Y(ne), ve = new Map(q.map(([ie, ae]) => [ie, T(U, ie, ae)])), z = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return q.flatMap(([ie, ae]) => z.flatMap(({ suffix: de, base: Ne }) => {
      const Se = Ne.map(([Re]) => ve.get((ie + Re) % 12));
      return Se.every(Boolean) ? {
        root: (U + ie) % 12,
        degree: Number(String(ae).replace(/\D/g, "")),
        name: Se[0] + de,
        notes: Se,
        base: Ne,
        add: []
      } : [];
    }));
  }
  function le(U, ne) {
    const q = U.base.map(([ie]) => (U.root + ie) % 12), ve = c.map((ie) => {
      const ae = [];
      for (let de = 0; de <= ne; de++) {
        const Ne = (ie + de) % 12;
        q.includes(Ne) && ae.push({ fret: de, pitch: Ne });
      }
      return ae;
    }), z = [];
    for (let ie = 0; ie <= ve.length - 3; ie++)
      for (const ae of ve[ie])
        for (const de of ve[ie + 1])
          if (ae.pitch !== de.pitch)
            for (const Ne of ve[ie + 2]) {
              if (Ne.pitch === ae.pitch || Ne.pitch === de.pitch) continue;
              const Se = [ae.fret, de.fret, Ne.fret], Re = Math.min(...Se), Xe = Math.max(...Se);
              if (Xe - Re > 3) continue;
              const He = Array(c.length).fill(null);
              He.splice(ie, 3, ...Se), z.push({ strings: He, low: Re, high: Xe });
            }
    return z.sort((ie, ae) => ie.high - ae.high || ie.low - ae.low);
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
  function j(U, ne) {
    const q = te[U + ":" + ne];
    if (q) return { frets: q, barre: null };
    let ve = null;
    return C.forEach(({ string: z, openPC: ie, shapes: ae }) => {
      const de = ae[ne];
      if (!de) return;
      let Ne = (U - ie + 12) % 12;
      if (Ne + Math.min(...de.filter((Xe) => Xe !== null)) < 0 && (Ne += 12), ve && ve.fret <= Ne) return;
      const Se = de.map((Xe) => Xe === null ? null : Ne + Xe), Re = Ne > 0 && de.at(-1) === 0 ? { fret: Ne, from: z, to: de.length - 1 } : null;
      ve = { fret: Ne, frets: Se, barre: Re };
    }), ve && { frets: ve.frets, barre: ve.barre };
  }
  function se(U, { frets: ne, barre: q }, ve) {
    const Se = [...c].reverse(), Re = ne.filter((Ie) => Ie > 0), He = !Re.length || Math.max(...Re) <= 4 && (ne.includes(0) || Math.min(...Re) === 1) ? 1 : Math.min(...Re), et = (Ie) => 24 + Ie * 14, rt = (Ie) => 30 + (Ie - He) * 18 + 18 / 2, gt = 102;
    let Qe = '<svg class="chord-svg" viewBox="0 0 108 ' + (gt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ve + "-ote paksusta kielestä ohueen: " + ne.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      Qe += '<line class="' + (Ie === 0 && He === 1 ? "nut" : "fret") + '" x1="' + et(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + et(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return ne.forEach((Ie, Ze) => {
      Qe += '<line class="string" x1="' + et(Ze) + '" y1="30" x2="' + et(Ze) + '" y2="' + gt + '"/>';
    }), He > 1 && (Qe += '<text class="fret-label" x="15" y="' + (rt(He) + 4) + '">' + He + "</text>"), q && (Qe += '<rect class="barre" x="' + (et(q.from) - 6.5) + '" y="' + (rt(q.fret) - 6.5) + '" width="' + ((q.to - q.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ne.forEach((Ie, Ze) => {
      if (Ie === null) {
        Qe += '<text class="marker" x="' + et(Ze) + '" y="22">×</text>';
        return;
      }
      const pt = (Se[Ze] + Ie) % 12 === U;
      if (Ie === 0) {
        Qe += '<circle class="open' + (pt ? " root-open" : "") + '" cx="' + et(Ze) + '" cy="18" r="4.5"/>';
        return;
      }
      q && Ie === q.fret && Ze >= q.from && Ze <= q.to && !pt || (Qe += '<circle class="' + (pt ? "root" : "tone") + '" cx="' + et(Ze) + '" cy="' + rt(Ie) + '" r="6.5"/>');
    }), Qe + "</svg>";
  }
  function fe(U, ne) {
    const q = new URLSearchParams(location.search), ve = i.indexOf(q.get("toonikka")), z = q.get("asteikko");
    return {
      rootPC: ve === -1 ? U : ve,
      scaleId: Object.hasOwn(S, z) ? z : ne
    };
  }
  function we(U, ne, q) {
    return U + "?" + new URLSearchParams({ toonikka: i[ne], asteikko: q });
  }
  function G(U, ne, q, {
    boxes: ve = [],
    onlyBoxNotes: z = !1,
    automatic: ie = !0,
    focusDegree: ae = "",
    grip: de = null,
    barre: Ne = null,
    label: Se = i[U] + " " + ne.name,
    notes: Re = null,
    targets: Xe = !1,
    muteFret: He = null
  } = {}) {
    const et = B(q), rt = et + 48, gt = rt + 28, Qe = N - 14, Ie = O(c.length - 1) + 14, Ze = Ie - Qe, pt = ie ? 680 : Math.ceil(gt * 0.64), Zt = ve.flatMap((be) => be.positions), It = {};
    ne.base.forEach(([be, _e]) => It[(U + be) % 12] = { deg: _e, added: !1 }), ne.add.forEach(([be, _e]) => It[(U + be) % 12] = { deg: _e, added: !0 });
    const qt = c.map((be, _e) => !!de && de[_e] === null), Gt = !!de && He !== null, Rt = x.filter((be, _e) => qt[_e]).reverse(), yn = Se + ". " + q + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Rt.length ? " Soittamatta jäävät kielet: " + Rt.join(", ") + "." : "");
    let Ce = '<svg viewBox="0 0 ' + gt + " " + V + '" style="min-width:' + pt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Xe ? "group" : "img") + '" aria-label="' + yn + '">';
    Ce += '<rect x="' + b + '" y="' + Qe + '" width="' + (_ - b) + '" height="' + Ze + '" rx="6" fill="#2a2338"/>', Ce += '<rect x="' + _ + '" y="' + Qe + '" width="' + (et - _) + '" height="' + Ze + '" fill="#231a12"/>', Ce += '<rect x="' + et + '" y="' + Qe + '" width="' + (gt - et - 4) + '" height="' + Ze + '" rx="8" fill="#32251e"/>';
    for (let be = 1; be <= q; be++)
      Ce += '<line x1="' + B(be) + '" y1="' + Qe + '" x2="' + B(be) + '" y2="' + Ie + '" stroke="#6f5b47" stroke-width="2"/>';
    Ce += '<rect x="' + (_ - 3) + '" y="' + Qe + '" width="6" height="' + Ze + '" rx="2" fill="#d8cbb6"/>', Ce += '<rect x="' + (rt - 11) + '" y="' + (Qe + 3) + '" width="22" height="' + (Ze - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', Ce += '<rect x="' + (rt - 4) + '" y="' + (Qe + 7) + '" width="3" height="' + (Ze - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const ln = (Qe + Ie) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((be) => be <= q).forEach((be) => Ce += '<circle cx="' + F(be) + '" cy="' + ln + '" r="5.5" fill="#7a6550"/>');
    for (let be = 12; be <= q; be += 12)
      Ce += '<circle cx="' + F(be) + '" cy="' + (ln - I) + '" r="5.5" fill="#7a6550"/>', Ce += '<circle cx="' + F(be) + '" cy="' + (ln + I) + '" r="5.5" fill="#7a6550"/>';
    Ce += '<text x="' + K + '" y="' + (V - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', Ce += '<text x="' + _ + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', Ce += '<text x="' + rt + '" y="' + (V - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let be = 1; be <= q; be++)
      Ce += '<text x="' + F(be) + '" y="' + (V - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + be + "</text>";
    if (ve.forEach(({ number: be, positions: _e }) => {
      _e.forEach((Le) => {
        const Ge = Le.partial ? "box-highlight box-partial" : "box-highlight";
        Ce += '<g class="' + Ge + '" data-box="' + be + '" aria-hidden="true">';
        const at = Le.strings.find((Nt) => Nt.length), un = (F(at[0]) + F(at.at(-1))) / 2;
        Ce += '<text class="box-number" x="' + un + '" y="12">' + be + "</text>", Le.strings.forEach((Nt, Lt) => {
          if (!Nt.length) return;
          const Tn = F(Nt[0]) - 16, cn = F(Nt.at(-1)) - F(Nt[0]) + 32;
          Ce += '<rect class="box-band" x="' + Tn + '" y="' + (O(Lt) - 14) + '" width="' + cn + '" height="28" rx="14"/>';
        }), Ce += "</g>";
      });
    }), c.forEach((be, _e) => {
      const Le = 1 + _e * 0.45, Ge = O(_e), at = qt[_e] && !Gt;
      at ? Ce += '<text class="muted-mark" x="' + K + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : qt[_e] && He === 0 || (Ce += '<line x1="' + (b + 4) + '" y1="' + Ge + '" x2="' + (_ - 4) + '" y2="' + Ge + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Ce += "<g" + (at ? ' opacity=".35"' : "") + ">", Ce += '<line x1="' + _ + '" y1="' + Ge + '" x2="' + (rt + 5) + '" y2="' + Ge + '" stroke="#b9b9c4" stroke-width="' + Le.toFixed(2) + '"/>', Ce += '<circle cx="' + (rt + 5) + '" cy="' + Ge + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', Ce += "</g>", Ce += '<text x="13" y="' + (Ge + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[_e] + "</text>";
    }), de && Ne && Ne.fret >= 1 && Ne.fret <= q) {
      const be = O(Ne.from), _e = O(Ne.to), Le = Math.min(be, _e) - 6, Ge = Math.max(be, _e) + 6;
      Ce += '<rect class="barre-indicator" x="' + (F(Ne.fret) - 7) + '" y="' + Le + '" width="14" height="' + (Ge - Le) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Xe && (Ce += '<g class="fret-targets">', c.forEach((be, _e) => {
      for (let Le = 0; Le <= q; Le++) {
        const Ge = Le ? x[_e] + "-kieli, " + Le + ". nauha" : "vapaa " + x[_e] + "-kieli", at = Le ? w : _ - b - 6;
        Ce += '<rect class="fret-target" role="button" tabindex="0" data-string="' + _e + '" data-fret="' + Le + '" data-midi="' + (be + Le) + '" aria-label="' + Ge + '" x="' + (F(Le) - at / 2) + '" y="' + (O(_e) - I / 2) + '" width="' + at + '" height="' + I + '" fill="transparent"/>';
      }
    }), Ce += "</g>"), (Re ?? []).forEach(({ string: be, fret: _e, label: Le, kind: Ge }) => {
      Ce += '<g class="octave-note octave-' + Ge + '">', Ce += '<circle cx="' + F(_e) + '" cy="' + O(be) + '" r="' + D + '"/>', Ce += '<text x="' + F(_e) + '" y="' + (O(be) + 3.5) + '" font-size="' + (Le.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Le + "</text>", Ce += "</g>";
    }), de && (Ce += '<g class="grip-notes">'), (Re ? [] : c).forEach((be, _e) => {
      for (let Le = 0; Le <= q; Le++) {
        const Ge = (be + Le) % 12;
        if (!(Ge in It) || de && de[_e] !== Le || z && !Zt.some(({ strings: cn }) => {
          const Mn = cn[_e];
          return Mn.length > 0 && Le >= Mn[0] && Le <= Mn.at(-1);
        })) continue;
        const at = It[Ge], un = at.deg === "1", Nt = at.added ? "#f0a13c" : un ? "#4b2fd6" : "#6d4aff", Lt = at.added ? "#1a1430" : "#fff";
        at.deg === ae && (Ce += '<circle class="focus-note" cx="' + F(Le) + '" cy="' + O(_e) + '" r="14.5"/>');
        const Tn = de ? ' data-string="' + (_e + 1) + '" data-fret="' + Le + '" data-degree="' + at.deg + '"' : "";
        Ce += "<circle" + Tn + ' cx="' + F(Le) + '" cy="' + O(_e) + '" r="' + D + '" fill="' + Nt + '" stroke="' + (un ? "#fff" : "#1a1430") + '" stroke-width="' + (un ? 2.5 : 1) + '"/>', Ce += '<text x="' + F(Le) + '" y="' + (O(_e) + 3.5) + '" font-size="' + (at.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Lt + '" text-anchor="middle">' + at.deg + "</text>";
      }
    }), de && (Ce += "</g>"), Gt && qt.forEach((be, _e) => {
      if (!be) return;
      const Le = F(He), Ge = O(_e);
      Ce += '<g class="muted-mark grip-mute" data-string="' + (_e + 1) + '" data-fret="' + He + '">', Ce += '<circle cx="' + Le + '" cy="' + Ge + '" r="9" fill="' + (He === 0 ? "#2a2338" : "#231a12") + '"/>', Ce += '<text x="' + Le + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Ce += "</g>";
    }), Ce += "</svg>", Ce;
  }
  return {
    CHROM: i,
    OPEN_PITCHES: c,
    PENT_MAJ: y,
    SCALES: S,
    noteName: T,
    scaleNotes: Y,
    scaleTriads: W,
    triadGrips: le,
    chordGrip: j,
    renderChordDiagram: se,
    selectionFromURL: fe,
    selectionHref: we,
    renderBoard: G,
    BOX_FRETS: f,
    supportsThreeNoteBoxes: Z,
    syncBoxSystem: ce,
    fingeringBoxes: H,
    boxOptions: oe,
    revealPositions: ue
  };
})();
globalThis.MusicMapFretboard = Mp;
function $l(i) {
  return 440 * Math.pow(2, (i - 69) / 12);
}
function bp(i) {
  return 69 + 12 * Math.log2(i / 440);
}
function _p(i) {
  const s = bp(i), o = Math.round(s), c = (s - o) * 100;
  return { midi: o, cents: c };
}
const De = globalThis.MusicMapFretboard, Be = (i) => (i % 12 + 12) % 12, Ap = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Pp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Pe = (i, s = !1, o = !1) => (s ? Pp : Ap)[Be(i)] + (o ? Math.floor(i / 12) - 1 : ""), ci = (i) => De.CHROM[Be(i)], ur = (i, s, o) => De.noteName(Be(i), s, o);
function Rp(i, s) {
  const o = Math.floor(i / 12) - 1;
  return s[0] === "B" && Be(i) < 2 ? o - 1 : s[0] === "C" && Be(i) > 9 ? o + 1 : o;
}
const Xt = ["ohut E", "B", "G", "D", "A", "paksu E"], mu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Uf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], Lp = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Ri = (i) => i === 0 ? "vapaa kieli" : `${i}. nauha`, Fe = (i, s) => ({ string: i, fret: s, midi: De.OPEN_PITCHES[i] + s });
function gs(i, s, o) {
  return [...i].sort((c, d) => c - d).flatMap((c) => Array.from({ length: Math.max(0, o - s + 1) }, (d, f) => Fe(c, s + f)));
}
const Ue = (i) => `${i.string}:${i.fret}`, Pi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Hf = (i, s) => s === "maj" ? `${ci(i)}-duurisointu` : s === "min" ? `${ci(i)}-mollisointu` : `${ci(i)}7-sointu`, cr = [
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
], ef = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Gf(i, s) {
  const o = ef[s] ?? ef.E, c = Be(i - o.root);
  return o.frets.flatMap((d, f) => d === null ? [] : [Fe(f, d + c)]);
}
const Yl = "writes", Wf = "writeRevision", Qf = "writeId", Li = 2e3, Op = 5e3, Yf = 2e3;
let bi;
function pr() {
  if (bi) return bi;
  const i = new Promise((s, o) => {
    let c = !0;
    const d = () => {
      c = !1, clearTimeout(p);
    }, f = (k) => {
      d(), o(new Error(k));
    }, p = setTimeout(() => f("Selaintietokanta ei vastannut."), Li), h = () => f("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      k.onupgradeneeded = (x) => {
        c ? x.oldVersion === 0 && k.result.createObjectStore(Yl) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const x = k.result;
        if (!c) {
          x.close();
          return;
        }
        d(), x.onversionchange = x.onclose = () => {
          x.close(), bi === i && (bi = void 0);
        }, s(x);
      }, k.onerror = k.onblocked = h;
    } catch {
      h();
    }
  });
  return bi = i, i.catch(() => {
    bi === i && (bi = void 0);
  }), i;
}
const $p = new Uint32Array([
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
  const s = new TextEncoder().encode(i), o = s.length + 9 + 63 >>> 6, c = new Uint32Array(o * 16);
  for (let h = 0; h < s.length; h++) c[h >>> 2] |= s[h] << 24 - (h & 3) * 8;
  c[s.length >>> 2] |= 128 << 24 - (s.length & 3) * 8;
  const d = s.length * 8;
  c[o * 16 - 1] = d >>> 0, c[o * 16 - 2] = Math.floor(d / 4294967296);
  const f = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), p = new Uint32Array(64);
  for (let h = 0; h < o; h++) {
    for (let w = 0; w < 16; w++) p[w] = c[h * 16 + w];
    for (let w = 16; w < 64; w++) {
      const I = p[w - 15], D = p[w - 2];
      p[w] = p[w - 16] + ((I >>> 7 | I << 25) ^ (I >>> 18 | I << 14) ^ I >>> 3) + p[w - 7] + ((D >>> 17 | D << 15) ^ (D >>> 19 | D << 13) ^ D >>> 10);
    }
    let k = f[0], x = f[1], v = f[2], y = f[3], S = f[4], b = f[5], _ = f[6], N = f[7];
    for (let w = 0; w < 64; w++) {
      const I = N + ((S >>> 6 | S << 26) ^ (S >>> 11 | S << 21) ^ (S >>> 25 | S << 7)) + (S & b ^ ~S & _) + $p[w] + p[w] | 0, D = ((k >>> 2 | k << 30) ^ (k >>> 13 | k << 19) ^ (k >>> 22 | k << 10)) + (k & x ^ k & v ^ x & v) | 0;
      N = _, _ = b, b = S, S = y + I | 0, y = v, v = x, x = k, k = I + D | 0;
    }
    f[0] += k, f[1] += x, f[2] += v, f[3] += y, f[4] += S, f[5] += b, f[6] += _, f[7] += N;
  }
  return Array.from(f, (h) => h.toString(16).padStart(8, "0")).join("");
}
function fs(i) {
  try {
    const s = JSON.parse(i ?? "null"), o = s?.[Wf];
    return {
      version: s?.version,
      id: s?.[Qf],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function Fp(i, s, o) {
  return s === void 0 ? i : { ...i, [Wf]: s, [Qf]: o };
}
function Ip(i) {
  return i ? "revision" in i ? { last: { ...i, version: fs(i.raw ?? null).version } } : i : {};
}
function Ra(i, s) {
  return i.revision === s.revision && i.id === s.id;
}
function Cn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Ha(i, s, o, c) {
  return new Promise((d, f) => {
    const p = o - Date.now();
    if (p <= 0) {
      f(Cn());
      return;
    }
    const h = i.transaction(Yl, "readwrite", { durability: "strict" });
    let k = !0, x;
    const v = () => {
      k = !1, clearTimeout(S);
    }, y = (b) => {
      if (k) {
        v();
        try {
          h.abort();
        } catch {
        }
        f(b);
      }
    }, S = setTimeout(() => y(Cn()), p);
    h.oncomplete = () => {
      k && (v(), d(x));
    }, h.onabort = () => {
      k && (v(), f(h.error ?? Cn()));
    };
    try {
      const b = h.objectStore(Yl), _ = b.get(s);
      _.onsuccess = () => {
        if (k) {
          if (Date.now() >= o) {
            y(Cn());
            return;
          }
          try {
            x = c(Ip(_.result), b);
          } catch (N) {
            y(N);
          }
        }
      };
    } catch (b) {
      y(b);
    }
  });
}
function pu(i, s) {
  if (i === null) return "tyhja";
  let o;
  try {
    o = JSON.parse(i);
  } catch {
    return "rikkinainen";
  }
  return !o || typeof o != "object" || Array.isArray(o) ? "rikkinainen" : s ? s.includes(o.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function Dp(i, s) {
  const o = new Set((i.known ?? []).map((d) => d.digest)), c = i.confirmed?.predecessor;
  return c && o.add(c), s !== void 0 && o.add(di(s)), o;
}
function Jl(i, s, o, c, d) {
  if (o === s) return { kind: "ajantasainen" };
  if (o === null) return { kind: "puuttuu" };
  const f = di(o);
  if (Dp(i, d).has(f)) return { kind: "vanhempi", digest: f };
  const p = i.kept?.find((k) => k.digest === f);
  if (p) return { kind: p.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: f };
  const h = pu(o, c);
  return { kind: h === "tunnettu" ? "eriava" : h === "tyhja" ? "puuttuu" : h, digest: f };
}
const Xl = (i) => i === "eriava" || i === "tuntematon" || i === "rikkinainen";
function La(i, s, o, c, d) {
  const f = i ?? [];
  return f.some((p) => p.digest === o) ? f : [...f, { digest: o, raw: s, reason: c, at: Date.now(), revision: d }].slice(-3);
}
function Fl(i, ...s) {
  let o = i ?? [];
  for (const c of s)
    c && !o.some((d) => d.digest === c.digest) && (o = [...o, c]);
  return o.slice(-16);
}
function us(i, s, o, c) {
  const d = {
    raw: o,
    mirrored: s === "ajantasainen",
    mirror: s,
    kept: (i.kept ?? []).map(({ digest: f, reason: p, at: h, raw: k }) => ({ digest: f, reason: p, at: h, bytes: k.length }))
  };
  return i.ambiguous && (d.ambiguous = i.ambiguous), c && (d.unknown = c), d;
}
function Ai(i) {
  const s = {};
  for (const [o, c] of Object.entries(i))
    c !== void 0 && !(Array.isArray(c) && !c.length) && (s[o] = c);
  return s;
}
function Jf(i, s, o) {
  const c = fs(s), d = i.intent;
  let f = i.ambiguous;
  const p = Math.max(i.last?.revision ?? 0, d?.revision ?? 0, c.revision ?? 0), h = Date.now() - o >= Yf;
  if (d && Ra(d, c)) return { raw: s, floor: p, ambiguous: f };
  if (d) {
    if (!h) return { raw: s, floor: p, ambiguous: f, wait: !0 };
    f = { kind: "aie", revision: d.revision, id: d.id, mirror: s === null ? null : di(s), at: Date.now() };
  }
  const k = i.last;
  return !k || Ra(k, c) ? { raw: s, floor: p, ambiguous: f } : k.raw !== void 0 && Ra(k, fs(k.raw)) ? { raw: k.raw, floor: p, ambiguous: f, predecessor: k.predecessor, authoritative: !0 } : h ? (f ??= { kind: "kuittaus", revision: k.revision, id: k.id, mirror: s === null ? null : di(s), at: Date.now() }, { raw: s, floor: p, ambiguous: f }) : { raw: s, floor: p, ambiguous: f, wait: !0 };
}
const Xf = /* @__PURE__ */ Symbol("näkyvyysraja");
function Zf(i, s) {
  try {
    return i.getItem(s);
  } catch {
    return;
  }
}
function zp(i, s, o, c, d, f, p, h) {
  const k = Zf(c, o);
  if (h.forget && k === void 0) throw Cn();
  const x = i.confirmed;
  let { kept: v, known: y, ambiguous: S } = i, b, _;
  if (x) {
    if (b = x.raw, _ = x.revision, k !== void 0) {
      const K = Jl(i, x.raw, k, h.versions);
      Xl(K.kind) && (v = La(v, k, K.digest, K.kind, x.revision));
    }
    y = Fl(
      y,
      { revision: x.revision, digest: x.digest ?? di(x.raw) },
      x.predecessor ? { revision: 0, digest: x.predecessor } : void 0
    );
  } else {
    if (k === void 0) throw Cn();
    const K = Jf(i, k, p);
    if (K.wait) return Xf;
    if ({ raw: b, floor: _, ambiguous: S } = K, K.authoritative) {
      const V = Jl(i, b, k, h.versions, K.predecessor);
      Xl(V.kind) && (v = La(v, k, V.digest, V.kind, _));
    }
  }
  const N = b === null ? null : x?.digest ?? di(b);
  !x && N && (y = Fl(y, { revision: fs(b).revision ?? 0, digest: N }));
  const w = pu(b, h.versions);
  if (h.replace !== void 0 ? h.replace !== N : w === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const I = Math.max(_, fs(b).revision ?? 0, S?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(I)) throw Cn();
  const D = d(b, I, f);
  if (D === void 0) {
    const K = Ai(x ? { ...i, kept: v, known: i.known } : { ...i, intent: S && i.intent ? void 0 : i.intent, ambiguous: S, kept: v });
    return JSON.stringify(K) !== JSON.stringify(Ai(i)) && s.put(K, o), { raw: b };
  }
  if (!Ra({ revision: I, id: f }, fs(D))) throw Cn();
  if (b !== null && (w === "tuntematon" || w === "rikkinainen") && (v = La(v, b, N, w, _)), h.forget) {
    const K = [...i.kept ?? [], ...v ?? []].filter((V) => V.reason !== "tuntematon");
    y = Fl(y, ...K.map((V) => ({ revision: 0, digest: V.digest }))), v = void 0, S = void 0;
  }
  return s.put(Ai({
    confirmed: { revision: I, id: f, raw: D, predecessor: N, mirrored: !1, digest: di(D) },
    known: y,
    kept: v,
    ambiguous: S
  }), o), { raw: D };
}
const qf = /* @__PURE__ */ Symbol("julkaise uudelleen");
function Bp(i, s, o, c, d, f) {
  const p = i.confirmed, h = Zf(c, o);
  if (!p) {
    if (h === void 0) throw Cn();
    const y = Jf(i, h, f), b = pu(y.raw, d.versions) === "tuntematon" && y.raw !== null ? { digest: di(y.raw), where: "tallenne" } : void 0;
    return us(
      { ...i, ambiguous: y.wait ? i.ambiguous : y.ambiguous },
      y.raw === h ? "ajantasainen" : "odottaa",
      y.raw,
      b
    );
  }
  if (h === void 0) return us(i, "lukuvirhe", p.raw);
  const k = Jl(i, p.raw, h, d.versions), x = d.forget && (k.kind === "eriava" || k.kind === "rikkinainen");
  if (Xl(k.kind) && !x && !i.kept?.some((y) => y.digest === k.digest))
    return s.put(Ai({ ...i, kept: La(i.kept, h, k.digest, k.kind, p.revision) }), o), qf;
  if (k.kind === "tuntematon" && d.replace !== k.digest)
    return us(i, "tuntematon", p.raw, { digest: k.digest, where: "peili" });
  if (k.kind !== "ajantasainen")
    try {
      c.setItem(o, p.raw);
    } catch {
      return us(i, "odottaa", p.raw);
    }
  const v = p.mirrored ? i : { ...i, confirmed: { ...p, mirrored: !0 } };
  return v !== i && s.put(Ai(v), o), us(v, "ajantasainen", p.raw);
}
async function Ga(i, s, o, c, d = {}) {
  const f = Date.now();
  for (let p = 0; p < 3; p++) {
    const h = await Ha(i, s, c, (k, x) => Bp(k, x, s, o, d, f));
    if (h !== qf) return h;
  }
  throw Cn();
}
const Vp = (i) => new Promise((s) => setTimeout(s, i));
function Kp(i, s, o, c = {}) {
  return vr(i, async () => {
    const d = await pr();
    return Ga(d, i, s, Date.now() + Li, { versions: c.versions });
  }, o);
}
function Up(i, s, o, c, d = {}) {
  return vr(i, async () => {
    const f = await pr(), p = Date.now();
    let h = p + Li;
    const k = crypto.randomUUID();
    let x;
    for (; !x; ) {
      const v = await Ha(
        f,
        i,
        h,
        (y, S) => zp(y, S, i, s, o, k, p, d)
      );
      v !== Xf ? x = v : (h = Math.max(h, p + Yf + Li), await Vp(25));
    }
    try {
      return await Ga(f, i, s, Math.max(h, Date.now() + 500), d);
    } catch {
      return { ...us({}, "odottaa", x.raw), unread: !0 };
    }
  }, c);
}
function Hp(i, s) {
  return vr(i, async () => {
    const o = await pr();
    return Ha(o, i, Date.now() + Li, (c) => ({ copies: c.kept ?? [], ambiguous: c.ambiguous }));
  }, s);
}
function Gp(i) {
  const s = { digests: i.kept.filter((o) => o.reason !== "tuntematon").map((o) => o.digest) };
  if (i.ambiguous) {
    const { kind: o, revision: c, id: d } = i.ambiguous;
    s.ambiguous = { kind: o, revision: c, id: d };
  }
  return s;
}
const Wp = (i, s) => i.kind === s.kind && i.revision === s.revision && i.id === s.id;
function Qp(i, s, o, c, d = {}) {
  return vr(i, async () => {
    const f = await pr(), p = Date.now() + Li, h = new Set(o.digests);
    return await Ha(f, i, p, (k, x) => {
      const v = k.kept?.filter((S) => !h.has(S.digest)), y = k.ambiguous && o.ambiguous && Wp(k.ambiguous, o.ambiguous) ? void 0 : k.ambiguous;
      (v?.length !== k.kept?.length || y !== k.ambiguous) && x.put(Ai({ ...k, kept: v, ambiguous: y }), i);
    }), Ga(f, i, s, p, { versions: d.versions });
  }, c);
}
function Yp(i, s, o, c, d = {}) {
  return vr(i, async () => {
    const f = await pr();
    return Ga(f, i, s, Date.now() + Li, { versions: d.versions, replace: o });
  }, c);
}
async function vr(i, s, o) {
  if (!o) return s();
  const c = new AbortController();
  let d = !1, f;
  try {
    return await new Promise((p, h) => {
      f = setTimeout(() => {
        h(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), c.abort();
      }, Op), o.request(i, { signal: c.signal }, () => {
        if (!c.signal.aborted)
          return d = !0, clearTimeout(f), s().then(p, h);
      }).catch(h);
    });
  } catch (p) {
    if (clearTimeout(f), d || c.signal.aborted) throw p;
    return s();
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
}, ui = (i, s, o, c) => typeof i == "number" && Number.isFinite(i) ? Math.max(s, Math.min(o, i)) : c, Nn = (i, s, o) => s.includes(i) ? i : o;
function dr(i) {
  const s = { ...Oa };
  s.mode = Nn(i.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], s.mode), s.strings = Array.isArray(i.strings) ? [...new Set(i.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, c) => o - c) : s.strings, s.strings.length || (s.strings = [...Oa.strings]), s.min = Math.round(ui(i.min, 0, 24, s.min)), s.max = Math.round(ui(i.max, s.min, 24, Math.max(s.min, s.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof i[o] == "boolean" && (s[o] = i[o]);
  return s.check = Nn(i.check, ["class", "pitch"], s.check), s.input = Nn(i.input, ["mic", "board"], s.input), s.rounds = [0, 10, 20].includes(i.rounds) ? i.rounds : s.rounds, s.root = Math.round(ui(i.root, 0, 11, s.root)), s.scale = typeof i.scale == "string" && Object.hasOwn(De.SCALES, i.scale) ? i.scale : s.scale, s.box = Math.round(ui(i.box, 0, 5, s.box)), s.order = Nn(i.order, ["random", "up", "down"], s.order), s.chord = Nn(i.chord, ["maj", "min", "dom7"], s.chord), s.chordTone = Nn(i.chordTone, ["build", "random", "1", "3", "5", "7"], s.chordTone), s.chord !== "dom7" && s.chordTone === "7" && (s.chordTone = "build"), s.shape = Nn(i.shape, ["C", "A", "G", "E", "D"], s.shape), s.intervals = Array.isArray(i.intervals) ? [...new Set(i.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, c) => o - c) : s.intervals, s.intervals.length || (s.intervals = [...Oa.intervals]), s.direction = Nn(i.direction, ["up", "down", "both"], s.direction), s.hints = Nn(i.hints, ["off", "always", "fade"], s.hints), s.activity = Nn(i.activity, ["play", "degree"], s.activity), s.minRms = ui(i.minRms, 1e-3, 0.15, s.minRms), s.clarity = ui(i.clarity, 0.85, 0.99, s.clarity), s.stability = ui(i.stability, 120, 800, s.stability), s.cents = ui(i.cents, 10, 45, s.cents), s.device = typeof i.device == "string" ? i.device.slice(0, 256) : "", s;
}
function tf(i, s) {
  const o = new URLSearchParams(i), c = { ...s };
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
  return dr(c);
}
function Jp(i) {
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
    kielet: i.strings.map((s) => s + 1).join(","),
    intervallit: i.intervals.join(","),
    kromaattinen: i.accidentals ? "1" : "0",
    alennukset: i.flats ? "1" : "0",
    kertaus: i.weak ? "1" : "0",
    vertailu: i.reference ? "1" : "0"
  });
}
const Oi = (i) => i.mode === "ear-note" ? "note" : ["scale", "chord"].includes(i.mode) && i.activity === "degree" ? "degree" : i.input, Dn = (i) => i.mode === "scale" && i.order !== "random", eh = (i) => ["note", "degree"].includes(Oi(i)) ? "class" : Dn(i) ? "pitch" : i.check, _a = (i) => Oi(i) === "mic", In = "musiikin-kartta:harjoittelu", vu = 3, sr = [1, 2, vu], $a = () => ({ version: vu, settings: { ...Oa }, stats: {}, recent: [], sessions: [] }), th = (i) => `${i.input}:${i.check}:${i.hint ? "guided" : "solo"}:${i.item}`, on = (i) => typeof i == "number" && Number.isFinite(i) && i >= 0;
function Xp(i) {
  return !!i && ["attempts", "correct", "totalMs", "lastSeen"].every((s) => on(i[s])) && i.correct <= i.attempts && (i.errors === void 0 || on(i.errors)) && (i.ema === void 0 || on(i.ema) && i.ema <= 1) && (i.emaMs === void 0 || on(i.emaMs));
}
function Zp(i) {
  return !!i && typeof i.id == "string" && on(i.count) && on(i.first) && i.first <= i.count && on(i.ms) && on(i.at) && (i.solo === void 0 || on(i.solo) && i.solo <= i.count) && (i.soloFirst === void 0 || on(i.soloFirst) && i.soloFirst <= (i.solo ?? i.count));
}
function Il(i) {
  if (!i) return $a();
  const s = JSON.parse(i);
  if (!s || ![1, 2, 3].includes(s.version) || !s.stats || typeof s.stats != "object" || Array.isArray(s.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(s.stats).some((p) => !Xp(p))) throw new Error("Virheellisiä tilastoja");
  if (s.recent !== void 0 && (!Array.isArray(s.recent) || s.recent.some((p) => !p || typeof p.id != "string" || !on(p.ms)))) throw new Error("Virheellisiä tuloksia");
  if (s.sessions !== void 0 && (!Array.isArray(s.sessions) || s.sessions.some((p) => !Zp(p)))) throw new Error("Virheellisiä kierroksia");
  const o = s.version < 3, c = dr(s.settings ?? {}), d = o && s.settings?.hints !== "always" && s.settings?.hints !== "off";
  d && (c.hints = "off");
  const f = {
    version: vu,
    settings: c,
    stats: Object.fromEntries(Object.entries(s.stats).map(([p, h]) => [p, { ...h, errors: h.errors ?? 0 }])),
    recent: (s.recent ?? []).slice(-500),
    sessions: (s.sessions ?? []).slice(-200)
  };
  return (d || s.notice === "hints-default") && (f.notice = "hints-default"), on(s.replacedAt) && (f.replacedAt = s.replacedAt), f;
}
const nf = 2500, qp = 8e3, sf = 0.3, fr = (i) => i.ema ?? i.correct / i.attempts, hr = (i) => i.emaMs ?? i.totalMs / i.attempts;
function ku(i) {
  if (!i?.attempts) return null;
  const s = Math.max(0, Math.min(1, 1 - (hr(i) - nf) / (qp - nf)));
  return fr(i) * 0.65 + s * 0.35;
}
function ev(i) {
  return !i || i.attempts < 3 ? 3 : 0.25 + (1 - ku(i)) * 3;
}
class rf {
  constructor(s, o) {
    this.storage = s, this.locks = o;
    try {
      this.show(s?.getItem(In) ?? null);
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
    this.listeners.forEach((s) => s());
  }
  warn() {
    this.evidenceRead = !1, this.warning = "Selaintallennusta ei voitu vahvistaa. Auki olevan kierroksen vahvistamattomat vastaukset voi ladata erikseen.";
  }
  subscribe(s) {
    return this.listeners.add(s), () => {
      this.listeners.delete(s);
    };
  }
  get unconfirmedResults() {
    return [...this.pending.values()].filter(({ failed: s, result: o }) => s && o.at > (this.data.replacedAt ?? -1) && !this.data.recent.some((c) => c.id === o.id)).map(({ result: s }) => ({ result: s }));
  }
  show(s) {
    this.data = Il(s), this.cached = s;
  }
  applyResult(s) {
    const { mirror: o, kept: c, ambiguous: d, unknown: f } = s;
    this.evidence = s.unread ? { ...this.evidence, mirror: o } : { mirror: o, kept: c, ambiguous: d, unknown: f }, this.evidenceRead = !s.unread, this.stored = s.raw;
    try {
      this.show(s.raw);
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
      return this.applyResult(await Kp(In, this.storage, this.locks, { versions: sr })), !0;
    } catch {
      return this.warn(), !1;
    }
  }
  async recover() {
    await this.recovered();
  }
  evidenceAction(s) {
    const o = this.storage;
    return !o || !this.ordered ? Promise.resolve() : (this.queue = this.queue.then(async () => {
      try {
        this.applyResult(await s(o));
      } catch {
        this.warn();
      }
      this.notify();
    }), this.queue);
  }
  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne yhtenä vientitiedostona. */
  async evidenceExport() {
    const { copies: s, ambiguous: o } = await Hp(In, this.locks);
    return {
      type: "eriavat-selaintallenteet",
      key: In,
      exportedAt: Date.now(),
      copies: s.map(({ reason: c, at: d, revision: f, digest: p, raw: h }) => ({ reason: c, at: d, revision: f, digest: p, raw: h })),
      ambiguous: o ?? null,
      current: this.evidence.unknown?.where === "tallenne" ? this.stored : null
    };
  }
  /** Käyttäjä poistaa ilmoituksessa näytetyt kopiot ja epäselvän aikeen. Myöhemmin talletetut säilyvät. */
  forgetEvidence(s) {
    return this.evidenceAction((o) => Qp(In, o, s, this.locks, { versions: sr }));
  }
  /** Erikseen vahvistettu korvaus: tuntematon yhteensopivuuskopio korvataan vahvistetulla sisällöllä. */
  replaceUnknownMirror() {
    const s = this.evidence.unknown?.where === "peili" ? this.evidence.unknown.digest : void 0;
    return s ? this.evidenceAction((o) => Yp(In, o, s, this.locks, { versions: sr })) : Promise.resolve();
  }
  /** Erikseen vahvistettu korvaus: tuntematon tallenne korvataan tyhjillä tuloksilla. Alkuperäinen jää talteen. */
  replaceUnknownStored() {
    const s = this.evidence.unknown?.where === "tallenne" ? this.evidence.unknown.digest : void 0;
    if (!s) return Promise.resolve();
    const o = Date.now();
    return this.edit((c) => ({ ...$a(), settings: c.settings, replacedAt: o }), void 0, !0, { replace: s });
  }
  retryStorage() {
    return this.queue = this.queue.then(async () => {
      await this.recover(), this.notify();
    }), this.queue;
  }
  edit(s, o, c = !1, d = {}, f) {
    const p = () => {
      const x = o && this.pending.get(o);
      x && (x.failed = !0), this.warn(), f?.();
    }, h = (x, v, y) => {
      let S;
      try {
        S = Il(x);
      } catch (_) {
        if (!c) throw _;
        let N;
        try {
          N = JSON.parse(x ?? "null")?.version;
        } catch {
        }
        if (N !== void 0 && !sr.includes(N) && d.replace === void 0) throw _;
        S = this.data;
      }
      const b = s(S);
      return b && JSON.stringify(Fp(b, v, y));
    };
    if (!this.ordered || !this.storage) {
      try {
        const x = h(this.storage?.getItem(In) ?? this.cached);
        x !== void 0 && this.storage ? (this.storage.setItem(In, x), this.show(x)) : x !== void 0 && typeof window > "u" ? this.show(x) : !this.storage && typeof window < "u" && p(), o && (this.storage || typeof window > "u") && this.pending.delete(o);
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
        this.applyResult(await Up(In, k, h, this.locks, { ...d, versions: sr })), o && this.pending.delete(o);
      } catch {
        p();
      }
      this.notify();
    }), this.queue;
  }
  settings(s, o = this.data.settings) {
    const c = Object.keys(s).filter((f) => JSON.stringify(s[f]) !== JSON.stringify(o[f])), d = Object.fromEntries(c.map((f) => [f, s[f]]));
    return this.edit((f) => ({ ...f, settings: dr({ ...f.settings, ...d }) }));
  }
  dismissNotice() {
    return this.edit((s) => (delete s.notice, s));
  }
  record(s, o) {
    return this.pending.set(s.id, { result: s, failed: !1 }), this.notify(), this.edit((c) => {
      if (s.at <= (c.replacedAt ?? -1) || c.recent.some((k) => k.id === s.id)) return;
      const d = th(s), f = c.stats[d] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, p = Number(s.first), h = {
        attempts: f.attempts + 1,
        correct: f.correct + p,
        errors: f.errors + s.errors,
        totalMs: f.totalMs + s.ms,
        lastSeen: s.at,
        ema: f.attempts ? fr(f) + sf * (p - fr(f)) : p,
        emaMs: f.attempts ? hr(f) + sf * (s.ms - hr(f)) : s.ms
      };
      return Object.defineProperty(c.stats, d, { value: h, writable: !0, configurable: !0, enumerable: !0 }), c.recent = [...c.recent, s].slice(-500), this.putSession(c, o?.(c.replacedAt, c.recent)), c;
    }, s.id);
  }
  putSession(s, o) {
    if (o)
      return s.sessions = [...s.sessions.filter((c) => c.id !== o.id), o].slice(-200), s;
  }
  session(s) {
    return this.edit((o) => this.putSession(o, typeof s == "function" ? s(o.replacedAt, o.recent) : s));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(s) {
    if (!s.trim()) throw new Error("Tyhjä tiedosto");
    const o = Il(s), c = Date.now();
    return this.edit(() => ({ ...o, replacedAt: c }), void 0, !0);
  }
  /**
   * Poistaa tulokset ja tilastot. Asetukset säilyvät. Epäonnistumisen jälkeen vahvistettu sisältö luetaan uudelleen,
   * jotta käyttäjälle ei kerrota tietojen säilyneen, jos nollaus ehti vahvistua (UUSI-01.6, Y1).
   */
  async clearProgress() {
    const s = Date.now();
    let o = !1;
    await this.edit(
      (f) => ({ ...$a(), settings: f.settings, replacedAt: s }),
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
    }), await this.queue, d ? this.data.replacedAt !== s ? "ei-poistettu" : c() ? "peili-odottaa" : "poistettu" : "epavarma";
  }
}
const tv = 4e3, af = 12, nv = 1500;
function iv(i, s) {
  const o = i.left + i.stickyLeft, c = i.right;
  let d = 0;
  if (s.left < o ? d = s.left - o - af : s.right > c && (d = s.right - c + af), d === 0) return null;
  const f = Math.max(0, Math.min(i.maxScroll, i.scrollLeft + d));
  return Math.abs(f - i.scrollLeft) < 1 ? null : f;
}
function sv(i, s) {
  return s.right <= i.left + i.stickyLeft || s.left >= i.right;
}
function nh(i, s, o, { stickySelector: c, enabled: d = !0, playback: f } = {}) {
  const p = A.useRef(0), h = A.useRef(!1), k = A.useRef(""), x = A.useRef(0), v = A.useRef(f);
  A.useEffect(() => {
    const y = i.current;
    if (!y || !d) return;
    const S = () => {
      p.current = Date.now() + tv;
    }, b = () => {
      h.current = !0, S();
    }, _ = () => {
      h.current && (h.current = !1, S());
    }, N = (w) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(w.key) && S();
    };
    return y.addEventListener("pointerdown", b, { passive: !0 }), y.addEventListener("touchstart", b, { passive: !0 }), y.addEventListener("wheel", S, { passive: !0 }), y.addEventListener("keydown", N), window.addEventListener("pointerup", _, { passive: !0 }), window.addEventListener("pointercancel", _, { passive: !0 }), window.addEventListener("touchend", _, { passive: !0 }), window.addEventListener("touchcancel", _, { passive: !0 }), () => {
      y.removeEventListener("pointerdown", b), y.removeEventListener("touchstart", b), y.removeEventListener("wheel", S), y.removeEventListener("keydown", N), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("touchend", _), window.removeEventListener("touchcancel", _);
    };
  }, [i, d]), A.useLayoutEffect(() => {
    const y = f !== void 0 && !!f && f !== v.current;
    v.current = f, y && !h.current && (p.current = 0);
  }, [f]), A.useLayoutEffect(() => {
    f === void 0 && k.current === "" && o !== "" && Date.now() - x.current > nv && !h.current && (p.current = 0), k.current !== "" && o === "" && (x.current = Date.now()), k.current = o;
    const y = i.current;
    if (!y || !d || !o || h.current || Date.now() < p.current) return;
    const S = y.querySelector(s);
    if (!S) return;
    const b = y.getBoundingClientRect(), _ = S.getBoundingClientRect(), N = c ? y.querySelector(c) : null, w = N && getComputedStyle(N).position === "sticky" ? N.getBoundingClientRect().width : 0, I = {
      left: b.left,
      right: b.left + y.clientWidth,
      scrollLeft: y.scrollLeft,
      maxScroll: y.scrollWidth - y.clientWidth,
      stickyLeft: w
    }, D = iv(I, _);
    if (D === null) return;
    const V = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || sv(I, _);
    typeof y.scrollTo == "function" ? y.scrollTo({ left: D, behavior: V ? "auto" : "smooth" }) : y.scrollLeft = D;
  }, [i, s, o, c, d, f]);
}
const rv = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), av = ["e", "B", "G", "D", "A", "E"];
function ih({ string: i }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      i + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: av[i] })
    ] }),
    i === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : i === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const sh = (i) => ({ "--string-thickness": 1.25 + i * 0.45 + "px" }), ov = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function rh({ min: i, max: s }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: s - i + 1 }, (o, c) => {
      const d = i + c;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : rv.has(d) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function fi({ area: i, marks: s = [], mutedStrings: o = [], disabled: c = !1, onAnswer: d, caption: f = "Otelauta", follow: p = "hints", playback: h }) {
  const k = { "--cols": i.max - i.min + 1 }, { strings: x, min: v, max: y } = i, [S, b] = A.useState({ string: Math.min(...x), fret: v }), _ = A.useRef(null), N = new Map(s.map((B) => [Ue(B), B])), w = s.map((B) => `${Ue(B)}${B.kind}`).join(",");
  A.useEffect(() => {
    if (p !== "hints") return;
    const B = _.current, F = B?.querySelector(".target, .anchor");
    B && F && (B.scrollLeft += F.getBoundingClientRect().left - B.getBoundingClientRect().left - B.clientWidth / 2 + F.clientWidth / 2);
  }, [w, p]), A.useEffect(() => {
    p === "playing" && _.current && (_.current.scrollLeft = 0);
  }, [p, v, y]);
  const I = s.find((B) => B.kind === "playing");
  nh(_, ".playing", I ? Ue(I) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: h });
  const [D, K] = A.useState({ left: !1, right: !1 });
  A.useEffect(() => {
    const B = _.current;
    if (!B) return;
    const F = () => {
      const T = B.scrollLeft > 2, Y = B.scrollLeft + B.clientWidth < B.scrollWidth - 2;
      K((X) => X.left === T && X.right === Y ? X : { left: T, right: Y });
    };
    F(), B.addEventListener("scroll", F, { passive: !0 });
    const O = typeof ResizeObserver > "u" ? null : new ResizeObserver(F);
    return O?.observe(B), () => {
      B.removeEventListener("scroll", F), O?.disconnect();
    };
  }, [w, v, y]);
  const V = x.includes(S.string) && S.fret >= v && S.fret <= y ? S : { string: Math.min(...x), fret: v };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (D.left ? " more-left" : "") + (D.right ? " more-right" : ""), children: [
    (D.left || D.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      D.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      D.left && D.right ? "molemmilla puolilla" : D.right ? "oikealla" : "vasemmalla",
      D.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: _, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board", style: k, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        f,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(rh, { min: v, max: y }),
      /* @__PURE__ */ a.jsx("tbody", { children: De.OPEN_PITCHES.map((B, F) => /* @__PURE__ */ a.jsxs("tr", { className: x.includes(F) ? "" : "unused", style: sh(F), children: [
        /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${F + 1}. kieli: ${Xt[F]}${o.includes(F) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(ih, { string: F }),
          o.includes(F) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        gs([F], v, y).map((O) => {
          const T = N.get(Ue(O)), Y = `${Xt[F]}-kieli, ${Ri(O.fret)}`;
          return /* @__PURE__ */ a.jsx("td", { className: `${O.fret === 0 ? "open-fret " : ""}${T ? T.kind === "answer" ? "target" : T.kind : ""}`, children: /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "data-string": F,
              "data-fret": O.fret,
              tabIndex: V.string === F && V.fret === O.fret ? 0 : -1,
              onFocus: () => b(O),
              onKeyDown: (X) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(X.key)) return;
                X.preventDefault();
                const xe = [...x].sort((H, ue) => H - ue), Ee = xe.indexOf(F), Z = X.key === "ArrowUp" ? xe[Math.max(0, Ee - 1)] : X.key === "ArrowDown" ? xe[Math.min(xe.length - 1, Ee + 1)] : F, ce = X.key === "Home" ? v : X.key === "End" ? y : Math.max(v, Math.min(y, O.fret + (X.key === "ArrowRight" ? 1 : X.key === "ArrowLeft" ? -1 : 0)));
                X.currentTarget.closest("table")?.querySelector(`button[data-string="${Z}"][data-fret="${ce}"]`)?.focus();
              },
              disabled: c || !x.includes(F),
              "aria-label": Y + (T ? `, ${ov[T.kind]}${T.label ? " " + T.label : ""}` : ""),
              onClick: () => d?.(O),
              children: T ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: T.label || "●" }) : null
            }
          ) }, O.fret);
        })
      ] }, F)) })
    ] }) })
  ] });
}
function lv({ area: i, stats: s, input: o, check: c, flats: d }) {
  const { strings: f, min: p, max: h } = i, k = `${o}:${c}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": h - p + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(rh, { min: p, max: h }),
    /* @__PURE__ */ a.jsx("tbody", { children: De.OPEN_PITCHES.map((x, v) => /* @__PURE__ */ a.jsxs("tr", { className: f.includes(v) ? "" : "unused", style: sh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${Xt[v]}`, children: /* @__PURE__ */ a.jsx(ih, { string: v }) }),
      gs([v], p, h).map((y) => {
        const S = Object.hasOwn(s, k + Ue(y)) ? s[k + Ue(y)] : void 0, b = ku(S), _ = b === null ? "unseen" : S.attempts < 3 ? "few" : b >= 0.8 ? "strong" : b >= 0.5 ? "growing" : "weak", N = `${Xt[v]}-kieli, ${Ri(y.fret)}, ${Pe(y.midi, d)}`, w = S ? `${Math.round(b * 100)} %, ${S.correct}/${S.attempts} heti oikein, viime aikoina ${Math.round(fr(S) * 100)} % ja ${(hr(S) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${y.fret === 0 ? "open-fret " : ""}${_}`, title: `${N}: ${w}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: b === null ? "·" : S.attempts < 3 ? "?" : Math.round(b * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            N,
            ": ",
            w
          ] })
        ] }, y.fret);
      })
    ] }, v)) })
  ] }) });
}
const uv = (i) => i.mode === "scale" || i.mode === "chord" || i.mode === "caged", Qa = (i) => i.mode === "scale" ? De.scaleNotes(De.SCALES[i.scale]) : Pi[i.mode === "caged" ? "maj" : i.chord].tones, ah = (i) => De.fingeringBoxes(i.root, De.SCALES[i.scale], "pentatonic", [i.box])[0].positions[0];
function $i(i) {
  if (i.mode === "caged") {
    const s = Gf(i.root, i.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...s), max: Math.max(...s), fixed: "shape" };
  }
  if (i.mode === "scale" && i.box) {
    const s = ah(i);
    return { strings: i.strings, min: s.start, max: s.end, fixed: "box" };
  }
  return { strings: i.strings, min: i.min, max: i.max, fixed: "" };
}
function cv(i) {
  const s = $i(i);
  return s.fixed ? { ...s, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, s.min - 1), max: Math.min(24, s.max + 1) } : s;
}
function kr(i) {
  const s = $i(i), o = gs(s.strings, s.min, s.max);
  if (i.mode === "notes" || i.mode === "ear-note" || i.mode === "repeat")
    return o.filter((f) => i.accidentals || ![1, 3, 6, 8, 10].includes(Be(f.midi)));
  if (i.mode === "caged") {
    const f = new Set(Gf(i.root, i.shape).map(Ue));
    return o.filter((p) => f.has(Ue(p)));
  }
  if (i.mode === "interval") return o;
  const c = o.filter((f) => Qa(i).some(([p]) => Be(f.midi - i.root) === p));
  if (i.mode !== "scale" || !i.box) return c;
  const d = ah(i);
  return c.filter((f) => {
    const p = d.strings[f.string];
    return p.length > 0 && f.fret >= p[0] && f.fret <= p.at(-1);
  });
}
function oh(i, s) {
  return (i.direction === "both" ? ["up", "down"] : [i.direction]).flatMap((c) => i.intervals.map((d) => ({
    iv: d,
    direction: c,
    pairs: s.flatMap((f) => s.filter((p) => p.midi === f.midi + (c === "down" ? -d : d)).map((p) => ({ reference: f, target: p })))
  }))).filter((c) => c.pairs.length);
}
function dv(i) {
  const s = Qa(i);
  return i.mode !== "chord" || i.chordTone === "random" ? [] : i.chordTone === "build" ? s : s.filter(([, o]) => o.endsWith(i.chordTone));
}
function Zl(i) {
  const s = kr(i), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!s.length)
    return i.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${i.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : i.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : i.mode !== "interval" && !i.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const c = dv(i).filter(([d]) => !s.some((f) => Be(f.midi - i.root) === d));
  return c.length ? `Valitulta alueelta puuttuu soinnun ${c.map(([, d]) => d + ". aste").join(" ja ")}. ${o}` : i.mode === "interval" && !oh(i, s).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Dn(i) && new Set(s.map((d) => d.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function fv(i, s) {
  const o = [...new Map([...s].sort((c, d) => c.midi - d.midi || c.string - d.string).map((c) => [c.midi, c])).values()];
  return i.order === "down" ? o.reverse() : o;
}
function lh(i) {
  return Dn(i) ? new Set(kr(i).map((s) => s.midi)).size : i.rounds;
}
function hv(i, s) {
  return i.hints === "always" ? 2 : i.hints === "fade" ? s <= 3 ? 2 : s <= 6 ? 1 : 0 : 0;
}
function ls(i, s, o = Math.random) {
  if (!i.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const c = s.reduce((p, h) => p + h, 0), d = Math.min(0.999999999, Math.max(0, o()));
  if (!(c > 0)) return i[Math.floor(d * i.length)];
  let f = d * c;
  for (let p = 0; p < i.length; p++)
    if (f -= s[p], f < 0) return i[p];
  return i.at(-1);
}
const of = (i, s) => i.mode === "caged" ? `caged:${i.root}:${i.shape}:${s}` : i.mode === "chord" ? `chord:${i.root}:${i.chord}:${s}:${i.activity}` : `scale:${i.root}:${i.scale}:${s}:${i.activity}`;
function _i(i, s) {
  const o = i.filter((c) => !s(c));
  return o.length ? o : i;
}
function mv(i, s, o = {}, c, d = Math.random) {
  const f = Zl(i);
  if (f) throw new Error(f);
  const p = eh(i), h = Oi(i), k = p === "pitch", x = (O) => i.weak ? ev(o[th({ input: h, check: p, hint: !1, item: O })]) : 1, v = (O) => ls(O, O.map(() => 1), d), y = kr(i), S = { check: p, sound: [], choices: "position" };
  if (i.mode === "notes") {
    const O = _i(y, (X) => !!c && Ue(X) === Ue(c.position)), T = ls(O, O.map((X) => x(`notes:${Ue(X)}`)), d), Y = Pe(T.midi, i.flats, k);
    return {
      ...S,
      position: T,
      midi: T.midi,
      name: Y,
      item: `notes:${Ue(T)}`,
      prompt: `Etsi ${Y} ${mu[T.string]}.`
    };
  }
  if (i.mode === "ear-note") {
    const O = (xe) => `ear-note:${Be(xe.midi)}${i.reference ? ":ref" : ""}`, T = _i(y, (xe) => !!c && Be(xe.midi) === Be(c.midi)), Y = ls(T, T.map((xe) => x(O(xe))), d), X = i.reference ? 57 + 12 * Math.round((Y.midi - 57) / 12) : void 0;
    return {
      ...S,
      position: Y,
      midi: Y.midi,
      name: Pe(Y.midi, i.flats),
      item: O(Y),
      choices: "note",
      reference: X,
      sound: X === void 0 ? [Y.midi] : [X, Y.midi],
      prompt: i.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (i.mode === "repeat") {
    const O = _i(y, (Y) => !!c && Y.midi === c.midi), T = ls(O, O.map((Y) => x(`repeat:${Y.midi}`)), d);
    return {
      ...S,
      position: T,
      midi: T.midi,
      name: Pe(T.midi, i.flats, !0),
      item: `repeat:${T.midi}`,
      sound: [T.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (i.mode === "interval") {
    const O = _i(oh(i, y), (X) => c?.interval === X.iv && c?.direction === X.direction), T = ls(O, O.map((X) => x(`interval:${X.iv}:${X.direction}`)), d), Y = v(_i(T.pairs, (X) => c?.reference === X.reference.midi));
    return {
      ...S,
      position: Y.target,
      midi: Y.target.midi,
      name: Pe(Y.target.midi, i.flats, !0),
      item: `interval:${T.iv}:${T.direction}`,
      interval: T.iv,
      direction: T.direction,
      reference: Y.reference.midi,
      sound: [Y.reference.midi, Y.target.midi],
      prompt: `Kuulet ${T.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${Pe(Y.reference.midi, i.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const b = Qa(i);
  let _, N = 0;
  if (Dn(i)) {
    const O = fv(i, y);
    N = O.length, _ = O[s % O.length];
  } else {
    const O = b.filter(([X]) => y.some((xe) => Be(xe.midi - i.root) === X)), T = i.mode === "chord" && i.chordTone !== "random" ? i.chordTone === "build" ? [b[s % b.length]] : b.filter(([, X]) => X.endsWith(i.chordTone)) : _i(O, ([X]) => c?.interval === X), [Y] = ls(T, T.map(([X]) => x(of(i, X))), d);
    _ = v(_i(y.filter((X) => Be(X.midi - i.root) === Y), (X) => !!c && Ue(X) === Ue(c.position)));
  }
  const w = Be(_.midi - i.root), I = b.find(([O]) => O === w)[1], D = ur(i.root, w, I), K = k ? D + Rp(_.midi, D) : D, V = i.mode === "scale" ? `${ci(i.root)}-${De.SCALES[i.scale].name}${i.box ? `, boksi ${i.box}` : ""}` : i.mode === "caged" ? `${ci(i.root)}-duurisointu, ${i.shape}-muoto` : Hf(i.root, i.chord), B = i.mode !== "caged" && i.activity === "degree", F = B ? `${V}: mikä aste on ${D}?` : N ? `${V} ${i.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${s % N + 1}/${N}: ${I}. aste (${K}).` : `${V}: etsi ${I}. aste${k ? ` (${K})` : ""}.`;
  return {
    ...S,
    position: _,
    midi: _.midi,
    name: K,
    item: of(i, w),
    prompt: F,
    degree: I,
    interval: w,
    choices: B ? "degree" : "position"
  };
}
function ql(i, s, o) {
  return Number.isInteger(s) && (o === "class" ? Be(i) === Be(s) : i === s);
}
function uh(i, s, o) {
  return ql(s.midi, o.midi, s.check) ? i.mode === "notes" ? o.string === s.position.string : uv(i) ? kr(i).some((c) => Ue(c) === Ue(o)) : !0 : !1;
}
function pv(i, s) {
  const o = $i(i);
  return gs(o.strings, o.min, o.max).filter((c) => uh(i, s, c));
}
const Mt = (i, s, o) => ({ ...i, label: s, kind: o }), vv = (i) => i.charAt(0).toUpperCase() + i.slice(1);
function kv(i, s, o) {
  if (o <= 0) return { marks: [], text: "" };
  const c = o >= 2, d = $i(i), f = gs(d.strings, d.min, d.max), p = pv(i, s);
  if (i.mode === "notes") {
    if (c) return { marks: p.map((I) => Mt(I, s.name, "answer")), text: `${s.name} on ${Uf[s.position.string]}: ${Ri(s.position.fret)}.` };
    const N = f.find((I) => I.string === s.position.string), w = Pe(N.midi, i.flats);
    return {
      marks: [Mt(N, w, "anchor")],
      text: `Apupiste: ${Lp[N.string]} ${N.fret === 0 ? "vapaa sävel" : N.fret + ". nauhan sävel"} on ${w}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (i.mode === "ear-note")
    return c ? { marks: [Mt(s.position, s.name, "answer")], text: `Sävel on ${s.name}.` } : { marks: [Mt(s.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${Xt[s.position.string]}-kieli, ${Ri(s.position.fret)}.` };
  if (i.mode === "repeat")
    return c ? { marks: p.map((N) => Mt(N, Pe(N.midi, i.flats, s.check === "pitch"), "answer")), text: `Sävel on ${s.name}.` } : { marks: [], text: `Sävel löytyy ${mu[s.position.string]}.` };
  if (i.mode === "interval") {
    const N = Pe(s.reference, i.flats, !0), w = f.filter((I) => I.midi === s.reference).map((I) => Mt(I, N, "anchor"));
    return c ? {
      marks: [...w, ...p.map((I) => Mt(I, Pe(I.midi, i.flats, !0), "answer"))],
      text: `${vv(cr[s.interval])} ${s.direction === "up" ? "ylöspäin" : "alaspäin"}: ${N} → ${s.name}.`
    } : { marks: w, text: `Alkusävel ${N} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${s.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const h = kr(i), k = Qa(i), x = (N) => k.find(([w]) => w === Be(N.midi - i.root))?.[1] ?? "", v = ur(i.root, s.interval, s.degree), y = h.filter((N) => Be(N.midi - i.root) === 0), S = (N) => p.some((w) => Ue(w) === Ue(N)), b = `${s.degree}. aste on ${v}.`;
  if (i.mode === "caged")
    return c ? { marks: h.map((N) => Mt(N, x(N), S(N) ? "answer" : "shape")), text: b } : { marks: h.map((N) => Mt(N, "", "shape")), text: `${i.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${s.degree}. aste?` };
  const _ = i.mode === "scale" ? "asteikon" : "soinnun";
  if (s.choices === "degree") {
    const N = h.filter((w) => Be(w.midi) === Be(s.midi));
    return c ? { marks: [...(s.interval === 0 ? [] : y).map((w) => Mt(w, "1", "anchor")), ...N.map((w) => Mt(w, s.degree, "answer"))], text: `${v} on ${s.degree}. aste.` } : s.interval === 0 ? { marks: N.map((w) => Mt(w, v, "shape")), text: `Katso ${_} nimeä: mikä on sen perussävel?` } : {
      marks: [...y.map((w) => Mt(w, "1", "anchor")), ...N.map((w) => Mt(w, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return c ? { marks: [...y.filter((N) => !S(N)).map((N) => Mt(N, "1", "anchor")), ...p.map((N) => Mt(N, s.degree, "answer"))], text: b } : s.interval === 0 ? { marks: [], text: `1. aste on ${_} perussävel ${ci(i.root)}.` } : { marks: y.map((N) => Mt(N, "1", "anchor")), text: `Apupiste: perussävelet (1). ${s.degree}. aste on ${s.interval} puoliaskelta perussävelen yläpuolella.` };
}
class yv {
  constructor(s, o, c, d = () => performance.now(), f = Math.random) {
    this.settings = s, this.stats = o, this.record = c, this.now = d, this.random = f, this.total = lh(s);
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
      this.question = mv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = hv(this.settings, this.index), this.started = this.now(), this.phase = "active";
    }
  }
  pause() {
    ["active", "feedback"].includes(this.phase) && (this.prior = this.phase, this.pausedAt = this.now(), this.phase = "paused");
  }
  resume() {
    this.phase === "paused" && (this.started += this.now() - this.pausedAt, this.phase = this.prior);
  }
  /** Vihjeen käyttö jää voimaan, vaikka vihje piilotettaisiin näkyvistä. */
  useHint(s) {
    this.phase === "active" && (this.hintLevel = Math.max(this.hintLevel, Math.min(2, Math.round(s))));
  }
  /** heldMs: kuinka kauan mikrofonin sävel oli soinut ennen hyväksymistä. Se ei kuulu vastausaikaan. */
  answer(s, o, c, d = 0) {
    if (this.phase !== "active" || !this.question) return "ignored";
    const f = this.question;
    if (!(o === "degree" ? s === f.interval : o === "note" ? ql(f.midi, s, "class") : o === "board" ? !!c && uh(this.settings, f, c) : ql(f.midi, s, f.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const h = o === "board" ? c : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: h && this.settings.mode === "notes" ? `notes:${Ue(h)}` : f.item,
      mode: this.settings.mode,
      input: o,
      check: f.check,
      expected: f.midi,
      played: s,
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
function eu(i) {
  const s = i.filter((o) => !o.hint);
  return {
    count: i.length,
    first: i.filter((o) => o.first).length,
    solo: s.length,
    soloFirst: s.filter((o) => o.first).length,
    guided: i.length - s.length,
    ms: i.reduce((o, c) => o + c.ms, 0)
  };
}
const tu = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], hs = (i) => tu.find(([s]) => s === i)?.[1] ?? i;
function Ft({ label: i, children: s }) {
  const o = A.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: i }),
    A.cloneElement(s, { id: o })
  ] });
}
function lf({ legend: i, name: s, value: o, options: c, onChange: d, disabled: f }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: f, children: [
    /* @__PURE__ */ a.jsx("legend", { children: i }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: c.map((p) => /* @__PURE__ */ a.jsxs("label", { className: p.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: s, value: p.value, checked: p.value === o, onChange: () => d(p.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: p.title }),
        /* @__PURE__ */ a.jsx("small", { children: p.summary })
      ] })
    ] }, p.value)) })
  ] });
}
function uf(i) {
  const s = $i(i), o = lh(i), c = Oi(i), d = c === "mic" ? "soita kitaralla" : c === "board" ? "vastaa otelaudalta" : c === "note" ? "vastaa sävelnimellä" : "vastaa asteella", f = s.fixed === "shape" ? `${i.shape}-muoto, nauhat ${s.min}–${s.max}` : s.fixed === "box" ? `boksi ${i.box}, nauhat ${s.min}–${s.max}` : `nauhat ${s.min}–${s.max}`, p = s.strings.length === 6 ? "" : ` · kielet ${s.strings.map((h) => h + 1).join(", ")}`;
  return `${Wa[i.hints].title} · ${d} · ${Dn(i) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${f}${p}`;
}
function cf({ s: i, change: s, locked: o, problem: c }) {
  const d = A.useId(), f = (v, y) => s({ ...i, [v]: y }), p = $i(i), h = Oi(i) === "note" || Oi(i) === "degree", k = ["scale", "chord", "caged"].includes(i.mode), x = ["notes", "ear-note", "repeat"].includes(i.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Ft, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: i.mode, onChange: (v) => f("mode", v.target.value), children: tu.map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: tu.find(([v]) => v === i.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Ft, { label: i.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: i.root, onChange: (v) => f("root", Number(v.target.value)), children: De.CHROM.map((v, y) => /* @__PURE__ */ a.jsx("option", { value: y, children: v }, v)) }) }),
      i.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Ft, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: i.scale, onChange: (v) => f("scale", v.target.value), children: Object.entries(De.SCALES).map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y.name }, v)) }) }),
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
        /* @__PURE__ */ a.jsx(Ft, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: i.chord, onChange: (v) => f("chord", v.target.value), children: Object.entries(Pi).map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y.name }, v)) }) }),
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
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: i.intervals.includes(v), onChange: (y) => f("intervals", y.target.checked ? [...i.intervals, v] : i.intervals.filter((S) => S !== v)) }),
        cr[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Ft, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: i.direction, onChange: (v) => f("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      lf,
      {
        legend: "Harjoittelutapa",
        name: `${d}-way`,
        value: i.hints,
        onChange: (v) => f("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Wa[v] }))
      }
    ),
    h ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(lf, { legend: "Vastaustapa", name: `${d}-input`, value: i.input, onChange: (v) => f("input", v), options: [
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
        /* @__PURE__ */ a.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((v) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": i.min === 0 && i.max === v, onClick: () => s({ ...i, min: 0, max: v }), children: [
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
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: Xt.map((v, y) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: i.strings.includes(y), onChange: (S) => f("strings", S.target.checked ? [...i.strings, y] : i.strings.filter((b) => b !== y)) }),
          y + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        x && /* @__PURE__ */ a.jsxs("label", { children: [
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
const df = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function gv(i) {
  return i && Object.hasOwn(df, i) ? df[i] : null;
}
const jv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function xv({ onSelect: i }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: jv.map((s) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => i(s.id), children: [
      /* @__PURE__ */ a.jsx("span", { className: "learning-number", "aria-hidden": "true", children: s.number }),
      /* @__PURE__ */ a.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ a.jsx("strong", { children: s.title }),
        /* @__PURE__ */ a.jsx("span", { children: s.description }),
        /* @__PURE__ */ a.jsx("small", { children: s.example })
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, s.id)) })
  ] });
}
function wv({ onBack: i, onNotes: s }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home ear-exercise-menu", "aria-labelledby": "ear-exercise-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: i, children: "← Oppimispolut" }),
    /* @__PURE__ */ a.jsx("h2", { id: "ear-exercise-title", children: "Sävelkorva ja otelauta" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse harjoitus. Voit aloittaa sävelten paikoista tai opetella kuuntelemalla." }),
    /* @__PURE__ */ a.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: s, children: [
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
const Sv = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, nu = 100, ch = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function yu(i) {
  if (i === null || i.trim() === "") return nu;
  const s = Number(i);
  return Number.isFinite(s) ? Math.round(Math.min(100, Math.max(0, s))) : nu;
}
function Nv() {
  try {
    return yu(localStorage.getItem(ch));
  } catch {
    return nu;
  }
}
function Ev(i) {
  try {
    localStorage.setItem(ch, String(yu(String(i))));
  } catch {
  }
}
function ff(i, s, o = !0) {
  return o ? Sv[i] * yu(String(s)) / 100 : 0;
}
function dh(i = () => new Audio()) {
  try {
    const s = i();
    return s.volume = 0.5, Math.abs(s.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Cv = 0.12, Tv = 2e3, Mv = 3;
function bv(i, s = !1) {
  return s ? !0 : i.atLoopBoundary || i.drift <= Cv || i.seeking || i.readyState < Mv ? !1 : i.msSinceLastFix >= Tv;
}
const _v = 1.5, Av = 0.4, Pv = 0.5;
let iu = null, Rv = null;
function Lv(i) {
  return iu !== null ? iu : (Rv ??= dh()) ? 0 : Av;
}
class fh {
  constructor(s = Lv()) {
    this.latency = s;
  }
  latency;
  lastFix = /* @__PURE__ */ new WeakMap();
  /** Palauttaa true, jos raita kelattiin. force = toiston alku, käyttäjän kelaus tai raidan päälle kytkentä. */
  align(s, o, c = !1, d = performance.now()) {
    if (o.readyState < 1 || s.readyState < 1 || !c && (o.paused || s.paused)) return !1;
    const f = o.currentTime - s.currentTime, p = Math.abs(f), h = s.loop && Number.isFinite(s.duration) && Math.abs(p - s.duration) < 0.35, k = this.lastFix.get(o);
    if (!bv({
      drift: p,
      atLoopBoundary: h,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: k === void 0 ? 1 / 0 : d - k
    }, c)) return !1;
    const x = !s.paused;
    !c && x && k !== void 0 && (this.latency = Math.min(_v, Math.max(0, this.latency - Pv * f)), iu = this.latency);
    let v = s.currentTime + (x ? this.latency : 0);
    Number.isFinite(o.duration) && (v = Math.min(v, Math.max(0, o.duration - 0.05)));
    try {
      o.currentTime = v;
    } catch {
      return !1;
    }
    return x ? this.lastFix.set(o, d) : this.lastFix.delete(o), !0;
  }
}
function Ov(i = globalThis.navigator) {
  return i ? /iPhone|iPad|iPod/.test(i.userAgent) || i.platform === "MacIntel" && i.maxTouchPoints > 1 : !1;
}
function $v(i = Ov(), s = () => dh()) {
  return i ? "webaudio" : s() ? "element" : "webaudio";
}
function Fv(i = globalThis.navigator) {
  const s = i?.audioSession;
  s && s.type !== "playback" && (s.type = "playback");
}
const Iv = () => {
  const i = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!i) throw new Error("Web Audio API puuttuu");
  return new i();
};
class Dv {
  constructor(s = Iv, o = globalThis.navigator) {
    this.create = s, this.nav = o;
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
        Fv(this.nav);
      } catch (s) {
        this.lastError = "Ääni-istunnon asetus epäonnistui: " + String(s);
      }
      return (!this.context || this.context.state === "closed") && (this.context = this.create(), this.gains = /* @__PURE__ */ new WeakMap()), this.context.state !== "running" && this.context.resume().catch((s) => {
        this.lastError = "Web Audio ei käynnistynyt: " + String(s);
      }), !0;
    } catch (s) {
      return this.lastError = "Web Audio ei ole käytettävissä: " + String(s), !1;
    }
  }
  /** Kytkee elementin yhden kerran: elementin oma ääni kulkee sen jälkeen vain GainNoden kautta. */
  route(s) {
    if (this.gains.has(s)) return !0;
    if (!this.context) return !1;
    try {
      const o = this.context.createMediaElementSource(s), c = this.context.createGain();
      return o.connect(c), c.connect(this.context.destination), this.gains.set(s, c), !0;
    } catch (o) {
      return this.lastError = "Raidan kytkentä äänenvoimakkuussäätimeen epäonnistui: " + String(o), !1;
    }
  }
  routed(s) {
    return !!s && this.gains.has(s);
  }
  setLevel(s, o) {
    const c = this.gains.get(s);
    c && (c.gain.value = o);
  }
  /** Raidan nykyinen GainNode-taso tai null, jos raitaa ei ole kytketty. */
  level(s) {
    const o = s ? this.gains.get(s) : void 0;
    return o ? o.gain.value : null;
  }
  close() {
    const s = this.context;
    this.context = null, this.gains = /* @__PURE__ */ new WeakMap(), s?.close().catch(() => {
    });
  }
}
const zv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Bv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function hf(i) {
  if (!Number.isFinite(i) || i < 0) return "0:00";
  const s = Math.floor(i);
  return String(Math.floor(s / 60)) + ":" + String(s % 60).padStart(2, "0");
}
function hh() {
  const i = A.useRef(null), s = A.useRef(null), [o, c] = A.useState(!1), [d, f] = A.useState(!1), [p, h] = A.useState(!1), [k, x] = A.useState(0), [v, y] = A.useState(0), [S, b] = A.useState(""), _ = A.useRef(new fh());
  function N(V = !1) {
    const B = i.current, F = s.current;
    !B || !F || !Number.isFinite(B.currentTime) || _.current.align(B, F, V);
  }
  function w() {
    i.current?.pause(), s.current?.pause(), c(!1);
  }
  async function I() {
    const V = i.current, B = s.current;
    if (!(!V || !B)) {
      if (o) {
        w();
        return;
      }
      b(""), B.muted = !d, B.volume = 0.55, V.volume = 0.75, N(!0);
      try {
        await Promise.all(d ? [V.play(), B.play()] : [V.play()]), N(), c(!0);
      } catch {
        w(), b("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function D(V) {
    const B = i.current, F = s.current;
    if (!(!B || !F || !Number.isFinite(V))) {
      B.currentTime = V;
      try {
        F.currentTime = V;
      } catch {
      }
      x(V);
    }
  }
  function K(V) {
    const B = i.current, F = s.current;
    if (f(V), !!F) {
      if (F.muted = !V, !V) {
        F.pause();
        return;
      }
      !B || !o || (N(!0), F.play().catch(() => b("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return A.useEffect(() => {
    const V = () => {
      document.hidden && (i.current?.pause(), s.current?.pause(), c(!1));
    };
    return document.addEventListener("visibilitychange", V), () => {
      document.removeEventListener("visibilitychange", V), i.current?.pause(), s.current?.pause();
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
              onChange: (V) => K(V.target.checked)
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
          onChange: (V) => D(Number(V.target.value))
        }
      ),
      /* @__PURE__ */ a.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        hf(k),
        " / ",
        hf(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: zv,
        loop: p,
        onLoadedMetadata: (V) => y(V.currentTarget.duration),
        onTimeUpdate: (V) => {
          x(V.currentTarget.currentTime), V.currentTarget.paused || N();
        },
        onEnded: () => {
          i.current?.loop || (s.current?.pause(), c(!1), x(v));
        },
        onPause: () => {
          s.current?.pause(), c(!1);
        },
        onError: () => b("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: s,
        preload: "metadata",
        src: Bv,
        muted: !0,
        loop: p,
        onLoadedMetadata: () => {
          const V = i.current, B = s.current;
          V?.duration && B?.duration && Math.abs(V.duration - B.duration) > 0.15 && b("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => b("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    S && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: S }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Vv = 4e3;
class mf extends Error {
  name = "MicSetupError";
}
async function Kv(i, s) {
  if (!navigator.mediaDevices?.getUserMedia) throw new mf("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
    if (d = s ? s() : new AudioContext(), d.state !== "running") {
      let x;
      await Promise.race([
        d.resume(),
        new Promise((v, y) => {
          x = setTimeout(() => y(new mf("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Vv);
        })
      ]).finally(() => clearTimeout(x));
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
        c.getTracks().forEach((x) => x.stop()), f.disconnect(), s || p.close().catch(() => {
        });
      }
    };
  } catch (f) {
    throw c.getTracks().forEach((p) => p.stop()), s || await d?.close().catch(() => {
    }), f;
  }
}
async function Uv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((s) => s.kind === "audioinput" && s.deviceId) : [];
}
var Dl, pf;
function Hv() {
  if (pf) return Dl;
  pf = 1;
  function i(s) {
    if (this.size = s | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = s << 1;
    for (var o = new Array(this.size * 2), c = 0; c < o.length; c += 2) {
      const x = Math.PI * c / this.size;
      o[c] = Math.cos(x), o[c + 1] = -Math.sin(x);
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
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, h, k, x = this._bitrev;
    if (p === 4)
      for (h = 0, k = 0; h < c; h += p, k++) {
        const w = x[k];
        this._singleTransform2(h, w, f);
      }
    else
      for (h = 0, k = 0; h < c; h += p, k++) {
        const w = x[k];
        this._singleTransform4(h, w, f);
      }
    var v = this._inv ? -1 : 1, y = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var S = p >>> 2;
      for (h = 0; h < c; h += p)
        for (var b = h + S, _ = h, N = 0; _ < b; _ += 2, N += f) {
          const w = _, I = w + S, D = I + S, K = D + S, V = o[w], B = o[w + 1], F = o[I], O = o[I + 1], T = o[D], Y = o[D + 1], X = o[K], xe = o[K + 1], Ee = V, Z = B, ce = y[N], H = v * y[N + 1], ue = F * ce - O * H, oe = F * H + O * ce, W = y[2 * N], le = v * y[2 * N + 1], te = T * W - Y * le, C = T * le + Y * W, j = y[3 * N], se = v * y[3 * N + 1], fe = X * j - xe * se, we = X * se + xe * j, G = Ee + te, U = Z + C, ne = Ee - te, q = Z - C, ve = ue + fe, z = oe + we, ie = v * (ue - fe), ae = v * (oe - we), de = G + ve, Ne = U + z, Se = G - ve, Re = U - z, Xe = ne + ae, He = q - ie, et = ne - ae, rt = q + ie;
          o[w] = de, o[w + 1] = Ne, o[I] = Xe, o[I + 1] = He, o[D] = Se, o[D + 1] = Re, o[K] = et, o[K + 1] = rt;
        }
    }
  }, i.prototype._singleTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, h = p[c], k = p[c + 1], x = p[c + d], v = p[c + d + 1], y = h + x, S = k + v, b = h - x, _ = k - v;
    f[o] = y, f[o + 1] = S, f[o + 2] = b, f[o + 3] = _;
  }, i.prototype._singleTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, h = this._inv ? -1 : 1, k = d * 2, x = d * 3, v = p[c], y = p[c + 1], S = p[c + d], b = p[c + d + 1], _ = p[c + k], N = p[c + k + 1], w = p[c + x], I = p[c + x + 1], D = v + _, K = y + N, V = v - _, B = y - N, F = S + w, O = b + I, T = h * (S - w), Y = h * (b - I), X = D + F, xe = K + O, Ee = V + Y, Z = B - T, ce = D - F, H = K - O, ue = V - Y, oe = B + T;
    f[o] = X, f[o + 1] = xe, f[o + 2] = Ee, f[o + 3] = Z, f[o + 4] = ce, f[o + 5] = H, f[o + 6] = ue, f[o + 7] = oe;
  }, i.prototype._realTransform4 = function() {
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, h, k, x = this._bitrev;
    if (p === 4)
      for (h = 0, k = 0; h < c; h += p, k++) {
        const be = x[k];
        this._singleRealTransform2(h, be >>> 1, f >>> 1);
      }
    else
      for (h = 0, k = 0; h < c; h += p, k++) {
        const be = x[k];
        this._singleRealTransform4(h, be >>> 1, f >>> 1);
      }
    var v = this._inv ? -1 : 1, y = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var S = p >>> 1, b = S >>> 1, _ = b >>> 1;
      for (h = 0; h < c; h += p)
        for (var N = 0, w = 0; N <= _; N += 2, w += f) {
          var I = h + N, D = I + b, K = D + b, V = K + b, B = o[I], F = o[I + 1], O = o[D], T = o[D + 1], Y = o[K], X = o[K + 1], xe = o[V], Ee = o[V + 1], Z = B, ce = F, H = y[w], ue = v * y[w + 1], oe = O * H - T * ue, W = O * ue + T * H, le = y[2 * w], te = v * y[2 * w + 1], C = Y * le - X * te, j = Y * te + X * le, se = y[3 * w], fe = v * y[3 * w + 1], we = xe * se - Ee * fe, G = xe * fe + Ee * se, U = Z + C, ne = ce + j, q = Z - C, ve = ce - j, z = oe + we, ie = W + G, ae = v * (oe - we), de = v * (W - G), Ne = U + z, Se = ne + ie, Re = q + de, Xe = ve - ae;
          if (o[I] = Ne, o[I + 1] = Se, o[D] = Re, o[D + 1] = Xe, N === 0) {
            var He = U - z, et = ne - ie;
            o[K] = He, o[K + 1] = et;
            continue;
          }
          if (N !== _) {
            var rt = q, gt = -ve, Qe = U, Ie = -ne, Ze = -v * de, pt = -v * ae, Zt = -v * ie, It = -v * z, qt = rt + Ze, Gt = gt + pt, Rt = Qe + It, yn = Ie - Zt, Ce = h + b - N, ln = h + S - N;
            o[Ce] = qt, o[Ce + 1] = Gt, o[ln] = Rt, o[ln + 1] = yn;
          }
        }
    }
  }, i.prototype._singleRealTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, h = p[c], k = p[c + d], x = h + k, v = h - k;
    f[o] = x, f[o + 1] = 0, f[o + 2] = v, f[o + 3] = 0;
  }, i.prototype._singleRealTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, h = this._inv ? -1 : 1, k = d * 2, x = d * 3, v = p[c], y = p[c + d], S = p[c + k], b = p[c + x], _ = v + S, N = v - S, w = y + b, I = h * (y - b), D = _ + w, K = N, V = -I, B = _ - w, F = N, O = I;
    f[o] = D, f[o + 1] = 0, f[o + 2] = K, f[o + 3] = V, f[o + 4] = B, f[o + 5] = 0, f[o + 6] = F, f[o + 7] = O;
  }, Dl;
}
var Gv = Hv();
const Wv = /* @__PURE__ */ yp(Gv);
class ar {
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
  static forFloat32Array(s) {
    return new ar(
      s,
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
  static forFloat64Array(s) {
    return new ar(
      s,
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
  static forNumberArray(s) {
    return new ar(s, (o) => Array(o));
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
  constructor(s, o) {
    if (s < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = s, this._fft = new Wv(Jv(2 * s)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
  autocorrelate(s, o = this._bufferSupplier(s.length)) {
    if (s.length !== this._inputLength)
      throw new Error(
        `Input must have length ${this._inputLength} but had length ${s.length}`
      );
    for (let d = 0; d < s.length; d++)
      this._paddedInputBuffer[d] = s[d];
    for (let d = s.length; d < this._paddedInputBuffer.length; d++)
      this._paddedInputBuffer[d] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const c = this._transformBuffer;
    for (let d = 0; d < c.length; d += 2)
      c[d] = c[d] * c[d] + c[d + 1] * c[d + 1], c[d + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let d = 0; d < s.length; d++)
      o[d] = this._inverseBuffer[2 * d];
    return o;
  }
}
function Qv(i) {
  const s = [];
  let o = !1, c = -1 / 0, d = -1;
  for (let f = 1; f < i.length - 1; f++)
    i[f - 1] <= 0 && i[f] > 0 ? (o = !0, d = f, c = i[f]) : i[f - 1] > 0 && i[f] <= 0 ? (o = !1, d !== -1 && s.push(d)) : o && i[f] > c && (c = i[f], d = f);
  return s;
}
function Yv(i, s) {
  const [o, c, d] = [i - 1, i, i + 1], [f, p, h] = [s[o], s[c], s[d]], k = f / 2 - p + h / 2, x = -(f / 2) * (c + d) + p * (o + d) - h / 2 * (o + c), v = f * c * d / 2 - p * o * d + h * o * c / 2, y = -x / (2 * k), S = k * y * y + x * y + v;
  return [y, S];
}
class or {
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
  static forFloat32Array(s) {
    return new or(s, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(s) {
    return new or(s, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(s) {
    return new or(s, (o) => Array(o));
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
  constructor(s, o) {
    this._autocorrelator = new ar(s, o), this._nsdfBuffer = o(s);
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
  set clarityThreshold(s) {
    if (!Number.isFinite(s) || s <= 0 || s > 1)
      throw new Error("clarityThreshold must be a number in the range (0, 1]");
    this._clarityThreshold = s;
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
  set minVolumeAbsolute(s) {
    if (!Number.isFinite(s) || s < 0 || s > this._maxInputAmplitude)
      throw new Error(
        `minVolumeAbsolute must be a number in the range [0, ${this._maxInputAmplitude}]`
      );
    this._minVolumeAbsolute = s;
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
  set minVolumeDecibels(s) {
    if (!Number.isFinite(s) || s > 0)
      throw new Error("minVolumeDecibels must be a number <= 0");
    this._minVolumeAbsolute = this._maxInputAmplitude * 10 ** (s / 10);
  }
  /**
   * Sets the maximum amplitude of an input reading. Must be greater than 0.
   *
   * @param amplitude {number} the maximum amplitude (absolute value) of an input reading
   */
  set maxInputAmplitude(s) {
    if (!Number.isFinite(s) || s <= 0)
      throw new Error("maxInputAmplitude must be a number > 0");
    this._maxInputAmplitude = s;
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
  findPitch(s, o) {
    if (this._belowMinimumVolume(s)) return [0, 0];
    this._nsdf(s);
    const c = Qv(this._nsdfBuffer);
    if (c.length === 0)
      return [0, 0];
    const d = Math.max(...c.map((k) => this._nsdfBuffer[k])), f = c.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * d
    ), [p, h] = Yv(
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
  _belowMinimumVolume(s) {
    if (this._minVolumeAbsolute === 0) return !1;
    let o = 0;
    for (let c = 0; c < s.length; c++)
      o += s[c] ** 2;
    return Math.sqrt(o / s.length) < this._minVolumeAbsolute;
  }
  /**
   * Computes the NSDF of the input and stores it in the internal buffer. This
   * is equation (9) in the McLeod pitch method paper.
   *
   * @private
   * @param input {ArrayLike<number>}
   */
  _nsdf(s) {
    this._autocorrelator.autocorrelate(s, this._nsdfBuffer);
    let o = 2 * this._nsdfBuffer[0], c;
    for (c = 0; c < this._nsdfBuffer.length && o > 0; c++)
      this._nsdfBuffer[c] = 2 * this._nsdfBuffer[c] / o, o -= s[c] ** 2 + s[s.length - c - 1] ** 2;
    for (; c < this._nsdfBuffer.length; c++)
      this._nsdfBuffer[c] = 0;
  }
}
function Jv(i) {
  return i--, i |= i >> 1, i |= i >> 2, i |= i >> 4, i |= i >> 8, i |= i >> 16, i++, i;
}
function Xv(i) {
  const s = i * 0.17;
  let o = 2048;
  for (; o < s && o < 32768; ) o *= 2;
  return o;
}
const Zv = 0.05, qv = 1.5;
class ek {
  constructor(s, o = {}) {
    this.mic = s, this.opts = o;
    const c = s.context, d = Xv(c.sampleRate), f = Math.max(1, Math.min(2, s.channelCount ?? 1));
    f > 1 && typeof c.createChannelSplitter == "function" && (this.splitter = c.createChannelSplitter(f), s.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? f : 1); p++) {
      const h = c.createAnalyser();
      h.fftSize = d, h.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(h, p) : s.source.connect(h), this.analysers.push(h), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(c.sampleRate * Zv))), this.detector = or.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new tk();
  onset = new nk();
  /** Kynnysten muuttaminen kesken kuuntelun, esimerkiksi mikrofonitestin liukusäätimistä. */
  setOptions(s) {
    Object.assign(this.opts, s);
  }
  start() {
    if (this.running) return;
    this.running = !0, this.gate.reset(), this.onset.reset();
    const s = () => {
      this.running && (this.paused || this.processFrame(performance.now()), this.rafId = requestAnimationFrame(s));
    };
    this.rafId = requestAnimationFrame(s);
  }
  stop() {
    this.running = !1, this.rafId !== null && cancelAnimationFrame(this.rafId), this.rafId = null, this.gate.reset(), this.onset.reset();
    for (const s of this.analysers) s.disconnect();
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
  processFrame(s) {
    const {
      minClarity: o = 0.9,
      minRms: c = 0.01,
      stabilityMs: d = 240,
      centsTolerance: f = 35,
      minFreq: p = 70,
      maxFreq: h = 1450,
      onFrame: k,
      onStableNote: x
    } = this.opts, v = this.analysers.map((O, T) => (O.getFloatTimeDomainData(this.buffers[T]), vf(this.buffers[T], this.buffers[T].length - this.shortLength))), y = v.indexOf(Math.max(...v));
    y !== this.channel && v[y] > (v[this.channel] ?? 0) * qv && (this.channel = y);
    const S = this.buffers[this.channel], b = v[this.channel], _ = ik(S, S.length - this.shortLength), N = { rms: b, peak: _, channel: this.channel, levels: v }, w = b < c, I = this.onset.feed(b, s, c);
    if (w && vf(S, 0) < c) {
      this.gate.feed(null, s, d, !0, !1), k?.({ ...N, status: "silent" });
      return;
    }
    const [D, K] = this.detector.findPitch(S, this.mic.context.sampleRate);
    if (!isFinite(D) || K < o) {
      this.gate.feed(null, s, d, w, I), k?.({ ...N, status: w ? "silent" : "unclear", clarity: isFinite(K) ? K : 0 });
      return;
    }
    if (D < p || D > h) {
      this.gate.feed(null, s, d, w, I), k?.({ ...N, status: "out-of-range", frequency: D, clarity: K });
      return;
    }
    const { midi: V, cents: B } = _p(D);
    if (Math.abs(B) > f) {
      this.gate.feed(null, s, d, w, I), k?.({ ...N, status: "off-pitch", frequency: D, clarity: K, midi: V, cents: B });
      return;
    }
    k?.({ ...N, status: "pitch", frequency: D, clarity: K, midi: V, cents: B });
    const F = this.gate.feed(V, s, d, w, I);
    F !== null && x?.({ midi: V, frequency: D, cents: B, clarity: K, timestamp: s, heldMs: F.heldMs });
  }
}
class tk {
  constructor(s = 120, o = 80) {
    this.releaseMs = s, this.gapMs = o;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(s, o, c, d, f) {
    if (d ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, f && (this.armed = !0, this.current = null)), s === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== s) && (this.current = { midi: s, since: o, seen: o }), this.current.seen = o;
    const p = o - this.current.since;
    return p < c ? null : (this.armed = !1, this.current = null, { midi: s, heldMs: p });
  }
}
class nk {
  constructor(s = 2, o = 300, c = 150) {
    this.ratio = s, this.windowMs = o, this.refractoryMs = c;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(s, o, c) {
    if (o - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: o, rms: s }], !1;
    for (; this.history.length && o - this.history[0].time > this.windowMs; ) this.history.shift();
    const d = this.history.length ? Math.min(...this.history.map((f) => f.rms)) : s;
    return this.history.push({ time: o, rms: s }), s < c * 1.5 || s < d * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: s }], !0);
  }
}
function vf(i, s = 0) {
  const o = Math.max(0, s);
  let c = 0;
  for (let d = o; d < i.length; d++) c += i[d] * i[d];
  return Math.sqrt(c / Math.max(1, i.length - o));
}
function ik(i, s = 0) {
  let o = 0;
  for (let c = Math.max(0, s); c < i.length; c++) {
    const d = Math.abs(i[c]);
    d > o && (o = d);
  }
  return o;
}
const ys = (i) => i > 0 ? Math.max(-90, 20 * Math.log10(i)) : -90;
let cs;
function mh() {
  return (!cs || cs.state === "closed") && (cs = new AudioContext()), cs;
}
function sk() {
  const i = cs;
  cs = void 0, i?.close().catch(() => {
  });
}
const ph = (i) => i instanceof Error ? i.name : "";
function rk(i) {
  const s = ph(i);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(s) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : s === "NotFoundError" || s === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : s === "NotReadableError" || s === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : s === "MicSetupError" ? i.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class ak {
  constructor(s = (o) => Kv(o, mh)) {
    this.opener = s;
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
  async start(s, o, c) {
    this.stop();
    const d = this.generation;
    let f, p = !1;
    try {
      f = await this.opener(s || void 0);
    } catch (h) {
      if (!s || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(ph(h))) throw h;
      f = await this.opener(void 0), p = !0;
    }
    if (d !== this.generation)
      return f.stop(), null;
    this.mic = f;
    try {
      this.loop = new ek(f, { ...o });
      const h = () => {
        this.mic === f && (this.stop(), c());
      }, k = this.listeners = new AbortController();
      return f.stream.getTracks().forEach((x) => x.addEventListener("ended", h, { once: !0, signal: k.signal })), f.context.addEventListener?.("statechange", () => {
        f.context.state !== "running" && h();
      }, { signal: k.signal }), this.loop.start(), { label: f.label, deviceId: f.deviceId, channels: f.channelCount, sampleRate: f.context.sampleRate, fallback: p };
    } catch (h) {
      throw this.stop(), h;
    }
  }
  setOptions(s) {
    this.loop?.setOptions(s);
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
function vh(i, s) {
  return i !== "on" ? i : !s || s.status === "silent" ? "silent" : s.status === "pitch" ? "pitch" : s.status === "off-pitch" ? "untuned" : "noise";
}
const kf = (i) => Math.max(0, Math.min(1, (ys(i) + 60) / 60));
function ok(i) {
  const s = [...i].sort((c, d) => c - d), o = s[Math.min(s.length - 1, Math.floor(s.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function zl(i) {
  const s = () => i.state === "running";
  if (s()) return;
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
  if (!s()) throw new Error("reference-audio-not-running");
}
function Ya(i) {
  const s = i instanceof Error ? i.message : "";
  return s === "reference-audio-resume-timeout" || s === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : i instanceof Error && i.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class yr {
  constructor(s = mh) {
    this.provide = s;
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
  async play(s, o) {
    this.stop();
    const c = this.token, d = this.provide();
    if (await zl(d), c !== this.token) return !1;
    const f = d.createGain();
    f.connect(d.destination), this.master = f;
    const p = Array.from({ length: 12 }, (x, v) => 1 / (v + 1) ** 1.3), h = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return s.forEach((x, v) => {
      const y = d.createOscillator(), S = d.createGain(), b = d.currentTime + 0.05 + v * 0.8;
      h ? y.setPeriodicWave(h) : y.type = "triangle", y.frequency.value = $l(x), S.gain.setValueAtTime(0, b), S.gain.linearRampToValueAtTime(0.22, b + 0.012), S.gain.exponentialRampToValueAtTime(1e-3, b + 0.7), y.connect(S), S.connect(f), y.start(b), y.stop(b + 0.72), o && this.noteTimers.push(setTimeout(() => {
        c === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((x) => {
      this.settle = x, this.timer = setTimeout(() => x(!0), s.length * 800 + 350);
    }) || c !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], f.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(s, o, c, d) {
    if (this.stop(), !s.length) return !1;
    const f = this.token, p = this.provide();
    if (await zl(p), f !== this.token) return !1;
    const h = 60 / Math.max(40, Math.min(140, o)), k = p.createGain();
    k.connect(p.destination), this.master = k;
    const x = Array.from({ length: 12 }, (_, N) => 1 / (N + 1) ** 1.3), v = p.createPeriodicWave?.(
      new Float32Array([0, ...x.map(() => 0)]),
      new Float32Array([0, ...x])
    ), y = p.currentTime + 0.05;
    let S = 0;
    return s.forEach((_, N) => {
      if (!Number.isFinite(_.beat) || _.beat < 0 || !Number.isFinite(_.duration) || _.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const w = y + _.beat * h, I = _.duration * h, D = w + Math.max(0.08, I * 0.94), K = p.createOscillator(), V = p.createGain();
      v ? K.setPeriodicWave(v) : K.type = "triangle", K.frequency.value = $l(_.midi), V.gain.setValueAtTime(0, w), V.gain.linearRampToValueAtTime(0.22, w + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, D - 0.01), K.connect(V), V.connect(k), K.start(w), K.stop(D), c && this.noteTimers.push(setTimeout(() => {
        f === this.token && c(N);
      }, 50 + _.beat * h * 1e3));
      const B = s[N + 1]?.beat ?? 1 / 0;
      d && B > _.beat + _.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        f === this.token && d();
      }, 50 + _.beat * h * 1e3 + I * 1e3)), S = Math.max(S, _.beat + _.duration);
    }), !await new Promise((_) => {
      this.settle = _, this.timer = setTimeout(() => _(!0), 50 + S * h * 1e3 + 150);
    }) || f !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], k.disconnect(), this.master = void 0, !0);
  }
  /**
   * Yhtenäinen asteikkolooppi. Sävelet ajastetaan AudioContextin kellolla etukäteen,
   * ei toistokierroksen päättymistä odottavalla JavaScript-silmukalla.
   * onNote kertoo saman audiokellon mukaisen sävelindeksin otelautaa varten.
   * Toisto päättyy vain stop()-kutsuun (tai audioalustan virheeseen).
   */
  /** Muuta käynnissä olevan asteikkoloopin tempoa ilman äänivirran katkaisua. */
  setLoopTempo(s) {
    this.adjustLoopTempo?.(s);
  }
  async loop(s, o, c = 75) {
    if (this.stop(), !s.length) return !1;
    const d = this.token, f = this.provide();
    if (await zl(f), d !== this.token) return !1;
    const p = f.createGain();
    p.connect(f.destination), this.master = p;
    const h = Array.from({ length: 12 }, (N, w) => 1 / (w + 1) ** 1.3), k = f.createPeriodicWave?.(new Float32Array([0, ...h.map(() => 0)]), new Float32Array([0, ...h]));
    let x = 60 / Math.max(40, Math.min(140, c));
    this.adjustLoopTempo = (N) => {
      d === this.token && Number.isFinite(N) && (x = 60 / Math.max(40, Math.min(140, N)));
    };
    const v = 1.6;
    let y = f.currentTime + 0.05, S = 0;
    const b = [], _ = () => {
      if (d === this.token) {
        if (y < f.currentTime - 0.02) {
          const N = Math.ceil((f.currentTime - y) / x);
          y += N * x, S = (S + N) % s.length, b.length = 0;
        }
        for (; y < f.currentTime + v; ) {
          const N = s[S], w = S, I = y, D = f.createOscillator(), K = f.createGain();
          k ? D.setPeriodicWave(k) : D.type = "triangle", D.frequency.value = $l(N), K.gain.setValueAtTime(0, I), K.gain.linearRampToValueAtTime(0.22, I + 0.012), K.gain.exponentialRampToValueAtTime(1e-3, I + x * 0.975), D.connect(K), K.connect(p), D.start(I), D.stop(I + x * 0.985), b.push({ at: I, index: w }), y += x, S = (S + 1) % s.length;
        }
        for (; b.length && b[0].at <= f.currentTime + 0.01; ) {
          const N = b.shift();
          o?.(N.index);
        }
      }
    };
    return _(), this.loopTick = setInterval(_, 25), new Promise((N) => {
      this.settle = N;
    });
  }
}
function hi(i, s) {
  let o = 0;
  const c = s.map(([d, f, p]) => {
    const k = { position: d === null || f === null ? null : Fe(d, f), beat: o, duration: p };
    return o += p, k;
  });
  return { label: i, events: c, beats: o };
}
function Bl(i, ...s) {
  let o = 0;
  const c = s.flatMap((d) => {
    const f = d.events.map((p) => ({ ...p, beat: p.beat + o }));
    return o += d.beats, f;
  });
  return { label: i, events: c, beats: o };
}
const yf = hi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), gf = hi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), lk = hi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), jf = hi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), xf = hi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), uk = hi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), wf = hi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), Sf = hi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), ck = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [yf, gf],
    whole: Bl("Melodia · A + B + C", yf, gf, lk),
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
    fragments: [jf, xf],
    whole: Bl("Ukko Nooa · A + B", jf, xf),
    bonus: uk,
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
    fragments: [wf, Sf],
    whole: Bl("Siirtymämelodia · A + B", wf, Sf),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function dk(i) {
  return i.events.filter((s) => s.position !== null).map((s) => ({ midi: s.position.midi, beat: s.beat, duration: s.duration }));
}
const Nf = ["e", "B", "G", "D", "A", "E"];
function gu({ pieceId: i, stage: s, onBeforePlay: o, stopHandleRef: c }) {
  const d = ck[i], [f, p] = A.useState(s === "fingering" ? "a" : "whole"), [h, k] = A.useState(d.tempo), [x, v] = A.useState(!1), [y, S] = A.useState(!1), [b, _] = A.useState(s !== "memory"), [N, w] = A.useState(!1), [I, D] = A.useState(null), [K, V] = A.useState(""), B = A.useRef(new yr()), F = A.useRef(0);
  function O() {
    F.current++, B.current.stop(), w(!1), D(null);
  }
  A.useEffect(() => {
    c && (c.current = O);
    const j = () => {
      document.hidden && O();
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), F.current++, B.current.stop(), c && (c.current = null);
    };
  }, [c]);
  const T = s === "memory" ? [{ id: "whole", name: "Koko melodia", clip: d.whole }] : [
    { id: "a", name: "Osa A", clip: d.fragments[0] },
    { id: "b", name: "Osa B", clip: d.fragments[1] },
    ...d.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: d.bonus }] : []
  ], Y = T.find((j) => j.id === f) ?? T[0], X = Y.clip, xe = dk(X), Ee = I === null ? null : xe[I]?.beat ?? null, Z = Ee === null ? null : X.events.find((j) => j.beat === Ee)?.position ?? null, ce = A.useRef(null);
  nh(ce, ".melody-playing", N && Ee !== null ? String(Ee) : "", { enabled: x && y, playback: N });
  const H = X.beats / 4, ue = [...new Map(X.events.filter((j) => j.position).map((j) => [Ue(j.position), j.position])).values()], oe = ue.map((j) => j.fret), W = ue.filter((j) => b || Z?.string === j.string && Z.fret === j.fret).map((j) => ({
    ...j,
    label: Pe(j.midi),
    kind: Z?.string === j.string && Z.fret === j.fret ? "playing" : Be(j.midi) === d.tonic ? "answer" : "shape"
  })), le = {
    strings: [...new Set(ue.map((j) => j.string))],
    min: Math.min(...oe),
    max: Math.max(...oe),
    fixed: "box"
  };
  async function te() {
    if (N) {
      O();
      return;
    }
    o?.();
    const j = ++F.current;
    B.current.stop(), w(!0), D(null), V("");
    try {
      await B.current.playTimed(xe, h, (se) => {
        j === F.current && D(se);
      }, () => {
        j === F.current && D(null);
      });
    } catch (se) {
      j === F.current && V(Ya(se));
    } finally {
      j === F.current && (w(!1), D(null));
    }
  }
  function C(j) {
    O(), V(""), p(j);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${d.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (j) => {
    const se = j.currentTarget.open;
    v(se), se || O();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: s === "memory" ? `Valinnainen: pidempi melodia muistista · ${d.title}` : `Valinnainen melodiaharjoitus · ${d.title}` }),
    x && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: s === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ a.jsx("h4", { children: d.title }),
      /* @__PURE__ */ a.jsxs("p", { className: "melody-subtitle", children: [
        d.qualifier,
        " · 4/4 · ",
        H.toString().replace(".", ","),
        " tahtia ",
        s === "memory" ? "yhdistetyssä melodiassa" : "valitussa osassa"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-instruction", children: s === "fingering" ? "Kokeile osia A ja B erikseen. Kuuntele ja seuraa keltaisella korostettua säveltä otelaudalla." : "Yhdistä aiemmin harjoitellut osat ja soita koko melodia alusta loppuun muistista. Sävelvihjeet ja tabulatuuri ovat aluksi piilossa. Kuunnellessa soiva sävel korostuu otelaudalla. Siirry tämän jälkeen improvisoimaan." }),
      s === "fingering" && d.bonus && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
        "Oma B → C -lisä on ",
        /* @__PURE__ */ a.jsx("strong", { children: "erillinen harjoitus" }),
        ", ei osa ",
        d.title,
        " -sävelmää."
      ] }),
      s !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: T.map((j) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": Y.id === j.id,
          onClick: () => C(j.id),
          children: j.name
        },
        j.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": N, onClick: () => {
          te();
        }, children: N ? "■ Pysäytä melodia" : s === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: h, onChange: (j) => {
            O(), k(Number(j.target.value));
          }, children: [60, 75, 84, 96, 108].concat([d.tempo]).sort((j, se) => j - se).filter((j, se, fe) => fe.indexOf(j) === se).map((j) => /* @__PURE__ */ a.jsxs("option", { value: j, children: [
            j,
            " BPM"
          ] }, j)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": y, onClick: () => S((j) => !j), children: y ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      K && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: K }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: N && I !== null ? `Nyt soi ${Pe(xe[I].midi)} · ${Nf[Z.string]}-kieli, ${Z.fret}. nauha` : N ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(fi, { area: le, marks: W, disabled: !0, follow: "playing", playback: N, caption: `${d.title}, ${Y.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": b,
              onClick: () => _((j) => !j),
              children: b ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      y && /* @__PURE__ */ a.jsxs("div", { ref: ce, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${d.title}, ${Y.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            X.events.map((j, se) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: j.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: j.beat % 4 === 0 ? `T${Math.floor(j.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: j.duration === 1 ? "♩" : `${j.duration} iskua` })
            ] }, se))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: Nf.map((j, se) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: j }),
            X.events.map((fe, we) => {
              const G = fe.position?.string === se, U = G && Ee === fe.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${fe.beat % 4 === 0 ? "bar-start " : ""}${U ? "melody-playing " : ""}${G && Be(fe.position.midi) === d.tonic ? "melody-root" : ""}`,
                  "aria-label": G ? `${j}-kieli, ${fe.position.fret}. nauha, ${Pe(fe.position.midi)}` : void 0,
                  children: G ? fe.position.fret : "—"
                },
                we
              );
            })
          ] }, se)) })
        ] }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: d.note }),
      d.source && /* @__PURE__ */ a.jsx("p", { className: "melody-source", children: /* @__PURE__ */ a.jsx("a", { href: d.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const su = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [1, 2]), kh = [...new Map(su.flatMap((i) => i.positions[0].strings.flatMap((s, o) => s.map((c) => {
  const d = Fe(o, c);
  return [Ue(d), d];
})))).values()].sort((i, s) => i.midi - s.midi || s.string - i.string), Va = [5, 4, 3, 2, 1, 0].flatMap((i) => kh.filter((s) => s.string === i).sort((s, o) => s.fret - o.fret)), ru = [
  ...Va,
  ...Va.slice(1, -1).reverse()
], fk = [...ru, Va[0]], Ef = new Set(
  su[0].positions[0].strings.flatMap((i, s) => i.map((o) => {
    const c = Fe(s, o);
    return Ue(c);
  })).filter((i) => su[1].positions[0].strings.flatMap((s, o) => s.map((c) => Ue(Fe(o, c)))).includes(i))
), hk = [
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
], yh = "musiikin-kartta:skaalapolku:bridge-1-2:v1", gh = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Vl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], Cf = (i) => Be(i) === 9;
function Tf() {
  try {
    const i = Number(localStorage.getItem(yh));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function mk() {
  try {
    const i = Number(localStorage.getItem(gh));
    return Number.isInteger(i) && i >= 40 && i <= 140 && i % 5 === 0 ? i : 75;
  } catch {
    return 75;
  }
}
function pk({ onBack: i, onPosition: s }) {
  const [o, c] = A.useState(Tf), [d, f] = A.useState(Tf), [p, h] = A.useState(!1), [k, x] = A.useState("roots"), [v, y] = A.useState(mk), [S, b] = A.useState(null), [_, N] = A.useState(null), [w, I] = A.useState(""), D = A.useRef(new yr()), K = A.useRef(0), V = A.useRef(null), B = _ === null ? null : ru[_];
  function F() {
    V.current?.(), K.current++, D.current.stop(), b(null), N(null);
  }
  A.useEffect(() => {
    const Z = () => {
      document.hidden && (K.current++, D.current.stop(), b(null), N(null));
    };
    return document.addEventListener("visibilitychange", Z), () => {
      document.removeEventListener("visibilitychange", Z), K.current++, D.current.stop();
    };
  }, []);
  async function O(Z) {
    V.current?.();
    const ce = ++K.current;
    D.current.stop(), N(null), I(""), b(Z);
    try {
      Z === "transition" ? await D.current.play(hk.map((H) => H.midi)) : Z === "once" ? await D.current.play(fk.map((H) => H.midi)) : await D.current.loop(ru.map((H) => H.midi), (H) => {
        ce === K.current && N(H);
      }, v);
    } catch (H) {
      ce === K.current && I(Ya(H));
    } finally {
      ce === K.current && (b(null), N(null));
    }
  }
  function T(Z) {
    const ce = Math.max(40, Math.min(140, Z));
    y(ce), D.current.setLoopTempo(ce);
    try {
      localStorage.setItem(gh, String(ce));
    } catch {
    }
  }
  function Y(Z) {
    Z > o || (F(), f(Z), h(!1), x("roots"));
  }
  function X() {
    F();
    const Z = Math.min(4, d + 1);
    if (f(Z), h(!1), x("roots"), Z > o) {
      c(Z);
      try {
        localStorage.setItem(yh, String(Z));
      } catch {
      }
    }
  }
  const xe = (Z, ce) => d < 2 || d === 2 && p && Ef.has(ce) || d === 3 && (k === "all" || k === "roots" && Cf(Z)), Ee = kh.filter((Z) => xe(Z.midi, Ue(Z))).map((Z) => ({
    ...Z,
    label: d < 2 || d === 2 && p || d === 3 && k === "all" ? Pe(Z.midi) : "A",
    kind: d < 2 && B?.string === Z.string && B?.fret === Z.fret ? "playing" : Cf(Z.midi) ? "answer" : Ef.has(Ue(Z)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      F(), i();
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
        F(), s(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        F(), s(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => Y(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Vl.map((Z, ce) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: ce === d ? "journey-step current" : "journey-step",
        "aria-current": ce === d ? "step" : void 0,
        disabled: ce > o,
        onClick: () => Y(ce),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ce > o ? "🔒" : ce < o ? "✓" : ce + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: Z.title })
        ]
      },
      Z.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: Vl[d].title }),
        /* @__PURE__ */ a.jsx("span", { children: d === 4 ? "Valmis" : `Harjoitus ${d + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Vl[d].detail }),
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
              Va.length,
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
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => T(v - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => T(v + 5), children: "+ 5" }),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        d < 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S === "whole",
              onClick: () => S === "whole" ? F() : void O("whole"),
              children: S === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S === "once",
              onClick: () => S === "once" ? F() : void O("once"),
              children: S === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S === "transition",
              onClick: () => S === "transition" ? F() : void O("transition"),
              children: S === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        d === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": p, onClick: () => h((Z) => !Z), children: p ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Y(1), children: "← Palaa sormitukseen" })
        ] }),
        d === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
                  onChange: () => x(Z.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: Z.name })
            ] }, Z.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S === "once" ? F() : void O("once"), children: S === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S === "transition" ? F() : void O("transition"), children: S === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        d !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: S === "whole" ? B && d < 2 ? `Nyt soi ${Pe(B.midi, !1, !0)} · ${Xt[B.string]}-kieli, nauha ${B.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : S === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : S === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        w && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: w }),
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
          gu,
          {
            pieceId: "pentatonic-bridge",
            stage: d === 1 ? "fingering" : "memory",
            onBeforePlay: F,
            stopHandleRef: V
          },
          `bridge:${d}`
        ),
        d === 3 && /* @__PURE__ */ a.jsx(hh, {}),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: d === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : d === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : d === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: X, children: d === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Hallussa: kaksi positiota" }),
        /* @__PURE__ */ a.jsx("p", { children: "Olet harjoitellut kahden boksin yhdistämistä. Kolmas positio on nyt käytettävissä. Voit myös palata muistiharjoitukseen ja kerrata kumpaa tahansa aikaisempaa positiota." }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Y(2), children: "Kertaa muistiharjoitus" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => s(1), children: "Kertaa positio 1" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => s(2), children: "Kertaa positio 2" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => s(3), children: "Siirry positioon 3 →" })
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
const lr = "musiikin-kartta:skaalapolku:v1", Fa = "musiikin-kartta:skaalapolku:position-2:v1", Kl = "musiikin-kartta:skaalapolku:position-3:v1", Ia = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ka = "musiikin-kartta:skaalapolku:active-position:v1", jh = "musiikin-kartta:skaalapolku:tempo:v1", ms = 75, au = 40, ou = 140;
function vk() {
  try {
    const i = localStorage.getItem(jh);
    if (i === null) return ms;
    const s = Number(i);
    return Number.isInteger(s) && s >= au && s <= ou && s % 5 === 0 ? s : ms;
  } catch {
    return ms;
  }
}
const Ul = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Mf = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function En(i = lr) {
  try {
    const s = Number(localStorage.getItem(i));
    return Number.isInteger(s) ? Math.max(0, Math.min(4, s)) : 0;
  } catch {
    return 0;
  }
}
function Hl() {
  try {
    const i = localStorage.getItem(Ka);
    return i === "3" && En(Ia) === 4 ? 3 : En(lr) === 4 && (i === "2" || i === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function kk() {
  try {
    return En(Fa) === 4 && localStorage.getItem(Ka) === "bridge";
  } catch {
    return !1;
  }
}
function yk({ onBack: i }) {
  const [s, o] = A.useState(Hl), [c, d] = A.useState(kk), [f, p] = A.useState(() => ({
    1: En(lr),
    2: En(Fa),
    3: En(Kl)
  })), [h, k] = A.useState(() => En(Hl() === 3 ? Kl : Hl() === 2 ? Fa : lr)), x = f[s], [v, y] = A.useState(!1), [S, b] = A.useState("roots"), [_, N] = A.useState(vk), [w, I] = A.useState(null), [D, K] = A.useState(null), [V, B] = A.useState(""), F = A.useRef(new yr()), O = A.useRef(0), T = A.useRef(null);
  function Y(G) {
    const U = Math.max(au, Math.min(ou, G));
    N(U), F.current.setLoopTempo(U);
    try {
      localStorage.setItem(jh, String(U));
    } catch {
    }
  }
  function X() {
    T.current?.(), O.current++, F.current.stop(), I(null), K(null);
  }
  A.useEffect(() => {
    const G = () => {
      document.hidden && (O.current++, F.current.stop(), I(null), K(null));
    };
    return document.addEventListener("visibilitychange", G), () => {
      document.removeEventListener("visibilitychange", G), O.current++, F.current.stop();
    };
  }, []);
  const xe = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [s])[0].positions[0], Ee = xe.strings.flatMap((G, U) => G.map((ne) => Fe(U, ne))).sort((G, U) => G.midi - U.midi || U.string - G.string), Z = [...Ee, ...Ee.slice(1, -1).reverse()], ce = D === null ? null : Z[D], H = s === 1 ? [69, 72, 69, 67, 64, 67, 69] : s === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], ue = xe.start, oe = xe.end, W = (G) => Be(G) === 9, le = (G) => h < 2 ? !0 : h === 2 ? v && W(G) : S === "scale" || S === "roots" && W(G), te = Ee.filter((G) => le(G.midi)).map((G) => ({
    ...G,
    label: h < 2 || h === 3 && S === "scale" ? Pe(G.midi) : "A",
    kind: h < 2 && ce?.string === G.string && ce.fret === G.fret ? "playing" : W(G.midi) ? "answer" : "shape"
  }));
  async function C(G) {
    T.current?.();
    const U = ++O.current;
    F.current.stop(), K(null), B(""), I(G);
    try {
      G === "phrase" ? await F.current.play(H) : await F.current.loop(Z.map((ne) => ne.midi), (ne) => {
        U === O.current && K(ne);
      }, h === 2 ? _ : ms);
    } catch (ne) {
      U === O.current && B(Ya(ne));
    } finally {
      U === O.current && (I(null), K(null));
    }
  }
  function j() {
    X();
    const G = Math.min(4, h + 1);
    if (k(G), y(!1), b("roots"), G > x) {
      p((ne) => ({ ...ne, [s]: G }));
      const U = s === 1 ? lr : s === 2 ? Fa : Kl;
      try {
        localStorage.setItem(U, String(G));
      } catch {
      }
    }
  }
  function se(G) {
    G > x || (X(), k(G), y(!1), b("roots"));
  }
  function fe(G) {
    if (!(G === 2 && f[1] < 4) && !(G === 3 && En(Ia) < 4)) {
      X(), d(!1), o(G), k(f[G]), y(!1), b("roots"), B("");
      try {
        localStorage.setItem(Ka, String(G));
      } catch {
      }
    }
  }
  function we() {
    if (!(f[2] < 4)) {
      X(), d(!0), y(!1), B("");
      try {
        localStorage.setItem(Ka, "bridge");
      } catch {
      }
    }
  }
  return c ? /* @__PURE__ */ a.jsx(pk, { onBack: i, onPosition: fe }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      X(), i();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · VAIHE ",
      s
    ] }),
    /* @__PURE__ */ a.jsxs("h2", { id: "scale-path-title", children: [
      "A-mollipentatoninen · positio ",
      s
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": s === 1, onClick: () => fe(1), children: "Positio 1" }),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": s === 2,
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
          "aria-pressed": s === 3,
          disabled: En(Ia) < 4,
          onClick: () => fe(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${s} harjoitukset`, children: Ul.map((G, U) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: U === h ? "journey-step current" : "journey-step",
        "aria-current": U === h ? "step" : void 0,
        disabled: U > x,
        onClick: () => se(U),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: U > x ? "🔒" : U < x ? "✓" : U + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: U === 4 ? `Positio ${s} harjoiteltu` : G.title })
        ]
      },
      G.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: h === 4 ? `Positio ${s} harjoiteltu` : Ul[h].title }),
        /* @__PURE__ */ a.jsx("span", { children: h === 4 ? "Valmis" : `Harjoitus ${h + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Ul[h].detail }),
      h < 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        h === 0 && /* @__PURE__ */ a.jsxs("p", { children: [
          "Toista asteikkoa jatkuvasti ja seuraa, miten juuri soiva sävel korostuu otelaudalla. Asteikko jatkuu tauotta ylös ja alas, kunnes pysäytät sen. ",
          s === 1 ? "Tässä vaiheessa keskitytään vain asteikon säveliin." : "Kuuntele myös lyhyt mallifraasi.",
          " Ääni on syntetisoitu."
        ] }),
        h === 0 && s === 2 && /* @__PURE__ */ a.jsx("p", { children: "Positio 2 alkaa paksun E-kielen C-sävelestä (8. nauha), ei A:sta. A-pohjasävelet löytyvät D-kielen 7. ja B-kielen 10. nauhalta. Huomaa, miten kuvio jatkuu position 1 yläreunasta." }),
        h === 0 && s === 3 && /* @__PURE__ */ a.jsx("p", { children: "Positio 3 alkaa paksun E-kielen D-sävelestä 10. nauhalta ja jatkuu nauhoille 9–13. B-kielen 10. ja A-kielen 12. nauha ovat A-pohjasäveliä. Position 2 ylimmät sävelet ovat tämän position alempia säveliä, joten voit liikkua tutun yhteisen sävelen kautta ilman sävellajin vaihtumista." }),
        h === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita paksulta E-kieleltä alkaen jokaisen kielen alempi ja ylempi sävel, kunnes saavut ohuelle E-kielelle. Palaa samaa reittiä alas. Jatkuva mallisoitto etenee tasaisessa sykkeessä, ja otelauta näyttää juuri soivan sävelen. Soita mukana ja pysäytä toisto tarvittaessa." }),
        h === 2 && /* @__PURE__ */ a.jsx("p", { children: "Soita positio ylös ja alas ulkomuistista. Otelauta on aluksi ilman merkintöjä. Säädä mallisoiton tempo itsellesi sopivaksi. Jos tarvitset apua, näytä vain A-pohjasävelet. Jos koko kuvio unohtui, palaa edelliseen opetukseen." }),
        h === 3 && /* @__PURE__ */ a.jsxs("p", { children: [
          s === 1 ? "Käytä aiemmin muistista soitettua melodiaa omien fraasien lähtökohtana. " : "Kuuntele mallifraasi. ",
          "Käynnistä sitten Am-tausta ilman sähkökitaraa ja soita aluksi vain 2–3 eri säveltä. Halutessasi voit kytkeä mallikitaran mukaan kesken toiston. Kokeile taukoja, toistoa ja pitkää lopetussäveltä A."
        ] }),
        h === 2 && /* @__PURE__ */ a.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Asteikon toiston tempo", children: [
          /* @__PURE__ */ a.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Hidasta tempoa 5 BPM",
              disabled: _ <= au,
              onClick: () => Y(_ - 5),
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
              disabled: _ >= ou,
              onClick: () => Y(_ + 5),
              children: "+ 5"
            }
          ),
          _ !== ms && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => Y(ms),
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
              "aria-pressed": w === "loop",
              onClick: () => w === "loop" ? X() : void C("loop"),
              children: w === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          s !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => w === "phrase" ? X() : void C("phrase"), children: w === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        h !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: w === "loop" ? ce && h < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Pe(ce.midi, !1, !0)} · ${Xt[ce.string]}-kieli, nauha ${ce.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        V && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: V }),
        h >= 1 && h <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          h === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => y((G) => !G), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => se(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          h === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Mf.map((G) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: G.value,
                    checked: S === G.value,
                    onChange: () => b(G.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: G.label })
              ] }, G.value))
            ] }),
            s !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              C("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(fi, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: oe, fixed: "box" }, marks: te, disabled: !0, follow: "playing", playback: w, caption: `A-mollipentatoninen, positio ${s}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            h < 2 ? "Vihreällä merkitty A on pohjasävel." : h === 3 ? Mf.find((G) => G.value === S).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        h === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(fi, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: oe, fixed: "box" }, marks: te, disabled: !0, follow: "playing", playback: w, caption: `Position ${s} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        s === 1 && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
          gu,
          {
            pieceId: "wayfaring",
            stage: h === 1 ? "fingering" : "memory",
            onBeforePlay: X,
            stopHandleRef: T
          },
          `wayfaring:${h}`
        ),
        h === 3 && /* @__PURE__ */ a.jsx(hh, {}, s),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: h === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : h === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : h === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: j, children: h === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      h === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: s === 1 ? "Valmis seuraavaan positioon" : s === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: s === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : s === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => se(2), children: "Kertaa muistiharjoitus" }),
        s === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => fe(2), children: "Siirry positioon 2 →" }) : s === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: we, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => fe(2), children: "Kertaa positio 2" })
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
const gk = ["ionian", "aeolian"], ds = {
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
}, xh = (i) => "musiikin-kartta:moodipolku:" + i + ":v1", wh = "musiikin-kartta:moodipolku:active:v1", jk = (i) => {
  const s = ds[i].positions;
  return [...s, ...s.slice(1, -1).reverse()];
}, xk = (i) => [...jk(i), ds[i].positions[0]], bf = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Da(i) {
  try {
    const s = Number(localStorage.getItem(xh(i)));
    return Number.isInteger(s) ? Math.max(0, Math.min(5, s)) : 0;
  } catch {
    return 0;
  }
}
function _f() {
  try {
    return localStorage.getItem(wh) === "aeolian" && Da("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function wk({ onBack: i }) {
  const [s, o] = A.useState(_f), [c, d] = A.useState(() => ({
    ionian: Da("ionian"),
    aeolian: Da("aeolian")
  })), [f, p] = A.useState(() => Da(_f())), [h, k] = A.useState(null), [x, v] = A.useState(null), [y, S] = A.useState(!1), [b, _] = A.useState("roots"), [N, w] = A.useState(""), [I, D] = A.useState(null), [K, V] = A.useState(null), B = A.useRef(new yr()), F = A.useRef(0), O = A.useRef(null), T = ds[s], Y = xk(s), X = h === "scale" && x !== null ? Y[x] : null;
  function xe() {
    O.current?.(), F.current++, B.current.stop(), k(null), v(null);
  }
  A.useEffect(() => {
    const j = () => {
      document.hidden && (F.current++, B.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), F.current++, B.current.stop();
    };
  }, []);
  async function Ee(j, se, fe = !1) {
    O.current?.();
    const we = ++F.current;
    B.current.stop(), v(null), w(""), k(j);
    try {
      const G = fe ? await B.current.loop(se, void 0, 75) : await B.current.play(se, (U) => {
        we === F.current && j === "scale" && v(U);
      });
      return we === F.current && G;
    } catch (G) {
      return we === F.current && w(Ya(G)), !1;
    } finally {
      we === F.current && (k(null), v(null));
    }
  }
  function Z(j) {
    j > c[s] || (xe(), p(j), D(null), V(null), S(!1), _("roots"), w(""));
  }
  function ce() {
    xe();
    const j = Math.min(5, f + 1);
    if (p(j), D(null), V(null), S(!1), _("roots"), j > c[s]) {
      d((se) => ({ ...se, [s]: j }));
      try {
        localStorage.setItem(xh(s), String(j));
      } catch {
      }
    }
  }
  function H(j) {
    if (!(j === "aeolian" && c.ionian < 5)) {
      xe(), o(j), p(c[j]), D(null), V(null), S(!1), _("roots"), w("");
      try {
        localStorage.setItem(wh, j);
      } catch {
      }
    }
  }
  async function ue() {
    xe(), V(null), D(null);
    const j = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Ee("comparison", ds[j].phrase) && D(j);
  }
  const oe = (j) => Be(j) === T.tonic, W = T.positions.filter((j) => f < 2 ? !0 : f === 2 ? y && oe(j.midi) : f === 4 ? b === "all" || b === "roots" && oe(j.midi) : !1).map((j) => ({
    ...j,
    label: f === 2 || f === 4 && b === "roots" ? T.tonicName : Pe(j.midi),
    kind: X?.string === j.string && X.fret === j.fret ? "playing" : oe(j.midi) ? "answer" : "shape"
  })), le = [...new Set(T.positions.map((j) => j.string))], te = Math.min(...T.positions.map((j) => j.fret)), C = Math.max(...T.positions.map((j) => j.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      xe(), i();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      gk.indexOf(s) + 1,
      " / 7"
    ] }),
    /* @__PURE__ */ a.jsxs("h2", { id: "mode-path-title", children: [
      T.title,
      " · ",
      T.alias
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: T.explanation }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: T.noteNames }),
      " · Pohjasävel ",
      T.tonicName,
      " · Yksi oktaavi"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava moodi", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": s === "ionian", onClick: () => H("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": s === "aeolian",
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
      bf.map((j, se) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: f === se ? "journey-step current" : "journey-step",
          "aria-current": f === se ? "step" : void 0,
          disabled: se > c[s],
          onClick: () => Z(se),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: se > c[s] ? "🔒" : se < c[s] ? "✓" : se + 1 }),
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
          disabled: c[s] < 5,
          "aria-current": f === 5 ? "step" : void 0,
          onClick: () => Z(5),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: c[s] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ a.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: f === 5 ? "Moodi harjoiteltu" : bf[f] }),
        /* @__PURE__ */ a.jsx("span", { children: f === 5 ? "Valmis" : "Harjoitus " + (f + 1) + " / 5" })
      ] }),
      f === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Kuuntele asteikko ensin ylös ja sitten alas. Toisto päättyy ",
          T.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          T.contrast
        ] })
      ] }),
      f === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      f === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        T.tonicName,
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
          I !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Ee("comparison", ds[I].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        I !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: K !== null || h !== null,
                onClick: () => V("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: K !== null || h !== null,
                onClick: () => V("aeolian"),
                children: "A"
              }
            )
          ] }),
          K !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            K === I ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            ds[I].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      f === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Soita ",
          T.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          T.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          T.tonicName,
          "-sävelkeskuksen. Vertaa myöhemmin, miten samat sävelet kuulostavat toisen moodin sointupulssin päällä."
        ] }),
        /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
          /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet" }),
          [
            ["roots", "Vain pohjasävelet"],
            ["all", "Kaikki sävelet"],
            ["none", "Ei vihjeitä"]
          ].map(([j, se]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: j,
                checked: b === j,
                onChange: () => _(j)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: se })
          ] }, j))
        ] })
      ] }),
      f === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S((j) => !j), children: y ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      f < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": h === "scale",
          onClick: () => h === "scale" ? xe() : void Ee("scale", Y.map((j) => j.midi)),
          children: h === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      f === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": h === "accompaniment",
          onClick: () => h === "accompaniment" ? xe() : void Ee("accompaniment", T.accompaniment, !0),
          children: h === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      f < 2 && h === "scale" && X && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        Pe(X.midi, !1, !0),
        " · ",
        Xt[X.string],
        "-kieli, nauha ",
        X.fret,
        "."
      ] }),
      f !== 3 && f !== 5 && /* @__PURE__ */ a.jsx(
        fi,
        {
          area: { strings: le, min: te, max: C, fixed: "box" },
          marks: W,
          follow: "playing",
          playback: h,
          disabled: !0,
          caption: T.title + " – yhden oktaavin sormitus"
        }
      ),
      s === "ionian" && (f === 1 || f === 2) && /* @__PURE__ */ a.jsx(
        gu,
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
          T.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Z(2), children: "Kertaa muistiharjoitus" }),
        s === "ionian" && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => H("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        s === "aeolian" && /* @__PURE__ */ a.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function Sk({ onBack: i }) {
  const [s, o] = A.useState(null);
  return s === "pentatonic" ? /* @__PURE__ */ a.jsx(yk, { onBack: () => o(null) }) : s === "modes" ? /* @__PURE__ */ a.jsx(wk, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const rr = [0, 2, 4, 5, 7, 9, 11], Aa = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function Nk({ onBack: i }) {
  const [s, o] = A.useState(0), [c, d] = A.useState([]), [f, p] = A.useState(!1), [h, k] = A.useState(""), [x, v] = A.useState(0), y = s >= rr.length, S = rr[Math.min(s, rr.length - 1)], b = gs(Aa.strings, Aa.min, Aa.max).filter((B) => Be(B.midi) === S), _ = b.filter((B) => !c.includes(Ue(B))), N = _.length === 0 && !y, w = !N && f ? _[0] : void 0, I = [
    ...b.filter((B) => c.includes(Ue(B))).map((B) => ({ ...B, kind: "answer", label: Pe(B.midi) })),
    ...w ? [{ ...w, kind: "anchor", label: "?" }] : []
  ];
  function D(B) {
    if (y || N) return;
    const F = Ue(B);
    if (Be(B.midi) !== S) {
      v((Y) => Y + 1), k(`Valitsit sävelen ${Pe(B.midi)}. Etsi ${Pe(S)}.`);
      return;
    }
    if (c.includes(F)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const O = [...c, F];
    d(O), p(!1);
    const T = b.length - O.length;
    k(T ? `Oikein! ${Pe(S)} löytyi ${Xt[B.string]}-kieleltä (${Ri(B.fret)}). Vielä ${T}.` : `Löysit kaikki ${b.length} ${Pe(S)}-säveltä tällä alueella.`);
  }
  function K() {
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
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: y ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Otelautakierros valmis" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Löysit kaikkien seitsemän luonnollisen sävelen sijainnit. ",
        x ? `Vääriä valintoja yhteensä ${x}.` : "Kaikki valinnat osuivat oikeaan."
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
          s + 1,
          " / ",
          rr.length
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
        b.length
      ] }),
      /* @__PURE__ */ a.jsx(
        fi,
        {
          area: Aa,
          marks: I,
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
        N && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: K, children: s === rr.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const Ek = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Gl = ["C", "G", "D", "Em"], Af = ["C", "G", "D", "Em", "Am", "E", "A"], Ck = { min: 0, max: 3, fixed: "" };
function Pf(i) {
  const s = [...i];
  for (let o = s.length - 1; o > 0; o--) {
    const c = Math.floor(Math.random() * (o + 1));
    [s[o], s[c]] = [s[c], s[o]];
  }
  return s;
}
function Tk({ onBack: i }) {
  const [s, o] = A.useState(4), [c, d] = A.useState(() => Pf(Gl)), [f, p] = A.useState(0), [h, k] = A.useState(null), [x, v] = A.useState([]), [y, S] = A.useState(0), b = f >= c.length, _ = Ek[c[Math.min(f, c.length - 1)]], N = s === 4 ? Gl : Af, w = _.frets.flatMap((O, T) => O === null ? [] : [T]), I = _.frets.flatMap((O, T) => O === null ? [T] : []), D = { ...Ck, strings: w }, K = _.frets.flatMap((O, T) => O === null ? [] : [{
    ...Fe(T, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function V(O = s) {
    o(O), d(Pf(O === 4 ? Gl : Af)), p(0), k(null), v([]), S(0);
  }
  function B(O) {
    h || b || x.includes(O) || (O === _.name ? k(O) : (v((T) => [...T, O]), S((T) => T + 1)));
  }
  function F() {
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
            checked: s === 4,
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
            checked: s === 7,
            onChange: () => V(7)
          }
        ),
        " 7 sointua (lisäksi Am, E, A)"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Valinnan vaihtaminen aloittaa harjoituksen alusta." })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: b ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Avosointukierros valmis" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Tunnistit kaikki ",
        s,
        " sointua. ",
        y ? `Vääriä valintoja yhteensä ${y}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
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
          area: D,
          marks: K,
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
          className: h === O ? "right" : x.includes(O) ? "wrong" : "",
          disabled: !!h || x.includes(O),
          "aria-pressed": h === O,
          onClick: () => B(O),
          children: O
        },
        O
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: h ? "feedback good" : x.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: h ? `Oikein! Tämä on ${_.name}-sointu.` : x.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      h && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: F, children: f === c.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const ye = (i, s) => ({ first: i, ...s ? { second: s } : {} }), ps = () => [
  ye("Gm", "F"),
  ye("Gm"),
  ye("B♭", "F"),
  ye("Gm"),
  ye("Gm", "F"),
  ye("Gm"),
  ye("E♭", "F"),
  ye("Gm")
], vs = () => [
  ye("B♭", "F"),
  ye("Gm", "Dm"),
  ye("E♭", "F"),
  ye("Gm", "Dm")
], ks = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], Sh = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], Mk = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ps(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...vs(), ye("E♭"), { ...ye("E♭"), passingBass: "F" }],
    lyrics: ks,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [ye("Gm", "F"), ye("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: ps(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...vs(), ye("E♭"), ye("F")],
    lyrics: ks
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
    bars: ps(),
    lyrics: Sh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...vs(), ye("E♭", "F"), ye("Gm")],
    lyrics: ks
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
], bk = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ps(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...vs(), ye("E♭"), ye("E♭")],
    lyrics: ks
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: ps(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...vs(), ye("E♭"), ye("F")],
    lyrics: ks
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
    bars: ps(),
    lyrics: Sh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...vs(), ye("B♭", "F"), ye("Gm"), ye("E♭", "F"), ye("Gm")],
    lyrics: ks
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [ye("E♭", "F"), ye("Gm", "F"), ye("E♭", "F"), ye("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], js = {
  acoustic: Mk,
  normal: bk
}, _k = "normal", lu = "yksi-sointu-kaksi-askelta", ju = {
  acoustic: lu + "-akustinen",
  normal: lu + "-normaali"
}, Nh = (i) => i === lu || Object.values(ju).includes(i ?? "");
function Ak(i) {
  const s = Object.entries(ju).find(([, o]) => o === i);
  return s ? s[0] : null;
}
const Pk = (i) => ju[i], Rf = (i) => {
  const s = Math.max(0, Math.floor(Number.isFinite(i) ? i : 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
function xu(i, s = "acoustic") {
  const o = js[s], c = o[i], d = o[i + 1];
  return d ? (d.start - c.start) / c.bars.length : 240 / 69;
}
function Eh(i, s = "acoustic") {
  const o = js[s], c = Math.max(0, Number.isFinite(i) ? i : 0);
  let d = 0;
  for (let y = 1; y < o.length && !(c < o[y].start); y++)
    d = y;
  const f = o[d];
  let p = 0;
  for (; p + 1 < f.bars.length && c >= mr(d, p + 1, s); )
    p++;
  const h = mr(d, p, s), k = xu(d, s) / 4;
  let x = 1;
  for (; x < 4 && c >= h + x * k; ) x++;
  const v = f.bars[p];
  return {
    section: f,
    sectionIndex: d,
    barIndex: p,
    beat: x,
    chord: v.second && x >= 3 ? v.second : v.first
  };
}
function mr(i, s, o = "acoustic") {
  return js[o][i].start + xu(i, o) * s;
}
function Rk(i) {
  return js[i].flatMap((s, o) => s.bars.flatMap((c, d) => {
    const f = mr(o, d, i), p = { section: s, sectionIndex: o, barIndex: d, part: "first", chord: c.first, time: f };
    if (!c.second) return [p];
    const h = xu(o, i) / 2;
    return [p, { ...p, part: "second", chord: c.second, time: f + h }];
  }));
}
function Lk(i, s = "acoustic", o = !1) {
  const c = js[s], d = Eh(i, s), f = d.section.bars[d.barIndex], p = d.beat >= 3 && f.second ? "second" : "first", h = Rk(s), k = h.findIndex((b) => b.sectionIndex === d.sectionIndex && b.barIndex === d.barIndex && b.part === p), v = [
    ...h.slice(k + 1).map((b) => ({ ...b, wrapped: !1 })),
    ...o ? h.slice(0, k + 1).map((b) => ({ ...b, wrapped: !0 })) : []
  ].find((b) => b.chord !== d.chord) ?? null;
  let y = null;
  const S = d.sectionIndex === c.length - 1;
  if (d.barIndex === d.section.bars.length - 1 && (!S || o)) {
    const b = S ? 0 : d.sectionIndex + 1, _ = c[b], N = _.bars[0].first;
    y = {
      section: _,
      sectionIndex: b,
      firstChord: N,
      wrapped: S,
      continues: N === (f.second ?? f.first)
    };
  }
  return { nextChord: v, nextSection: y };
}
function Ok(i) {
  const s = i.filter((h) => h.lyrics?.length), o = (h) => 1 + (h.lyrics?.length ?? 0), c = s.reduce((h, k) => h + o(k), 0);
  let d = 0, f = 1 / 0, p = 0;
  for (let h = 0; h <= s.length; h++) {
    const k = Math.abs(c - 2 * p);
    (k < f || k === f && p >= c - p) && (d = h, f = k), h < s.length && (p += o(s[h]));
  }
  return [s.slice(0, d), s.slice(d)];
}
const uu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], Ch = "musiikin-kartta:kappale-sointuvihjeet:v1", za = {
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
function Pa(i, s) {
  return !s.showChords || s.level >= s.fadeOrder[i];
}
function Of(i) {
  if (!i) return { ...Lf, fadeOrder: { ...za } };
  try {
    const s = JSON.parse(i);
    if (!s || typeof s != "object") throw new Error("Invalid settings");
    const o = s, c = o.level, d = { ...za }, f = o.fadeOrder;
    if (f && typeof f == "object") {
      const p = f;
      for (const h of uu)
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
function $k() {
  try {
    return Of(localStorage.getItem(Ch));
  } catch {
    return Of(null);
  }
}
const Fk = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Ik(i) {
  const s = Fk.exec(i.trim());
  if (!s) return i;
  const [, o, , c = "", d = ""] = s;
  return o + "5" + c + d;
}
const Dk = (i, s) => s === "power" ? Ik(i) : i, zk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Bk = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Vk({ version: i, position: s, loop: o = !1, onSeek: c }) {
  const [d, f] = A.useState($k), [p, h] = A.useState(null), [k, x] = A.useState(!1), [v, y] = A.useState("full"), S = (H) => Dk(H, v), b = js[i], _ = Eh(s, i), { section: N, sectionIndex: w, barIndex: I, beat: D, chord: K } = _, V = D >= 3 && N.bars[I].second ? "second" : "first", B = (H, ue, oe) => `${i}:${H}:${ue}:${oe}`, F = (H, ue) => B(N.id, H, ue), O = F(I, V), T = Pa(K, d), Y = T && p === O, X = (H, ue, oe) => !Pa(H, d) || p === F(ue, oe), xe = d.showChords && d.level === 0, Ee = uu.filter((H) => Pa(H, d)).length, { nextSection: Z } = Lk(s, i, o), ce = !!Z && Pa(Z.firstChord, d);
  return A.useEffect(() => {
    h(null);
  }, [O]), A.useEffect(() => {
    try {
      localStorage.setItem(Ch, JSON.stringify(d));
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
            onChange: (H) => x(H.target.checked)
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
              onChange: () => y(H)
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
            children: zk.map((H) => /* @__PURE__ */ a.jsx("option", { value: H.value, children: H.label }, H.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Ee === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Ee}/6 sointua` })
    ] }),
    d.showChords && d.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: uu.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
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
            children: Bk.map((ue) => /* @__PURE__ */ a.jsx("option", { value: ue.value, children: ue.label }, ue.value))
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
              const ue = b.find((oe) => oe.id === H.target.value);
              ue && c(ue.start);
            },
            children: b.map((H) => /* @__PURE__ */ a.jsxs("option", { value: H.id, children: [
              Rf(H.start),
              " · ",
              H.title
            ] }, H.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          T && !Y ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: T && !Y ? "?" : S(K) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            N.title,
            ", tahti ",
            I + 1,
            ", isku ",
            D,
            "/4"
          ] }),
          T && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => h(Y ? null : O),
              children: Y ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        Z && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: ce ? "?" : S(Z.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": N.title + ": tahdit", children: N.bars.map((H, ue) => {
      const oe = ue === I, W = oe && (D < 3 || !H.second), le = oe && D >= 3 && !!H.second, te = X(H.first, ue, "first"), C = H.second ? X(H.second, ue, "second") : !1, j = (te ? S(H.first) : "sointu piilossa") + (H.second ? " " + (C ? S(H.second) : "sointu piilossa") : "") + (xe && H.passingBass ? " (basson kulku " + H.passingBass + ")" : "") + (xe && H.possibleChord ? " (" + S(H.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (oe ? " active" : ""),
          "aria-pressed": oe,
          "aria-label": "Tahti " + (ue + 1) + ": " + j + ". Siirry kohtaan " + Rf(mr(w, ue, i)),
          onClick: () => c(mr(w, ue, i)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              ue + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: W && te ? "now" : "", children: te ? S(H.first) : "?" }),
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
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: Ok(b).map((H, ue) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: H.map((oe) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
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
const Ua = 7, Kk = { name: "bluesasteikko", base: De.SCALES.mp.base, add: [[6, "♭5"]] }, Wl = [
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
    scale: Kk,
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
function Uk(i) {
  return De.scaleNotes(i).map(([s, o]) => De.noteName(Ua, s, o));
}
const Th = (i) => i === "pentatonic" ? 5 : 7;
function Hk(i, s, o) {
  const c = s.filter((h) => h >= 1 && h <= Th(i.system)), d = De.fingeringBoxes(Ua, i.scale, i.system, c, o);
  if (i.id !== "blues") return d;
  const f = i.scale.add.map(([h]) => (Ua + h) % 12), p = (h, k) => k >= 0 && k <= o && f.includes((De.OPEN_PITCHES[h] + k) % 12);
  return d.map((h) => ({ ...h, positions: h.positions.map((k) => {
    const x = k.strings.map((y, S) => {
      if (!y.length) return y;
      const b = y[y.length - 1];
      return p(S, b + 1) ? [...y.slice(0, -1), b + 1] : y;
    }), v = x.flat();
    return { ...k, strings: x, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const $f = 17;
function Gk({ open: i }) {
  const [s, o] = A.useState("mp"), [c, d] = A.useState({ pentatonic: [], "3nps": [] }), [f, p] = A.useState(!1), [h, k] = A.useState(!1), x = A.useRef(null), v = Wl.find((w) => w.id === s) ?? Wl[0], y = c[v.system], S = Hk(v, y, $f), b = S.some((w) => w.positions.length > 0), _ = De.renderBoard(Ua, v.scale, $f, {
    automatic: !0,
    boxes: S,
    onlyBoxNotes: b && f,
    label: v.title + (y.length ? ", " + y.map((w) => "boksi " + w).join(", ") : "")
  });
  A.useEffect(() => {
    const w = x.current;
    !w || !i || S.length === 1 && De.revealPositions(w, ".box-highlight");
  }, [_, i]);
  function N(w, I) {
    d((D) => ({ ...D, [v.system]: I ? [...D[v.system], w].sort((K, V) => K - V) : D[v.system].filter((K) => K !== w) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: s, onChange: (w) => o(w.target.value), children: Wl.map((w) => /* @__PURE__ */ a.jsx("option", { value: w.id, children: w.title }, w.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Uk(v.scale).join(" · ") })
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
    /* @__PURE__ */ a.jsxs("details", { className: "song-box-settings", open: h, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (w) => {
        w.preventDefault(), k((I) => !I);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: Th(v.system) }, (w, I) => I + 1).map((w) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": w, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: w,
            checked: y.includes(w),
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
            checked: b && f,
            disabled: !b,
            onChange: (w) => p(w.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: b ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
let Mh = null;
function Wk() {
  return Ak(new URLSearchParams(location.search).get("kappale")) ?? Mh ?? _k;
}
function Qk(i) {
  Mh = i;
  const s = new URL(location.href);
  Nh(s.searchParams.get("kappale")) && (s.searchParams.set("kappale", Pk(i)), history.replaceState(history.state, "", s.pathname + s.search + s.hash));
}
const Yk = {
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
}, Ff = 1e-3;
function If(i, s) {
  try {
    i.currentTime = s;
  } catch {
  }
}
function Df(i) {
  if (!Number.isFinite(i) || i < 0) return "0:00";
  const s = Math.floor(i);
  return String(Math.floor(s / 60)) + ":" + String(s % 60).padStart(2, "0");
}
function Jk({ onBack: i }) {
  const s = A.useRef(null), o = A.useRef(null), c = A.useRef(null), d = A.useRef(0), f = A.useRef(new fh()), p = A.useRef(null), [h, k] = A.useState(Wk), x = Yk[h], [v, y] = A.useState(!1), [S, b] = A.useState(!0), [_, N] = A.useState(!0), [w, I] = A.useState(!1), [D, K] = A.useState(!1), [V, B] = A.useState(!1), [F, O] = A.useState(Nv), [T] = A.useState(() => $v()), Y = A.useRef(null), [X, xe] = A.useState(""), [Ee, Z] = A.useState(0), [ce, H] = A.useState(0), [ue, oe] = A.useState("");
  function W(z = !1, ie) {
    const ae = s.current;
    if (ae)
      for (const de of [o.current, c.current])
        de && (!ie || de === ie) && f.current.align(ae, de, z);
  }
  function le() {
    return [
      ["backing", s.current, !0],
      ["guitar", o.current, S],
      ["vocals", c.current, _]
    ];
  }
  function te(z = F, ie) {
    for (const [ae, de, Ne] of le()) {
      if (!de) continue;
      const Se = ff(ae, z, ie?.[ae] ?? Ne);
      if (T === "webaudio" && Y.current?.routed(de))
        Y.current.setLevel(de, Se);
      else
        try {
          de.volume = ff(ae, z);
        } catch {
        }
    }
  }
  function C(z) {
    O(z), Ev(z), te(z);
  }
  function j() {
    d.current++, s.current?.pause(), o.current?.pause(), c.current?.pause(), y(!1);
  }
  function se(z) {
    if (z !== h) {
      p.current = null, j();
      for (const ie of [s.current, o.current, c.current])
        if (ie)
          try {
            ie.currentTime = 0;
          } catch {
          }
      Z(0), H(0), oe(""), k(z), Qk(z);
    }
  }
  function fe(z) {
    const ie = s.current;
    if (!ie || !Number.isFinite(z)) return;
    const ae = Math.max(0, Math.min(z, Number.isFinite(ie.duration) ? ie.duration : z));
    p.current = ae, Z(ae), If(ie, ae);
  }
  function we(z) {
    const ie = p.current;
    if (ie === null || z !== s.current || z.seeking) return;
    const ae = Number.isFinite(z.duration) ? Math.min(ie, z.duration) : ie;
    if (ae !== ie && (p.current = ae, Z(ae)), Math.abs(z.currentTime - ae) < Ff) return;
    const de = z.seekable;
    for (let Ne = 0; Ne < de.length; Ne++)
      if (de.start(Ne) <= ae && ae <= de.end(Ne)) {
        If(z, ae);
        return;
      }
  }
  function G(z) {
    if (z !== s.current) return;
    const ie = p.current;
    if (ie === null)
      Z(z.currentTime);
    else if (z.readyState >= 1 && !z.seeking && Math.abs(z.currentTime - ie) < Ff) {
      p.current = null, W(!0);
      return;
    }
    z.paused || W();
  }
  async function U() {
    const z = s.current, ie = o.current, ae = c.current;
    if (!z || !ie || !ae) return;
    if (v) {
      j();
      return;
    }
    oe("");
    const de = p.current ?? z.currentTime;
    if (Number.isFinite(z.duration) && de >= z.duration - 0.05 && fe(0), we(z), T === "webaudio") {
      const Se = Y.current ??= new Dv(), Re = Se.unlock() && [z, ie, ae].map((Xe) => Se.route(Xe)).every(Boolean);
      xe(Re ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Se.lastError);
    }
    te(), ie.muted = !S, ae.muted = !_, W(!0);
    const Ne = ++d.current;
    try {
      S || ie.pause(), _ || ae.pause();
      const Se = [z.play(), ...S ? [ie.play()] : [], ..._ ? [ae.play()] : []];
      if (await Promise.all(Se), Ne !== d.current) return;
      if (W(), y(!0), T === "webaudio" && Y.current?.routed(z)) {
        const Re = Y.current;
        setTimeout(() => {
          Ne === d.current && Re.state !== "running" && oe(`Ääni ei käynnistynyt (Web Audio: ${Re.state}). Pysäytä ja soita uudelleen.${Re.lastError ? " " + Re.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (Ne !== d.current) return;
      j(), oe("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function ne(z, ie, ae) {
    if (!z) return;
    if (z.muted = !ie, !ie) {
      z.pause();
      return;
    }
    !s.current || !v || (W(!0, z), z.play().catch(() => oe(ae + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function q(z) {
    b(z), te(F, { guitar: z }), ne(o.current, z, "Kitararaita");
  }
  function ve(z) {
    N(z), te(F, { vocals: z }), ne(c.current, z, "Lauluraita");
  }
  return A.useEffect(() => {
    const z = () => {
      document.hidden && j();
    };
    return document.addEventListener("visibilitychange", z), () => {
      document.removeEventListener("visibilitychange", z), d.current++, s.current?.pause(), o.current?.pause(), c.current?.pause(), Y.current?.close();
    };
  }, []), A.useEffect(() => {
    te();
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
          onChange: (z) => se(z.target.value),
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
          x.label,
          " · ",
          x.length,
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
            onChange: (z) => fe(Number(z.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          Df(Ee),
          " / ",
          Df(ce)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: S,
              onChange: (z) => q(z.target.checked)
            }
          ),
          " Kitara kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: _,
              onChange: (z) => ve(z.target.checked)
            }
          ),
          " Laulu kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: w,
              onChange: (z) => I(z.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": T, children: [
          /* @__PURE__ */ a.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ a.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            F > 0 && /* @__PURE__ */ a.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            F > 50 && /* @__PURE__ */ a.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: F,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": F + " %",
              onChange: (z) => C(Number(z.target.value))
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-hidden": "true", children: [
            F,
            " %"
          ] })
        ] })
      ] }),
      X && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: X }),
      /* @__PURE__ */ a.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ a.jsxs("a", { href: x.download, download: x.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ a.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ a.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          x.label,
          ", koko kappale · ",
          x.downloadSize
        ] })
      ] }),
      ue && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: ue }),
      /* @__PURE__ */ a.jsx(
        "audio",
        {
          ref: s,
          src: x.backing,
          preload: "metadata",
          loop: w,
          onLoadedMetadata: (z) => {
            z.currentTarget === s.current && (H(z.currentTarget.duration), we(z.currentTarget));
          },
          onProgress: (z) => we(z.currentTarget),
          onCanPlay: (z) => we(z.currentTarget),
          onTimeUpdate: (z) => G(z.currentTarget),
          onEnded: (z) => {
            z.currentTarget !== s.current || z.currentTarget.loop || (p.current = null, o.current?.pause(), c.current?.pause(), y(!1), Z(z.currentTarget.duration));
          },
          onPause: (z) => {
            z.currentTarget === s.current && y(!1);
          },
          onError: () => oe(x.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
        },
        h + "-backing"
      ),
      /* @__PURE__ */ a.jsx(
        "audio",
        {
          ref: o,
          src: x.guitar,
          preload: "metadata",
          muted: !S,
          loop: w,
          onLoadedMetadata: () => {
            s.current?.paused && W(!0);
          },
          onError: () => oe(x.label + ": kitararaita puuttuu tai ei lataudu.")
        },
        h + "-guitar"
      ),
      /* @__PURE__ */ a.jsx(
        "audio",
        {
          ref: c,
          src: x.vocals,
          preload: "metadata",
          muted: !_,
          loop: w,
          onLoadedMetadata: () => {
            s.current?.paused && W(!0);
          },
          onError: () => oe(x.label + ": lauluraita puuttuu tai ei lataudu.")
        },
        h + "-vocals"
      )
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: D, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (z) => {
        z.preventDefault(), K((ie) => !ie);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(Vk, { version: h, position: Ee, loop: w, onSeek: fe })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: V, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (z) => {
        z.preventDefault(), B((ie) => !ie);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(Gk, { open: V })
    ] })
  ] });
}
const cu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Ba = (i, s = 1) => i.toFixed(s).replace(".", ",").replace("-", "−"), bh = (i) => {
  const s = Math.round(i);
  return (s > 0 ? "+" : s < 0 ? "−" : "±") + Math.abs(s);
}, du = (i) => i ? i.label || "Järjestelmän oletustulo" : "";
function Xk(i, s, o, c) {
  if (c) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (i) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${du(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
      return [`Viritä kitara. Sävel hyväksytään, kun poikkeama on enintään ±${s.cents} senttiä.`];
    case "pitch":
      return [`Mikrofoni toimii. Harjoituksessa sävel hyväksytään, kun se soi vakaana ${s.stability} ms.`];
    default:
      return [];
  }
}
function _h({ frame: i, threshold: s }) {
  const o = i?.rms ?? 0, c = ys(o), d = (i?.peak ?? 0) >= 0.98 ? "clip" : o >= s ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${d}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, c)),
      "aria-valuetext": `${Ba(Math.max(-60, c), 0)} desibeliä${o >= s ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${kf(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${kf(s) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function Zk({ mic: i, frame: s, heard: o, s: c, now: d }) {
  const f = vh(i.phase, s), p = o && d - o.at < 1500 ? o : null, h = f === "pitch" || f === "untuned" || p ? p ? `Kuulen: ${Pe(p.midi, c.flats, !0)} · ${bh(p.cents)} senttiä${p.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : f === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : f === "silent" ? "Kuuntelen… soita sävel" : cu[f];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${f}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: h }),
    i.phase === "on" && /* @__PURE__ */ a.jsx(_h, { frame: s, threshold: c.minRms })
  ] });
}
function qk({ mic: i, frame: s, heard: o, accepted: c, now: d, s: f, change: p, devices: h, locked: k, calibrating: x, calibration: v, onTest: y, onStop: S, onCalibrate: b }) {
  const _ = A.useId(), N = vh(i.phase, s), w = i.purpose === "test" && i.phase !== "off" && i.phase !== "error", I = i.phase === "on", D = o && d - o.at < 1500 ? o : null, K = D && (N === "pitch" || N === "untuned"), V = I && (s?.peak ?? 0) >= 0.98, B = i.phase === "error" ? [] : Xk(N, f, i.info, V), F = !f.device || h.some((T) => T.deviceId === f.device), O = (T, Y) => p({ ...f, [T]: Y });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${_}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${_}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: f.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${N}`, "data-testid": "mic-state", "data-reading": N, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      i.phase === "error" ? i.error : cu[N],
      N === "pitch" && D ? ` ${Pe(D.midi, f.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: i.phase === "on" ? `Mikrofoni kuuntelee: ${du(i.info)}.` : i.phase === "error" ? i.error : cu[i.phase] }),
    i.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    I && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          du(i.info),
          i.info && i.info.channels > 1 ? ` · kanava ${(s?.channel ?? 0) + 1}/${i.info.channels}` : "",
          i.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(_h, { frame: s, threshold: f.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Ba(Math.max(-60, ys(s?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: D ? Pe(D.midi, f.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: D ? `${Ba(D.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: D ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          bh(D.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${D.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, D.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: K ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: D ? `${Math.round(D.clarity * 100)} %` : s?.clarity !== void 0 && N === "noise" ? `${Math.round(s.clarity * 100)} % · alle rajan ${Math.round(f.clarity * 100)} %` : "–" })
      ] })
    ] }),
    I && c && d - c.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Pe(c.midi, f.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    B.length > 0 && I && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: B.map((T) => /* @__PURE__ */ a.jsx("li", { children: T }, T)) }),
    i.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      w ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: S, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: f.input === "mic" && i.phase !== "on" ? "primary" : "", disabled: k, onClick: y, children: "Testaa mikrofoni" }),
      w && I && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: x, onClick: b, children: x ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && i.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${_}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${_}-device`, value: f.device, onChange: (T) => O("device", T.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !F && /* @__PURE__ */ a.jsx("option", { value: f.device, children: "Aiemmin valittu laite" }),
              h.map((T, Y) => /* @__PURE__ */ a.jsx("option", { value: T.deviceId, children: T.label || `Äänitulo ${Y + 1}` }, T.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-rms`, children: [
              "Äänikynnys · ",
              Ba(ys(f.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: f.minRms, onChange: (T) => O("minRms", Number(T.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(f.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: f.clarity, onChange: (T) => O("clarity", Number(T.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-stability`, children: [
              "Vakaa sävel vähintään · ",
              f.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-stability`, type: "range", min: "120", max: "800", step: "20", value: f.stability, onChange: (T) => O("stability", Number(T.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-cents`, children: [
              "Vireen toleranssi · ±",
              f.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-cents`, type: "range", min: "10", max: "45", step: "1", value: f.cents, onChange: (T) => O("cents", Number(T.target.value)) })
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
function ey(i, s) {
  const o = new Blob([JSON.stringify(s, null, 2)], { type: "application/json" }), c = URL.createObjectURL(o), d = document.createElement("a");
  d.href = c, d.download = i, d.click(), setTimeout(() => URL.revokeObjectURL(c), 1e3);
}
function ty({ notice: i, label: s, file: o, actions: c, unknownRemoval: d, disabled: f = !1, changed: p }) {
  const { kept: h, ambiguous: k, unknown: x } = i, v = h.filter((w) => w.reason !== "tuntematon").length, y = h.length - v;
  if (!h.length && !k && !x) return null;
  const S = async () => ey(o, await c.exportEvidence()), b = Gp(i), _ = async () => {
    const I = [v === 1 ? "tallessa oleva eriävä kopio" : v > 1 ? `${v} tallessa olevaa eriävää kopiota` : "", k ? `epäselvän tallennuksen merkintä (revisio ${k.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${s}: poistetaanko ${I}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await c.forget(b), p?.());
  }, N = async () => {
    const w = x?.where === "peili" ? "yhteensopivuuskopio" : "tallenne";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${w} (${s})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${d} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await c.replace?.(), p?.());
  };
  return /* @__PURE__ */ a.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    x && /* @__PURE__ */ a.jsxs("p", { children: [
      x.where === "peili" ? `${s}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${s}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    v > 0 && /* @__PURE__ */ a.jsxs("p", { children: [
      s,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      v,
      " kpl, enintään 3 uusinta säilyy)."
    ] }),
    y > 0 && /* @__PURE__ */ a.jsxs("p", { "data-testid": "unknown-copies", children: [
      s,
      ": tallessa on ",
      y === 1 ? "tuntemattoman tallennusversion kopio" : `${y} tuntemattoman tallennusversion kopiota`,
      ". Sen on voinut kirjoittaa esimerkiksi uudempi sivuversio. Sitä ei yhdistetty tietoihisi, eikä painike Poista eriävät kopiot poista sitä. ",
      d,
      " Kaikkia kopioita säilyy yhteensä enintään kolme uusinta. Lataa kopio, jos haluat säilyttää sen."
    ] }),
    k && /* @__PURE__ */ a.jsxs("p", { children: [
      s,
      ": aiemman sivuversion keskeneräinen tallennus (revisio ",
      k.revision,
      ") jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu."
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        S();
      }, children: "Lataa eriävät kopiot" }),
      x && c.replace && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: f, onClick: () => {
        N();
      }, children: x.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (v > 0 || k) && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: f, onClick: () => {
        _();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
const ny = (i) => i.mode === "scale" ? De.scaleNotes(De.SCALES[i.scale]) : Pi[i.mode === "caged" ? "maj" : i.chord].tones, zf = (i, s) => ny(i).find(([o]) => o === s)?.[1], Ah = (i) => i.mode === "scale" || i.mode === "chord" || i.mode === "caged", iy = (i) => i.direction === "up" ? "ylöspäin" : "alaspäin";
function sy(i, s) {
  return s.choices === "note" ? "Valitse sävelnimi." : s.choices === "degree" ? "Valitse aste." : i.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function ry(i, s, o, c, d) {
  return s.choices === "degree" ? `Oikein! ${ur(i.root, s.interval, s.degree)} on ${s.degree}. aste.` : Ah(i) ? `Oikein! ${s.degree}. aste on ${ur(i.root, s.interval, s.degree)}.` : i.mode === "interval" ? `Oikein! ${Pe(s.reference, i.flats, !0)} → ${s.name} on ${cr[s.interval]} ${iy(s)}.` : i.mode === "notes" ? o === "board" && d ? `Oikein! ${Pe(d.midi, i.flats)} on ${Uf[d.string]}: ${Ri(d.fret)}.` : `Oikein! Soitit sävelen ${Pe(c, i.flats, !0)}.` : `Oikein! Sävel oli ${s.name}.`;
}
function ay(i, s, o, c, d) {
  if (o === "note") return `Ei ${Pe(c, i.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${zf(i, c) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!d) return "Vastaus ei osunut. Yritä uudelleen.";
  const f = Be(d.midi) === Be(s.midi);
  if (i.mode === "notes")
    return d.string !== s.position.string ? `Tuo on ${Xt[d.string]}-kieli. Etsi sävel ${mu[s.position.string]}.` : f ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${s.name}.` : `Tuo on ${Pe(d.midi, i.flats)}. Etsi ${s.name}.`;
  if (Ah(i)) {
    const p = Be(d.midi - i.root), h = zf(i, p), k = i.mode === "scale" ? "asteikkoon" : "sointuun";
    return h ? f && s.check === "pitch" && d.midi !== s.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${s.name}.` : f ? `Oikea sävel, mutta ${i.mode === "caged" ? "muodon" : i.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${s.degree}. aste sen sisältä.` : `Tuo on ${ur(i.root, p, h)} eli ${h}. aste. Etsi ${s.degree}. aste.` : `Tuo on ${Pe(d.midi, i.flats)}, joka ei kuulu ${k}. Etsi ${s.degree}. aste.`;
  }
  return f ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Pe(d.midi, i.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function oy(i, s, o) {
  const c = Pe(o, i.flats, !0);
  return Be(o) === Be(s.midi) ? `Kuulin sävelen ${c}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${c}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function Ph(i, s = !1) {
  const o = i.split(":"), c = (p) => Number(o[p]), d = (...p) => p.every((h) => Number.isInteger(c(h))), f = (p, h) => Xt[p] ? `${Xt[p]}-kieli, ${Ri(h)}` : null;
  switch (o[0]) {
    case "notes":
      return d(1, 2) ? f(c(1), c(2)) : null;
    case "ear-note":
      return d(1) ? `Kuultu sävel ${Pe(c(1), s)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && d(1) ? `Kuule ja toista: ${Pe(c(1), s, !0)}` : d(1, 2) && f(c(1), c(2)) ? `Kuule ja toista: ${f(c(1), c(2))}` : null;
    case "interval":
      return d(1) && cr[c(1)] ? `${cr[c(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const p = o[2];
      if (!d(1, 3) || !Pi[p]) return null;
      const h = Pi[p].tones.find(([k]) => k === c(3))?.[1];
      return h ? `${Hf(c(1), p)}: ${h}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const p = De.SCALES[o[2]];
      if (!d(1) || !p) return null;
      const h = `${ci(c(1))}-${p.name}`;
      if (o.length === 5 && d(3)) {
        const k = De.scaleNotes(p).find(([x]) => x === c(3))?.[1];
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
function Bf(i) {
  return Object.entries(i).flatMap(([s, o]) => {
    const [c, d, f, ...p] = s.split(":");
    return !p.length || !["solo", "guided"].includes(f) ? [] : [{ key: s, input: c, check: d, guided: f === "guided", item: p.join(":"), mode: p[0], stat: o }];
  });
}
const fu = (i) => (i / 1e3).toFixed(1).replace(".", ",") + " s", ly = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function uy(i) {
  const s = i.solo === void 0 ? `${i.first}/${i.count} heti oikein` : i.solo ? `itsenäisesti ${i.soloFirst ?? 0}/${i.solo} heti oikein${i.count > i.solo ? ` · ${i.count - i.solo} vihjeen kanssa` : ""}` : `${i.count} vastausta vihjeen kanssa`;
  return `${new Date(i.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${hs(i.mode)}${i.hints ? ` · ${Wa[i.hints].title}` : ""} · ${s} · keskimäärin ${fu(i.ms / Math.max(1, i.count))}${i.complete ? "" : " · keskeytetty"}`;
}
const cy = "Kitaraharjoittelijassa kopio poistuu, kun poistat harjoitustulokset. Painike Poista harjoitustulokset toimii tähän myös silloin, kun tuloksia ei ole. Jos selaimessa on yhä sama tuntematon versio ja näkyvissä on painike Korvaa yhteensopivuuskopio tai Korvaa tuntematon tallenne, valitse se ensin. Muuten nollaus tallettaa saman version heti uudelleen kopioksi. Kopio poistuu myös, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta.", Rh = { peili: "Korvaa yhteensopivuuskopio", tallenne: "Korvaa tuntematon tallenne" }, dy = { peili: "selaimen yhteensopivuuskopiossa", tallenne: "selaimen tallenteessa" }, fy = { peili: "Selaimen yhteensopivuuskopiossa", tallenne: "Selaimen tallenteessa" }, Vf = (i) => i === 1 ? "tallessa oleva tuntemattoman tallennusversion kopio" : `${i} tallessa olevaa tuntemattoman tallennusversion kopiota`, Ql = {
  poistettu: "Harjoitustulokset poistettu.",
  "peili-odottaa": "Harjoitustulokset poistettiin selaintietokannasta, mutta selaimen yhteensopivuuskopiota ei voitu vielä päivittää. Vanhempi sivuversio voi näyttää poistetut tulokset, kunnes päivitys onnistuu. Valitse Tarkista selaintallennus uudelleen.",
  "ei-poistettu": "Tuloksia ei poistettu, koska selaintallennusta ei voitu lukea tai vahvistaa. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.",
  epavarma: "Nollausta ei voitu vahvistaa, eikä selaimesta voitu tarkistaa, poistettiinko tulokset. Näkyvät tiedot voivat olla vanhentuneita. Valitse Tarkista selaintallennus uudelleen ja yritä sitten nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta."
}, hy = "Harjoitustulokset poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.";
function my(i, s) {
  const { outcome: o, unknownBefore: c } = i;
  if (o === "ei-poistettu" || o === "epavarma") return { text: Ql[o], error: !0, settled: !0 };
  const { mirror: d, kept: f, unknown: p } = s.evidence, h = o === "peili-odottaa" && !(s.evidenceRead && d === "ajantasainen"), k = [h ? Ql["peili-odottaa"] : o === "peili-odottaa" ? hy : Ql.poistettu];
  let x = !0;
  if (c) {
    const v = f.filter((y) => y.reason === "tuntematon").length;
    s.evidenceRead ? v ? p ? k.push(`Tuntemattoman tallennusversion kopio on yhä tallessa, koska ${dy[p.where]} on edelleen sama tuntematon versio. Jos haluat poistaa kopion, valitse ensin ${Rh[p.where]} ja sitten Poista harjoitustulokset.`) : k.push("Tallessa on yhä tuntemattoman tallennusversion kopio. Voit ladata sen painikkeella Lataa eriävät kopiot.") : k.push(c === 1 ? "Myös tuntemattoman tallennusversion kopio poistettiin." : "Myös tuntemattoman tallennusversion kopiot poistettiin.") : (x = !1, k.push("Tuntemattoman tallennusversion kopion poistoa ei voitu vielä tarkistaa. Lataa kopio tarvittaessa painikkeella Lataa eriävät kopiot."));
  }
  return { text: k.join(" "), error: h, settled: !h && x };
}
function py(i, s) {
  const { kept: o, ambiguous: c, unknown: d } = s, f = o.filter((v) => v.reason === "tuntematon"), p = o.length - f.length, h = d ? f.filter((v) => v.digest === d.digest).length : 0, k = f.length - h;
  return [
    i ? "Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta?" : `Harjoitustuloksia ei ole. Poistetaanko ${Vf(k)} tästä selaimesta?`,
    "Asetukset säilyvät.",
    p || c ? "Myös tallessa olevat eriävät kopiot poistetaan." : "",
    i && k ? `Myös ${Vf(k)} poistetaan. Sen on voinut kirjoittaa uudempi sivuversio.` : "",
    d ? `${fy[d.where]} on yhä tuntematon tallennusversio. Nollaus ei poista sitä, vaan se jää talteen tuntemattoman tallennusversion kopioksi. Jos haluat poistaa sen, valitse ensin ${Rh[d.where]} ja sitten Poista harjoitustulokset.` : "",
    o.length || c || d ? "Jos haluat säilyttää kopiot, älä vahvista poistoa vaan lataa ne ensin painikkeella Lataa eriävät kopiot." : "",
    "Tätä ei voi perua."
  ].filter(Boolean).join(" ");
}
function Lh(i, s) {
  const o = new Blob([JSON.stringify(s, null, 2)], { type: "application/json" }), c = URL.createObjectURL(o), d = document.createElement("a");
  d.href = c, d.download = i, d.click(), setTimeout(() => URL.revokeObjectURL(c), 1e3);
}
function Oh({ store: i, warning: s = !1 }) {
  const o = i.unconfirmedResults;
  return o.length ? /* @__PURE__ */ a.jsxs("div", { children: [
    s && /* @__PURE__ */ a.jsx("p", { role: "status", children: i.warning }),
    /* @__PURE__ */ a.jsxs("p", { children: [
      o.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Lh(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: o }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function vy({ store: i, s, locked: o, changed: c }) {
  const [d, f] = A.useState(""), [p, h] = A.useState(!1), [k, x] = A.useState(null), v = k && my(k, i);
  A.useEffect(() => {
    v?.settled && (f(v.text), h(v.error), x(null));
  });
  const y = A.useRef(null), { recent: S, sessions: b, stats: _ } = i.data, N = Oi(s), w = eh(s), I = [...new Set(S.map((T) => T.mode))].map((T) => {
    const Y = S.filter((X) => X.mode === T);
    return { mode: T, ...eu(Y), last: Math.max(...Y.map((X) => X.at)) };
  }).sort((T, Y) => Y.last - T.last), D = Bf(_).filter((T) => !T.guided && T.mode === s.mode && T.input === N && T.check === w && T.stat.attempts >= 3).map((T) => ({ ...T, score: ku(T.stat), text: Ph(T.item, s.flats) })).filter((T) => T.text && T.score < 0.8).sort((T, Y) => T.score - Y.score).slice(0, 5), K = Bf(_).reduce((T, Y) => T + Y.stat.attempts, 0);
  async function V(T) {
    if (T)
      try {
        const Y = await T.text();
        if (K && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await i.restore(Y), x(null), f(i.warning ? "" : "Varmuuskopio palautettu."), h(!1), c();
      } catch {
        x(null), f("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio."), h(!0);
      } finally {
        y.current && (y.current.value = "");
      }
  }
  const B = i.evidence.kept.filter((T) => T.reason === "tuntematon").length, F = K > 0 || B > 0 && !i.evidence.unknown;
  async function O() {
    if (!window.confirm(py(K, i.evidence))) return;
    const T = i.evidence.kept.filter((X) => X.reason === "tuntematon").length, Y = await i.clearProgress();
    x({ outcome: Y, unknownBefore: T }), c();
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    K === 0 ? /* @__PURE__ */ a.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        K,
        " vastattua kysymystä · ",
        b.length,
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
        /* @__PURE__ */ a.jsx("tbody", { children: I.map((T) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: hs(T.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: T.count }),
          /* @__PURE__ */ a.jsx("td", { children: T.solo ? `${T.soloFirst}/${T.solo} · ${Math.round(T.soloFirst / T.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: T.guided }),
          /* @__PURE__ */ a.jsx("td", { children: fu(T.ms / T.count) })
        ] }, T.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    D.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        hs(s.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: D.map((T) => /* @__PURE__ */ a.jsxs("li", { children: [
        T.text,
        " · viime aikoina ",
        Math.round(fr(T.stat) * 100),
        " % heti oikein · ",
        fu(hr(T.stat))
      ] }, T.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: K ? `Harjoituksessa ${hs(s.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        ly[s.input],
        ") ja tarkistuksella (",
        s.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(lv, { area: { strings: s.strings, min: s.min, max: s.max, fixed: "" }, stats: _, input: s.input, check: s.check, flats: s.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      b.length ? /* @__PURE__ */ a.jsx("ul", { children: b.slice(-10).reverse().map((T) => /* @__PURE__ */ a.jsx("li", { children: uy(T) }, T.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: i.loading, onClick: () => Lh("musiikin-kartta-harjoittelu.json", i.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => y.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: y, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (T) => {
          V(T.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !F, onClick: O, children: "Poista harjoitustulokset" })
      ] }),
      v ? /* @__PURE__ */ a.jsx("p", { role: "status", className: v.error ? "error" : void 0, "data-testid": "progress-note", children: v.text }) : d && /* @__PURE__ */ a.jsx("p", { role: "status", className: p ? "error" : void 0, "data-testid": "progress-note", children: d })
    ] }),
    /* @__PURE__ */ a.jsx(
      ty,
      {
        notice: i.evidence,
        label: "Kitaraharjoittelija",
        file: "musiikin-kartta-eriavat-kopiot.json",
        disabled: o,
        unknownRemoval: cy,
        changed: c,
        actions: {
          exportEvidence: () => i.evidenceExport(),
          forget: (T) => i.forgetEvidence(T),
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
    /* @__PURE__ */ a.jsx(Oh, { store: i })
  ] });
}
function ky() {
  try {
    return new rf(localStorage, navigator.locks);
  } catch {
    return new rf();
  }
}
const Kf = (i) => ({ minRms: i.minRms, minClarity: i.clarity, stabilityMs: i.stability, centsTolerance: i.cents }), yy = (i) => (i / 1e3).toFixed(1).replace(".", ",") + " s", gy = [0, 2, 4, 5, 7, 9, 11];
function jy(i) {
  return i.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : i.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : i.mode === "chord" ? i.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : i.mode === "scale" ? ["mp", "majp"].includes(i.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function xy() {
  const [i] = A.useState(ky), [s, o] = A.useState(() => tf(location.search, i.data.settings)), [, c] = A.useReducer((R) => R + 1, 0);
  A.useEffect(() => {
    let R = !0;
    const he = i.subscribe(c);
    return i.ready.then(() => {
      R && o(tf(location.search, i.data.settings));
    }), () => {
      R = !1, he();
    };
  }, [i]);
  const d = A.useRef(null), f = A.useRef(new ak()), p = A.useRef(new yr()), h = A.useRef(0), k = A.useRef(), x = A.useRef(), v = A.useRef(null), y = A.useRef(0), S = A.useRef(null), b = A.useRef(s);
  b.current = s;
  const [_, N] = A.useState({ phase: "off", purpose: "none" }), w = A.useRef(_), I = (R) => {
    w.current = R, N(R);
  }, [D, K] = A.useState(null), [V, B] = A.useState(null), [F, O] = A.useState(null), [T, Y] = A.useState(0), [X, xe] = A.useState([]), [Ee, Z] = A.useState(!1), [ce, H] = A.useState(!1), [ue, oe] = A.useState(""), [W, le] = A.useState("info"), [te, C] = A.useState(""), [j, se] = A.useState(0), [fe, we] = A.useState([]), [G, U] = A.useState([]), [ne, q] = A.useState(null), [ve, z] = A.useState(!1), [ie, ae] = A.useState(""), [de, Ne] = A.useState(""), [Se, Re] = A.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : Nh(R.get("kappale")) ? "songs" : gv(R.get("polku"));
  }), [Xe, He] = A.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.get("polku") === "otelauta" && R.get("harjoitus") === "savelten-etsinta";
  });
  function et() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), He(!0);
  }
  function rt() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), He(!1);
  }
  function gt() {
    Re(null), He(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Qe = () => {
    Uv().then(xe).catch(() => {
    });
  };
  function Ie() {
    clearTimeout(x.current), v.current = null, z(!1);
  }
  function Ze() {
    K(null), B(null), O(null);
  }
  function pt() {
    f.current.stop(), Ie(), I({ phase: "off", purpose: "none" }), Ze();
  }
  async function Zt(R) {
    if (f.current.active && w.current.phase === "on")
      return Ie(), I({ ...w.current, purpose: R }), f.current.rearm(), !0;
    I({ phase: "requesting", purpose: R }), Ze();
    try {
      const he = await f.current.start(b.current.device, {
        ...Kf(b.current),
        onFrame: (Ke) => Rt.current.frame(Ke),
        onStableNote: (Ke) => Rt.current.stable(Ke)
      }, () => Rt.current.lost());
      return he ? (I({ phase: "on", purpose: R, info: he }), Qe(), !0) : !1;
    } catch (he) {
      return I({ phase: "error", purpose: "none", error: rk(he) }), !1;
    }
  }
  function It(R) {
    v.current?.push(R.rms);
    const he = performance.now();
    he - y.current < 66 || (y.current = he, K(R), Y(he), R.midi !== void 0 && R.frequency !== void 0 && B({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: he }));
  }
  function qt(R) {
    w.current.purpose === "test" ? O(R) : w.current.purpose === "round" && Lt(R.midi, "mic", void 0, R.heldMs);
  }
  function Gt() {
    const R = w.current.purpose === "round";
    Ie(), Ze(), I({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const he = d.current;
    R && he && ["active", "feedback", "paused"].includes(he.phase) && (_e(), H(!1), he.pause(), C("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), c());
  }
  const Rt = A.useRef({ frame: It, stable: qt, lost: Gt });
  Rt.current = { frame: It, stable: qt, lost: Gt };
  function yn(R) {
    const he = dr(R), Ke = he.device !== b.current.device;
    i.settings(he, b.current), b.current = he, o(he), C(""), f.current.active && (Ke && w.current.purpose === "test" ? (pt(), Zt("test")) : f.current.setOptions(Kf(he)));
  }
  function Ce(R) {
    Ne(""), d.current = null, He(!1), Re(R);
  }
  function ln() {
    ae(""), Zt("test");
  }
  function be() {
    w.current.phase !== "on" || w.current.purpose !== "test" || (Ie(), v.current = [], z(!0), ae("Mitataan taustakohinaa kolme sekuntia. Älä soita."), x.current = setTimeout(() => {
      const R = v.current ?? [];
      if (Ie(), R.length < 10) {
        ae("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: he, noise: Ke, loud: vt } = ok(R);
      yn({ ...b.current, minRms: he }), ae(`Taustakohina on ${Math.round(ys(Ke))} dB ja äänikynnys nyt ${Math.round(ys(he))} dB. ${vt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function _e() {
    h.current++, clearTimeout(k.current), p.current.stop();
  }
  function Le(R, he) {
    const Ke = [...R.results], vt = Date.now();
    return (Je, jt) => {
      const Kn = jt && new Set(jt.map((Di) => Di.id)), ht = Ke.filter((Di) => Di.at > (Je ?? -1) && (!Kn || Kn.has(Di.id)));
      if (!ht.length) return null;
      const vi = eu(ht);
      return {
        id: R.id,
        mode: R.settings.mode,
        count: vi.count,
        first: vi.first,
        ms: vi.ms,
        solo: vi.solo,
        soloFirst: vi.soloFirst,
        hints: R.settings.hints,
        at: vt,
        complete: he
      };
    };
  }
  async function Ge(R) {
    if (!R.question?.sound.length || R.phase !== "active") return;
    _e();
    const he = h.current;
    R.pause(), f.current.pause(), H(!0), le("info"), oe("Kuuntele…"), c();
    try {
      await p.current.play(R.question.sound);
    } catch {
      he === h.current && C("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    he !== h.current || d.current !== R || (R.resume(), f.current.resume(), H(!1), oe(""), c());
  }
  async function at(R) {
    we([]), U([]), q(null), C(""), se(R.hintLevel), f.current.rearm(), le("info"), oe(""), c(), R.question?.sound.length && await Ge(R);
  }
  async function un() {
    const R = b.current, he = Zl(R);
    if (he) {
      C(he);
      return;
    }
    _e();
    const Ke = h.current;
    if (C(""), ae(""), Ne(""), _a(R)) {
      Z(!0);
      const Je = await Zt("round");
      if (Ke !== h.current) return;
      if (Z(!1), !Je) {
        C("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else w.current.phase !== "off" && pt();
    const vt = new yv(
      R,
      () => i.data.stats,
      (Je) => {
        i.record(Je, Le(vt, !1));
      }
    );
    try {
      vt.start();
    } catch (Je) {
      w.current.purpose === "round" && pt(), C(Je instanceof Error ? Je.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    d.current = vt, requestAnimationFrame(() => S.current?.scrollIntoView({ block: "start", behavior: "auto" })), await at(vt);
  }
  function Nt() {
    _e(), Z(!1), pt();
  }
  function Lt(R, he, Ke, vt = 0) {
    const Je = d.current, jt = Je?.question;
    if (!Je || !jt || Je.phase !== "active") return;
    const Kn = Je.answer(R, he, Ke, vt);
    if (Kn !== "ignored") {
      if (Kn === "candidate")
        q(R), le("bad"), oe(oy(Je.settings, jt, R));
      else if (Kn === "wrong")
        Ke ? we((ht) => [...ht, Ke]) : U((ht) => [...ht, R]), le("bad"), oe(ay(Je.settings, jt, he, R, Ke));
      else if (q(null), le("good"), oe(ry(Je.settings, jt, he, R, Ke)), Je.settings.advance) {
        const ht = h.current;
        k.current = setTimeout(() => {
          ht === h.current && Tn();
        }, he === "mic" ? 1800 : 1400);
      }
      c();
    }
  }
  async function Tn() {
    const R = d.current;
    if (!(!R || R.phase !== "feedback")) {
      _e();
      try {
        R.next();
      } catch (he) {
        cn(!1), C(he instanceof Error ? he.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (R.phase === "done") {
        cn(!0);
        return;
      }
      await at(R);
    }
  }
  function cn(R = !1) {
    _e(), H(!1), Z(!1), (w.current.purpose === "round" || w.current.phase === "requesting") && pt();
    const he = d.current, Ke = h.current;
    he?.stop(), q(null), se(0), we([]), U([]), C("");
    const vt = () => {
      Ke === h.current && (Ne(R ? "complete" : "stopped"), le("info"), oe(""), c());
    }, Je = he && i.session(Le(he, R));
    Je ? Je.then(vt) : vt();
  }
  function Mn() {
    const R = d.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    _e(), H(!1), R.pause();
    const he = w.current.purpose === "round";
    he && pt(), le("info"), oe(`Harjoitus on tauolla.${he ? " Mikrofoni on suljettu." : ""}`), c();
  }
  async function gr() {
    const R = d.current;
    if (!R || R.phase !== "paused" || ce) return;
    _e();
    const he = h.current;
    if (C(""), _a(R.settings)) {
      Z(!0);
      const Ke = await Zt("round");
      if (he !== h.current) return;
      if (Z(!1), !Ke) {
        C("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), le("info"), oe(""), c(), R.phase === "active" && (f.current.rearm(), R.question?.sound.length && await Ge(R));
  }
  function xs(R) {
    const he = d.current;
    !he || he.phase !== "active" || (he.useHint(R), se(R), c());
  }
  const mi = A.useRef({ hidden: () => {
  }, restored: () => {
  } });
  mi.current = {
    hidden: () => {
      const R = d.current;
      R && ["active", "feedback"].includes(R.phase) || ce ? Mn() : w.current.phase !== "off" && w.current.phase !== "error" && (_e(), Z(!1), pt());
    },
    restored: () => {
      Z(!1), H(!1), I({ phase: "off", purpose: "none" }), Ze(), c();
    }
  }, A.useEffect(() => {
    Qe();
    const R = () => Qe();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const he = () => {
      h.current++, clearTimeout(k.current), clearTimeout(x.current), f.current.stop(), p.current.stop(), sk(), d.current?.pause();
    }, Ke = () => {
      document.hidden && mi.current.hidden();
    }, vt = (Je) => {
      Je.persisted && mi.current.restored();
    };
    return document.addEventListener("visibilitychange", Ke), window.addEventListener("pagehide", he), window.addEventListener("pageshow", vt), () => {
      he(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Ke), window.removeEventListener("pagehide", he), window.removeEventListener("pageshow", vt);
    };
  }, []);
  const Fi = A.useRef(null), pi = `${d.current?.id}:${d.current?.index}:${d.current?.phase}:${ce}`;
  A.useEffect(() => {
    const R = d.current, he = S.current, Ke = document.activeElement;
    !R || !he || !(Ke === document.body || he.contains(Ke)) || (R.phase === "feedback" ? Fi.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !ce && (Ke === document.body || Ke === Fi.current) && he.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [pi]);
  const $e = d.current, Ye = !!$e && ["active", "paused", "feedback"].includes($e.phase), tt = Ye ? $e.settings : s, dt = Ye ? $e.question : void 0, Dt = !!dt && !!$e?.answered, dn = Ye && $e.phase === "paused" && !ce && !Dt, zn = Ye && $e.phase === "active" && !ce, ws = Ye ? null : Zl(s), Ss = Ye || Ee || i.loading, jr = $i(tt), bn = cv(tt), Bn = dt && !Dt ? j : 0, Ii = dt ? kv(tt, dt, Dt ? 2 : Bn) : { marks: [], text: "" }, xr = [...new Map([...Ii.marks, ...Dt ? [] : fe.map((R) => ({ ...R, label: Pe(R.midi, tt.flats), kind: "wrong" }))].map((R) => [Ue(R), R])).values()], wr = Ye && _a(tt), Sr = !!dt && !dn && (dt.choices === "position" || xr.length > 0), Et = $e ? eu($e.results) : null, Nr = !$e || tt.hints !== "fade" ? "" : $e.index <= 3 ? " · vastaus näkyy" : $e.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", Er = $e && !Ye ? $e.results.filter((R) => R.errors > 0 || R.hint) : [], [Ja, ot] = jy(tt), Vn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
    Vn,
    gn,
    /* @__PURE__ */ a.jsx(xv, { onSelect: Ce })
  ] }) : !Ye && Se === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    gn,
    /* @__PURE__ */ a.jsx(Sk, { onBack: gt })
  ] }) : !Ye && Se === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    gn,
    Xe ? /* @__PURE__ */ a.jsx(Nk, { onBack: rt }) : /* @__PURE__ */ a.jsx(wv, { onBack: gt, onNotes: et })
  ] }) : !Ye && Se === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    gn,
    /* @__PURE__ */ a.jsx(Tk, { onBack: gt })
  ] }) : !Ye && Se === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    gn,
    /* @__PURE__ */ a.jsx(Jk, { onBack: gt })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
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
      /* @__PURE__ */ a.jsx("strong", { children: hs(tt.mode) }),
      " · ",
      uf(tt)
    ] }) : Se === "legacy" ? /* @__PURE__ */ a.jsx(cf, { s, change: yn, locked: Ss, problem: ws }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(cf, { s, change: yn, locked: Ss, problem: ws })
    ] }),
    !Ye && (Se === "legacy" || _a(s)) && /* @__PURE__ */ a.jsx(
      qk,
      {
        mic: _,
        frame: D,
        heard: V,
        accepted: F,
        now: T,
        s,
        change: yn,
        devices: X,
        locked: Ee || i.loading,
        calibrating: ve,
        calibration: ie,
        onTest: ln,
        onStop: pt,
        onCalibrate: be
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: S, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: hs(tt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: Ye ? `Kysymys ${$e.index}${$e.total ? " / " + $e.total : " · vapaa harjoittelu"} · ${Wa[tt.hints].title}${Nr}${$e.phase === "paused" && !ce ? " · tauolla" : ""}` : de === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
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
              /* @__PURE__ */ a.jsx("dd", { children: yy(Et.ms / Et.count) })
            ] })
          ] }),
          Et.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          Er.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(Er.map((R) => Ph(R.item, s.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: uf(s) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Ee ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Nt, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: i.loading || !!ws, onClick: () => {
          un();
        }, children: i.loading ? "Tarkistetaan selaintallennus…" : $e?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !$e && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      Ye && dt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: dn ? "Harjoitus on tauolla." : dt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: dn ? "Kysymys palaa näkyviin, kun jatkat." : ce ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : sy(tt, dt) }),
        $e.hintLevel > 0 && !Dt && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: tt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        wr && /* @__PURE__ */ a.jsx(Zk, { mic: _, frame: D, heard: V, s: tt, now: T }),
        dt.choices === "note" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (tt.accidentals ? Array.from({ length: 12 }, (R, he) => he) : gy).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: G.includes(R) ? "wrong" : Dt && R === dt.midi % 12 ? "right" : "", disabled: !zn || G.includes(R), onClick: () => Lt(R, "note"), children: Pe(R, tt.flats) }, R)) }),
        dt.choices === "degree" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (tt.mode === "scale" ? De.scaleNotes(De.SCALES[tt.scale]) : Pi[tt.chord].tones).map(([R, he]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: G.includes(R) ? "wrong" : Dt && R === dt.interval ? "right" : "", disabled: !zn || G.includes(R), onClick: () => Lt(R, "degree"), children: he }, R)) }),
        Sr && /* @__PURE__ */ a.jsx(
          fi,
          {
            area: bn,
            marks: xr,
            disabled: !zn || dt.choices !== "position" || tt.input === "mic",
            onAnswer: (R) => Lt(R.midi, "board", R),
            caption: jr.fixed === "shape" ? `${tt.shape}-muodon alue` : jr.fixed === "box" ? `Boksin ${tt.box} alue` : "Otelauta"
          }
        ),
        !Dt && !dn && Bn > 0 && Ii.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Ii.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${W}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: ue }),
        ne !== null && $e.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            $e.confirmWrong(), q(null), oe("Kirjattu virheeksi. Etsi sävel uudelleen."), c();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        te && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: te }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          $e.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Fi, onClick: () => {
            Tn();
          }, children: $e.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          $e.phase === "active" && !Dt && !ce && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Bn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => xs(Math.max(1, $e.hintLevel)), children: $e.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Bn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => xs(2), children: "Näytä vastaus" }),
            Bn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => se(0), children: "Piilota vihje" })
          ] }),
          dt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !zn, onClick: () => {
            Ge($e);
          }, children: "Kuuntele uudelleen" }),
          $e.phase === "paused" && !ce ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Ee, onClick: () => {
            gr();
          }, children: Ee ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Mn, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => cn(), children: "Lopeta harjoitus" })
        ] }),
        $e.phase === "feedback" && tt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx(Oh, { store: i, warning: !0 }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: Et?.count ? `Vastattu ${Et.count} · itsenäisesti heti oikein ${Et.soloFirst}/${Et.solo}${Et.guided ? ` · vihjeen kanssa ${Et.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !Ye && te && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: te })
    ] }),
    !Ye && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        s.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(De.CHROM[s.root])}&asteikko=${s.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: Jp(s), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(vy, { store: i, s, locked: Ss, changed: () => {
        const R = dr(i.data.settings);
        b.current = R, o(R), c();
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
Tp.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(xy, {}));
//# sourceMappingURL=app.js.map
