function wp(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Al = { exports: {} }, nr = {}, Pl = { exports: {} }, Oe = {};
var Qd;
function Sp() {
  if (Qd) return Oe;
  Qd = 1;
  var i = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), h = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), j = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), y = Symbol.iterator;
  function S(C) {
    return C === null || typeof C != "object" ? null : (C = y && C[y] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var T = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, N = {};
  function w(C, x, re) {
    this.props = C, this.context = x, this.refs = N, this.updater = re || T;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(C, x) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, x, "setState");
  }, w.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function I() {
  }
  I.prototype = w.prototype;
  function D(C, x, re) {
    this.props = C, this.context = x, this.refs = N, this.updater = re || T;
  }
  var U = D.prototype = new I();
  U.constructor = D, b(U, w.prototype), U.isPureReactComponent = !0;
  var B = Array.isArray, V = Object.prototype.hasOwnProperty, F = { current: null }, L = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(C, x, re) {
    var he, Se = {}, Q = null, K = null;
    if (x != null) for (he in x.ref !== void 0 && (K = x.ref), x.key !== void 0 && (Q = "" + x.key), x) V.call(x, he) && !L.hasOwnProperty(he) && (Se[he] = x[he]);
    var ne = arguments.length - 2;
    if (ne === 1) Se.children = re;
    else if (1 < ne) {
      for (var Z = Array(ne), ke = 0; ke < ne; ke++) Z[ke] = arguments[ke + 2];
      Se.children = Z;
    }
    if (C && C.defaultProps) for (he in ne = C.defaultProps, ne) Se[he] === void 0 && (Se[he] = ne[he]);
    return { $$typeof: i, type: C, key: Q, ref: K, props: Se, _owner: F.current };
  }
  function ie(C, x) {
    return { $$typeof: i, type: C.type, key: x, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function q(C) {
    return typeof C == "object" && C !== null && C.$$typeof === i;
  }
  function xe(C) {
    var x = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(re) {
      return x[re];
    });
  }
  var H = /\/+/g;
  function W(C, x) {
    return typeof C == "object" && C !== null && C.key != null ? xe("" + C.key) : x.toString(36);
  }
  function ce(C, x, re, he, Se) {
    var Q = typeof C;
    (Q === "undefined" || Q === "boolean") && (C = null);
    var K = !1;
    if (C === null) K = !0;
    else switch (Q) {
      case "string":
      case "number":
        K = !0;
        break;
      case "object":
        switch (C.$$typeof) {
          case i:
          case s:
            K = !0;
        }
    }
    if (K) return K = C, Se = Se(K), C = he === "" ? "." + W(K, 0) : he, B(Se) ? (re = "", C != null && (re = C.replace(H, "$&/") + "/"), ce(Se, x, re, "", function(ke) {
      return ke;
    })) : Se != null && (q(Se) && (Se = ie(Se, re + (!Se.key || K && K.key === Se.key ? "" : ("" + Se.key).replace(H, "$&/") + "/") + C)), x.push(Se)), 1;
    if (K = 0, he = he === "" ? "." : he + ":", B(C)) for (var ne = 0; ne < C.length; ne++) {
      Q = C[ne];
      var Z = he + W(Q, ne);
      K += ce(Q, x, re, Z, Se);
    }
    else if (Z = S(C), typeof Z == "function") for (C = Z.call(C), ne = 0; !(Q = C.next()).done; ) Q = Q.value, Z = he + W(Q, ne++), K += ce(Q, x, re, Z, Se);
    else if (Q === "object") throw x = String(C), Error("Objects are not valid as a React child (found: " + (x === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : x) + "). If you meant to render a collection of children, use an array instead.");
    return K;
  }
  function G(C, x, re) {
    if (C == null) return C;
    var he = [], Se = 0;
    return ce(C, he, "", "", function(Q) {
      return x.call(re, Q, Se++);
    }), he;
  }
  function ue(C) {
    if (C._status === -1) {
      var x = C._result;
      x = x(), x.then(function(re) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = re);
      }, function(re) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = re);
      }), C._status === -1 && (C._status = 0, C._result = x);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var le = { current: null }, Y = { transition: null }, de = { ReactCurrentDispatcher: le, ReactCurrentBatchConfig: Y, ReactCurrentOwner: F };
  function te() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Oe.Children = { map: G, forEach: function(C, x, re) {
    G(C, function() {
      x.apply(this, arguments);
    }, re);
  }, count: function(C) {
    var x = 0;
    return G(C, function() {
      x++;
    }), x;
  }, toArray: function(C) {
    return G(C, function(x) {
      return x;
    }) || [];
  }, only: function(C) {
    if (!q(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, Oe.Component = w, Oe.Fragment = o, Oe.Profiler = d, Oe.PureComponent = D, Oe.StrictMode = c, Oe.Suspense = k, Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = de, Oe.act = te, Oe.cloneElement = function(C, x, re) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var he = b({}, C.props), Se = C.key, Q = C.ref, K = C._owner;
    if (x != null) {
      if (x.ref !== void 0 && (Q = x.ref, K = F.current), x.key !== void 0 && (Se = "" + x.key), C.type && C.type.defaultProps) var ne = C.type.defaultProps;
      for (Z in x) V.call(x, Z) && !L.hasOwnProperty(Z) && (he[Z] = x[Z] === void 0 && ne !== void 0 ? ne[Z] : x[Z]);
    }
    var Z = arguments.length - 2;
    if (Z === 1) he.children = re;
    else if (1 < Z) {
      ne = Array(Z);
      for (var ke = 0; ke < Z; ke++) ne[ke] = arguments[ke + 2];
      he.children = ne;
    }
    return { $$typeof: i, type: C.type, key: Se, ref: Q, props: he, _owner: K };
  }, Oe.createContext = function(C) {
    return C = { $$typeof: p, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: f, _context: C }, C.Consumer = C;
  }, Oe.createElement = O, Oe.createFactory = function(C) {
    var x = O.bind(null, C);
    return x.type = C, x;
  }, Oe.createRef = function() {
    return { current: null };
  }, Oe.forwardRef = function(C) {
    return { $$typeof: h, render: C };
  }, Oe.isValidElement = q, Oe.lazy = function(C) {
    return { $$typeof: v, _payload: { _status: -1, _result: C }, _init: ue };
  }, Oe.memo = function(C, x) {
    return { $$typeof: j, type: C, compare: x === void 0 ? null : x };
  }, Oe.startTransition = function(C) {
    var x = Y.transition;
    Y.transition = {};
    try {
      C();
    } finally {
      Y.transition = x;
    }
  }, Oe.unstable_act = te, Oe.useCallback = function(C, x) {
    return le.current.useCallback(C, x);
  }, Oe.useContext = function(C) {
    return le.current.useContext(C);
  }, Oe.useDebugValue = function() {
  }, Oe.useDeferredValue = function(C) {
    return le.current.useDeferredValue(C);
  }, Oe.useEffect = function(C, x) {
    return le.current.useEffect(C, x);
  }, Oe.useId = function() {
    return le.current.useId();
  }, Oe.useImperativeHandle = function(C, x, re) {
    return le.current.useImperativeHandle(C, x, re);
  }, Oe.useInsertionEffect = function(C, x) {
    return le.current.useInsertionEffect(C, x);
  }, Oe.useLayoutEffect = function(C, x) {
    return le.current.useLayoutEffect(C, x);
  }, Oe.useMemo = function(C, x) {
    return le.current.useMemo(C, x);
  }, Oe.useReducer = function(C, x, re) {
    return le.current.useReducer(C, x, re);
  }, Oe.useRef = function(C) {
    return le.current.useRef(C);
  }, Oe.useState = function(C) {
    return le.current.useState(C);
  }, Oe.useSyncExternalStore = function(C, x, re) {
    return le.current.useSyncExternalStore(C, x, re);
  }, Oe.useTransition = function() {
    return le.current.useTransition();
  }, Oe.version = "18.3.1", Oe;
}
var Yd;
function pu() {
  return Yd || (Yd = 1, Pl.exports = Sp()), Pl.exports;
}
var Jd;
function Np() {
  if (Jd) return nr;
  Jd = 1;
  var i = pu(), s = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, d = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(h, k, j) {
    var v, y = {}, S = null, T = null;
    j !== void 0 && (S = "" + j), k.key !== void 0 && (S = "" + k.key), k.ref !== void 0 && (T = k.ref);
    for (v in k) c.call(k, v) && !f.hasOwnProperty(v) && (y[v] = k[v]);
    if (h && h.defaultProps) for (v in k = h.defaultProps, k) y[v] === void 0 && (y[v] = k[v]);
    return { $$typeof: s, type: h, key: S, ref: T, props: y, _owner: d.current };
  }
  return nr.Fragment = o, nr.jsx = p, nr.jsxs = p, nr;
}
var Xd;
function Ep() {
  return Xd || (Xd = 1, Al.exports = Np()), Al.exports;
}
var a = Ep(), _ = pu(), Ta = {}, Rl = { exports: {} }, Ht = {}, Ll = { exports: {} }, Ol = {};
var Zd;
function Cp() {
  return Zd || (Zd = 1, (function(i) {
    function s(Y, de) {
      var te = Y.length;
      Y.push(de);
      e: for (; 0 < te; ) {
        var C = te - 1 >>> 1, x = Y[C];
        if (0 < d(x, de)) Y[C] = de, Y[te] = x, te = C;
        else break e;
      }
    }
    function o(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function c(Y) {
      if (Y.length === 0) return null;
      var de = Y[0], te = Y.pop();
      if (te !== de) {
        Y[0] = te;
        e: for (var C = 0, x = Y.length, re = x >>> 1; C < re; ) {
          var he = 2 * (C + 1) - 1, Se = Y[he], Q = he + 1, K = Y[Q];
          if (0 > d(Se, te)) Q < x && 0 > d(K, Se) ? (Y[C] = K, Y[Q] = te, C = Q) : (Y[C] = Se, Y[he] = te, C = he);
          else if (Q < x && 0 > d(K, te)) Y[C] = K, Y[Q] = te, C = Q;
          else break e;
        }
      }
      return de;
    }
    function d(Y, de) {
      var te = Y.sortIndex - de.sortIndex;
      return te !== 0 ? te : Y.id - de.id;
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
    var k = [], j = [], v = 1, y = null, S = 3, T = !1, b = !1, N = !1, w = typeof setTimeout == "function" ? setTimeout : null, I = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(Y) {
      for (var de = o(j); de !== null; ) {
        if (de.callback === null) c(j);
        else if (de.startTime <= Y) c(j), de.sortIndex = de.expirationTime, s(k, de);
        else break;
        de = o(j);
      }
    }
    function B(Y) {
      if (N = !1, U(Y), !b) if (o(k) !== null) b = !0, ue(V);
      else {
        var de = o(j);
        de !== null && le(B, de.startTime - Y);
      }
    }
    function V(Y, de) {
      b = !1, N && (N = !1, I(O), O = -1), T = !0;
      var te = S;
      try {
        for (U(de), y = o(k); y !== null && (!(y.expirationTime > de) || Y && !xe()); ) {
          var C = y.callback;
          if (typeof C == "function") {
            y.callback = null, S = y.priorityLevel;
            var x = C(y.expirationTime <= de);
            de = i.unstable_now(), typeof x == "function" ? y.callback = x : y === o(k) && c(k), U(de);
          } else c(k);
          y = o(k);
        }
        if (y !== null) var re = !0;
        else {
          var he = o(j);
          he !== null && le(B, he.startTime - de), re = !1;
        }
        return re;
      } finally {
        y = null, S = te, T = !1;
      }
    }
    var F = !1, L = null, O = -1, ie = 5, q = -1;
    function xe() {
      return !(i.unstable_now() - q < ie);
    }
    function H() {
      if (L !== null) {
        var Y = i.unstable_now();
        q = Y;
        var de = !0;
        try {
          de = L(!0, Y);
        } finally {
          de ? W() : (F = !1, L = null);
        }
      } else F = !1;
    }
    var W;
    if (typeof D == "function") W = function() {
      D(H);
    };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), G = ce.port2;
      ce.port1.onmessage = H, W = function() {
        G.postMessage(null);
      };
    } else W = function() {
      w(H, 0);
    };
    function ue(Y) {
      L = Y, F || (F = !0, W());
    }
    function le(Y, de) {
      O = w(function() {
        Y(i.unstable_now());
      }, de);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, i.unstable_continueExecution = function() {
      b || T || (b = !0, ue(V));
    }, i.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ie = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, i.unstable_getFirstCallbackNode = function() {
      return o(k);
    }, i.unstable_next = function(Y) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var de = 3;
          break;
        default:
          de = S;
      }
      var te = S;
      S = de;
      try {
        return Y();
      } finally {
        S = te;
      }
    }, i.unstable_pauseExecution = function() {
    }, i.unstable_requestPaint = function() {
    }, i.unstable_runWithPriority = function(Y, de) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var te = S;
      S = Y;
      try {
        return de();
      } finally {
        S = te;
      }
    }, i.unstable_scheduleCallback = function(Y, de, te) {
      var C = i.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? C + te : C) : te = C, Y) {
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
      return x = te + x, Y = { id: v++, callback: de, priorityLevel: Y, startTime: te, expirationTime: x, sortIndex: -1 }, te > C ? (Y.sortIndex = te, s(j, Y), o(k) === null && Y === o(j) && (N ? (I(O), O = -1) : N = !0, le(B, te - C))) : (Y.sortIndex = x, s(k, Y), b || T || (b = !0, ue(V))), Y;
    }, i.unstable_shouldYield = xe, i.unstable_wrapCallback = function(Y) {
      var de = S;
      return function() {
        var te = S;
        S = de;
        try {
          return Y.apply(this, arguments);
        } finally {
          S = te;
        }
      };
    };
  })(Ol)), Ol;
}
var qd;
function Tp() {
  return qd || (qd = 1, Ll.exports = Cp()), Ll.exports;
}
var ef;
function Mp() {
  if (ef) return Ht;
  ef = 1;
  var i = pu(), s = Tp();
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
  var h = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, j = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, y = {};
  function S(e) {
    return k.call(y, e) ? !0 : k.call(v, e) ? !1 : j.test(e) ? y[e] = !0 : (v[e] = !0, !1);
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
  function b(e, t, n, r) {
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
  function U(e, t, n, r) {
    var l = w.hasOwnProperty(t) ? w[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, r) && (n = null), r || l === null ? S(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var B = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, V = /* @__PURE__ */ Symbol.for("react.element"), F = /* @__PURE__ */ Symbol.for("react.portal"), L = /* @__PURE__ */ Symbol.for("react.fragment"), O = /* @__PURE__ */ Symbol.for("react.strict_mode"), ie = /* @__PURE__ */ Symbol.for("react.profiler"), q = /* @__PURE__ */ Symbol.for("react.provider"), xe = /* @__PURE__ */ Symbol.for("react.context"), H = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), ce = /* @__PURE__ */ Symbol.for("react.suspense_list"), G = /* @__PURE__ */ Symbol.for("react.memo"), ue = /* @__PURE__ */ Symbol.for("react.lazy"), le = /* @__PURE__ */ Symbol.for("react.offscreen"), Y = Symbol.iterator;
  function de(e) {
    return e === null || typeof e != "object" ? null : (e = Y && e[Y] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var te = Object.assign, C;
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
  var re = !1;
  function he(e, t) {
    if (!e || re) return "";
    re = !0;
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
      re = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? x(e) : "";
  }
  function Se(e) {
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
        return e = he(e.type, !1), e;
      case 11:
        return e = he(e.type.render, !1), e;
      case 1:
        return e = he(e.type, !0), e;
      default:
        return "";
    }
  }
  function Q(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case L:
        return "Fragment";
      case F:
        return "Portal";
      case ie:
        return "Profiler";
      case O:
        return "StrictMode";
      case W:
        return "Suspense";
      case ce:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case xe:
        return (e.displayName || "Context") + ".Consumer";
      case q:
        return (e._context.displayName || "Context") + ".Provider";
      case H:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case G:
        return t = e.displayName || null, t !== null ? t : Q(e.type) || "Memo";
      case ue:
        t = e._payload, e = e._init;
        try {
          return Q(e(t));
        } catch {
        }
    }
    return null;
  }
  function K(e) {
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
        return Q(t);
      case 8:
        return t === O ? "StrictMode" : "Mode";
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
  function Z(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ke(e) {
    var t = Z(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
    e._valueTracker || (e._valueTracker = ke(e));
  }
  function se(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = Z(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function oe(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function fe(e, t) {
    var n = t.checked;
    return te({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Ee(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ne(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ne(e, t) {
    t = t.checked, t != null && U(e, "checked", t, !1);
  }
  function Re(e, t) {
    Ne(e, t);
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
    (t !== "number" || oe(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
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
      t && (t = Br(t), un(e.stateNode, e.type, t));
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
  function kr(e, t) {
    return e(t);
  }
  function js() {
  }
  var pi = !1;
  function Fi(e, t, n) {
    if (pi) return e(t, n);
    pi = !0;
    try {
      return kr(e, t, n);
    } finally {
      pi = !1, (Nt !== null || Lt !== null) && (js(), Mn());
    }
  }
  function vi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Br(n);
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
    } catch (X) {
      this.onError(X);
    }
  }
  var dt = !1, Dt = null, dn = !1, Vn = null, xs = { onError: function(e) {
    dt = !0, Dt = e;
  } };
  function ws(e, t, n, r, l, u, m, g, E) {
    dt = !1, Dt = null, tt.apply(xs, arguments);
  }
  function yr(e, t, n, r, l, u, m, g, E) {
    if (ws.apply(this, arguments), dt) {
      if (dt) {
        var $ = Dt;
        dt = !1, Dt = null;
      } else throw Error(o(198));
      dn || (dn = !0, Vn = $);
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
  function gr(e) {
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
  function jr(e) {
    return e = gr(e), e !== null ? xr(e) : null;
  }
  function xr(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = xr(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Et = s.unstable_scheduleCallback, wr = s.unstable_cancelCallback, Sr = s.unstable_shouldYield, Ja = s.unstable_requestPaint, ot = s.unstable_now, Kn = s.unstable_getCurrentPriorityLevel, gn = s.unstable_ImmediatePriority, P = s.unstable_UserBlockingPriority, me = s.unstable_NormalPriority, Ke = s.unstable_LowPriority, vt = s.unstable_IdlePriority, Je = null, jt = null;
  function Un(e) {
    if (jt && typeof jt.onCommitFiberRoot == "function") try {
      jt.onCommitFiberRoot(Je, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var ht = Math.clz32 ? Math.clz32 : zh, ki = Math.log, Di = Math.LN2;
  function zh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ki(e) / Di | 0) | 0;
  }
  var Nr = 64, Er = 4194304;
  function Ss(e) {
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
  function Cr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, u = e.pingedLanes, m = n & 268435455;
    if (m !== 0) {
      var g = m & ~l;
      g !== 0 ? r = Ss(g) : (u &= m, u !== 0 && (r = Ss(u)));
    } else m = n & ~l, m !== 0 ? r = Ss(m) : u !== 0 && (r = Ss(u));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - ht(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Vh(e, t) {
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
  function Bh(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var m = 31 - ht(u), g = 1 << m, E = l[m];
      E === -1 ? ((g & n) === 0 || (g & r) !== 0) && (l[m] = Vh(g, t)) : E <= t && (e.expiredLanes |= g), u &= ~g;
    }
  }
  function Xa(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Eu() {
    var e = Nr;
    return Nr <<= 1, (Nr & 4194240) === 0 && (Nr = 64), e;
  }
  function Za(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ns(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ht(t), e[t] = n;
  }
  function Kh(e, t) {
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
  function Cu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Tu, eo, Mu, bu, _u, to = !1, Tr = [], Hn = null, Gn = null, Wn = null, Es = /* @__PURE__ */ new Map(), Cs = /* @__PURE__ */ new Map(), Qn = [], Uh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Au(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Hn = null;
        break;
      case "dragenter":
      case "dragleave":
        Gn = null;
        break;
      case "mouseover":
      case "mouseout":
        Wn = null;
        break;
      case "pointerover":
      case "pointerout":
        Es.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Cs.delete(t.pointerId);
    }
  }
  function Ts(e, t, n, r, l, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: u, targetContainers: [l] }, t !== null && (t = Vs(t), t !== null && eo(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Hh(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Hn = Ts(Hn, e, t, n, r, l), !0;
      case "dragenter":
        return Gn = Ts(Gn, e, t, n, r, l), !0;
      case "mouseover":
        return Wn = Ts(Wn, e, t, n, r, l), !0;
      case "pointerover":
        var u = l.pointerId;
        return Es.set(u, Ts(Es.get(u) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return u = l.pointerId, Cs.set(u, Ts(Cs.get(u) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Pu(e) {
    var t = yi(e.target);
    if (t !== null) {
      var n = bn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Bn(n), t !== null) {
            e.blockedOn = t, _u(e.priority, function() {
              Mu(n);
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
  function Mr(e) {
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
  function Ru(e, t, n) {
    Mr(e) && n.delete(t);
  }
  function Gh() {
    to = !1, Hn !== null && Mr(Hn) && (Hn = null), Gn !== null && Mr(Gn) && (Gn = null), Wn !== null && Mr(Wn) && (Wn = null), Es.forEach(Ru), Cs.forEach(Ru);
  }
  function Ms(e, t) {
    e.blockedOn === t && (e.blockedOn = null, to || (to = !0, s.unstable_scheduleCallback(s.unstable_NormalPriority, Gh)));
  }
  function bs(e) {
    function t(l) {
      return Ms(l, e);
    }
    if (0 < Tr.length) {
      Ms(Tr[0], e);
      for (var n = 1; n < Tr.length; n++) {
        var r = Tr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Hn !== null && Ms(Hn, e), Gn !== null && Ms(Gn, e), Wn !== null && Ms(Wn, e), Es.forEach(t), Cs.forEach(t), n = 0; n < Qn.length; n++) r = Qn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Qn.length && (n = Qn[0], n.blockedOn === null); ) Pu(n), n.blockedOn === null && Qn.shift();
  }
  var zi = B.ReactCurrentBatchConfig, br = !0;
  function Wh(e, t, n, r) {
    var l = We, u = zi.transition;
    zi.transition = null;
    try {
      We = 1, no(e, t, n, r);
    } finally {
      We = l, zi.transition = u;
    }
  }
  function Qh(e, t, n, r) {
    var l = We, u = zi.transition;
    zi.transition = null;
    try {
      We = 4, no(e, t, n, r);
    } finally {
      We = l, zi.transition = u;
    }
  }
  function no(e, t, n, r) {
    if (br) {
      var l = io(e, t, n, r);
      if (l === null) xo(e, t, r, _r, n), Au(e, r);
      else if (Hh(l, e, t, n, r)) r.stopPropagation();
      else if (Au(e, r), t & 4 && -1 < Uh.indexOf(e)) {
        for (; l !== null; ) {
          var u = Vs(l);
          if (u !== null && Tu(u), u = io(e, t, n, r), u === null && xo(e, t, r, _r, n), u === l) break;
          l = u;
        }
        l !== null && r.stopPropagation();
      } else xo(e, t, r, null, n);
    }
  }
  var _r = null;
  function io(e, t, n, r) {
    if (_r = null, e = at(r), e = yi(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Bn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return _r = e, null;
  }
  function Lu(e) {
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
          case P:
            return 4;
          case me:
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
  var Yn = null, so = null, Ar = null;
  function Ou() {
    if (Ar) return Ar;
    var e, t = so, n = t.length, r, l = "value" in Yn ? Yn.value : Yn.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var m = n - e;
    for (r = 1; r <= m && t[n - r] === l[u - r]; r++) ;
    return Ar = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Pr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Rr() {
    return !0;
  }
  function $u() {
    return !1;
  }
  function Wt(e) {
    function t(n, r, l, u, m) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = u, this.target = m, this.currentTarget = null;
      for (var g in e) e.hasOwnProperty(g) && (n = e[g], this[g] = n ? n(u) : u[g]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Rr : $u, this.isPropagationStopped = $u, this;
    }
    return te(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Rr);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Rr);
    }, persist: function() {
    }, isPersistent: Rr }), t;
  }
  var Vi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ro = Wt(Vi), _s = te({}, Vi, { view: 0, detail: 0 }), Yh = Wt(_s), ao, oo, As, Lr = te({}, _s, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: uo, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== As && (As && e.type === "mousemove" ? (ao = e.screenX - As.screenX, oo = e.screenY - As.screenY) : oo = ao = 0, As = e), ao);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : oo;
  } }), Fu = Wt(Lr), Jh = te({}, Lr, { dataTransfer: 0 }), Xh = Wt(Jh), Zh = te({}, _s, { relatedTarget: 0 }), lo = Wt(Zh), qh = te({}, Vi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), em = Wt(qh), tm = te({}, Vi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), nm = Wt(tm), im = te({}, Vi, { data: 0 }), Iu = Wt(im), sm = {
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
  }, rm = {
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
  }, am = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function om(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = am[e]) ? !!t[e] : !1;
  }
  function uo() {
    return om;
  }
  var lm = te({}, _s, { key: function(e) {
    if (e.key) {
      var t = sm[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Pr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? rm[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: uo, charCode: function(e) {
    return e.type === "keypress" ? Pr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Pr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), um = Wt(lm), cm = te({}, Lr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Du = Wt(cm), dm = te({}, _s, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: uo }), fm = Wt(dm), hm = te({}, Vi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), mm = Wt(hm), pm = te({}, Lr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), vm = Wt(pm), km = [9, 13, 27, 32], co = h && "CompositionEvent" in window, Ps = null;
  h && "documentMode" in document && (Ps = document.documentMode);
  var ym = h && "TextEvent" in window && !Ps, zu = h && (!co || Ps && 8 < Ps && 11 >= Ps), Vu = " ", Bu = !1;
  function Ku(e, t) {
    switch (e) {
      case "keyup":
        return km.indexOf(t.keyCode) !== -1;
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
  function Uu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Bi = !1;
  function gm(e, t) {
    switch (e) {
      case "compositionend":
        return Uu(t);
      case "keypress":
        return t.which !== 32 ? null : (Bu = !0, Vu);
      case "textInput":
        return e = t.data, e === Vu && Bu ? null : e;
      default:
        return null;
    }
  }
  function jm(e, t) {
    if (Bi) return e === "compositionend" || !co && Ku(e, t) ? (e = Ou(), Ar = so = Yn = null, Bi = !1, e) : null;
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
        return zu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var xm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Hu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!xm[e.type] : t === "textarea";
  }
  function Gu(e, t, n, r) {
    cn(r), t = Dr(t, "onChange"), 0 < t.length && (n = new ro("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Rs = null, Ls = null;
  function wm(e) {
    cc(e, 0);
  }
  function Or(e) {
    var t = Wi(e);
    if (se(t)) return e;
  }
  function Sm(e, t) {
    if (e === "change") return t;
  }
  var Wu = !1;
  if (h) {
    var fo;
    if (h) {
      var ho = "oninput" in document;
      if (!ho) {
        var Qu = document.createElement("div");
        Qu.setAttribute("oninput", "return;"), ho = typeof Qu.oninput == "function";
      }
      fo = ho;
    } else fo = !1;
    Wu = fo && (!document.documentMode || 9 < document.documentMode);
  }
  function Yu() {
    Rs && (Rs.detachEvent("onpropertychange", Ju), Ls = Rs = null);
  }
  function Ju(e) {
    if (e.propertyName === "value" && Or(Ls)) {
      var t = [];
      Gu(t, Ls, e, at(e)), Fi(wm, t);
    }
  }
  function Nm(e, t, n) {
    e === "focusin" ? (Yu(), Rs = t, Ls = n, Rs.attachEvent("onpropertychange", Ju)) : e === "focusout" && Yu();
  }
  function Em(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Or(Ls);
  }
  function Cm(e, t) {
    if (e === "click") return Or(t);
  }
  function Tm(e, t) {
    if (e === "input" || e === "change") return Or(t);
  }
  function Mm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var fn = typeof Object.is == "function" ? Object.is : Mm;
  function Os(e, t) {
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
  function Xu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Zu(e, t) {
    var n = Xu(e);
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
      n = Xu(n);
    }
  }
  function qu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? qu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ec() {
    for (var e = window, t = oe(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = oe(e.document);
    }
    return t;
  }
  function mo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function bm(e) {
    var t = ec(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && qu(n.ownerDocument.documentElement, n)) {
      if (r !== null && mo(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, u = Math.min(r.start, l);
          r = r.end === void 0 ? u : Math.min(r.end, l), !e.extend && u > r && (l = r, r = u, u = l), l = Zu(n, u);
          var m = Zu(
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
  var _m = h && "documentMode" in document && 11 >= document.documentMode, Ki = null, po = null, $s = null, vo = !1;
  function tc(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    vo || Ki == null || Ki !== oe(r) || (r = Ki, "selectionStart" in r && mo(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), $s && Os($s, r) || ($s = r, r = Dr(po, "onSelect"), 0 < r.length && (t = new ro("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Ki)));
  }
  function $r(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ui = { animationend: $r("Animation", "AnimationEnd"), animationiteration: $r("Animation", "AnimationIteration"), animationstart: $r("Animation", "AnimationStart"), transitionend: $r("Transition", "TransitionEnd") }, ko = {}, nc = {};
  h && (nc = document.createElement("div").style, "AnimationEvent" in window || (delete Ui.animationend.animation, delete Ui.animationiteration.animation, delete Ui.animationstart.animation), "TransitionEvent" in window || delete Ui.transitionend.transition);
  function Fr(e) {
    if (ko[e]) return ko[e];
    if (!Ui[e]) return e;
    var t = Ui[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in nc) return ko[e] = t[n];
    return e;
  }
  var ic = Fr("animationend"), sc = Fr("animationiteration"), rc = Fr("animationstart"), ac = Fr("transitionend"), oc = /* @__PURE__ */ new Map(), lc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Jn(e, t) {
    oc.set(e, t), f(t, [e]);
  }
  for (var yo = 0; yo < lc.length; yo++) {
    var go = lc[yo], Am = go.toLowerCase(), Pm = go[0].toUpperCase() + go.slice(1);
    Jn(Am, "on" + Pm);
  }
  Jn(ic, "onAnimationEnd"), Jn(sc, "onAnimationIteration"), Jn(rc, "onAnimationStart"), Jn("dblclick", "onDoubleClick"), Jn("focusin", "onFocus"), Jn("focusout", "onBlur"), Jn(ac, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Fs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Rm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Fs));
  function uc(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, yr(r, t, void 0, e), e.currentTarget = null;
  }
  function cc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var u = void 0;
        if (t) for (var m = r.length - 1; 0 <= m; m--) {
          var g = r[m], E = g.instance, $ = g.currentTarget;
          if (g = g.listener, E !== u && l.isPropagationStopped()) break e;
          uc(l, g, $), u = E;
        }
        else for (m = 0; m < r.length; m++) {
          if (g = r[m], E = g.instance, $ = g.currentTarget, g = g.listener, E !== u && l.isPropagationStopped()) break e;
          uc(l, g, $), u = E;
        }
      }
    }
    if (dn) throw e = Vn, dn = !1, Vn = null, e;
  }
  function nt(e, t) {
    var n = t[To];
    n === void 0 && (n = t[To] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (dc(t, e, 2, !1), n.add(r));
  }
  function jo(e, t, n) {
    var r = 0;
    t && (r |= 4), dc(n, e, r, t);
  }
  var Ir = "_reactListening" + Math.random().toString(36).slice(2);
  function Is(e) {
    if (!e[Ir]) {
      e[Ir] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (Rm.has(n) || jo(n, !1, e), jo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ir] || (t[Ir] = !0, jo("selectionchange", !1, t));
    }
  }
  function dc(e, t, n, r) {
    switch (Lu(t)) {
      case 1:
        var l = Wh;
        break;
      case 4:
        l = Qh;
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
          if (m = yi(g), m === null) return;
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
      var $ = u, X = at(n), ee = [];
      e: {
        var J = oc.get(e);
        if (J !== void 0) {
          var pe = ro, ye = e;
          switch (e) {
            case "keypress":
              if (Pr(n) === 0) break e;
            case "keydown":
            case "keyup":
              pe = um;
              break;
            case "focusin":
              ye = "focus", pe = lo;
              break;
            case "focusout":
              ye = "blur", pe = lo;
              break;
            case "beforeblur":
            case "afterblur":
              pe = lo;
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
              pe = Fu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              pe = Xh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              pe = fm;
              break;
            case ic:
            case sc:
            case rc:
              pe = em;
              break;
            case ac:
              pe = mm;
              break;
            case "scroll":
              pe = Yh;
              break;
            case "wheel":
              pe = vm;
              break;
            case "copy":
            case "cut":
            case "paste":
              pe = nm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              pe = Du;
          }
          var je = (t & 4) !== 0, ft = !je && e === "scroll", A = je ? J !== null ? J + "Capture" : null : J;
          je = [];
          for (var M = $, R; M !== null; ) {
            R = M;
            var ae = R.stateNode;
            if (R.tag === 5 && ae !== null && (R = ae, A !== null && (ae = vi(M, A), ae != null && je.push(Ds(M, ae, R)))), ft) break;
            M = M.return;
          }
          0 < je.length && (J = new pe(J, ye, null, n, X), ee.push({ event: J, listeners: je }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (J = e === "mouseover" || e === "pointerover", pe = e === "mouseout" || e === "pointerout", J && n !== Ge && (ye = n.relatedTarget || n.fromElement) && (yi(ye) || ye[_n])) break e;
          if ((pe || J) && (J = X.window === X ? X : (J = X.ownerDocument) ? J.defaultView || J.parentWindow : window, pe ? (ye = n.relatedTarget || n.toElement, pe = $, ye = ye ? yi(ye) : null, ye !== null && (ft = bn(ye), ye !== ft || ye.tag !== 5 && ye.tag !== 6) && (ye = null)) : (pe = null, ye = $), pe !== ye)) {
            if (je = Fu, ae = "onMouseLeave", A = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (je = Du, ae = "onPointerLeave", A = "onPointerEnter", M = "pointer"), ft = pe == null ? J : Wi(pe), R = ye == null ? J : Wi(ye), J = new je(ae, M + "leave", pe, n, X), J.target = ft, J.relatedTarget = R, ae = null, yi(X) === $ && (je = new je(A, M + "enter", ye, n, X), je.target = R, je.relatedTarget = ft, ae = je), ft = ae, pe && ye) t: {
              for (je = pe, A = ye, M = 0, R = je; R; R = Hi(R)) M++;
              for (R = 0, ae = A; ae; ae = Hi(ae)) R++;
              for (; 0 < M - R; ) je = Hi(je), M--;
              for (; 0 < R - M; ) A = Hi(A), R--;
              for (; M--; ) {
                if (je === A || A !== null && je === A.alternate) break t;
                je = Hi(je), A = Hi(A);
              }
              je = null;
            }
            else je = null;
            pe !== null && fc(ee, J, pe, je, !1), ye !== null && ft !== null && fc(ee, ft, ye, je, !0);
          }
        }
        e: {
          if (J = $ ? Wi($) : window, pe = J.nodeName && J.nodeName.toLowerCase(), pe === "select" || pe === "input" && J.type === "file") var we = Sm;
          else if (Hu(J)) if (Wu) we = Tm;
          else {
            we = Em;
            var Te = Nm;
          }
          else (pe = J.nodeName) && pe.toLowerCase() === "input" && (J.type === "checkbox" || J.type === "radio") && (we = Cm);
          if (we && (we = we(e, $))) {
            Gu(ee, we, n, X);
            break e;
          }
          Te && Te(e, J, $), e === "focusout" && (Te = J._wrapperState) && Te.controlled && J.type === "number" && He(J, "number", J.value);
        }
        switch (Te = $ ? Wi($) : window, e) {
          case "focusin":
            (Hu(Te) || Te.contentEditable === "true") && (Ki = Te, po = $, $s = null);
            break;
          case "focusout":
            $s = po = Ki = null;
            break;
          case "mousedown":
            vo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vo = !1, tc(ee, n, X);
            break;
          case "selectionchange":
            if (_m) break;
          case "keydown":
          case "keyup":
            tc(ee, n, X);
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
        else Bi ? Ku(e, n) && (Ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (zu && n.locale !== "ko" && (Bi || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && Bi && (Me = Ou()) : (Yn = X, so = "value" in Yn ? Yn.value : Yn.textContent, Bi = !0)), Te = Dr($, Ae), 0 < Te.length && (Ae = new Iu(Ae, e, null, n, X), ee.push({ event: Ae, listeners: Te }), Me ? Ae.data = Me : (Me = Uu(n), Me !== null && (Ae.data = Me)))), (Me = ym ? gm(e, n) : jm(e, n)) && ($ = Dr($, "onBeforeInput"), 0 < $.length && (X = new Iu("onBeforeInput", "beforeinput", null, n, X), ee.push({ event: X, listeners: $ }), X.data = Me));
      }
      cc(ee, t);
    });
  }
  function Ds(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Dr(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, u = l.stateNode;
      l.tag === 5 && u !== null && (l = u, u = vi(e, n), u != null && r.unshift(Ds(e, u, l)), u = vi(e, t), u != null && r.push(Ds(e, u, l))), e = e.return;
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
  function fc(e, t, n, r, l) {
    for (var u = t._reactName, m = []; n !== null && n !== r; ) {
      var g = n, E = g.alternate, $ = g.stateNode;
      if (E !== null && E === r) break;
      g.tag === 5 && $ !== null && (g = $, l ? (E = vi(n, u), E != null && m.unshift(Ds(n, E, g))) : l || (E = vi(n, u), E != null && m.push(Ds(n, E, g)))), n = n.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var Lm = /\r\n?/g, Om = /\u0000|\uFFFD/g;
  function hc(e) {
    return (typeof e == "string" ? e : "" + e).replace(Lm, `
`).replace(Om, "");
  }
  function zr(e, t, n) {
    if (t = hc(t), hc(e) !== t && n) throw Error(o(425));
  }
  function Vr() {
  }
  var wo = null, So = null;
  function No(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Eo = typeof setTimeout == "function" ? setTimeout : void 0, $m = typeof clearTimeout == "function" ? clearTimeout : void 0, mc = typeof Promise == "function" ? Promise : void 0, Fm = typeof queueMicrotask == "function" ? queueMicrotask : typeof mc < "u" ? function(e) {
    return mc.resolve(null).then(e).catch(Im);
  } : Eo;
  function Im(e) {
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
          e.removeChild(l), bs(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    bs(t);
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
  function pc(e) {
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
  var Gi = Math.random().toString(36).slice(2), jn = "__reactFiber$" + Gi, zs = "__reactProps$" + Gi, _n = "__reactContainer$" + Gi, To = "__reactEvents$" + Gi, Dm = "__reactListeners$" + Gi, zm = "__reactHandles$" + Gi;
  function yi(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = pc(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = pc(e);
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
  function Br(e) {
    return e[zs] || null;
  }
  var Mo = [], Qi = -1;
  function Zn(e) {
    return { current: e };
  }
  function it(e) {
    0 > Qi || (e.current = Mo[Qi], Mo[Qi] = null, Qi--);
  }
  function qe(e, t) {
    Qi++, Mo[Qi] = e.current, e.current = t;
  }
  var qn = {}, bt = Zn(qn), zt = Zn(!1), gi = qn;
  function Yi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return qn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, u;
    for (u in n) l[u] = t[u];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Vt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Kr() {
    it(zt), it(bt);
  }
  function vc(e, t, n) {
    if (bt.current !== qn) throw Error(o(168));
    qe(bt, t), qe(zt, n);
  }
  function kc(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(o(108, K(e) || "Unknown", l));
    return te({}, n, r);
  }
  function Ur(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || qn, gi = bt.current, qe(bt, e), qe(zt, zt.current), !0;
  }
  function yc(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = kc(e, t, gi), r.__reactInternalMemoizedMergedChildContext = e, it(zt), it(bt), qe(bt, e)) : it(zt), qe(zt, n);
  }
  var An = null, Hr = !1, bo = !1;
  function gc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function Vm(e) {
    Hr = !0, gc(e);
  }
  function ei() {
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
        An = null, Hr = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), Et(gn, ei), l;
      } finally {
        We = t, bo = !1;
      }
    }
    return null;
  }
  var Ji = [], Xi = 0, Gr = null, Wr = 0, en = [], tn = 0, ji = null, Pn = 1, Rn = "";
  function xi(e, t) {
    Ji[Xi++] = Wr, Ji[Xi++] = Gr, Gr = e, Wr = t;
  }
  function jc(e, t, n) {
    en[tn++] = Pn, en[tn++] = Rn, en[tn++] = ji, ji = e;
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
    e.return !== null && (xi(e, 1), jc(e, 1, 0));
  }
  function Ao(e) {
    for (; e === Gr; ) Gr = Ji[--Xi], Ji[Xi] = null, Wr = Ji[--Xi], Ji[Xi] = null;
    for (; e === ji; ) ji = en[--tn], en[tn] = null, Rn = en[--tn], en[tn] = null, Pn = en[--tn], en[tn] = null;
  }
  var Qt = null, Yt = null, st = !1, hn = null;
  function xc(e, t) {
    var n = an(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function wc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = Xn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = ji !== null ? { id: Pn, overflow: Rn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = an(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Qt = e, Yt = null, !0) : !1;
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
        if (!wc(e, t)) {
          if (Po(e)) throw Error(o(418));
          t = Xn(n.nextSibling);
          var r = Qt;
          t && wc(e, t) ? xc(r, n) : (e.flags = e.flags & -4097 | 2, st = !1, Qt = e);
        }
      } else {
        if (Po(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, st = !1, Qt = e;
      }
    }
  }
  function Sc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Qt = e;
  }
  function Qr(e) {
    if (e !== Qt) return !1;
    if (!st) return Sc(e), st = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !No(e.type, e.memoizedProps)), t && (t = Yt)) {
      if (Po(e)) throw Nc(), Error(o(418));
      for (; t; ) xc(e, t), t = Xn(t.nextSibling);
    }
    if (Sc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Yt = Xn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Yt = null;
      }
    } else Yt = Qt ? Xn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Nc() {
    for (var e = Yt; e; ) e = Xn(e.nextSibling);
  }
  function Zi() {
    Yt = Qt = null, st = !1;
  }
  function Lo(e) {
    hn === null ? hn = [e] : hn.push(e);
  }
  var Bm = B.ReactCurrentBatchConfig;
  function Bs(e, t, n) {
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
  function Yr(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Ec(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Cc(e) {
    function t(A, M) {
      if (e) {
        var R = A.deletions;
        R === null ? (A.deletions = [M], A.flags |= 16) : R.push(M);
      }
    }
    function n(A, M) {
      if (!e) return null;
      for (; M !== null; ) t(A, M), M = M.sibling;
      return null;
    }
    function r(A, M) {
      for (A = /* @__PURE__ */ new Map(); M !== null; ) M.key !== null ? A.set(M.key, M) : A.set(M.index, M), M = M.sibling;
      return A;
    }
    function l(A, M) {
      return A = li(A, M), A.index = 0, A.sibling = null, A;
    }
    function u(A, M, R) {
      return A.index = R, e ? (R = A.alternate, R !== null ? (R = R.index, R < M ? (A.flags |= 2, M) : R) : (A.flags |= 2, M)) : (A.flags |= 1048576, M);
    }
    function m(A) {
      return e && A.alternate === null && (A.flags |= 2), A;
    }
    function g(A, M, R, ae) {
      return M === null || M.tag !== 6 ? (M = El(R, A.mode, ae), M.return = A, M) : (M = l(M, R), M.return = A, M);
    }
    function E(A, M, R, ae) {
      var we = R.type;
      return we === L ? X(A, M, R.props.children, ae, R.key) : M !== null && (M.elementType === we || typeof we == "object" && we !== null && we.$$typeof === ue && Ec(we) === M.type) ? (ae = l(M, R.props), ae.ref = Bs(A, M, R), ae.return = A, ae) : (ae = ga(R.type, R.key, R.props, null, A.mode, ae), ae.ref = Bs(A, M, R), ae.return = A, ae);
    }
    function $(A, M, R, ae) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== R.containerInfo || M.stateNode.implementation !== R.implementation ? (M = Cl(R, A.mode, ae), M.return = A, M) : (M = l(M, R.children || []), M.return = A, M);
    }
    function X(A, M, R, ae, we) {
      return M === null || M.tag !== 7 ? (M = bi(R, A.mode, ae, we), M.return = A, M) : (M = l(M, R), M.return = A, M);
    }
    function ee(A, M, R) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = El("" + M, A.mode, R), M.return = A, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case V:
            return R = ga(M.type, M.key, M.props, null, A.mode, R), R.ref = Bs(A, null, M), R.return = A, R;
          case F:
            return M = Cl(M, A.mode, R), M.return = A, M;
          case ue:
            var ae = M._init;
            return ee(A, ae(M._payload), R);
        }
        if (et(M) || de(M)) return M = bi(M, A.mode, R, null), M.return = A, M;
        Yr(A, M);
      }
      return null;
    }
    function J(A, M, R, ae) {
      var we = M !== null ? M.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number") return we !== null ? null : g(A, M, "" + R, ae);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            return R.key === we ? E(A, M, R, ae) : null;
          case F:
            return R.key === we ? $(A, M, R, ae) : null;
          case ue:
            return we = R._init, J(
              A,
              M,
              we(R._payload),
              ae
            );
        }
        if (et(R) || de(R)) return we !== null ? null : X(A, M, R, ae, null);
        Yr(A, R);
      }
      return null;
    }
    function pe(A, M, R, ae, we) {
      if (typeof ae == "string" && ae !== "" || typeof ae == "number") return A = A.get(R) || null, g(M, A, "" + ae, we);
      if (typeof ae == "object" && ae !== null) {
        switch (ae.$$typeof) {
          case V:
            return A = A.get(ae.key === null ? R : ae.key) || null, E(M, A, ae, we);
          case F:
            return A = A.get(ae.key === null ? R : ae.key) || null, $(M, A, ae, we);
          case ue:
            var Te = ae._init;
            return pe(A, M, R, Te(ae._payload), we);
        }
        if (et(ae) || de(ae)) return A = A.get(R) || null, X(M, A, ae, we, null);
        Yr(M, ae);
      }
      return null;
    }
    function ye(A, M, R, ae) {
      for (var we = null, Te = null, Me = M, Ae = M = 0, St = null; Me !== null && Ae < R.length; Ae++) {
        Me.index > Ae ? (St = Me, Me = null) : St = Me.sibling;
        var Be = J(A, Me, R[Ae], ae);
        if (Be === null) {
          Me === null && (Me = St);
          break;
        }
        e && Me && Be.alternate === null && t(A, Me), M = u(Be, M, Ae), Te === null ? we = Be : Te.sibling = Be, Te = Be, Me = St;
      }
      if (Ae === R.length) return n(A, Me), st && xi(A, Ae), we;
      if (Me === null) {
        for (; Ae < R.length; Ae++) Me = ee(A, R[Ae], ae), Me !== null && (M = u(Me, M, Ae), Te === null ? we = Me : Te.sibling = Me, Te = Me);
        return st && xi(A, Ae), we;
      }
      for (Me = r(A, Me); Ae < R.length; Ae++) St = pe(Me, A, Ae, R[Ae], ae), St !== null && (e && St.alternate !== null && Me.delete(St.key === null ? Ae : St.key), M = u(St, M, Ae), Te === null ? we = St : Te.sibling = St, Te = St);
      return e && Me.forEach(function(ui) {
        return t(A, ui);
      }), st && xi(A, Ae), we;
    }
    function je(A, M, R, ae) {
      var we = de(R);
      if (typeof we != "function") throw Error(o(150));
      if (R = we.call(R), R == null) throw Error(o(151));
      for (var Te = we = null, Me = M, Ae = M = 0, St = null, Be = R.next(); Me !== null && !Be.done; Ae++, Be = R.next()) {
        Me.index > Ae ? (St = Me, Me = null) : St = Me.sibling;
        var ui = J(A, Me, Be.value, ae);
        if (ui === null) {
          Me === null && (Me = St);
          break;
        }
        e && Me && ui.alternate === null && t(A, Me), M = u(ui, M, Ae), Te === null ? we = ui : Te.sibling = ui, Te = ui, Me = St;
      }
      if (Be.done) return n(
        A,
        Me
      ), st && xi(A, Ae), we;
      if (Me === null) {
        for (; !Be.done; Ae++, Be = R.next()) Be = ee(A, Be.value, ae), Be !== null && (M = u(Be, M, Ae), Te === null ? we = Be : Te.sibling = Be, Te = Be);
        return st && xi(A, Ae), we;
      }
      for (Me = r(A, Me); !Be.done; Ae++, Be = R.next()) Be = pe(Me, A, Ae, Be.value, ae), Be !== null && (e && Be.alternate !== null && Me.delete(Be.key === null ? Ae : Be.key), M = u(Be, M, Ae), Te === null ? we = Be : Te.sibling = Be, Te = Be);
      return e && Me.forEach(function(xp) {
        return t(A, xp);
      }), st && xi(A, Ae), we;
    }
    function ft(A, M, R, ae) {
      if (typeof R == "object" && R !== null && R.type === L && R.key === null && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            e: {
              for (var we = R.key, Te = M; Te !== null; ) {
                if (Te.key === we) {
                  if (we = R.type, we === L) {
                    if (Te.tag === 7) {
                      n(A, Te.sibling), M = l(Te, R.props.children), M.return = A, A = M;
                      break e;
                    }
                  } else if (Te.elementType === we || typeof we == "object" && we !== null && we.$$typeof === ue && Ec(we) === Te.type) {
                    n(A, Te.sibling), M = l(Te, R.props), M.ref = Bs(A, Te, R), M.return = A, A = M;
                    break e;
                  }
                  n(A, Te);
                  break;
                } else t(A, Te);
                Te = Te.sibling;
              }
              R.type === L ? (M = bi(R.props.children, A.mode, ae, R.key), M.return = A, A = M) : (ae = ga(R.type, R.key, R.props, null, A.mode, ae), ae.ref = Bs(A, M, R), ae.return = A, A = ae);
            }
            return m(A);
          case F:
            e: {
              for (Te = R.key; M !== null; ) {
                if (M.key === Te) if (M.tag === 4 && M.stateNode.containerInfo === R.containerInfo && M.stateNode.implementation === R.implementation) {
                  n(A, M.sibling), M = l(M, R.children || []), M.return = A, A = M;
                  break e;
                } else {
                  n(A, M);
                  break;
                }
                else t(A, M);
                M = M.sibling;
              }
              M = Cl(R, A.mode, ae), M.return = A, A = M;
            }
            return m(A);
          case ue:
            return Te = R._init, ft(A, M, Te(R._payload), ae);
        }
        if (et(R)) return ye(A, M, R, ae);
        if (de(R)) return je(A, M, R, ae);
        Yr(A, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" ? (R = "" + R, M !== null && M.tag === 6 ? (n(A, M.sibling), M = l(M, R), M.return = A, A = M) : (n(A, M), M = El(R, A.mode, ae), M.return = A, A = M), m(A)) : n(A, M);
    }
    return ft;
  }
  var qi = Cc(!0), Tc = Cc(!1), Jr = Zn(null), Xr = null, es = null, Oo = null;
  function $o() {
    Oo = es = Xr = null;
  }
  function Fo(e) {
    var t = Jr.current;
    it(Jr), e._currentValue = t;
  }
  function Io(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ts(e, t) {
    Xr = e, Oo = es = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Bt = !0), e.firstContext = null);
  }
  function nn(e) {
    var t = e._currentValue;
    if (Oo !== e) if (e = { context: e, memoizedValue: t, next: null }, es === null) {
      if (Xr === null) throw Error(o(308));
      es = e, Xr.dependencies = { lanes: 0, firstContext: e };
    } else es = es.next = e;
    return t;
  }
  var wi = null;
  function Do(e) {
    wi === null ? wi = [e] : wi.push(e);
  }
  function Mc(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Do(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ln(e, r);
  }
  function Ln(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ti = !1;
  function zo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function bc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ni(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ze & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ln(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Do(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ln(e, n);
  }
  function Zr(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, qa(e, n);
    }
  }
  function _c(e, t) {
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
  function qr(e, t, n, r) {
    var l = e.updateQueue;
    ti = !1;
    var u = l.firstBaseUpdate, m = l.lastBaseUpdate, g = l.shared.pending;
    if (g !== null) {
      l.shared.pending = null;
      var E = g, $ = E.next;
      E.next = null, m === null ? u = $ : m.next = $, m = E;
      var X = e.alternate;
      X !== null && (X = X.updateQueue, g = X.lastBaseUpdate, g !== m && (g === null ? X.firstBaseUpdate = $ : g.next = $, X.lastBaseUpdate = E));
    }
    if (u !== null) {
      var ee = l.baseState;
      m = 0, X = $ = E = null, g = u;
      do {
        var J = g.lane, pe = g.eventTime;
        if ((r & J) === J) {
          X !== null && (X = X.next = {
            eventTime: pe,
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          });
          e: {
            var ye = e, je = g;
            switch (J = t, pe = n, je.tag) {
              case 1:
                if (ye = je.payload, typeof ye == "function") {
                  ee = ye.call(pe, ee, J);
                  break e;
                }
                ee = ye;
                break e;
              case 3:
                ye.flags = ye.flags & -65537 | 128;
              case 0:
                if (ye = je.payload, J = typeof ye == "function" ? ye.call(pe, ee, J) : ye, J == null) break e;
                ee = te({}, ee, J);
                break e;
              case 2:
                ti = !0;
            }
          }
          g.callback !== null && g.lane !== 0 && (e.flags |= 64, J = l.effects, J === null ? l.effects = [g] : J.push(g));
        } else pe = { eventTime: pe, lane: J, tag: g.tag, payload: g.payload, callback: g.callback, next: null }, X === null ? ($ = X = pe, E = ee) : X = X.next = pe, m |= J;
        if (g = g.next, g === null) {
          if (g = l.shared.pending, g === null) break;
          J = g, g = J.next, J.next = null, l.lastBaseUpdate = J, l.shared.pending = null;
        }
      } while (!0);
      if (X === null && (E = ee), l.baseState = E, l.firstBaseUpdate = $, l.lastBaseUpdate = X, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          m |= l.lane, l = l.next;
        while (l !== t);
      } else u === null && (l.shared.lanes = 0);
      Ei |= m, e.lanes = m, e.memoizedState = ee;
    }
  }
  function Ac(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(o(191, l));
        l.call(r);
      }
    }
  }
  var Ks = {}, xn = Zn(Ks), Us = Zn(Ks), Hs = Zn(Ks);
  function Si(e) {
    if (e === Ks) throw Error(o(174));
    return e;
  }
  function Vo(e, t) {
    switch (qe(Hs, t), qe(Us, e), qe(xn, Ks), e = t.nodeType, e) {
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
    it(xn), it(Us), it(Hs);
  }
  function Pc(e) {
    Si(Hs.current);
    var t = Si(xn.current), n = Zt(t, e.type);
    t !== n && (qe(Us, e), qe(xn, n));
  }
  function Bo(e) {
    Us.current === e && (it(xn), it(Us));
  }
  var lt = Zn(0);
  function ea(e) {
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
  var ta = B.ReactCurrentDispatcher, Ho = B.ReactCurrentBatchConfig, Ni = 0, ut = null, kt = null, xt = null, na = !1, Gs = !1, Ws = 0, Km = 0;
  function _t() {
    throw Error(o(321));
  }
  function Go(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
    return !0;
  }
  function Wo(e, t, n, r, l, u) {
    if (Ni = u, ut = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ta.current = e === null || e.memoizedState === null ? Wm : Qm, e = n(r, l), Gs) {
      u = 0;
      do {
        if (Gs = !1, Ws = 0, 25 <= u) throw Error(o(301));
        u += 1, xt = kt = null, t.updateQueue = null, ta.current = Ym, e = n(r, l);
      } while (Gs);
    }
    if (ta.current = ra, t = kt !== null && kt.next !== null, Ni = 0, xt = kt = ut = null, na = !1, t) throw Error(o(300));
    return e;
  }
  function Qo() {
    var e = Ws !== 0;
    return Ws = 0, e;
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
  function Qs(e, t) {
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
        var X = $.lane;
        if ((Ni & X) === X) E !== null && (E = E.next = { lane: 0, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }), r = $.hasEagerState ? $.eagerState : e(r, $.action);
        else {
          var ee = {
            lane: X,
            action: $.action,
            hasEagerState: $.hasEagerState,
            eagerState: $.eagerState,
            next: null
          };
          E === null ? (g = E = ee, m = r) : E = E.next = ee, ut.lanes |= X, Ei |= X;
        }
        $ = $.next;
      } while ($ !== null && $ !== u);
      E === null ? m = r : E.next = g, fn(r, t.memoizedState) || (Bt = !0), t.memoizedState = r, t.baseState = m, t.baseQueue = E, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        u = l.lane, ut.lanes |= u, Ei |= u, l = l.next;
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
      fn(u, t.memoizedState) || (Bt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, r];
  }
  function Rc() {
  }
  function Lc(e, t) {
    var n = ut, r = sn(), l = t(), u = !fn(r.memoizedState, l);
    if (u && (r.memoizedState = l, Bt = !0), r = r.queue, Xo(Fc.bind(null, n, r, e), [e]), r.getSnapshot !== t || u || xt !== null && xt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Ys(9, $c.bind(null, n, r, l, t), void 0, null), wt === null) throw Error(o(349));
      (Ni & 30) !== 0 || Oc(n, t, l);
    }
    return l;
  }
  function Oc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function $c(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Ic(t) && Dc(e);
  }
  function Fc(e, t, n) {
    return n(function() {
      Ic(t) && Dc(e);
    });
  }
  function Ic(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !fn(e, n);
    } catch {
      return !0;
    }
  }
  function Dc(e) {
    var t = Ln(e, 1);
    t !== null && kn(t, e, 1, -1);
  }
  function zc(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Qs, lastRenderedState: e }, t.queue = e, e = e.dispatch = Gm.bind(null, ut, e), [t.memoizedState, e];
  }
  function Ys(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Vc() {
    return sn().memoizedState;
  }
  function ia(e, t, n, r) {
    var l = wn();
    ut.flags |= e, l.memoizedState = Ys(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function sa(e, t, n, r) {
    var l = sn();
    r = r === void 0 ? null : r;
    var u = void 0;
    if (kt !== null) {
      var m = kt.memoizedState;
      if (u = m.destroy, r !== null && Go(r, m.deps)) {
        l.memoizedState = Ys(t, n, u, r);
        return;
      }
    }
    ut.flags |= e, l.memoizedState = Ys(1 | t, n, u, r);
  }
  function Bc(e, t) {
    return ia(8390656, 8, e, t);
  }
  function Xo(e, t) {
    return sa(2048, 8, e, t);
  }
  function Kc(e, t) {
    return sa(4, 2, e, t);
  }
  function Uc(e, t) {
    return sa(4, 4, e, t);
  }
  function Hc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Gc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, sa(4, 4, Hc.bind(null, t, e), n);
  }
  function Zo() {
  }
  function Wc(e, t) {
    var n = sn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Go(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Qc(e, t) {
    var n = sn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Go(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Yc(e, t, n) {
    return (Ni & 21) === 0 ? (e.baseState && (e.baseState = !1, Bt = !0), e.memoizedState = n) : (fn(n, t) || (n = Eu(), ut.lanes |= n, Ei |= n, e.baseState = !0), t);
  }
  function Um(e, t) {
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
  function Jc() {
    return sn().memoizedState;
  }
  function Hm(e, t, n) {
    var r = ai(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Xc(e)) Zc(t, n);
    else if (n = Mc(e, t, n, r), n !== null) {
      var l = $t();
      kn(n, e, r, l), qc(n, t, r);
    }
  }
  function Gm(e, t, n) {
    var r = ai(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Xc(e)) Zc(t, l);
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
      n = Mc(e, t, l, r), n !== null && (l = $t(), kn(n, e, r, l), qc(n, t, r));
    }
  }
  function Xc(e) {
    var t = e.alternate;
    return e === ut || t !== null && t === ut;
  }
  function Zc(e, t) {
    Gs = na = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function qc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, qa(e, n);
    }
  }
  var ra = { readContext: nn, useCallback: _t, useContext: _t, useEffect: _t, useImperativeHandle: _t, useInsertionEffect: _t, useLayoutEffect: _t, useMemo: _t, useReducer: _t, useRef: _t, useState: _t, useDebugValue: _t, useDeferredValue: _t, useTransition: _t, useMutableSource: _t, useSyncExternalStore: _t, useId: _t, unstable_isNewReconciler: !1 }, Wm = { readContext: nn, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: nn, useEffect: Bc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ia(
      4194308,
      4,
      Hc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ia(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ia(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = wn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Hm.bind(null, ut, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: zc, useDebugValue: Zo, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = zc(!1), t = e[0];
    return e = Um.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = ut, l = wn();
    if (st) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), wt === null) throw Error(o(349));
      (Ni & 30) !== 0 || Oc(r, t, n);
    }
    l.memoizedState = n;
    var u = { value: n, getSnapshot: t };
    return l.queue = u, Bc(Fc.bind(
      null,
      r,
      u,
      e
    ), [e]), r.flags |= 2048, Ys(9, $c.bind(null, r, u, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = wt.identifierPrefix;
    if (st) {
      var n = Rn, r = Pn;
      n = (r & ~(1 << 32 - ht(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ws++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Km++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Qm = {
    readContext: nn,
    useCallback: Wc,
    useContext: nn,
    useEffect: Xo,
    useImperativeHandle: Gc,
    useInsertionEffect: Kc,
    useLayoutEffect: Uc,
    useMemo: Qc,
    useReducer: Yo,
    useRef: Vc,
    useState: function() {
      return Yo(Qs);
    },
    useDebugValue: Zo,
    useDeferredValue: function(e) {
      var t = sn();
      return Yc(t, kt.memoizedState, e);
    },
    useTransition: function() {
      var e = Yo(Qs)[0], t = sn().memoizedState;
      return [e, t];
    },
    useMutableSource: Rc,
    useSyncExternalStore: Lc,
    useId: Jc,
    unstable_isNewReconciler: !1
  }, Ym = { readContext: nn, useCallback: Wc, useContext: nn, useEffect: Xo, useImperativeHandle: Gc, useInsertionEffect: Kc, useLayoutEffect: Uc, useMemo: Qc, useReducer: Jo, useRef: Vc, useState: function() {
    return Jo(Qs);
  }, useDebugValue: Zo, useDeferredValue: function(e) {
    var t = sn();
    return kt === null ? t.memoizedState = e : Yc(t, kt.memoizedState, e);
  }, useTransition: function() {
    var e = Jo(Qs)[0], t = sn().memoizedState;
    return [e, t];
  }, useMutableSource: Rc, useSyncExternalStore: Lc, useId: Jc, unstable_isNewReconciler: !1 };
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
  var aa = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = $t(), l = ai(e), u = On(r, l);
    u.payload = t, n != null && (u.callback = n), t = ni(e, u, l), t !== null && (kn(t, e, l, r), Zr(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = $t(), l = ai(e), u = On(r, l);
    u.tag = 1, u.payload = t, n != null && (u.callback = n), t = ni(e, u, l), t !== null && (kn(t, e, l, r), Zr(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = $t(), r = ai(e), l = On(n, r);
    l.tag = 2, t != null && (l.callback = t), t = ni(e, l, r), t !== null && (kn(t, e, r, n), Zr(t, e, r));
  } };
  function ed(e, t, n, r, l, u, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, u, m) : t.prototype && t.prototype.isPureReactComponent ? !Os(n, r) || !Os(l, u) : !0;
  }
  function td(e, t, n) {
    var r = !1, l = qn, u = t.contextType;
    return typeof u == "object" && u !== null ? u = nn(u) : (l = Vt(t) ? gi : bt.current, r = t.contextTypes, u = (r = r != null) ? Yi(e, l) : qn), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = aa, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function nd(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && aa.enqueueReplaceState(t, t.state, null);
  }
  function el(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, zo(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? l.context = nn(u) : (u = Vt(t) ? gi : bt.current, l.context = Yi(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (qo(e, t, u, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && aa.enqueueReplaceState(l, l.state, null), qr(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function is(e, t) {
    try {
      var n = "", r = t;
      do
        n += Se(r), r = r.return;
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
  var Jm = typeof WeakMap == "function" ? WeakMap : Map;
  function id(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ha || (ha = !0, kl = r), nl(e, t);
    }, n;
  }
  function sd(e, t, n) {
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
      nl(e, t), typeof r != "function" && (si === null ? si = /* @__PURE__ */ new Set([this]) : si.add(this));
      var m = t.stack;
      this.componentDidCatch(t.value, { componentStack: m !== null ? m : "" });
    }), n;
  }
  function rd(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Jm();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = cp.bind(null, e, t, n), t.then(e, e));
  }
  function ad(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function od(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ni(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Xm = B.ReactCurrentOwner, Bt = !1;
  function Ot(e, t, n, r) {
    t.child = e === null ? Tc(t, null, n, r) : qi(t, e.child, n, r);
  }
  function ld(e, t, n, r, l) {
    n = n.render;
    var u = t.ref;
    return ts(t, l), r = Wo(e, t, n, r, u, l), n = Qo(), e !== null && !Bt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (st && n && _o(t), t.flags |= 1, Ot(e, t, r, l), t.child);
  }
  function ud(e, t, n, r, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Nl(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, cd(e, t, u, r, l)) : (e = ga(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & l) === 0) {
      var m = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Os, n(m, r) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = li(u, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function cd(e, t, n, r, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Os(u, r) && e.ref === t.ref) if (Bt = !1, t.pendingProps = r = u, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Bt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return il(e, t, n, r, l);
  }
  function dd(e, t, n) {
    var r = t.pendingProps, l = r.children, u = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, qe(rs, Jt), Jt |= n;
    else {
      if ((n & 1073741824) === 0) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, qe(rs, Jt), Jt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = u !== null ? u.baseLanes : n, qe(rs, Jt), Jt |= r;
    }
    else u !== null ? (r = u.baseLanes | n, t.memoizedState = null) : r = n, qe(rs, Jt), Jt |= r;
    return Ot(e, t, l, n), t.child;
  }
  function fd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function il(e, t, n, r, l) {
    var u = Vt(n) ? gi : bt.current;
    return u = Yi(t, u), ts(t, l), n = Wo(e, t, n, r, u, l), r = Qo(), e !== null && !Bt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (st && r && _o(t), t.flags |= 1, Ot(e, t, n, l), t.child);
  }
  function hd(e, t, n, r, l) {
    if (Vt(n)) {
      var u = !0;
      Ur(t);
    } else u = !1;
    if (ts(t, l), t.stateNode === null) la(e, t), td(t, n, r), el(t, n, r, l), r = !0;
    else if (e === null) {
      var m = t.stateNode, g = t.memoizedProps;
      m.props = g;
      var E = m.context, $ = n.contextType;
      typeof $ == "object" && $ !== null ? $ = nn($) : ($ = Vt(n) ? gi : bt.current, $ = Yi(t, $));
      var X = n.getDerivedStateFromProps, ee = typeof X == "function" || typeof m.getSnapshotBeforeUpdate == "function";
      ee || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (g !== r || E !== $) && nd(t, m, r, $), ti = !1;
      var J = t.memoizedState;
      m.state = J, qr(t, r, m, l), E = t.memoizedState, g !== r || J !== E || zt.current || ti ? (typeof X == "function" && (qo(t, n, X, r), E = t.memoizedState), (g = ti || ed(t, n, g, r, J, E, $)) ? (ee || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount()), typeof m.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof m.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = E), m.props = r, m.state = E, m.context = $, r = g) : (typeof m.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      m = t.stateNode, bc(e, t), g = t.memoizedProps, $ = t.type === t.elementType ? g : mn(t.type, g), m.props = $, ee = t.pendingProps, J = m.context, E = n.contextType, typeof E == "object" && E !== null ? E = nn(E) : (E = Vt(n) ? gi : bt.current, E = Yi(t, E));
      var pe = n.getDerivedStateFromProps;
      (X = typeof pe == "function" || typeof m.getSnapshotBeforeUpdate == "function") || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (g !== ee || J !== E) && nd(t, m, r, E), ti = !1, J = t.memoizedState, m.state = J, qr(t, r, m, l);
      var ye = t.memoizedState;
      g !== ee || J !== ye || zt.current || ti ? (typeof pe == "function" && (qo(t, n, pe, r), ye = t.memoizedState), ($ = ti || ed(t, n, $, r, J, ye, E) || !1) ? (X || typeof m.UNSAFE_componentWillUpdate != "function" && typeof m.componentWillUpdate != "function" || (typeof m.componentWillUpdate == "function" && m.componentWillUpdate(r, ye, E), typeof m.UNSAFE_componentWillUpdate == "function" && m.UNSAFE_componentWillUpdate(r, ye, E)), typeof m.componentDidUpdate == "function" && (t.flags |= 4), typeof m.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof m.componentDidUpdate != "function" || g === e.memoizedProps && J === e.memoizedState || (t.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && J === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = ye), m.props = r, m.state = ye, m.context = E, r = $) : (typeof m.componentDidUpdate != "function" || g === e.memoizedProps && J === e.memoizedState || (t.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && J === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return sl(e, t, n, r, u, l);
  }
  function sl(e, t, n, r, l, u) {
    fd(e, t);
    var m = (t.flags & 128) !== 0;
    if (!r && !m) return l && yc(t, n, !1), $n(e, t, u);
    r = t.stateNode, Xm.current = t;
    var g = m && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && m ? (t.child = qi(t, e.child, null, u), t.child = qi(t, null, g, u)) : Ot(e, t, g, u), t.memoizedState = r.state, l && yc(t, n, !0), t.child;
  }
  function md(e) {
    var t = e.stateNode;
    t.pendingContext ? vc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && vc(e, t.context, !1), Vo(e, t.containerInfo);
  }
  function pd(e, t, n, r, l) {
    return Zi(), Lo(l), t.flags |= 256, Ot(e, t, n, r), t.child;
  }
  var rl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function al(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function vd(e, t, n) {
    var r = t.pendingProps, l = lt.current, u = !1, m = (t.flags & 128) !== 0, g;
    if ((g = m) || (g = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), g ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), qe(lt, l & 1), e === null)
      return Ro(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (m = r.children, e = r.fallback, u ? (r = t.mode, u = t.child, m = { mode: "hidden", children: m }, (r & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = m) : u = ja(m, r, 0, null), e = bi(e, r, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = al(n), t.memoizedState = rl, e) : ol(t, m));
    if (l = e.memoizedState, l !== null && (g = l.dehydrated, g !== null)) return Zm(e, t, m, r, g, l, n);
    if (u) {
      u = r.fallback, m = t.mode, l = e.child, g = l.sibling;
      var E = { mode: "hidden", children: r.children };
      return (m & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = E, t.deletions = null) : (r = li(l, E), r.subtreeFlags = l.subtreeFlags & 14680064), g !== null ? u = li(g, u) : (u = bi(u, m, n, null), u.flags |= 2), u.return = t, r.return = t, r.sibling = u, t.child = r, r = u, u = t.child, m = e.child.memoizedState, m = m === null ? al(n) : { baseLanes: m.baseLanes | n, cachePool: null, transitions: m.transitions }, u.memoizedState = m, u.childLanes = e.childLanes & ~n, t.memoizedState = rl, r;
    }
    return u = e.child, e = u.sibling, r = li(u, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ol(e, t) {
    return t = ja({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function oa(e, t, n, r) {
    return r !== null && Lo(r), qi(t, e.child, null, n), e = ol(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Zm(e, t, n, r, l, u, m) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = tl(Error(o(422))), oa(e, t, m, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = r.fallback, l = t.mode, r = ja({ mode: "visible", children: r.children }, l, 0, null), u = bi(u, l, m, null), u.flags |= 2, r.return = t, u.return = t, r.sibling = u, t.child = r, (t.mode & 1) !== 0 && qi(t, e.child, null, m), t.child.memoizedState = al(m), t.memoizedState = rl, u);
    if ((t.mode & 1) === 0) return oa(e, t, m, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var g = r.dgst;
      return r = g, u = Error(o(419)), r = tl(u, r, void 0), oa(e, t, m, r);
    }
    if (g = (m & e.childLanes) !== 0, Bt || g) {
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
      return Sl(), r = tl(Error(o(421))), oa(e, t, m, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = dp.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, Yt = Xn(l.nextSibling), Qt = t, st = !0, hn = null, e !== null && (en[tn++] = Pn, en[tn++] = Rn, en[tn++] = ji, Pn = e.id, Rn = e.overflow, ji = t), t = ol(t, r.children), t.flags |= 4096, t);
  }
  function kd(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Io(e.return, t, n);
  }
  function ll(e, t, n, r, l) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = r, u.tail = n, u.tailMode = l);
  }
  function yd(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, u = r.tail;
    if (Ot(e, t, r.children, n), r = lt.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && kd(e, n, t);
        else if (e.tag === 19) kd(e, n, t);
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
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && ea(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ll(t, !1, l, n, u);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ea(e) === null) {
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
  function la(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function $n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Ei |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = li(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = li(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function qm(e, t, n) {
    switch (t.tag) {
      case 3:
        md(t), Zi();
        break;
      case 5:
        Pc(t);
        break;
      case 1:
        Vt(t.type) && Ur(t);
        break;
      case 4:
        Vo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        qe(Jr, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (qe(lt, lt.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? vd(e, t, n) : (qe(lt, lt.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        qe(lt, lt.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return yd(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), qe(lt, lt.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, dd(e, t, n);
    }
    return $n(e, t, n);
  }
  var gd, ul, jd, xd;
  gd = function(e, t) {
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
  }, jd = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Si(xn.current);
      var u = null;
      switch (n) {
        case "input":
          l = fe(e, l), r = fe(e, r), u = [];
          break;
        case "select":
          l = te({}, l, { value: void 0 }), r = te({}, r, { value: void 0 }), u = [];
          break;
        case "textarea":
          l = gt(e, l), r = gt(e, r), u = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Vr);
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
  }, xd = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Js(e, t) {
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
  function ep(e, t, n) {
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
        return Vt(t.type) && Kr(), At(t), null;
      case 3:
        return r = t.stateNode, ns(), it(zt), it(bt), Uo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Qr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, hn !== null && (jl(hn), hn = null))), ul(e, t), At(t), null;
      case 5:
        Bo(t);
        var l = Si(Hs.current);
        if (n = t.type, e !== null && t.stateNode != null) jd(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return At(t), null;
          }
          if (e = Si(xn.current), Qr(t)) {
            r = t.stateNode, n = t.type;
            var u = t.memoizedProps;
            switch (r[jn] = t, r[zs] = u, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < Fs.length; l++) nt(Fs[l], r);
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
                Ee(r, u), nt("invalid", r);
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
              m === "children" ? typeof g == "string" ? r.textContent !== g && (u.suppressHydrationWarning !== !0 && zr(r.textContent, g, e), l = ["children", g]) : typeof g == "number" && r.textContent !== "" + g && (u.suppressHydrationWarning !== !0 && zr(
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
                typeof u.onClick == "function" && (r.onclick = Vr);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            m = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = pt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = m.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = m.createElement(n, { is: r.is }) : (e = m.createElement(n), n === "select" && (m = e, r.multiple ? m.multiple = !0 : r.size && (m.size = r.size))) : e = m.createElementNS(e, n), e[jn] = t, e[zs] = r, gd(e, t, !1, !1), t.stateNode = e;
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
                  for (l = 0; l < Fs.length; l++) nt(Fs[l], e);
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
                  Ee(e, r), l = fe(e, r), nt("invalid", e);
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
                u === "style" ? ln(e, E) : u === "dangerouslySetInnerHTML" ? (E = E ? E.__html : void 0, E != null && qt(e, E)) : u === "children" ? typeof E == "string" ? (n !== "textarea" || E !== "") && Gt(e, E) : typeof E == "number" && Gt(e, "" + E) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (d.hasOwnProperty(u) ? E != null && u === "onScroll" && nt("scroll", e) : E != null && U(e, u, E, m));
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
                  typeof l.onClick == "function" && (e.onclick = Vr);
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
        if (e && t.stateNode != null) xd(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = Si(Hs.current), Si(xn.current), Qr(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[jn] = t, (u = r.nodeValue !== n) && (e = Qt, e !== null)) switch (e.tag) {
              case 3:
                zr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && zr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[jn] = t, t.stateNode = r;
        }
        return At(t), null;
      case 13:
        if (it(lt), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (st && Yt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Nc(), Zi(), t.flags |= 98560, u = !1;
          else if (u = Qr(t), r !== null && r.dehydrated !== null) {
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
        return ns(), ul(e, t), e === null && Is(t.stateNode.containerInfo), At(t), null;
      case 10:
        return Fo(t.type._context), At(t), null;
      case 17:
        return Vt(t.type) && Kr(), At(t), null;
      case 19:
        if (it(lt), u = t.memoizedState, u === null) return At(t), null;
        if (r = (t.flags & 128) !== 0, m = u.rendering, m === null) if (r) Js(u, !1);
        else {
          if (yt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (m = ea(e), m !== null) {
              for (t.flags |= 128, Js(u, !1), r = m.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) u = n, e = r, u.flags &= 14680066, m = u.alternate, m === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = m.childLanes, u.lanes = m.lanes, u.child = m.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = m.memoizedProps, u.memoizedState = m.memoizedState, u.updateQueue = m.updateQueue, u.type = m.type, e = m.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return qe(lt, lt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && ot() > as && (t.flags |= 128, r = !0, Js(u, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ea(m), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Js(u, !0), u.tail === null && u.tailMode === "hidden" && !m.alternate && !st) return At(t), null;
          } else 2 * ot() - u.renderingStartTime > as && n !== 1073741824 && (t.flags |= 128, r = !0, Js(u, !1), t.lanes = 4194304);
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
  function tp(e, t) {
    switch (Ao(t), t.tag) {
      case 1:
        return Vt(t.type) && Kr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ns(), it(zt), it(bt), Uo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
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
  var ua = !1, Pt = !1, np = typeof WeakSet == "function" ? WeakSet : Set, ve = null;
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
  var wd = !1;
  function ip(e, t) {
    if (wo = br, e = ec(), mo(e)) {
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
          var m = 0, g = -1, E = -1, $ = 0, X = 0, ee = e, J = null;
          t: for (; ; ) {
            for (var pe; ee !== n || l !== 0 && ee.nodeType !== 3 || (g = m + l), ee !== u || r !== 0 && ee.nodeType !== 3 || (E = m + r), ee.nodeType === 3 && (m += ee.nodeValue.length), (pe = ee.firstChild) !== null; )
              J = ee, ee = pe;
            for (; ; ) {
              if (ee === e) break t;
              if (J === n && ++$ === l && (g = m), J === u && ++X === r && (E = m), (pe = ee.nextSibling) !== null) break;
              ee = J, J = ee.parentNode;
            }
            ee = pe;
          }
          n = g === -1 || E === -1 ? null : { start: g, end: E };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (So = { focusedElem: e, selectionRange: n }, br = !1, ve = t; ve !== null; ) if (t = ve, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, ve = e;
    else for (; ve !== null; ) {
      t = ve;
      try {
        var ye = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (ye !== null) {
              var je = ye.memoizedProps, ft = ye.memoizedState, A = t.stateNode, M = A.getSnapshotBeforeUpdate(t.elementType === t.type ? je : mn(t.type, je), ft);
              A.__reactInternalSnapshotBeforeUpdate = M;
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
      } catch (ae) {
        ct(t, t.return, ae);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, ve = e;
        break;
      }
      ve = t.return;
    }
    return ye = wd, wd = !1, ye;
  }
  function Xs(e, t, n) {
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
  function ca(e, t) {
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
  function Sd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Sd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[zs], delete t[To], delete t[Dm], delete t[zm])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Nd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ed(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Nd(e.return)) return null;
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
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Vr));
    else if (r !== 4 && (e = e.child, e !== null)) for (fl(e, t, n), e = e.sibling; e !== null; ) fl(e, t, n), e = e.sibling;
  }
  function hl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (hl(e, t, n), e = e.sibling; e !== null; ) hl(e, t, n), e = e.sibling;
  }
  var Ct = null, pn = !1;
  function ii(e, t, n) {
    for (n = n.child; n !== null; ) Cd(e, t, n), n = n.sibling;
  }
  function Cd(e, t, n) {
    if (jt && typeof jt.onCommitFiberUnmount == "function") try {
      jt.onCommitFiberUnmount(Je, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Pt || ss(n, t);
      case 6:
        var r = Ct, l = pn;
        Ct = null, ii(e, t, n), Ct = r, pn = l, Ct !== null && (pn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ct.removeChild(n.stateNode));
        break;
      case 18:
        Ct !== null && (pn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? Co(e.parentNode, n) : e.nodeType === 1 && Co(e, n), bs(e)) : Co(Ct, n.stateNode));
        break;
      case 4:
        r = Ct, l = pn, Ct = n.stateNode.containerInfo, pn = !0, ii(e, t, n), Ct = r, pn = l;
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
        ii(e, t, n);
        break;
      case 1:
        if (!Pt && (ss(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (g) {
          ct(n, t, g);
        }
        ii(e, t, n);
        break;
      case 21:
        ii(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Pt = (r = Pt) || n.memoizedState !== null, ii(e, t, n), Pt = r) : ii(e, t, n);
        break;
      default:
        ii(e, t, n);
    }
  }
  function Td(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new np()), t.forEach(function(r) {
        var l = fp.bind(null, e, r);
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
        Cd(u, m, l), Ct = null, pn = !1;
        var E = l.alternate;
        E !== null && (E.return = null), l.return = null;
      } catch ($) {
        ct(l, t, $);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Md(t, e), t = t.sibling;
  }
  function Md(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (vn(t, e), Sn(e), r & 4) {
          try {
            Xs(3, e, e.return), ca(3, e);
          } catch (je) {
            ct(e, e.return, je);
          }
          try {
            Xs(5, e, e.return);
          } catch (je) {
            ct(e, e.return, je);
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
          } catch (je) {
            ct(e, e.return, je);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var u = e.memoizedProps, m = n !== null ? n.memoizedProps : u, g = e.type, E = e.updateQueue;
          if (e.updateQueue = null, E !== null) try {
            g === "input" && u.type === "radio" && u.name != null && Ne(l, u), Le(g, m);
            var $ = Le(g, u);
            for (m = 0; m < E.length; m += 2) {
              var X = E[m], ee = E[m + 1];
              X === "style" ? ln(l, ee) : X === "dangerouslySetInnerHTML" ? qt(l, ee) : X === "children" ? Gt(l, ee) : U(l, X, ee, $);
            }
            switch (g) {
              case "input":
                Re(l, u);
                break;
              case "textarea":
                Ie(l, u);
                break;
              case "select":
                var J = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!u.multiple;
                var pe = u.value;
                pe != null ? rt(l, !!u.multiple, pe, !1) : J !== !!u.multiple && (u.defaultValue != null ? rt(
                  l,
                  !!u.multiple,
                  u.defaultValue,
                  !0
                ) : rt(l, !!u.multiple, u.multiple ? [] : "", !1));
            }
            l[zs] = u;
          } catch (je) {
            ct(e, e.return, je);
          }
        }
        break;
      case 6:
        if (vn(t, e), Sn(e), r & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, u = e.memoizedProps;
          try {
            l.nodeValue = u;
          } catch (je) {
            ct(e, e.return, je);
          }
        }
        break;
      case 3:
        if (vn(t, e), Sn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          bs(t.containerInfo);
        } catch (je) {
          ct(e, e.return, je);
        }
        break;
      case 4:
        vn(t, e), Sn(e);
        break;
      case 13:
        vn(t, e), Sn(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (vl = ot())), r & 4 && Td(e);
        break;
      case 22:
        if (X = n !== null && n.memoizedState !== null, e.mode & 1 ? (Pt = ($ = Pt) || X, vn(t, e), Pt = $) : vn(t, e), Sn(e), r & 8192) {
          if ($ = e.memoizedState !== null, (e.stateNode.isHidden = $) && !X && (e.mode & 1) !== 0) for (ve = e, X = e.child; X !== null; ) {
            for (ee = ve = X; ve !== null; ) {
              switch (J = ve, pe = J.child, J.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Xs(4, J, J.return);
                  break;
                case 1:
                  ss(J, J.return);
                  var ye = J.stateNode;
                  if (typeof ye.componentWillUnmount == "function") {
                    r = J, n = J.return;
                    try {
                      t = r, ye.props = t.memoizedProps, ye.state = t.memoizedState, ye.componentWillUnmount();
                    } catch (je) {
                      ct(r, n, je);
                    }
                  }
                  break;
                case 5:
                  ss(J, J.return);
                  break;
                case 22:
                  if (J.memoizedState !== null) {
                    Ad(ee);
                    continue;
                  }
              }
              pe !== null ? (pe.return = J, ve = pe) : Ad(ee);
            }
            X = X.sibling;
          }
          e: for (X = null, ee = e; ; ) {
            if (ee.tag === 5) {
              if (X === null) {
                X = ee;
                try {
                  l = ee.stateNode, $ ? (u = l.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (g = ee.stateNode, E = ee.memoizedProps.style, m = E != null && E.hasOwnProperty("display") ? E.display : null, g.style.display = Ce("display", m));
                } catch (je) {
                  ct(e, e.return, je);
                }
              }
            } else if (ee.tag === 6) {
              if (X === null) try {
                ee.stateNode.nodeValue = $ ? "" : ee.memoizedProps;
              } catch (je) {
                ct(e, e.return, je);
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
        vn(t, e), Sn(e), r & 4 && Td(e);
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
            if (Nd(n)) {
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
            var u = Ed(e);
            hl(e, u, l);
            break;
          case 3:
          case 4:
            var m = r.stateNode.containerInfo, g = Ed(e);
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
  function sp(e, t, n) {
    ve = e, bd(e);
  }
  function bd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; ve !== null; ) {
      var l = ve, u = l.child;
      if (l.tag === 22 && r) {
        var m = l.memoizedState !== null || ua;
        if (!m) {
          var g = l.alternate, E = g !== null && g.memoizedState !== null || Pt;
          g = ua;
          var $ = Pt;
          if (ua = m, (Pt = E) && !$) for (ve = l; ve !== null; ) m = ve, E = m.child, m.tag === 22 && m.memoizedState !== null ? Pd(l) : E !== null ? (E.return = m, ve = E) : Pd(l);
          for (; u !== null; ) ve = u, bd(u), u = u.sibling;
          ve = l, ua = g, Pt = $;
        }
        _d(e);
      } else (l.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = l, ve = u) : _d(e);
    }
  }
  function _d(e) {
    for (; ve !== null; ) {
      var t = ve;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Pt || ca(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Pt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : mn(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && Ac(t, u, r);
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
                Ac(t, m, n);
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
                  var X = $.memoizedState;
                  if (X !== null) {
                    var ee = X.dehydrated;
                    ee !== null && bs(ee);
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
        } catch (J) {
          ct(t, t.return, J);
        }
      }
      if (t === e) {
        ve = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, ve = n;
        break;
      }
      ve = t.return;
    }
  }
  function Ad(e) {
    for (; ve !== null; ) {
      var t = ve;
      if (t === e) {
        ve = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, ve = n;
        break;
      }
      ve = t.return;
    }
  }
  function Pd(e) {
    for (; ve !== null; ) {
      var t = ve;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ca(4, t);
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
        ve = null;
        break;
      }
      var g = t.sibling;
      if (g !== null) {
        g.return = t.return, ve = g;
        break;
      }
      ve = t.return;
    }
  }
  var rp = Math.ceil, da = B.ReactCurrentDispatcher, ml = B.ReactCurrentOwner, rn = B.ReactCurrentBatchConfig, ze = 0, wt = null, mt = null, Tt = 0, Jt = 0, rs = Zn(0), yt = 0, Zs = null, Ei = 0, fa = 0, pl = 0, qs = null, Kt = null, vl = 0, as = 1 / 0, Fn = null, ha = !1, kl = null, si = null, ma = !1, ri = null, pa = 0, er = 0, yl = null, va = -1, ka = 0;
  function $t() {
    return (ze & 6) !== 0 ? ot() : va !== -1 ? va : va = ot();
  }
  function ai(e) {
    return (e.mode & 1) === 0 ? 1 : (ze & 2) !== 0 && Tt !== 0 ? Tt & -Tt : Bm.transition !== null ? (ka === 0 && (ka = Eu()), ka) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Lu(e.type)), e);
  }
  function kn(e, t, n, r) {
    if (50 < er) throw er = 0, yl = null, Error(o(185));
    Ns(e, n, r), ((ze & 2) === 0 || e !== wt) && (e === wt && ((ze & 2) === 0 && (fa |= n), yt === 4 && oi(e, Tt)), Ut(e, r), n === 1 && ze === 0 && (t.mode & 1) === 0 && (as = ot() + 500, Hr && ei()));
  }
  function Ut(e, t) {
    var n = e.callbackNode;
    Bh(e, t);
    var r = Cr(e, e === wt ? Tt : 0);
    if (r === 0) n !== null && wr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && wr(n), t === 1) e.tag === 0 ? Vm(Ld.bind(null, e)) : gc(Ld.bind(null, e)), Fm(function() {
        (ze & 6) === 0 && ei();
      }), n = null;
      else {
        switch (Cu(r)) {
          case 1:
            n = gn;
            break;
          case 4:
            n = P;
            break;
          case 16:
            n = me;
            break;
          case 536870912:
            n = vt;
            break;
          default:
            n = me;
        }
        n = Bd(n, Rd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Rd(e, t) {
    if (va = -1, ka = 0, (ze & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (os() && e.callbackNode !== n) return null;
    var r = Cr(e, e === wt ? Tt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ya(e, r);
    else {
      t = r;
      var l = ze;
      ze |= 2;
      var u = $d();
      (wt !== e || Tt !== t) && (Fn = null, as = ot() + 500, Ti(e, t));
      do
        try {
          lp();
          break;
        } catch (g) {
          Od(e, g);
        }
      while (!0);
      $o(), da.current = u, ze = l, mt !== null ? t = 0 : (wt = null, Tt = 0, t = yt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Xa(e), l !== 0 && (r = l, t = gl(e, l))), t === 1) throw n = Zs, Ti(e, 0), oi(e, r), Ut(e, ot()), n;
      if (t === 6) oi(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !ap(l) && (t = ya(e, r), t === 2 && (u = Xa(e), u !== 0 && (r = u, t = gl(e, u))), t === 1)) throw n = Zs, Ti(e, 0), oi(e, r), Ut(e, ot()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Mi(e, Kt, Fn);
            break;
          case 3:
            if (oi(e, r), (r & 130023424) === r && (t = vl + 500 - ot(), 10 < t)) {
              if (Cr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                $t(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Eo(Mi.bind(null, e, Kt, Fn), t);
              break;
            }
            Mi(e, Kt, Fn);
            break;
          case 4:
            if (oi(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var m = 31 - ht(r);
              u = 1 << m, m = t[m], m > l && (l = m), r &= ~u;
            }
            if (r = l, r = ot() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * rp(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Eo(Mi.bind(null, e, Kt, Fn), r);
              break;
            }
            Mi(e, Kt, Fn);
            break;
          case 5:
            Mi(e, Kt, Fn);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Ut(e, ot()), e.callbackNode === n ? Rd.bind(null, e) : null;
  }
  function gl(e, t) {
    var n = qs;
    return e.current.memoizedState.isDehydrated && (Ti(e, t).flags |= 256), e = ya(e, t), e !== 2 && (t = Kt, Kt = n, t !== null && jl(t)), e;
  }
  function jl(e) {
    Kt === null ? Kt = e : Kt.push.apply(Kt, e);
  }
  function ap(e) {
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
  function oi(e, t) {
    for (t &= ~pl, t &= ~fa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - ht(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Ld(e) {
    if ((ze & 6) !== 0) throw Error(o(327));
    os();
    var t = Cr(e, 0);
    if ((t & 1) === 0) return Ut(e, ot()), null;
    var n = ya(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Xa(e);
      r !== 0 && (t = r, n = gl(e, r));
    }
    if (n === 1) throw n = Zs, Ti(e, 0), oi(e, t), Ut(e, ot()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Mi(e, Kt, Fn), Ut(e, ot()), null;
  }
  function xl(e, t) {
    var n = ze;
    ze |= 1;
    try {
      return e(t);
    } finally {
      ze = n, ze === 0 && (as = ot() + 500, Hr && ei());
    }
  }
  function Ci(e) {
    ri !== null && ri.tag === 0 && (ze & 6) === 0 && os();
    var t = ze;
    ze |= 1;
    var n = rn.transition, r = We;
    try {
      if (rn.transition = null, We = 1, e) return e();
    } finally {
      We = r, rn.transition = n, ze = t, (ze & 6) === 0 && ei();
    }
  }
  function wl() {
    Jt = rs.current, it(rs);
  }
  function Ti(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, $m(n)), mt !== null) for (n = mt.return; n !== null; ) {
      var r = n;
      switch (Ao(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Kr();
          break;
        case 3:
          ns(), it(zt), it(bt), Uo();
          break;
        case 5:
          Bo(r);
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
    if (wt = e, mt = e = li(e.current, null), Tt = Jt = t, yt = 0, Zs = null, pl = fa = Ei = 0, Kt = qs = null, wi !== null) {
      for (t = 0; t < wi.length; t++) if (n = wi[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, u = n.pending;
        if (u !== null) {
          var m = u.next;
          u.next = l, r.next = m;
        }
        n.pending = r;
      }
      wi = null;
    }
    return e;
  }
  function Od(e, t) {
    do {
      var n = mt;
      try {
        if ($o(), ta.current = ra, na) {
          for (var r = ut.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          na = !1;
        }
        if (Ni = 0, xt = kt = ut = null, Gs = !1, Ws = 0, ml.current = null, n === null || n.return === null) {
          yt = 1, Zs = t, mt = null;
          break;
        }
        e: {
          var u = e, m = n.return, g = n, E = t;
          if (t = Tt, g.flags |= 32768, E !== null && typeof E == "object" && typeof E.then == "function") {
            var $ = E, X = g, ee = X.tag;
            if ((X.mode & 1) === 0 && (ee === 0 || ee === 11 || ee === 15)) {
              var J = X.alternate;
              J ? (X.updateQueue = J.updateQueue, X.memoizedState = J.memoizedState, X.lanes = J.lanes) : (X.updateQueue = null, X.memoizedState = null);
            }
            var pe = ad(m);
            if (pe !== null) {
              pe.flags &= -257, od(pe, m, g, u, t), pe.mode & 1 && rd(u, $, t), t = pe, E = $;
              var ye = t.updateQueue;
              if (ye === null) {
                var je = /* @__PURE__ */ new Set();
                je.add(E), t.updateQueue = je;
              } else ye.add(E);
              break e;
            } else {
              if ((t & 1) === 0) {
                rd(u, $, t), Sl();
                break e;
              }
              E = Error(o(426));
            }
          } else if (st && g.mode & 1) {
            var ft = ad(m);
            if (ft !== null) {
              (ft.flags & 65536) === 0 && (ft.flags |= 256), od(ft, m, g, u, t), Lo(is(E, g));
              break e;
            }
          }
          u = E = is(E, g), yt !== 4 && (yt = 2), qs === null ? qs = [u] : qs.push(u), u = m;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var A = id(u, E, t);
                _c(u, A);
                break e;
              case 1:
                g = E;
                var M = u.type, R = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || R !== null && typeof R.componentDidCatch == "function" && (si === null || !si.has(R)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var ae = sd(u, g, t);
                  _c(u, ae);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        Id(n);
      } catch (we) {
        t = we, mt === n && n !== null && (mt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function $d() {
    var e = da.current;
    return da.current = ra, e === null ? ra : e;
  }
  function Sl() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), wt === null || (Ei & 268435455) === 0 && (fa & 268435455) === 0 || oi(wt, Tt);
  }
  function ya(e, t) {
    var n = ze;
    ze |= 2;
    var r = $d();
    (wt !== e || Tt !== t) && (Fn = null, Ti(e, t));
    do
      try {
        op();
        break;
      } catch (l) {
        Od(e, l);
      }
    while (!0);
    if ($o(), ze = n, da.current = r, mt !== null) throw Error(o(261));
    return wt = null, Tt = 0, yt;
  }
  function op() {
    for (; mt !== null; ) Fd(mt);
  }
  function lp() {
    for (; mt !== null && !Sr(); ) Fd(mt);
  }
  function Fd(e) {
    var t = Vd(e.alternate, e, Jt);
    e.memoizedProps = e.pendingProps, t === null ? Id(e) : mt = t, ml.current = null;
  }
  function Id(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = ep(n, t, Jt), n !== null) {
          mt = n;
          return;
        }
      } else {
        if (n = tp(n, t), n !== null) {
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
  function Mi(e, t, n) {
    var r = We, l = rn.transition;
    try {
      rn.transition = null, We = 1, up(e, t, n, r);
    } finally {
      rn.transition = l, We = r;
    }
    return null;
  }
  function up(e, t, n, r) {
    do
      os();
    while (ri !== null);
    if ((ze & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = n.lanes | n.childLanes;
    if (Kh(e, u), e === wt && (mt = wt = null, Tt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ma || (ma = !0, Bd(me, function() {
      return os(), null;
    })), u = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || u) {
      u = rn.transition, rn.transition = null;
      var m = We;
      We = 1;
      var g = ze;
      ze |= 4, ml.current = null, ip(e, n), Md(n, e), bm(So), br = !!wo, So = wo = null, e.current = n, sp(n), Ja(), ze = g, We = m, rn.transition = u;
    } else e.current = n;
    if (ma && (ma = !1, ri = e, pa = l), u = e.pendingLanes, u === 0 && (si = null), Un(n.stateNode), Ut(e, ot()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (ha) throw ha = !1, e = kl, kl = null, e;
    return (pa & 1) !== 0 && e.tag !== 0 && os(), u = e.pendingLanes, (u & 1) !== 0 ? e === yl ? er++ : (er = 0, yl = e) : er = 0, ei(), null;
  }
  function os() {
    if (ri !== null) {
      var e = Cu(pa), t = rn.transition, n = We;
      try {
        if (rn.transition = null, We = 16 > e ? 16 : e, ri === null) var r = !1;
        else {
          if (e = ri, ri = null, pa = 0, (ze & 6) !== 0) throw Error(o(331));
          var l = ze;
          for (ze |= 4, ve = e.current; ve !== null; ) {
            var u = ve, m = u.child;
            if ((ve.flags & 16) !== 0) {
              var g = u.deletions;
              if (g !== null) {
                for (var E = 0; E < g.length; E++) {
                  var $ = g[E];
                  for (ve = $; ve !== null; ) {
                    var X = ve;
                    switch (X.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Xs(8, X, u);
                    }
                    var ee = X.child;
                    if (ee !== null) ee.return = X, ve = ee;
                    else for (; ve !== null; ) {
                      X = ve;
                      var J = X.sibling, pe = X.return;
                      if (Sd(X), X === $) {
                        ve = null;
                        break;
                      }
                      if (J !== null) {
                        J.return = pe, ve = J;
                        break;
                      }
                      ve = pe;
                    }
                  }
                }
                var ye = u.alternate;
                if (ye !== null) {
                  var je = ye.child;
                  if (je !== null) {
                    ye.child = null;
                    do {
                      var ft = je.sibling;
                      je.sibling = null, je = ft;
                    } while (je !== null);
                  }
                }
                ve = u;
              }
            }
            if ((u.subtreeFlags & 2064) !== 0 && m !== null) m.return = u, ve = m;
            else e: for (; ve !== null; ) {
              if (u = ve, (u.flags & 2048) !== 0) switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  Xs(9, u, u.return);
              }
              var A = u.sibling;
              if (A !== null) {
                A.return = u.return, ve = A;
                break e;
              }
              ve = u.return;
            }
          }
          var M = e.current;
          for (ve = M; ve !== null; ) {
            m = ve;
            var R = m.child;
            if ((m.subtreeFlags & 2064) !== 0 && R !== null) R.return = m, ve = R;
            else e: for (m = M; ve !== null; ) {
              if (g = ve, (g.flags & 2048) !== 0) try {
                switch (g.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ca(9, g);
                }
              } catch (we) {
                ct(g, g.return, we);
              }
              if (g === m) {
                ve = null;
                break e;
              }
              var ae = g.sibling;
              if (ae !== null) {
                ae.return = g.return, ve = ae;
                break e;
              }
              ve = g.return;
            }
          }
          if (ze = l, ei(), jt && typeof jt.onPostCommitFiberRoot == "function") try {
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
  function Dd(e, t, n) {
    t = is(n, t), t = id(e, t, 1), e = ni(e, t, 1), t = $t(), e !== null && (Ns(e, 1, t), Ut(e, t));
  }
  function ct(e, t, n) {
    if (e.tag === 3) Dd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Dd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (si === null || !si.has(r))) {
          e = is(n, e), e = sd(t, e, 1), t = ni(t, e, 1), e = $t(), t !== null && (Ns(t, 1, e), Ut(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function cp(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = $t(), e.pingedLanes |= e.suspendedLanes & n, wt === e && (Tt & n) === n && (yt === 4 || yt === 3 && (Tt & 130023424) === Tt && 500 > ot() - vl ? Ti(e, 0) : pl |= n), Ut(e, t);
  }
  function zd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Er, Er <<= 1, (Er & 130023424) === 0 && (Er = 4194304)));
    var n = $t();
    e = Ln(e, t), e !== null && (Ns(e, t, n), Ut(e, n));
  }
  function dp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), zd(e, n);
  }
  function fp(e, t) {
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
    r !== null && r.delete(t), zd(e, n);
  }
  var Vd;
  Vd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || zt.current) Bt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Bt = !1, qm(e, t, n);
      Bt = (e.flags & 131072) !== 0;
    }
    else Bt = !1, st && (t.flags & 1048576) !== 0 && jc(t, Wr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        la(e, t), e = t.pendingProps;
        var l = Yi(t, bt.current);
        ts(t, n), l = Wo(null, t, r, e, l, n);
        var u = Qo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Vt(r) ? (u = !0, Ur(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, zo(t), l.updater = aa, t.stateNode = l, l._reactInternals = t, el(t, r, e, n), t = sl(null, t, r, !0, u, n)) : (t.tag = 0, st && u && _o(t), Ot(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (la(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = mp(r), e = mn(r, e), l) {
            case 0:
              t = il(null, t, r, e, n);
              break e;
            case 1:
              t = hd(null, t, r, e, n);
              break e;
            case 11:
              t = ld(null, t, r, e, n);
              break e;
            case 14:
              t = ud(null, t, r, mn(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), hd(e, t, r, l, n);
      case 3:
        e: {
          if (md(t), e === null) throw Error(o(387));
          r = t.pendingProps, u = t.memoizedState, l = u.element, bc(e, t), qr(t, r, null, n);
          var m = t.memoizedState;
          if (r = m.element, u.isDehydrated) if (u = { element: r, isDehydrated: !1, cache: m.cache, pendingSuspenseBoundaries: m.pendingSuspenseBoundaries, transitions: m.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            l = is(Error(o(423)), t), t = pd(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = is(Error(o(424)), t), t = pd(e, t, r, n, l);
            break e;
          } else for (Yt = Xn(t.stateNode.containerInfo.firstChild), Qt = t, st = !0, hn = null, n = Tc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return Pc(t), e === null && Ro(t), r = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, m = l.children, No(r, l) ? m = null : u !== null && No(r, u) && (t.flags |= 32), fd(e, t), Ot(e, t, m, n), t.child;
      case 6:
        return e === null && Ro(t), null;
      case 13:
        return vd(e, t, n);
      case 4:
        return Vo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = qi(t, null, r, n) : Ot(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), ld(e, t, r, l, n);
      case 7:
        return Ot(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, u = t.memoizedProps, m = l.value, qe(Jr, r._currentValue), r._currentValue = m, u !== null) if (fn(u.value, m)) {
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
                      var X = $.pending;
                      X === null ? E.next = E : (E.next = X.next, X.next = E), $.pending = E;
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
        return r = t.type, l = mn(r, t.pendingProps), l = mn(r.type, l), ud(e, t, r, l, n);
      case 15:
        return cd(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mn(r, l), la(e, t), t.tag = 1, Vt(r) ? (e = !0, Ur(t)) : e = !1, ts(t, n), td(t, r, l), el(t, r, l, n), sl(null, t, r, !0, e, n);
      case 19:
        return yd(e, t, n);
      case 22:
        return dd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Bd(e, t) {
    return Et(e, t);
  }
  function hp(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function an(e, t, n, r) {
    return new hp(e, t, n, r);
  }
  function Nl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function mp(e) {
    if (typeof e == "function") return Nl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === H) return 11;
      if (e === G) return 14;
    }
    return 2;
  }
  function li(e, t) {
    var n = e.alternate;
    return n === null ? (n = an(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ga(e, t, n, r, l, u) {
    var m = 2;
    if (r = e, typeof e == "function") Nl(e) && (m = 1);
    else if (typeof e == "string") m = 5;
    else e: switch (e) {
      case L:
        return bi(n.children, l, u, t);
      case O:
        m = 8, l |= 8;
        break;
      case ie:
        return e = an(12, n, t, l | 2), e.elementType = ie, e.lanes = u, e;
      case W:
        return e = an(13, n, t, l), e.elementType = W, e.lanes = u, e;
      case ce:
        return e = an(19, n, t, l), e.elementType = ce, e.lanes = u, e;
      case le:
        return ja(n, l, u, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case q:
            m = 10;
            break e;
          case xe:
            m = 9;
            break e;
          case H:
            m = 11;
            break e;
          case G:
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
  function bi(e, t, n, r) {
    return e = an(7, e, r, t), e.lanes = n, e;
  }
  function ja(e, t, n, r) {
    return e = an(22, e, r, t), e.elementType = le, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function El(e, t, n) {
    return e = an(6, e, null, t), e.lanes = n, e;
  }
  function Cl(e, t, n) {
    return t = an(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function pp(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Za(0), this.expirationTimes = Za(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Za(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Tl(e, t, n, r, l, u, m, g, E) {
    return e = new pp(e, t, n, g, E), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = an(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, zo(u), e;
  }
  function vp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: F, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Kd(e) {
    if (!e) return qn;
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
      if (Vt(n)) return kc(e, n, t);
    }
    return t;
  }
  function Ud(e, t, n, r, l, u, m, g, E) {
    return e = Tl(n, r, !0, e, l, u, m, g, E), e.context = Kd(null), n = e.current, r = $t(), l = ai(n), u = On(r, l), u.callback = t ?? null, ni(n, u, l), e.current.lanes = l, Ns(e, l, r), Ut(e, r), e;
  }
  function xa(e, t, n, r) {
    var l = t.current, u = $t(), m = ai(l);
    return n = Kd(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(u, m), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ni(l, t, m), e !== null && (kn(e, l, m, u), Zr(e, l, m)), m;
  }
  function wa(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Hd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ml(e, t) {
    Hd(e, t), (e = e.alternate) && Hd(e, t);
  }
  function kp() {
    return null;
  }
  var Gd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function bl(e) {
    this._internalRoot = e;
  }
  Sa.prototype.render = bl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    xa(e, t, null, null);
  }, Sa.prototype.unmount = bl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ci(function() {
        xa(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function Sa(e) {
    this._internalRoot = e;
  }
  Sa.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = bu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Qn.length && t !== 0 && t < Qn[n].priority; n++) ;
      Qn.splice(n, 0, e), n === 0 && Pu(e);
    }
  };
  function _l(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Na(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Wd() {
  }
  function yp(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var u = r;
        r = function() {
          var $ = wa(m);
          u.call($);
        };
      }
      var m = Ud(t, r, e, 0, null, !1, !1, "", Wd);
      return e._reactRootContainer = m, e[_n] = m.current, Is(e.nodeType === 8 ? e.parentNode : e), Ci(), m;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var g = r;
      r = function() {
        var $ = wa(E);
        g.call($);
      };
    }
    var E = Tl(e, 0, !1, null, null, !1, !1, "", Wd);
    return e._reactRootContainer = E, e[_n] = E.current, Is(e.nodeType === 8 ? e.parentNode : e), Ci(function() {
      xa(t, E, n, r);
    }), E;
  }
  function Ea(e, t, n, r, l) {
    var u = n._reactRootContainer;
    if (u) {
      var m = u;
      if (typeof l == "function") {
        var g = l;
        l = function() {
          var E = wa(m);
          g.call(E);
        };
      }
      xa(t, m, e, l);
    } else m = yp(n, t, e, l, r);
    return wa(m);
  }
  Tu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Ss(t.pendingLanes);
          n !== 0 && (qa(t, n | 1), Ut(t, ot()), (ze & 6) === 0 && (as = ot() + 500, ei()));
        }
        break;
      case 13:
        Ci(function() {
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
  }, Mu = function(e) {
    if (e.tag === 13) {
      var t = ai(e), n = Ln(e, t);
      if (n !== null) {
        var r = $t();
        kn(n, e, t, r);
      }
      Ml(e, t);
    }
  }, bu = function() {
    return We;
  }, _u = function(e, t) {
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
              var l = Br(r);
              if (!l) throw Error(o(90));
              se(r), Re(r, l);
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
  }, kr = xl, js = Ci;
  var gp = { usingClientEntryPoint: !1, Events: [Vs, Wi, Br, cn, Mn, xl] }, tr = { findFiberByHostInstance: yi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, jp = { bundleType: tr.bundleType, version: tr.version, rendererPackageName: tr.rendererPackageName, rendererConfig: tr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = jr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: tr.findFiberByHostInstance || kp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ca = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ca.isDisabled && Ca.supportsFiber) try {
      Je = Ca.inject(jp), jt = Ca;
    } catch {
    }
  }
  return Ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = gp, Ht.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_l(t)) throw Error(o(200));
    return vp(e, t, null, n);
  }, Ht.createRoot = function(e, t) {
    if (!_l(e)) throw Error(o(299));
    var n = !1, r = "", l = Gd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Tl(e, 1, !1, null, null, n, !1, r, l), e[_n] = t.current, Is(e.nodeType === 8 ? e.parentNode : e), new bl(t);
  }, Ht.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = jr(t), e = e === null ? null : e.stateNode, e;
  }, Ht.flushSync = function(e) {
    return Ci(e);
  }, Ht.hydrate = function(e, t, n) {
    if (!Na(t)) throw Error(o(200));
    return Ea(null, e, t, !0, n);
  }, Ht.hydrateRoot = function(e, t, n) {
    if (!_l(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, l = !1, u = "", m = Gd;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (m = n.onRecoverableError)), t = Ud(t, null, e, 1, n ?? null, l, !1, u, m), e[_n] = t.current, Is(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Sa(t);
  }, Ht.render = function(e, t, n) {
    if (!Na(t)) throw Error(o(200));
    return Ea(null, e, t, !1, n);
  }, Ht.unmountComponentAtNode = function(e) {
    if (!Na(e)) throw Error(o(40));
    return e._reactRootContainer ? (Ci(function() {
      Ea(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Ht.unstable_batchedUpdates = xl, Ht.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Na(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Ea(e, t, n, !1, r);
  }, Ht.version = "18.3.1-next-f1338f8080-20240426", Ht;
}
var tf;
function bp() {
  if (tf) return Rl.exports;
  tf = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (s) {
        console.error(s);
      }
  }
  return i(), Rl.exports = Mp(), Rl.exports;
}
var nf;
function _p() {
  if (nf) return Ta;
  nf = 1;
  var i = bp();
  return Ta.createRoot = i.createRoot, Ta.hydrateRoot = i.hydrateRoot, Ta;
}
var Ap = _p();
const Pp = (() => {
  const i = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], s = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], c = [64, 59, 55, 50, 45, 40], d = c.at(-1), f = { pentatonic: 15, "3nps": 17 }, p = 7, h = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], j = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], y = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], S = {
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
  }, T = 26, b = 72, N = 30, w = 54, I = 34, D = 11, U = (T + b) / 2, B = N + (c.length - 1) * I + 30, V = (K) => b + K * w, F = (K) => K === 0 ? U : V(K) - w / 2, L = (K) => N + K * I;
  function O(K, ne, Z) {
    const ke = s.indexOf(i[K][0]) + Number(Z.slice(-1)) - 1, z = ke % s.length, se = o[z] + 12 * Math.floor(ke / s.length), oe = K + ne - se;
    return s[z] + (oe < 0 ? "♭" : "♯").repeat(Math.abs(oe));
  }
  function ie(K) {
    return [...K.base, ...K.add].sort((ne, Z) => ne[0] - Z[0]);
  }
  function q(K, ne, Z) {
    const ke = ne + (Z ? 1 : 0), z = h[ke % h.length], se = Math.min(...z.map(([Re]) => Re)), oe = Math.max(...z.map(([, Re]) => Re));
    let Ne = (K - d % 12 + 12) % 12 - (Z ? 8 : 5) + 12 * Math.floor(ke / h.length);
    return se + Ne < 0 && (Ne += 12), oe + Ne > f.pentatonic && (Ne -= 12), {
      strings: z.map((Re) => Re.map((Xe) => Xe + Ne)),
      start: se + Ne,
      end: oe + Ne
    };
  }
  function xe(K, ne, Z) {
    const ke = Z[ne], z = (K + ke - d % 12 + 12) % 12, se = d + z - ke, oe = c.map((fe, Ee) => {
      const Ne = ne + (c.length - 1 - Ee) * 3;
      return [Ne, Ne + 1, Ne + 2].map((Re) => {
        const Xe = Math.floor(Re / Z.length), He = Z[Re % Z.length];
        return se + He + 12 * Xe - fe;
      });
    });
    return {
      strings: oe,
      start: Math.min(...oe.map((fe) => fe[0])),
      end: Math.max(...oe.map((fe) => fe.at(-1)))
    };
  }
  function H(K, ne) {
    const Z = [], ke = Math.ceil(-K.end / 12) * 12;
    for (let se = ke; K.start + se <= ne; se += 12) {
      const oe = K.strings.map((Ee) => Ee.map((Ne) => Ne + se).filter((Ne) => Ne >= 0 && Ne <= ne)), fe = oe.flat();
      Z.push({
        strings: oe,
        start: Math.min(...fe),
        end: Math.max(...fe),
        partial: K.start + se < 0 || K.end + se > ne
      });
    }
    const z = Z.filter((se) => !se.partial);
    return z.length ? z : Z;
  }
  function W(K) {
    return ie(K).length === p;
  }
  function ce(K, ne, Z) {
    const ke = W(ne);
    K.querySelector('[value="3nps"]').disabled = !ke, K.value = ke ? Z ?? "3nps" : "pentatonic";
  }
  function G(K, ne, Z, ke, z) {
    const se = ie(ne).map(([oe]) => oe);
    return ke.map((oe) => {
      const fe = oe - 1, Ee = Z === "3nps" ? xe(K, fe, se) : q(K, fe, ne.base === y), Ne = z === void 0 ? [Ee] : H(Ee, z);
      return { number: oe, positions: Ne };
    });
  }
  function ue(K, ne) {
    const Z = K.getBoundingClientRect(), ke = K.querySelectorAll(ne);
    let z = 1 / 0;
    ke.forEach((se) => {
      const oe = se.getBoundingClientRect();
      let fe = 0;
      oe.left < Z.left ? fe = oe.left - Z.left - 8 : oe.right > Z.right && (fe = oe.right - Z.right + 8), Math.abs(fe) < Math.abs(z) && (z = fe);
    }), Number.isFinite(z) && (K.scrollLeft += z);
  }
  function le(K, ne = !1) {
    const Z = K === "3nps" ? p : h.length;
    return Array.from({ length: Z }, (ke, z) => {
      const se = z + 1;
      return '<label class="box-toggle" data-box="' + se + '"><input type="checkbox" value="' + se + '"' + (ne && z === 0 ? " checked" : "") + "> Boksi " + se + "</label>";
    }).join("");
  }
  function Y(K, ne) {
    const Z = ie(ne), ke = new Map(Z.map(([se, oe]) => [se, O(K, se, oe)])), z = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return Z.flatMap(([se, oe]) => z.flatMap(({ suffix: fe, base: Ee }) => {
      const Ne = Ee.map(([Re]) => ke.get((se + Re) % 12));
      return Ne.every(Boolean) ? {
        root: (K + se) % 12,
        degree: Number(String(oe).replace(/\D/g, "")),
        name: Ne[0] + fe,
        notes: Ne,
        base: Ee,
        add: []
      } : [];
    }));
  }
  function de(K, ne) {
    const Z = K.base.map(([se]) => (K.root + se) % 12), ke = c.map((se) => {
      const oe = [];
      for (let fe = 0; fe <= ne; fe++) {
        const Ee = (se + fe) % 12;
        Z.includes(Ee) && oe.push({ fret: fe, pitch: Ee });
      }
      return oe;
    }), z = [];
    for (let se = 0; se <= ke.length - 3; se++)
      for (const oe of ke[se])
        for (const fe of ke[se + 1])
          if (oe.pitch !== fe.pitch)
            for (const Ee of ke[se + 2]) {
              if (Ee.pitch === oe.pitch || Ee.pitch === fe.pitch) continue;
              const Ne = [oe.fret, fe.fret, Ee.fret], Re = Math.min(...Ne), Xe = Math.max(...Ne);
              if (Xe - Re > 3) continue;
              const He = Array(c.length).fill(null);
              He.splice(se, 3, ...Ne), z.push({ strings: He, low: Re, high: Xe });
            }
    return z.sort((se, oe) => se.high - oe.high || se.low - oe.low);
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
  function x(K, ne) {
    const Z = te[K + ":" + ne];
    if (Z) return { frets: Z, barre: null };
    let ke = null;
    return C.forEach(({ string: z, openPC: se, shapes: oe }) => {
      const fe = oe[ne];
      if (!fe) return;
      let Ee = (K - se + 12) % 12;
      if (Ee + Math.min(...fe.filter((Xe) => Xe !== null)) < 0 && (Ee += 12), ke && ke.fret <= Ee) return;
      const Ne = fe.map((Xe) => Xe === null ? null : Ee + Xe), Re = Ee > 0 && fe.at(-1) === 0 ? { fret: Ee, from: z, to: fe.length - 1 } : null;
      ke = { fret: Ee, frets: Ne, barre: Re };
    }), ke && { frets: ke.frets, barre: ke.barre };
  }
  function re(K, { frets: ne, barre: Z }, ke) {
    const Ne = [...c].reverse(), Re = ne.filter((Ie) => Ie > 0), He = !Re.length || Math.max(...Re) <= 4 && (ne.includes(0) || Math.min(...Re) === 1) ? 1 : Math.min(...Re), et = (Ie) => 24 + Ie * 14, rt = (Ie) => 30 + (Ie - He) * 18 + 18 / 2, gt = 102;
    let Qe = '<svg class="chord-svg" viewBox="0 0 108 ' + (gt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ke + "-ote paksusta kielestä ohueen: " + ne.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      Qe += '<line class="' + (Ie === 0 && He === 1 ? "nut" : "fret") + '" x1="' + et(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + et(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return ne.forEach((Ie, Ze) => {
      Qe += '<line class="string" x1="' + et(Ze) + '" y1="30" x2="' + et(Ze) + '" y2="' + gt + '"/>';
    }), He > 1 && (Qe += '<text class="fret-label" x="15" y="' + (rt(He) + 4) + '">' + He + "</text>"), Z && (Qe += '<rect class="barre" x="' + (et(Z.from) - 6.5) + '" y="' + (rt(Z.fret) - 6.5) + '" width="' + ((Z.to - Z.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ne.forEach((Ie, Ze) => {
      if (Ie === null) {
        Qe += '<text class="marker" x="' + et(Ze) + '" y="22">×</text>';
        return;
      }
      const pt = (Ne[Ze] + Ie) % 12 === K;
      if (Ie === 0) {
        Qe += '<circle class="open' + (pt ? " root-open" : "") + '" cx="' + et(Ze) + '" cy="18" r="4.5"/>';
        return;
      }
      Z && Ie === Z.fret && Ze >= Z.from && Ze <= Z.to && !pt || (Qe += '<circle class="' + (pt ? "root" : "tone") + '" cx="' + et(Ze) + '" cy="' + rt(Ie) + '" r="6.5"/>');
    }), Qe + "</svg>";
  }
  function he(K, ne) {
    const Z = new URLSearchParams(location.search), ke = i.indexOf(Z.get("toonikka")), z = Z.get("asteikko");
    return {
      rootPC: ke === -1 ? K : ke,
      scaleId: Object.hasOwn(S, z) ? z : ne
    };
  }
  function Se(K, ne, Z) {
    return K + "?" + new URLSearchParams({ toonikka: i[ne], asteikko: Z });
  }
  function Q(K, ne, Z, {
    boxes: ke = [],
    onlyBoxNotes: z = !1,
    automatic: se = !0,
    focusDegree: oe = "",
    grip: fe = null,
    barre: Ee = null,
    label: Ne = i[K] + " " + ne.name,
    notes: Re = null,
    targets: Xe = !1,
    muteFret: He = null
  } = {}) {
    const et = V(Z), rt = et + 48, gt = rt + 28, Qe = N - 14, Ie = L(c.length - 1) + 14, Ze = Ie - Qe, pt = se ? 680 : Math.ceil(gt * 0.64), Zt = ke.flatMap((be) => be.positions), It = {};
    ne.base.forEach(([be, _e]) => It[(K + be) % 12] = { deg: _e, added: !1 }), ne.add.forEach(([be, _e]) => It[(K + be) % 12] = { deg: _e, added: !0 });
    const qt = c.map((be, _e) => !!fe && fe[_e] === null), Gt = !!fe && He !== null, Rt = j.filter((be, _e) => qt[_e]).reverse(), yn = Ne + ". " + Z + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Rt.length ? " Soittamatta jäävät kielet: " + Rt.join(", ") + "." : "");
    let Ce = '<svg viewBox="0 0 ' + gt + " " + B + '" style="min-width:' + pt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Xe ? "group" : "img") + '" aria-label="' + yn + '">';
    Ce += '<rect x="' + T + '" y="' + Qe + '" width="' + (b - T) + '" height="' + Ze + '" rx="6" fill="#2a2338"/>', Ce += '<rect x="' + b + '" y="' + Qe + '" width="' + (et - b) + '" height="' + Ze + '" fill="#231a12"/>', Ce += '<rect x="' + et + '" y="' + Qe + '" width="' + (gt - et - 4) + '" height="' + Ze + '" rx="8" fill="#32251e"/>';
    for (let be = 1; be <= Z; be++)
      Ce += '<line x1="' + V(be) + '" y1="' + Qe + '" x2="' + V(be) + '" y2="' + Ie + '" stroke="#6f5b47" stroke-width="2"/>';
    Ce += '<rect x="' + (b - 3) + '" y="' + Qe + '" width="6" height="' + Ze + '" rx="2" fill="#d8cbb6"/>', Ce += '<rect x="' + (rt - 11) + '" y="' + (Qe + 3) + '" width="22" height="' + (Ze - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', Ce += '<rect x="' + (rt - 4) + '" y="' + (Qe + 7) + '" width="3" height="' + (Ze - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const ln = (Qe + Ie) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((be) => be <= Z).forEach((be) => Ce += '<circle cx="' + F(be) + '" cy="' + ln + '" r="5.5" fill="#7a6550"/>');
    for (let be = 12; be <= Z; be += 12)
      Ce += '<circle cx="' + F(be) + '" cy="' + (ln - I) + '" r="5.5" fill="#7a6550"/>', Ce += '<circle cx="' + F(be) + '" cy="' + (ln + I) + '" r="5.5" fill="#7a6550"/>';
    Ce += '<text x="' + U + '" y="' + (B - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', Ce += '<text x="' + b + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', Ce += '<text x="' + rt + '" y="' + (B - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let be = 1; be <= Z; be++)
      Ce += '<text x="' + F(be) + '" y="' + (B - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + be + "</text>";
    if (ke.forEach(({ number: be, positions: _e }) => {
      _e.forEach((Le) => {
        const Ge = Le.partial ? "box-highlight box-partial" : "box-highlight";
        Ce += '<g class="' + Ge + '" data-box="' + be + '" aria-hidden="true">';
        const at = Le.strings.find((Nt) => Nt.length), un = (F(at[0]) + F(at.at(-1))) / 2;
        Ce += '<text class="box-number" x="' + un + '" y="12">' + be + "</text>", Le.strings.forEach((Nt, Lt) => {
          if (!Nt.length) return;
          const Tn = F(Nt[0]) - 16, cn = F(Nt.at(-1)) - F(Nt[0]) + 32;
          Ce += '<rect class="box-band" x="' + Tn + '" y="' + (L(Lt) - 14) + '" width="' + cn + '" height="28" rx="14"/>';
        }), Ce += "</g>";
      });
    }), c.forEach((be, _e) => {
      const Le = 1 + _e * 0.45, Ge = L(_e), at = qt[_e] && !Gt;
      at ? Ce += '<text class="muted-mark" x="' + U + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : qt[_e] && He === 0 || (Ce += '<line x1="' + (T + 4) + '" y1="' + Ge + '" x2="' + (b - 4) + '" y2="' + Ge + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Ce += "<g" + (at ? ' opacity=".35"' : "") + ">", Ce += '<line x1="' + b + '" y1="' + Ge + '" x2="' + (rt + 5) + '" y2="' + Ge + '" stroke="#b9b9c4" stroke-width="' + Le.toFixed(2) + '"/>', Ce += '<circle cx="' + (rt + 5) + '" cy="' + Ge + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', Ce += "</g>", Ce += '<text x="13" y="' + (Ge + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[_e] + "</text>";
    }), fe && Ee && Ee.fret >= 1 && Ee.fret <= Z) {
      const be = L(Ee.from), _e = L(Ee.to), Le = Math.min(be, _e) - 6, Ge = Math.max(be, _e) + 6;
      Ce += '<rect class="barre-indicator" x="' + (F(Ee.fret) - 7) + '" y="' + Le + '" width="14" height="' + (Ge - Le) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Xe && (Ce += '<g class="fret-targets">', c.forEach((be, _e) => {
      for (let Le = 0; Le <= Z; Le++) {
        const Ge = Le ? j[_e] + "-kieli, " + Le + ". nauha" : "vapaa " + j[_e] + "-kieli", at = Le ? w : b - T - 6;
        Ce += '<rect class="fret-target" role="button" tabindex="0" data-string="' + _e + '" data-fret="' + Le + '" data-midi="' + (be + Le) + '" aria-label="' + Ge + '" x="' + (F(Le) - at / 2) + '" y="' + (L(_e) - I / 2) + '" width="' + at + '" height="' + I + '" fill="transparent"/>';
      }
    }), Ce += "</g>"), (Re ?? []).forEach(({ string: be, fret: _e, label: Le, kind: Ge }) => {
      Ce += '<g class="octave-note octave-' + Ge + '">', Ce += '<circle cx="' + F(_e) + '" cy="' + L(be) + '" r="' + D + '"/>', Ce += '<text x="' + F(_e) + '" y="' + (L(be) + 3.5) + '" font-size="' + (Le.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Le + "</text>", Ce += "</g>";
    }), fe && (Ce += '<g class="grip-notes">'), (Re ? [] : c).forEach((be, _e) => {
      for (let Le = 0; Le <= Z; Le++) {
        const Ge = (be + Le) % 12;
        if (!(Ge in It) || fe && fe[_e] !== Le || z && !Zt.some(({ strings: cn }) => {
          const Mn = cn[_e];
          return Mn.length > 0 && Le >= Mn[0] && Le <= Mn.at(-1);
        })) continue;
        const at = It[Ge], un = at.deg === "1", Nt = at.added ? "#f0a13c" : un ? "#4b2fd6" : "#6d4aff", Lt = at.added ? "#1a1430" : "#fff";
        at.deg === oe && (Ce += '<circle class="focus-note" cx="' + F(Le) + '" cy="' + L(_e) + '" r="14.5"/>');
        const Tn = fe ? ' data-string="' + (_e + 1) + '" data-fret="' + Le + '" data-degree="' + at.deg + '"' : "";
        Ce += "<circle" + Tn + ' cx="' + F(Le) + '" cy="' + L(_e) + '" r="' + D + '" fill="' + Nt + '" stroke="' + (un ? "#fff" : "#1a1430") + '" stroke-width="' + (un ? 2.5 : 1) + '"/>', Ce += '<text x="' + F(Le) + '" y="' + (L(_e) + 3.5) + '" font-size="' + (at.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Lt + '" text-anchor="middle">' + at.deg + "</text>";
      }
    }), fe && (Ce += "</g>"), Gt && qt.forEach((be, _e) => {
      if (!be) return;
      const Le = F(He), Ge = L(_e);
      Ce += '<g class="muted-mark grip-mute" data-string="' + (_e + 1) + '" data-fret="' + He + '">', Ce += '<circle cx="' + Le + '" cy="' + Ge + '" r="9" fill="' + (He === 0 ? "#2a2338" : "#231a12") + '"/>', Ce += '<text x="' + Le + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Ce += "</g>";
    }), Ce += "</svg>", Ce;
  }
  return {
    CHROM: i,
    OPEN_PITCHES: c,
    PENT_MAJ: y,
    SCALES: S,
    noteName: O,
    scaleNotes: ie,
    scaleTriads: Y,
    triadGrips: de,
    chordGrip: x,
    renderChordDiagram: re,
    selectionFromURL: he,
    selectionHref: Se,
    renderBoard: Q,
    BOX_FRETS: f,
    supportsThreeNoteBoxes: W,
    syncBoxSystem: ce,
    fingeringBoxes: G,
    boxOptions: le,
    revealPositions: ue
  };
})();
globalThis.MusicMapFretboard = Pp;
function $l(i) {
  return 440 * Math.pow(2, (i - 69) / 12);
}
function Rp(i) {
  return 69 + 12 * Math.log2(i / 440);
}
function Lp(i) {
  const s = Rp(i), o = Math.round(s), c = (s - o) * 100;
  return { midi: o, cents: c };
}
const De = globalThis.MusicMapFretboard, Ve = (i) => (i % 12 + 12) % 12, Op = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], $p = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Pe = (i, s = !1, o = !1) => (s ? $p : Op)[Ve(i)] + (o ? Math.floor(i / 12) - 1 : ""), di = (i) => De.CHROM[Ve(i)], or = (i, s, o) => De.noteName(Ve(i), s, o);
function Fp(i, s) {
  const o = Math.floor(i / 12) - 1;
  return s[0] === "B" && Ve(i) < 2 ? o - 1 : s[0] === "C" && Ve(i) > 9 ? o + 1 : o;
}
const Xt = ["ohut E", "B", "G", "D", "A", "paksu E"], vu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Gf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], Ip = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Li = (i) => i === 0 ? "vapaa kieli" : `${i}. nauha`, Fe = (i, s) => ({ string: i, fret: s, midi: De.OPEN_PITCHES[i] + s });
function ys(i, s, o) {
  return [...i].sort((c, d) => c - d).flatMap((c) => Array.from({ length: Math.max(0, o - s + 1) }, (d, f) => Fe(c, s + f)));
}
const Ue = (i) => `${i.string}:${i.fret}`, Ri = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Wf = (i, s) => s === "maj" ? `${di(i)}-duurisointu` : s === "min" ? `${di(i)}-mollisointu` : `${di(i)}7-sointu`, lr = [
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
], sf = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Qf(i, s) {
  const o = sf[s] ?? sf.E, c = Ve(i - o.root);
  return o.frets.flatMap((d, f) => d === null ? [] : [Fe(f, d + c)]);
}
const Jl = "writes", Yf = "writeRevision", Jf = "writeId", fi = 2e3, Dp = 5e3, ku = 2e3;
let _i;
function hr() {
  if (_i) return _i;
  const i = new Promise((s, o) => {
    let c = !0;
    const d = () => {
      c = !1, clearTimeout(p);
    }, f = (k) => {
      d(), o(new Error(k));
    }, p = setTimeout(() => f("Selaintietokanta ei vastannut."), fi), h = () => f("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      k.onupgradeneeded = (j) => {
        c ? j.oldVersion === 0 && k.result.createObjectStore(Jl) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const j = k.result;
        if (!c) {
          j.close();
          return;
        }
        d(), j.onversionchange = j.onclose = () => {
          j.close(), _i === i && (_i = void 0);
        }, s(j);
      }, k.onerror = k.onblocked = h;
    } catch {
      h();
    }
  });
  return _i = i, i.catch(() => {
    _i === i && (_i = void 0);
  }), i;
}
const zp = new Uint32Array([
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
function zn(i) {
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
    let k = f[0], j = f[1], v = f[2], y = f[3], S = f[4], T = f[5], b = f[6], N = f[7];
    for (let w = 0; w < 64; w++) {
      const I = N + ((S >>> 6 | S << 26) ^ (S >>> 11 | S << 21) ^ (S >>> 25 | S << 7)) + (S & T ^ ~S & b) + zp[w] + p[w] | 0, D = ((k >>> 2 | k << 30) ^ (k >>> 13 | k << 19) ^ (k >>> 22 | k << 10)) + (k & j ^ k & v ^ j & v) | 0;
      N = b, b = T, T = S, S = y + I | 0, y = v, v = j, j = k, k = I + D | 0;
    }
    f[0] += k, f[1] += j, f[2] += v, f[3] += y, f[4] += S, f[5] += T, f[6] += b, f[7] += N;
  }
  return Array.from(f, (h) => h.toString(16).padStart(8, "0")).join("");
}
function ds(i) {
  try {
    const s = JSON.parse(i ?? "null"), o = s?.[Yf];
    return {
      version: s?.version,
      id: s?.[Jf],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function Vp(i, s, o) {
  return s === void 0 ? i : { ...i, [Yf]: s, [Jf]: o };
}
function Bp(i) {
  return i ? "revision" in i ? { last: { ...i, version: ds(i.raw ?? null).version } } : i : {};
}
function Pa(i, s) {
  return i.revision === s.revision && i.id === s.id;
}
class Xf extends Error {
}
function Cn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Ua(i, s, o, c) {
  return new Promise((d, f) => {
    const p = o - Date.now();
    if (p <= 0) {
      f(Cn());
      return;
    }
    const h = i.transaction(Jl, "readwrite", { durability: "strict" });
    let k = !0, j;
    const v = () => {
      k = !1, clearTimeout(S);
    }, y = (T) => {
      if (k) {
        v();
        try {
          h.abort();
        } catch {
        }
        f(T);
      }
    }, S = setTimeout(() => y(Cn()), p);
    h.oncomplete = () => {
      k && (v(), d(j));
    }, h.onabort = () => {
      k && (v(), f(h.error ?? Cn()));
    };
    try {
      const T = h.objectStore(Jl), b = T.get(s);
      b.onsuccess = () => {
        if (k) {
          if (Date.now() >= o) {
            y(Cn());
            return;
          }
          try {
            j = c(Bp(b.result), T);
          } catch (N) {
            y(N);
          }
        }
      };
    } catch (T) {
      y(T);
    }
  });
}
function yu(i, s) {
  if (i === null) return "tyhja";
  let o;
  try {
    o = JSON.parse(i);
  } catch {
    return "rikkinainen";
  }
  return !o || typeof o != "object" || Array.isArray(o) ? "rikkinainen" : s ? s.includes(o.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function Kp(i, s) {
  const o = new Set((i.known ?? []).map((d) => d.digest)), c = i.confirmed?.predecessor;
  return c && o.add(c), s !== void 0 && o.add(zn(s)), o;
}
function Xl(i, s, o, c, d) {
  if (o === s) return { kind: "ajantasainen" };
  if (o === null) return { kind: "puuttuu" };
  const f = zn(o);
  if (Kp(i, d).has(f)) return { kind: "vanhempi", digest: f };
  const p = i.kept?.find((k) => k.digest === f);
  if (p) return { kind: p.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: f };
  const h = yu(o, c);
  return { kind: h === "tunnettu" ? "eriava" : h === "tyhja" ? "puuttuu" : h, digest: f };
}
const Zl = (i) => i === "eriava" || i === "tuntematon" || i === "rikkinainen";
function Ra(i, s, o, c, d) {
  const f = i ?? [];
  return f.some((p) => p.digest === o) ? f : [...f, { digest: o, raw: s, reason: c, at: Date.now(), revision: d }].slice(-3);
}
function Fl(i, ...s) {
  let o = i ?? [];
  for (const c of s)
    c && !o.some((d) => d.digest === c.digest) && (o = [...o, c]);
  return o.slice(-16);
}
function ql(i, s, o, c) {
  const d = {
    raw: o,
    mirrored: s === "ajantasainen",
    mirror: s,
    kept: (i.kept ?? []).map(({ digest: f, reason: p, at: h, raw: k }) => ({ digest: f, reason: p, at: h, bytes: k.length }))
  };
  return i.ambiguous && (d.ambiguous = i.ambiguous), c && (d.unknown = c), d;
}
function Pi(i) {
  const s = {};
  for (const [o, c] of Object.entries(i))
    c !== void 0 && !(Array.isArray(c) && !c.length) && (s[o] = c);
  return s;
}
function Zf(i, s, o) {
  const c = ds(s), d = i.intent;
  let f = i.ambiguous;
  const p = Math.max(i.last?.revision ?? 0, d?.revision ?? 0, c.revision ?? 0), h = Date.now() - o >= ku;
  if (d && Pa(d, c)) return { raw: s, floor: p, ambiguous: f };
  if (d) {
    if (!h) return { raw: s, floor: p, ambiguous: f, wait: !0 };
    f = { kind: "aie", revision: d.revision, id: d.id, mirror: s === null ? null : zn(s), at: Date.now() };
  }
  const k = i.last;
  return !k || Pa(k, c) ? { raw: s, floor: p, ambiguous: f } : k.raw !== void 0 && Pa(k, ds(k.raw)) ? { raw: k.raw, floor: p, ambiguous: f, predecessor: k.predecessor, authoritative: !0 } : h ? (f ??= { kind: "kuittaus", revision: k.revision, id: k.id, mirror: s === null ? null : zn(s), at: Date.now() }, { raw: s, floor: p, ambiguous: f }) : { raw: s, floor: p, ambiguous: f, wait: !0 };
}
const Ha = /* @__PURE__ */ Symbol("näkyvyysraja");
function qf(i, s) {
  try {
    return i.getItem(s);
  } catch {
    return;
  }
}
function eh(i, s, o, c = i.ambiguous) {
  return zn(JSON.stringify([
    i.confirmed?.revision,
    i.confirmed?.id,
    s,
    o,
    i.last,
    i.intent,
    i.kept,
    c && [c.kind, c.revision, c.id, c.mirror]
  ]));
}
function Up(i, s, o, c, d, f, p, h) {
  const k = qf(c, o);
  if (h.forget && k === void 0) throw Cn();
  const j = i.confirmed;
  let { kept: v, known: y, ambiguous: S } = i, T, b;
  if (j) {
    if (T = j.raw, b = j.revision, k !== void 0) {
      const U = Xl(i, j.raw, k, h.versions);
      Zl(U.kind) && (v = Ra(v, k, U.digest, U.kind, j.revision));
    }
    y = Fl(
      y,
      { revision: j.revision, digest: j.digest ?? zn(j.raw) },
      j.predecessor ? { revision: 0, digest: j.predecessor } : void 0
    );
  } else {
    if (k === void 0) throw Cn();
    const U = Zf(i, k, p);
    if (U.wait) return Ha;
    if ({ raw: T, floor: b, ambiguous: S } = U, U.authoritative) {
      const B = Xl(i, T, k, h.versions, U.predecessor);
      Zl(B.kind) && (v = Ra(v, k, B.digest, B.kind, b));
    }
  }
  if (h.reset && (k === void 0 || eh(i, T, k, S) !== h.reset.snapshot))
    throw new Xf();
  const N = T === null ? null : (h.reset ? void 0 : j?.digest) ?? zn(T);
  !j && N && (y = Fl(y, { revision: ds(T).revision ?? 0, digest: N }));
  const w = yu(T, h.versions);
  if (h.replace !== void 0 ? h.replace !== N : w === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const I = Math.max(b, ds(T).revision ?? 0, S?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(I)) throw Cn();
  const D = d(T, I, f);
  if (D === void 0) {
    const U = Pi(j ? { ...i, kept: v, known: i.known } : { ...i, intent: S && i.intent ? void 0 : i.intent, ambiguous: S, kept: v });
    return JSON.stringify(U) !== JSON.stringify(Pi(i)) && s.put(U, o), { raw: T };
  }
  if (!Pa({ revision: I, id: f }, ds(D))) throw Cn();
  if (T !== null && (w === "tuntematon" || w === "rikkinainen") && (v = Ra(v, T, N, w, b)), h.forget) {
    const U = [...i.kept ?? [], ...v ?? []].filter((B) => B.reason !== "tuntematon");
    y = Fl(y, ...U.map((B) => ({ revision: 0, digest: B.digest }))), v = void 0, S = void 0;
  }
  return s.put(Pi({
    confirmed: { revision: I, id: f, raw: D, predecessor: N, mirrored: !1, digest: zn(D) },
    known: y,
    kept: v,
    ambiguous: S
  }), o), { raw: D };
}
const th = /* @__PURE__ */ Symbol("julkaise uudelleen");
function Hp(i, s, o, c, d, f) {
  const p = i.confirmed, h = qf(c, o), k = (y, S, T, b, N) => {
    const w = ql(y, S, T, N);
    return d.observeReset && (w.resetSnapshot = eh(y, T, b)), w;
  };
  if (!p) {
    if (h === void 0) throw Cn();
    const y = Zf(i, h, f), T = yu(y.raw, d.versions) === "tuntematon" && y.raw !== null ? { digest: zn(y.raw), where: "tallenne" } : void 0;
    return y.wait && d.observeReset ? Ha : k(
      { ...i, ambiguous: y.wait ? i.ambiguous : y.ambiguous },
      y.raw === h ? "ajantasainen" : "odottaa",
      y.raw,
      h,
      T
    );
  }
  if (h === void 0) return ql(i, "lukuvirhe", p.raw);
  const j = Xl(i, p.raw, h, d.versions);
  if (Zl(j.kind) && !i.kept?.some((y) => y.digest === j.digest))
    return s.put(Pi({ ...i, kept: Ra(i.kept, h, j.digest, j.kind, p.revision) }), o), th;
  if (j.kind === "tuntematon" && d.replace !== j.digest)
    return k(i, "tuntematon", p.raw, h, { digest: j.digest, where: "peili" });
  if (j.kind !== "ajantasainen")
    try {
      c.setItem(o, p.raw);
    } catch {
      return k(i, "odottaa", p.raw, h);
    }
  const v = p.mirrored ? i : { ...i, confirmed: { ...p, mirrored: !0 } };
  return v !== i && s.put(Pi(v), o), k(v, "ajantasainen", p.raw, p.raw);
}
async function Ga(i, s, o, c, d = {}) {
  const f = Date.now();
  for (let p = 0; p < 3; ) {
    const h = await Ua(i, s, c, (k, j) => Hp(k, j, s, o, d, f));
    if (h === Ha)
      c = Math.max(c, f + ku + fi), await nh(25);
    else if (h === th) p++;
    else return h;
  }
  throw Cn();
}
const nh = (i) => new Promise((s) => setTimeout(s, i));
function Gp(i, s, o, c = {}) {
  return mr(i, async () => {
    const d = await hr();
    return Ga(d, i, s, Date.now() + fi, { versions: c.versions, observeReset: c.observeReset });
  }, o);
}
function Wp(i, s, o, c, d = {}) {
  return mr(i, async () => {
    const f = await hr(), p = Date.now();
    let h = p + fi;
    const k = d.reset?.id ?? crypto.randomUUID();
    let j;
    for (; !j; ) {
      const v = await Ua(
        f,
        i,
        h,
        (y, S) => Up(y, S, i, s, o, k, p, d)
      );
      v !== Ha ? j = v : (h = Math.max(h, p + ku + fi), await nh(25));
    }
    try {
      return await Ga(f, i, s, Math.max(h, Date.now() + 500), d);
    } catch {
      return { ...ql({}, "odottaa", j.raw), unread: !0 };
    }
  }, c);
}
function Qp(i, s) {
  return mr(i, async () => {
    const o = await hr();
    return Ua(o, i, Date.now() + fi, (c) => ({ copies: c.kept ?? [], ambiguous: c.ambiguous }));
  }, s);
}
function Yp(i) {
  const s = { digests: i.kept.filter((o) => o.reason !== "tuntematon").map((o) => o.digest) };
  if (i.ambiguous) {
    const { kind: o, revision: c, id: d } = i.ambiguous;
    s.ambiguous = { kind: o, revision: c, id: d };
  }
  return s;
}
const Jp = (i, s) => i.kind === s.kind && i.revision === s.revision && i.id === s.id;
function Xp(i, s, o, c, d = {}) {
  return mr(i, async () => {
    const f = await hr(), p = Date.now() + fi, h = new Set(o.digests);
    return await Ua(f, i, p, (k, j) => {
      const v = k.kept?.filter((S) => !h.has(S.digest)), y = k.ambiguous && o.ambiguous && Jp(k.ambiguous, o.ambiguous) ? void 0 : k.ambiguous;
      (v?.length !== k.kept?.length || y !== k.ambiguous) && j.put(Pi({ ...k, kept: v, ambiguous: y }), i);
    }), Ga(f, i, s, p, { versions: d.versions, observeReset: d.observeReset });
  }, c);
}
function Zp(i, s, o, c, d = {}) {
  return mr(i, async () => {
    const f = await hr();
    return Ga(f, i, s, Date.now() + fi, { versions: d.versions, observeReset: d.observeReset, replace: o });
  }, c);
}
async function mr(i, s, o) {
  if (!o) return s();
  const c = new AbortController();
  let d = !1, f;
  try {
    return await new Promise((p, h) => {
      f = setTimeout(() => {
        h(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), c.abort();
      }, Dp), o.request(i, { signal: c.signal }, () => {
        if (!c.signal.aborted)
          return d = !0, clearTimeout(f), s().then(p, h);
      }).catch(h);
    });
  } catch (p) {
    if (clearTimeout(f), d || c.signal.aborted) throw p;
    return s();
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
}, Wa = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, ci = (i, s, o, c) => typeof i == "number" && Number.isFinite(i) ? Math.max(s, Math.min(o, i)) : c, Nn = (i, s, o) => s.includes(i) ? i : o;
function ur(i) {
  const s = { ...La };
  s.mode = Nn(i.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], s.mode), s.strings = Array.isArray(i.strings) ? [...new Set(i.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, c) => o - c) : s.strings, s.strings.length || (s.strings = [...La.strings]), s.min = Math.round(ci(i.min, 0, 24, s.min)), s.max = Math.round(ci(i.max, s.min, 24, Math.max(s.min, s.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof i[o] == "boolean" && (s[o] = i[o]);
  return s.check = Nn(i.check, ["class", "pitch"], s.check), s.input = Nn(i.input, ["mic", "board"], s.input), s.rounds = [0, 10, 20].includes(i.rounds) ? i.rounds : s.rounds, s.root = Math.round(ci(i.root, 0, 11, s.root)), s.scale = typeof i.scale == "string" && Object.hasOwn(De.SCALES, i.scale) ? i.scale : s.scale, s.box = Math.round(ci(i.box, 0, 5, s.box)), s.order = Nn(i.order, ["random", "up", "down"], s.order), s.chord = Nn(i.chord, ["maj", "min", "dom7"], s.chord), s.chordTone = Nn(i.chordTone, ["build", "random", "1", "3", "5", "7"], s.chordTone), s.chord !== "dom7" && s.chordTone === "7" && (s.chordTone = "build"), s.shape = Nn(i.shape, ["C", "A", "G", "E", "D"], s.shape), s.intervals = Array.isArray(i.intervals) ? [...new Set(i.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, c) => o - c) : s.intervals, s.intervals.length || (s.intervals = [...La.intervals]), s.direction = Nn(i.direction, ["up", "down", "both"], s.direction), s.hints = Nn(i.hints, ["off", "always", "fade"], s.hints), s.activity = Nn(i.activity, ["play", "degree"], s.activity), s.minRms = ci(i.minRms, 1e-3, 0.15, s.minRms), s.clarity = ci(i.clarity, 0.85, 0.99, s.clarity), s.stability = ci(i.stability, 120, 800, s.stability), s.cents = ci(i.cents, 10, 45, s.cents), s.device = typeof i.device == "string" ? i.device.slice(0, 256) : "", s;
}
function rf(i, s) {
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
  return ur(c);
}
function qp(i) {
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
const Oi = (i) => i.mode === "ear-note" ? "note" : ["scale", "chord"].includes(i.mode) && i.activity === "degree" ? "degree" : i.input, Dn = (i) => i.mode === "scale" && i.order !== "random", ih = (i) => ["note", "degree"].includes(Oi(i)) ? "class" : Dn(i) ? "pitch" : i.check, Ma = (i) => Oi(i) === "mic", In = "musiikin-kartta:harjoittelu", gu = 3, sh = [1, 2, gu], ba = { versions: sh, observeReset: !0 }, Oa = () => ({ version: gu, settings: { ...La }, stats: {}, recent: [], sessions: [] }), rh = (i) => `${i.input}:${i.check}:${i.hint ? "guided" : "solo"}:${i.item}`, on = (i) => typeof i == "number" && Number.isFinite(i) && i >= 0;
function ev(i) {
  return !!i && ["attempts", "correct", "totalMs", "lastSeen"].every((s) => on(i[s])) && i.correct <= i.attempts && (i.errors === void 0 || on(i.errors)) && (i.ema === void 0 || on(i.ema) && i.ema <= 1) && (i.emaMs === void 0 || on(i.emaMs));
}
function tv(i) {
  return !!i && typeof i.id == "string" && on(i.count) && on(i.first) && i.first <= i.count && on(i.ms) && on(i.at) && (i.solo === void 0 || on(i.solo) && i.solo <= i.count) && (i.soloFirst === void 0 || on(i.soloFirst) && i.soloFirst <= (i.solo ?? i.count));
}
function Il(i) {
  if (!i) return Oa();
  const s = JSON.parse(i);
  if (!s || ![1, 2, 3].includes(s.version) || !s.stats || typeof s.stats != "object" || Array.isArray(s.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(s.stats).some((p) => !ev(p))) throw new Error("Virheellisiä tilastoja");
  if (s.recent !== void 0 && (!Array.isArray(s.recent) || s.recent.some((p) => !p || typeof p.id != "string" || !on(p.ms)))) throw new Error("Virheellisiä tuloksia");
  if (s.sessions !== void 0 && (!Array.isArray(s.sessions) || s.sessions.some((p) => !tv(p)))) throw new Error("Virheellisiä kierroksia");
  const o = s.version < 3, c = ur(s.settings ?? {}), d = o && s.settings?.hints !== "always" && s.settings?.hints !== "off";
  d && (c.hints = "off");
  const f = {
    version: gu,
    settings: c,
    stats: Object.fromEntries(Object.entries(s.stats).map(([p, h]) => [p, { ...h, errors: h.errors ?? 0 }])),
    recent: (s.recent ?? []).slice(-500),
    sessions: (s.sessions ?? []).slice(-200)
  };
  return (d || s.notice === "hints-default") && (f.notice = "hints-default"), on(s.replacedAt) && (f.replacedAt = s.replacedAt), f;
}
const af = 2500, nv = 8e3, of = 0.3, cr = (i) => i.ema ?? i.correct / i.attempts, dr = (i) => i.emaMs ?? i.totalMs / i.attempts;
function ju(i) {
  if (!i?.attempts) return null;
  const s = Math.max(0, Math.min(1, 1 - (dr(i) - af) / (nv - af)));
  return cr(i) * 0.65 + s * 0.35;
}
function iv(i) {
  return !i || i.attempts < 3 ? 3 : 0.25 + (1 - ju(i)) * 3;
}
class lf {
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
  data = Oa();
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
    this.listeners.forEach((s) => s());
  }
  warn() {
    this.evidenceRead = !1, this.resetSnapshot = void 0, this.warning = "Selaintallennusta ei voitu vahvistaa. Auki olevan kierroksen vahvistamattomat vastaukset voi ladata erikseen.";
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
    this.evidence = s.unread ? { ...this.evidence, mirror: o } : { mirror: o, kept: c, ambiguous: d, unknown: f }, this.evidenceRead = !s.unread, this.resetSnapshot = s.resetSnapshot, this.stored = s.raw;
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
      return this.applyResult(await Gp(In, this.storage, this.locks, ba)), !0;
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
    const { copies: s, ambiguous: o } = await Qp(In, this.locks);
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
    return this.evidenceAction((o) => Xp(In, o, s, this.locks, ba));
  }
  /** Erikseen vahvistettu korvaus: tuntematon yhteensopivuuskopio korvataan vahvistetulla sisällöllä. */
  replaceUnknownMirror() {
    const s = this.evidence.unknown?.where === "peili" ? this.evidence.unknown.digest : void 0;
    return s ? this.evidenceAction((o) => Zp(In, o, s, this.locks, ba)) : Promise.resolve();
  }
  /** Erikseen vahvistettu korvaus: tuntematon tallenne korvataan tyhjillä tuloksilla. Alkuperäinen jää talteen. */
  replaceUnknownStored() {
    const s = this.evidence.unknown?.where === "tallenne" ? this.evidence.unknown.digest : void 0;
    if (!s) return Promise.resolve();
    const o = Date.now();
    return this.edit((c) => ({ ...Oa(), settings: c.settings, replacedAt: o }), void 0, !0, { replace: s });
  }
  retryStorage() {
    return this.queue = this.queue.then(async () => {
      await this.recover(), this.notify();
    }), this.queue;
  }
  edit(s, o, c = !1, d = {}, f) {
    const p = (j) => {
      const v = o && this.pending.get(o);
      v && (v.failed = !0), this.warn(), f?.(j);
    }, h = (j, v, y) => {
      let S;
      try {
        S = Il(j);
      } catch (b) {
        if (!c) throw b;
        let N;
        try {
          N = JSON.parse(j ?? "null")?.version;
        } catch {
        }
        if (N !== void 0 && !sh.includes(N) && d.replace === void 0) throw b;
        S = this.data;
      }
      const T = s(S);
      return T && JSON.stringify(Vp(T, v, y));
    };
    if (!this.ordered || !this.storage) {
      try {
        const j = h(this.storage?.getItem(In) ?? this.cached);
        j !== void 0 && this.storage ? (this.storage.setItem(In, j), this.show(j)) : j !== void 0 && typeof window > "u" ? this.show(j) : !this.storage && typeof window < "u" && p(), o && (this.storage || typeof window > "u") && this.pending.delete(o);
      } catch (j) {
        p(j);
      }
      this.notify();
      return;
    }
    const k = this.storage;
    return this.queue = this.queue.then(async () => {
      await this.ready;
      try {
        this.applyResult(await Wp(In, k, h, this.locks, { ...ba, ...d })), o && this.pending.delete(o);
      } catch (j) {
        p(j);
      }
      this.notify();
    }), this.queue;
  }
  settings(s, o = this.data.settings) {
    const c = Object.keys(s).filter((f) => JSON.stringify(s[f]) !== JSON.stringify(o[f])), d = Object.fromEntries(c.map((f) => [f, s[f]]));
    return this.edit((f) => ({ ...f, settings: ur({ ...f.settings, ...d }) }));
  }
  dismissNotice() {
    return this.edit((s) => (delete s.notice, s));
  }
  record(s, o) {
    return this.pending.set(s.id, { result: s, failed: !1 }), this.notify(), this.edit((c) => {
      if (s.at <= (c.replacedAt ?? -1) || c.recent.some((k) => k.id === s.id)) return;
      const d = rh(s), f = c.stats[d] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, p = Number(s.first), h = {
        attempts: f.attempts + 1,
        correct: f.correct + p,
        errors: f.errors + s.errors,
        totalMs: f.totalMs + s.ms,
        lastSeen: s.at,
        ema: f.attempts ? cr(f) + of * (p - cr(f)) : p,
        emaMs: f.attempts ? dr(f) + of * (s.ms - dr(f)) : s.ms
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
  async clearProgress(s) {
    if (this.ordered && !s)
      return await this.retryStorage(), "muuttunut";
    const o = s ? { snapshot: s, id: crypto.randomUUID() } : void 0, c = Date.now();
    let d = !1, f = !1;
    await this.edit(
      (j) => ({ ...Oa(), settings: j.settings, replacedAt: c }),
      void 0,
      !0,
      { forget: !0, reset: o },
      (j) => {
        d = !0, f = j instanceof Xf;
      }
    );
    const p = () => this.evidence.mirror === "odottaa" || this.evidence.mirror === "lukuvirhe", h = () => {
      try {
        return JSON.parse(this.stored ?? "null")?.writeId === o?.id;
      } catch {
        return !1;
      }
    };
    if (!d)
      return o && !h() ? "poistettu-tila-muuttui" : this.ordered && p() ? "peili-odottaa" : "poistettu";
    if (!this.ordered || !this.storage) return "ei-poistettu";
    let k = !1;
    return this.queue = this.queue.then(async () => {
      k = await this.recovered(), this.notify();
    }), await this.queue, f ? "muuttunut" : k ? h() ? p() ? "peili-odottaa" : "poistettu" : "ei-poistettu" : "epavarma";
  }
}
const sv = 4e3, uf = 12, rv = 1500;
function av(i, s) {
  const o = i.left + i.stickyLeft, c = i.right;
  let d = 0;
  if (s.left < o ? d = s.left - o - uf : s.right > c && (d = s.right - c + uf), d === 0) return null;
  const f = Math.max(0, Math.min(i.maxScroll, i.scrollLeft + d));
  return Math.abs(f - i.scrollLeft) < 1 ? null : f;
}
function ov(i, s) {
  return s.right <= i.left + i.stickyLeft || s.left >= i.right;
}
function ah(i, s, o, { stickySelector: c, enabled: d = !0, playback: f } = {}) {
  const p = _.useRef(0), h = _.useRef(!1), k = _.useRef(""), j = _.useRef(0), v = _.useRef(f);
  _.useEffect(() => {
    const y = i.current;
    if (!y || !d) return;
    const S = () => {
      p.current = Date.now() + sv;
    }, T = () => {
      h.current = !0, S();
    }, b = () => {
      h.current && (h.current = !1, S());
    }, N = (w) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(w.key) && S();
    };
    return y.addEventListener("pointerdown", T, { passive: !0 }), y.addEventListener("touchstart", T, { passive: !0 }), y.addEventListener("wheel", S, { passive: !0 }), y.addEventListener("keydown", N), window.addEventListener("pointerup", b, { passive: !0 }), window.addEventListener("pointercancel", b, { passive: !0 }), window.addEventListener("touchend", b, { passive: !0 }), window.addEventListener("touchcancel", b, { passive: !0 }), () => {
      y.removeEventListener("pointerdown", T), y.removeEventListener("touchstart", T), y.removeEventListener("wheel", S), y.removeEventListener("keydown", N), window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), window.removeEventListener("touchend", b), window.removeEventListener("touchcancel", b);
    };
  }, [i, d]), _.useLayoutEffect(() => {
    const y = f !== void 0 && !!f && f !== v.current;
    v.current = f, y && !h.current && (p.current = 0);
  }, [f]), _.useLayoutEffect(() => {
    f === void 0 && k.current === "" && o !== "" && Date.now() - j.current > rv && !h.current && (p.current = 0), k.current !== "" && o === "" && (j.current = Date.now()), k.current = o;
    const y = i.current;
    if (!y || !d || !o || h.current || Date.now() < p.current) return;
    const S = y.querySelector(s);
    if (!S) return;
    const T = y.getBoundingClientRect(), b = S.getBoundingClientRect(), N = c ? y.querySelector(c) : null, w = N && getComputedStyle(N).position === "sticky" ? N.getBoundingClientRect().width : 0, I = {
      left: T.left,
      right: T.left + y.clientWidth,
      scrollLeft: y.scrollLeft,
      maxScroll: y.scrollWidth - y.clientWidth,
      stickyLeft: w
    }, D = av(I, b);
    if (D === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || ov(I, b);
    typeof y.scrollTo == "function" ? y.scrollTo({ left: D, behavior: B ? "auto" : "smooth" }) : y.scrollLeft = D;
  }, [i, s, o, c, d, f]);
}
const lv = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), uv = ["e", "B", "G", "D", "A", "E"];
function oh({ string: i }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      i + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: uv[i] })
    ] }),
    i === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : i === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const lh = (i) => ({ "--string-thickness": 1.25 + i * 0.45 + "px" }), cv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function uh({ min: i, max: s }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: s - i + 1 }, (o, c) => {
      const d = i + c;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : lv.has(d) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function hi({ area: i, marks: s = [], mutedStrings: o = [], disabled: c = !1, onAnswer: d, caption: f = "Otelauta", follow: p = "hints", playback: h }) {
  const k = { "--cols": i.max - i.min + 1 }, { strings: j, min: v, max: y } = i, [S, T] = _.useState({ string: Math.min(...j), fret: v }), b = _.useRef(null), N = new Map(s.map((V) => [Ue(V), V])), w = s.map((V) => `${Ue(V)}${V.kind}`).join(",");
  _.useEffect(() => {
    if (p !== "hints") return;
    const V = b.current, F = V?.querySelector(".target, .anchor");
    V && F && (V.scrollLeft += F.getBoundingClientRect().left - V.getBoundingClientRect().left - V.clientWidth / 2 + F.clientWidth / 2);
  }, [w, p]), _.useEffect(() => {
    p === "playing" && b.current && (b.current.scrollLeft = 0);
  }, [p, v, y]);
  const I = s.find((V) => V.kind === "playing");
  ah(b, ".playing", I ? Ue(I) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: h });
  const [D, U] = _.useState({ left: !1, right: !1 });
  _.useEffect(() => {
    const V = b.current;
    if (!V) return;
    const F = () => {
      const O = V.scrollLeft > 2, ie = V.scrollLeft + V.clientWidth < V.scrollWidth - 2;
      U((q) => q.left === O && q.right === ie ? q : { left: O, right: ie });
    };
    F(), V.addEventListener("scroll", F, { passive: !0 });
    const L = typeof ResizeObserver > "u" ? null : new ResizeObserver(F);
    return L?.observe(V), () => {
      V.removeEventListener("scroll", F), L?.disconnect();
    };
  }, [w, v, y]);
  const B = j.includes(S.string) && S.fret >= v && S.fret <= y ? S : { string: Math.min(...j), fret: v };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (D.left ? " more-left" : "") + (D.right ? " more-right" : ""), children: [
    (D.left || D.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      D.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      D.left && D.right ? "molemmilla puolilla" : D.right ? "oikealla" : "vasemmalla",
      D.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: b, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board", style: k, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        f,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(uh, { min: v, max: y }),
      /* @__PURE__ */ a.jsx("tbody", { children: De.OPEN_PITCHES.map((V, F) => /* @__PURE__ */ a.jsxs("tr", { className: j.includes(F) ? "" : "unused", style: lh(F), children: [
        /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${F + 1}. kieli: ${Xt[F]}${o.includes(F) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(oh, { string: F }),
          o.includes(F) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        ys([F], v, y).map((L) => {
          const O = N.get(Ue(L)), ie = `${Xt[F]}-kieli, ${Li(L.fret)}`;
          return /* @__PURE__ */ a.jsx("td", { className: `${L.fret === 0 ? "open-fret " : ""}${O ? O.kind === "answer" ? "target" : O.kind : ""}`, children: /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "data-string": F,
              "data-fret": L.fret,
              tabIndex: B.string === F && B.fret === L.fret ? 0 : -1,
              onFocus: () => T(L),
              onKeyDown: (q) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(q.key)) return;
                q.preventDefault();
                const xe = [...j].sort((G, ue) => G - ue), H = xe.indexOf(F), W = q.key === "ArrowUp" ? xe[Math.max(0, H - 1)] : q.key === "ArrowDown" ? xe[Math.min(xe.length - 1, H + 1)] : F, ce = q.key === "Home" ? v : q.key === "End" ? y : Math.max(v, Math.min(y, L.fret + (q.key === "ArrowRight" ? 1 : q.key === "ArrowLeft" ? -1 : 0)));
                q.currentTarget.closest("table")?.querySelector(`button[data-string="${W}"][data-fret="${ce}"]`)?.focus();
              },
              disabled: c || !j.includes(F),
              "aria-label": ie + (O ? `, ${cv[O.kind]}${O.label ? " " + O.label : ""}` : ""),
              onClick: () => d?.(L),
              children: O ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: O.label || "●" }) : null
            }
          ) }, L.fret);
        })
      ] }, F)) })
    ] }) })
  ] });
}
function dv({ area: i, stats: s, input: o, check: c, flats: d }) {
  const { strings: f, min: p, max: h } = i, k = `${o}:${c}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": h - p + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(uh, { min: p, max: h }),
    /* @__PURE__ */ a.jsx("tbody", { children: De.OPEN_PITCHES.map((j, v) => /* @__PURE__ */ a.jsxs("tr", { className: f.includes(v) ? "" : "unused", style: lh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${Xt[v]}`, children: /* @__PURE__ */ a.jsx(oh, { string: v }) }),
      ys([v], p, h).map((y) => {
        const S = Object.hasOwn(s, k + Ue(y)) ? s[k + Ue(y)] : void 0, T = ju(S), b = T === null ? "unseen" : S.attempts < 3 ? "few" : T >= 0.8 ? "strong" : T >= 0.5 ? "growing" : "weak", N = `${Xt[v]}-kieli, ${Li(y.fret)}, ${Pe(y.midi, d)}`, w = S ? `${Math.round(T * 100)} %, ${S.correct}/${S.attempts} heti oikein, viime aikoina ${Math.round(cr(S) * 100)} % ja ${(dr(S) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${y.fret === 0 ? "open-fret " : ""}${b}`, title: `${N}: ${w}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: T === null ? "·" : S.attempts < 3 ? "?" : Math.round(T * 100) }),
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
const fv = (i) => i.mode === "scale" || i.mode === "chord" || i.mode === "caged", Qa = (i) => i.mode === "scale" ? De.scaleNotes(De.SCALES[i.scale]) : Ri[i.mode === "caged" ? "maj" : i.chord].tones, ch = (i) => De.fingeringBoxes(i.root, De.SCALES[i.scale], "pentatonic", [i.box])[0].positions[0];
function $i(i) {
  if (i.mode === "caged") {
    const s = Qf(i.root, i.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...s), max: Math.max(...s), fixed: "shape" };
  }
  if (i.mode === "scale" && i.box) {
    const s = ch(i);
    return { strings: i.strings, min: s.start, max: s.end, fixed: "box" };
  }
  return { strings: i.strings, min: i.min, max: i.max, fixed: "" };
}
function hv(i) {
  const s = $i(i);
  return s.fixed ? { ...s, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, s.min - 1), max: Math.min(24, s.max + 1) } : s;
}
function pr(i) {
  const s = $i(i), o = ys(s.strings, s.min, s.max);
  if (i.mode === "notes" || i.mode === "ear-note" || i.mode === "repeat")
    return o.filter((f) => i.accidentals || ![1, 3, 6, 8, 10].includes(Ve(f.midi)));
  if (i.mode === "caged") {
    const f = new Set(Qf(i.root, i.shape).map(Ue));
    return o.filter((p) => f.has(Ue(p)));
  }
  if (i.mode === "interval") return o;
  const c = o.filter((f) => Qa(i).some(([p]) => Ve(f.midi - i.root) === p));
  if (i.mode !== "scale" || !i.box) return c;
  const d = ch(i);
  return c.filter((f) => {
    const p = d.strings[f.string];
    return p.length > 0 && f.fret >= p[0] && f.fret <= p.at(-1);
  });
}
function dh(i, s) {
  return (i.direction === "both" ? ["up", "down"] : [i.direction]).flatMap((c) => i.intervals.map((d) => ({
    iv: d,
    direction: c,
    pairs: s.flatMap((f) => s.filter((p) => p.midi === f.midi + (c === "down" ? -d : d)).map((p) => ({ reference: f, target: p })))
  }))).filter((c) => c.pairs.length);
}
function mv(i) {
  const s = Qa(i);
  return i.mode !== "chord" || i.chordTone === "random" ? [] : i.chordTone === "build" ? s : s.filter(([, o]) => o.endsWith(i.chordTone));
}
function eu(i) {
  const s = pr(i), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!s.length)
    return i.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${i.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : i.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : i.mode !== "interval" && !i.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const c = mv(i).filter(([d]) => !s.some((f) => Ve(f.midi - i.root) === d));
  return c.length ? `Valitulta alueelta puuttuu soinnun ${c.map(([, d]) => d + ". aste").join(" ja ")}. ${o}` : i.mode === "interval" && !dh(i, s).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Dn(i) && new Set(s.map((d) => d.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function pv(i, s) {
  const o = [...new Map([...s].sort((c, d) => c.midi - d.midi || c.string - d.string).map((c) => [c.midi, c])).values()];
  return i.order === "down" ? o.reverse() : o;
}
function fh(i) {
  return Dn(i) ? new Set(pr(i).map((s) => s.midi)).size : i.rounds;
}
function vv(i, s) {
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
const cf = (i, s) => i.mode === "caged" ? `caged:${i.root}:${i.shape}:${s}` : i.mode === "chord" ? `chord:${i.root}:${i.chord}:${s}:${i.activity}` : `scale:${i.root}:${i.scale}:${s}:${i.activity}`;
function Ai(i, s) {
  const o = i.filter((c) => !s(c));
  return o.length ? o : i;
}
function kv(i, s, o = {}, c, d = Math.random) {
  const f = eu(i);
  if (f) throw new Error(f);
  const p = ih(i), h = Oi(i), k = p === "pitch", j = (L) => i.weak ? iv(o[rh({ input: h, check: p, hint: !1, item: L })]) : 1, v = (L) => ls(L, L.map(() => 1), d), y = pr(i), S = { check: p, sound: [], choices: "position" };
  if (i.mode === "notes") {
    const L = Ai(y, (q) => !!c && Ue(q) === Ue(c.position)), O = ls(L, L.map((q) => j(`notes:${Ue(q)}`)), d), ie = Pe(O.midi, i.flats, k);
    return {
      ...S,
      position: O,
      midi: O.midi,
      name: ie,
      item: `notes:${Ue(O)}`,
      prompt: `Etsi ${ie} ${vu[O.string]}.`
    };
  }
  if (i.mode === "ear-note") {
    const L = (xe) => `ear-note:${Ve(xe.midi)}${i.reference ? ":ref" : ""}`, O = Ai(y, (xe) => !!c && Ve(xe.midi) === Ve(c.midi)), ie = ls(O, O.map((xe) => j(L(xe))), d), q = i.reference ? 57 + 12 * Math.round((ie.midi - 57) / 12) : void 0;
    return {
      ...S,
      position: ie,
      midi: ie.midi,
      name: Pe(ie.midi, i.flats),
      item: L(ie),
      choices: "note",
      reference: q,
      sound: q === void 0 ? [ie.midi] : [q, ie.midi],
      prompt: i.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (i.mode === "repeat") {
    const L = Ai(y, (ie) => !!c && ie.midi === c.midi), O = ls(L, L.map((ie) => j(`repeat:${ie.midi}`)), d);
    return {
      ...S,
      position: O,
      midi: O.midi,
      name: Pe(O.midi, i.flats, !0),
      item: `repeat:${O.midi}`,
      sound: [O.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (i.mode === "interval") {
    const L = Ai(dh(i, y), (q) => c?.interval === q.iv && c?.direction === q.direction), O = ls(L, L.map((q) => j(`interval:${q.iv}:${q.direction}`)), d), ie = v(Ai(O.pairs, (q) => c?.reference === q.reference.midi));
    return {
      ...S,
      position: ie.target,
      midi: ie.target.midi,
      name: Pe(ie.target.midi, i.flats, !0),
      item: `interval:${O.iv}:${O.direction}`,
      interval: O.iv,
      direction: O.direction,
      reference: ie.reference.midi,
      sound: [ie.reference.midi, ie.target.midi],
      prompt: `Kuulet ${O.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${Pe(ie.reference.midi, i.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const T = Qa(i);
  let b, N = 0;
  if (Dn(i)) {
    const L = pv(i, y);
    N = L.length, b = L[s % L.length];
  } else {
    const L = T.filter(([q]) => y.some((xe) => Ve(xe.midi - i.root) === q)), O = i.mode === "chord" && i.chordTone !== "random" ? i.chordTone === "build" ? [T[s % T.length]] : T.filter(([, q]) => q.endsWith(i.chordTone)) : Ai(L, ([q]) => c?.interval === q), [ie] = ls(O, O.map(([q]) => j(cf(i, q))), d);
    b = v(Ai(y.filter((q) => Ve(q.midi - i.root) === ie), (q) => !!c && Ue(q) === Ue(c.position)));
  }
  const w = Ve(b.midi - i.root), I = T.find(([L]) => L === w)[1], D = or(i.root, w, I), U = k ? D + Fp(b.midi, D) : D, B = i.mode === "scale" ? `${di(i.root)}-${De.SCALES[i.scale].name}${i.box ? `, boksi ${i.box}` : ""}` : i.mode === "caged" ? `${di(i.root)}-duurisointu, ${i.shape}-muoto` : Wf(i.root, i.chord), V = i.mode !== "caged" && i.activity === "degree", F = V ? `${B}: mikä aste on ${D}?` : N ? `${B} ${i.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${s % N + 1}/${N}: ${I}. aste (${U}).` : `${B}: etsi ${I}. aste${k ? ` (${U})` : ""}.`;
  return {
    ...S,
    position: b,
    midi: b.midi,
    name: U,
    item: cf(i, w),
    prompt: F,
    degree: I,
    interval: w,
    choices: V ? "degree" : "position"
  };
}
function tu(i, s, o) {
  return Number.isInteger(s) && (o === "class" ? Ve(i) === Ve(s) : i === s);
}
function hh(i, s, o) {
  return tu(s.midi, o.midi, s.check) ? i.mode === "notes" ? o.string === s.position.string : fv(i) ? pr(i).some((c) => Ue(c) === Ue(o)) : !0 : !1;
}
function yv(i, s) {
  const o = $i(i);
  return ys(o.strings, o.min, o.max).filter((c) => hh(i, s, c));
}
const Mt = (i, s, o) => ({ ...i, label: s, kind: o }), gv = (i) => i.charAt(0).toUpperCase() + i.slice(1);
function jv(i, s, o) {
  if (o <= 0) return { marks: [], text: "" };
  const c = o >= 2, d = $i(i), f = ys(d.strings, d.min, d.max), p = yv(i, s);
  if (i.mode === "notes") {
    if (c) return { marks: p.map((I) => Mt(I, s.name, "answer")), text: `${s.name} on ${Gf[s.position.string]}: ${Li(s.position.fret)}.` };
    const N = f.find((I) => I.string === s.position.string), w = Pe(N.midi, i.flats);
    return {
      marks: [Mt(N, w, "anchor")],
      text: `Apupiste: ${Ip[N.string]} ${N.fret === 0 ? "vapaa sävel" : N.fret + ". nauhan sävel"} on ${w}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (i.mode === "ear-note")
    return c ? { marks: [Mt(s.position, s.name, "answer")], text: `Sävel on ${s.name}.` } : { marks: [Mt(s.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${Xt[s.position.string]}-kieli, ${Li(s.position.fret)}.` };
  if (i.mode === "repeat")
    return c ? { marks: p.map((N) => Mt(N, Pe(N.midi, i.flats, s.check === "pitch"), "answer")), text: `Sävel on ${s.name}.` } : { marks: [], text: `Sävel löytyy ${vu[s.position.string]}.` };
  if (i.mode === "interval") {
    const N = Pe(s.reference, i.flats, !0), w = f.filter((I) => I.midi === s.reference).map((I) => Mt(I, N, "anchor"));
    return c ? {
      marks: [...w, ...p.map((I) => Mt(I, Pe(I.midi, i.flats, !0), "answer"))],
      text: `${gv(lr[s.interval])} ${s.direction === "up" ? "ylöspäin" : "alaspäin"}: ${N} → ${s.name}.`
    } : { marks: w, text: `Alkusävel ${N} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${s.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const h = pr(i), k = Qa(i), j = (N) => k.find(([w]) => w === Ve(N.midi - i.root))?.[1] ?? "", v = or(i.root, s.interval, s.degree), y = h.filter((N) => Ve(N.midi - i.root) === 0), S = (N) => p.some((w) => Ue(w) === Ue(N)), T = `${s.degree}. aste on ${v}.`;
  if (i.mode === "caged")
    return c ? { marks: h.map((N) => Mt(N, j(N), S(N) ? "answer" : "shape")), text: T } : { marks: h.map((N) => Mt(N, "", "shape")), text: `${i.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${s.degree}. aste?` };
  const b = i.mode === "scale" ? "asteikon" : "soinnun";
  if (s.choices === "degree") {
    const N = h.filter((w) => Ve(w.midi) === Ve(s.midi));
    return c ? { marks: [...(s.interval === 0 ? [] : y).map((w) => Mt(w, "1", "anchor")), ...N.map((w) => Mt(w, s.degree, "answer"))], text: `${v} on ${s.degree}. aste.` } : s.interval === 0 ? { marks: N.map((w) => Mt(w, v, "shape")), text: `Katso ${b} nimeä: mikä on sen perussävel?` } : {
      marks: [...y.map((w) => Mt(w, "1", "anchor")), ...N.map((w) => Mt(w, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return c ? { marks: [...y.filter((N) => !S(N)).map((N) => Mt(N, "1", "anchor")), ...p.map((N) => Mt(N, s.degree, "answer"))], text: T } : s.interval === 0 ? { marks: [], text: `1. aste on ${b} perussävel ${di(i.root)}.` } : { marks: y.map((N) => Mt(N, "1", "anchor")), text: `Apupiste: perussävelet (1). ${s.degree}. aste on ${s.interval} puoliaskelta perussävelen yläpuolella.` };
}
class xv {
  constructor(s, o, c, d = () => performance.now(), f = Math.random) {
    this.settings = s, this.stats = o, this.record = c, this.now = d, this.random = f, this.total = fh(s);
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
      this.question = kv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = vv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
    if (!(o === "degree" ? s === f.interval : o === "note" ? tu(f.midi, s, "class") : o === "board" ? !!c && hh(this.settings, f, c) : tu(f.midi, s, f.check)))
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
function nu(i) {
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
const iu = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], fs = (i) => iu.find(([s]) => s === i)?.[1] ?? i;
function Ft({ label: i, children: s }) {
  const o = _.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: i }),
    _.cloneElement(s, { id: o })
  ] });
}
function df({ legend: i, name: s, value: o, options: c, onChange: d, disabled: f }) {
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
function ff(i) {
  const s = $i(i), o = fh(i), c = Oi(i), d = c === "mic" ? "soita kitaralla" : c === "board" ? "vastaa otelaudalta" : c === "note" ? "vastaa sävelnimellä" : "vastaa asteella", f = s.fixed === "shape" ? `${i.shape}-muoto, nauhat ${s.min}–${s.max}` : s.fixed === "box" ? `boksi ${i.box}, nauhat ${s.min}–${s.max}` : `nauhat ${s.min}–${s.max}`, p = s.strings.length === 6 ? "" : ` · kielet ${s.strings.map((h) => h + 1).join(", ")}`;
  return `${Wa[i.hints].title} · ${d} · ${Dn(i) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${f}${p}`;
}
function hf({ s: i, change: s, locked: o, problem: c }) {
  const d = _.useId(), f = (v, y) => s({ ...i, [v]: y }), p = $i(i), h = Oi(i) === "note" || Oi(i) === "degree", k = ["scale", "chord", "caged"].includes(i.mode), j = ["notes", "ear-note", "repeat"].includes(i.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Ft, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: i.mode, onChange: (v) => f("mode", v.target.value), children: iu.map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: iu.find(([v]) => v === i.mode)[2] })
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
        /* @__PURE__ */ a.jsx(Ft, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: i.chord, onChange: (v) => f("chord", v.target.value), children: Object.entries(Ri).map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y.name }, v)) }) }),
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
        lr[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Ft, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: i.direction, onChange: (v) => f("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      df,
      {
        legend: "Harjoittelutapa",
        name: `${d}-way`,
        value: i.hints,
        onChange: (v) => f("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Wa[v] }))
      }
    ),
    h ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(df, { legend: "Vastaustapa", name: `${d}-input`, value: i.input, onChange: (v) => f("input", v), options: [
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
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: i.strings.includes(y), onChange: (S) => f("strings", S.target.checked ? [...i.strings, y] : i.strings.filter((T) => T !== y)) }),
          y + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        j && /* @__PURE__ */ a.jsxs("label", { children: [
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
const mf = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function wv(i) {
  return i && Object.hasOwn(mf, i) ? mf[i] : null;
}
const Sv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function Nv({ onSelect: i }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: Sv.map((s) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => i(s.id), children: [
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
function Ev({ onBack: i, onNotes: s }) {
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
const Cv = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, su = 100, mh = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function xu(i) {
  if (i === null || i.trim() === "") return su;
  const s = Number(i);
  return Number.isFinite(s) ? Math.round(Math.min(100, Math.max(0, s))) : su;
}
function Tv() {
  try {
    return xu(localStorage.getItem(mh));
  } catch {
    return su;
  }
}
function Mv(i) {
  try {
    localStorage.setItem(mh, String(xu(String(i))));
  } catch {
  }
}
function pf(i, s, o = !0) {
  return o ? Cv[i] * xu(String(s)) / 100 : 0;
}
function ph(i = () => new Audio()) {
  try {
    const s = i();
    return s.volume = 0.5, Math.abs(s.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const bv = 0.12, _v = 2e3, Av = 3;
function Pv(i, s = !1) {
  return s ? !0 : i.atLoopBoundary || i.drift <= bv || i.seeking || i.readyState < Av ? !1 : i.msSinceLastFix >= _v;
}
const Rv = 1.5, Lv = 0.4, Ov = 0.5;
let ru = null, $v = null;
function Fv(i) {
  return ru !== null ? ru : ($v ??= ph()) ? 0 : Lv;
}
class vh {
  constructor(s = Fv()) {
    this.latency = s;
  }
  latency;
  lastFix = /* @__PURE__ */ new WeakMap();
  /** Palauttaa true, jos raita kelattiin. force = toiston alku, käyttäjän kelaus tai raidan päälle kytkentä. */
  align(s, o, c = !1, d = performance.now()) {
    if (o.readyState < 1 || s.readyState < 1 || !c && (o.paused || s.paused)) return !1;
    const f = o.currentTime - s.currentTime, p = Math.abs(f), h = s.loop && Number.isFinite(s.duration) && Math.abs(p - s.duration) < 0.35, k = this.lastFix.get(o);
    if (!Pv({
      drift: p,
      atLoopBoundary: h,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: k === void 0 ? 1 / 0 : d - k
    }, c)) return !1;
    const j = !s.paused;
    !c && j && k !== void 0 && (this.latency = Math.min(Rv, Math.max(0, this.latency - Ov * f)), ru = this.latency);
    let v = s.currentTime + (j ? this.latency : 0);
    Number.isFinite(o.duration) && (v = Math.min(v, Math.max(0, o.duration - 0.05)));
    try {
      o.currentTime = v;
    } catch {
      return !1;
    }
    return j ? this.lastFix.set(o, d) : this.lastFix.delete(o), !0;
  }
}
function Iv(i = globalThis.navigator) {
  return i ? /iPhone|iPad|iPod/.test(i.userAgent) || i.platform === "MacIntel" && i.maxTouchPoints > 1 : !1;
}
function Dv(i = Iv(), s = () => ph()) {
  return i ? "webaudio" : s() ? "element" : "webaudio";
}
function zv(i = globalThis.navigator) {
  const s = i?.audioSession;
  s && s.type !== "playback" && (s.type = "playback");
}
const Vv = () => {
  const i = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!i) throw new Error("Web Audio API puuttuu");
  return new i();
};
class Bv {
  constructor(s = Vv, o = globalThis.navigator) {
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
        zv(this.nav);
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
const Kv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Uv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function vf(i) {
  if (!Number.isFinite(i) || i < 0) return "0:00";
  const s = Math.floor(i);
  return String(Math.floor(s / 60)) + ":" + String(s % 60).padStart(2, "0");
}
function kh() {
  const i = _.useRef(null), s = _.useRef(null), [o, c] = _.useState(!1), [d, f] = _.useState(!1), [p, h] = _.useState(!1), [k, j] = _.useState(0), [v, y] = _.useState(0), [S, T] = _.useState(""), b = _.useRef(new vh());
  function N(B = !1) {
    const V = i.current, F = s.current;
    !V || !F || !Number.isFinite(V.currentTime) || b.current.align(V, F, B);
  }
  function w() {
    i.current?.pause(), s.current?.pause(), c(!1);
  }
  async function I() {
    const B = i.current, V = s.current;
    if (!(!B || !V)) {
      if (o) {
        w();
        return;
      }
      T(""), V.muted = !d, V.volume = 0.55, B.volume = 0.75, N(!0);
      try {
        await Promise.all(d ? [B.play(), V.play()] : [B.play()]), N(), c(!0);
      } catch {
        w(), T("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function D(B) {
    const V = i.current, F = s.current;
    if (!(!V || !F || !Number.isFinite(B))) {
      V.currentTime = B;
      try {
        F.currentTime = B;
      } catch {
      }
      j(B);
    }
  }
  function U(B) {
    const V = i.current, F = s.current;
    if (f(B), !!F) {
      if (F.muted = !B, !B) {
        F.pause();
        return;
      }
      !V || !o || (N(!0), F.play().catch(() => T("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return _.useEffect(() => {
    const B = () => {
      document.hidden && (i.current?.pause(), s.current?.pause(), c(!1));
    };
    return document.addEventListener("visibilitychange", B), () => {
      document.removeEventListener("visibilitychange", B), i.current?.pause(), s.current?.pause();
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
              onChange: (B) => U(B.target.checked)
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
              onChange: (B) => h(B.target.checked)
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
          onChange: (B) => D(Number(B.target.value))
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
        ref: i,
        preload: "metadata",
        src: Kv,
        loop: p,
        onLoadedMetadata: (B) => y(B.currentTarget.duration),
        onTimeUpdate: (B) => {
          j(B.currentTarget.currentTime), B.currentTarget.paused || N();
        },
        onEnded: () => {
          i.current?.loop || (s.current?.pause(), c(!1), j(v));
        },
        onPause: () => {
          s.current?.pause(), c(!1);
        },
        onError: () => T("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: s,
        preload: "metadata",
        src: Uv,
        muted: !0,
        loop: p,
        onLoadedMetadata: () => {
          const B = i.current, V = s.current;
          B?.duration && V?.duration && Math.abs(B.duration - V.duration) > 0.15 && T("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => T("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    S && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: S }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Hv = 4e3;
class kf extends Error {
  name = "MicSetupError";
}
async function Gv(i, s) {
  if (!navigator.mediaDevices?.getUserMedia) throw new kf("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
      let j;
      await Promise.race([
        d.resume(),
        new Promise((v, y) => {
          j = setTimeout(() => y(new kf("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Hv);
        })
      ]).finally(() => clearTimeout(j));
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
        c.getTracks().forEach((j) => j.stop()), f.disconnect(), s || p.close().catch(() => {
        });
      }
    };
  } catch (f) {
    throw c.getTracks().forEach((p) => p.stop()), s || await d?.close().catch(() => {
    }), f;
  }
}
async function Wv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((s) => s.kind === "audioinput" && s.deviceId) : [];
}
var Dl, yf;
function Qv() {
  if (yf) return Dl;
  yf = 1;
  function i(s) {
    if (this.size = s | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = s << 1;
    for (var o = new Array(this.size * 2), c = 0; c < o.length; c += 2) {
      const j = Math.PI * c / this.size;
      o[c] = Math.cos(j), o[c + 1] = -Math.sin(j);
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
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, h, k, j = this._bitrev;
    if (p === 4)
      for (h = 0, k = 0; h < c; h += p, k++) {
        const w = j[k];
        this._singleTransform2(h, w, f);
      }
    else
      for (h = 0, k = 0; h < c; h += p, k++) {
        const w = j[k];
        this._singleTransform4(h, w, f);
      }
    var v = this._inv ? -1 : 1, y = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var S = p >>> 2;
      for (h = 0; h < c; h += p)
        for (var T = h + S, b = h, N = 0; b < T; b += 2, N += f) {
          const w = b, I = w + S, D = I + S, U = D + S, B = o[w], V = o[w + 1], F = o[I], L = o[I + 1], O = o[D], ie = o[D + 1], q = o[U], xe = o[U + 1], H = B, W = V, ce = y[N], G = v * y[N + 1], ue = F * ce - L * G, le = F * G + L * ce, Y = y[2 * N], de = v * y[2 * N + 1], te = O * Y - ie * de, C = O * de + ie * Y, x = y[3 * N], re = v * y[3 * N + 1], he = q * x - xe * re, Se = q * re + xe * x, Q = H + te, K = W + C, ne = H - te, Z = W - C, ke = ue + he, z = le + Se, se = v * (ue - he), oe = v * (le - Se), fe = Q + ke, Ee = K + z, Ne = Q - ke, Re = K - z, Xe = ne + oe, He = Z - se, et = ne - oe, rt = Z + se;
          o[w] = fe, o[w + 1] = Ee, o[I] = Xe, o[I + 1] = He, o[D] = Ne, o[D + 1] = Re, o[U] = et, o[U + 1] = rt;
        }
    }
  }, i.prototype._singleTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, h = p[c], k = p[c + 1], j = p[c + d], v = p[c + d + 1], y = h + j, S = k + v, T = h - j, b = k - v;
    f[o] = y, f[o + 1] = S, f[o + 2] = T, f[o + 3] = b;
  }, i.prototype._singleTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, h = this._inv ? -1 : 1, k = d * 2, j = d * 3, v = p[c], y = p[c + 1], S = p[c + d], T = p[c + d + 1], b = p[c + k], N = p[c + k + 1], w = p[c + j], I = p[c + j + 1], D = v + b, U = y + N, B = v - b, V = y - N, F = S + w, L = T + I, O = h * (S - w), ie = h * (T - I), q = D + F, xe = U + L, H = B + ie, W = V - O, ce = D - F, G = U - L, ue = B - ie, le = V + O;
    f[o] = q, f[o + 1] = xe, f[o + 2] = H, f[o + 3] = W, f[o + 4] = ce, f[o + 5] = G, f[o + 6] = ue, f[o + 7] = le;
  }, i.prototype._realTransform4 = function() {
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, h, k, j = this._bitrev;
    if (p === 4)
      for (h = 0, k = 0; h < c; h += p, k++) {
        const be = j[k];
        this._singleRealTransform2(h, be >>> 1, f >>> 1);
      }
    else
      for (h = 0, k = 0; h < c; h += p, k++) {
        const be = j[k];
        this._singleRealTransform4(h, be >>> 1, f >>> 1);
      }
    var v = this._inv ? -1 : 1, y = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var S = p >>> 1, T = S >>> 1, b = T >>> 1;
      for (h = 0; h < c; h += p)
        for (var N = 0, w = 0; N <= b; N += 2, w += f) {
          var I = h + N, D = I + T, U = D + T, B = U + T, V = o[I], F = o[I + 1], L = o[D], O = o[D + 1], ie = o[U], q = o[U + 1], xe = o[B], H = o[B + 1], W = V, ce = F, G = y[w], ue = v * y[w + 1], le = L * G - O * ue, Y = L * ue + O * G, de = y[2 * w], te = v * y[2 * w + 1], C = ie * de - q * te, x = ie * te + q * de, re = y[3 * w], he = v * y[3 * w + 1], Se = xe * re - H * he, Q = xe * he + H * re, K = W + C, ne = ce + x, Z = W - C, ke = ce - x, z = le + Se, se = Y + Q, oe = v * (le - Se), fe = v * (Y - Q), Ee = K + z, Ne = ne + se, Re = Z + fe, Xe = ke - oe;
          if (o[I] = Ee, o[I + 1] = Ne, o[D] = Re, o[D + 1] = Xe, N === 0) {
            var He = K - z, et = ne - se;
            o[U] = He, o[U + 1] = et;
            continue;
          }
          if (N !== b) {
            var rt = Z, gt = -ke, Qe = K, Ie = -ne, Ze = -v * fe, pt = -v * oe, Zt = -v * se, It = -v * z, qt = rt + Ze, Gt = gt + pt, Rt = Qe + It, yn = Ie - Zt, Ce = h + T - N, ln = h + S - N;
            o[Ce] = qt, o[Ce + 1] = Gt, o[ln] = Rt, o[ln + 1] = yn;
          }
        }
    }
  }, i.prototype._singleRealTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, h = p[c], k = p[c + d], j = h + k, v = h - k;
    f[o] = j, f[o + 1] = 0, f[o + 2] = v, f[o + 3] = 0;
  }, i.prototype._singleRealTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, h = this._inv ? -1 : 1, k = d * 2, j = d * 3, v = p[c], y = p[c + d], S = p[c + k], T = p[c + j], b = v + S, N = v - S, w = y + T, I = h * (y - T), D = b + w, U = N, B = -I, V = b - w, F = N, L = I;
    f[o] = D, f[o + 1] = 0, f[o + 2] = U, f[o + 3] = B, f[o + 4] = V, f[o + 5] = 0, f[o + 6] = F, f[o + 7] = L;
  }, Dl;
}
var Yv = Qv();
const Jv = /* @__PURE__ */ wp(Yv);
class sr {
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
    return new sr(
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
    return new sr(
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
    return new sr(s, (o) => Array(o));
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
    this._inputLength = s, this._fft = new Jv(qv(2 * s)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function Xv(i) {
  const s = [];
  let o = !1, c = -1 / 0, d = -1;
  for (let f = 1; f < i.length - 1; f++)
    i[f - 1] <= 0 && i[f] > 0 ? (o = !0, d = f, c = i[f]) : i[f - 1] > 0 && i[f] <= 0 ? (o = !1, d !== -1 && s.push(d)) : o && i[f] > c && (c = i[f], d = f);
  return s;
}
function Zv(i, s) {
  const [o, c, d] = [i - 1, i, i + 1], [f, p, h] = [s[o], s[c], s[d]], k = f / 2 - p + h / 2, j = -(f / 2) * (c + d) + p * (o + d) - h / 2 * (o + c), v = f * c * d / 2 - p * o * d + h * o * c / 2, y = -j / (2 * k), S = k * y * y + j * y + v;
  return [y, S];
}
class rr {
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
    return new rr(s, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(s) {
    return new rr(s, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(s) {
    return new rr(s, (o) => Array(o));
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
    this._autocorrelator = new sr(s, o), this._nsdfBuffer = o(s);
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
    const c = Xv(this._nsdfBuffer);
    if (c.length === 0)
      return [0, 0];
    const d = Math.max(...c.map((k) => this._nsdfBuffer[k])), f = c.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * d
    ), [p, h] = Zv(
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
function qv(i) {
  return i--, i |= i >> 1, i |= i >> 2, i |= i >> 4, i |= i >> 8, i |= i >> 16, i++, i;
}
function ek(i) {
  const s = i * 0.17;
  let o = 2048;
  for (; o < s && o < 32768; ) o *= 2;
  return o;
}
const tk = 0.05, nk = 1.5;
class ik {
  constructor(s, o = {}) {
    this.mic = s, this.opts = o;
    const c = s.context, d = ek(c.sampleRate), f = Math.max(1, Math.min(2, s.channelCount ?? 1));
    f > 1 && typeof c.createChannelSplitter == "function" && (this.splitter = c.createChannelSplitter(f), s.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? f : 1); p++) {
      const h = c.createAnalyser();
      h.fftSize = d, h.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(h, p) : s.source.connect(h), this.analysers.push(h), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(c.sampleRate * tk))), this.detector = rr.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new sk();
  onset = new rk();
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
      onStableNote: j
    } = this.opts, v = this.analysers.map((L, O) => (L.getFloatTimeDomainData(this.buffers[O]), gf(this.buffers[O], this.buffers[O].length - this.shortLength))), y = v.indexOf(Math.max(...v));
    y !== this.channel && v[y] > (v[this.channel] ?? 0) * nk && (this.channel = y);
    const S = this.buffers[this.channel], T = v[this.channel], b = ak(S, S.length - this.shortLength), N = { rms: T, peak: b, channel: this.channel, levels: v }, w = T < c, I = this.onset.feed(T, s, c);
    if (w && gf(S, 0) < c) {
      this.gate.feed(null, s, d, !0, !1), k?.({ ...N, status: "silent" });
      return;
    }
    const [D, U] = this.detector.findPitch(S, this.mic.context.sampleRate);
    if (!isFinite(D) || U < o) {
      this.gate.feed(null, s, d, w, I), k?.({ ...N, status: w ? "silent" : "unclear", clarity: isFinite(U) ? U : 0 });
      return;
    }
    if (D < p || D > h) {
      this.gate.feed(null, s, d, w, I), k?.({ ...N, status: "out-of-range", frequency: D, clarity: U });
      return;
    }
    const { midi: B, cents: V } = Lp(D);
    if (Math.abs(V) > f) {
      this.gate.feed(null, s, d, w, I), k?.({ ...N, status: "off-pitch", frequency: D, clarity: U, midi: B, cents: V });
      return;
    }
    k?.({ ...N, status: "pitch", frequency: D, clarity: U, midi: B, cents: V });
    const F = this.gate.feed(B, s, d, w, I);
    F !== null && j?.({ midi: B, frequency: D, cents: V, clarity: U, timestamp: s, heldMs: F.heldMs });
  }
}
class sk {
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
class rk {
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
function gf(i, s = 0) {
  const o = Math.max(0, s);
  let c = 0;
  for (let d = o; d < i.length; d++) c += i[d] * i[d];
  return Math.sqrt(c / Math.max(1, i.length - o));
}
function ak(i, s = 0) {
  let o = 0;
  for (let c = Math.max(0, s); c < i.length; c++) {
    const d = Math.abs(i[c]);
    d > o && (o = d);
  }
  return o;
}
const ks = (i) => i > 0 ? Math.max(-90, 20 * Math.log10(i)) : -90;
let us;
function yh() {
  return (!us || us.state === "closed") && (us = new AudioContext()), us;
}
function ok() {
  const i = us;
  us = void 0, i?.close().catch(() => {
  });
}
const gh = (i) => i instanceof Error ? i.name : "";
function lk(i) {
  const s = gh(i);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(s) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : s === "NotFoundError" || s === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : s === "NotReadableError" || s === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : s === "MicSetupError" ? i.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class uk {
  constructor(s = (o) => Gv(o, yh)) {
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
      if (!s || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(gh(h))) throw h;
      f = await this.opener(void 0), p = !0;
    }
    if (d !== this.generation)
      return f.stop(), null;
    this.mic = f;
    try {
      this.loop = new ik(f, { ...o });
      const h = () => {
        this.mic === f && (this.stop(), c());
      }, k = this.listeners = new AbortController();
      return f.stream.getTracks().forEach((j) => j.addEventListener("ended", h, { once: !0, signal: k.signal })), f.context.addEventListener?.("statechange", () => {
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
function jh(i, s) {
  return i !== "on" ? i : !s || s.status === "silent" ? "silent" : s.status === "pitch" ? "pitch" : s.status === "off-pitch" ? "untuned" : "noise";
}
const jf = (i) => Math.max(0, Math.min(1, (ks(i) + 60) / 60));
function ck(i) {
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
class vr {
  constructor(s = yh) {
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
    const p = Array.from({ length: 12 }, (j, v) => 1 / (v + 1) ** 1.3), h = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return s.forEach((j, v) => {
      const y = d.createOscillator(), S = d.createGain(), T = d.currentTime + 0.05 + v * 0.8;
      h ? y.setPeriodicWave(h) : y.type = "triangle", y.frequency.value = $l(j), S.gain.setValueAtTime(0, T), S.gain.linearRampToValueAtTime(0.22, T + 0.012), S.gain.exponentialRampToValueAtTime(1e-3, T + 0.7), y.connect(S), S.connect(f), y.start(T), y.stop(T + 0.72), o && this.noteTimers.push(setTimeout(() => {
        c === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((j) => {
      this.settle = j, this.timer = setTimeout(() => j(!0), s.length * 800 + 350);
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
    const j = Array.from({ length: 12 }, (b, N) => 1 / (N + 1) ** 1.3), v = p.createPeriodicWave?.(
      new Float32Array([0, ...j.map(() => 0)]),
      new Float32Array([0, ...j])
    ), y = p.currentTime + 0.05;
    let S = 0;
    return s.forEach((b, N) => {
      if (!Number.isFinite(b.beat) || b.beat < 0 || !Number.isFinite(b.duration) || b.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const w = y + b.beat * h, I = b.duration * h, D = w + Math.max(0.08, I * 0.94), U = p.createOscillator(), B = p.createGain();
      v ? U.setPeriodicWave(v) : U.type = "triangle", U.frequency.value = $l(b.midi), B.gain.setValueAtTime(0, w), B.gain.linearRampToValueAtTime(0.22, w + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, D - 0.01), U.connect(B), B.connect(k), U.start(w), U.stop(D), c && this.noteTimers.push(setTimeout(() => {
        f === this.token && c(N);
      }, 50 + b.beat * h * 1e3));
      const V = s[N + 1]?.beat ?? 1 / 0;
      d && V > b.beat + b.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        f === this.token && d();
      }, 50 + b.beat * h * 1e3 + I * 1e3)), S = Math.max(S, b.beat + b.duration);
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
    let j = 60 / Math.max(40, Math.min(140, c));
    this.adjustLoopTempo = (N) => {
      d === this.token && Number.isFinite(N) && (j = 60 / Math.max(40, Math.min(140, N)));
    };
    const v = 1.6;
    let y = f.currentTime + 0.05, S = 0;
    const T = [], b = () => {
      if (d === this.token) {
        if (y < f.currentTime - 0.02) {
          const N = Math.ceil((f.currentTime - y) / j);
          y += N * j, S = (S + N) % s.length, T.length = 0;
        }
        for (; y < f.currentTime + v; ) {
          const N = s[S], w = S, I = y, D = f.createOscillator(), U = f.createGain();
          k ? D.setPeriodicWave(k) : D.type = "triangle", D.frequency.value = $l(N), U.gain.setValueAtTime(0, I), U.gain.linearRampToValueAtTime(0.22, I + 0.012), U.gain.exponentialRampToValueAtTime(1e-3, I + j * 0.975), D.connect(U), U.connect(p), D.start(I), D.stop(I + j * 0.985), T.push({ at: I, index: w }), y += j, S = (S + 1) % s.length;
        }
        for (; T.length && T[0].at <= f.currentTime + 0.01; ) {
          const N = T.shift();
          o?.(N.index);
        }
      }
    };
    return b(), this.loopTick = setInterval(b, 25), new Promise((N) => {
      this.settle = N;
    });
  }
}
function mi(i, s) {
  let o = 0;
  const c = s.map(([d, f, p]) => {
    const k = { position: d === null || f === null ? null : Fe(d, f), beat: o, duration: p };
    return o += p, k;
  });
  return { label: i, events: c, beats: o };
}
function Vl(i, ...s) {
  let o = 0;
  const c = s.flatMap((d) => {
    const f = d.events.map((p) => ({ ...p, beat: p.beat + o }));
    return o += d.beats, f;
  });
  return { label: i, events: c, beats: o };
}
const xf = mi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), wf = mi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), dk = mi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), Sf = mi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), Nf = mi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), fk = mi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), Ef = mi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), Cf = mi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), hk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [xf, wf],
    whole: Vl("Melodia · A + B + C", xf, wf, dk),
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
    fragments: [Sf, Nf],
    whole: Vl("Ukko Nooa · A + B", Sf, Nf),
    bonus: fk,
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
    fragments: [Ef, Cf],
    whole: Vl("Siirtymämelodia · A + B", Ef, Cf),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function mk(i) {
  return i.events.filter((s) => s.position !== null).map((s) => ({ midi: s.position.midi, beat: s.beat, duration: s.duration }));
}
const Tf = ["e", "B", "G", "D", "A", "E"];
function wu({ pieceId: i, stage: s, onBeforePlay: o, stopHandleRef: c }) {
  const d = hk[i], [f, p] = _.useState(s === "fingering" ? "a" : "whole"), [h, k] = _.useState(d.tempo), [j, v] = _.useState(!1), [y, S] = _.useState(!1), [T, b] = _.useState(s !== "memory"), [N, w] = _.useState(!1), [I, D] = _.useState(null), [U, B] = _.useState(""), V = _.useRef(new vr()), F = _.useRef(0);
  function L() {
    F.current++, V.current.stop(), w(!1), D(null);
  }
  _.useEffect(() => {
    c && (c.current = L);
    const x = () => {
      document.hidden && L();
    };
    return document.addEventListener("visibilitychange", x), () => {
      document.removeEventListener("visibilitychange", x), F.current++, V.current.stop(), c && (c.current = null);
    };
  }, [c]);
  const O = s === "memory" ? [{ id: "whole", name: "Koko melodia", clip: d.whole }] : [
    { id: "a", name: "Osa A", clip: d.fragments[0] },
    { id: "b", name: "Osa B", clip: d.fragments[1] },
    ...d.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: d.bonus }] : []
  ], ie = O.find((x) => x.id === f) ?? O[0], q = ie.clip, xe = mk(q), H = I === null ? null : xe[I]?.beat ?? null, W = H === null ? null : q.events.find((x) => x.beat === H)?.position ?? null, ce = _.useRef(null);
  ah(ce, ".melody-playing", N && H !== null ? String(H) : "", { enabled: j && y, playback: N });
  const G = q.beats / 4, ue = [...new Map(q.events.filter((x) => x.position).map((x) => [Ue(x.position), x.position])).values()], le = ue.map((x) => x.fret), Y = ue.filter((x) => T || W?.string === x.string && W.fret === x.fret).map((x) => ({
    ...x,
    label: Pe(x.midi),
    kind: W?.string === x.string && W.fret === x.fret ? "playing" : Ve(x.midi) === d.tonic ? "answer" : "shape"
  })), de = {
    strings: [...new Set(ue.map((x) => x.string))],
    min: Math.min(...le),
    max: Math.max(...le),
    fixed: "box"
  };
  async function te() {
    if (N) {
      L();
      return;
    }
    o?.();
    const x = ++F.current;
    V.current.stop(), w(!0), D(null), B("");
    try {
      await V.current.playTimed(xe, h, (re) => {
        x === F.current && D(re);
      }, () => {
        x === F.current && D(null);
      });
    } catch (re) {
      x === F.current && B(Ya(re));
    } finally {
      x === F.current && (w(!1), D(null));
    }
  }
  function C(x) {
    L(), B(""), p(x);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${d.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (x) => {
    const re = x.currentTarget.open;
    v(re), re || L();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: s === "memory" ? `Valinnainen: pidempi melodia muistista · ${d.title}` : `Valinnainen melodiaharjoitus · ${d.title}` }),
    j && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: s === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ a.jsx("h4", { children: d.title }),
      /* @__PURE__ */ a.jsxs("p", { className: "melody-subtitle", children: [
        d.qualifier,
        " · 4/4 · ",
        G.toString().replace(".", ","),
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
      s !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: O.map((x) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": ie.id === x.id,
          onClick: () => C(x.id),
          children: x.name
        },
        x.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": N, onClick: () => {
          te();
        }, children: N ? "■ Pysäytä melodia" : s === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: h, onChange: (x) => {
            L(), k(Number(x.target.value));
          }, children: [60, 75, 84, 96, 108].concat([d.tempo]).sort((x, re) => x - re).filter((x, re, he) => he.indexOf(x) === re).map((x) => /* @__PURE__ */ a.jsxs("option", { value: x, children: [
            x,
            " BPM"
          ] }, x)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": y, onClick: () => S((x) => !x), children: y ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      U && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: U }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: N && I !== null ? `Nyt soi ${Pe(xe[I].midi)} · ${Tf[W.string]}-kieli, ${W.fret}. nauha` : N ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(hi, { area: de, marks: Y, disabled: !0, follow: "playing", playback: N, caption: `${d.title}, ${ie.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": T,
              onClick: () => b((x) => !x),
              children: T ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      y && /* @__PURE__ */ a.jsxs("div", { ref: ce, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${d.title}, ${ie.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            q.events.map((x, re) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: x.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: x.beat % 4 === 0 ? `T${Math.floor(x.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: x.duration === 1 ? "♩" : `${x.duration} iskua` })
            ] }, re))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: Tf.map((x, re) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: x }),
            q.events.map((he, Se) => {
              const Q = he.position?.string === re, K = Q && H === he.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${he.beat % 4 === 0 ? "bar-start " : ""}${K ? "melody-playing " : ""}${Q && Ve(he.position.midi) === d.tonic ? "melody-root" : ""}`,
                  "aria-label": Q ? `${x}-kieli, ${he.position.fret}. nauha, ${Pe(he.position.midi)}` : void 0,
                  children: Q ? he.position.fret : "—"
                },
                Se
              );
            })
          ] }, re)) })
        ] }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: d.note }),
      d.source && /* @__PURE__ */ a.jsx("p", { className: "melody-source", children: /* @__PURE__ */ a.jsx("a", { href: d.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const au = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [1, 2]), xh = [...new Map(au.flatMap((i) => i.positions[0].strings.flatMap((s, o) => s.map((c) => {
  const d = Fe(o, c);
  return [Ue(d), d];
})))).values()].sort((i, s) => i.midi - s.midi || s.string - i.string), Va = [5, 4, 3, 2, 1, 0].flatMap((i) => xh.filter((s) => s.string === i).sort((s, o) => s.fret - o.fret)), ou = [
  ...Va,
  ...Va.slice(1, -1).reverse()
], pk = [...ou, Va[0]], Mf = new Set(
  au[0].positions[0].strings.flatMap((i, s) => i.map((o) => {
    const c = Fe(s, o);
    return Ue(c);
  })).filter((i) => au[1].positions[0].strings.flatMap((s, o) => s.map((c) => Ue(Fe(o, c)))).includes(i))
), vk = [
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
], wh = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Sh = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Bl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], bf = (i) => Ve(i) === 9;
function _f() {
  try {
    const i = Number(localStorage.getItem(wh));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function kk() {
  try {
    const i = Number(localStorage.getItem(Sh));
    return Number.isInteger(i) && i >= 40 && i <= 140 && i % 5 === 0 ? i : 75;
  } catch {
    return 75;
  }
}
function yk({ onBack: i, onPosition: s }) {
  const [o, c] = _.useState(_f), [d, f] = _.useState(_f), [p, h] = _.useState(!1), [k, j] = _.useState("roots"), [v, y] = _.useState(kk), [S, T] = _.useState(null), [b, N] = _.useState(null), [w, I] = _.useState(""), D = _.useRef(new vr()), U = _.useRef(0), B = _.useRef(null), V = b === null ? null : ou[b];
  function F() {
    B.current?.(), U.current++, D.current.stop(), T(null), N(null);
  }
  _.useEffect(() => {
    const W = () => {
      document.hidden && (U.current++, D.current.stop(), T(null), N(null));
    };
    return document.addEventListener("visibilitychange", W), () => {
      document.removeEventListener("visibilitychange", W), U.current++, D.current.stop();
    };
  }, []);
  async function L(W) {
    B.current?.();
    const ce = ++U.current;
    D.current.stop(), N(null), I(""), T(W);
    try {
      W === "transition" ? await D.current.play(vk.map((G) => G.midi)) : W === "once" ? await D.current.play(pk.map((G) => G.midi)) : await D.current.loop(ou.map((G) => G.midi), (G) => {
        ce === U.current && N(G);
      }, v);
    } catch (G) {
      ce === U.current && I(Ya(G));
    } finally {
      ce === U.current && (T(null), N(null));
    }
  }
  function O(W) {
    const ce = Math.max(40, Math.min(140, W));
    y(ce), D.current.setLoopTempo(ce);
    try {
      localStorage.setItem(Sh, String(ce));
    } catch {
    }
  }
  function ie(W) {
    W > o || (F(), f(W), h(!1), j("roots"));
  }
  function q() {
    F();
    const W = Math.min(4, d + 1);
    if (f(W), h(!1), j("roots"), W > o) {
      c(W);
      try {
        localStorage.setItem(wh, String(W));
      } catch {
      }
    }
  }
  const xe = (W, ce) => d < 2 || d === 2 && p && Mf.has(ce) || d === 3 && (k === "all" || k === "roots" && bf(W)), H = xh.filter((W) => xe(W.midi, Ue(W))).map((W) => ({
    ...W,
    label: d < 2 || d === 2 && p || d === 3 && k === "all" ? Pe(W.midi) : "A",
    kind: d < 2 && V?.string === W.string && V?.fret === W.fret ? "playing" : bf(W.midi) ? "answer" : Mf.has(Ue(W)) ? "anchor" : "shape"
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => ie(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Bl.map((W, ce) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: ce === d ? "journey-step current" : "journey-step",
        "aria-current": ce === d ? "step" : void 0,
        disabled: ce > o,
        onClick: () => ie(ce),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ce > o ? "🔒" : ce < o ? "✓" : ce + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: W.title })
        ]
      },
      W.title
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
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => O(v - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => O(v + 5), children: "+ 5" }),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        d < 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S === "whole",
              onClick: () => S === "whole" ? F() : void L("whole"),
              children: S === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S === "once",
              onClick: () => S === "once" ? F() : void L("once"),
              children: S === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S === "transition",
              onClick: () => S === "transition" ? F() : void L("transition"),
              children: S === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        d === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": p, onClick: () => h((W) => !W), children: p ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ie(1), children: "← Palaa sormitukseen" })
        ] }),
        d === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
                  onChange: () => j(W.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: W.name })
            ] }, W.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S === "once" ? F() : void L("once"), children: S === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S === "transition" ? F() : void L("transition"), children: S === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        d !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: S === "whole" ? V && d < 2 ? `Nyt soi ${Pe(V.midi, !1, !0)} · ${Xt[V.string]}-kieli, nauha ${V.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : S === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : S === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        w && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: w }),
        /* @__PURE__ */ a.jsx(
          hi,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: S,
            marks: H,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          d === 2 ? p ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : d === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
          wu,
          {
            pieceId: "pentatonic-bridge",
            stage: d === 1 ? "fingering" : "memory",
            onBeforePlay: F,
            stopHandleRef: B
          },
          `bridge:${d}`
        ),
        d === 3 && /* @__PURE__ */ a.jsx(kh, {}),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: d === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : d === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : d === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: q, children: d === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Hallussa: kaksi positiota" }),
        /* @__PURE__ */ a.jsx("p", { children: "Olet harjoitellut kahden boksin yhdistämistä. Kolmas positio on nyt käytettävissä. Voit myös palata muistiharjoitukseen ja kerrata kumpaa tahansa aikaisempaa positiota." }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ie(2), children: "Kertaa muistiharjoitus" }),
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
const ar = "musiikin-kartta:skaalapolku:v1", $a = "musiikin-kartta:skaalapolku:position-2:v1", Kl = "musiikin-kartta:skaalapolku:position-3:v1", Fa = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ba = "musiikin-kartta:skaalapolku:active-position:v1", Nh = "musiikin-kartta:skaalapolku:tempo:v1", hs = 75, lu = 40, uu = 140;
function gk() {
  try {
    const i = localStorage.getItem(Nh);
    if (i === null) return hs;
    const s = Number(i);
    return Number.isInteger(s) && s >= lu && s <= uu && s % 5 === 0 ? s : hs;
  } catch {
    return hs;
  }
}
const Ul = [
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
function En(i = ar) {
  try {
    const s = Number(localStorage.getItem(i));
    return Number.isInteger(s) ? Math.max(0, Math.min(4, s)) : 0;
  } catch {
    return 0;
  }
}
function Hl() {
  try {
    const i = localStorage.getItem(Ba);
    return i === "3" && En(Fa) === 4 ? 3 : En(ar) === 4 && (i === "2" || i === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function jk() {
  try {
    return En($a) === 4 && localStorage.getItem(Ba) === "bridge";
  } catch {
    return !1;
  }
}
function xk({ onBack: i }) {
  const [s, o] = _.useState(Hl), [c, d] = _.useState(jk), [f, p] = _.useState(() => ({
    1: En(ar),
    2: En($a),
    3: En(Kl)
  })), [h, k] = _.useState(() => En(Hl() === 3 ? Kl : Hl() === 2 ? $a : ar)), j = f[s], [v, y] = _.useState(!1), [S, T] = _.useState("roots"), [b, N] = _.useState(gk), [w, I] = _.useState(null), [D, U] = _.useState(null), [B, V] = _.useState(""), F = _.useRef(new vr()), L = _.useRef(0), O = _.useRef(null);
  function ie(Q) {
    const K = Math.max(lu, Math.min(uu, Q));
    N(K), F.current.setLoopTempo(K);
    try {
      localStorage.setItem(Nh, String(K));
    } catch {
    }
  }
  function q() {
    O.current?.(), L.current++, F.current.stop(), I(null), U(null);
  }
  _.useEffect(() => {
    const Q = () => {
      document.hidden && (L.current++, F.current.stop(), I(null), U(null));
    };
    return document.addEventListener("visibilitychange", Q), () => {
      document.removeEventListener("visibilitychange", Q), L.current++, F.current.stop();
    };
  }, []);
  const xe = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [s])[0].positions[0], H = xe.strings.flatMap((Q, K) => Q.map((ne) => Fe(K, ne))).sort((Q, K) => Q.midi - K.midi || K.string - Q.string), W = [...H, ...H.slice(1, -1).reverse()], ce = D === null ? null : W[D], G = s === 1 ? [69, 72, 69, 67, 64, 67, 69] : s === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], ue = xe.start, le = xe.end, Y = (Q) => Ve(Q) === 9, de = (Q) => h < 2 ? !0 : h === 2 ? v && Y(Q) : S === "scale" || S === "roots" && Y(Q), te = H.filter((Q) => de(Q.midi)).map((Q) => ({
    ...Q,
    label: h < 2 || h === 3 && S === "scale" ? Pe(Q.midi) : "A",
    kind: h < 2 && ce?.string === Q.string && ce.fret === Q.fret ? "playing" : Y(Q.midi) ? "answer" : "shape"
  }));
  async function C(Q) {
    O.current?.();
    const K = ++L.current;
    F.current.stop(), U(null), V(""), I(Q);
    try {
      Q === "phrase" ? await F.current.play(G) : await F.current.loop(W.map((ne) => ne.midi), (ne) => {
        K === L.current && U(ne);
      }, h === 2 ? b : hs);
    } catch (ne) {
      K === L.current && V(Ya(ne));
    } finally {
      K === L.current && (I(null), U(null));
    }
  }
  function x() {
    q();
    const Q = Math.min(4, h + 1);
    if (k(Q), y(!1), T("roots"), Q > j) {
      p((ne) => ({ ...ne, [s]: Q }));
      const K = s === 1 ? ar : s === 2 ? $a : Kl;
      try {
        localStorage.setItem(K, String(Q));
      } catch {
      }
    }
  }
  function re(Q) {
    Q > j || (q(), k(Q), y(!1), T("roots"));
  }
  function he(Q) {
    if (!(Q === 2 && f[1] < 4) && !(Q === 3 && En(Fa) < 4)) {
      q(), d(!1), o(Q), k(f[Q]), y(!1), T("roots"), V("");
      try {
        localStorage.setItem(Ba, String(Q));
      } catch {
      }
    }
  }
  function Se() {
    if (!(f[2] < 4)) {
      q(), d(!0), y(!1), V("");
      try {
        localStorage.setItem(Ba, "bridge");
      } catch {
      }
    }
  }
  return c ? /* @__PURE__ */ a.jsx(yk, { onBack: i, onPosition: he }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      q(), i();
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
      le,
      " · 6 kieltä"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": s === 1, onClick: () => he(1), children: "Positio 1" }),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": s === 2,
          disabled: f[1] < 4,
          onClick: () => he(2),
          children: "Positio 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          disabled: f[2] < 4,
          onClick: Se,
          children: "Yhdistä 1 + 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": s === 3,
          disabled: En(Fa) < 4,
          onClick: () => he(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${s} harjoitukset`, children: Ul.map((Q, K) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: K === h ? "journey-step current" : "journey-step",
        "aria-current": K === h ? "step" : void 0,
        disabled: K > j,
        onClick: () => re(K),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: K > j ? "🔒" : K < j ? "✓" : K + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: K === 4 ? `Positio ${s} harjoiteltu` : Q.title })
        ]
      },
      Q.title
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
              disabled: b <= lu,
              onClick: () => ie(b - 5),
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
              disabled: b >= uu,
              onClick: () => ie(b + 5),
              children: "+ 5"
            }
          ),
          b !== hs && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => ie(hs),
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
              onClick: () => w === "loop" ? q() : void C("loop"),
              children: w === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          s !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => w === "phrase" ? q() : void C("phrase"), children: w === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        h !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: w === "loop" ? ce && h < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Pe(ce.midi, !1, !0)} · ${Xt[ce.string]}-kieli, nauha ${ce.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        B && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: B }),
        h >= 1 && h <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          h === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => y((Q) => !Q), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => re(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          h === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Af.map((Q) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: Q.value,
                    checked: S === Q.value,
                    onChange: () => T(Q.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: Q.label })
              ] }, Q.value))
            ] }),
            s !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              C("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(hi, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: le, fixed: "box" }, marks: te, disabled: !0, follow: "playing", playback: w, caption: `A-mollipentatoninen, positio ${s}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            h < 2 ? "Vihreällä merkitty A on pohjasävel." : h === 3 ? Af.find((Q) => Q.value === S).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        h === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(hi, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: le, fixed: "box" }, marks: te, disabled: !0, follow: "playing", playback: w, caption: `Position ${s} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        s === 1 && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
          wu,
          {
            pieceId: "wayfaring",
            stage: h === 1 ? "fingering" : "memory",
            onBeforePlay: q,
            stopHandleRef: O
          },
          `wayfaring:${h}`
        ),
        h === 3 && /* @__PURE__ */ a.jsx(kh, {}, s),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: h === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : h === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : h === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: x, children: h === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      h === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: s === 1 ? "Valmis seuraavaan positioon" : s === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: s === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : s === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => re(2), children: "Kertaa muistiharjoitus" }),
        s === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => he(2), children: "Siirry positioon 2 →" }) : s === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Se, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => he(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        f[1] < 4 ? "🔒 Positio 2" : f[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        f[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        En(Fa) < 4 ? "🔒 Positio 3" : f[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const wk = ["ionian", "aeolian"], cs = {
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
}, Eh = (i) => "musiikin-kartta:moodipolku:" + i + ":v1", Ch = "musiikin-kartta:moodipolku:active:v1", Sk = (i) => {
  const s = cs[i].positions;
  return [...s, ...s.slice(1, -1).reverse()];
}, Nk = (i) => [...Sk(i), cs[i].positions[0]], Pf = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ia(i) {
  try {
    const s = Number(localStorage.getItem(Eh(i)));
    return Number.isInteger(s) ? Math.max(0, Math.min(5, s)) : 0;
  } catch {
    return 0;
  }
}
function Rf() {
  try {
    return localStorage.getItem(Ch) === "aeolian" && Ia("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function Ek({ onBack: i }) {
  const [s, o] = _.useState(Rf), [c, d] = _.useState(() => ({
    ionian: Ia("ionian"),
    aeolian: Ia("aeolian")
  })), [f, p] = _.useState(() => Ia(Rf())), [h, k] = _.useState(null), [j, v] = _.useState(null), [y, S] = _.useState(!1), [T, b] = _.useState("roots"), [N, w] = _.useState(""), [I, D] = _.useState(null), [U, B] = _.useState(null), V = _.useRef(new vr()), F = _.useRef(0), L = _.useRef(null), O = cs[s], ie = Nk(s), q = h === "scale" && j !== null ? ie[j] : null;
  function xe() {
    L.current?.(), F.current++, V.current.stop(), k(null), v(null);
  }
  _.useEffect(() => {
    const x = () => {
      document.hidden && (F.current++, V.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", x), () => {
      document.removeEventListener("visibilitychange", x), F.current++, V.current.stop();
    };
  }, []);
  async function H(x, re, he = !1) {
    L.current?.();
    const Se = ++F.current;
    V.current.stop(), v(null), w(""), k(x);
    try {
      const Q = he ? await V.current.loop(re, void 0, 75) : await V.current.play(re, (K) => {
        Se === F.current && x === "scale" && v(K);
      });
      return Se === F.current && Q;
    } catch (Q) {
      return Se === F.current && w(Ya(Q)), !1;
    } finally {
      Se === F.current && (k(null), v(null));
    }
  }
  function W(x) {
    x > c[s] || (xe(), p(x), D(null), B(null), S(!1), b("roots"), w(""));
  }
  function ce() {
    xe();
    const x = Math.min(5, f + 1);
    if (p(x), D(null), B(null), S(!1), b("roots"), x > c[s]) {
      d((re) => ({ ...re, [s]: x }));
      try {
        localStorage.setItem(Eh(s), String(x));
      } catch {
      }
    }
  }
  function G(x) {
    if (!(x === "aeolian" && c.ionian < 5)) {
      xe(), o(x), p(c[x]), D(null), B(null), S(!1), b("roots"), w("");
      try {
        localStorage.setItem(Ch, x);
      } catch {
      }
    }
  }
  async function ue() {
    xe(), B(null), D(null);
    const x = Math.random() < 0.5 ? "ionian" : "aeolian";
    await H("comparison", cs[x].phrase) && D(x);
  }
  const le = (x) => Ve(x) === O.tonic, Y = O.positions.filter((x) => f < 2 ? !0 : f === 2 ? y && le(x.midi) : f === 4 ? T === "all" || T === "roots" && le(x.midi) : !1).map((x) => ({
    ...x,
    label: f === 2 || f === 4 && T === "roots" ? O.tonicName : Pe(x.midi),
    kind: q?.string === x.string && q.fret === x.fret ? "playing" : le(x.midi) ? "answer" : "shape"
  })), de = [...new Set(O.positions.map((x) => x.string))], te = Math.min(...O.positions.map((x) => x.fret)), C = Math.max(...O.positions.map((x) => x.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      xe(), i();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      wk.indexOf(s) + 1,
      " / 7"
    ] }),
    /* @__PURE__ */ a.jsxs("h2", { id: "mode-path-title", children: [
      O.title,
      " · ",
      O.alias
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: O.explanation }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: O.noteNames }),
      " · Pohjasävel ",
      O.tonicName,
      " · Yksi oktaavi"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava moodi", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": s === "ionian", onClick: () => G("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": s === "aeolian",
          disabled: c.ionian < 5,
          onClick: () => G("aeolian"),
          children: [
            "2. A-aiolinen ",
            c.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ a.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      Pf.map((x, re) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: f === re ? "journey-step current" : "journey-step",
          "aria-current": f === re ? "step" : void 0,
          disabled: re > c[s],
          onClick: () => W(re),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: re > c[s] ? "🔒" : re < c[s] ? "✓" : re + 1 }),
            /* @__PURE__ */ a.jsx("span", { children: x })
          ]
        },
        x
      )),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: f === 5 ? "journey-step current" : "journey-step",
          disabled: c[s] < 5,
          "aria-current": f === 5 ? "step" : void 0,
          onClick: () => W(5),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: c[s] === 5 ? "✓" : "🔒" }),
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
          O.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          O.contrast
        ] })
      ] }),
      f === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      f === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        O.tonicName,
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
            H("comparison", cs[I].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        I !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: U !== null || h !== null,
                onClick: () => B("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: U !== null || h !== null,
                onClick: () => B("aeolian"),
                children: "A"
              }
            )
          ] }),
          U !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            U === I ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            cs[I].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      f === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Soita ",
          O.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          O.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          O.tonicName,
          "-sävelkeskuksen. Vertaa myöhemmin, miten samat sävelet kuulostavat toisen moodin sointupulssin päällä."
        ] }),
        /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
          /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet" }),
          [
            ["roots", "Vain pohjasävelet"],
            ["all", "Kaikki sävelet"],
            ["none", "Ei vihjeitä"]
          ].map(([x, re]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: x,
                checked: T === x,
                onChange: () => b(x)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: re })
          ] }, x))
        ] })
      ] }),
      f === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => S((x) => !x), children: y ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      f < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": h === "scale",
          onClick: () => h === "scale" ? xe() : void H("scale", ie.map((x) => x.midi)),
          children: h === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      f === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": h === "accompaniment",
          onClick: () => h === "accompaniment" ? xe() : void H("accompaniment", O.accompaniment, !0),
          children: h === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      f < 2 && h === "scale" && q && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        Pe(q.midi, !1, !0),
        " · ",
        Xt[q.string],
        "-kieli, nauha ",
        q.fret,
        "."
      ] }),
      f !== 3 && f !== 5 && /* @__PURE__ */ a.jsx(
        hi,
        {
          area: { strings: de, min: te, max: C, fixed: "box" },
          marks: Y,
          follow: "playing",
          playback: h,
          disabled: !0,
          caption: O.title + " – yhden oktaavin sormitus"
        }
      ),
      s === "ionian" && (f === 1 || f === 2) && /* @__PURE__ */ a.jsx(
        wu,
        {
          pieceId: "nooa",
          stage: f === 1 ? "fingering" : "memory",
          onBeforePlay: xe,
          stopHandleRef: L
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
          O.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => W(2), children: "Kertaa muistiharjoitus" }),
        s === "ionian" && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => G("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        s === "aeolian" && /* @__PURE__ */ a.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function Ck({ onBack: i }) {
  const [s, o] = _.useState(null);
  return s === "pentatonic" ? /* @__PURE__ */ a.jsx(xk, { onBack: () => o(null) }) : s === "modes" ? /* @__PURE__ */ a.jsx(Ek, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const ir = [0, 2, 4, 5, 7, 9, 11], _a = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function Tk({ onBack: i }) {
  const [s, o] = _.useState(0), [c, d] = _.useState([]), [f, p] = _.useState(!1), [h, k] = _.useState(""), [j, v] = _.useState(0), y = s >= ir.length, S = ir[Math.min(s, ir.length - 1)], T = ys(_a.strings, _a.min, _a.max).filter((V) => Ve(V.midi) === S), b = T.filter((V) => !c.includes(Ue(V))), N = b.length === 0 && !y, w = !N && f ? b[0] : void 0, I = [
    ...T.filter((V) => c.includes(Ue(V))).map((V) => ({ ...V, kind: "answer", label: Pe(V.midi) })),
    ...w ? [{ ...w, kind: "anchor", label: "?" }] : []
  ];
  function D(V) {
    if (y || N) return;
    const F = Ue(V);
    if (Ve(V.midi) !== S) {
      v((ie) => ie + 1), k(`Valitsit sävelen ${Pe(V.midi)}. Etsi ${Pe(S)}.`);
      return;
    }
    if (c.includes(F)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const L = [...c, F];
    d(L), p(!1);
    const O = T.length - L.length;
    k(O ? `Oikein! ${Pe(S)} löytyi ${Xt[V.string]}-kieleltä (${Li(V.fret)}). Vielä ${O}.` : `Löysit kaikki ${T.length} ${Pe(S)}-säveltä tällä alueella.`);
  }
  function U() {
    N && (o((V) => V + 1), d([]), p(!1), k(""));
  }
  function B() {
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
        j ? `Vääriä valintoja yhteensä ${j}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: B, children: "Harjoittele uudelleen" }) })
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
          ir.length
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
        T.length
      ] }),
      /* @__PURE__ */ a.jsx(
        hi,
        {
          area: _a,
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
            onClick: () => p((V) => !V),
            children: f ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        N && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: U, children: s === ir.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const Mk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Gl = ["C", "G", "D", "Em"], Lf = ["C", "G", "D", "Em", "Am", "E", "A"], bk = { min: 0, max: 3, fixed: "" };
function Of(i) {
  const s = [...i];
  for (let o = s.length - 1; o > 0; o--) {
    const c = Math.floor(Math.random() * (o + 1));
    [s[o], s[c]] = [s[c], s[o]];
  }
  return s;
}
function _k({ onBack: i }) {
  const [s, o] = _.useState(4), [c, d] = _.useState(() => Of(Gl)), [f, p] = _.useState(0), [h, k] = _.useState(null), [j, v] = _.useState([]), [y, S] = _.useState(0), T = f >= c.length, b = Mk[c[Math.min(f, c.length - 1)]], N = s === 4 ? Gl : Lf, w = b.frets.flatMap((L, O) => L === null ? [] : [O]), I = b.frets.flatMap((L, O) => L === null ? [O] : []), D = { ...bk, strings: w }, U = b.frets.flatMap((L, O) => L === null ? [] : [{
    ...Fe(O, L),
    kind: L === 0 ? "anchor" : "shape",
    label: L === 0 ? "○" : "●"
  }]);
  function B(L = s) {
    o(L), d(Of(L === 4 ? Gl : Lf)), p(0), k(null), v([]), S(0);
  }
  function V(L) {
    h || T || j.includes(L) || (L === b.name ? k(L) : (v((O) => [...O, L]), S((O) => O + 1)));
  }
  function F() {
    h && (p((L) => L + 1), k(null), v([]));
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
            checked: s === 7,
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
        s,
        " sointua. ",
        y ? `Vääriä valintoja yhteensä ${y}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => B(), children: "Harjoittele uudelleen" }) })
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
        hi,
        {
          area: D,
          marks: U,
          mutedStrings: I,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: N.map((L) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: h === L ? "right" : j.includes(L) ? "wrong" : "",
          disabled: !!h || j.includes(L),
          "aria-pressed": h === L,
          onClick: () => V(L),
          children: L
        },
        L
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: h ? "feedback good" : j.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: h ? `Oikein! Tämä on ${b.name}-sointu.` : j.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      h && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: F, children: f === c.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const ge = (i, s) => ({ first: i, ...s ? { second: s } : {} }), ms = () => [
  ge("Gm", "F"),
  ge("Gm"),
  ge("B♭", "F"),
  ge("Gm"),
  ge("Gm", "F"),
  ge("Gm"),
  ge("E♭", "F"),
  ge("Gm")
], ps = () => [
  ge("B♭", "F"),
  ge("Gm", "Dm"),
  ge("E♭", "F"),
  ge("Gm", "Dm")
], vs = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], Th = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], Ak = [
  { id: "intro", title: "Intro", start: 0, bars: [ge("Gm", "F"), ge("Gm"), ge("B♭", "F"), ge("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ms(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...ps(), ge("E♭"), { ...ge("E♭"), passingBass: "F" }],
    lyrics: vs,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [ge("Gm", "F"), ge("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: ms(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...ps(), ge("E♭"), ge("F")],
    lyrics: vs
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 122,
    bars: [ge("Gm"), ge("Dm"), ge("F"), ge("C"), ge("Gm"), ge("Dm"), ge("E♭"), ge("F")]
  },
  {
    id: "verse3",
    title: "Väliosa (laulu)",
    start: 151,
    bars: ms(),
    lyrics: Th
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...ps(), ge("E♭", "F"), ge("Gm")],
    lyrics: vs
  },
  {
    id: "outro",
    title: "Outro",
    start: 201,
    bars: [
      ge("E♭", "F"),
      { ...ge("Gm"), possibleChord: "Dm" },
      ge("E♭", "F"),
      ge("Gm", "F"),
      { ...ge("Gm"), possibleChord: "Dm" },
      ge("Gm", "F"),
      ge("Gm")
    ],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Merkintä Dm? on epävarma kitaran sävelistä tehty tulkinta, ei vahvistettu sointu."
  }
], Pk = [
  { id: "intro", title: "Intro", start: 0, bars: [ge("Gm", "F"), ge("Gm"), ge("B♭", "F"), ge("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ms(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...ps(), ge("E♭"), ge("E♭")],
    lyrics: vs
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: ms(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...ps(), ge("E♭"), ge("F")],
    lyrics: vs
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 111,
    bars: [ge("Gm"), ge("Dm"), ge("F"), ge("C"), ge("Gm"), ge("Dm"), ge("E♭"), ge("F")]
  },
  // Tekninen huomio (ei näytetä käyttäjälle): basso on tauolla noin 2:23–2:44,
  // ja laulu sijoittuu tämän kitaravetoisen jakson päälle.
  {
    id: "verse3",
    title: "Väliosa (laulu, kitara)",
    start: 139,
    bars: ms(),
    lyrics: Th
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...ps(), ge("B♭", "F"), ge("Gm"), ge("E♭", "F"), ge("Gm")],
    lyrics: vs
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [ge("E♭", "F"), ge("Gm", "F"), ge("E♭", "F"), ge("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], gs = {
  acoustic: Ak,
  normal: Pk
}, Rk = "normal", cu = "yksi-sointu-kaksi-askelta", Su = {
  acoustic: cu + "-akustinen",
  normal: cu + "-normaali"
}, Mh = (i) => i === cu || Object.values(Su).includes(i ?? "");
function Lk(i) {
  const s = Object.entries(Su).find(([, o]) => o === i);
  return s ? s[0] : null;
}
const Ok = (i) => Su[i], $f = (i) => {
  const s = Math.max(0, Math.floor(Number.isFinite(i) ? i : 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
function Nu(i, s = "acoustic") {
  const o = gs[s], c = o[i], d = o[i + 1];
  return d ? (d.start - c.start) / c.bars.length : 240 / 69;
}
function bh(i, s = "acoustic") {
  const o = gs[s], c = Math.max(0, Number.isFinite(i) ? i : 0);
  let d = 0;
  for (let y = 1; y < o.length && !(c < o[y].start); y++)
    d = y;
  const f = o[d];
  let p = 0;
  for (; p + 1 < f.bars.length && c >= fr(d, p + 1, s); )
    p++;
  const h = fr(d, p, s), k = Nu(d, s) / 4;
  let j = 1;
  for (; j < 4 && c >= h + j * k; ) j++;
  const v = f.bars[p];
  return {
    section: f,
    sectionIndex: d,
    barIndex: p,
    beat: j,
    chord: v.second && j >= 3 ? v.second : v.first
  };
}
function fr(i, s, o = "acoustic") {
  return gs[o][i].start + Nu(i, o) * s;
}
function $k(i) {
  return gs[i].flatMap((s, o) => s.bars.flatMap((c, d) => {
    const f = fr(o, d, i), p = { section: s, sectionIndex: o, barIndex: d, part: "first", chord: c.first, time: f };
    if (!c.second) return [p];
    const h = Nu(o, i) / 2;
    return [p, { ...p, part: "second", chord: c.second, time: f + h }];
  }));
}
function Fk(i, s = "acoustic", o = !1) {
  const c = gs[s], d = bh(i, s), f = d.section.bars[d.barIndex], p = d.beat >= 3 && f.second ? "second" : "first", h = $k(s), k = h.findIndex((T) => T.sectionIndex === d.sectionIndex && T.barIndex === d.barIndex && T.part === p), v = [
    ...h.slice(k + 1).map((T) => ({ ...T, wrapped: !1 })),
    ...o ? h.slice(0, k + 1).map((T) => ({ ...T, wrapped: !0 })) : []
  ].find((T) => T.chord !== d.chord) ?? null;
  let y = null;
  const S = d.sectionIndex === c.length - 1;
  if (d.barIndex === d.section.bars.length - 1 && (!S || o)) {
    const T = S ? 0 : d.sectionIndex + 1, b = c[T], N = b.bars[0].first;
    y = {
      section: b,
      sectionIndex: T,
      firstChord: N,
      wrapped: S,
      continues: N === (f.second ?? f.first)
    };
  }
  return { nextChord: v, nextSection: y };
}
function Ik(i) {
  const s = i.filter((h) => h.lyrics?.length), o = (h) => 1 + (h.lyrics?.length ?? 0), c = s.reduce((h, k) => h + o(k), 0);
  let d = 0, f = 1 / 0, p = 0;
  for (let h = 0; h <= s.length; h++) {
    const k = Math.abs(c - 2 * p);
    (k < f || k === f && p >= c - p) && (d = h, f = k), h < s.length && (p += o(s[h]));
  }
  return [s.slice(0, d), s.slice(d)];
}
const du = ["Gm", "F", "B♭", "E♭", "Dm", "C"], _h = "musiikin-kartta:kappale-sointuvihjeet:v1", Da = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, Ff = {
  showChords: !0,
  level: 0,
  fadeOrder: Da
};
function Aa(i, s) {
  return !s.showChords || s.level >= s.fadeOrder[i];
}
function If(i) {
  if (!i) return { ...Ff, fadeOrder: { ...Da } };
  try {
    const s = JSON.parse(i);
    if (!s || typeof s != "object") throw new Error("Invalid settings");
    const o = s, c = o.level, d = { ...Da }, f = o.fadeOrder;
    if (f && typeof f == "object") {
      const p = f;
      for (const h of du)
        [1, 2, 3, 4].includes(p[h]) && (d[h] = p[h]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof c == "number" && [0, 1, 2, 3, 4].includes(c) ? c : 0,
      fadeOrder: d
    };
  } catch {
    return { ...Ff, fadeOrder: { ...Da } };
  }
}
function Dk() {
  try {
    return If(localStorage.getItem(_h));
  } catch {
    return If(null);
  }
}
const zk = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Vk(i) {
  const s = zk.exec(i.trim());
  if (!s) return i;
  const [, o, , c = "", d = ""] = s;
  return o + "5" + c + d;
}
const Bk = (i, s) => s === "power" ? Vk(i) : i, Kk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Uk = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Hk({ version: i, position: s, loop: o = !1, onSeek: c }) {
  const [d, f] = _.useState(Dk), [p, h] = _.useState(null), [k, j] = _.useState(!1), [v, y] = _.useState("full"), S = (G) => Bk(G, v), T = gs[i], b = bh(s, i), { section: N, sectionIndex: w, barIndex: I, beat: D, chord: U } = b, B = D >= 3 && N.bars[I].second ? "second" : "first", V = (G, ue, le) => `${i}:${G}:${ue}:${le}`, F = (G, ue) => V(N.id, G, ue), L = F(I, B), O = Aa(U, d), ie = O && p === L, q = (G, ue, le) => !Aa(G, d) || p === F(ue, le), xe = d.showChords && d.level === 0, H = du.filter((G) => Aa(G, d)).length, { nextSection: W } = Fk(s, i, o), ce = !!W && Aa(W.firstChord, d);
  return _.useEffect(() => {
    h(null);
  }, [L]), _.useEffect(() => {
    try {
      localStorage.setItem(_h, JSON.stringify(d));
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
            onChange: (G) => {
              f((ue) => ({ ...ue, showChords: G.target.checked })), h(null);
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
            onChange: (G) => j(G.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([G, ue]) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "radio",
              name: "song-chord-display",
              value: G,
              checked: v === G,
              onChange: () => y(G)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: ue })
        ] }, G))
      ] }),
      /* @__PURE__ */ a.jsxs("label", { className: "song-hint-level", htmlFor: "song-hint-level", children: [
        "Harjoitustaso",
        /* @__PURE__ */ a.jsx(
          "select",
          {
            id: "song-hint-level",
            value: d.level,
            disabled: !d.showChords,
            onChange: (G) => {
              const ue = Number(G.target.value);
              f((le) => ({ ...le, level: ue })), h(null);
            },
            children: Kk.map((G) => /* @__PURE__ */ a.jsx("option", { value: G.value, children: G.label }, G.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: H === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${H}/6 sointua` })
    ] }),
    d.showChords && d.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: du.map((G) => /* @__PURE__ */ a.jsxs("label", { children: [
        G,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": G + ": piilotusvaihe",
            value: d.fadeOrder[G],
            onChange: (ue) => {
              const le = Number(ue.target.value);
              f((Y) => ({ ...Y, fadeOrder: { ...Y.fadeOrder, [G]: le } })), h(null);
            },
            children: Uk.map((ue) => /* @__PURE__ */ a.jsx("option", { value: ue.value, children: ue.label }, ue.value))
          }
        )
      ] }, G)) })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "song-chord-toolbar", children: [
      /* @__PURE__ */ a.jsxs("label", { htmlFor: "song-section-jump", children: [
        "Harjoiteltava osa",
        /* @__PURE__ */ a.jsx(
          "select",
          {
            id: "song-section-jump",
            value: N.id,
            onChange: (G) => {
              const ue = T.find((le) => le.id === G.target.value);
              ue && c(ue.start);
            },
            children: T.map((G) => /* @__PURE__ */ a.jsxs("option", { value: G.id, children: [
              $f(G.start),
              " · ",
              G.title
            ] }, G.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          O && !ie ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: O && !ie ? "?" : S(U) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            N.title,
            ", tahti ",
            I + 1,
            ", isku ",
            D,
            "/4"
          ] }),
          O && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => h(ie ? null : L),
              children: ie ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        W && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: ce ? "?" : S(W.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": N.title + ": tahdit", children: N.bars.map((G, ue) => {
      const le = ue === I, Y = le && (D < 3 || !G.second), de = le && D >= 3 && !!G.second, te = q(G.first, ue, "first"), C = G.second ? q(G.second, ue, "second") : !1, x = (te ? S(G.first) : "sointu piilossa") + (G.second ? " " + (C ? S(G.second) : "sointu piilossa") : "") + (xe && G.passingBass ? " (basson kulku " + G.passingBass + ")" : "") + (xe && G.possibleChord ? " (" + S(G.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (le ? " active" : ""),
          "aria-pressed": le,
          "aria-label": "Tahti " + (ue + 1) + ": " + x + ". Siirry kohtaan " + $f(fr(w, ue, i)),
          onClick: () => c(fr(w, ue, i)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              ue + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: Y && te ? "now" : "", children: te ? S(G.first) : "?" }),
              G.second && /* @__PURE__ */ a.jsx("strong", { className: de && C ? "now" : "", children: C ? S(G.second) : "?" })
            ] }),
            xe && G.passingBass && /* @__PURE__ */ a.jsxs("small", { children: [
              "Basso: (",
              G.passingBass,
              "), isku 4"
            ] }),
            xe && G.possibleChord && /* @__PURE__ */ a.jsxs("small", { children: [
              "Mahdollinen (",
              S(G.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        ue
      );
    }) }),
    k ? /* @__PURE__ */ a.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ a.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: Ik(T).map((G, ue) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: G.map((le) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ a.jsx("h5", { children: le.title }),
        le.lyrics?.map((Y, de) => /* @__PURE__ */ a.jsx("p", { children: Y }, de))
      ] }, le.id)) }, ue)) }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : N.lyrics && /* @__PURE__ */ a.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ a.jsxs("h4", { children: [
        N.title,
        ": sanat"
      ] }),
      N.lyrics.map((G, ue) => /* @__PURE__ */ a.jsx("p", { children: G }, ue))
    ] }),
    xe && N.note && /* @__PURE__ */ a.jsx("p", { className: "song-chord-note", children: N.note })
  ] });
}
const Ka = 7, Gk = { name: "bluesasteikko", base: De.SCALES.mp.base, add: [[6, "♭5"]] }, Wl = [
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
    scale: Gk,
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
function Wk(i) {
  return De.scaleNotes(i).map(([s, o]) => De.noteName(Ka, s, o));
}
const Ah = (i) => i === "pentatonic" ? 5 : 7;
function Qk(i, s, o) {
  const c = s.filter((h) => h >= 1 && h <= Ah(i.system)), d = De.fingeringBoxes(Ka, i.scale, i.system, c, o);
  if (i.id !== "blues") return d;
  const f = i.scale.add.map(([h]) => (Ka + h) % 12), p = (h, k) => k >= 0 && k <= o && f.includes((De.OPEN_PITCHES[h] + k) % 12);
  return d.map((h) => ({ ...h, positions: h.positions.map((k) => {
    const j = k.strings.map((y, S) => {
      if (!y.length) return y;
      const T = y[y.length - 1];
      return p(S, T + 1) ? [...y.slice(0, -1), T + 1] : y;
    }), v = j.flat();
    return { ...k, strings: j, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const Df = 17;
function Yk({ open: i }) {
  const [s, o] = _.useState("mp"), [c, d] = _.useState({ pentatonic: [], "3nps": [] }), [f, p] = _.useState(!1), [h, k] = _.useState(!1), j = _.useRef(null), v = Wl.find((w) => w.id === s) ?? Wl[0], y = c[v.system], S = Qk(v, y, Df), T = S.some((w) => w.positions.length > 0), b = De.renderBoard(Ka, v.scale, Df, {
    automatic: !0,
    boxes: S,
    onlyBoxNotes: T && f,
    label: v.title + (y.length ? ", " + y.map((w) => "boksi " + w).join(", ") : "")
  });
  _.useEffect(() => {
    const w = j.current;
    !w || !i || S.length === 1 && De.revealPositions(w, ".box-highlight");
  }, [b, i]);
  function N(w, I) {
    d((D) => ({ ...D, [v.system]: I ? [...D[v.system], w].sort((U, B) => U - B) : D[v.system].filter((U) => U !== w) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: s, onChange: (w) => o(w.target.value), children: Wl.map((w) => /* @__PURE__ */ a.jsx("option", { value: w.id, children: w.title }, w.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Wk(v.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "song-scale-note", children: v.note }),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: j,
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
      /* @__PURE__ */ a.jsx("summary", { onClick: (w) => {
        w.preventDefault(), k((I) => !I);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: Ah(v.system) }, (w, I) => I + 1).map((w) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": w, children: [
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
            checked: T && f,
            disabled: !T,
            onChange: (w) => p(w.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: T ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
let Ph = null;
function Jk() {
  return Lk(new URLSearchParams(location.search).get("kappale")) ?? Ph ?? Rk;
}
function Xk(i) {
  Ph = i;
  const s = new URL(location.href);
  Mh(s.searchParams.get("kappale")) && (s.searchParams.set("kappale", Ok(i)), history.replaceState(history.state, "", s.pathname + s.search + s.hash));
}
const Zk = {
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
}, zf = 1e-3;
function Vf(i, s) {
  try {
    i.currentTime = s;
  } catch {
  }
}
function Bf(i) {
  if (!Number.isFinite(i) || i < 0) return "0:00";
  const s = Math.floor(i);
  return String(Math.floor(s / 60)) + ":" + String(s % 60).padStart(2, "0");
}
function qk({ onBack: i }) {
  const s = _.useRef(null), o = _.useRef(null), c = _.useRef(null), d = _.useRef(0), f = _.useRef(new vh()), p = _.useRef(null), [h, k] = _.useState(Jk), j = Zk[h], [v, y] = _.useState(!1), [S, T] = _.useState(!0), [b, N] = _.useState(!0), [w, I] = _.useState(!1), [D, U] = _.useState(!1), [B, V] = _.useState(!1), [F, L] = _.useState(Tv), [O] = _.useState(() => Dv()), ie = _.useRef(null), [q, xe] = _.useState(""), [H, W] = _.useState(0), [ce, G] = _.useState(0), [ue, le] = _.useState("");
  function Y(z = !1, se) {
    const oe = s.current;
    if (oe)
      for (const fe of [o.current, c.current])
        fe && (!se || fe === se) && f.current.align(oe, fe, z);
  }
  function de() {
    return [
      ["backing", s.current, !0],
      ["guitar", o.current, S],
      ["vocals", c.current, b]
    ];
  }
  function te(z = F, se) {
    for (const [oe, fe, Ee] of de()) {
      if (!fe) continue;
      const Ne = pf(oe, z, se?.[oe] ?? Ee);
      if (O === "webaudio" && ie.current?.routed(fe))
        ie.current.setLevel(fe, Ne);
      else
        try {
          fe.volume = pf(oe, z);
        } catch {
        }
    }
  }
  function C(z) {
    L(z), Mv(z), te(z);
  }
  function x() {
    d.current++, s.current?.pause(), o.current?.pause(), c.current?.pause(), y(!1);
  }
  function re(z) {
    if (z !== h) {
      p.current = null, x();
      for (const se of [s.current, o.current, c.current])
        if (se)
          try {
            se.currentTime = 0;
          } catch {
          }
      W(0), G(0), le(""), k(z), Xk(z);
    }
  }
  function he(z) {
    const se = s.current;
    if (!se || !Number.isFinite(z)) return;
    const oe = Math.max(0, Math.min(z, Number.isFinite(se.duration) ? se.duration : z));
    p.current = oe, W(oe), Vf(se, oe);
  }
  function Se(z) {
    const se = p.current;
    if (se === null || z !== s.current || z.seeking) return;
    const oe = Number.isFinite(z.duration) ? Math.min(se, z.duration) : se;
    if (oe !== se && (p.current = oe, W(oe)), Math.abs(z.currentTime - oe) < zf) return;
    const fe = z.seekable;
    for (let Ee = 0; Ee < fe.length; Ee++)
      if (fe.start(Ee) <= oe && oe <= fe.end(Ee)) {
        Vf(z, oe);
        return;
      }
  }
  function Q(z) {
    if (z !== s.current) return;
    const se = p.current;
    if (se === null)
      W(z.currentTime);
    else if (z.readyState >= 1 && !z.seeking && Math.abs(z.currentTime - se) < zf) {
      p.current = null, Y(!0);
      return;
    }
    z.paused || Y();
  }
  async function K() {
    const z = s.current, se = o.current, oe = c.current;
    if (!z || !se || !oe) return;
    if (v) {
      x();
      return;
    }
    le("");
    const fe = p.current ?? z.currentTime;
    if (Number.isFinite(z.duration) && fe >= z.duration - 0.05 && he(0), Se(z), O === "webaudio") {
      const Ne = ie.current ??= new Bv(), Re = Ne.unlock() && [z, se, oe].map((Xe) => Ne.route(Xe)).every(Boolean);
      xe(Re ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Ne.lastError);
    }
    te(), se.muted = !S, oe.muted = !b, Y(!0);
    const Ee = ++d.current;
    try {
      S || se.pause(), b || oe.pause();
      const Ne = [z.play(), ...S ? [se.play()] : [], ...b ? [oe.play()] : []];
      if (await Promise.all(Ne), Ee !== d.current) return;
      if (Y(), y(!0), O === "webaudio" && ie.current?.routed(z)) {
        const Re = ie.current;
        setTimeout(() => {
          Ee === d.current && Re.state !== "running" && le(`Ääni ei käynnistynyt (Web Audio: ${Re.state}). Pysäytä ja soita uudelleen.${Re.lastError ? " " + Re.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (Ee !== d.current) return;
      x(), le("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function ne(z, se, oe) {
    if (!z) return;
    if (z.muted = !se, !se) {
      z.pause();
      return;
    }
    !s.current || !v || (Y(!0, z), z.play().catch(() => le(oe + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function Z(z) {
    T(z), te(F, { guitar: z }), ne(o.current, z, "Kitararaita");
  }
  function ke(z) {
    N(z), te(F, { vocals: z }), ne(c.current, z, "Lauluraita");
  }
  return _.useEffect(() => {
    const z = () => {
      document.hidden && x();
    };
    return document.addEventListener("visibilitychange", z), () => {
      document.removeEventListener("visibilitychange", z), d.current++, s.current?.pause(), o.current?.pause(), c.current?.pause(), ie.current?.close();
    };
  }, []), _.useEffect(() => {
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
          onChange: (z) => re(z.target.value),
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
          j.label,
          " · ",
          j.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          K();
        }, children: v ? "■ Tauko" : "▶ Soita kappale" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: ce > 0 ? ce : 1,
            step: 0.1,
            value: Math.min(H, ce > 0 ? ce : 1),
            disabled: ce <= 0,
            onChange: (z) => he(Number(z.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          Bf(H),
          " / ",
          Bf(ce)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: S,
              onChange: (z) => Z(z.target.checked)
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
              onChange: (z) => ke(z.target.checked)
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
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": O, children: [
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
      q && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: q }),
      /* @__PURE__ */ a.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ a.jsxs("a", { href: j.download, download: j.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ a.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ a.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          j.label,
          ", koko kappale · ",
          j.downloadSize
        ] })
      ] }),
      ue && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: ue }),
      /* @__PURE__ */ a.jsx(
        "audio",
        {
          ref: s,
          src: j.backing,
          preload: "metadata",
          loop: w,
          onLoadedMetadata: (z) => {
            z.currentTarget === s.current && (G(z.currentTarget.duration), Se(z.currentTarget));
          },
          onProgress: (z) => Se(z.currentTarget),
          onCanPlay: (z) => Se(z.currentTarget),
          onTimeUpdate: (z) => Q(z.currentTarget),
          onEnded: (z) => {
            z.currentTarget !== s.current || z.currentTarget.loop || (p.current = null, o.current?.pause(), c.current?.pause(), y(!1), W(z.currentTarget.duration));
          },
          onPause: (z) => {
            z.currentTarget === s.current && y(!1);
          },
          onError: () => le(j.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
        },
        h + "-backing"
      ),
      /* @__PURE__ */ a.jsx(
        "audio",
        {
          ref: o,
          src: j.guitar,
          preload: "metadata",
          muted: !S,
          loop: w,
          onLoadedMetadata: () => {
            s.current?.paused && Y(!0);
          },
          onError: () => le(j.label + ": kitararaita puuttuu tai ei lataudu.")
        },
        h + "-guitar"
      ),
      /* @__PURE__ */ a.jsx(
        "audio",
        {
          ref: c,
          src: j.vocals,
          preload: "metadata",
          muted: !b,
          loop: w,
          onLoadedMetadata: () => {
            s.current?.paused && Y(!0);
          },
          onError: () => le(j.label + ": lauluraita puuttuu tai ei lataudu.")
        },
        h + "-vocals"
      )
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: D, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (z) => {
        z.preventDefault(), U((se) => !se);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(Hk, { version: h, position: H, loop: w, onSeek: he })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: B, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (z) => {
        z.preventDefault(), V((se) => !se);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(Yk, { open: B })
    ] })
  ] });
}
const fu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, za = (i, s = 1) => i.toFixed(s).replace(".", ",").replace("-", "−"), Rh = (i) => {
  const s = Math.round(i);
  return (s > 0 ? "+" : s < 0 ? "−" : "±") + Math.abs(s);
}, hu = (i) => i ? i.label || "Järjestelmän oletustulo" : "";
function ey(i, s, o, c) {
  if (c) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (i) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${hu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function Lh({ frame: i, threshold: s }) {
  const o = i?.rms ?? 0, c = ks(o), d = (i?.peak ?? 0) >= 0.98 ? "clip" : o >= s ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${d}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, c)),
      "aria-valuetext": `${za(Math.max(-60, c), 0)} desibeliä${o >= s ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${jf(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${jf(s) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function ty({ mic: i, frame: s, heard: o, s: c, now: d }) {
  const f = jh(i.phase, s), p = o && d - o.at < 1500 ? o : null, h = f === "pitch" || f === "untuned" || p ? p ? `Kuulen: ${Pe(p.midi, c.flats, !0)} · ${Rh(p.cents)} senttiä${p.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : f === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : f === "silent" ? "Kuuntelen… soita sävel" : fu[f];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${f}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: h }),
    i.phase === "on" && /* @__PURE__ */ a.jsx(Lh, { frame: s, threshold: c.minRms })
  ] });
}
function ny({ mic: i, frame: s, heard: o, accepted: c, now: d, s: f, change: p, devices: h, locked: k, calibrating: j, calibration: v, onTest: y, onStop: S, onCalibrate: T }) {
  const b = _.useId(), N = jh(i.phase, s), w = i.purpose === "test" && i.phase !== "off" && i.phase !== "error", I = i.phase === "on", D = o && d - o.at < 1500 ? o : null, U = D && (N === "pitch" || N === "untuned"), B = I && (s?.peak ?? 0) >= 0.98, V = i.phase === "error" ? [] : ey(N, f, i.info, B), F = !f.device || h.some((O) => O.deviceId === f.device), L = (O, ie) => p({ ...f, [O]: ie });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${b}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: f.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${N}`, "data-testid": "mic-state", "data-reading": N, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      i.phase === "error" ? i.error : fu[N],
      N === "pitch" && D ? ` ${Pe(D.midi, f.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: i.phase === "on" ? `Mikrofoni kuuntelee: ${hu(i.info)}.` : i.phase === "error" ? i.error : fu[i.phase] }),
    i.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    I && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          hu(i.info),
          i.info && i.info.channels > 1 ? ` · kanava ${(s?.channel ?? 0) + 1}/${i.info.channels}` : "",
          i.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(Lh, { frame: s, threshold: f.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            za(Math.max(-60, ks(s?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: D ? Pe(D.midi, f.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: D ? `${za(D.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: D ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          Rh(D.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${D.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, D.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: D ? `${Math.round(D.clarity * 100)} %` : s?.clarity !== void 0 && N === "noise" ? `${Math.round(s.clarity * 100)} % · alle rajan ${Math.round(f.clarity * 100)} %` : "–" })
      ] })
    ] }),
    I && c && d - c.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Pe(c.midi, f.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    V.length > 0 && I && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: V.map((O) => /* @__PURE__ */ a.jsx("li", { children: O }, O)) }),
    i.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      w ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: S, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: f.input === "mic" && i.phase !== "on" ? "primary" : "", disabled: k, onClick: y, children: "Testaa mikrofoni" }),
      w && I && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: j, onClick: T, children: j ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && i.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${b}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${b}-device`, value: f.device, onChange: (O) => L("device", O.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !F && /* @__PURE__ */ a.jsx("option", { value: f.device, children: "Aiemmin valittu laite" }),
              h.map((O, ie) => /* @__PURE__ */ a.jsx("option", { value: O.deviceId, children: O.label || `Äänitulo ${ie + 1}` }, O.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-rms`, children: [
              "Äänikynnys · ",
              za(ks(f.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: f.minRms, onChange: (O) => L("minRms", Number(O.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(f.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: f.clarity, onChange: (O) => L("clarity", Number(O.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-stability`, children: [
              "Vakaa sävel vähintään · ",
              f.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-stability`, type: "range", min: "120", max: "800", step: "20", value: f.stability, onChange: (O) => L("stability", Number(O.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-cents`, children: [
              "Vireen toleranssi · ±",
              f.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-cents`, type: "range", min: "10", max: "45", step: "1", value: f.cents, onChange: (O) => L("cents", Number(O.target.value)) })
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
function iy(i, s) {
  const o = new Blob([JSON.stringify(s, null, 2)], { type: "application/json" }), c = URL.createObjectURL(o), d = document.createElement("a");
  d.href = c, d.download = i, d.click(), setTimeout(() => URL.revokeObjectURL(c), 1e3);
}
function sy({ notice: i, label: s, file: o, actions: c, unknownRemoval: d, disabled: f = !1, changed: p }) {
  const { kept: h, ambiguous: k, unknown: j } = i, v = h.filter((w) => w.reason !== "tuntematon").length, y = h.length - v;
  if (!h.length && !k && !j) return null;
  const S = async () => iy(o, await c.exportEvidence()), T = Yp(i), b = async () => {
    const I = [v === 1 ? "tallessa oleva eriävä kopio" : v > 1 ? `${v} tallessa olevaa eriävää kopiota` : "", k ? `epäselvän tallennuksen merkintä (revisio ${k.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${s}: poistetaanko ${I}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await c.forget(T), p?.());
  }, N = async () => {
    const w = j?.where === "peili" ? "yhteensopivuuskopio" : "tallenne";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${w} (${s})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${d} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await c.replace?.(), p?.());
  };
  return /* @__PURE__ */ a.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    j && /* @__PURE__ */ a.jsxs("p", { children: [
      j.where === "peili" ? `${s}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${s}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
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
      j && c.replace && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: f, onClick: () => {
        N();
      }, children: j.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (v > 0 || k) && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: f, onClick: () => {
        b();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
const ry = (i) => i.mode === "scale" ? De.scaleNotes(De.SCALES[i.scale]) : Ri[i.mode === "caged" ? "maj" : i.chord].tones, Kf = (i, s) => ry(i).find(([o]) => o === s)?.[1], Oh = (i) => i.mode === "scale" || i.mode === "chord" || i.mode === "caged", ay = (i) => i.direction === "up" ? "ylöspäin" : "alaspäin";
function oy(i, s) {
  return s.choices === "note" ? "Valitse sävelnimi." : s.choices === "degree" ? "Valitse aste." : i.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function ly(i, s, o, c, d) {
  return s.choices === "degree" ? `Oikein! ${or(i.root, s.interval, s.degree)} on ${s.degree}. aste.` : Oh(i) ? `Oikein! ${s.degree}. aste on ${or(i.root, s.interval, s.degree)}.` : i.mode === "interval" ? `Oikein! ${Pe(s.reference, i.flats, !0)} → ${s.name} on ${lr[s.interval]} ${ay(s)}.` : i.mode === "notes" ? o === "board" && d ? `Oikein! ${Pe(d.midi, i.flats)} on ${Gf[d.string]}: ${Li(d.fret)}.` : `Oikein! Soitit sävelen ${Pe(c, i.flats, !0)}.` : `Oikein! Sävel oli ${s.name}.`;
}
function uy(i, s, o, c, d) {
  if (o === "note") return `Ei ${Pe(c, i.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${Kf(i, c) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!d) return "Vastaus ei osunut. Yritä uudelleen.";
  const f = Ve(d.midi) === Ve(s.midi);
  if (i.mode === "notes")
    return d.string !== s.position.string ? `Tuo on ${Xt[d.string]}-kieli. Etsi sävel ${vu[s.position.string]}.` : f ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${s.name}.` : `Tuo on ${Pe(d.midi, i.flats)}. Etsi ${s.name}.`;
  if (Oh(i)) {
    const p = Ve(d.midi - i.root), h = Kf(i, p), k = i.mode === "scale" ? "asteikkoon" : "sointuun";
    return h ? f && s.check === "pitch" && d.midi !== s.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${s.name}.` : f ? `Oikea sävel, mutta ${i.mode === "caged" ? "muodon" : i.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${s.degree}. aste sen sisältä.` : `Tuo on ${or(i.root, p, h)} eli ${h}. aste. Etsi ${s.degree}. aste.` : `Tuo on ${Pe(d.midi, i.flats)}, joka ei kuulu ${k}. Etsi ${s.degree}. aste.`;
  }
  return f ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Pe(d.midi, i.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function cy(i, s, o) {
  const c = Pe(o, i.flats, !0);
  return Ve(o) === Ve(s.midi) ? `Kuulin sävelen ${c}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${c}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function $h(i, s = !1) {
  const o = i.split(":"), c = (p) => Number(o[p]), d = (...p) => p.every((h) => Number.isInteger(c(h))), f = (p, h) => Xt[p] ? `${Xt[p]}-kieli, ${Li(h)}` : null;
  switch (o[0]) {
    case "notes":
      return d(1, 2) ? f(c(1), c(2)) : null;
    case "ear-note":
      return d(1) ? `Kuultu sävel ${Pe(c(1), s)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && d(1) ? `Kuule ja toista: ${Pe(c(1), s, !0)}` : d(1, 2) && f(c(1), c(2)) ? `Kuule ja toista: ${f(c(1), c(2))}` : null;
    case "interval":
      return d(1) && lr[c(1)] ? `${lr[c(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const p = o[2];
      if (!d(1, 3) || !Ri[p]) return null;
      const h = Ri[p].tones.find(([k]) => k === c(3))?.[1];
      return h ? `${Wf(c(1), p)}: ${h}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const p = De.SCALES[o[2]];
      if (!d(1) || !p) return null;
      const h = `${di(c(1))}-${p.name}`;
      if (o.length === 5 && d(3)) {
        const k = De.scaleNotes(p).find(([j]) => j === c(3))?.[1];
        return k ? `${h}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return d(3, 4) && f(c(3), c(4)) ? `${h}: ${f(c(3), c(4))}` : null;
    }
    case "caged": {
      if (!d(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const p = `${di(c(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && d(3)) {
        const h = Ri.maj.tones.find(([k]) => k === c(3))?.[1];
        return h ? `${p}: ${h}. aste` : null;
      }
      return d(3, 4) && f(c(3), c(4)) ? `${p}: ${f(c(3), c(4))}` : null;
    }
    default:
      return null;
  }
}
function Ql(i) {
  return Object.entries(i).flatMap(([s, o]) => {
    const [c, d, f, ...p] = s.split(":");
    return !p.length || !["solo", "guided"].includes(f) ? [] : [{ key: s, input: c, check: d, guided: f === "guided", item: p.join(":"), mode: p[0], stat: o }];
  });
}
const mu = (i) => (i / 1e3).toFixed(1).replace(".", ",") + " s", dy = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function fy(i) {
  const s = i.solo === void 0 ? `${i.first}/${i.count} heti oikein` : i.solo ? `itsenäisesti ${i.soloFirst ?? 0}/${i.solo} heti oikein${i.count > i.solo ? ` · ${i.count - i.solo} vihjeen kanssa` : ""}` : `${i.count} vastausta vihjeen kanssa`;
  return `${new Date(i.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${fs(i.mode)}${i.hints ? ` · ${Wa[i.hints].title}` : ""} · ${s} · keskimäärin ${mu(i.ms / Math.max(1, i.count))}${i.complete ? "" : " · keskeytetty"}`;
}
const hy = "Kitaraharjoittelijassa kopio poistuu, kun poistat harjoitustulokset, myös silloin, kun tuloksia ei ole. Jos näkyvissä on painike Korvaa yhteensopivuuskopio tai Korvaa tuntematon tallenne, valitse se ensin, sillä muuten nollaus tallettaa saman version heti uudelleen. Kopio poistuu myös, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta.", Fh = { peili: "Korvaa yhteensopivuuskopio", tallenne: "Korvaa tuntematon tallenne" }, my = { peili: "selaimen yhteensopivuuskopiossa", tallenne: "selaimen tallenteessa" }, py = { peili: "Selaimen yhteensopivuuskopiossa", tallenne: "Selaimen tallenteessa" }, Uf = (i) => i === 1 ? "tallessa oleva tuntemattoman tallennusversion kopio" : `${i} tallessa olevaa tuntemattoman tallennusversion kopiota`, Yl = {
  poistettu: "Harjoitustulokset poistettu.",
  "peili-odottaa": "Harjoitustulokset poistettiin selaintietokannasta, mutta selaimen yhteensopivuuskopiota ei voitu vielä päivittää. Vanhempi sivuversio voi näyttää poistetut tulokset, kunnes päivitys onnistuu. Valitse Tarkista selaintallennus uudelleen.",
  "ei-poistettu": "Tuloksia ei poistettu, koska selaintallennusta ei voitu lukea tai vahvistaa. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.",
  muuttunut: "Tallennustila muuttui vahvistuksen aikana. Nollausta ei tehty. Tarkista tulokset ja kopiot ja vahvista poisto uudelleen.",
  "poistettu-tila-muuttui": "Nollaus tehtiin. Selaintallennukseen kirjoitettiin sen jälkeen uudelleen. Tarkista nykyiset tulokset ja kopiot.",
  epavarma: "Nollausta ei voitu vahvistaa, eikä selaimesta voitu tarkistaa, poistettiinko tulokset. Näkyvät tiedot voivat olla vanhentuneita. Valitse Tarkista selaintallennus uudelleen ja yritä sitten nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta."
}, vy = "Harjoitustulokset poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.";
function ky(i, s) {
  const { outcome: o, unknownBefore: c } = i;
  if (o === "ei-poistettu" || o === "epavarma" || o === "muuttunut" || o === "poistettu-tila-muuttui") return { text: Yl[o], error: !0, settled: !0 };
  const { mirror: d, kept: f, unknown: p } = s.evidence, h = o === "peili-odottaa" && !(s.evidenceRead && d === "ajantasainen"), k = [h ? Yl["peili-odottaa"] : o === "peili-odottaa" ? vy : Yl.poistettu];
  let j = !0;
  if (c) {
    const v = f.filter((y) => y.reason === "tuntematon").length;
    j = s.evidenceRead && !v, s.evidenceRead ? v ? p ? k.push(`Tuntemattoman tallennusversion kopio on yhä tallessa, koska ${my[p.where]} on edelleen sama tuntematon versio. Jos haluat poistaa kopion, valitse ensin ${Fh[p.where]} ja sitten Poista harjoitustulokset.`) : k.push("Tuntemattoman tallennusversion kopio on yhä tallessa. Voit poistaa sen valitsemalla Poista harjoitustulokset tai ladata sen painikkeella Lataa eriävät kopiot.") : k.push(c === 1 ? "Myös tuntemattoman tallennusversion kopio poistettiin." : "Myös tuntemattoman tallennusversion kopiot poistettiin.") : k.push("Tuntemattoman tallennusversion kopion poistoa ei voitu vielä tarkistaa. Lataa kopio tarvittaessa painikkeella Lataa eriävät kopiot.");
  }
  return { text: k.join(" "), error: h, settled: !h && j };
}
function yy(i, s) {
  const { kept: o, ambiguous: c, unknown: d } = s, f = o.filter((v) => v.reason === "tuntematon"), p = o.length - f.length, h = d ? f.filter((v) => v.digest === d.digest).length : 0, k = f.length - h;
  return [
    i ? `Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Vastattuja kysymyksiä: ${i}.` : `Harjoitustuloksia ei ole. Poistetaanko ${Uf(k)} tästä selaimesta?`,
    "Asetukset säilyvät.",
    p || c ? "Myös tallessa olevat eriävät kopiot poistetaan." : "",
    i && k ? `Myös ${Uf(k)} poistetaan. Sen on voinut kirjoittaa uudempi sivuversio.` : "",
    d ? `${py[d.where]} on yhä tuntematon tallennusversio. Nollaus ei poista sitä, vaan se jää talteen tuntemattoman tallennusversion kopioksi. Jos haluat poistaa sen, valitse ensin ${Fh[d.where]} ja sitten Poista harjoitustulokset.` : "",
    o.length || c || d ? "Jos haluat säilyttää kopiot, älä vahvista poistoa vaan lataa ne ensin painikkeella Lataa eriävät kopiot." : "",
    "Sulje ensin muut vanhassa sivuversiossa avoinna olevat harjoitteluvälilehdet. Ne voivat tallentaa muistissaan olevat tulokset uudelleen.",
    "Tätä ei voi perua."
  ].filter(Boolean).join(" ");
}
function Ih(i, s) {
  const o = new Blob([JSON.stringify(s, null, 2)], { type: "application/json" }), c = URL.createObjectURL(o), d = document.createElement("a");
  d.href = c, d.download = i, d.click(), setTimeout(() => URL.revokeObjectURL(c), 1e3);
}
function Dh({ store: i, warning: s = !1 }) {
  const o = i.unconfirmedResults;
  return o.length ? /* @__PURE__ */ a.jsxs("div", { children: [
    s && /* @__PURE__ */ a.jsx("p", { role: "status", children: i.warning }),
    /* @__PURE__ */ a.jsxs("p", { children: [
      o.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Ih(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: o }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function gy({ store: i, s, locked: o, changed: c }) {
  const [d, f] = _.useState(""), [p, h] = _.useState(!1), [k, j] = _.useState(!1), [v, y] = _.useState(null), S = v && ky(v, i);
  _.useEffect(() => {
    S?.settled && (f(S.text), h(S.error), y(null));
  });
  const T = _.useRef(null), { recent: b, sessions: N, stats: w } = i.data, I = Oi(s), D = ih(s), U = [...new Set(b.map((H) => H.mode))].map((H) => {
    const W = b.filter((ce) => ce.mode === H);
    return { mode: H, ...nu(W), last: Math.max(...W.map((ce) => ce.at)) };
  }).sort((H, W) => W.last - H.last), B = Ql(w).filter((H) => !H.guided && H.mode === s.mode && H.input === I && H.check === D && H.stat.attempts >= 3).map((H) => ({ ...H, score: ju(H.stat), text: $h(H.item, s.flats) })).filter((H) => H.text && H.score < 0.8).sort((H, W) => H.score - W.score).slice(0, 5), V = Ql(w).reduce((H, W) => H + W.stat.attempts, 0);
  async function F(H) {
    if (H)
      try {
        const W = await H.text();
        if (V && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await i.restore(W), y(null), f(i.warning ? "" : "Varmuuskopio palautettu."), h(!1), c();
      } catch {
        y(null), f("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio."), h(!0);
      } finally {
        T.current && (T.current.value = "");
      }
  }
  const L = i.evidence.kept.filter((H) => H.reason === "tuntematon").length, O = V > 0 || L > 0 && !i.evidence.unknown, { resetSnapshot: ie, evidence: q } = i;
  async function xe() {
    j(!0);
    try {
      ie || await i.retryStorage();
      const H = ie ? { resetSnapshot: ie, evidence: q, total: V } : {
        resetSnapshot: i.resetSnapshot,
        evidence: i.evidence,
        total: Ql(i.data.stats).reduce((ue, le) => ue + le.stat.attempts, 0)
      }, W = !H.evidence.unknown && H.evidence.kept.some((ue) => ue.reason === "tuntematon");
      if (!H.resetSnapshot || !(H.total || W) || !window.confirm(yy(H.total, H.evidence))) return;
      const ce = H.evidence.kept.filter((ue) => ue.reason === "tuntematon").length, G = await i.clearProgress(H.resetSnapshot);
      y({ outcome: G, unknownBefore: ce }), c();
    } finally {
      j(!1);
    }
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    V === 0 ? /* @__PURE__ */ a.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        V,
        " vastattua kysymystä · ",
        N.length,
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
        /* @__PURE__ */ a.jsx("tbody", { children: U.map((H) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: fs(H.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: H.count }),
          /* @__PURE__ */ a.jsx("td", { children: H.solo ? `${H.soloFirst}/${H.solo} · ${Math.round(H.soloFirst / H.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: H.guided }),
          /* @__PURE__ */ a.jsx("td", { children: mu(H.ms / H.count) })
        ] }, H.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    B.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        fs(s.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: B.map((H) => /* @__PURE__ */ a.jsxs("li", { children: [
        H.text,
        " · viime aikoina ",
        Math.round(cr(H.stat) * 100),
        " % heti oikein · ",
        mu(dr(H.stat))
      ] }, H.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: V ? `Harjoituksessa ${fs(s.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        dy[s.input],
        ") ja tarkistuksella (",
        s.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(dv, { area: { strings: s.strings, min: s.min, max: s.max, fixed: "" }, stats: w, input: s.input, check: s.check, flats: s.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      N.length ? /* @__PURE__ */ a.jsx("ul", { children: N.slice(-10).reverse().map((H) => /* @__PURE__ */ a.jsx("li", { children: fy(H) }, H.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: i.loading, onClick: () => Ih("musiikin-kartta-harjoittelu.json", i.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => T.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: T, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (H) => {
          F(H.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || k || !O, onClick: xe, children: "Poista harjoitustulokset" })
      ] }),
      S ? /* @__PURE__ */ a.jsx("p", { role: "status", className: S.error ? "error" : void 0, "data-testid": "progress-note", children: S.text }) : d && /* @__PURE__ */ a.jsx("p", { role: "status", className: p ? "error" : void 0, "data-testid": "progress-note", children: d })
    ] }),
    /* @__PURE__ */ a.jsx(
      sy,
      {
        notice: i.evidence,
        label: "Kitaraharjoittelija",
        file: "musiikin-kartta-eriavat-kopiot.json",
        disabled: o,
        unknownRemoval: hy,
        changed: c,
        actions: {
          exportEvidence: () => i.evidenceExport(),
          forget: (H) => i.forgetEvidence(H),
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
    /* @__PURE__ */ a.jsx(Dh, { store: i })
  ] });
}
function jy() {
  try {
    return new lf(localStorage, navigator.locks);
  } catch {
    return new lf();
  }
}
const Hf = (i) => ({ minRms: i.minRms, minClarity: i.clarity, stabilityMs: i.stability, centsTolerance: i.cents }), xy = (i) => (i / 1e3).toFixed(1).replace(".", ",") + " s", wy = [0, 2, 4, 5, 7, 9, 11];
function Sy(i) {
  return i.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : i.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : i.mode === "chord" ? i.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : i.mode === "scale" ? ["mp", "majp"].includes(i.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Ny() {
  const [i] = _.useState(jy), [s, o] = _.useState(() => rf(location.search, i.data.settings)), [, c] = _.useReducer((P) => P + 1, 0);
  _.useEffect(() => {
    let P = !0;
    const me = i.subscribe(c);
    return i.ready.then(() => {
      P && o(rf(location.search, i.data.settings));
    }), () => {
      P = !1, me();
    };
  }, [i]);
  const d = _.useRef(null), f = _.useRef(new uk()), p = _.useRef(new vr()), h = _.useRef(0), k = _.useRef(), j = _.useRef(), v = _.useRef(null), y = _.useRef(0), S = _.useRef(null), T = _.useRef(s);
  T.current = s;
  const [b, N] = _.useState({ phase: "off", purpose: "none" }), w = _.useRef(b), I = (P) => {
    w.current = P, N(P);
  }, [D, U] = _.useState(null), [B, V] = _.useState(null), [F, L] = _.useState(null), [O, ie] = _.useState(0), [q, xe] = _.useState([]), [H, W] = _.useState(!1), [ce, G] = _.useState(!1), [ue, le] = _.useState(""), [Y, de] = _.useState("info"), [te, C] = _.useState(""), [x, re] = _.useState(0), [he, Se] = _.useState([]), [Q, K] = _.useState([]), [ne, Z] = _.useState(null), [ke, z] = _.useState(!1), [se, oe] = _.useState(""), [fe, Ee] = _.useState(""), [Ne, Re] = _.useState(() => {
    const P = new URLSearchParams(location.search);
    return P.has("tila") || P.has("vanha") ? "legacy" : Mh(P.get("kappale")) ? "songs" : wv(P.get("polku"));
  }), [Xe, He] = _.useState(() => {
    const P = new URLSearchParams(location.search);
    return P.get("polku") === "otelauta" && P.get("harjoitus") === "savelten-etsinta";
  });
  function et() {
    const P = new URL(location.href);
    P.searchParams.set("polku", "otelauta"), P.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", P.pathname + P.search + P.hash), He(!0);
  }
  function rt() {
    const P = new URL(location.href);
    P.searchParams.set("polku", "otelauta"), P.searchParams.delete("harjoitus"), history.replaceState(history.state, "", P.pathname + P.search + P.hash), He(!1);
  }
  function gt() {
    Re(null), He(!1);
    const P = new URL(location.href);
    P.searchParams.delete("polku"), P.searchParams.delete("harjoitus"), history.replaceState(history.state, "", P.pathname + P.search + P.hash);
  }
  const Qe = () => {
    Wv().then(xe).catch(() => {
    });
  };
  function Ie() {
    clearTimeout(j.current), v.current = null, z(!1);
  }
  function Ze() {
    U(null), V(null), L(null);
  }
  function pt() {
    f.current.stop(), Ie(), I({ phase: "off", purpose: "none" }), Ze();
  }
  async function Zt(P) {
    if (f.current.active && w.current.phase === "on")
      return Ie(), I({ ...w.current, purpose: P }), f.current.rearm(), !0;
    I({ phase: "requesting", purpose: P }), Ze();
    try {
      const me = await f.current.start(T.current.device, {
        ...Hf(T.current),
        onFrame: (Ke) => Rt.current.frame(Ke),
        onStableNote: (Ke) => Rt.current.stable(Ke)
      }, () => Rt.current.lost());
      return me ? (I({ phase: "on", purpose: P, info: me }), Qe(), !0) : !1;
    } catch (me) {
      return I({ phase: "error", purpose: "none", error: lk(me) }), !1;
    }
  }
  function It(P) {
    v.current?.push(P.rms);
    const me = performance.now();
    me - y.current < 66 || (y.current = me, U(P), ie(me), P.midi !== void 0 && P.frequency !== void 0 && V({ midi: P.midi, frequency: P.frequency, cents: P.cents ?? 0, clarity: P.clarity ?? 0, tuned: P.status === "pitch", at: me }));
  }
  function qt(P) {
    w.current.purpose === "test" ? L(P) : w.current.purpose === "round" && Lt(P.midi, "mic", void 0, P.heldMs);
  }
  function Gt() {
    const P = w.current.purpose === "round";
    Ie(), Ze(), I({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const me = d.current;
    P && me && ["active", "feedback", "paused"].includes(me.phase) && (_e(), G(!1), me.pause(), C("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), c());
  }
  const Rt = _.useRef({ frame: It, stable: qt, lost: Gt });
  Rt.current = { frame: It, stable: qt, lost: Gt };
  function yn(P) {
    const me = ur(P), Ke = me.device !== T.current.device;
    i.settings(me, T.current), T.current = me, o(me), C(""), f.current.active && (Ke && w.current.purpose === "test" ? (pt(), Zt("test")) : f.current.setOptions(Hf(me)));
  }
  function Ce(P) {
    Ee(""), d.current = null, He(!1), Re(P);
  }
  function ln() {
    oe(""), Zt("test");
  }
  function be() {
    w.current.phase !== "on" || w.current.purpose !== "test" || (Ie(), v.current = [], z(!0), oe("Mitataan taustakohinaa kolme sekuntia. Älä soita."), j.current = setTimeout(() => {
      const P = v.current ?? [];
      if (Ie(), P.length < 10) {
        oe("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: me, noise: Ke, loud: vt } = ck(P);
      yn({ ...T.current, minRms: me }), oe(`Taustakohina on ${Math.round(ks(Ke))} dB ja äänikynnys nyt ${Math.round(ks(me))} dB. ${vt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function _e() {
    h.current++, clearTimeout(k.current), p.current.stop();
  }
  function Le(P, me) {
    const Ke = [...P.results], vt = Date.now();
    return (Je, jt) => {
      const Un = jt && new Set(jt.map((Di) => Di.id)), ht = Ke.filter((Di) => Di.at > (Je ?? -1) && (!Un || Un.has(Di.id)));
      if (!ht.length) return null;
      const ki = nu(ht);
      return {
        id: P.id,
        mode: P.settings.mode,
        count: ki.count,
        first: ki.first,
        ms: ki.ms,
        solo: ki.solo,
        soloFirst: ki.soloFirst,
        hints: P.settings.hints,
        at: vt,
        complete: me
      };
    };
  }
  async function Ge(P) {
    if (!P.question?.sound.length || P.phase !== "active") return;
    _e();
    const me = h.current;
    P.pause(), f.current.pause(), G(!0), de("info"), le("Kuuntele…"), c();
    try {
      await p.current.play(P.question.sound);
    } catch {
      me === h.current && C("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    me !== h.current || d.current !== P || (P.resume(), f.current.resume(), G(!1), le(""), c());
  }
  async function at(P) {
    Se([]), K([]), Z(null), C(""), re(P.hintLevel), f.current.rearm(), de("info"), le(""), c(), P.question?.sound.length && await Ge(P);
  }
  async function un() {
    const P = T.current, me = eu(P);
    if (me) {
      C(me);
      return;
    }
    _e();
    const Ke = h.current;
    if (C(""), oe(""), Ee(""), Ma(P)) {
      W(!0);
      const Je = await Zt("round");
      if (Ke !== h.current) return;
      if (W(!1), !Je) {
        C("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else w.current.phase !== "off" && pt();
    const vt = new xv(
      P,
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
    _e(), W(!1), pt();
  }
  function Lt(P, me, Ke, vt = 0) {
    const Je = d.current, jt = Je?.question;
    if (!Je || !jt || Je.phase !== "active") return;
    const Un = Je.answer(P, me, Ke, vt);
    if (Un !== "ignored") {
      if (Un === "candidate")
        Z(P), de("bad"), le(cy(Je.settings, jt, P));
      else if (Un === "wrong")
        Ke ? Se((ht) => [...ht, Ke]) : K((ht) => [...ht, P]), de("bad"), le(uy(Je.settings, jt, me, P, Ke));
      else if (Z(null), de("good"), le(ly(Je.settings, jt, me, P, Ke)), Je.settings.advance) {
        const ht = h.current;
        k.current = setTimeout(() => {
          ht === h.current && Tn();
        }, me === "mic" ? 1800 : 1400);
      }
      c();
    }
  }
  async function Tn() {
    const P = d.current;
    if (!(!P || P.phase !== "feedback")) {
      _e();
      try {
        P.next();
      } catch (me) {
        cn(!1), C(me instanceof Error ? me.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (P.phase === "done") {
        cn(!0);
        return;
      }
      await at(P);
    }
  }
  function cn(P = !1) {
    _e(), G(!1), W(!1), (w.current.purpose === "round" || w.current.phase === "requesting") && pt();
    const me = d.current, Ke = h.current;
    me?.stop(), Z(null), re(0), Se([]), K([]), C("");
    const vt = () => {
      Ke === h.current && (Ee(P ? "complete" : "stopped"), de("info"), le(""), c());
    }, Je = me && i.session(Le(me, P));
    Je ? Je.then(vt) : vt();
  }
  function Mn() {
    const P = d.current;
    if (!P || !["active", "feedback", "paused"].includes(P.phase)) return;
    _e(), G(!1), P.pause();
    const me = w.current.purpose === "round";
    me && pt(), de("info"), le(`Harjoitus on tauolla.${me ? " Mikrofoni on suljettu." : ""}`), c();
  }
  async function kr() {
    const P = d.current;
    if (!P || P.phase !== "paused" || ce) return;
    _e();
    const me = h.current;
    if (C(""), Ma(P.settings)) {
      W(!0);
      const Ke = await Zt("round");
      if (me !== h.current) return;
      if (W(!1), !Ke) {
        C("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    P.resume(), de("info"), le(""), c(), P.phase === "active" && (f.current.rearm(), P.question?.sound.length && await Ge(P));
  }
  function js(P) {
    const me = d.current;
    !me || me.phase !== "active" || (me.useHint(P), re(P), c());
  }
  const pi = _.useRef({ hidden: () => {
  }, restored: () => {
  } });
  pi.current = {
    hidden: () => {
      const P = d.current;
      P && ["active", "feedback"].includes(P.phase) || ce ? Mn() : w.current.phase !== "off" && w.current.phase !== "error" && (_e(), W(!1), pt());
    },
    restored: () => {
      W(!1), G(!1), I({ phase: "off", purpose: "none" }), Ze(), c();
    }
  }, _.useEffect(() => {
    Qe();
    const P = () => Qe();
    navigator.mediaDevices?.addEventListener?.("devicechange", P);
    const me = () => {
      h.current++, clearTimeout(k.current), clearTimeout(j.current), f.current.stop(), p.current.stop(), ok(), d.current?.pause();
    }, Ke = () => {
      document.hidden && pi.current.hidden();
    }, vt = (Je) => {
      Je.persisted && pi.current.restored();
    };
    return document.addEventListener("visibilitychange", Ke), window.addEventListener("pagehide", me), window.addEventListener("pageshow", vt), () => {
      me(), navigator.mediaDevices?.removeEventListener?.("devicechange", P), document.removeEventListener("visibilitychange", Ke), window.removeEventListener("pagehide", me), window.removeEventListener("pageshow", vt);
    };
  }, []);
  const Fi = _.useRef(null), vi = `${d.current?.id}:${d.current?.index}:${d.current?.phase}:${ce}`;
  _.useEffect(() => {
    const P = d.current, me = S.current, Ke = document.activeElement;
    !P || !me || !(Ke === document.body || me.contains(Ke)) || (P.phase === "feedback" ? Fi.current?.focus({ preventScroll: !0 }) : P.phase === "active" && !ce && (Ke === document.body || Ke === Fi.current) && me.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [vi]);
  const $e = d.current, Ye = !!$e && ["active", "paused", "feedback"].includes($e.phase), tt = Ye ? $e.settings : s, dt = Ye ? $e.question : void 0, Dt = !!dt && !!$e?.answered, dn = Ye && $e.phase === "paused" && !ce && !Dt, Vn = Ye && $e.phase === "active" && !ce, xs = Ye ? null : eu(s), ws = Ye || H || i.loading, yr = $i(tt), bn = hv(tt), Bn = dt && !Dt ? x : 0, Ii = dt ? jv(tt, dt, Dt ? 2 : Bn) : { marks: [], text: "" }, gr = [...new Map([...Ii.marks, ...Dt ? [] : he.map((P) => ({ ...P, label: Pe(P.midi, tt.flats), kind: "wrong" }))].map((P) => [Ue(P), P])).values()], jr = Ye && Ma(tt), xr = !!dt && !dn && (dt.choices === "position" || gr.length > 0), Et = $e ? nu($e.results) : null, wr = !$e || tt.hints !== "fade" ? "" : $e.index <= 3 ? " · vastaus näkyy" : $e.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", Sr = $e && !Ye ? $e.results.filter((P) => P.errors > 0 || P.hint) : [], [Ja, ot] = Sy(tt), Kn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
  return !Ye && Ne === null ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(Nv, { onSelect: Ce })
  ] }) : !Ye && Ne === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(Ck, { onBack: gt })
  ] }) : !Ye && Ne === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    Xe ? /* @__PURE__ */ a.jsx(Tk, { onBack: rt }) : /* @__PURE__ */ a.jsx(Ev, { onBack: gt, onNotes: et })
  ] }) : !Ye && Ne === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(_k, { onBack: gt })
  ] }) : !Ye && Ne === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(qk, { onBack: gt })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: Ja, children: [
      "Lue tämän harjoituksen teoria: ",
      ot,
      " →"
    ] }) }),
    Ne !== "legacy" && /* @__PURE__ */ a.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
        Ye && cn(), gt();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ a.jsx("h2", { children: Ne === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ a.jsx("p", { children: Ne === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    Ye ? /* @__PURE__ */ a.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ a.jsx("strong", { children: fs(tt.mode) }),
      " · ",
      ff(tt)
    ] }) : Ne === "legacy" ? /* @__PURE__ */ a.jsx(hf, { s, change: yn, locked: ws, problem: xs }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(hf, { s, change: yn, locked: ws, problem: xs })
    ] }),
    !Ye && (Ne === "legacy" || Ma(s)) && /* @__PURE__ */ a.jsx(
      ny,
      {
        mic: b,
        frame: D,
        heard: B,
        accepted: F,
        now: O,
        s,
        change: yn,
        devices: q,
        locked: H || i.loading,
        calibrating: ke,
        calibration: se,
        onTest: ln,
        onStop: pt,
        onCalibrate: be
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: S, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: fs(tt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: Ye ? `Kysymys ${$e.index}${$e.total ? " / " + $e.total : " · vapaa harjoittelu"} · ${Wa[tt.hints].title}${wr}${$e.phase === "paused" && !ce ? " · tauolla" : ""}` : fe === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !Ye && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        $e && $e.results.length > 0 && Et ? /* @__PURE__ */ a.jsxs("div", { className: "round-summary", "data-testid": "round-summary", children: [
          /* @__PURE__ */ a.jsx("h3", { children: fe === "complete" ? "Kierros valmis" : "Harjoitus lopetettu" }),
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
              /* @__PURE__ */ a.jsx("dd", { children: xy(Et.ms / Et.count) })
            ] })
          ] }),
          Et.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          Sr.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(Sr.map((P) => $h(P.item, s.flats)).filter(Boolean))].slice(0, 6).map((P) => /* @__PURE__ */ a.jsx("li", { children: P }, P)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: ff(s) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: H ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Nt, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: i.loading || !!xs, onClick: () => {
          un();
        }, children: i.loading ? "Tarkistetaan selaintallennus…" : $e?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !$e && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      Ye && dt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: dn ? "Harjoitus on tauolla." : dt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: dn ? "Kysymys palaa näkyviin, kun jatkat." : ce ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : oy(tt, dt) }),
        $e.hintLevel > 0 && !Dt && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: tt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        jr && /* @__PURE__ */ a.jsx(ty, { mic: b, frame: D, heard: B, s: tt, now: O }),
        dt.choices === "note" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (tt.accidentals ? Array.from({ length: 12 }, (P, me) => me) : wy).map((P) => /* @__PURE__ */ a.jsx("button", { type: "button", className: Q.includes(P) ? "wrong" : Dt && P === dt.midi % 12 ? "right" : "", disabled: !Vn || Q.includes(P), onClick: () => Lt(P, "note"), children: Pe(P, tt.flats) }, P)) }),
        dt.choices === "degree" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (tt.mode === "scale" ? De.scaleNotes(De.SCALES[tt.scale]) : Ri[tt.chord].tones).map(([P, me]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: Q.includes(P) ? "wrong" : Dt && P === dt.interval ? "right" : "", disabled: !Vn || Q.includes(P), onClick: () => Lt(P, "degree"), children: me }, P)) }),
        xr && /* @__PURE__ */ a.jsx(
          hi,
          {
            area: bn,
            marks: gr,
            disabled: !Vn || dt.choices !== "position" || tt.input === "mic",
            onAnswer: (P) => Lt(P.midi, "board", P),
            caption: yr.fixed === "shape" ? `${tt.shape}-muodon alue` : yr.fixed === "box" ? `Boksin ${tt.box} alue` : "Otelauta"
          }
        ),
        !Dt && !dn && Bn > 0 && Ii.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Ii.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${Y}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: ue }),
        ne !== null && $e.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            $e.confirmWrong(), Z(null), le("Kirjattu virheeksi. Etsi sävel uudelleen."), c();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        te && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: te }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          $e.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Fi, onClick: () => {
            Tn();
          }, children: $e.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          $e.phase === "active" && !Dt && !ce && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Bn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => js(Math.max(1, $e.hintLevel)), children: $e.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Bn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => js(2), children: "Näytä vastaus" }),
            Bn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => re(0), children: "Piilota vihje" })
          ] }),
          dt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !Vn, onClick: () => {
            Ge($e);
          }, children: "Kuuntele uudelleen" }),
          $e.phase === "paused" && !ce ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: H, onClick: () => {
            kr();
          }, children: H ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Mn, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => cn(), children: "Lopeta harjoitus" })
        ] }),
        $e.phase === "feedback" && tt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx(Dh, { store: i, warning: !0 }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: Et?.count ? `Vastattu ${Et.count} · itsenäisesti heti oikein ${Et.soloFirst}/${Et.solo}${Et.guided ? ` · vihjeen kanssa ${Et.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !Ye && te && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: te })
    ] }),
    !Ye && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        s.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(De.CHROM[s.root])}&asteikko=${s.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: qp(s), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(gy, { store: i, s, locked: ws, changed: () => {
        const P = ur(i.data.settings);
        T.current = P, o(P), c();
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
Ap.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(Ny, {}));
//# sourceMappingURL=app.js.map
