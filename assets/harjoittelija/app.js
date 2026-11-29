function mp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var go = { exports: {} }, Xr = {}, xo = { exports: {} }, Fe = {};
var Ld;
function pp() {
  if (Ld) return Fe;
  Ld = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), l = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), S = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), y = Symbol.iterator;
  function x(C) {
    return C === null || typeof C != "object" ? null : (C = y && C[y] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var T = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, _ = Object.assign, E = {};
  function w(C, j, ne) {
    this.props = C, this.context = j, this.refs = E, this.updater = ne || T;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(C, j) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, j, "setState");
  }, w.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function V() {
  }
  V.prototype = w.prototype;
  function P(C, j, ne) {
    this.props = C, this.context = j, this.refs = E, this.updater = ne || T;
  }
  var U = P.prototype = new V();
  U.constructor = P, _(U, w.prototype), U.isPureReactComponent = !0;
  var K = Array.isArray, D = Object.prototype.hasOwnProperty, B = { current: null }, L = { key: !0, ref: !0, __self: !0, __source: !0 };
  function $(C, j, ne) {
    var me, _e = {}, H = null, z = null;
    if (j != null) for (me in j.ref !== void 0 && (z = j.ref), j.key !== void 0 && (H = "" + j.key), j) D.call(j, me) && !L.hasOwnProperty(me) && (_e[me] = j[me]);
    var J = arguments.length - 2;
    if (J === 1) _e.children = ne;
    else if (1 < J) {
      for (var X = Array(J), xe = 0; xe < J; xe++) X[xe] = arguments[xe + 2];
      _e.children = X;
    }
    if (C && C.defaultProps) for (me in J = C.defaultProps, J) _e[me] === void 0 && (_e[me] = J[me]);
    return { $$typeof: r, type: C, key: H, ref: z, props: _e, _owner: B.current };
  }
  function ie(C, j) {
    return { $$typeof: r, type: C.type, key: j, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function Z(C) {
    return typeof C == "object" && C !== null && C.$$typeof === r;
  }
  function Te(C) {
    var j = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(ne) {
      return j[ne];
    });
  }
  var Me = /\/+/g;
  function ee(C, j) {
    return typeof C == "object" && C !== null && C.key != null ? Te("" + C.key) : j.toString(36);
  }
  function oe(C, j, ne, me, _e) {
    var H = typeof C;
    (H === "undefined" || H === "boolean") && (C = null);
    var z = !1;
    if (C === null) z = !0;
    else switch (H) {
      case "string":
      case "number":
        z = !0;
        break;
      case "object":
        switch (C.$$typeof) {
          case r:
          case i:
            z = !0;
        }
    }
    if (z) return z = C, _e = _e(z), C = me === "" ? "." + ee(z, 0) : me, K(_e) ? (ne = "", C != null && (ne = C.replace(Me, "$&/") + "/"), oe(_e, j, ne, "", function(xe) {
      return xe;
    })) : _e != null && (Z(_e) && (_e = ie(_e, ne + (!_e.key || z && z.key === _e.key ? "" : ("" + _e.key).replace(Me, "$&/") + "/") + C)), j.push(_e)), 1;
    if (z = 0, me = me === "" ? "." : me + ":", K(C)) for (var J = 0; J < C.length; J++) {
      H = C[J];
      var X = me + ee(H, J);
      z += oe(H, j, ne, X, _e);
    }
    else if (X = x(C), typeof X == "function") for (C = X.call(C), J = 0; !(H = C.next()).done; ) H = H.value, X = me + ee(H, J++), z += oe(H, j, ne, X, _e);
    else if (H === "object") throw j = String(C), Error("Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead.");
    return z;
  }
  function G(C, j, ne) {
    if (C == null) return C;
    var me = [], _e = 0;
    return oe(C, me, "", "", function(H) {
      return j.call(ne, H, _e++);
    }), me;
  }
  function ce(C) {
    if (C._status === -1) {
      var j = C._result;
      j = j(), j.then(function(ne) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = ne);
      }, function(ne) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = ne);
      }), C._status === -1 && (C._status = 0, C._result = j);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var ue = { current: null }, Q = { transition: null }, le = { ReactCurrentDispatcher: ue, ReactCurrentBatchConfig: Q, ReactCurrentOwner: B };
  function q() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Fe.Children = { map: G, forEach: function(C, j, ne) {
    G(C, function() {
      j.apply(this, arguments);
    }, ne);
  }, count: function(C) {
    var j = 0;
    return G(C, function() {
      j++;
    }), j;
  }, toArray: function(C) {
    return G(C, function(j) {
      return j;
    }) || [];
  }, only: function(C) {
    if (!Z(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, Fe.Component = w, Fe.Fragment = l, Fe.Profiler = d, Fe.PureComponent = P, Fe.StrictMode = u, Fe.Suspense = k, Fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Fe.act = q, Fe.cloneElement = function(C, j, ne) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var me = _({}, C.props), _e = C.key, H = C.ref, z = C._owner;
    if (j != null) {
      if (j.ref !== void 0 && (H = j.ref, z = B.current), j.key !== void 0 && (_e = "" + j.key), C.type && C.type.defaultProps) var J = C.type.defaultProps;
      for (X in j) D.call(j, X) && !L.hasOwnProperty(X) && (me[X] = j[X] === void 0 && J !== void 0 ? J[X] : j[X]);
    }
    var X = arguments.length - 2;
    if (X === 1) me.children = ne;
    else if (1 < X) {
      J = Array(X);
      for (var xe = 0; xe < X; xe++) J[xe] = arguments[xe + 2];
      me.children = J;
    }
    return { $$typeof: r, type: C.type, key: _e, ref: H, props: me, _owner: z };
  }, Fe.createContext = function(C) {
    return C = { $$typeof: p, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: h, _context: C }, C.Consumer = C;
  }, Fe.createElement = $, Fe.createFactory = function(C) {
    var j = $.bind(null, C);
    return j.type = C, j;
  }, Fe.createRef = function() {
    return { current: null };
  }, Fe.forwardRef = function(C) {
    return { $$typeof: m, render: C };
  }, Fe.isValidElement = Z, Fe.lazy = function(C) {
    return { $$typeof: v, _payload: { _status: -1, _result: C }, _init: ce };
  }, Fe.memo = function(C, j) {
    return { $$typeof: S, type: C, compare: j === void 0 ? null : j };
  }, Fe.startTransition = function(C) {
    var j = Q.transition;
    Q.transition = {};
    try {
      C();
    } finally {
      Q.transition = j;
    }
  }, Fe.unstable_act = q, Fe.useCallback = function(C, j) {
    return ue.current.useCallback(C, j);
  }, Fe.useContext = function(C) {
    return ue.current.useContext(C);
  }, Fe.useDebugValue = function() {
  }, Fe.useDeferredValue = function(C) {
    return ue.current.useDeferredValue(C);
  }, Fe.useEffect = function(C, j) {
    return ue.current.useEffect(C, j);
  }, Fe.useId = function() {
    return ue.current.useId();
  }, Fe.useImperativeHandle = function(C, j, ne) {
    return ue.current.useImperativeHandle(C, j, ne);
  }, Fe.useInsertionEffect = function(C, j) {
    return ue.current.useInsertionEffect(C, j);
  }, Fe.useLayoutEffect = function(C, j) {
    return ue.current.useLayoutEffect(C, j);
  }, Fe.useMemo = function(C, j) {
    return ue.current.useMemo(C, j);
  }, Fe.useReducer = function(C, j, ne) {
    return ue.current.useReducer(C, j, ne);
  }, Fe.useRef = function(C) {
    return ue.current.useRef(C);
  }, Fe.useState = function(C) {
    return ue.current.useState(C);
  }, Fe.useSyncExternalStore = function(C, j, ne) {
    return ue.current.useSyncExternalStore(C, j, ne);
  }, Fe.useTransition = function() {
    return ue.current.useTransition();
  }, Fe.version = "18.3.1", Fe;
}
var Rd;
function tu() {
  return Rd || (Rd = 1, xo.exports = pp()), xo.exports;
}
var Od;
function vp() {
  if (Od) return Xr;
  Od = 1;
  var r = tu(), i = /* @__PURE__ */ Symbol.for("react.element"), l = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, d = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(m, k, S) {
    var v, y = {}, x = null, T = null;
    S !== void 0 && (x = "" + S), k.key !== void 0 && (x = "" + k.key), k.ref !== void 0 && (T = k.ref);
    for (v in k) u.call(k, v) && !h.hasOwnProperty(v) && (y[v] = k[v]);
    if (m && m.defaultProps) for (v in k = m.defaultProps, k) y[v] === void 0 && (y[v] = k[v]);
    return { $$typeof: i, type: m, key: x, ref: T, props: y, _owner: d.current };
  }
  return Xr.Fragment = l, Xr.jsx = p, Xr.jsxs = p, Xr;
}
var $d;
function kp() {
  return $d || ($d = 1, go.exports = vp()), go.exports;
}
var a = kp(), b = tu(), xa = {}, jo = { exports: {} }, Jt = {}, So = { exports: {} }, wo = {};
var Id;
function yp() {
  return Id || (Id = 1, (function(r) {
    function i(Q, le) {
      var q = Q.length;
      Q.push(le);
      e: for (; 0 < q; ) {
        var C = q - 1 >>> 1, j = Q[C];
        if (0 < d(j, le)) Q[C] = le, Q[q] = j, q = C;
        else break e;
      }
    }
    function l(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function u(Q) {
      if (Q.length === 0) return null;
      var le = Q[0], q = Q.pop();
      if (q !== le) {
        Q[0] = q;
        e: for (var C = 0, j = Q.length, ne = j >>> 1; C < ne; ) {
          var me = 2 * (C + 1) - 1, _e = Q[me], H = me + 1, z = Q[H];
          if (0 > d(_e, q)) H < j && 0 > d(z, _e) ? (Q[C] = z, Q[H] = q, C = H) : (Q[C] = _e, Q[me] = q, C = me);
          else if (H < j && 0 > d(z, q)) Q[C] = z, Q[H] = q, C = H;
          else break e;
        }
      }
      return le;
    }
    function d(Q, le) {
      var q = Q.sortIndex - le.sortIndex;
      return q !== 0 ? q : Q.id - le.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      r.unstable_now = function() {
        return h.now();
      };
    } else {
      var p = Date, m = p.now();
      r.unstable_now = function() {
        return p.now() - m;
      };
    }
    var k = [], S = [], v = 1, y = null, x = 3, T = !1, _ = !1, E = !1, w = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, P = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(Q) {
      for (var le = l(S); le !== null; ) {
        if (le.callback === null) u(S);
        else if (le.startTime <= Q) u(S), le.sortIndex = le.expirationTime, i(k, le);
        else break;
        le = l(S);
      }
    }
    function K(Q) {
      if (E = !1, U(Q), !_) if (l(k) !== null) _ = !0, ce(D);
      else {
        var le = l(S);
        le !== null && ue(K, le.startTime - Q);
      }
    }
    function D(Q, le) {
      _ = !1, E && (E = !1, V($), $ = -1), T = !0;
      var q = x;
      try {
        for (U(le), y = l(k); y !== null && (!(y.expirationTime > le) || Q && !Te()); ) {
          var C = y.callback;
          if (typeof C == "function") {
            y.callback = null, x = y.priorityLevel;
            var j = C(y.expirationTime <= le);
            le = r.unstable_now(), typeof j == "function" ? y.callback = j : y === l(k) && u(k), U(le);
          } else u(k);
          y = l(k);
        }
        if (y !== null) var ne = !0;
        else {
          var me = l(S);
          me !== null && ue(K, me.startTime - le), ne = !1;
        }
        return ne;
      } finally {
        y = null, x = q, T = !1;
      }
    }
    var B = !1, L = null, $ = -1, ie = 5, Z = -1;
    function Te() {
      return !(r.unstable_now() - Z < ie);
    }
    function Me() {
      if (L !== null) {
        var Q = r.unstable_now();
        Z = Q;
        var le = !0;
        try {
          le = L(!0, Q);
        } finally {
          le ? ee() : (B = !1, L = null);
        }
      } else B = !1;
    }
    var ee;
    if (typeof P == "function") ee = function() {
      P(Me);
    };
    else if (typeof MessageChannel < "u") {
      var oe = new MessageChannel(), G = oe.port2;
      oe.port1.onmessage = Me, ee = function() {
        G.postMessage(null);
      };
    } else ee = function() {
      w(Me, 0);
    };
    function ce(Q) {
      L = Q, B || (B = !0, ee());
    }
    function ue(Q, le) {
      $ = w(function() {
        Q(r.unstable_now());
      }, le);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, r.unstable_continueExecution = function() {
      _ || T || (_ = !0, ce(D));
    }, r.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ie = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, r.unstable_getFirstCallbackNode = function() {
      return l(k);
    }, r.unstable_next = function(Q) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var le = 3;
          break;
        default:
          le = x;
      }
      var q = x;
      x = le;
      try {
        return Q();
      } finally {
        x = q;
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
      var q = x;
      x = Q;
      try {
        return le();
      } finally {
        x = q;
      }
    }, r.unstable_scheduleCallback = function(Q, le, q) {
      var C = r.unstable_now();
      switch (typeof q == "object" && q !== null ? (q = q.delay, q = typeof q == "number" && 0 < q ? C + q : C) : q = C, Q) {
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
      return j = q + j, Q = { id: v++, callback: le, priorityLevel: Q, startTime: q, expirationTime: j, sortIndex: -1 }, q > C ? (Q.sortIndex = q, i(S, Q), l(k) === null && Q === l(S) && (E ? (V($), $ = -1) : E = !0, ue(K, q - C))) : (Q.sortIndex = j, i(k, Q), _ || T || (_ = !0, ce(D))), Q;
    }, r.unstable_shouldYield = Te, r.unstable_wrapCallback = function(Q) {
      var le = x;
      return function() {
        var q = x;
        x = le;
        try {
          return Q.apply(this, arguments);
        } finally {
          x = q;
        }
      };
    };
  })(wo)), wo;
}
var Fd;
function gp() {
  return Fd || (Fd = 1, So.exports = yp()), So.exports;
}
var Dd;
function xp() {
  if (Dd) return Jt;
  Dd = 1;
  var r = tu(), i = gp();
  function l(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), d = {};
  function h(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, S = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, y = {};
  function x(e) {
    return k.call(y, e) ? !0 : k.call(v, e) ? !1 : S.test(e) ? y[e] = !0 : (v[e] = !0, !1);
  }
  function T(e, t, n, s) {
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
  function _(e, t, n, s) {
    if (t === null || typeof t > "u" || T(e, t, n, s)) return !0;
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
  function E(e, t, n, s, o, c, f) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = f;
  }
  var w = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    w[e] = new E(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    w[t] = new E(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    w[e] = new E(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    w[e] = new E(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    w[e] = new E(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    w[e] = new E(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    w[e] = new E(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    w[e] = new E(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    w[e] = new E(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var V = /[\-:]([a-z])/g;
  function P(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      V,
      P
    );
    w[t] = new E(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(V, P);
    w[t] = new E(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(V, P);
    w[t] = new E(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    w[e] = new E(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), w.xlinkHref = new E("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    w[e] = new E(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function U(e, t, n, s) {
    var o = w.hasOwnProperty(t) ? w[t] : null;
    (o !== null ? o.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (_(t, n, o, s) && (n = null), s || o === null ? x(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, s = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var K = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, D = /* @__PURE__ */ Symbol.for("react.element"), B = /* @__PURE__ */ Symbol.for("react.portal"), L = /* @__PURE__ */ Symbol.for("react.fragment"), $ = /* @__PURE__ */ Symbol.for("react.strict_mode"), ie = /* @__PURE__ */ Symbol.for("react.profiler"), Z = /* @__PURE__ */ Symbol.for("react.provider"), Te = /* @__PURE__ */ Symbol.for("react.context"), Me = /* @__PURE__ */ Symbol.for("react.forward_ref"), ee = /* @__PURE__ */ Symbol.for("react.suspense"), oe = /* @__PURE__ */ Symbol.for("react.suspense_list"), G = /* @__PURE__ */ Symbol.for("react.memo"), ce = /* @__PURE__ */ Symbol.for("react.lazy"), ue = /* @__PURE__ */ Symbol.for("react.offscreen"), Q = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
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
  var ne = !1;
  function me(e, t) {
    if (!e || ne) return "";
    ne = !0;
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
        for (var o = F.stack.split(`
`), c = s.stack.split(`
`), f = o.length - 1, g = c.length - 1; 1 <= f && 0 <= g && o[f] !== c[g]; ) g--;
        for (; 1 <= f && 0 <= g; f--, g--) if (o[f] !== c[g]) {
          if (f !== 1 || g !== 1)
            do
              if (f--, g--, 0 > g || o[f] !== c[g]) {
                var N = `
` + o[f].replace(" at new ", " at ");
                return e.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", e.displayName)), N;
              }
            while (1 <= f && 0 <= g);
          break;
        }
      }
    } finally {
      ne = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? j(e) : "";
  }
  function _e(e) {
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
        return e = me(e.type, !1), e;
      case 11:
        return e = me(e.type.render, !1), e;
      case 1:
        return e = me(e.type, !0), e;
      default:
        return "";
    }
  }
  function H(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case L:
        return "Fragment";
      case B:
        return "Portal";
      case ie:
        return "Profiler";
      case $:
        return "StrictMode";
      case ee:
        return "Suspense";
      case oe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Te:
        return (e.displayName || "Context") + ".Consumer";
      case Z:
        return (e._context.displayName || "Context") + ".Provider";
      case Me:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case G:
        return t = e.displayName || null, t !== null ? t : H(e.type) || "Memo";
      case ce:
        t = e._payload, e = e._init;
        try {
          return H(e(t));
        } catch {
        }
    }
    return null;
  }
  function z(e) {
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
  function J(e) {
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
  function xe(e) {
    var t = X(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), s = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var o = n.get, c = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return o.call(this);
      }, set: function(f) {
        s = "" + f, c.call(this, f);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return s;
      }, setValue: function(f) {
        s = "" + f;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function pe(e) {
    e._valueTracker || (e._valueTracker = xe(e));
  }
  function ke(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), s = "";
    return e && (s = X(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Ne(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function je(e, t) {
    var n = t.checked;
    return q({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function $e(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    n = J(t.value != null ? t.value : n), e._wrapperState = { initialChecked: s, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function be(e, t) {
    t = t.checked, t != null && U(e, "checked", t, !1);
  }
  function Ke(e, t) {
    be(e, t);
    var n = J(t.value), s = t.type;
    if (n != null) s === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? He(e, t.type, n) : t.hasOwnProperty("defaultValue") && He(e, t.type, J(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function qe(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var s = t.type;
      if (!(s !== "submit" && s !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function He(e, t, n) {
    (t !== "number" || Ne(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var tt = Array.isArray;
  function rt(e, t, n, s) {
    if (e = e.options, t) {
      t = {};
      for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
      for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && s && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + J(n), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === n) {
          e[o].selected = !0, s && (e[o].defaultSelected = !0);
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function mt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(l(91));
    return q({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Xe(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(l(92));
        if (tt(n)) {
          if (1 < n.length) throw Error(l(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: J(n) };
  }
  function De(e, t) {
    var n = J(t.value), s = J(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), s != null && (e.defaultValue = "" + s);
  }
  function et(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function vt(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function It(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? vt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var At, Kt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, s, o) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, s, o);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (At = At || document.createElement("div"), At.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = At.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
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
  var ae = {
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
  }, ye = ["Webkit", "ms", "Moz", "O"];
  Object.keys(ae).forEach(function(e) {
    ye.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), ae[t] = ae[e];
    });
  });
  function se(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ae.hasOwnProperty(e) && ae[e] ? ("" + t).trim() : t + "px";
  }
  function Re(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var s = n.indexOf("--") === 0, o = se(n, t[n], s);
      n === "float" && (n = "cssFloat"), s ? e.setProperty(n, o) : e[n] = o;
    }
  }
  var de = q({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function he(e, t) {
    if (t) {
      if (de[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(l(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(l(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(l(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(l(62));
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
  var ze = null;
  function ut(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var dn = null, Ct = null, Ft = null;
  function Mn(e) {
    if (e = $r(e)) {
      if (typeof dn != "function") throw Error(l(280));
      var t = e.stateNode;
      t && (t = Os(t), dn(e.stateNode, e.type, t));
    }
  }
  function hn(e) {
    Ct ? Ft ? Ft.push(e) : Ft = [e] : Ct = e;
  }
  function _n() {
    if (Ct) {
      var e = Ct, t = Ft;
      if (Ft = Ct = null, Mn(e), t) for (e = 0; e < t.length; e++) Mn(t[e]);
    }
  }
  function cs(e, t) {
    return e(t);
  }
  function mr() {
  }
  var mi = !1;
  function Li(e, t, n) {
    if (mi) return e(t, n);
    mi = !0;
    try {
      return cs(e, t, n);
    } finally {
      mi = !1, (Ct !== null || Ft !== null) && (mr(), _n());
    }
  }
  function pi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Os(n);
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
    if (n && typeof n != "function") throw Error(l(231, t, typeof n));
    return n;
  }
  var Be = !1;
  if (m) try {
    var nt = {};
    Object.defineProperty(nt, "passive", { get: function() {
      Be = !0;
    } }), window.addEventListener("test", nt, nt), window.removeEventListener("test", nt, nt);
  } catch {
    Be = !1;
  }
  function st(e, t, n, s, o, c, f, g, N) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var kt = !1, Ut = null, fn = !1, Bn = null, pr = { onError: function(e) {
    kt = !0, Ut = e;
  } };
  function vr(e, t, n, s, o, c, f, g, N) {
    kt = !1, Ut = null, st.apply(pr, arguments);
  }
  function ds(e, t, n, s, o, c, f, g, N) {
    if (vr.apply(this, arguments), kt) {
      if (kt) {
        var F = Ut;
        kt = !1, Ut = null;
      } else throw Error(l(198));
      fn || (fn = !0, Bn = F);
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
  function Ri(e) {
    if (bn(e) !== e) throw Error(l(188));
  }
  function hs(e) {
    var t = e.alternate;
    if (!t) {
      if (t = bn(e), t === null) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var n = e, s = t; ; ) {
      var o = n.return;
      if (o === null) break;
      var c = o.alternate;
      if (c === null) {
        if (s = o.return, s !== null) {
          n = s;
          continue;
        }
        break;
      }
      if (o.child === c.child) {
        for (c = o.child; c; ) {
          if (c === n) return Ri(o), e;
          if (c === s) return Ri(o), t;
          c = c.sibling;
        }
        throw Error(l(188));
      }
      if (n.return !== s.return) n = o, s = c;
      else {
        for (var f = !1, g = o.child; g; ) {
          if (g === n) {
            f = !0, n = o, s = c;
            break;
          }
          if (g === s) {
            f = !0, s = o, n = c;
            break;
          }
          g = g.sibling;
        }
        if (!f) {
          for (g = c.child; g; ) {
            if (g === n) {
              f = !0, n = c, s = o;
              break;
            }
            if (g === s) {
              f = !0, s = c, n = o;
              break;
            }
            g = g.sibling;
          }
          if (!f) throw Error(l(189));
        }
      }
      if (n.alternate !== s) throw Error(l(190));
    }
    if (n.tag !== 3) throw Error(l(188));
    return n.stateNode.current === n ? e : t;
  }
  function fs(e) {
    return e = hs(e), e !== null ? ms(e) : null;
  }
  function ms(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ms(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Tt = i.unstable_scheduleCallback, ps = i.unstable_cancelCallback, vs = i.unstable_shouldYield, Fa = i.unstable_requestPaint, ct = i.unstable_now, Kn = i.unstable_getCurrentPriorityLevel, jn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, ve = i.unstable_NormalPriority, Ge = i.unstable_LowPriority, Xt = i.unstable_IdlePriority, dt = null, Dt = null;
  function kr(e) {
    if (Dt && typeof Dt.onCommitFiberRoot == "function") try {
      Dt.onCommitFiberRoot(dt, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Mt = Math.clz32 ? Math.clz32 : Af, bf = Math.log, Pf = Math.LN2;
  function Af(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (bf(e) / Pf | 0) | 0;
  }
  var ks = 64, ys = 4194304;
  function yr(e) {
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
  function gs(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var s = 0, o = e.suspendedLanes, c = e.pingedLanes, f = n & 268435455;
    if (f !== 0) {
      var g = f & ~o;
      g !== 0 ? s = yr(g) : (c &= f, c !== 0 && (s = yr(c)));
    } else f = n & ~o, f !== 0 ? s = yr(f) : c !== 0 && (s = yr(c));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & o) === 0 && (o = s & -s, c = t & -t, o >= c || o === 16 && (c & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) n = 31 - Mt(t), o = 1 << n, s |= e[n], t &= ~o;
    return s;
  }
  function Lf(e, t) {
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
  function Rf(e, t) {
    for (var n = e.suspendedLanes, s = e.pingedLanes, o = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var f = 31 - Mt(c), g = 1 << f, N = o[f];
      N === -1 ? ((g & n) === 0 || (g & s) !== 0) && (o[f] = Lf(g, t)) : N <= t && (e.expiredLanes |= g), c &= ~g;
    }
  }
  function Da(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function cu() {
    var e = ks;
    return ks <<= 1, (ks & 4194240) === 0 && (ks = 64), e;
  }
  function za(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function gr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Mt(t), e[t] = n;
  }
  function Of(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var o = 31 - Mt(n), c = 1 << o;
      t[o] = 0, s[o] = -1, e[o] = -1, n &= ~c;
    }
  }
  function Ba(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var s = 31 - Mt(n), o = 1 << s;
      o & t | e[s] & t && (e[s] |= t), n &= ~o;
    }
  }
  var Ze = 0;
  function du(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var hu, Va, fu, mu, pu, Ka = !1, xs = [], Un = null, Hn = null, Gn = null, xr = /* @__PURE__ */ new Map(), jr = /* @__PURE__ */ new Map(), Wn = [], $f = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function vu(e, t) {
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
        xr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        jr.delete(t.pointerId);
    }
  }
  function Sr(e, t, n, s, o, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: c, targetContainers: [o] }, t !== null && (t = $r(t), t !== null && Va(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
  }
  function If(e, t, n, s, o) {
    switch (t) {
      case "focusin":
        return Un = Sr(Un, e, t, n, s, o), !0;
      case "dragenter":
        return Hn = Sr(Hn, e, t, n, s, o), !0;
      case "mouseover":
        return Gn = Sr(Gn, e, t, n, s, o), !0;
      case "pointerover":
        var c = o.pointerId;
        return xr.set(c, Sr(xr.get(c) || null, e, t, n, s, o)), !0;
      case "gotpointercapture":
        return c = o.pointerId, jr.set(c, Sr(jr.get(c) || null, e, t, n, s, o)), !0;
    }
    return !1;
  }
  function ku(e) {
    var t = vi(e.target);
    if (t !== null) {
      var n = bn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Vn(n), t !== null) {
            e.blockedOn = t, pu(e.priority, function() {
              fu(n);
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
  function js(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ha(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        ze = s, n.target.dispatchEvent(s), ze = null;
      } else return t = $r(n), t !== null && Va(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function yu(e, t, n) {
    js(e) && n.delete(t);
  }
  function Ff() {
    Ka = !1, Un !== null && js(Un) && (Un = null), Hn !== null && js(Hn) && (Hn = null), Gn !== null && js(Gn) && (Gn = null), xr.forEach(yu), jr.forEach(yu);
  }
  function wr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ka || (Ka = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Ff)));
  }
  function Er(e) {
    function t(o) {
      return wr(o, e);
    }
    if (0 < xs.length) {
      wr(xs[0], e);
      for (var n = 1; n < xs.length; n++) {
        var s = xs[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Un !== null && wr(Un, e), Hn !== null && wr(Hn, e), Gn !== null && wr(Gn, e), xr.forEach(t), jr.forEach(t), n = 0; n < Wn.length; n++) s = Wn[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < Wn.length && (n = Wn[0], n.blockedOn === null); ) ku(n), n.blockedOn === null && Wn.shift();
  }
  var Oi = K.ReactCurrentBatchConfig, Ss = !0;
  function Df(e, t, n, s) {
    var o = Ze, c = Oi.transition;
    Oi.transition = null;
    try {
      Ze = 1, Ua(e, t, n, s);
    } finally {
      Ze = o, Oi.transition = c;
    }
  }
  function zf(e, t, n, s) {
    var o = Ze, c = Oi.transition;
    Oi.transition = null;
    try {
      Ze = 4, Ua(e, t, n, s);
    } finally {
      Ze = o, Oi.transition = c;
    }
  }
  function Ua(e, t, n, s) {
    if (Ss) {
      var o = Ha(e, t, n, s);
      if (o === null) ol(e, t, s, ws, n), vu(e, s);
      else if (If(o, e, t, n, s)) s.stopPropagation();
      else if (vu(e, s), t & 4 && -1 < $f.indexOf(e)) {
        for (; o !== null; ) {
          var c = $r(o);
          if (c !== null && hu(c), c = Ha(e, t, n, s), c === null && ol(e, t, s, ws, n), c === o) break;
          o = c;
        }
        o !== null && s.stopPropagation();
      } else ol(e, t, s, null, n);
    }
  }
  var ws = null;
  function Ha(e, t, n, s) {
    if (ws = null, e = ut(s), e = vi(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Vn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ws = e, null;
  }
  function gu(e) {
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
          case jn:
            return 1;
          case R:
            return 4;
          case ve:
          case Ge:
            return 16;
          case Xt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Yn = null, Ga = null, Es = null;
  function xu() {
    if (Es) return Es;
    var e, t = Ga, n = t.length, s, o = "value" in Yn ? Yn.value : Yn.textContent, c = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++) ;
    var f = n - e;
    for (s = 1; s <= f && t[n - s] === o[c - s]; s++) ;
    return Es = o.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Ns(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Cs() {
    return !0;
  }
  function ju() {
    return !1;
  }
  function Zt(e) {
    function t(n, s, o, c, f) {
      this._reactName = n, this._targetInst = o, this.type = s, this.nativeEvent = c, this.target = f, this.currentTarget = null;
      for (var g in e) e.hasOwnProperty(g) && (n = e[g], this[g] = n ? n(c) : c[g]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Cs : ju, this.isPropagationStopped = ju, this;
    }
    return q(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Cs);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Cs);
    }, persist: function() {
    }, isPersistent: Cs }), t;
  }
  var $i = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Wa = Zt($i), Nr = q({}, $i, { view: 0, detail: 0 }), Bf = Zt(Nr), Ya, Qa, Cr, Ts = q({}, Nr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Xa, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Cr && (Cr && e.type === "mousemove" ? (Ya = e.screenX - Cr.screenX, Qa = e.screenY - Cr.screenY) : Qa = Ya = 0, Cr = e), Ya);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Qa;
  } }), Su = Zt(Ts), Vf = q({}, Ts, { dataTransfer: 0 }), Kf = Zt(Vf), Uf = q({}, Nr, { relatedTarget: 0 }), Ja = Zt(Uf), Hf = q({}, $i, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Gf = Zt(Hf), Wf = q({}, $i, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Yf = Zt(Wf), Qf = q({}, $i, { data: 0 }), wu = Zt(Qf), Jf = {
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
  }, Xf = {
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
  }, Zf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function qf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Zf[e]) ? !!t[e] : !1;
  }
  function Xa() {
    return qf;
  }
  var em = q({}, Nr, { key: function(e) {
    if (e.key) {
      var t = Jf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ns(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Xf[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Xa, charCode: function(e) {
    return e.type === "keypress" ? Ns(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ns(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), tm = Zt(em), nm = q({}, Ts, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Eu = Zt(nm), im = q({}, Nr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Xa }), rm = Zt(im), sm = q({}, $i, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), am = Zt(sm), lm = q({}, Ts, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), om = Zt(lm), um = [9, 13, 27, 32], Za = m && "CompositionEvent" in window, Tr = null;
  m && "documentMode" in document && (Tr = document.documentMode);
  var cm = m && "TextEvent" in window && !Tr, Nu = m && (!Za || Tr && 8 < Tr && 11 >= Tr), Cu = " ", Tu = !1;
  function Mu(e, t) {
    switch (e) {
      case "keyup":
        return um.indexOf(t.keyCode) !== -1;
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
  function _u(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ii = !1;
  function dm(e, t) {
    switch (e) {
      case "compositionend":
        return _u(t);
      case "keypress":
        return t.which !== 32 ? null : (Tu = !0, Cu);
      case "textInput":
        return e = t.data, e === Cu && Tu ? null : e;
      default:
        return null;
    }
  }
  function hm(e, t) {
    if (Ii) return e === "compositionend" || !Za && Mu(e, t) ? (e = xu(), Es = Ga = Yn = null, Ii = !1, e) : null;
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
        return Nu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var fm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function bu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!fm[e.type] : t === "textarea";
  }
  function Pu(e, t, n, s) {
    hn(s), t = As(t, "onChange"), 0 < t.length && (n = new Wa("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
  }
  var Mr = null, _r = null;
  function mm(e) {
    Qu(e, 0);
  }
  function Ms(e) {
    var t = Vi(e);
    if (ke(t)) return e;
  }
  function pm(e, t) {
    if (e === "change") return t;
  }
  var Au = !1;
  if (m) {
    var qa;
    if (m) {
      var el = "oninput" in document;
      if (!el) {
        var Lu = document.createElement("div");
        Lu.setAttribute("oninput", "return;"), el = typeof Lu.oninput == "function";
      }
      qa = el;
    } else qa = !1;
    Au = qa && (!document.documentMode || 9 < document.documentMode);
  }
  function Ru() {
    Mr && (Mr.detachEvent("onpropertychange", Ou), _r = Mr = null);
  }
  function Ou(e) {
    if (e.propertyName === "value" && Ms(_r)) {
      var t = [];
      Pu(t, _r, e, ut(e)), Li(mm, t);
    }
  }
  function vm(e, t, n) {
    e === "focusin" ? (Ru(), Mr = t, _r = n, Mr.attachEvent("onpropertychange", Ou)) : e === "focusout" && Ru();
  }
  function km(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ms(_r);
  }
  function ym(e, t) {
    if (e === "click") return Ms(t);
  }
  function gm(e, t) {
    if (e === "input" || e === "change") return Ms(t);
  }
  function xm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mn = typeof Object.is == "function" ? Object.is : xm;
  function br(e, t) {
    if (mn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), s = Object.keys(t);
    if (n.length !== s.length) return !1;
    for (s = 0; s < n.length; s++) {
      var o = n[s];
      if (!k.call(t, o) || !mn(e[o], t[o])) return !1;
    }
    return !0;
  }
  function $u(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Iu(e, t) {
    var n = $u(e);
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
      n = $u(n);
    }
  }
  function Fu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Fu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Du() {
    for (var e = window, t = Ne(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Ne(e.document);
    }
    return t;
  }
  function tl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function jm(e) {
    var t = Du(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Fu(n.ownerDocument.documentElement, n)) {
      if (s !== null && tl(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var o = n.textContent.length, c = Math.min(s.start, o);
          s = s.end === void 0 ? c : Math.min(s.end, o), !e.extend && c > s && (o = s, s = c, c = o), o = Iu(n, c);
          var f = Iu(
            n,
            s
          );
          o && f && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== f.node || e.focusOffset !== f.offset) && (t = t.createRange(), t.setStart(o.node, o.offset), e.removeAllRanges(), c > s ? (e.addRange(t), e.extend(f.node, f.offset)) : (t.setEnd(f.node, f.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Sm = m && "documentMode" in document && 11 >= document.documentMode, Fi = null, nl = null, Pr = null, il = !1;
  function zu(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    il || Fi == null || Fi !== Ne(s) || (s = Fi, "selectionStart" in s && tl(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Pr && br(Pr, s) || (Pr = s, s = As(nl, "onSelect"), 0 < s.length && (t = new Wa("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Fi)));
  }
  function _s(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Di = { animationend: _s("Animation", "AnimationEnd"), animationiteration: _s("Animation", "AnimationIteration"), animationstart: _s("Animation", "AnimationStart"), transitionend: _s("Transition", "TransitionEnd") }, rl = {}, Bu = {};
  m && (Bu = document.createElement("div").style, "AnimationEvent" in window || (delete Di.animationend.animation, delete Di.animationiteration.animation, delete Di.animationstart.animation), "TransitionEvent" in window || delete Di.transitionend.transition);
  function bs(e) {
    if (rl[e]) return rl[e];
    if (!Di[e]) return e;
    var t = Di[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Bu) return rl[e] = t[n];
    return e;
  }
  var Vu = bs("animationend"), Ku = bs("animationiteration"), Uu = bs("animationstart"), Hu = bs("transitionend"), Gu = /* @__PURE__ */ new Map(), Wu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Qn(e, t) {
    Gu.set(e, t), h(t, [e]);
  }
  for (var sl = 0; sl < Wu.length; sl++) {
    var al = Wu[sl], wm = al.toLowerCase(), Em = al[0].toUpperCase() + al.slice(1);
    Qn(wm, "on" + Em);
  }
  Qn(Vu, "onAnimationEnd"), Qn(Ku, "onAnimationIteration"), Qn(Uu, "onAnimationStart"), Qn("dblclick", "onDoubleClick"), Qn("focusin", "onFocus"), Qn("focusout", "onBlur"), Qn(Hu, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ar = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Nm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ar));
  function Yu(e, t, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, ds(s, t, void 0, e), e.currentTarget = null;
  }
  function Qu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], o = s.event;
      s = s.listeners;
      e: {
        var c = void 0;
        if (t) for (var f = s.length - 1; 0 <= f; f--) {
          var g = s[f], N = g.instance, F = g.currentTarget;
          if (g = g.listener, N !== c && o.isPropagationStopped()) break e;
          Yu(o, g, F), c = N;
        }
        else for (f = 0; f < s.length; f++) {
          if (g = s[f], N = g.instance, F = g.currentTarget, g = g.listener, N !== c && o.isPropagationStopped()) break e;
          Yu(o, g, F), c = N;
        }
      }
    }
    if (fn) throw e = Bn, fn = !1, Bn = null, e;
  }
  function at(e, t) {
    var n = t[ml];
    n === void 0 && (n = t[ml] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (Ju(t, e, 2, !1), n.add(s));
  }
  function ll(e, t, n) {
    var s = 0;
    t && (s |= 4), Ju(n, e, s, t);
  }
  var Ps = "_reactListening" + Math.random().toString(36).slice(2);
  function Lr(e) {
    if (!e[Ps]) {
      e[Ps] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Nm.has(n) || ll(n, !1, e), ll(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ps] || (t[Ps] = !0, ll("selectionchange", !1, t));
    }
  }
  function Ju(e, t, n, s) {
    switch (gu(t)) {
      case 1:
        var o = Df;
        break;
      case 4:
        o = zf;
        break;
      default:
        o = Ua;
    }
    n = o.bind(null, t, n, e), o = void 0, !Be || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), s ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
  }
  function ol(e, t, n, s, o) {
    var c = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var f = s.tag;
      if (f === 3 || f === 4) {
        var g = s.stateNode.containerInfo;
        if (g === o || g.nodeType === 8 && g.parentNode === o) break;
        if (f === 4) for (f = s.return; f !== null; ) {
          var N = f.tag;
          if ((N === 3 || N === 4) && (N = f.stateNode.containerInfo, N === o || N.nodeType === 8 && N.parentNode === o)) return;
          f = f.return;
        }
        for (; g !== null; ) {
          if (f = vi(g), f === null) return;
          if (N = f.tag, N === 5 || N === 6) {
            s = c = f;
            continue e;
          }
          g = g.parentNode;
        }
      }
      s = s.return;
    }
    Li(function() {
      var F = c, Y = ut(n), te = [];
      e: {
        var W = Gu.get(e);
        if (W !== void 0) {
          var fe = Wa, Se = e;
          switch (e) {
            case "keypress":
              if (Ns(n) === 0) break e;
            case "keydown":
            case "keyup":
              fe = tm;
              break;
            case "focusin":
              Se = "focus", fe = Ja;
              break;
            case "focusout":
              Se = "blur", fe = Ja;
              break;
            case "beforeblur":
            case "afterblur":
              fe = Ja;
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
              fe = Su;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              fe = Kf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              fe = rm;
              break;
            case Vu:
            case Ku:
            case Uu:
              fe = Gf;
              break;
            case Hu:
              fe = am;
              break;
            case "scroll":
              fe = Bf;
              break;
            case "wheel":
              fe = om;
              break;
            case "copy":
            case "cut":
            case "paste":
              fe = Yf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              fe = Eu;
          }
          var Ee = (t & 4) !== 0, yt = !Ee && e === "scroll", A = Ee ? W !== null ? W + "Capture" : null : W;
          Ee = [];
          for (var M = F, O; M !== null; ) {
            O = M;
            var re = O.stateNode;
            if (O.tag === 5 && re !== null && (O = re, A !== null && (re = pi(M, A), re != null && Ee.push(Rr(M, re, O)))), yt) break;
            M = M.return;
          }
          0 < Ee.length && (W = new fe(W, Se, null, n, Y), te.push({ event: W, listeners: Ee }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (W = e === "mouseover" || e === "pointerover", fe = e === "mouseout" || e === "pointerout", W && n !== ze && (Se = n.relatedTarget || n.fromElement) && (vi(Se) || Se[Pn])) break e;
          if ((fe || W) && (W = Y.window === Y ? Y : (W = Y.ownerDocument) ? W.defaultView || W.parentWindow : window, fe ? (Se = n.relatedTarget || n.toElement, fe = F, Se = Se ? vi(Se) : null, Se !== null && (yt = bn(Se), Se !== yt || Se.tag !== 5 && Se.tag !== 6) && (Se = null)) : (fe = null, Se = F), fe !== Se)) {
            if (Ee = Su, re = "onMouseLeave", A = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (Ee = Eu, re = "onPointerLeave", A = "onPointerEnter", M = "pointer"), yt = fe == null ? W : Vi(fe), O = Se == null ? W : Vi(Se), W = new Ee(re, M + "leave", fe, n, Y), W.target = yt, W.relatedTarget = O, re = null, vi(Y) === F && (Ee = new Ee(A, M + "enter", Se, n, Y), Ee.target = O, Ee.relatedTarget = yt, re = Ee), yt = re, fe && Se) t: {
              for (Ee = fe, A = Se, M = 0, O = Ee; O; O = zi(O)) M++;
              for (O = 0, re = A; re; re = zi(re)) O++;
              for (; 0 < M - O; ) Ee = zi(Ee), M--;
              for (; 0 < O - M; ) A = zi(A), O--;
              for (; M--; ) {
                if (Ee === A || A !== null && Ee === A.alternate) break t;
                Ee = zi(Ee), A = zi(A);
              }
              Ee = null;
            }
            else Ee = null;
            fe !== null && Xu(te, W, fe, Ee, !1), Se !== null && yt !== null && Xu(te, yt, Se, Ee, !0);
          }
        }
        e: {
          if (W = F ? Vi(F) : window, fe = W.nodeName && W.nodeName.toLowerCase(), fe === "select" || fe === "input" && W.type === "file") var Ce = pm;
          else if (bu(W)) if (Au) Ce = gm;
          else {
            Ce = km;
            var Pe = vm;
          }
          else (fe = W.nodeName) && fe.toLowerCase() === "input" && (W.type === "checkbox" || W.type === "radio") && (Ce = ym);
          if (Ce && (Ce = Ce(e, F))) {
            Pu(te, Ce, n, Y);
            break e;
          }
          Pe && Pe(e, W, F), e === "focusout" && (Pe = W._wrapperState) && Pe.controlled && W.type === "number" && He(W, "number", W.value);
        }
        switch (Pe = F ? Vi(F) : window, e) {
          case "focusin":
            (bu(Pe) || Pe.contentEditable === "true") && (Fi = Pe, nl = F, Pr = null);
            break;
          case "focusout":
            Pr = nl = Fi = null;
            break;
          case "mousedown":
            il = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            il = !1, zu(te, n, Y);
            break;
          case "selectionchange":
            if (Sm) break;
          case "keydown":
          case "keyup":
            zu(te, n, Y);
        }
        var Ae;
        if (Za) e: {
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
        else Ii ? Mu(e, n) && (Oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Oe = "onCompositionStart");
        Oe && (Nu && n.locale !== "ko" && (Ii || Oe !== "onCompositionStart" ? Oe === "onCompositionEnd" && Ii && (Ae = xu()) : (Yn = Y, Ga = "value" in Yn ? Yn.value : Yn.textContent, Ii = !0)), Pe = As(F, Oe), 0 < Pe.length && (Oe = new wu(Oe, e, null, n, Y), te.push({ event: Oe, listeners: Pe }), Ae ? Oe.data = Ae : (Ae = _u(n), Ae !== null && (Oe.data = Ae)))), (Ae = cm ? dm(e, n) : hm(e, n)) && (F = As(F, "onBeforeInput"), 0 < F.length && (Y = new wu("onBeforeInput", "beforeinput", null, n, Y), te.push({ event: Y, listeners: F }), Y.data = Ae));
      }
      Qu(te, t);
    });
  }
  function Rr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function As(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var o = e, c = o.stateNode;
      o.tag === 5 && c !== null && (o = c, c = pi(e, n), c != null && s.unshift(Rr(e, c, o)), c = pi(e, t), c != null && s.push(Rr(e, c, o))), e = e.return;
    }
    return s;
  }
  function zi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Xu(e, t, n, s, o) {
    for (var c = t._reactName, f = []; n !== null && n !== s; ) {
      var g = n, N = g.alternate, F = g.stateNode;
      if (N !== null && N === s) break;
      g.tag === 5 && F !== null && (g = F, o ? (N = pi(n, c), N != null && f.unshift(Rr(n, N, g))) : o || (N = pi(n, c), N != null && f.push(Rr(n, N, g)))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var Cm = /\r\n?/g, Tm = /\u0000|\uFFFD/g;
  function Zu(e) {
    return (typeof e == "string" ? e : "" + e).replace(Cm, `
`).replace(Tm, "");
  }
  function Ls(e, t, n) {
    if (t = Zu(t), Zu(e) !== t && n) throw Error(l(425));
  }
  function Rs() {
  }
  var ul = null, cl = null;
  function dl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var hl = typeof setTimeout == "function" ? setTimeout : void 0, Mm = typeof clearTimeout == "function" ? clearTimeout : void 0, qu = typeof Promise == "function" ? Promise : void 0, _m = typeof queueMicrotask == "function" ? queueMicrotask : typeof qu < "u" ? function(e) {
    return qu.resolve(null).then(e).catch(bm);
  } : hl;
  function bm(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function fl(e, t) {
    var n = t, s = 0;
    do {
      var o = n.nextSibling;
      if (e.removeChild(n), o && o.nodeType === 8) if (n = o.data, n === "/$") {
        if (s === 0) {
          e.removeChild(o), Er(t);
          return;
        }
        s--;
      } else n !== "$" && n !== "$?" && n !== "$!" || s++;
      n = o;
    } while (n);
    Er(t);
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
  function ec(e) {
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
  var Bi = Math.random().toString(36).slice(2), Sn = "__reactFiber$" + Bi, Or = "__reactProps$" + Bi, Pn = "__reactContainer$" + Bi, ml = "__reactEvents$" + Bi, Pm = "__reactListeners$" + Bi, Am = "__reactHandles$" + Bi;
  function vi(e) {
    var t = e[Sn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Pn] || n[Sn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ec(e); e !== null; ) {
          if (n = e[Sn]) return n;
          e = ec(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function $r(e) {
    return e = e[Sn] || e[Pn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Vi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(l(33));
  }
  function Os(e) {
    return e[Or] || null;
  }
  var pl = [], Ki = -1;
  function Xn(e) {
    return { current: e };
  }
  function lt(e) {
    0 > Ki || (e.current = pl[Ki], pl[Ki] = null, Ki--);
  }
  function it(e, t) {
    Ki++, pl[Ki] = e.current, e.current = t;
  }
  var Zn = {}, Lt = Xn(Zn), Ht = Xn(!1), ki = Zn;
  function Ui(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Zn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var o = {}, c;
    for (c in n) o[c] = t[c];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
  }
  function Gt(e) {
    return e = e.childContextTypes, e != null;
  }
  function $s() {
    lt(Ht), lt(Lt);
  }
  function tc(e, t, n) {
    if (Lt.current !== Zn) throw Error(l(168));
    it(Lt, t), it(Ht, n);
  }
  function nc(e, t, n) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var o in s) if (!(o in t)) throw Error(l(108, z(e) || "Unknown", o));
    return q({}, n, s);
  }
  function Is(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Zn, ki = Lt.current, it(Lt, e), it(Ht, Ht.current), !0;
  }
  function ic(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(l(169));
    n ? (e = nc(e, t, ki), s.__reactInternalMemoizedMergedChildContext = e, lt(Ht), lt(Lt), it(Lt, e)) : lt(Ht), it(Ht, n);
  }
  var An = null, Fs = !1, vl = !1;
  function rc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function Lm(e) {
    Fs = !0, rc(e);
  }
  function qn() {
    if (!vl && An !== null) {
      vl = !0;
      var e = 0, t = Ze;
      try {
        var n = An;
        for (Ze = 1; e < n.length; e++) {
          var s = n[e];
          do
            s = s(!0);
          while (s !== null);
        }
        An = null, Fs = !1;
      } catch (o) {
        throw An !== null && (An = An.slice(e + 1)), Tt(jn, qn), o;
      } finally {
        Ze = t, vl = !1;
      }
    }
    return null;
  }
  var Hi = [], Gi = 0, Ds = null, zs = 0, rn = [], sn = 0, yi = null, Ln = 1, Rn = "";
  function gi(e, t) {
    Hi[Gi++] = zs, Hi[Gi++] = Ds, Ds = e, zs = t;
  }
  function sc(e, t, n) {
    rn[sn++] = Ln, rn[sn++] = Rn, rn[sn++] = yi, yi = e;
    var s = Ln;
    e = Rn;
    var o = 32 - Mt(s) - 1;
    s &= ~(1 << o), n += 1;
    var c = 32 - Mt(t) + o;
    if (30 < c) {
      var f = o - o % 5;
      c = (s & (1 << f) - 1).toString(32), s >>= f, o -= f, Ln = 1 << 32 - Mt(t) + o | n << o | s, Rn = c + e;
    } else Ln = 1 << c | n << o | s, Rn = e;
  }
  function kl(e) {
    e.return !== null && (gi(e, 1), sc(e, 1, 0));
  }
  function yl(e) {
    for (; e === Ds; ) Ds = Hi[--Gi], Hi[Gi] = null, zs = Hi[--Gi], Hi[Gi] = null;
    for (; e === yi; ) yi = rn[--sn], rn[sn] = null, Rn = rn[--sn], rn[sn] = null, Ln = rn[--sn], rn[sn] = null;
  }
  var qt = null, en = null, ot = !1, pn = null;
  function ac(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function lc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, qt = e, en = Jn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, qt = e, en = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = yi !== null ? { id: Ln, overflow: Rn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = un(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, qt = e, en = null, !0) : !1;
      default:
        return !1;
    }
  }
  function gl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function xl(e) {
    if (ot) {
      var t = en;
      if (t) {
        var n = t;
        if (!lc(e, t)) {
          if (gl(e)) throw Error(l(418));
          t = Jn(n.nextSibling);
          var s = qt;
          t && lc(e, t) ? ac(s, n) : (e.flags = e.flags & -4097 | 2, ot = !1, qt = e);
        }
      } else {
        if (gl(e)) throw Error(l(418));
        e.flags = e.flags & -4097 | 2, ot = !1, qt = e;
      }
    }
  }
  function oc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    qt = e;
  }
  function Bs(e) {
    if (e !== qt) return !1;
    if (!ot) return oc(e), ot = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !dl(e.type, e.memoizedProps)), t && (t = en)) {
      if (gl(e)) throw uc(), Error(l(418));
      for (; t; ) ac(e, t), t = Jn(t.nextSibling);
    }
    if (oc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                en = Jn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        en = null;
      }
    } else en = qt ? Jn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function uc() {
    for (var e = en; e; ) e = Jn(e.nextSibling);
  }
  function Wi() {
    en = qt = null, ot = !1;
  }
  function jl(e) {
    pn === null ? pn = [e] : pn.push(e);
  }
  var Rm = K.ReactCurrentBatchConfig;
  function Ir(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(l(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(l(147, e));
        var o = s, c = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === c ? t.ref : (t = function(f) {
          var g = o.refs;
          f === null ? delete g[c] : g[c] = f;
        }, t._stringRef = c, t);
      }
      if (typeof e != "string") throw Error(l(284));
      if (!n._owner) throw Error(l(290, e));
    }
    return e;
  }
  function Vs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(l(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function cc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function dc(e) {
    function t(A, M) {
      if (e) {
        var O = A.deletions;
        O === null ? (A.deletions = [M], A.flags |= 16) : O.push(M);
      }
    }
    function n(A, M) {
      if (!e) return null;
      for (; M !== null; ) t(A, M), M = M.sibling;
      return null;
    }
    function s(A, M) {
      for (A = /* @__PURE__ */ new Map(); M !== null; ) M.key !== null ? A.set(M.key, M) : A.set(M.index, M), M = M.sibling;
      return A;
    }
    function o(A, M) {
      return A = li(A, M), A.index = 0, A.sibling = null, A;
    }
    function c(A, M, O) {
      return A.index = O, e ? (O = A.alternate, O !== null ? (O = O.index, O < M ? (A.flags |= 2, M) : O) : (A.flags |= 2, M)) : (A.flags |= 1048576, M);
    }
    function f(A) {
      return e && A.alternate === null && (A.flags |= 2), A;
    }
    function g(A, M, O, re) {
      return M === null || M.tag !== 6 ? (M = fo(O, A.mode, re), M.return = A, M) : (M = o(M, O), M.return = A, M);
    }
    function N(A, M, O, re) {
      var Ce = O.type;
      return Ce === L ? Y(A, M, O.props.children, re, O.key) : M !== null && (M.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === ce && cc(Ce) === M.type) ? (re = o(M, O.props), re.ref = Ir(A, M, O), re.return = A, re) : (re = ha(O.type, O.key, O.props, null, A.mode, re), re.ref = Ir(A, M, O), re.return = A, re);
    }
    function F(A, M, O, re) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== O.containerInfo || M.stateNode.implementation !== O.implementation ? (M = mo(O, A.mode, re), M.return = A, M) : (M = o(M, O.children || []), M.return = A, M);
    }
    function Y(A, M, O, re, Ce) {
      return M === null || M.tag !== 7 ? (M = Ti(O, A.mode, re, Ce), M.return = A, M) : (M = o(M, O), M.return = A, M);
    }
    function te(A, M, O) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = fo("" + M, A.mode, O), M.return = A, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case D:
            return O = ha(M.type, M.key, M.props, null, A.mode, O), O.ref = Ir(A, null, M), O.return = A, O;
          case B:
            return M = mo(M, A.mode, O), M.return = A, M;
          case ce:
            var re = M._init;
            return te(A, re(M._payload), O);
        }
        if (tt(M) || le(M)) return M = Ti(M, A.mode, O, null), M.return = A, M;
        Vs(A, M);
      }
      return null;
    }
    function W(A, M, O, re) {
      var Ce = M !== null ? M.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number") return Ce !== null ? null : g(A, M, "" + O, re);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case D:
            return O.key === Ce ? N(A, M, O, re) : null;
          case B:
            return O.key === Ce ? F(A, M, O, re) : null;
          case ce:
            return Ce = O._init, W(
              A,
              M,
              Ce(O._payload),
              re
            );
        }
        if (tt(O) || le(O)) return Ce !== null ? null : Y(A, M, O, re, null);
        Vs(A, O);
      }
      return null;
    }
    function fe(A, M, O, re, Ce) {
      if (typeof re == "string" && re !== "" || typeof re == "number") return A = A.get(O) || null, g(M, A, "" + re, Ce);
      if (typeof re == "object" && re !== null) {
        switch (re.$$typeof) {
          case D:
            return A = A.get(re.key === null ? O : re.key) || null, N(M, A, re, Ce);
          case B:
            return A = A.get(re.key === null ? O : re.key) || null, F(M, A, re, Ce);
          case ce:
            var Pe = re._init;
            return fe(A, M, O, Pe(re._payload), Ce);
        }
        if (tt(re) || le(re)) return A = A.get(O) || null, Y(M, A, re, Ce, null);
        Vs(M, re);
      }
      return null;
    }
    function Se(A, M, O, re) {
      for (var Ce = null, Pe = null, Ae = M, Oe = M = 0, Nt = null; Ae !== null && Oe < O.length; Oe++) {
        Ae.index > Oe ? (Nt = Ae, Ae = null) : Nt = Ae.sibling;
        var Qe = W(A, Ae, O[Oe], re);
        if (Qe === null) {
          Ae === null && (Ae = Nt);
          break;
        }
        e && Ae && Qe.alternate === null && t(A, Ae), M = c(Qe, M, Oe), Pe === null ? Ce = Qe : Pe.sibling = Qe, Pe = Qe, Ae = Nt;
      }
      if (Oe === O.length) return n(A, Ae), ot && gi(A, Oe), Ce;
      if (Ae === null) {
        for (; Oe < O.length; Oe++) Ae = te(A, O[Oe], re), Ae !== null && (M = c(Ae, M, Oe), Pe === null ? Ce = Ae : Pe.sibling = Ae, Pe = Ae);
        return ot && gi(A, Oe), Ce;
      }
      for (Ae = s(A, Ae); Oe < O.length; Oe++) Nt = fe(Ae, A, Oe, O[Oe], re), Nt !== null && (e && Nt.alternate !== null && Ae.delete(Nt.key === null ? Oe : Nt.key), M = c(Nt, M, Oe), Pe === null ? Ce = Nt : Pe.sibling = Nt, Pe = Nt);
      return e && Ae.forEach(function(oi) {
        return t(A, oi);
      }), ot && gi(A, Oe), Ce;
    }
    function Ee(A, M, O, re) {
      var Ce = le(O);
      if (typeof Ce != "function") throw Error(l(150));
      if (O = Ce.call(O), O == null) throw Error(l(151));
      for (var Pe = Ce = null, Ae = M, Oe = M = 0, Nt = null, Qe = O.next(); Ae !== null && !Qe.done; Oe++, Qe = O.next()) {
        Ae.index > Oe ? (Nt = Ae, Ae = null) : Nt = Ae.sibling;
        var oi = W(A, Ae, Qe.value, re);
        if (oi === null) {
          Ae === null && (Ae = Nt);
          break;
        }
        e && Ae && oi.alternate === null && t(A, Ae), M = c(oi, M, Oe), Pe === null ? Ce = oi : Pe.sibling = oi, Pe = oi, Ae = Nt;
      }
      if (Qe.done) return n(
        A,
        Ae
      ), ot && gi(A, Oe), Ce;
      if (Ae === null) {
        for (; !Qe.done; Oe++, Qe = O.next()) Qe = te(A, Qe.value, re), Qe !== null && (M = c(Qe, M, Oe), Pe === null ? Ce = Qe : Pe.sibling = Qe, Pe = Qe);
        return ot && gi(A, Oe), Ce;
      }
      for (Ae = s(A, Ae); !Qe.done; Oe++, Qe = O.next()) Qe = fe(Ae, A, Oe, Qe.value, re), Qe !== null && (e && Qe.alternate !== null && Ae.delete(Qe.key === null ? Oe : Qe.key), M = c(Qe, M, Oe), Pe === null ? Ce = Qe : Pe.sibling = Qe, Pe = Qe);
      return e && Ae.forEach(function(fp) {
        return t(A, fp);
      }), ot && gi(A, Oe), Ce;
    }
    function yt(A, M, O, re) {
      if (typeof O == "object" && O !== null && O.type === L && O.key === null && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case D:
            e: {
              for (var Ce = O.key, Pe = M; Pe !== null; ) {
                if (Pe.key === Ce) {
                  if (Ce = O.type, Ce === L) {
                    if (Pe.tag === 7) {
                      n(A, Pe.sibling), M = o(Pe, O.props.children), M.return = A, A = M;
                      break e;
                    }
                  } else if (Pe.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === ce && cc(Ce) === Pe.type) {
                    n(A, Pe.sibling), M = o(Pe, O.props), M.ref = Ir(A, Pe, O), M.return = A, A = M;
                    break e;
                  }
                  n(A, Pe);
                  break;
                } else t(A, Pe);
                Pe = Pe.sibling;
              }
              O.type === L ? (M = Ti(O.props.children, A.mode, re, O.key), M.return = A, A = M) : (re = ha(O.type, O.key, O.props, null, A.mode, re), re.ref = Ir(A, M, O), re.return = A, A = re);
            }
            return f(A);
          case B:
            e: {
              for (Pe = O.key; M !== null; ) {
                if (M.key === Pe) if (M.tag === 4 && M.stateNode.containerInfo === O.containerInfo && M.stateNode.implementation === O.implementation) {
                  n(A, M.sibling), M = o(M, O.children || []), M.return = A, A = M;
                  break e;
                } else {
                  n(A, M);
                  break;
                }
                else t(A, M);
                M = M.sibling;
              }
              M = mo(O, A.mode, re), M.return = A, A = M;
            }
            return f(A);
          case ce:
            return Pe = O._init, yt(A, M, Pe(O._payload), re);
        }
        if (tt(O)) return Se(A, M, O, re);
        if (le(O)) return Ee(A, M, O, re);
        Vs(A, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" ? (O = "" + O, M !== null && M.tag === 6 ? (n(A, M.sibling), M = o(M, O), M.return = A, A = M) : (n(A, M), M = fo(O, A.mode, re), M.return = A, A = M), f(A)) : n(A, M);
    }
    return yt;
  }
  var Yi = dc(!0), hc = dc(!1), Ks = Xn(null), Us = null, Qi = null, Sl = null;
  function wl() {
    Sl = Qi = Us = null;
  }
  function El(e) {
    var t = Ks.current;
    lt(Ks), e._currentValue = t;
  }
  function Nl(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Ji(e, t) {
    Us = e, Sl = Qi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Wt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (Sl !== e) if (e = { context: e, memoizedValue: t, next: null }, Qi === null) {
      if (Us === null) throw Error(l(308));
      Qi = e, Us.dependencies = { lanes: 0, firstContext: e };
    } else Qi = Qi.next = e;
    return t;
  }
  var xi = null;
  function Cl(e) {
    xi === null ? xi = [e] : xi.push(e);
  }
  function fc(e, t, n, s) {
    var o = t.interleaved;
    return o === null ? (n.next = n, Cl(t)) : (n.next = o.next, o.next = n), t.interleaved = n, On(e, s);
  }
  function On(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ei = !1;
  function Tl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function mc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function $n(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ti(e, t, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (We & 2) !== 0) {
      var o = s.pending;
      return o === null ? t.next = t : (t.next = o.next, o.next = t), s.pending = t, On(e, n);
    }
    return o = s.interleaved, o === null ? (t.next = t, Cl(s)) : (t.next = o.next, o.next = t), s.interleaved = t, On(e, n);
  }
  function Hs(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ba(e, n);
    }
  }
  function pc(e, t) {
    var n = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, n === s)) {
      var o = null, c = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          c === null ? o = c = f : c = c.next = f, n = n.next;
        } while (n !== null);
        c === null ? o = c = t : c = c.next = t;
      } else o = c = t;
      n = { baseState: s.baseState, firstBaseUpdate: o, lastBaseUpdate: c, shared: s.shared, effects: s.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Gs(e, t, n, s) {
    var o = e.updateQueue;
    ei = !1;
    var c = o.firstBaseUpdate, f = o.lastBaseUpdate, g = o.shared.pending;
    if (g !== null) {
      o.shared.pending = null;
      var N = g, F = N.next;
      N.next = null, f === null ? c = F : f.next = F, f = N;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, g = Y.lastBaseUpdate, g !== f && (g === null ? Y.firstBaseUpdate = F : g.next = F, Y.lastBaseUpdate = N));
    }
    if (c !== null) {
      var te = o.baseState;
      f = 0, Y = F = N = null, g = c;
      do {
        var W = g.lane, fe = g.eventTime;
        if ((s & W) === W) {
          Y !== null && (Y = Y.next = {
            eventTime: fe,
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          });
          e: {
            var Se = e, Ee = g;
            switch (W = t, fe = n, Ee.tag) {
              case 1:
                if (Se = Ee.payload, typeof Se == "function") {
                  te = Se.call(fe, te, W);
                  break e;
                }
                te = Se;
                break e;
              case 3:
                Se.flags = Se.flags & -65537 | 128;
              case 0:
                if (Se = Ee.payload, W = typeof Se == "function" ? Se.call(fe, te, W) : Se, W == null) break e;
                te = q({}, te, W);
                break e;
              case 2:
                ei = !0;
            }
          }
          g.callback !== null && g.lane !== 0 && (e.flags |= 64, W = o.effects, W === null ? o.effects = [g] : W.push(g));
        } else fe = { eventTime: fe, lane: W, tag: g.tag, payload: g.payload, callback: g.callback, next: null }, Y === null ? (F = Y = fe, N = te) : Y = Y.next = fe, f |= W;
        if (g = g.next, g === null) {
          if (g = o.shared.pending, g === null) break;
          W = g, g = W.next, W.next = null, o.lastBaseUpdate = W, o.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (N = te), o.baseState = N, o.firstBaseUpdate = F, o.lastBaseUpdate = Y, t = o.shared.interleaved, t !== null) {
        o = t;
        do
          f |= o.lane, o = o.next;
        while (o !== t);
      } else c === null && (o.shared.lanes = 0);
      wi |= f, e.lanes = f, e.memoizedState = te;
    }
  }
  function vc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], o = s.callback;
      if (o !== null) {
        if (s.callback = null, s = n, typeof o != "function") throw Error(l(191, o));
        o.call(s);
      }
    }
  }
  var Fr = {}, wn = Xn(Fr), Dr = Xn(Fr), zr = Xn(Fr);
  function ji(e) {
    if (e === Fr) throw Error(l(174));
    return e;
  }
  function Ml(e, t) {
    switch (it(zr, t), it(Dr, e), it(wn, Fr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : It(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = It(t, e);
    }
    lt(wn), it(wn, t);
  }
  function Xi() {
    lt(wn), lt(Dr), lt(zr);
  }
  function kc(e) {
    ji(zr.current);
    var t = ji(wn.current), n = It(t, e.type);
    t !== n && (it(Dr, e), it(wn, n));
  }
  function _l(e) {
    Dr.current === e && (lt(wn), lt(Dr));
  }
  var ht = Xn(0);
  function Ws(e) {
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
  var bl = [];
  function Pl() {
    for (var e = 0; e < bl.length; e++) bl[e]._workInProgressVersionPrimary = null;
    bl.length = 0;
  }
  var Ys = K.ReactCurrentDispatcher, Al = K.ReactCurrentBatchConfig, Si = 0, ft = null, xt = null, wt = null, Qs = !1, Br = !1, Vr = 0, Om = 0;
  function Rt() {
    throw Error(l(321));
  }
  function Ll(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!mn(e[n], t[n])) return !1;
    return !0;
  }
  function Rl(e, t, n, s, o, c) {
    if (Si = c, ft = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ys.current = e === null || e.memoizedState === null ? Dm : zm, e = n(s, o), Br) {
      c = 0;
      do {
        if (Br = !1, Vr = 0, 25 <= c) throw Error(l(301));
        c += 1, wt = xt = null, t.updateQueue = null, Ys.current = Bm, e = n(s, o);
      } while (Br);
    }
    if (Ys.current = Zs, t = xt !== null && xt.next !== null, Si = 0, wt = xt = ft = null, Qs = !1, t) throw Error(l(300));
    return e;
  }
  function Ol() {
    var e = Vr !== 0;
    return Vr = 0, e;
  }
  function En() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return wt === null ? ft.memoizedState = wt = e : wt = wt.next = e, wt;
  }
  function ln() {
    if (xt === null) {
      var e = ft.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = xt.next;
    var t = wt === null ? ft.memoizedState : wt.next;
    if (t !== null) wt = t, xt = e;
    else {
      if (e === null) throw Error(l(310));
      xt = e, e = { memoizedState: xt.memoizedState, baseState: xt.baseState, baseQueue: xt.baseQueue, queue: xt.queue, next: null }, wt === null ? ft.memoizedState = wt = e : wt = wt.next = e;
    }
    return wt;
  }
  function Kr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function $l(e) {
    var t = ln(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var s = xt, o = s.baseQueue, c = n.pending;
    if (c !== null) {
      if (o !== null) {
        var f = o.next;
        o.next = c.next, c.next = f;
      }
      s.baseQueue = o = c, n.pending = null;
    }
    if (o !== null) {
      c = o.next, s = s.baseState;
      var g = f = null, N = null, F = c;
      do {
        var Y = F.lane;
        if ((Si & Y) === Y) N !== null && (N = N.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), s = F.hasEagerState ? F.eagerState : e(s, F.action);
        else {
          var te = {
            lane: Y,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          N === null ? (g = N = te, f = s) : N = N.next = te, ft.lanes |= Y, wi |= Y;
        }
        F = F.next;
      } while (F !== null && F !== c);
      N === null ? f = s : N.next = g, mn(s, t.memoizedState) || (Wt = !0), t.memoizedState = s, t.baseState = f, t.baseQueue = N, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      o = e;
      do
        c = o.lane, ft.lanes |= c, wi |= c, o = o.next;
      while (o !== e);
    } else o === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Il(e) {
    var t = ln(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var s = n.dispatch, o = n.pending, c = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var f = o = o.next;
      do
        c = e(c, f.action), f = f.next;
      while (f !== o);
      mn(c, t.memoizedState) || (Wt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), n.lastRenderedState = c;
    }
    return [c, s];
  }
  function yc() {
  }
  function gc(e, t) {
    var n = ft, s = ln(), o = t(), c = !mn(s.memoizedState, o);
    if (c && (s.memoizedState = o, Wt = !0), s = s.queue, Fl(Sc.bind(null, n, s, e), [e]), s.getSnapshot !== t || c || wt !== null && wt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Ur(9, jc.bind(null, n, s, o, t), void 0, null), Et === null) throw Error(l(349));
      (Si & 30) !== 0 || xc(n, t, o);
    }
    return o;
  }
  function xc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ft.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ft.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function jc(e, t, n, s) {
    t.value = n, t.getSnapshot = s, wc(t) && Ec(e);
  }
  function Sc(e, t, n) {
    return n(function() {
      wc(t) && Ec(e);
    });
  }
  function wc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !mn(e, n);
    } catch {
      return !0;
    }
  }
  function Ec(e) {
    var t = On(e, 1);
    t !== null && gn(t, e, 1, -1);
  }
  function Nc(e) {
    var t = En();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Kr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Fm.bind(null, ft, e), [t.memoizedState, e];
  }
  function Ur(e, t, n, s) {
    return e = { tag: e, create: t, destroy: n, deps: s, next: null }, t = ft.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ft.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function Cc() {
    return ln().memoizedState;
  }
  function Js(e, t, n, s) {
    var o = En();
    ft.flags |= e, o.memoizedState = Ur(1 | t, n, void 0, s === void 0 ? null : s);
  }
  function Xs(e, t, n, s) {
    var o = ln();
    s = s === void 0 ? null : s;
    var c = void 0;
    if (xt !== null) {
      var f = xt.memoizedState;
      if (c = f.destroy, s !== null && Ll(s, f.deps)) {
        o.memoizedState = Ur(t, n, c, s);
        return;
      }
    }
    ft.flags |= e, o.memoizedState = Ur(1 | t, n, c, s);
  }
  function Tc(e, t) {
    return Js(8390656, 8, e, t);
  }
  function Fl(e, t) {
    return Xs(2048, 8, e, t);
  }
  function Mc(e, t) {
    return Xs(4, 2, e, t);
  }
  function _c(e, t) {
    return Xs(4, 4, e, t);
  }
  function bc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Pc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Xs(4, 4, bc.bind(null, t, e), n);
  }
  function Dl() {
  }
  function Ac(e, t) {
    var n = ln();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Ll(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function Lc(e, t) {
    var n = ln();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Ll(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Rc(e, t, n) {
    return (Si & 21) === 0 ? (e.baseState && (e.baseState = !1, Wt = !0), e.memoizedState = n) : (mn(n, t) || (n = cu(), ft.lanes |= n, wi |= n, e.baseState = !0), t);
  }
  function $m(e, t) {
    var n = Ze;
    Ze = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = Al.transition;
    Al.transition = {};
    try {
      e(!1), t();
    } finally {
      Ze = n, Al.transition = s;
    }
  }
  function Oc() {
    return ln().memoizedState;
  }
  function Im(e, t, n) {
    var s = si(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, $c(e)) Ic(t, n);
    else if (n = fc(e, t, n, s), n !== null) {
      var o = Bt();
      gn(n, e, s, o), Fc(n, t, s);
    }
  }
  function Fm(e, t, n) {
    var s = si(e), o = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if ($c(e)) Ic(t, o);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var f = t.lastRenderedState, g = c(f, n);
        if (o.hasEagerState = !0, o.eagerState = g, mn(g, f)) {
          var N = t.interleaved;
          N === null ? (o.next = o, Cl(t)) : (o.next = N.next, N.next = o), t.interleaved = o;
          return;
        }
      } catch {
      }
      n = fc(e, t, o, s), n !== null && (o = Bt(), gn(n, e, s, o), Fc(n, t, s));
    }
  }
  function $c(e) {
    var t = e.alternate;
    return e === ft || t !== null && t === ft;
  }
  function Ic(e, t) {
    Br = Qs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Fc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ba(e, n);
    }
  }
  var Zs = { readContext: an, useCallback: Rt, useContext: Rt, useEffect: Rt, useImperativeHandle: Rt, useInsertionEffect: Rt, useLayoutEffect: Rt, useMemo: Rt, useReducer: Rt, useRef: Rt, useState: Rt, useDebugValue: Rt, useDeferredValue: Rt, useTransition: Rt, useMutableSource: Rt, useSyncExternalStore: Rt, useId: Rt, unstable_isNewReconciler: !1 }, Dm = { readContext: an, useCallback: function(e, t) {
    return En().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: Tc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Js(
      4194308,
      4,
      bc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Js(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Js(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = En();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var s = En();
    return t = n !== void 0 ? n(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = Im.bind(null, ft, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = En();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Nc, useDebugValue: Dl, useDeferredValue: function(e) {
    return En().memoizedState = e;
  }, useTransition: function() {
    var e = Nc(!1), t = e[0];
    return e = $m.bind(null, e[1]), En().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var s = ft, o = En();
    if (ot) {
      if (n === void 0) throw Error(l(407));
      n = n();
    } else {
      if (n = t(), Et === null) throw Error(l(349));
      (Si & 30) !== 0 || xc(s, t, n);
    }
    o.memoizedState = n;
    var c = { value: n, getSnapshot: t };
    return o.queue = c, Tc(Sc.bind(
      null,
      s,
      c,
      e
    ), [e]), s.flags |= 2048, Ur(9, jc.bind(null, s, c, n, t), void 0, null), n;
  }, useId: function() {
    var e = En(), t = Et.identifierPrefix;
    if (ot) {
      var n = Rn, s = Ln;
      n = (s & ~(1 << 32 - Mt(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Vr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Om++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, zm = {
    readContext: an,
    useCallback: Ac,
    useContext: an,
    useEffect: Fl,
    useImperativeHandle: Pc,
    useInsertionEffect: Mc,
    useLayoutEffect: _c,
    useMemo: Lc,
    useReducer: $l,
    useRef: Cc,
    useState: function() {
      return $l(Kr);
    },
    useDebugValue: Dl,
    useDeferredValue: function(e) {
      var t = ln();
      return Rc(t, xt.memoizedState, e);
    },
    useTransition: function() {
      var e = $l(Kr)[0], t = ln().memoizedState;
      return [e, t];
    },
    useMutableSource: yc,
    useSyncExternalStore: gc,
    useId: Oc,
    unstable_isNewReconciler: !1
  }, Bm = { readContext: an, useCallback: Ac, useContext: an, useEffect: Fl, useImperativeHandle: Pc, useInsertionEffect: Mc, useLayoutEffect: _c, useMemo: Lc, useReducer: Il, useRef: Cc, useState: function() {
    return Il(Kr);
  }, useDebugValue: Dl, useDeferredValue: function(e) {
    var t = ln();
    return xt === null ? t.memoizedState = e : Rc(t, xt.memoizedState, e);
  }, useTransition: function() {
    var e = Il(Kr)[0], t = ln().memoizedState;
    return [e, t];
  }, useMutableSource: yc, useSyncExternalStore: gc, useId: Oc, unstable_isNewReconciler: !1 };
  function vn(e, t) {
    if (e && e.defaultProps) {
      t = q({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function zl(e, t, n, s) {
    t = e.memoizedState, n = n(s, t), n = n == null ? t : q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var qs = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = Bt(), o = si(e), c = $n(s, o);
    c.payload = t, n != null && (c.callback = n), t = ti(e, c, o), t !== null && (gn(t, e, o, s), Hs(t, e, o));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = Bt(), o = si(e), c = $n(s, o);
    c.tag = 1, c.payload = t, n != null && (c.callback = n), t = ti(e, c, o), t !== null && (gn(t, e, o, s), Hs(t, e, o));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Bt(), s = si(e), o = $n(n, s);
    o.tag = 2, t != null && (o.callback = t), t = ti(e, o, s), t !== null && (gn(t, e, s, n), Hs(t, e, s));
  } };
  function Dc(e, t, n, s, o, c, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, c, f) : t.prototype && t.prototype.isPureReactComponent ? !br(n, s) || !br(o, c) : !0;
  }
  function zc(e, t, n) {
    var s = !1, o = Zn, c = t.contextType;
    return typeof c == "object" && c !== null ? c = an(c) : (o = Gt(t) ? ki : Lt.current, s = t.contextTypes, c = (s = s != null) ? Ui(e, o) : Zn), t = new t(n, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = qs, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function Bc(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && qs.enqueueReplaceState(t, t.state, null);
  }
  function Bl(e, t, n, s) {
    var o = e.stateNode;
    o.props = n, o.state = e.memoizedState, o.refs = {}, Tl(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? o.context = an(c) : (c = Gt(t) ? ki : Lt.current, o.context = Ui(e, c)), o.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (zl(e, t, c, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && qs.enqueueReplaceState(o, o.state, null), Gs(e, n, o, s), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Zi(e, t) {
    try {
      var n = "", s = t;
      do
        n += _e(s), s = s.return;
      while (s);
      var o = n;
    } catch (c) {
      o = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: o, digest: null };
  }
  function Vl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Kl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Vm = typeof WeakMap == "function" ? WeakMap : Map;
  function Vc(e, t, n) {
    n = $n(-1, n), n.tag = 3, n.payload = { element: null };
    var s = t.value;
    return n.callback = function() {
      aa || (aa = !0, ro = s), Kl(e, t);
    }, n;
  }
  function Kc(e, t, n) {
    n = $n(-1, n), n.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var o = t.value;
      n.payload = function() {
        return s(o);
      }, n.callback = function() {
        Kl(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (n.callback = function() {
      Kl(e, t), typeof s != "function" && (ii === null ? ii = /* @__PURE__ */ new Set([this]) : ii.add(this));
      var f = t.stack;
      this.componentDidCatch(t.value, { componentStack: f !== null ? f : "" });
    }), n;
  }
  function Uc(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new Vm();
      var o = /* @__PURE__ */ new Set();
      s.set(t, o);
    } else o = s.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), s.set(t, o));
    o.has(n) || (o.add(n), e = np.bind(null, e, t, n), t.then(e, e));
  }
  function Hc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Gc(e, t, n, s, o) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = $n(-1, 1), t.tag = 2, ti(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = o, e);
  }
  var Km = K.ReactCurrentOwner, Wt = !1;
  function zt(e, t, n, s) {
    t.child = e === null ? hc(t, null, n, s) : Yi(t, e.child, n, s);
  }
  function Wc(e, t, n, s, o) {
    n = n.render;
    var c = t.ref;
    return Ji(t, o), s = Rl(e, t, n, s, c, o), n = Ol(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, In(e, t, o)) : (ot && n && kl(t), t.flags |= 1, zt(e, t, s, o), t.child);
  }
  function Yc(e, t, n, s, o) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !ho(c) && c.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = c, Qc(e, t, c, s, o)) : (e = ha(n.type, null, s, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & o) === 0) {
      var f = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : br, n(f, s) && e.ref === t.ref) return In(e, t, o);
    }
    return t.flags |= 1, e = li(c, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Qc(e, t, n, s, o) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (br(c, s) && e.ref === t.ref) if (Wt = !1, t.pendingProps = s = c, (e.lanes & o) !== 0) (e.flags & 131072) !== 0 && (Wt = !0);
      else return t.lanes = e.lanes, In(e, t, o);
    }
    return Ul(e, t, n, s, o);
  }
  function Jc(e, t, n) {
    var s = t.pendingProps, o = s.children, c = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, it(er, tn), tn |= n;
    else {
      if ((n & 1073741824) === 0) return e = c !== null ? c.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, it(er, tn), tn |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = c !== null ? c.baseLanes : n, it(er, tn), tn |= s;
    }
    else c !== null ? (s = c.baseLanes | n, t.memoizedState = null) : s = n, it(er, tn), tn |= s;
    return zt(e, t, o, n), t.child;
  }
  function Xc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ul(e, t, n, s, o) {
    var c = Gt(n) ? ki : Lt.current;
    return c = Ui(t, c), Ji(t, o), n = Rl(e, t, n, s, c, o), s = Ol(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, In(e, t, o)) : (ot && s && kl(t), t.flags |= 1, zt(e, t, n, o), t.child);
  }
  function Zc(e, t, n, s, o) {
    if (Gt(n)) {
      var c = !0;
      Is(t);
    } else c = !1;
    if (Ji(t, o), t.stateNode === null) ta(e, t), zc(t, n, s), Bl(t, n, s, o), s = !0;
    else if (e === null) {
      var f = t.stateNode, g = t.memoizedProps;
      f.props = g;
      var N = f.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = an(F) : (F = Gt(n) ? ki : Lt.current, F = Ui(t, F));
      var Y = n.getDerivedStateFromProps, te = typeof Y == "function" || typeof f.getSnapshotBeforeUpdate == "function";
      te || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (g !== s || N !== F) && Bc(t, f, s, F), ei = !1;
      var W = t.memoizedState;
      f.state = W, Gs(t, s, f, o), N = t.memoizedState, g !== s || W !== N || Ht.current || ei ? (typeof Y == "function" && (zl(t, n, Y, s), N = t.memoizedState), (g = ei || Dc(t, n, g, s, W, N, F)) ? (te || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = N), f.props = s, f.state = N, f.context = F, s = g) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      f = t.stateNode, mc(e, t), g = t.memoizedProps, F = t.type === t.elementType ? g : vn(t.type, g), f.props = F, te = t.pendingProps, W = f.context, N = n.contextType, typeof N == "object" && N !== null ? N = an(N) : (N = Gt(n) ? ki : Lt.current, N = Ui(t, N));
      var fe = n.getDerivedStateFromProps;
      (Y = typeof fe == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (g !== te || W !== N) && Bc(t, f, s, N), ei = !1, W = t.memoizedState, f.state = W, Gs(t, s, f, o);
      var Se = t.memoizedState;
      g !== te || W !== Se || Ht.current || ei ? (typeof fe == "function" && (zl(t, n, fe, s), Se = t.memoizedState), (F = ei || Dc(t, n, F, s, W, Se, N) || !1) ? (Y || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(s, Se, N), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(s, Se, N)), typeof f.componentDidUpdate == "function" && (t.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || g === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Se), f.props = s, f.state = Se, f.context = N, s = F) : (typeof f.componentDidUpdate != "function" || g === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return Hl(e, t, n, s, c, o);
  }
  function Hl(e, t, n, s, o, c) {
    Xc(e, t);
    var f = (t.flags & 128) !== 0;
    if (!s && !f) return o && ic(t, n, !1), In(e, t, c);
    s = t.stateNode, Km.current = t;
    var g = f && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && f ? (t.child = Yi(t, e.child, null, c), t.child = Yi(t, null, g, c)) : zt(e, t, g, c), t.memoizedState = s.state, o && ic(t, n, !0), t.child;
  }
  function qc(e) {
    var t = e.stateNode;
    t.pendingContext ? tc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && tc(e, t.context, !1), Ml(e, t.containerInfo);
  }
  function ed(e, t, n, s, o) {
    return Wi(), jl(o), t.flags |= 256, zt(e, t, n, s), t.child;
  }
  var Gl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Wl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function td(e, t, n) {
    var s = t.pendingProps, o = ht.current, c = !1, f = (t.flags & 128) !== 0, g;
    if ((g = f) || (g = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), g ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), it(ht, o & 1), e === null)
      return xl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (f = s.children, e = s.fallback, c ? (s = t.mode, c = t.child, f = { mode: "hidden", children: f }, (s & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = f) : c = fa(f, s, 0, null), e = Ti(e, s, n, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = Wl(n), t.memoizedState = Gl, e) : Yl(t, f));
    if (o = e.memoizedState, o !== null && (g = o.dehydrated, g !== null)) return Um(e, t, f, s, g, o, n);
    if (c) {
      c = s.fallback, f = t.mode, o = e.child, g = o.sibling;
      var N = { mode: "hidden", children: s.children };
      return (f & 1) === 0 && t.child !== o ? (s = t.child, s.childLanes = 0, s.pendingProps = N, t.deletions = null) : (s = li(o, N), s.subtreeFlags = o.subtreeFlags & 14680064), g !== null ? c = li(g, c) : (c = Ti(c, f, n, null), c.flags |= 2), c.return = t, s.return = t, s.sibling = c, t.child = s, s = c, c = t.child, f = e.child.memoizedState, f = f === null ? Wl(n) : { baseLanes: f.baseLanes | n, cachePool: null, transitions: f.transitions }, c.memoizedState = f, c.childLanes = e.childLanes & ~n, t.memoizedState = Gl, s;
    }
    return c = e.child, e = c.sibling, s = li(c, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function Yl(e, t) {
    return t = fa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ea(e, t, n, s) {
    return s !== null && jl(s), Yi(t, e.child, null, n), e = Yl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Um(e, t, n, s, o, c, f) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = Vl(Error(l(422))), ea(e, t, f, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = s.fallback, o = t.mode, s = fa({ mode: "visible", children: s.children }, o, 0, null), c = Ti(c, o, f, null), c.flags |= 2, s.return = t, c.return = t, s.sibling = c, t.child = s, (t.mode & 1) !== 0 && Yi(t, e.child, null, f), t.child.memoizedState = Wl(f), t.memoizedState = Gl, c);
    if ((t.mode & 1) === 0) return ea(e, t, f, null);
    if (o.data === "$!") {
      if (s = o.nextSibling && o.nextSibling.dataset, s) var g = s.dgst;
      return s = g, c = Error(l(419)), s = Vl(c, s, void 0), ea(e, t, f, s);
    }
    if (g = (f & e.childLanes) !== 0, Wt || g) {
      if (s = Et, s !== null) {
        switch (f & -f) {
          case 4:
            o = 2;
            break;
          case 16:
            o = 8;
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
            o = 32;
            break;
          case 536870912:
            o = 268435456;
            break;
          default:
            o = 0;
        }
        o = (o & (s.suspendedLanes | f)) !== 0 ? 0 : o, o !== 0 && o !== c.retryLane && (c.retryLane = o, On(e, o), gn(s, e, o, -1));
      }
      return co(), s = Vl(Error(l(421))), ea(e, t, f, s);
    }
    return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = ip.bind(null, e), o._reactRetry = t, null) : (e = c.treeContext, en = Jn(o.nextSibling), qt = t, ot = !0, pn = null, e !== null && (rn[sn++] = Ln, rn[sn++] = Rn, rn[sn++] = yi, Ln = e.id, Rn = e.overflow, yi = t), t = Yl(t, s.children), t.flags |= 4096, t);
  }
  function nd(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), Nl(e.return, t, n);
  }
  function Ql(e, t, n, s, o) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: o } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = s, c.tail = n, c.tailMode = o);
  }
  function id(e, t, n) {
    var s = t.pendingProps, o = s.revealOrder, c = s.tail;
    if (zt(e, t, s.children, n), s = ht.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && nd(e, n, t);
        else if (e.tag === 19) nd(e, n, t);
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
    if (it(ht, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (o) {
      case "forwards":
        for (n = t.child, o = null; n !== null; ) e = n.alternate, e !== null && Ws(e) === null && (o = n), n = n.sibling;
        n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Ql(t, !1, o, n, c);
        break;
      case "backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (e = o.alternate, e !== null && Ws(e) === null) {
            t.child = o;
            break;
          }
          e = o.sibling, o.sibling = n, n = o, o = e;
        }
        Ql(t, !0, n, null, c);
        break;
      case "together":
        Ql(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ta(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function In(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), wi |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(l(153));
    if (t.child !== null) {
      for (e = t.child, n = li(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = li(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Hm(e, t, n) {
    switch (t.tag) {
      case 3:
        qc(t), Wi();
        break;
      case 5:
        kc(t);
        break;
      case 1:
        Gt(t.type) && Is(t);
        break;
      case 4:
        Ml(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, o = t.memoizedProps.value;
        it(Ks, s._currentValue), s._currentValue = o;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (it(ht, ht.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? td(e, t, n) : (it(ht, ht.current & 1), e = In(e, t, n), e !== null ? e.sibling : null);
        it(ht, ht.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return id(e, t, n);
          t.flags |= 128;
        }
        if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), it(ht, ht.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Jc(e, t, n);
    }
    return In(e, t, n);
  }
  var rd, Jl, sd, ad;
  rd = function(e, t) {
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
  }, Jl = function() {
  }, sd = function(e, t, n, s) {
    var o = e.memoizedProps;
    if (o !== s) {
      e = t.stateNode, ji(wn.current);
      var c = null;
      switch (n) {
        case "input":
          o = je(e, o), s = je(e, s), c = [];
          break;
        case "select":
          o = q({}, o, { value: void 0 }), s = q({}, s, { value: void 0 }), c = [];
          break;
        case "textarea":
          o = mt(e, o), s = mt(e, s), c = [];
          break;
        default:
          typeof o.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Rs);
      }
      he(n, s);
      var f;
      n = null;
      for (F in o) if (!s.hasOwnProperty(F) && o.hasOwnProperty(F) && o[F] != null) if (F === "style") {
        var g = o[F];
        for (f in g) g.hasOwnProperty(f) && (n || (n = {}), n[f] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (d.hasOwnProperty(F) ? c || (c = []) : (c = c || []).push(F, null));
      for (F in s) {
        var N = s[F];
        if (g = o?.[F], s.hasOwnProperty(F) && N !== g && (N != null || g != null)) if (F === "style") if (g) {
          for (f in g) !g.hasOwnProperty(f) || N && N.hasOwnProperty(f) || (n || (n = {}), n[f] = "");
          for (f in N) N.hasOwnProperty(f) && g[f] !== N[f] && (n || (n = {}), n[f] = N[f]);
        } else n || (c || (c = []), c.push(
          F,
          n
        )), n = N;
        else F === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, g = g ? g.__html : void 0, N != null && g !== N && (c = c || []).push(F, N)) : F === "children" ? typeof N != "string" && typeof N != "number" || (c = c || []).push(F, "" + N) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (d.hasOwnProperty(F) ? (N != null && F === "onScroll" && at("scroll", e), c || g === N || (c = [])) : (c = c || []).push(F, N));
      }
      n && (c = c || []).push("style", n);
      var F = c;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, ad = function(e, t, n, s) {
    n !== s && (t.flags |= 4);
  };
  function Hr(e, t) {
    if (!ot) switch (e.tailMode) {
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
  function Ot(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, s = 0;
    if (t) for (var o = e.child; o !== null; ) n |= o.lanes | o.childLanes, s |= o.subtreeFlags & 14680064, s |= o.flags & 14680064, o.return = e, o = o.sibling;
    else for (o = e.child; o !== null; ) n |= o.lanes | o.childLanes, s |= o.subtreeFlags, s |= o.flags, o.return = e, o = o.sibling;
    return e.subtreeFlags |= s, e.childLanes = n, t;
  }
  function Gm(e, t, n) {
    var s = t.pendingProps;
    switch (yl(t), t.tag) {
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
        return Ot(t), null;
      case 1:
        return Gt(t.type) && $s(), Ot(t), null;
      case 3:
        return s = t.stateNode, Xi(), lt(Ht), lt(Lt), Pl(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (Bs(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pn !== null && (lo(pn), pn = null))), Jl(e, t), Ot(t), null;
      case 5:
        _l(t);
        var o = ji(zr.current);
        if (n = t.type, e !== null && t.stateNode != null) sd(e, t, n, s, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(l(166));
            return Ot(t), null;
          }
          if (e = ji(wn.current), Bs(t)) {
            s = t.stateNode, n = t.type;
            var c = t.memoizedProps;
            switch (s[Sn] = t, s[Or] = c, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                at("cancel", s), at("close", s);
                break;
              case "iframe":
              case "object":
              case "embed":
                at("load", s);
                break;
              case "video":
              case "audio":
                for (o = 0; o < Ar.length; o++) at(Ar[o], s);
                break;
              case "source":
                at("error", s);
                break;
              case "img":
              case "image":
              case "link":
                at(
                  "error",
                  s
                ), at("load", s);
                break;
              case "details":
                at("toggle", s);
                break;
              case "input":
                $e(s, c), at("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!c.multiple }, at("invalid", s);
                break;
              case "textarea":
                Xe(s, c), at("invalid", s);
            }
            he(n, c), o = null;
            for (var f in c) if (c.hasOwnProperty(f)) {
              var g = c[f];
              f === "children" ? typeof g == "string" ? s.textContent !== g && (c.suppressHydrationWarning !== !0 && Ls(s.textContent, g, e), o = ["children", g]) : typeof g == "number" && s.textContent !== "" + g && (c.suppressHydrationWarning !== !0 && Ls(
                s.textContent,
                g,
                e
              ), o = ["children", "" + g]) : d.hasOwnProperty(f) && g != null && f === "onScroll" && at("scroll", s);
            }
            switch (n) {
              case "input":
                pe(s), qe(s, c, !0);
                break;
              case "textarea":
                pe(s), et(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (s.onclick = Rs);
            }
            s = o, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            f = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = vt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = f.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = f.createElement(n, { is: s.is }) : (e = f.createElement(n), n === "select" && (f = e, s.multiple ? f.multiple = !0 : s.size && (f.size = s.size))) : e = f.createElementNS(e, n), e[Sn] = t, e[Or] = s, rd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (f = Le(n, s), n) {
                case "dialog":
                  at("cancel", e), at("close", e), o = s;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  at("load", e), o = s;
                  break;
                case "video":
                case "audio":
                  for (o = 0; o < Ar.length; o++) at(Ar[o], e);
                  o = s;
                  break;
                case "source":
                  at("error", e), o = s;
                  break;
                case "img":
                case "image":
                case "link":
                  at(
                    "error",
                    e
                  ), at("load", e), o = s;
                  break;
                case "details":
                  at("toggle", e), o = s;
                  break;
                case "input":
                  $e(e, s), o = je(e, s), at("invalid", e);
                  break;
                case "option":
                  o = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, o = q({}, s, { value: void 0 }), at("invalid", e);
                  break;
                case "textarea":
                  Xe(e, s), o = mt(e, s), at("invalid", e);
                  break;
                default:
                  o = s;
              }
              he(n, o), g = o;
              for (c in g) if (g.hasOwnProperty(c)) {
                var N = g[c];
                c === "style" ? Re(e, N) : c === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, N != null && Kt(e, N)) : c === "children" ? typeof N == "string" ? (n !== "textarea" || N !== "") && I(e, N) : typeof N == "number" && I(e, "" + N) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (d.hasOwnProperty(c) ? N != null && c === "onScroll" && at("scroll", e) : N != null && U(e, c, N, f));
              }
              switch (n) {
                case "input":
                  pe(e), qe(e, s, !1);
                  break;
                case "textarea":
                  pe(e), et(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + J(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, c = s.value, c != null ? rt(e, !!s.multiple, c, !1) : s.defaultValue != null && rt(
                    e,
                    !!s.multiple,
                    s.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof o.onClick == "function" && (e.onclick = Rs);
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
        return Ot(t), null;
      case 6:
        if (e && t.stateNode != null) ad(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(l(166));
          if (n = ji(zr.current), ji(wn.current), Bs(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[Sn] = t, (c = s.nodeValue !== n) && (e = qt, e !== null)) switch (e.tag) {
              case 3:
                Ls(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ls(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[Sn] = t, t.stateNode = s;
        }
        return Ot(t), null;
      case 13:
        if (lt(ht), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (ot && en !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) uc(), Wi(), t.flags |= 98560, c = !1;
          else if (c = Bs(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(l(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(l(317));
              c[Sn] = t;
            } else Wi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ot(t), c = !1;
          } else pn !== null && (lo(pn), pn = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ht.current & 1) !== 0 ? jt === 0 && (jt = 3) : co())), t.updateQueue !== null && (t.flags |= 4), Ot(t), null);
      case 4:
        return Xi(), Jl(e, t), e === null && Lr(t.stateNode.containerInfo), Ot(t), null;
      case 10:
        return El(t.type._context), Ot(t), null;
      case 17:
        return Gt(t.type) && $s(), Ot(t), null;
      case 19:
        if (lt(ht), c = t.memoizedState, c === null) return Ot(t), null;
        if (s = (t.flags & 128) !== 0, f = c.rendering, f === null) if (s) Hr(c, !1);
        else {
          if (jt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (f = Ws(e), f !== null) {
              for (t.flags |= 128, Hr(c, !1), s = f.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) c = n, e = s, c.flags &= 14680066, f = c.alternate, f === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = f.childLanes, c.lanes = f.lanes, c.child = f.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = f.memoizedProps, c.memoizedState = f.memoizedState, c.updateQueue = f.updateQueue, c.type = f.type, e = f.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return it(ht, ht.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && ct() > tr && (t.flags |= 128, s = !0, Hr(c, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = Ws(f), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Hr(c, !0), c.tail === null && c.tailMode === "hidden" && !f.alternate && !ot) return Ot(t), null;
          } else 2 * ct() - c.renderingStartTime > tr && n !== 1073741824 && (t.flags |= 128, s = !0, Hr(c, !1), t.lanes = 4194304);
          c.isBackwards ? (f.sibling = t.child, t.child = f) : (n = c.last, n !== null ? n.sibling = f : t.child = f, c.last = f);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = ct(), t.sibling = null, n = ht.current, it(ht, s ? n & 1 | 2 : n & 1), t) : (Ot(t), null);
      case 22:
      case 23:
        return uo(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (tn & 1073741824) !== 0 && (Ot(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ot(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function Wm(e, t) {
    switch (yl(t), t.tag) {
      case 1:
        return Gt(t.type) && $s(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Xi(), lt(Ht), lt(Lt), Pl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return _l(t), null;
      case 13:
        if (lt(ht), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(l(340));
          Wi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return lt(ht), null;
      case 4:
        return Xi(), null;
      case 10:
        return El(t.type._context), null;
      case 22:
      case 23:
        return uo(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var na = !1, $t = !1, Ym = typeof WeakSet == "function" ? WeakSet : Set, ge = null;
  function qi(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      pt(e, t, s);
    }
    else n.current = null;
  }
  function Xl(e, t, n) {
    try {
      n();
    } catch (s) {
      pt(e, t, s);
    }
  }
  var ld = !1;
  function Qm(e, t) {
    if (ul = Ss, e = Du(), tl(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var s = n.getSelection && n.getSelection();
        if (s && s.rangeCount !== 0) {
          n = s.anchorNode;
          var o = s.anchorOffset, c = s.focusNode;
          s = s.focusOffset;
          try {
            n.nodeType, c.nodeType;
          } catch {
            n = null;
            break e;
          }
          var f = 0, g = -1, N = -1, F = 0, Y = 0, te = e, W = null;
          t: for (; ; ) {
            for (var fe; te !== n || o !== 0 && te.nodeType !== 3 || (g = f + o), te !== c || s !== 0 && te.nodeType !== 3 || (N = f + s), te.nodeType === 3 && (f += te.nodeValue.length), (fe = te.firstChild) !== null; )
              W = te, te = fe;
            for (; ; ) {
              if (te === e) break t;
              if (W === n && ++F === o && (g = f), W === c && ++Y === s && (N = f), (fe = te.nextSibling) !== null) break;
              te = W, W = te.parentNode;
            }
            te = fe;
          }
          n = g === -1 || N === -1 ? null : { start: g, end: N };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (cl = { focusedElem: e, selectionRange: n }, Ss = !1, ge = t; ge !== null; ) if (t = ge, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, ge = e;
    else for (; ge !== null; ) {
      t = ge;
      try {
        var Se = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Se !== null) {
              var Ee = Se.memoizedProps, yt = Se.memoizedState, A = t.stateNode, M = A.getSnapshotBeforeUpdate(t.elementType === t.type ? Ee : vn(t.type, Ee), yt);
              A.__reactInternalSnapshotBeforeUpdate = M;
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
            throw Error(l(163));
        }
      } catch (re) {
        pt(t, t.return, re);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, ge = e;
        break;
      }
      ge = t.return;
    }
    return Se = ld, ld = !1, Se;
  }
  function Gr(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var o = s = s.next;
      do {
        if ((o.tag & e) === e) {
          var c = o.destroy;
          o.destroy = void 0, c !== void 0 && Xl(t, n, c);
        }
        o = o.next;
      } while (o !== s);
    }
  }
  function ia(e, t) {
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
  function Zl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function od(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, od(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Sn], delete t[Or], delete t[ml], delete t[Pm], delete t[Am])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function ud(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function cd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ud(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ql(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Rs));
    else if (s !== 4 && (e = e.child, e !== null)) for (ql(e, t, n), e = e.sibling; e !== null; ) ql(e, t, n), e = e.sibling;
  }
  function eo(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (eo(e, t, n), e = e.sibling; e !== null; ) eo(e, t, n), e = e.sibling;
  }
  var _t = null, kn = !1;
  function ni(e, t, n) {
    for (n = n.child; n !== null; ) dd(e, t, n), n = n.sibling;
  }
  function dd(e, t, n) {
    if (Dt && typeof Dt.onCommitFiberUnmount == "function") try {
      Dt.onCommitFiberUnmount(dt, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        $t || qi(n, t);
      case 6:
        var s = _t, o = kn;
        _t = null, ni(e, t, n), _t = s, kn = o, _t !== null && (kn ? (e = _t, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : _t.removeChild(n.stateNode));
        break;
      case 18:
        _t !== null && (kn ? (e = _t, n = n.stateNode, e.nodeType === 8 ? fl(e.parentNode, n) : e.nodeType === 1 && fl(e, n), Er(e)) : fl(_t, n.stateNode));
        break;
      case 4:
        s = _t, o = kn, _t = n.stateNode.containerInfo, kn = !0, ni(e, t, n), _t = s, kn = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!$t && (s = n.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          o = s = s.next;
          do {
            var c = o, f = c.destroy;
            c = c.tag, f !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && Xl(n, t, f), o = o.next;
          } while (o !== s);
        }
        ni(e, t, n);
        break;
      case 1:
        if (!$t && (qi(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (g) {
          pt(n, t, g);
        }
        ni(e, t, n);
        break;
      case 21:
        ni(e, t, n);
        break;
      case 22:
        n.mode & 1 ? ($t = (s = $t) || n.memoizedState !== null, ni(e, t, n), $t = s) : ni(e, t, n);
        break;
      default:
        ni(e, t, n);
    }
  }
  function hd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Ym()), t.forEach(function(s) {
        var o = rp.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(o, o));
      });
    }
  }
  function yn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var s = 0; s < n.length; s++) {
      var o = n[s];
      try {
        var c = e, f = t, g = f;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 5:
              _t = g.stateNode, kn = !1;
              break e;
            case 3:
              _t = g.stateNode.containerInfo, kn = !0;
              break e;
            case 4:
              _t = g.stateNode.containerInfo, kn = !0;
              break e;
          }
          g = g.return;
        }
        if (_t === null) throw Error(l(160));
        dd(c, f, o), _t = null, kn = !1;
        var N = o.alternate;
        N !== null && (N.return = null), o.return = null;
      } catch (F) {
        pt(o, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) fd(t, e), t = t.sibling;
  }
  function fd(e, t) {
    var n = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (yn(t, e), Nn(e), s & 4) {
          try {
            Gr(3, e, e.return), ia(3, e);
          } catch (Ee) {
            pt(e, e.return, Ee);
          }
          try {
            Gr(5, e, e.return);
          } catch (Ee) {
            pt(e, e.return, Ee);
          }
        }
        break;
      case 1:
        yn(t, e), Nn(e), s & 512 && n !== null && qi(n, n.return);
        break;
      case 5:
        if (yn(t, e), Nn(e), s & 512 && n !== null && qi(n, n.return), e.flags & 32) {
          var o = e.stateNode;
          try {
            I(o, "");
          } catch (Ee) {
            pt(e, e.return, Ee);
          }
        }
        if (s & 4 && (o = e.stateNode, o != null)) {
          var c = e.memoizedProps, f = n !== null ? n.memoizedProps : c, g = e.type, N = e.updateQueue;
          if (e.updateQueue = null, N !== null) try {
            g === "input" && c.type === "radio" && c.name != null && be(o, c), Le(g, f);
            var F = Le(g, c);
            for (f = 0; f < N.length; f += 2) {
              var Y = N[f], te = N[f + 1];
              Y === "style" ? Re(o, te) : Y === "dangerouslySetInnerHTML" ? Kt(o, te) : Y === "children" ? I(o, te) : U(o, Y, te, F);
            }
            switch (g) {
              case "input":
                Ke(o, c);
                break;
              case "textarea":
                De(o, c);
                break;
              case "select":
                var W = o._wrapperState.wasMultiple;
                o._wrapperState.wasMultiple = !!c.multiple;
                var fe = c.value;
                fe != null ? rt(o, !!c.multiple, fe, !1) : W !== !!c.multiple && (c.defaultValue != null ? rt(
                  o,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : rt(o, !!c.multiple, c.multiple ? [] : "", !1));
            }
            o[Or] = c;
          } catch (Ee) {
            pt(e, e.return, Ee);
          }
        }
        break;
      case 6:
        if (yn(t, e), Nn(e), s & 4) {
          if (e.stateNode === null) throw Error(l(162));
          o = e.stateNode, c = e.memoizedProps;
          try {
            o.nodeValue = c;
          } catch (Ee) {
            pt(e, e.return, Ee);
          }
        }
        break;
      case 3:
        if (yn(t, e), Nn(e), s & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Er(t.containerInfo);
        } catch (Ee) {
          pt(e, e.return, Ee);
        }
        break;
      case 4:
        yn(t, e), Nn(e);
        break;
      case 13:
        yn(t, e), Nn(e), o = e.child, o.flags & 8192 && (c = o.memoizedState !== null, o.stateNode.isHidden = c, !c || o.alternate !== null && o.alternate.memoizedState !== null || (io = ct())), s & 4 && hd(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? ($t = (F = $t) || Y, yn(t, e), $t = F) : yn(t, e), Nn(e), s & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !Y && (e.mode & 1) !== 0) for (ge = e, Y = e.child; Y !== null; ) {
            for (te = ge = Y; ge !== null; ) {
              switch (W = ge, fe = W.child, W.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Gr(4, W, W.return);
                  break;
                case 1:
                  qi(W, W.return);
                  var Se = W.stateNode;
                  if (typeof Se.componentWillUnmount == "function") {
                    s = W, n = W.return;
                    try {
                      t = s, Se.props = t.memoizedProps, Se.state = t.memoizedState, Se.componentWillUnmount();
                    } catch (Ee) {
                      pt(s, n, Ee);
                    }
                  }
                  break;
                case 5:
                  qi(W, W.return);
                  break;
                case 22:
                  if (W.memoizedState !== null) {
                    vd(te);
                    continue;
                  }
              }
              fe !== null ? (fe.return = W, ge = fe) : vd(te);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, te = e; ; ) {
            if (te.tag === 5) {
              if (Y === null) {
                Y = te;
                try {
                  o = te.stateNode, F ? (c = o.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (g = te.stateNode, N = te.memoizedProps.style, f = N != null && N.hasOwnProperty("display") ? N.display : null, g.style.display = se("display", f));
                } catch (Ee) {
                  pt(e, e.return, Ee);
                }
              }
            } else if (te.tag === 6) {
              if (Y === null) try {
                te.stateNode.nodeValue = F ? "" : te.memoizedProps;
              } catch (Ee) {
                pt(e, e.return, Ee);
              }
            } else if ((te.tag !== 22 && te.tag !== 23 || te.memoizedState === null || te === e) && te.child !== null) {
              te.child.return = te, te = te.child;
              continue;
            }
            if (te === e) break e;
            for (; te.sibling === null; ) {
              if (te.return === null || te.return === e) break e;
              Y === te && (Y = null), te = te.return;
            }
            Y === te && (Y = null), te.sibling.return = te.return, te = te.sibling;
          }
        }
        break;
      case 19:
        yn(t, e), Nn(e), s & 4 && hd(e);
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
            if (ud(n)) {
              var s = n;
              break e;
            }
            n = n.return;
          }
          throw Error(l(160));
        }
        switch (s.tag) {
          case 5:
            var o = s.stateNode;
            s.flags & 32 && (I(o, ""), s.flags &= -33);
            var c = cd(e);
            eo(e, c, o);
            break;
          case 3:
          case 4:
            var f = s.stateNode.containerInfo, g = cd(e);
            ql(e, g, f);
            break;
          default:
            throw Error(l(161));
        }
      } catch (N) {
        pt(e, e.return, N);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Jm(e, t, n) {
    ge = e, md(e);
  }
  function md(e, t, n) {
    for (var s = (e.mode & 1) !== 0; ge !== null; ) {
      var o = ge, c = o.child;
      if (o.tag === 22 && s) {
        var f = o.memoizedState !== null || na;
        if (!f) {
          var g = o.alternate, N = g !== null && g.memoizedState !== null || $t;
          g = na;
          var F = $t;
          if (na = f, ($t = N) && !F) for (ge = o; ge !== null; ) f = ge, N = f.child, f.tag === 22 && f.memoizedState !== null ? kd(o) : N !== null ? (N.return = f, ge = N) : kd(o);
          for (; c !== null; ) ge = c, md(c), c = c.sibling;
          ge = o, na = g, $t = F;
        }
        pd(e);
      } else (o.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = o, ge = c) : pd(e);
    }
  }
  function pd(e) {
    for (; ge !== null; ) {
      var t = ge;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              $t || ia(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !$t) if (n === null) s.componentDidMount();
              else {
                var o = t.elementType === t.type ? n.memoizedProps : vn(t.type, n.memoizedProps);
                s.componentDidUpdate(o, n.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && vc(t, c, s);
              break;
            case 3:
              var f = t.updateQueue;
              if (f !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                vc(t, f, n);
              }
              break;
            case 5:
              var g = t.stateNode;
              if (n === null && t.flags & 4) {
                n = g;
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
                    var te = Y.dehydrated;
                    te !== null && Er(te);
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
              throw Error(l(163));
          }
          $t || t.flags & 512 && Zl(t);
        } catch (W) {
          pt(t, t.return, W);
        }
      }
      if (t === e) {
        ge = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, ge = n;
        break;
      }
      ge = t.return;
    }
  }
  function vd(e) {
    for (; ge !== null; ) {
      var t = ge;
      if (t === e) {
        ge = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, ge = n;
        break;
      }
      ge = t.return;
    }
  }
  function kd(e) {
    for (; ge !== null; ) {
      var t = ge;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ia(4, t);
            } catch (N) {
              pt(t, n, N);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var o = t.return;
              try {
                s.componentDidMount();
              } catch (N) {
                pt(t, o, N);
              }
            }
            var c = t.return;
            try {
              Zl(t);
            } catch (N) {
              pt(t, c, N);
            }
            break;
          case 5:
            var f = t.return;
            try {
              Zl(t);
            } catch (N) {
              pt(t, f, N);
            }
        }
      } catch (N) {
        pt(t, t.return, N);
      }
      if (t === e) {
        ge = null;
        break;
      }
      var g = t.sibling;
      if (g !== null) {
        g.return = t.return, ge = g;
        break;
      }
      ge = t.return;
    }
  }
  var Xm = Math.ceil, ra = K.ReactCurrentDispatcher, to = K.ReactCurrentOwner, on = K.ReactCurrentBatchConfig, We = 0, Et = null, gt = null, bt = 0, tn = 0, er = Xn(0), jt = 0, Wr = null, wi = 0, sa = 0, no = 0, Yr = null, Yt = null, io = 0, tr = 1 / 0, Fn = null, aa = !1, ro = null, ii = null, la = !1, ri = null, oa = 0, Qr = 0, so = null, ua = -1, ca = 0;
  function Bt() {
    return (We & 6) !== 0 ? ct() : ua !== -1 ? ua : ua = ct();
  }
  function si(e) {
    return (e.mode & 1) === 0 ? 1 : (We & 2) !== 0 && bt !== 0 ? bt & -bt : Rm.transition !== null ? (ca === 0 && (ca = cu()), ca) : (e = Ze, e !== 0 || (e = window.event, e = e === void 0 ? 16 : gu(e.type)), e);
  }
  function gn(e, t, n, s) {
    if (50 < Qr) throw Qr = 0, so = null, Error(l(185));
    gr(e, n, s), ((We & 2) === 0 || e !== Et) && (e === Et && ((We & 2) === 0 && (sa |= n), jt === 4 && ai(e, bt)), Qt(e, s), n === 1 && We === 0 && (t.mode & 1) === 0 && (tr = ct() + 500, Fs && qn()));
  }
  function Qt(e, t) {
    var n = e.callbackNode;
    Rf(e, t);
    var s = gs(e, e === Et ? bt : 0);
    if (s === 0) n !== null && ps(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (n != null && ps(n), t === 1) e.tag === 0 ? Lm(gd.bind(null, e)) : rc(gd.bind(null, e)), _m(function() {
        (We & 6) === 0 && qn();
      }), n = null;
      else {
        switch (du(s)) {
          case 1:
            n = jn;
            break;
          case 4:
            n = R;
            break;
          case 16:
            n = ve;
            break;
          case 536870912:
            n = Xt;
            break;
          default:
            n = ve;
        }
        n = Td(n, yd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function yd(e, t) {
    if (ua = -1, ca = 0, (We & 6) !== 0) throw Error(l(327));
    var n = e.callbackNode;
    if (nr() && e.callbackNode !== n) return null;
    var s = gs(e, e === Et ? bt : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = da(e, s);
    else {
      t = s;
      var o = We;
      We |= 2;
      var c = jd();
      (Et !== e || bt !== t) && (Fn = null, tr = ct() + 500, Ni(e, t));
      do
        try {
          ep();
          break;
        } catch (g) {
          xd(e, g);
        }
      while (!0);
      wl(), ra.current = c, We = o, gt !== null ? t = 0 : (Et = null, bt = 0, t = jt);
    }
    if (t !== 0) {
      if (t === 2 && (o = Da(e), o !== 0 && (s = o, t = ao(e, o))), t === 1) throw n = Wr, Ni(e, 0), ai(e, s), Qt(e, ct()), n;
      if (t === 6) ai(e, s);
      else {
        if (o = e.current.alternate, (s & 30) === 0 && !Zm(o) && (t = da(e, s), t === 2 && (c = Da(e), c !== 0 && (s = c, t = ao(e, c))), t === 1)) throw n = Wr, Ni(e, 0), ai(e, s), Qt(e, ct()), n;
        switch (e.finishedWork = o, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(l(345));
          case 2:
            Ci(e, Yt, Fn);
            break;
          case 3:
            if (ai(e, s), (s & 130023424) === s && (t = io + 500 - ct(), 10 < t)) {
              if (gs(e, 0) !== 0) break;
              if (o = e.suspendedLanes, (o & s) !== s) {
                Bt(), e.pingedLanes |= e.suspendedLanes & o;
                break;
              }
              e.timeoutHandle = hl(Ci.bind(null, e, Yt, Fn), t);
              break;
            }
            Ci(e, Yt, Fn);
            break;
          case 4:
            if (ai(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, o = -1; 0 < s; ) {
              var f = 31 - Mt(s);
              c = 1 << f, f = t[f], f > o && (o = f), s &= ~c;
            }
            if (s = o, s = ct() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * Xm(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = hl(Ci.bind(null, e, Yt, Fn), s);
              break;
            }
            Ci(e, Yt, Fn);
            break;
          case 5:
            Ci(e, Yt, Fn);
            break;
          default:
            throw Error(l(329));
        }
      }
    }
    return Qt(e, ct()), e.callbackNode === n ? yd.bind(null, e) : null;
  }
  function ao(e, t) {
    var n = Yr;
    return e.current.memoizedState.isDehydrated && (Ni(e, t).flags |= 256), e = da(e, t), e !== 2 && (t = Yt, Yt = n, t !== null && lo(t)), e;
  }
  function lo(e) {
    Yt === null ? Yt = e : Yt.push.apply(Yt, e);
  }
  function Zm(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var s = 0; s < n.length; s++) {
          var o = n[s], c = o.getSnapshot;
          o = o.value;
          try {
            if (!mn(c(), o)) return !1;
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
    for (t &= ~no, t &= ~sa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Mt(t), s = 1 << n;
      e[n] = -1, t &= ~s;
    }
  }
  function gd(e) {
    if ((We & 6) !== 0) throw Error(l(327));
    nr();
    var t = gs(e, 0);
    if ((t & 1) === 0) return Qt(e, ct()), null;
    var n = da(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = Da(e);
      s !== 0 && (t = s, n = ao(e, s));
    }
    if (n === 1) throw n = Wr, Ni(e, 0), ai(e, t), Qt(e, ct()), n;
    if (n === 6) throw Error(l(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ci(e, Yt, Fn), Qt(e, ct()), null;
  }
  function oo(e, t) {
    var n = We;
    We |= 1;
    try {
      return e(t);
    } finally {
      We = n, We === 0 && (tr = ct() + 500, Fs && qn());
    }
  }
  function Ei(e) {
    ri !== null && ri.tag === 0 && (We & 6) === 0 && nr();
    var t = We;
    We |= 1;
    var n = on.transition, s = Ze;
    try {
      if (on.transition = null, Ze = 1, e) return e();
    } finally {
      Ze = s, on.transition = n, We = t, (We & 6) === 0 && qn();
    }
  }
  function uo() {
    tn = er.current, lt(er);
  }
  function Ni(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Mm(n)), gt !== null) for (n = gt.return; n !== null; ) {
      var s = n;
      switch (yl(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && $s();
          break;
        case 3:
          Xi(), lt(Ht), lt(Lt), Pl();
          break;
        case 5:
          _l(s);
          break;
        case 4:
          Xi();
          break;
        case 13:
          lt(ht);
          break;
        case 19:
          lt(ht);
          break;
        case 10:
          El(s.type._context);
          break;
        case 22:
        case 23:
          uo();
      }
      n = n.return;
    }
    if (Et = e, gt = e = li(e.current, null), bt = tn = t, jt = 0, Wr = null, no = sa = wi = 0, Yt = Yr = null, xi !== null) {
      for (t = 0; t < xi.length; t++) if (n = xi[t], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var o = s.next, c = n.pending;
        if (c !== null) {
          var f = c.next;
          c.next = o, s.next = f;
        }
        n.pending = s;
      }
      xi = null;
    }
    return e;
  }
  function xd(e, t) {
    do {
      var n = gt;
      try {
        if (wl(), Ys.current = Zs, Qs) {
          for (var s = ft.memoizedState; s !== null; ) {
            var o = s.queue;
            o !== null && (o.pending = null), s = s.next;
          }
          Qs = !1;
        }
        if (Si = 0, wt = xt = ft = null, Br = !1, Vr = 0, to.current = null, n === null || n.return === null) {
          jt = 1, Wr = t, gt = null;
          break;
        }
        e: {
          var c = e, f = n.return, g = n, N = t;
          if (t = bt, g.flags |= 32768, N !== null && typeof N == "object" && typeof N.then == "function") {
            var F = N, Y = g, te = Y.tag;
            if ((Y.mode & 1) === 0 && (te === 0 || te === 11 || te === 15)) {
              var W = Y.alternate;
              W ? (Y.updateQueue = W.updateQueue, Y.memoizedState = W.memoizedState, Y.lanes = W.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var fe = Hc(f);
            if (fe !== null) {
              fe.flags &= -257, Gc(fe, f, g, c, t), fe.mode & 1 && Uc(c, F, t), t = fe, N = F;
              var Se = t.updateQueue;
              if (Se === null) {
                var Ee = /* @__PURE__ */ new Set();
                Ee.add(N), t.updateQueue = Ee;
              } else Se.add(N);
              break e;
            } else {
              if ((t & 1) === 0) {
                Uc(c, F, t), co();
                break e;
              }
              N = Error(l(426));
            }
          } else if (ot && g.mode & 1) {
            var yt = Hc(f);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), Gc(yt, f, g, c, t), jl(Zi(N, g));
              break e;
            }
          }
          c = N = Zi(N, g), jt !== 4 && (jt = 2), Yr === null ? Yr = [c] : Yr.push(c), c = f;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var A = Vc(c, N, t);
                pc(c, A);
                break e;
              case 1:
                g = N;
                var M = c.type, O = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || O !== null && typeof O.componentDidCatch == "function" && (ii === null || !ii.has(O)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var re = Kc(c, g, t);
                  pc(c, re);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        wd(n);
      } catch (Ce) {
        t = Ce, gt === n && n !== null && (gt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function jd() {
    var e = ra.current;
    return ra.current = Zs, e === null ? Zs : e;
  }
  function co() {
    (jt === 0 || jt === 3 || jt === 2) && (jt = 4), Et === null || (wi & 268435455) === 0 && (sa & 268435455) === 0 || ai(Et, bt);
  }
  function da(e, t) {
    var n = We;
    We |= 2;
    var s = jd();
    (Et !== e || bt !== t) && (Fn = null, Ni(e, t));
    do
      try {
        qm();
        break;
      } catch (o) {
        xd(e, o);
      }
    while (!0);
    if (wl(), We = n, ra.current = s, gt !== null) throw Error(l(261));
    return Et = null, bt = 0, jt;
  }
  function qm() {
    for (; gt !== null; ) Sd(gt);
  }
  function ep() {
    for (; gt !== null && !vs(); ) Sd(gt);
  }
  function Sd(e) {
    var t = Cd(e.alternate, e, tn);
    e.memoizedProps = e.pendingProps, t === null ? wd(e) : gt = t, to.current = null;
  }
  function wd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Gm(n, t, tn), n !== null) {
          gt = n;
          return;
        }
      } else {
        if (n = Wm(n, t), n !== null) {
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
  function Ci(e, t, n) {
    var s = Ze, o = on.transition;
    try {
      on.transition = null, Ze = 1, tp(e, t, n, s);
    } finally {
      on.transition = o, Ze = s;
    }
    return null;
  }
  function tp(e, t, n, s) {
    do
      nr();
    while (ri !== null);
    if ((We & 6) !== 0) throw Error(l(327));
    n = e.finishedWork;
    var o = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(l(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = n.lanes | n.childLanes;
    if (Of(e, c), e === Et && (gt = Et = null, bt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || la || (la = !0, Td(ve, function() {
      return nr(), null;
    })), c = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || c) {
      c = on.transition, on.transition = null;
      var f = Ze;
      Ze = 1;
      var g = We;
      We |= 4, to.current = null, Qm(e, n), fd(n, e), jm(cl), Ss = !!ul, cl = ul = null, e.current = n, Jm(n), Fa(), We = g, Ze = f, on.transition = c;
    } else e.current = n;
    if (la && (la = !1, ri = e, oa = o), c = e.pendingLanes, c === 0 && (ii = null), kr(n.stateNode), Qt(e, ct()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n], s(o.value, { componentStack: o.stack, digest: o.digest });
    if (aa) throw aa = !1, e = ro, ro = null, e;
    return (oa & 1) !== 0 && e.tag !== 0 && nr(), c = e.pendingLanes, (c & 1) !== 0 ? e === so ? Qr++ : (Qr = 0, so = e) : Qr = 0, qn(), null;
  }
  function nr() {
    if (ri !== null) {
      var e = du(oa), t = on.transition, n = Ze;
      try {
        if (on.transition = null, Ze = 16 > e ? 16 : e, ri === null) var s = !1;
        else {
          if (e = ri, ri = null, oa = 0, (We & 6) !== 0) throw Error(l(331));
          var o = We;
          for (We |= 4, ge = e.current; ge !== null; ) {
            var c = ge, f = c.child;
            if ((ge.flags & 16) !== 0) {
              var g = c.deletions;
              if (g !== null) {
                for (var N = 0; N < g.length; N++) {
                  var F = g[N];
                  for (ge = F; ge !== null; ) {
                    var Y = ge;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Gr(8, Y, c);
                    }
                    var te = Y.child;
                    if (te !== null) te.return = Y, ge = te;
                    else for (; ge !== null; ) {
                      Y = ge;
                      var W = Y.sibling, fe = Y.return;
                      if (od(Y), Y === F) {
                        ge = null;
                        break;
                      }
                      if (W !== null) {
                        W.return = fe, ge = W;
                        break;
                      }
                      ge = fe;
                    }
                  }
                }
                var Se = c.alternate;
                if (Se !== null) {
                  var Ee = Se.child;
                  if (Ee !== null) {
                    Se.child = null;
                    do {
                      var yt = Ee.sibling;
                      Ee.sibling = null, Ee = yt;
                    } while (Ee !== null);
                  }
                }
                ge = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && f !== null) f.return = c, ge = f;
            else e: for (; ge !== null; ) {
              if (c = ge, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  Gr(9, c, c.return);
              }
              var A = c.sibling;
              if (A !== null) {
                A.return = c.return, ge = A;
                break e;
              }
              ge = c.return;
            }
          }
          var M = e.current;
          for (ge = M; ge !== null; ) {
            f = ge;
            var O = f.child;
            if ((f.subtreeFlags & 2064) !== 0 && O !== null) O.return = f, ge = O;
            else e: for (f = M; ge !== null; ) {
              if (g = ge, (g.flags & 2048) !== 0) try {
                switch (g.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ia(9, g);
                }
              } catch (Ce) {
                pt(g, g.return, Ce);
              }
              if (g === f) {
                ge = null;
                break e;
              }
              var re = g.sibling;
              if (re !== null) {
                re.return = g.return, ge = re;
                break e;
              }
              ge = g.return;
            }
          }
          if (We = o, qn(), Dt && typeof Dt.onPostCommitFiberRoot == "function") try {
            Dt.onPostCommitFiberRoot(dt, e);
          } catch {
          }
          s = !0;
        }
        return s;
      } finally {
        Ze = n, on.transition = t;
      }
    }
    return !1;
  }
  function Ed(e, t, n) {
    t = Zi(n, t), t = Vc(e, t, 1), e = ti(e, t, 1), t = Bt(), e !== null && (gr(e, 1, t), Qt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) Ed(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Ed(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ii === null || !ii.has(s))) {
          e = Zi(n, e), e = Kc(t, e, 1), t = ti(t, e, 1), e = Bt(), t !== null && (gr(t, 1, e), Qt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function np(e, t, n) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = Bt(), e.pingedLanes |= e.suspendedLanes & n, Et === e && (bt & n) === n && (jt === 4 || jt === 3 && (bt & 130023424) === bt && 500 > ct() - io ? Ni(e, 0) : no |= n), Qt(e, t);
  }
  function Nd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ys, ys <<= 1, (ys & 130023424) === 0 && (ys = 4194304)));
    var n = Bt();
    e = On(e, t), e !== null && (gr(e, t, n), Qt(e, n));
  }
  function ip(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Nd(e, n);
  }
  function rp(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var s = e.stateNode, o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        s = e.stateNode;
        break;
      default:
        throw Error(l(314));
    }
    s !== null && s.delete(t), Nd(e, n);
  }
  var Cd;
  Cd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Wt = !1, Hm(e, t, n);
      Wt = (e.flags & 131072) !== 0;
    }
    else Wt = !1, ot && (t.flags & 1048576) !== 0 && sc(t, zs, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        ta(e, t), e = t.pendingProps;
        var o = Ui(t, Lt.current);
        Ji(t, n), o = Rl(null, t, s, e, o, n);
        var c = Ol();
        return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Gt(s) ? (c = !0, Is(t)) : c = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, Tl(t), o.updater = qs, t.stateNode = o, o._reactInternals = t, Bl(t, s, e, n), t = Hl(null, t, s, !0, c, n)) : (t.tag = 0, ot && c && kl(t), zt(null, t, o, n), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (ta(e, t), e = t.pendingProps, o = s._init, s = o(s._payload), t.type = s, o = t.tag = ap(s), e = vn(s, e), o) {
            case 0:
              t = Ul(null, t, s, e, n);
              break e;
            case 1:
              t = Zc(null, t, s, e, n);
              break e;
            case 11:
              t = Wc(null, t, s, e, n);
              break e;
            case 14:
              t = Yc(null, t, s, vn(s.type, e), n);
              break e;
          }
          throw Error(l(
            306,
            s,
            ""
          ));
        }
        return t;
      case 0:
        return s = t.type, o = t.pendingProps, o = t.elementType === s ? o : vn(s, o), Ul(e, t, s, o, n);
      case 1:
        return s = t.type, o = t.pendingProps, o = t.elementType === s ? o : vn(s, o), Zc(e, t, s, o, n);
      case 3:
        e: {
          if (qc(t), e === null) throw Error(l(387));
          s = t.pendingProps, c = t.memoizedState, o = c.element, mc(e, t), Gs(t, s, null, n);
          var f = t.memoizedState;
          if (s = f.element, c.isDehydrated) if (c = { element: s, isDehydrated: !1, cache: f.cache, pendingSuspenseBoundaries: f.pendingSuspenseBoundaries, transitions: f.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            o = Zi(Error(l(423)), t), t = ed(e, t, s, n, o);
            break e;
          } else if (s !== o) {
            o = Zi(Error(l(424)), t), t = ed(e, t, s, n, o);
            break e;
          } else for (en = Jn(t.stateNode.containerInfo.firstChild), qt = t, ot = !0, pn = null, n = hc(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Wi(), s === o) {
              t = In(e, t, n);
              break e;
            }
            zt(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return kc(t), e === null && xl(t), s = t.type, o = t.pendingProps, c = e !== null ? e.memoizedProps : null, f = o.children, dl(s, o) ? f = null : c !== null && dl(s, c) && (t.flags |= 32), Xc(e, t), zt(e, t, f, n), t.child;
      case 6:
        return e === null && xl(t), null;
      case 13:
        return td(e, t, n);
      case 4:
        return Ml(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = Yi(t, null, s, n) : zt(e, t, s, n), t.child;
      case 11:
        return s = t.type, o = t.pendingProps, o = t.elementType === s ? o : vn(s, o), Wc(e, t, s, o, n);
      case 7:
        return zt(e, t, t.pendingProps, n), t.child;
      case 8:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (s = t.type._context, o = t.pendingProps, c = t.memoizedProps, f = o.value, it(Ks, s._currentValue), s._currentValue = f, c !== null) if (mn(c.value, f)) {
            if (c.children === o.children && !Ht.current) {
              t = In(e, t, n);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var g = c.dependencies;
            if (g !== null) {
              f = c.child;
              for (var N = g.firstContext; N !== null; ) {
                if (N.context === s) {
                  if (c.tag === 1) {
                    N = $n(-1, n & -n), N.tag = 2;
                    var F = c.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var Y = F.pending;
                      Y === null ? N.next = N : (N.next = Y.next, Y.next = N), F.pending = N;
                    }
                  }
                  c.lanes |= n, N = c.alternate, N !== null && (N.lanes |= n), Nl(
                    c.return,
                    n,
                    t
                  ), g.lanes |= n;
                  break;
                }
                N = N.next;
              }
            } else if (c.tag === 10) f = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (f = c.return, f === null) throw Error(l(341));
              f.lanes |= n, g = f.alternate, g !== null && (g.lanes |= n), Nl(f, n, t), f = c.sibling;
            } else f = c.child;
            if (f !== null) f.return = c;
            else for (f = c; f !== null; ) {
              if (f === t) {
                f = null;
                break;
              }
              if (c = f.sibling, c !== null) {
                c.return = f.return, f = c;
                break;
              }
              f = f.return;
            }
            c = f;
          }
          zt(e, t, o.children, n), t = t.child;
        }
        return t;
      case 9:
        return o = t.type, s = t.pendingProps.children, Ji(t, n), o = an(o), s = s(o), t.flags |= 1, zt(e, t, s, n), t.child;
      case 14:
        return s = t.type, o = vn(s, t.pendingProps), o = vn(s.type, o), Yc(e, t, s, o, n);
      case 15:
        return Qc(e, t, t.type, t.pendingProps, n);
      case 17:
        return s = t.type, o = t.pendingProps, o = t.elementType === s ? o : vn(s, o), ta(e, t), t.tag = 1, Gt(s) ? (e = !0, Is(t)) : e = !1, Ji(t, n), zc(t, s, o), Bl(t, s, o, n), Hl(null, t, s, !0, e, n);
      case 19:
        return id(e, t, n);
      case 22:
        return Jc(e, t, n);
    }
    throw Error(l(156, t.tag));
  };
  function Td(e, t) {
    return Tt(e, t);
  }
  function sp(e, t, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, s) {
    return new sp(e, t, n, s);
  }
  function ho(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ap(e) {
    if (typeof e == "function") return ho(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Me) return 11;
      if (e === G) return 14;
    }
    return 2;
  }
  function li(e, t) {
    var n = e.alternate;
    return n === null ? (n = un(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ha(e, t, n, s, o, c) {
    var f = 2;
    if (s = e, typeof e == "function") ho(e) && (f = 1);
    else if (typeof e == "string") f = 5;
    else e: switch (e) {
      case L:
        return Ti(n.children, o, c, t);
      case $:
        f = 8, o |= 8;
        break;
      case ie:
        return e = un(12, n, t, o | 2), e.elementType = ie, e.lanes = c, e;
      case ee:
        return e = un(13, n, t, o), e.elementType = ee, e.lanes = c, e;
      case oe:
        return e = un(19, n, t, o), e.elementType = oe, e.lanes = c, e;
      case ue:
        return fa(n, o, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Z:
            f = 10;
            break e;
          case Te:
            f = 9;
            break e;
          case Me:
            f = 11;
            break e;
          case G:
            f = 14;
            break e;
          case ce:
            f = 16, s = null;
            break e;
        }
        throw Error(l(130, e == null ? e : typeof e, ""));
    }
    return t = un(f, n, t, o), t.elementType = e, t.type = s, t.lanes = c, t;
  }
  function Ti(e, t, n, s) {
    return e = un(7, e, s, t), e.lanes = n, e;
  }
  function fa(e, t, n, s) {
    return e = un(22, e, s, t), e.elementType = ue, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function fo(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function mo(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function lp(e, t, n, s, o) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = za(0), this.expirationTimes = za(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = za(0), this.identifierPrefix = s, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
  }
  function po(e, t, n, s, o, c, f, g, N) {
    return e = new lp(e, t, n, g, N), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = un(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Tl(c), e;
  }
  function op(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: B, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function Md(e) {
    if (!e) return Zn;
    e = e._reactInternals;
    e: {
      if (bn(e) !== e || e.tag !== 1) throw Error(l(170));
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
      throw Error(l(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Gt(n)) return nc(e, n, t);
    }
    return t;
  }
  function _d(e, t, n, s, o, c, f, g, N) {
    return e = po(n, s, !0, e, o, c, f, g, N), e.context = Md(null), n = e.current, s = Bt(), o = si(n), c = $n(s, o), c.callback = t ?? null, ti(n, c, o), e.current.lanes = o, gr(e, o, s), Qt(e, s), e;
  }
  function ma(e, t, n, s) {
    var o = t.current, c = Bt(), f = si(o);
    return n = Md(n), t.context === null ? t.context = n : t.pendingContext = n, t = $n(c, f), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = ti(o, t, f), e !== null && (gn(e, o, f, c), Hs(e, o, f)), f;
  }
  function pa(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function bd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function vo(e, t) {
    bd(e, t), (e = e.alternate) && bd(e, t);
  }
  function up() {
    return null;
  }
  var Pd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ko(e) {
    this._internalRoot = e;
  }
  va.prototype.render = ko.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    ma(e, t, null, null);
  }, va.prototype.unmount = ko.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ei(function() {
        ma(null, e, null, null);
      }), t[Pn] = null;
    }
  };
  function va(e) {
    this._internalRoot = e;
  }
  va.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = mu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Wn.length && t !== 0 && t < Wn[n].priority; n++) ;
      Wn.splice(n, 0, e), n === 0 && ku(e);
    }
  };
  function yo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ka(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Ad() {
  }
  function cp(e, t, n, s, o) {
    if (o) {
      if (typeof s == "function") {
        var c = s;
        s = function() {
          var F = pa(f);
          c.call(F);
        };
      }
      var f = _d(t, s, e, 0, null, !1, !1, "", Ad);
      return e._reactRootContainer = f, e[Pn] = f.current, Lr(e.nodeType === 8 ? e.parentNode : e), Ei(), f;
    }
    for (; o = e.lastChild; ) e.removeChild(o);
    if (typeof s == "function") {
      var g = s;
      s = function() {
        var F = pa(N);
        g.call(F);
      };
    }
    var N = po(e, 0, !1, null, null, !1, !1, "", Ad);
    return e._reactRootContainer = N, e[Pn] = N.current, Lr(e.nodeType === 8 ? e.parentNode : e), Ei(function() {
      ma(t, N, n, s);
    }), N;
  }
  function ya(e, t, n, s, o) {
    var c = n._reactRootContainer;
    if (c) {
      var f = c;
      if (typeof o == "function") {
        var g = o;
        o = function() {
          var N = pa(f);
          g.call(N);
        };
      }
      ma(t, f, e, o);
    } else f = cp(n, t, e, o, s);
    return pa(f);
  }
  hu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = yr(t.pendingLanes);
          n !== 0 && (Ba(t, n | 1), Qt(t, ct()), (We & 6) === 0 && (tr = ct() + 500, qn()));
        }
        break;
      case 13:
        Ei(function() {
          var s = On(e, 1);
          if (s !== null) {
            var o = Bt();
            gn(s, e, 1, o);
          }
        }), vo(e, 1);
    }
  }, Va = function(e) {
    if (e.tag === 13) {
      var t = On(e, 134217728);
      if (t !== null) {
        var n = Bt();
        gn(t, e, 134217728, n);
      }
      vo(e, 134217728);
    }
  }, fu = function(e) {
    if (e.tag === 13) {
      var t = si(e), n = On(e, t);
      if (n !== null) {
        var s = Bt();
        gn(n, e, t, s);
      }
      vo(e, t);
    }
  }, mu = function() {
    return Ze;
  }, pu = function(e, t) {
    var n = Ze;
    try {
      return Ze = e, t();
    } finally {
      Ze = n;
    }
  }, dn = function(e, t, n) {
    switch (t) {
      case "input":
        if (Ke(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var s = n[t];
            if (s !== e && s.form === e.form) {
              var o = Os(s);
              if (!o) throw Error(l(90));
              ke(s), Ke(s, o);
            }
          }
        }
        break;
      case "textarea":
        De(e, n);
        break;
      case "select":
        t = n.value, t != null && rt(e, !!n.multiple, t, !1);
    }
  }, cs = oo, mr = Ei;
  var dp = { usingClientEntryPoint: !1, Events: [$r, Vi, Os, hn, _n, oo] }, Jr = { findFiberByHostInstance: vi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, hp = { bundleType: Jr.bundleType, version: Jr.version, rendererPackageName: Jr.rendererPackageName, rendererConfig: Jr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: K.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = fs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Jr.findFiberByHostInstance || up, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ga = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ga.isDisabled && ga.supportsFiber) try {
      dt = ga.inject(hp), Dt = ga;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = dp, Jt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!yo(t)) throw Error(l(200));
    return op(e, t, null, n);
  }, Jt.createRoot = function(e, t) {
    if (!yo(e)) throw Error(l(299));
    var n = !1, s = "", o = Pd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = po(e, 1, !1, null, null, n, !1, s, o), e[Pn] = t.current, Lr(e.nodeType === 8 ? e.parentNode : e), new ko(t);
  }, Jt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = fs(t), e = e === null ? null : e.stateNode, e;
  }, Jt.flushSync = function(e) {
    return Ei(e);
  }, Jt.hydrate = function(e, t, n) {
    if (!ka(t)) throw Error(l(200));
    return ya(null, e, t, !0, n);
  }, Jt.hydrateRoot = function(e, t, n) {
    if (!yo(e)) throw Error(l(405));
    var s = n != null && n.hydratedSources || null, o = !1, c = "", f = Pd;
    if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (c = n.identifierPrefix), n.onRecoverableError !== void 0 && (f = n.onRecoverableError)), t = _d(t, null, e, 1, n ?? null, o, !1, c, f), e[Pn] = t.current, Lr(e), s) for (e = 0; e < s.length; e++) n = s[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
      n,
      o
    );
    return new va(t);
  }, Jt.render = function(e, t, n) {
    if (!ka(t)) throw Error(l(200));
    return ya(null, e, t, !1, n);
  }, Jt.unmountComponentAtNode = function(e) {
    if (!ka(e)) throw Error(l(40));
    return e._reactRootContainer ? (Ei(function() {
      ya(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Pn] = null;
      });
    }), !0) : !1;
  }, Jt.unstable_batchedUpdates = oo, Jt.unstable_renderSubtreeIntoContainer = function(e, t, n, s) {
    if (!ka(n)) throw Error(l(200));
    if (e == null || e._reactInternals === void 0) throw Error(l(38));
    return ya(e, t, n, !1, s);
  }, Jt.version = "18.3.1-next-f1338f8080-20240426", Jt;
}
var zd;
function jp() {
  if (zd) return jo.exports;
  zd = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), jo.exports = xp(), jo.exports;
}
var Bd;
function Sp() {
  if (Bd) return xa;
  Bd = 1;
  var r = jp();
  return xa.createRoot = r.createRoot, xa.hydrateRoot = r.hydrateRoot, xa;
}
var wp = Sp();
const Ep = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", l = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], d = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, p = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], S = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], y = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], x = {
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
  }, T = 26, _ = 72, E = 30, w = 54, V = 34, P = 11, U = (T + _) / 2, K = E + (u.length - 1) * V + 30, D = (z) => _ + z * w, B = (z) => z === 0 ? U : D(z) - w / 2, L = (z) => E + z * V;
  function $(z, J, X) {
    const xe = i.indexOf(r[z][0]) + Number(X.slice(-1)) - 1, pe = xe % i.length, ke = l[pe] + 12 * Math.floor(xe / i.length), Ne = z + J - ke;
    return i[pe] + (Ne < 0 ? "♭" : "♯").repeat(Math.abs(Ne));
  }
  function ie(z) {
    return [...z.base, ...z.add].sort((J, X) => J[0] - X[0]);
  }
  function Z(z, J, X) {
    const xe = J + (X ? 1 : 0), pe = m[xe % m.length], ke = Math.min(...pe.map(([Ke]) => Ke)), Ne = Math.max(...pe.map(([, Ke]) => Ke));
    let be = (z - d % 12 + 12) % 12 - (X ? 8 : 5) + 12 * Math.floor(xe / m.length);
    return ke + be < 0 && (be += 12), Ne + be > h.pentatonic && (be -= 12), {
      strings: pe.map((Ke) => Ke.map((qe) => qe + be)),
      start: ke + be,
      end: Ne + be
    };
  }
  function Te(z, J, X) {
    const xe = X[J], pe = (z + xe - d % 12 + 12) % 12, ke = d + pe - xe, Ne = u.map((je, $e) => {
      const be = J + (u.length - 1 - $e) * 3;
      return [be, be + 1, be + 2].map((Ke) => {
        const qe = Math.floor(Ke / X.length), He = X[Ke % X.length];
        return ke + He + 12 * qe - je;
      });
    });
    return {
      strings: Ne,
      start: Math.min(...Ne.map((je) => je[0])),
      end: Math.max(...Ne.map((je) => je.at(-1)))
    };
  }
  function Me(z, J) {
    const X = [], xe = Math.ceil(-z.end / 12) * 12;
    for (let ke = xe; z.start + ke <= J; ke += 12) {
      const Ne = z.strings.map(($e) => $e.map((be) => be + ke).filter((be) => be >= 0 && be <= J)), je = Ne.flat();
      X.push({
        strings: Ne,
        start: Math.min(...je),
        end: Math.max(...je),
        partial: z.start + ke < 0 || z.end + ke > J
      });
    }
    const pe = X.filter((ke) => !ke.partial);
    return pe.length ? pe : X;
  }
  function ee(z) {
    return ie(z).length === p;
  }
  function oe(z, J, X) {
    const xe = ee(J);
    z.querySelector('[value="3nps"]').disabled = !xe, z.value = xe ? X ?? "3nps" : "pentatonic";
  }
  function G(z, J, X, xe, pe) {
    const ke = ie(J).map(([Ne]) => Ne);
    return xe.map((Ne) => {
      const je = Ne - 1, $e = X === "3nps" ? Te(z, je, ke) : Z(z, je, J.base === y), be = pe === void 0 ? [$e] : Me($e, pe);
      return { number: Ne, positions: be };
    });
  }
  function ce(z, J) {
    const X = z.getBoundingClientRect(), xe = z.querySelectorAll(J);
    let pe = 1 / 0;
    xe.forEach((ke) => {
      const Ne = ke.getBoundingClientRect();
      let je = 0;
      Ne.left < X.left ? je = Ne.left - X.left - 8 : Ne.right > X.right && (je = Ne.right - X.right + 8), Math.abs(je) < Math.abs(pe) && (pe = je);
    }), Number.isFinite(pe) && (z.scrollLeft += pe);
  }
  function ue(z, J = !1) {
    const X = z === "3nps" ? p : m.length;
    return Array.from({ length: X }, (xe, pe) => {
      const ke = pe + 1;
      return '<label class="box-toggle" data-box="' + ke + '"><input type="checkbox" value="' + ke + '"' + (J && pe === 0 ? " checked" : "") + "> Boksi " + ke + "</label>";
    }).join("");
  }
  function Q(z, J) {
    const X = ie(J), xe = new Map(X.map(([ke, Ne]) => [ke, $(z, ke, Ne)])), pe = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return X.flatMap(([ke, Ne]) => pe.flatMap(({ suffix: je, base: $e }) => {
      const be = $e.map(([Ke]) => xe.get((ke + Ke) % 12));
      return be.every(Boolean) ? {
        root: (z + ke) % 12,
        degree: Number(String(Ne).replace(/\D/g, "")),
        name: be[0] + je,
        notes: be,
        base: $e,
        add: []
      } : [];
    }));
  }
  function le(z, J) {
    const X = z.base.map(([ke]) => (z.root + ke) % 12), xe = u.map((ke) => {
      const Ne = [];
      for (let je = 0; je <= J; je++) {
        const $e = (ke + je) % 12;
        X.includes($e) && Ne.push({ fret: je, pitch: $e });
      }
      return Ne;
    }), pe = [];
    for (let ke = 0; ke <= xe.length - 3; ke++)
      for (const Ne of xe[ke])
        for (const je of xe[ke + 1])
          if (Ne.pitch !== je.pitch)
            for (const $e of xe[ke + 2]) {
              if ($e.pitch === Ne.pitch || $e.pitch === je.pitch) continue;
              const be = [Ne.fret, je.fret, $e.fret], Ke = Math.min(...be), qe = Math.max(...be);
              if (qe - Ke > 3) continue;
              const He = Array(u.length).fill(null);
              He.splice(ke, 3, ...be), pe.push({ strings: He, low: Ke, high: qe });
            }
    return pe.sort((ke, Ne) => ke.high - Ne.high || ke.low - Ne.low);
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
  function j(z, J) {
    const X = q[z + ":" + J];
    if (X) return { frets: X, barre: null };
    let xe = null;
    return C.forEach(({ string: pe, openPC: ke, shapes: Ne }) => {
      const je = Ne[J];
      if (!je) return;
      let $e = (z - ke + 12) % 12;
      if ($e + Math.min(...je.filter((qe) => qe !== null)) < 0 && ($e += 12), xe && xe.fret <= $e) return;
      const be = je.map((qe) => qe === null ? null : $e + qe), Ke = $e > 0 && je.at(-1) === 0 ? { fret: $e, from: pe, to: je.length - 1 } : null;
      xe = { fret: $e, frets: be, barre: Ke };
    }), xe && { frets: xe.frets, barre: xe.barre };
  }
  function ne(z, { frets: J, barre: X }, xe) {
    const be = [...u].reverse(), Ke = J.filter((De) => De > 0), He = !Ke.length || Math.max(...Ke) <= 4 && (J.includes(0) || Math.min(...Ke) === 1) ? 1 : Math.min(...Ke), tt = (De) => 24 + De * 14, rt = (De) => 30 + (De - He) * 18 + 18 / 2, mt = 102;
    let Xe = '<svg class="chord-svg" viewBox="0 0 108 ' + (mt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + xe + "-ote paksusta kielestä ohueen: " + J.map((De) => De ?? "x").join(" ") + '">';
    for (let De = 0; De <= 4; De++)
      Xe += '<line class="' + (De === 0 && He === 1 ? "nut" : "fret") + '" x1="' + tt(0) + '" y1="' + (30 + De * 18) + '" x2="' + tt(5) + '" y2="' + (30 + De * 18) + '"/>';
    return J.forEach((De, et) => {
      Xe += '<line class="string" x1="' + tt(et) + '" y1="30" x2="' + tt(et) + '" y2="' + mt + '"/>';
    }), He > 1 && (Xe += '<text class="fret-label" x="15" y="' + (rt(He) + 4) + '">' + He + "</text>"), X && (Xe += '<rect class="barre" x="' + (tt(X.from) - 6.5) + '" y="' + (rt(X.fret) - 6.5) + '" width="' + ((X.to - X.from) * 14 + 13) + '" height="13" rx="6.5"/>'), J.forEach((De, et) => {
      if (De === null) {
        Xe += '<text class="marker" x="' + tt(et) + '" y="22">×</text>';
        return;
      }
      const vt = (be[et] + De) % 12 === z;
      if (De === 0) {
        Xe += '<circle class="open' + (vt ? " root-open" : "") + '" cx="' + tt(et) + '" cy="18" r="4.5"/>';
        return;
      }
      X && De === X.fret && et >= X.from && et <= X.to && !vt || (Xe += '<circle class="' + (vt ? "root" : "tone") + '" cx="' + tt(et) + '" cy="' + rt(De) + '" r="6.5"/>');
    }), Xe + "</svg>";
  }
  function me(z, J) {
    const X = new URLSearchParams(location.search), xe = r.indexOf(X.get("toonikka")), pe = X.get("asteikko");
    return {
      rootPC: xe === -1 ? z : xe,
      scaleId: Object.hasOwn(x, pe) ? pe : J
    };
  }
  function _e(z, J, X) {
    return z + "?" + new URLSearchParams({ toonikka: r[J], asteikko: X });
  }
  function H(z, J, X, {
    boxes: xe = [],
    onlyBoxNotes: pe = !1,
    automatic: ke = !0,
    focusDegree: Ne = "",
    grip: je = null,
    barre: $e = null,
    label: be = r[z] + " " + J.name,
    notes: Ke = null,
    targets: qe = !1,
    muteFret: He = null
  } = {}) {
    const tt = D(X), rt = tt + 48, mt = rt + 28, Xe = E - 14, De = L(u.length - 1) + 14, et = De - Xe, vt = ke ? 680 : Math.ceil(mt * 0.64), It = xe.flatMap((de) => de.positions), At = {};
    J.base.forEach(([de, he]) => At[(z + de) % 12] = { deg: he, added: !1 }), J.add.forEach(([de, he]) => At[(z + de) % 12] = { deg: he, added: !0 });
    const Kt = u.map((de, he) => !!je && je[he] === null), I = !!je && He !== null, ae = S.filter((de, he) => Kt[he]).reverse(), ye = be + ". " + X + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (ae.length ? " Soittamatta jäävät kielet: " + ae.join(", ") + "." : "");
    let se = '<svg viewBox="0 0 ' + mt + " " + K + '" style="min-width:' + vt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (qe ? "group" : "img") + '" aria-label="' + ye + '">';
    se += '<rect x="' + T + '" y="' + Xe + '" width="' + (_ - T) + '" height="' + et + '" rx="6" fill="#2a2338"/>', se += '<rect x="' + _ + '" y="' + Xe + '" width="' + (tt - _) + '" height="' + et + '" fill="#231a12"/>', se += '<rect x="' + tt + '" y="' + Xe + '" width="' + (mt - tt - 4) + '" height="' + et + '" rx="8" fill="#32251e"/>';
    for (let de = 1; de <= X; de++)
      se += '<line x1="' + D(de) + '" y1="' + Xe + '" x2="' + D(de) + '" y2="' + De + '" stroke="#6f5b47" stroke-width="2"/>';
    se += '<rect x="' + (_ - 3) + '" y="' + Xe + '" width="6" height="' + et + '" rx="2" fill="#d8cbb6"/>', se += '<rect x="' + (rt - 11) + '" y="' + (Xe + 3) + '" width="22" height="' + (et - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', se += '<rect x="' + (rt - 4) + '" y="' + (Xe + 7) + '" width="3" height="' + (et - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const Re = (Xe + De) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((de) => de <= X).forEach((de) => se += '<circle cx="' + B(de) + '" cy="' + Re + '" r="5.5" fill="#7a6550"/>');
    for (let de = 12; de <= X; de += 12)
      se += '<circle cx="' + B(de) + '" cy="' + (Re - V) + '" r="5.5" fill="#7a6550"/>', se += '<circle cx="' + B(de) + '" cy="' + (Re + V) + '" r="5.5" fill="#7a6550"/>';
    se += '<text x="' + U + '" y="' + (K - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', se += '<text x="' + _ + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', se += '<text x="' + rt + '" y="' + (K - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let de = 1; de <= X; de++)
      se += '<text x="' + B(de) + '" y="' + (K - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + de + "</text>";
    if (xe.forEach(({ number: de, positions: he }) => {
      he.forEach((Le) => {
        const ze = Le.partial ? "box-highlight box-partial" : "box-highlight";
        se += '<g class="' + ze + '" data-box="' + de + '" aria-hidden="true">';
        const ut = Le.strings.find((Ct) => Ct.length), dn = (B(ut[0]) + B(ut.at(-1))) / 2;
        se += '<text class="box-number" x="' + dn + '" y="12">' + de + "</text>", Le.strings.forEach((Ct, Ft) => {
          if (!Ct.length) return;
          const Mn = B(Ct[0]) - 16, hn = B(Ct.at(-1)) - B(Ct[0]) + 32;
          se += '<rect class="box-band" x="' + Mn + '" y="' + (L(Ft) - 14) + '" width="' + hn + '" height="28" rx="14"/>';
        }), se += "</g>";
      });
    }), u.forEach((de, he) => {
      const Le = 1 + he * 0.45, ze = L(he), ut = Kt[he] && !I;
      ut ? se += '<text class="muted-mark" x="' + U + '" y="' + (ze + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Kt[he] && He === 0 || (se += '<line x1="' + (T + 4) + '" y1="' + ze + '" x2="' + (_ - 4) + '" y2="' + ze + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), se += "<g" + (ut ? ' opacity=".35"' : "") + ">", se += '<line x1="' + _ + '" y1="' + ze + '" x2="' + (rt + 5) + '" y2="' + ze + '" stroke="#b9b9c4" stroke-width="' + Le.toFixed(2) + '"/>', se += '<circle cx="' + (rt + 5) + '" cy="' + ze + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', se += "</g>", se += '<text x="13" y="' + (ze + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[he] + "</text>";
    }), je && $e && $e.fret >= 1 && $e.fret <= X) {
      const de = L($e.from), he = L($e.to), Le = Math.min(de, he) - 6, ze = Math.max(de, he) + 6;
      se += '<rect class="barre-indicator" x="' + (B($e.fret) - 7) + '" y="' + Le + '" width="14" height="' + (ze - Le) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return qe && (se += '<g class="fret-targets">', u.forEach((de, he) => {
      for (let Le = 0; Le <= X; Le++) {
        const ze = Le ? S[he] + "-kieli, " + Le + ". nauha" : "vapaa " + S[he] + "-kieli", ut = Le ? w : _ - T - 6;
        se += '<rect class="fret-target" role="button" tabindex="0" data-string="' + he + '" data-fret="' + Le + '" data-midi="' + (de + Le) + '" aria-label="' + ze + '" x="' + (B(Le) - ut / 2) + '" y="' + (L(he) - V / 2) + '" width="' + ut + '" height="' + V + '" fill="transparent"/>';
      }
    }), se += "</g>"), (Ke ?? []).forEach(({ string: de, fret: he, label: Le, kind: ze }) => {
      se += '<g class="octave-note octave-' + ze + '">', se += '<circle cx="' + B(he) + '" cy="' + L(de) + '" r="' + P + '"/>', se += '<text x="' + B(he) + '" y="' + (L(de) + 3.5) + '" font-size="' + (Le.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Le + "</text>", se += "</g>";
    }), je && (se += '<g class="grip-notes">'), (Ke ? [] : u).forEach((de, he) => {
      for (let Le = 0; Le <= X; Le++) {
        const ze = (de + Le) % 12;
        if (!(ze in At) || je && je[he] !== Le || pe && !It.some(({ strings: hn }) => {
          const _n = hn[he];
          return _n.length > 0 && Le >= _n[0] && Le <= _n.at(-1);
        })) continue;
        const ut = At[ze], dn = ut.deg === "1", Ct = ut.added ? "#f0a13c" : dn ? "#4b2fd6" : "#6d4aff", Ft = ut.added ? "#1a1430" : "#fff";
        ut.deg === Ne && (se += '<circle class="focus-note" cx="' + B(Le) + '" cy="' + L(he) + '" r="14.5"/>');
        const Mn = je ? ' data-string="' + (he + 1) + '" data-fret="' + Le + '" data-degree="' + ut.deg + '"' : "";
        se += "<circle" + Mn + ' cx="' + B(Le) + '" cy="' + L(he) + '" r="' + P + '" fill="' + Ct + '" stroke="' + (dn ? "#fff" : "#1a1430") + '" stroke-width="' + (dn ? 2.5 : 1) + '"/>', se += '<text x="' + B(Le) + '" y="' + (L(he) + 3.5) + '" font-size="' + (ut.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Ft + '" text-anchor="middle">' + ut.deg + "</text>";
      }
    }), je && (se += "</g>"), I && Kt.forEach((de, he) => {
      if (!de) return;
      const Le = B(He), ze = L(he);
      se += '<g class="muted-mark grip-mute" data-string="' + (he + 1) + '" data-fret="' + He + '">', se += '<circle cx="' + Le + '" cy="' + ze + '" r="9" fill="' + (He === 0 ? "#2a2338" : "#231a12") + '"/>', se += '<text x="' + Le + '" y="' + (ze + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', se += "</g>";
    }), se += "</svg>", se;
  }
  return {
    CHROM: r,
    OPEN_PITCHES: u,
    PENT_MAJ: y,
    SCALES: x,
    noteName: $,
    scaleNotes: ie,
    scaleTriads: Q,
    triadGrips: le,
    chordGrip: j,
    renderChordDiagram: ne,
    selectionFromURL: me,
    selectionHref: _e,
    renderBoard: H,
    BOX_FRETS: h,
    supportsThreeNoteBoxes: ee,
    syncBoxSystem: oe,
    fingeringBoxes: G,
    boxOptions: ue,
    revealPositions: ce
  };
})();
globalThis.MusicMapFretboard = Ep;
function Eo(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function Np(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function Cp(r) {
  const i = Np(r), l = Math.round(i), u = (i - l) * 100;
  return { midi: l, cents: u };
}
const Ue = globalThis.MusicMapFretboard, Ye = (r) => (r % 12 + 12) % 12, Tp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Mp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Ie = (r, i = !1, l = !1) => (i ? Mp : Tp)[Ye(r)] + (l ? Math.floor(r / 12) - 1 : ""), di = (r) => Ue.CHROM[Ye(r)], is = (r, i, l) => Ue.noteName(Ye(r), i, l);
function _p(r, i) {
  const l = Math.floor(r / 12) - 1;
  return i[0] === "B" && Ye(r) < 2 ? l - 1 : i[0] === "C" && Ye(r) > 9 ? l + 1 : l;
}
const nn = ["ohut E", "B", "G", "D", "A", "paksu E"], nu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Fh = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], bp = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], bi = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, Ve = (r, i) => ({ string: r, fret: i, midi: Ue.OPEN_PITCHES[r] + i });
function hr(r, i, l) {
  return [...r].sort((u, d) => u - d).flatMap((u) => Array.from({ length: Math.max(0, l - i + 1) }, (d, h) => Ve(u, i + h)));
}
const Je = (r) => `${r.string}:${r.fret}`, _i = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Dh = (r, i) => i === "maj" ? `${di(r)}-duurisointu` : i === "min" ? `${di(r)}-mollisointu` : `${di(r)}7-sointu`, rs = [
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
], Vd = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function zh(r, i) {
  const l = Vd[i] ?? Vd.E, u = Ye(r - l.root);
  return l.frets.flatMap((d, h) => d === null ? [] : [Ve(h, d + u)]);
}
const Ea = {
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
}, Oa = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, ui = (r, i, l, u) => typeof r == "number" && Number.isFinite(r) ? Math.max(i, Math.min(l, r)) : u, Cn = (r, i, l) => i.includes(r) ? r : l;
function Pa(r) {
  const i = { ...Ea };
  i.mode = Cn(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((l) => Number.isInteger(l) && l >= 0 && l <= 5))].sort((l, u) => l - u) : i.strings, i.strings.length || (i.strings = [...Ea.strings]), i.min = Math.round(ui(r.min, 0, 24, i.min)), i.max = Math.round(ui(r.max, i.min, 24, Math.max(i.min, i.max)));
  for (const l of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[l] == "boolean" && (i[l] = r[l]);
  return i.check = Cn(r.check, ["class", "pitch"], i.check), i.input = Cn(r.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : i.rounds, i.root = Math.round(ui(r.root, 0, 11, i.root)), i.scale = typeof r.scale == "string" && Object.hasOwn(Ue.SCALES, r.scale) ? r.scale : i.scale, i.box = Math.round(ui(r.box, 0, 5, i.box)), i.order = Cn(r.order, ["random", "up", "down"], i.order), i.chord = Cn(r.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = Cn(r.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = Cn(r.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((l) => Number.isInteger(l) && l >= 1 && l <= 12))].sort((l, u) => l - u) : i.intervals, i.intervals.length || (i.intervals = [...Ea.intervals]), i.direction = Cn(r.direction, ["up", "down", "both"], i.direction), i.hints = Cn(r.hints, ["off", "always", "fade"], i.hints), i.activity = Cn(r.activity, ["play", "degree"], i.activity), i.minRms = ui(r.minRms, 1e-3, 0.15, i.minRms), i.clarity = ui(r.clarity, 0.85, 0.99, i.clarity), i.stability = ui(r.stability, 120, 800, i.stability), i.cents = ui(r.cents, 10, 45, i.cents), i.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", i;
}
function Pp(r, i) {
  const l = new URLSearchParams(r), u = { ...i };
  for (const [d, h] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    l.has(d) && Object.assign(u, { [h]: l.get(d) });
  for (const [d, h] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    l.has(d) && (u[h] = Number(l.get(d)));
  l.has("kielet") && (u.strings = l.get("kielet").split(",").map((d) => Number(d) - 1)), l.has("intervallit") && (u.intervals = l.get("intervallit").split(",").map(Number));
  for (const [d, h] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    l.has(d) && (u[h] = l.get(d) === "1");
  if (l.has("toonikka")) {
    const d = l.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), h = d.charAt(0).toUpperCase() + d.slice(1), p = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(Ue.CHROM.indexOf(h), p.indexOf(h), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(h));
    m >= 0 && (u.root = m);
  }
  return Pa(u);
}
function Ap(r) {
  return "kitaraharjoittelija.html?" + new URLSearchParams({
    tila: r.mode,
    toonikka: Ue.CHROM[r.root],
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
const Pi = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, zn = (r) => r.mode === "scale" && r.order !== "random", Bh = (r) => ["note", "degree"].includes(Pi(r)) ? "class" : zn(r) ? "pitch" : r.check, ja = (r) => Pi(r) === "mic", Kd = "musiikin-kartta:harjoittelu", Vh = 3, Do = () => ({ version: Vh, settings: { ...Ea }, stats: {}, recent: [], sessions: [] }), Kh = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, xn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function Lp(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => xn(r[i])) && r.correct <= r.attempts && (r.errors === void 0 || xn(r.errors)) && (r.ema === void 0 || xn(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || xn(r.emaMs));
}
function Rp(r) {
  return !!r && typeof r.id == "string" && xn(r.count) && xn(r.first) && r.first <= r.count && xn(r.ms) && xn(r.at) && (r.solo === void 0 || xn(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || xn(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Ud(r) {
  if (!r) return Do();
  const i = JSON.parse(r);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((p) => !Lp(p))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((p) => !p || typeof p.id != "string" || !xn(p.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((p) => !Rp(p)))) throw new Error("Virheellisiä kierroksia");
  const l = i.version < 3, u = Pa(i.settings ?? {}), d = l && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  d && (u.hints = "off");
  const h = {
    version: Vh,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([p, m]) => [p, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (d || i.notice === "hints-default") && (h.notice = "hints-default"), h;
}
const Hd = 2500, Op = 8e3, Gd = 0.3, ss = (r) => r.ema ?? r.correct / r.attempts, as = (r) => r.emaMs ?? r.totalMs / r.attempts;
function iu(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (as(r) - Hd) / (Op - Hd)));
  return ss(r) * 0.65 + i * 0.35;
}
function $p(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - iu(r)) * 3;
}
class Wd {
  constructor(i) {
    this.storage = i;
    try {
      this.data = Ud(i?.getItem(Kd) ?? null);
    } catch {
      this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.";
    }
  }
  storage;
  data = Do();
  warning = "";
  writable = !0;
  save() {
    if (this.writable)
      try {
        if (!this.storage) throw new Error("Ei tallennusta");
        this.storage.setItem(Kd, JSON.stringify(this.data)), this.warning = "";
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
    if (this.data.recent.some((p) => p.id === i.id)) return;
    const l = Kh(i), u = this.data.stats[l] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, d = Number(i.first), h = {
      attempts: u.attempts + 1,
      correct: u.correct + d,
      errors: u.errors + i.errors,
      totalMs: u.totalMs + i.ms,
      lastSeen: i.at,
      ema: u.attempts ? ss(u) + Gd * (d - ss(u)) : d,
      emaMs: u.attempts ? as(u) + Gd * (i.ms - as(u)) : i.ms
    };
    Object.defineProperty(this.data.stats, l, { value: h, writable: !0, configurable: !0, enumerable: !0 }), this.data.recent = [...this.data.recent, i].slice(-500), this.save();
  }
  session(i) {
    this.data.sessions = [...this.data.sessions.filter((l) => l.id !== i.id), i].slice(-200), this.save();
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(i) {
    if (!i.trim()) throw new Error("Tyhjä tiedosto");
    const l = Ud(i);
    this.data = l, this.writable = !0, this.warning = "", this.save();
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    this.data = { ...Do(), settings: this.data.settings }, this.writable = !0, this.save();
  }
}
const Ip = 4e3, Yd = 12, Fp = 1500;
function Dp(r, i) {
  const l = r.left + r.stickyLeft, u = r.right;
  let d = 0;
  if (i.left < l ? d = i.left - l - Yd : i.right > u && (d = i.right - u + Yd), d === 0) return null;
  const h = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + d));
  return Math.abs(h - r.scrollLeft) < 1 ? null : h;
}
function zp(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function Uh(r, i, l, { stickySelector: u, enabled: d = !0, playback: h } = {}) {
  const p = b.useRef(0), m = b.useRef(!1), k = b.useRef(""), S = b.useRef(0), v = b.useRef(h);
  b.useEffect(() => {
    const y = r.current;
    if (!y || !d) return;
    const x = () => {
      p.current = Date.now() + Ip;
    }, T = () => {
      m.current = !0, x();
    }, _ = () => {
      m.current && (m.current = !1, x());
    }, E = (w) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(w.key) && x();
    };
    return y.addEventListener("pointerdown", T, { passive: !0 }), y.addEventListener("touchstart", T, { passive: !0 }), y.addEventListener("wheel", x, { passive: !0 }), y.addEventListener("keydown", E), window.addEventListener("pointerup", _, { passive: !0 }), window.addEventListener("pointercancel", _, { passive: !0 }), window.addEventListener("touchend", _, { passive: !0 }), window.addEventListener("touchcancel", _, { passive: !0 }), () => {
      y.removeEventListener("pointerdown", T), y.removeEventListener("touchstart", T), y.removeEventListener("wheel", x), y.removeEventListener("keydown", E), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("touchend", _), window.removeEventListener("touchcancel", _);
    };
  }, [r, d]), b.useLayoutEffect(() => {
    const y = h !== void 0 && !!h && h !== v.current;
    v.current = h, y && !m.current && (p.current = 0);
  }, [h]), b.useLayoutEffect(() => {
    h === void 0 && k.current === "" && l !== "" && Date.now() - S.current > Fp && !m.current && (p.current = 0), k.current !== "" && l === "" && (S.current = Date.now()), k.current = l;
    const y = r.current;
    if (!y || !d || !l || m.current || Date.now() < p.current) return;
    const x = y.querySelector(i);
    if (!x) return;
    const T = y.getBoundingClientRect(), _ = x.getBoundingClientRect(), E = u ? y.querySelector(u) : null, w = E && getComputedStyle(E).position === "sticky" ? E.getBoundingClientRect().width : 0, V = {
      left: T.left,
      right: T.left + y.clientWidth,
      scrollLeft: y.scrollLeft,
      maxScroll: y.scrollWidth - y.clientWidth,
      stickyLeft: w
    }, P = Dp(V, _);
    if (P === null) return;
    const K = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || zp(V, _);
    typeof y.scrollTo == "function" ? y.scrollTo({ left: P, behavior: K ? "auto" : "smooth" }) : y.scrollLeft = P;
  }, [r, i, l, u, d, h]);
}
const Bp = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), Vp = ["e", "B", "G", "D", "A", "E"];
function Hh({ string: r }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: Vp[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Gh = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Kp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Wh({ min: r, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - r + 1 }, (l, u) => {
      const d = r + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Bp.has(d) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function hi({ area: r, marks: i = [], mutedStrings: l = [], disabled: u = !1, onAnswer: d, caption: h = "Otelauta", follow: p = "hints", playback: m }) {
  const k = { "--cols": r.max - r.min + 1 }, { strings: S, min: v, max: y } = r, [x, T] = b.useState({ string: Math.min(...S), fret: v }), _ = b.useRef(null), E = new Map(i.map((D) => [Je(D), D])), w = i.map((D) => `${Je(D)}${D.kind}`).join(",");
  b.useEffect(() => {
    if (p !== "hints") return;
    const D = _.current, B = D?.querySelector(".target, .anchor");
    D && B && (D.scrollLeft += B.getBoundingClientRect().left - D.getBoundingClientRect().left - D.clientWidth / 2 + B.clientWidth / 2);
  }, [w, p]), b.useEffect(() => {
    p === "playing" && _.current && (_.current.scrollLeft = 0);
  }, [p, v, y]);
  const V = i.find((D) => D.kind === "playing");
  Uh(_, ".playing", V ? Je(V) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: m });
  const [P, U] = b.useState({ left: !1, right: !1 });
  b.useEffect(() => {
    const D = _.current;
    if (!D) return;
    const B = () => {
      const $ = D.scrollLeft > 2, ie = D.scrollLeft + D.clientWidth < D.scrollWidth - 2;
      U((Z) => Z.left === $ && Z.right === ie ? Z : { left: $, right: ie });
    };
    B(), D.addEventListener("scroll", B, { passive: !0 });
    const L = typeof ResizeObserver > "u" ? null : new ResizeObserver(B);
    return L?.observe(D), () => {
      D.removeEventListener("scroll", B), L?.disconnect();
    };
  }, [w, v, y]);
  const K = S.includes(x.string) && x.fret >= v && x.fret <= y ? x : { string: Math.min(...S), fret: v };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (P.left ? " more-left" : "") + (P.right ? " more-right" : ""), children: [
    (P.left || P.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      P.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      P.left && P.right ? "molemmilla puolilla" : P.right ? "oikealla" : "vasemmalla",
      P.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: _, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board", style: k, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        h,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(Wh, { min: v, max: y }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ue.OPEN_PITCHES.map((D, B) => /* @__PURE__ */ a.jsxs("tr", { className: S.includes(B) ? "" : "unused", style: Gh(B), children: [
        /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${B + 1}. kieli: ${nn[B]}${l.includes(B) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(Hh, { string: B }),
          l.includes(B) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        hr([B], v, y).map((L) => {
          const $ = E.get(Je(L)), ie = `${nn[B]}-kieli, ${bi(L.fret)}`;
          return /* @__PURE__ */ a.jsx("td", { className: `${L.fret === 0 ? "open-fret " : ""}${$ ? $.kind === "answer" ? "target" : $.kind : ""}`, children: /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "data-string": B,
              "data-fret": L.fret,
              tabIndex: K.string === B && K.fret === L.fret ? 0 : -1,
              onFocus: () => T(L),
              onKeyDown: (Z) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(Z.key)) return;
                Z.preventDefault();
                const Te = [...S].sort((G, ce) => G - ce), Me = Te.indexOf(B), ee = Z.key === "ArrowUp" ? Te[Math.max(0, Me - 1)] : Z.key === "ArrowDown" ? Te[Math.min(Te.length - 1, Me + 1)] : B, oe = Z.key === "Home" ? v : Z.key === "End" ? y : Math.max(v, Math.min(y, L.fret + (Z.key === "ArrowRight" ? 1 : Z.key === "ArrowLeft" ? -1 : 0)));
                Z.currentTarget.closest("table")?.querySelector(`button[data-string="${ee}"][data-fret="${oe}"]`)?.focus();
              },
              disabled: u || !S.includes(B),
              "aria-label": ie + ($ ? `, ${Kp[$.kind]}${$.label ? " " + $.label : ""}` : ""),
              onClick: () => d?.(L),
              children: $ ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: $.label || "●" }) : null
            }
          ) }, L.fret);
        })
      ] }, B)) })
    ] }) })
  ] });
}
function Up({ area: r, stats: i, input: l, check: u, flats: d }) {
  const { strings: h, min: p, max: m } = r, k = `${l}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - p + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(Wh, { min: p, max: m }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ue.OPEN_PITCHES.map((S, v) => /* @__PURE__ */ a.jsxs("tr", { className: h.includes(v) ? "" : "unused", style: Gh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${nn[v]}`, children: /* @__PURE__ */ a.jsx(Hh, { string: v }) }),
      hr([v], p, m).map((y) => {
        const x = Object.hasOwn(i, k + Je(y)) ? i[k + Je(y)] : void 0, T = iu(x), _ = T === null ? "unseen" : x.attempts < 3 ? "few" : T >= 0.8 ? "strong" : T >= 0.5 ? "growing" : "weak", E = `${nn[v]}-kieli, ${bi(y.fret)}, ${Ie(y.midi, d)}`, w = x ? `${Math.round(T * 100)} %, ${x.correct}/${x.attempts} heti oikein, viime aikoina ${Math.round(ss(x) * 100)} % ja ${(as(x) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${y.fret === 0 ? "open-fret " : ""}${_}`, title: `${E}: ${w}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: T === null ? "·" : x.attempts < 3 ? "?" : Math.round(T * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            E,
            ": ",
            w
          ] })
        ] }, y.fret);
      })
    ] }, v)) })
  ] }) });
}
const Hp = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", $a = (r) => r.mode === "scale" ? Ue.scaleNotes(Ue.SCALES[r.scale]) : _i[r.mode === "caged" ? "maj" : r.chord].tones, Yh = (r) => Ue.fingeringBoxes(r.root, Ue.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Ai(r) {
  if (r.mode === "caged") {
    const i = zh(r.root, r.shape).map((l) => l.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = Yh(r);
    return { strings: r.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function Gp(r) {
  const i = Ai(r);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function os(r) {
  const i = Ai(r), l = hr(i.strings, i.min, i.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return l.filter((h) => r.accidentals || ![1, 3, 6, 8, 10].includes(Ye(h.midi)));
  if (r.mode === "caged") {
    const h = new Set(zh(r.root, r.shape).map(Je));
    return l.filter((p) => h.has(Je(p)));
  }
  if (r.mode === "interval") return l;
  const u = l.filter((h) => $a(r).some(([p]) => Ye(h.midi - r.root) === p));
  if (r.mode !== "scale" || !r.box) return u;
  const d = Yh(r);
  return u.filter((h) => {
    const p = d.strings[h.string];
    return p.length > 0 && h.fret >= p[0] && h.fret <= p.at(-1);
  });
}
function Qh(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((u) => r.intervals.map((d) => ({
    iv: d,
    direction: u,
    pairs: i.flatMap((h) => i.filter((p) => p.midi === h.midi + (u === "down" ? -d : d)).map((p) => ({ reference: h, target: p })))
  }))).filter((u) => u.pairs.length);
}
function Wp(r) {
  const i = $a(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? i : i.filter(([, l]) => l.endsWith(r.chordTone));
}
function zo(r) {
  const i = os(r), l = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : l}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${l}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${l}`;
  const u = Wp(r).filter(([d]) => !i.some((h) => Ye(h.midi - r.root) === d));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, d]) => d + ". aste").join(" ja ")}. ${l}` : r.mode === "interval" && !Qh(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : zn(r) && new Set(i.map((d) => d.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${l}` : null;
}
function Yp(r, i) {
  const l = [...new Map([...i].sort((u, d) => u.midi - d.midi || u.string - d.string).map((u) => [u.midi, u])).values()];
  return r.order === "down" ? l.reverse() : l;
}
function Jh(r) {
  return zn(r) ? new Set(os(r).map((i) => i.midi)).size : r.rounds;
}
function Qp(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function ir(r, i, l = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((p, m) => p + m, 0), d = Math.min(0.999999999, Math.max(0, l()));
  if (!(u > 0)) return r[Math.floor(d * r.length)];
  let h = d * u;
  for (let p = 0; p < r.length; p++)
    if (h -= i[p], h < 0) return r[p];
  return r.at(-1);
}
const Qd = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function Mi(r, i) {
  const l = r.filter((u) => !i(u));
  return l.length ? l : r;
}
function Jp(r, i, l = {}, u, d = Math.random) {
  const h = zo(r);
  if (h) throw new Error(h);
  const p = Bh(r), m = Pi(r), k = p === "pitch", S = (L) => r.weak ? $p(l[Kh({ input: m, check: p, hint: !1, item: L })]) : 1, v = (L) => ir(L, L.map(() => 1), d), y = os(r), x = { check: p, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const L = Mi(y, (Z) => !!u && Je(Z) === Je(u.position)), $ = ir(L, L.map((Z) => S(`notes:${Je(Z)}`)), d), ie = Ie($.midi, r.flats, k);
    return {
      ...x,
      position: $,
      midi: $.midi,
      name: ie,
      item: `notes:${Je($)}`,
      prompt: `Etsi ${ie} ${nu[$.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const L = (Te) => `ear-note:${Ye(Te.midi)}${r.reference ? ":ref" : ""}`, $ = Mi(y, (Te) => !!u && Ye(Te.midi) === Ye(u.midi)), ie = ir($, $.map((Te) => S(L(Te))), d), Z = r.reference ? 57 + 12 * Math.round((ie.midi - 57) / 12) : void 0;
    return {
      ...x,
      position: ie,
      midi: ie.midi,
      name: Ie(ie.midi, r.flats),
      item: L(ie),
      choices: "note",
      reference: Z,
      sound: Z === void 0 ? [ie.midi] : [Z, ie.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const L = Mi(y, (ie) => !!u && ie.midi === u.midi), $ = ir(L, L.map((ie) => S(`repeat:${ie.midi}`)), d);
    return {
      ...x,
      position: $,
      midi: $.midi,
      name: Ie($.midi, r.flats, !0),
      item: `repeat:${$.midi}`,
      sound: [$.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (r.mode === "interval") {
    const L = Mi(Qh(r, y), (Z) => u?.interval === Z.iv && u?.direction === Z.direction), $ = ir(L, L.map((Z) => S(`interval:${Z.iv}:${Z.direction}`)), d), ie = v(Mi($.pairs, (Z) => u?.reference === Z.reference.midi));
    return {
      ...x,
      position: ie.target,
      midi: ie.target.midi,
      name: Ie(ie.target.midi, r.flats, !0),
      item: `interval:${$.iv}:${$.direction}`,
      interval: $.iv,
      direction: $.direction,
      reference: ie.reference.midi,
      sound: [ie.reference.midi, ie.target.midi],
      prompt: `Kuulet ${$.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${Ie(ie.reference.midi, r.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const T = $a(r);
  let _, E = 0;
  if (zn(r)) {
    const L = Yp(r, y);
    E = L.length, _ = L[i % L.length];
  } else {
    const L = T.filter(([Z]) => y.some((Te) => Ye(Te.midi - r.root) === Z)), $ = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [T[i % T.length]] : T.filter(([, Z]) => Z.endsWith(r.chordTone)) : Mi(L, ([Z]) => u?.interval === Z), [ie] = ir($, $.map(([Z]) => S(Qd(r, Z))), d);
    _ = v(Mi(y.filter((Z) => Ye(Z.midi - r.root) === ie), (Z) => !!u && Je(Z) === Je(u.position)));
  }
  const w = Ye(_.midi - r.root), V = T.find(([L]) => L === w)[1], P = is(r.root, w, V), U = k ? P + _p(_.midi, P) : P, K = r.mode === "scale" ? `${di(r.root)}-${Ue.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${di(r.root)}-duurisointu, ${r.shape}-muoto` : Dh(r.root, r.chord), D = r.mode !== "caged" && r.activity === "degree", B = D ? `${K}: mikä aste on ${P}?` : E ? `${K} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % E + 1}/${E}: ${V}. aste (${U}).` : `${K}: etsi ${V}. aste${k ? ` (${U})` : ""}.`;
  return {
    ...x,
    position: _,
    midi: _.midi,
    name: U,
    item: Qd(r, w),
    prompt: B,
    degree: V,
    interval: w,
    choices: D ? "degree" : "position"
  };
}
function Bo(r, i, l) {
  return Number.isInteger(i) && (l === "class" ? Ye(r) === Ye(i) : r === i);
}
function Xh(r, i, l) {
  return Bo(i.midi, l.midi, i.check) ? r.mode === "notes" ? l.string === i.position.string : Hp(r) ? os(r).some((u) => Je(u) === Je(l)) : !0 : !1;
}
function Xp(r, i) {
  const l = Ai(r);
  return hr(l.strings, l.min, l.max).filter((u) => Xh(r, i, u));
}
const Pt = (r, i, l) => ({ ...r, label: i, kind: l }), Zp = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function qp(r, i, l) {
  if (l <= 0) return { marks: [], text: "" };
  const u = l >= 2, d = Ai(r), h = hr(d.strings, d.min, d.max), p = Xp(r, i);
  if (r.mode === "notes") {
    if (u) return { marks: p.map((V) => Pt(V, i.name, "answer")), text: `${i.name} on ${Fh[i.position.string]}: ${bi(i.position.fret)}.` };
    const E = h.find((V) => V.string === i.position.string), w = Ie(E.midi, r.flats);
    return {
      marks: [Pt(E, w, "anchor")],
      text: `Apupiste: ${bp[E.string]} ${E.fret === 0 ? "vapaa sävel" : E.fret + ". nauhan sävel"} on ${w}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return u ? { marks: [Pt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Pt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${nn[i.position.string]}-kieli, ${bi(i.position.fret)}.` };
  if (r.mode === "repeat")
    return u ? { marks: p.map((E) => Pt(E, Ie(E.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${nu[i.position.string]}.` };
  if (r.mode === "interval") {
    const E = Ie(i.reference, r.flats, !0), w = h.filter((V) => V.midi === i.reference).map((V) => Pt(V, E, "anchor"));
    return u ? {
      marks: [...w, ...p.map((V) => Pt(V, Ie(V.midi, r.flats, !0), "answer"))],
      text: `${Zp(rs[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${E} → ${i.name}.`
    } : { marks: w, text: `Alkusävel ${E} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = os(r), k = $a(r), S = (E) => k.find(([w]) => w === Ye(E.midi - r.root))?.[1] ?? "", v = is(r.root, i.interval, i.degree), y = m.filter((E) => Ye(E.midi - r.root) === 0), x = (E) => p.some((w) => Je(w) === Je(E)), T = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return u ? { marks: m.map((E) => Pt(E, S(E), x(E) ? "answer" : "shape")), text: T } : { marks: m.map((E) => Pt(E, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const _ = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const E = m.filter((w) => Ye(w.midi) === Ye(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : y).map((w) => Pt(w, "1", "anchor")), ...E.map((w) => Pt(w, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: E.map((w) => Pt(w, v, "shape")), text: `Katso ${_} nimeä: mikä on sen perussävel?` } : {
      marks: [...y.map((w) => Pt(w, "1", "anchor")), ...E.map((w) => Pt(w, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...y.filter((E) => !x(E)).map((E) => Pt(E, "1", "anchor")), ...p.map((E) => Pt(E, i.degree, "answer"))], text: T } : i.interval === 0 ? { marks: [], text: `1. aste on ${_} perussävel ${di(r.root)}.` } : { marks: y.map((E) => Pt(E, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class ev {
  constructor(i, l, u, d = () => performance.now(), h = Math.random) {
    this.settings = i, this.stats = l, this.record = u, this.now = d, this.random = h, this.total = Jh(i);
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
      this.question = Jp(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = Qp(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
  answer(i, l, u, d = 0) {
    if (this.phase !== "active" || !this.question) return "ignored";
    const h = this.question;
    if (!(l === "degree" ? i === h.interval : l === "note" ? Bo(h.midi, i, "class") : l === "board" ? !!u && Xh(this.settings, h, u) : Bo(h.midi, i, h.check)))
      return l === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = l === "board" ? u : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${Je(m)}` : h.item,
      mode: this.settings.mode,
      input: l,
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
    return m ? k.position = Je(m) : this.settings.mode === "notes" && (k.position = Je(h.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function Vo(r) {
  const i = r.filter((l) => !l.hint);
  return {
    count: r.length,
    first: r.filter((l) => l.first).length,
    solo: i.length,
    soloFirst: i.filter((l) => l.first).length,
    guided: r.length - i.length,
    ms: r.reduce((l, u) => l + u.ms, 0)
  };
}
const Ko = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], ar = (r) => Ko.find(([i]) => i === r)?.[1] ?? r;
function Vt({ label: r, children: i }) {
  const l = b.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: l, children: r }),
    b.cloneElement(i, { id: l })
  ] });
}
function Jd({ legend: r, name: i, value: l, options: u, onChange: d, disabled: h }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: h, children: [
    /* @__PURE__ */ a.jsx("legend", { children: r }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: u.map((p) => /* @__PURE__ */ a.jsxs("label", { className: p.value === l ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: i, value: p.value, checked: p.value === l, onChange: () => d(p.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: p.title }),
        /* @__PURE__ */ a.jsx("small", { children: p.summary })
      ] })
    ] }, p.value)) })
  ] });
}
function Xd(r) {
  const i = Ai(r), l = Jh(r), u = Pi(r), d = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", h = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, p = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${Oa[r.hints].title} · ${d} · ${zn(r) ? `yksi läpisoitto, ${l} säveltä` : l ? `${l} kysymystä` : "vapaa harjoittelu"} · ${h}${p}`;
}
function Zd({ s: r, change: i, locked: l, problem: u }) {
  const d = b.useId(), h = (v, y) => i({ ...r, [v]: y }), p = Ai(r), m = Pi(r) === "note" || Pi(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), S = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: l, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Vt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: r.mode, onChange: (v) => h("mode", v.target.value), children: Ko.map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: Ko.find(([v]) => v === r.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Vt, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: r.root, onChange: (v) => h("root", Number(v.target.value)), children: Ue.CHROM.map((v, y) => /* @__PURE__ */ a.jsx("option", { value: y, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Vt, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: r.scale, onChange: (v) => h("scale", v.target.value), children: Object.entries(Ue.SCALES).map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ a.jsxs("select", { value: r.box, onChange: (v) => h("box", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Sävelten järjestys", children: /* @__PURE__ */ a.jsxs("select", { value: r.order, onChange: (v) => h("order", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ a.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ a.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      r.mode === "chord" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Vt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: r.chord, onChange: (v) => h("chord", v.target.value), children: Object.entries(_i).map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ a.jsxs("select", { value: r.chordTone, onChange: (v) => h("chordTone", v.target.value), children: [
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
      r.mode === "caged" ? /* @__PURE__ */ a.jsx(Vt, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ a.jsx("select", { value: r.shape, onChange: (v) => h("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ a.jsx(Vt, { label: "Tehtävä", children: /* @__PURE__ */ a.jsxs("select", { value: r.activity, onChange: (v) => h("activity", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ a.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    r.mode === "interval" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ a.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (y) => h("intervals", y.target.checked ? [...r.intervals, v] : r.intervals.filter((x) => x !== v)) }),
        rs[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Vt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: r.direction, onChange: (v) => h("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      Jd,
      {
        legend: "Harjoittelutapa",
        name: `${d}-way`,
        value: r.hints,
        onChange: (v) => h("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Oa[v] }))
      }
    ),
    m ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(Jd, { legend: "Vastaustapa", name: `${d}-input`, value: r.input, onChange: (v) => h("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Vt, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: r.rounds, disabled: zn(r), onChange: (v) => h("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ a.jsx(Vt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: zn(r) ? "pitch" : r.check, disabled: zn(r), onChange: (v) => h("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(r.flats), onChange: (v) => h("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      zn(r) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      p.fixed ? /* @__PURE__ */ a.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        p.fixed === "shape" ? `${r.shape}-muoto` : `Boksi ${r.box}`,
        " määrää harjoitusalueen: nauhat ",
        p.min,
        "–",
        p.max,
        "."
      ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((v) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": r.min === 0 && r.max === v, onClick: () => i({ ...r, min: 0, max: v }), children: [
          "Nauhat 0–",
          v,
          v === 24 ? " · koko otelauta" : ""
        ] }, v)) }),
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsx(Vt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => h("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Vt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => h("max", Number(v.target.value)) }) })
        ] })
      ] }),
      p.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: nn.map((v, y) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.strings.includes(y), onChange: (x) => h("strings", x.target.checked ? [...r.strings, y] : r.strings.filter((T) => T !== y)) }),
          y + 1,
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
const qd = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function tv(r) {
  return r && Object.hasOwn(qd, r) ? qd[r] : null;
}
const nv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function iv({ onSelect: r }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: nv.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(i.id), children: [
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
function rv({ onBack: r, onNotes: i }) {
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
          /* @__PURE__ */ a.jsx("span", { children: "Kuuntele kappaleita ja löydä melodian kotisävel viiden kappaleen ensikeikassa." }),
          /* @__PURE__ */ a.jsx("small", { children: "Avaa peli" })
        ] }),
        /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] });
}
const sv = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, Uo = 100, Zh = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function ru(r) {
  if (r === null || r.trim() === "") return Uo;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : Uo;
}
function av() {
  try {
    return ru(localStorage.getItem(Zh));
  } catch {
    return Uo;
  }
}
function lv(r) {
  try {
    localStorage.setItem(Zh, String(ru(String(r))));
  } catch {
  }
}
function No(r, i, l = !0) {
  return l ? sv[r] * ru(String(i)) / 100 : 0;
}
function qh(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const ef = 0.12, ov = 2e3, tf = 3, eh = 1e-3, uv = ef, th = 1500, cv = 4e3;
function nf(r) {
  return r.readyState >= tf && !r.seeking;
}
function rf(r) {
  return r.every(nf);
}
function dv(r) {
  let i = 0;
  for (const l of r)
    if (!nf(l))
      try {
        const u = l.play();
        l.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function hv(r, i, l, u = {
  set: (d, h) => setTimeout(d, h),
  clear: (d) => clearTimeout(d)
}) {
  return new Promise((d) => {
    const h = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let p = !1, m = null;
    const k = u.set(() => S("aikakatkaisu"), i);
    function S(x) {
      if (!p) {
        p = !0, u.clear(k), m !== null && u.clear(m);
        for (const T of r) for (const _ of h) T.removeEventListener(_, v);
        d(x);
      }
    }
    function v() {
      l() ? S("ohitettu") : r.some((x) => x.error) ? S("virhe") : rf(r) && S("valmis");
    }
    const y = () => {
      v(), p || (m = u.set(y, 50));
    };
    for (const x of r) for (const T of h) x.addEventListener(T, v);
    v(), p || (m = u.set(y, 50));
  });
}
function fv(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= ef || r.seeking || r.readyState < tf ? !1 : r.msSinceLastFix >= ov;
}
const mv = 1.5, pv = 0.4, vv = 0.5;
let Ho = null, kv = null;
function yv(r) {
  return Ho !== null ? Ho : (kv ??= qh()) ? 0 : pv;
}
class sf {
  constructor(i = yv()) {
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
  align(i, l, u = !1, d = performance.now(), h = eh) {
    if (l.readyState < 1 || i.readyState < 1 || !u && (l.paused || i.paused) || !u && d < this.holdUntil) return !1;
    const p = l.currentTime - i.currentTime, m = Math.abs(p), k = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, S = this.lastFix.get(l);
    if (!fv({
      drift: m,
      atLoopBoundary: k,
      seeking: l.seeking,
      readyState: l.readyState,
      msSinceLastFix: S === void 0 ? 1 / 0 : d - S
    }, u)) return !1;
    const v = !i.paused;
    !u && v && S !== void 0 && (this.latency = Math.min(mv, Math.max(0, this.latency - vv * p)), Ho = this.latency);
    let y = i.currentTime + (v ? this.latency : 0);
    if (Number.isFinite(l.duration) && (y = Math.min(y, Math.max(0, l.duration - 0.05))), Math.abs(l.currentTime - y) < Math.max(h, eh)) return !1;
    try {
      l.currentTime = y;
    } catch {
      return !1;
    }
    return v ? this.lastFix.set(l, d) : this.lastFix.delete(l), !0;
  }
}
function gv(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function xv(r = gv(), i = () => qh()) {
  return r ? "webaudio" : i() ? "element" : "webaudio";
}
function jv(r = globalThis.navigator) {
  const i = r?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const Sv = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class wv {
  constructor(i = Sv, l = globalThis.navigator) {
    this.create = i, this.nav = l;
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
        jv(this.nav);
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
      const l = this.context.createMediaElementSource(i), u = this.context.createGain();
      return l.connect(u), u.connect(this.context.destination), this.gains.set(i, u), !0;
    } catch (l) {
      return this.lastError = "Raidan kytkentä äänenvoimakkuussäätimeen epäonnistui: " + String(l), !1;
    }
  }
  routed(i) {
    return !!i && this.gains.has(i);
  }
  setLevel(i, l) {
    const u = this.gains.get(i);
    u && (u.gain.value = l);
  }
  /** Raidan nykyinen GainNode-taso tai null, jos raitaa ei ole kytketty. */
  level(i) {
    const l = i ? this.gains.get(i) : void 0;
    return l ? l.gain.value : null;
  }
  close() {
    const i = this.context;
    this.context = null, this.gains = /* @__PURE__ */ new WeakMap(), i?.close().catch(() => {
    });
  }
}
const Ev = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Nv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function nh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function af() {
  const r = b.useRef(null), i = b.useRef(null), [l, u] = b.useState(!1), [d, h] = b.useState(!1), [p, m] = b.useState(!1), [k, S] = b.useState(0), [v, y] = b.useState(0), [x, T] = b.useState(""), _ = b.useRef(new sf());
  function E(K = !1) {
    const D = r.current, B = i.current;
    !D || !B || !Number.isFinite(D.currentTime) || _.current.align(D, B, K);
  }
  function w() {
    r.current?.pause(), i.current?.pause(), u(!1);
  }
  async function V() {
    const K = r.current, D = i.current;
    if (!(!K || !D)) {
      if (l) {
        w();
        return;
      }
      T(""), D.muted = !d, D.volume = 0.55, K.volume = 0.75, E(!0);
      try {
        await Promise.all(d ? [K.play(), D.play()] : [K.play()]), E(), u(!0);
      } catch {
        w(), T("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function P(K) {
    const D = r.current, B = i.current;
    if (!(!D || !B || !Number.isFinite(K))) {
      D.currentTime = K;
      try {
        B.currentTime = K;
      } catch {
      }
      S(K);
    }
  }
  function U(K) {
    const D = r.current, B = i.current;
    if (h(K), !!B) {
      if (B.muted = !K, !K) {
        B.pause();
        return;
      }
      !D || !l || (E(!0), B.play().catch(() => T("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return b.useEffect(() => {
    const K = () => {
      document.hidden && (r.current?.pause(), i.current?.pause(), u(!1));
    };
    return document.addEventListener("visibilitychange", K), () => {
      document.removeEventListener("visibilitychange", K), r.current?.pause(), i.current?.pause();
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
              onChange: (K) => U(K.target.checked)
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
              onChange: (K) => m(K.target.checked)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ a.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        V();
      }, children: l ? "■ Tauko" : "▶ Soita" }),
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
          onChange: (K) => P(Number(K.target.value))
        }
      ),
      /* @__PURE__ */ a.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        nh(k),
        " / ",
        nh(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: Ev,
        loop: p,
        onLoadedMetadata: (K) => y(K.currentTarget.duration),
        onTimeUpdate: (K) => {
          S(K.currentTarget.currentTime), K.currentTarget.paused || E();
        },
        onEnded: () => {
          r.current?.loop || (i.current?.pause(), u(!1), S(v));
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
        src: Nv,
        muted: !0,
        loop: p,
        onLoadedMetadata: () => {
          const K = r.current, D = i.current;
          K?.duration && D?.duration && Math.abs(K.duration - D.duration) > 0.15 && T("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => T("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    x && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: x }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Cv = 4e3;
class ih extends Error {
  name = "MicSetupError";
}
async function Tv(r, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new ih("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const l = {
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
  }, u = await navigator.mediaDevices.getUserMedia(l);
  let d;
  try {
    if (d = i ? i() : new AudioContext(), d.state !== "running") {
      let S;
      await Promise.race([
        d.resume(),
        new Promise((v, y) => {
          S = setTimeout(() => y(new ih("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Cv);
        })
      ]).finally(() => clearTimeout(S));
    }
    const h = d.createMediaStreamSource(u), p = d, m = u.getAudioTracks?.()[0] ?? u.getTracks()[0], k = m?.getSettings?.() ?? {};
    return {
      context: d,
      source: h,
      stream: u,
      label: m?.label ?? "",
      deviceId: k.deviceId ?? "",
      channelCount: k.channelCount ?? 1,
      stop: () => {
        u.getTracks().forEach((S) => S.stop()), h.disconnect(), i || p.close().catch(() => {
        });
      }
    };
  } catch (h) {
    throw u.getTracks().forEach((p) => p.stop()), i || await d?.close().catch(() => {
    }), h;
  }
}
async function Mv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Co, rh;
function _v() {
  if (rh) return Co;
  rh = 1;
  function r(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var l = new Array(this.size * 2), u = 0; u < l.length; u += 2) {
      const S = Math.PI * u / this.size;
      l[u] = Math.cos(S), l[u + 1] = -Math.sin(S);
    }
    this.table = l;
    for (var d = 0, h = 1; this.size > h; h <<= 1)
      d++;
    this._width = d % 2 === 0 ? d - 1 : d, this._bitrev = new Array(1 << this._width);
    for (var p = 0; p < this._bitrev.length; p++) {
      this._bitrev[p] = 0;
      for (var m = 0; m < this._width; m += 2) {
        var k = this._width - m - 2;
        this._bitrev[p] |= (p >>> m & 3) << k;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Co = r, r.prototype.fromComplexArray = function(l, u) {
    for (var d = u || new Array(l.length >>> 1), h = 0; h < l.length; h += 2)
      d[h >>> 1] = l[h];
    return d;
  }, r.prototype.createComplexArray = function() {
    const l = new Array(this._csize);
    for (var u = 0; u < l.length; u++)
      l[u] = 0;
    return l;
  }, r.prototype.toComplexArray = function(l, u) {
    for (var d = u || this.createComplexArray(), h = 0; h < d.length; h += 2)
      d[h] = l[h >>> 1], d[h + 1] = 0;
    return d;
  }, r.prototype.completeSpectrum = function(l) {
    for (var u = this._csize, d = u >>> 1, h = 2; h < d; h += 2)
      l[u - h] = l[h], l[u - h + 1] = -l[h + 1];
  }, r.prototype.transform = function(l, u) {
    if (l === u)
      throw new Error("Input and output buffers must be different");
    this._out = l, this._data = u, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, r.prototype.realTransform = function(l, u) {
    if (l === u)
      throw new Error("Input and output buffers must be different");
    this._out = l, this._data = u, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, r.prototype.inverseTransform = function(l, u) {
    if (l === u)
      throw new Error("Input and output buffers must be different");
    this._out = l, this._data = u, this._inv = 1, this._transform4();
    for (var d = 0; d < l.length; d++)
      l[d] /= this.size;
    this._out = null, this._data = null;
  }, r.prototype._transform4 = function() {
    var l = this._out, u = this._csize, d = this._width, h = 1 << d, p = u / h << 1, m, k, S = this._bitrev;
    if (p === 4)
      for (m = 0, k = 0; m < u; m += p, k++) {
        const w = S[k];
        this._singleTransform2(m, w, h);
      }
    else
      for (m = 0, k = 0; m < u; m += p, k++) {
        const w = S[k];
        this._singleTransform4(m, w, h);
      }
    var v = this._inv ? -1 : 1, y = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      p = u / h << 1;
      var x = p >>> 2;
      for (m = 0; m < u; m += p)
        for (var T = m + x, _ = m, E = 0; _ < T; _ += 2, E += h) {
          const w = _, V = w + x, P = V + x, U = P + x, K = l[w], D = l[w + 1], B = l[V], L = l[V + 1], $ = l[P], ie = l[P + 1], Z = l[U], Te = l[U + 1], Me = K, ee = D, oe = y[E], G = v * y[E + 1], ce = B * oe - L * G, ue = B * G + L * oe, Q = y[2 * E], le = v * y[2 * E + 1], q = $ * Q - ie * le, C = $ * le + ie * Q, j = y[3 * E], ne = v * y[3 * E + 1], me = Z * j - Te * ne, _e = Z * ne + Te * j, H = Me + q, z = ee + C, J = Me - q, X = ee - C, xe = ce + me, pe = ue + _e, ke = v * (ce - me), Ne = v * (ue - _e), je = H + xe, $e = z + pe, be = H - xe, Ke = z - pe, qe = J + Ne, He = X - ke, tt = J - Ne, rt = X + ke;
          l[w] = je, l[w + 1] = $e, l[V] = qe, l[V + 1] = He, l[P] = be, l[P + 1] = Ke, l[U] = tt, l[U + 1] = rt;
        }
    }
  }, r.prototype._singleTransform2 = function(l, u, d) {
    const h = this._out, p = this._data, m = p[u], k = p[u + 1], S = p[u + d], v = p[u + d + 1], y = m + S, x = k + v, T = m - S, _ = k - v;
    h[l] = y, h[l + 1] = x, h[l + 2] = T, h[l + 3] = _;
  }, r.prototype._singleTransform4 = function(l, u, d) {
    const h = this._out, p = this._data, m = this._inv ? -1 : 1, k = d * 2, S = d * 3, v = p[u], y = p[u + 1], x = p[u + d], T = p[u + d + 1], _ = p[u + k], E = p[u + k + 1], w = p[u + S], V = p[u + S + 1], P = v + _, U = y + E, K = v - _, D = y - E, B = x + w, L = T + V, $ = m * (x - w), ie = m * (T - V), Z = P + B, Te = U + L, Me = K + ie, ee = D - $, oe = P - B, G = U - L, ce = K - ie, ue = D + $;
    h[l] = Z, h[l + 1] = Te, h[l + 2] = Me, h[l + 3] = ee, h[l + 4] = oe, h[l + 5] = G, h[l + 6] = ce, h[l + 7] = ue;
  }, r.prototype._realTransform4 = function() {
    var l = this._out, u = this._csize, d = this._width, h = 1 << d, p = u / h << 1, m, k, S = this._bitrev;
    if (p === 4)
      for (m = 0, k = 0; m < u; m += p, k++) {
        const de = S[k];
        this._singleRealTransform2(m, de >>> 1, h >>> 1);
      }
    else
      for (m = 0, k = 0; m < u; m += p, k++) {
        const de = S[k];
        this._singleRealTransform4(m, de >>> 1, h >>> 1);
      }
    var v = this._inv ? -1 : 1, y = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      p = u / h << 1;
      var x = p >>> 1, T = x >>> 1, _ = T >>> 1;
      for (m = 0; m < u; m += p)
        for (var E = 0, w = 0; E <= _; E += 2, w += h) {
          var V = m + E, P = V + T, U = P + T, K = U + T, D = l[V], B = l[V + 1], L = l[P], $ = l[P + 1], ie = l[U], Z = l[U + 1], Te = l[K], Me = l[K + 1], ee = D, oe = B, G = y[w], ce = v * y[w + 1], ue = L * G - $ * ce, Q = L * ce + $ * G, le = y[2 * w], q = v * y[2 * w + 1], C = ie * le - Z * q, j = ie * q + Z * le, ne = y[3 * w], me = v * y[3 * w + 1], _e = Te * ne - Me * me, H = Te * me + Me * ne, z = ee + C, J = oe + j, X = ee - C, xe = oe - j, pe = ue + _e, ke = Q + H, Ne = v * (ue - _e), je = v * (Q - H), $e = z + pe, be = J + ke, Ke = X + je, qe = xe - Ne;
          if (l[V] = $e, l[V + 1] = be, l[P] = Ke, l[P + 1] = qe, E === 0) {
            var He = z - pe, tt = J - ke;
            l[U] = He, l[U + 1] = tt;
            continue;
          }
          if (E !== _) {
            var rt = X, mt = -xe, Xe = z, De = -J, et = -v * je, vt = -v * Ne, It = -v * ke, At = -v * pe, Kt = rt + et, I = mt + vt, ae = Xe + At, ye = De - It, se = m + T - E, Re = m + x - E;
            l[se] = Kt, l[se + 1] = I, l[Re] = ae, l[Re + 1] = ye;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(l, u, d) {
    const h = this._out, p = this._data, m = p[u], k = p[u + d], S = m + k, v = m - k;
    h[l] = S, h[l + 1] = 0, h[l + 2] = v, h[l + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(l, u, d) {
    const h = this._out, p = this._data, m = this._inv ? -1 : 1, k = d * 2, S = d * 3, v = p[u], y = p[u + d], x = p[u + k], T = p[u + S], _ = v + x, E = v - x, w = y + T, V = m * (y - T), P = _ + w, U = E, K = -V, D = _ - w, B = E, L = V;
    h[l] = P, h[l + 1] = 0, h[l + 2] = U, h[l + 3] = K, h[l + 4] = D, h[l + 5] = 0, h[l + 6] = B, h[l + 7] = L;
  }, Co;
}
var bv = _v();
const Pv = /* @__PURE__ */ mp(bv);
class qr {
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
    return new qr(
      i,
      (l) => new Float32Array(l)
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
    return new qr(
      i,
      (l) => new Float64Array(l)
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
    return new qr(i, (l) => Array(l));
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
  constructor(i, l) {
    if (i < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = i, this._fft = new Pv(Rv(2 * i)), this._bufferSupplier = l, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
  autocorrelate(i, l = this._bufferSupplier(i.length)) {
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
      l[d] = this._inverseBuffer[2 * d];
    return l;
  }
}
function Av(r) {
  const i = [];
  let l = !1, u = -1 / 0, d = -1;
  for (let h = 1; h < r.length - 1; h++)
    r[h - 1] <= 0 && r[h] > 0 ? (l = !0, d = h, u = r[h]) : r[h - 1] > 0 && r[h] <= 0 ? (l = !1, d !== -1 && i.push(d)) : l && r[h] > u && (u = r[h], d = h);
  return i;
}
function Lv(r, i) {
  const [l, u, d] = [r - 1, r, r + 1], [h, p, m] = [i[l], i[u], i[d]], k = h / 2 - p + m / 2, S = -(h / 2) * (u + d) + p * (l + d) - m / 2 * (l + u), v = h * u * d / 2 - p * l * d + m * l * u / 2, y = -S / (2 * k), x = k * y * y + S * y + v;
  return [y, x];
}
class es {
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
    return new es(i, (l) => new Float32Array(l));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new es(i, (l) => new Float64Array(l));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new es(i, (l) => Array(l));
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
  constructor(i, l) {
    this._autocorrelator = new qr(i, l), this._nsdfBuffer = l(i);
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
  findPitch(i, l) {
    if (this._belowMinimumVolume(i)) return [0, 0];
    this._nsdf(i);
    const u = Av(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const d = Math.max(...u.map((k) => this._nsdfBuffer[k])), h = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * d
    ), [p, m] = Lv(
      // @ts-expect-error resultIndex is guaranteed to be defined
      h,
      this._nsdfBuffer
    );
    return [l / p, Math.min(m, 1)];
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
    let l = 0;
    for (let u = 0; u < i.length; u++)
      l += i[u] ** 2;
    return Math.sqrt(l / i.length) < this._minVolumeAbsolute;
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
    let l = 2 * this._nsdfBuffer[0], u;
    for (u = 0; u < this._nsdfBuffer.length && l > 0; u++)
      this._nsdfBuffer[u] = 2 * this._nsdfBuffer[u] / l, l -= i[u] ** 2 + i[i.length - u - 1] ** 2;
    for (; u < this._nsdfBuffer.length; u++)
      this._nsdfBuffer[u] = 0;
  }
}
function Rv(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function Ov(r) {
  const i = r * 0.17;
  let l = 2048;
  for (; l < i && l < 32768; ) l *= 2;
  return l;
}
const $v = 0.05, Iv = 1.5;
class Fv {
  constructor(i, l = {}) {
    this.mic = i, this.opts = l;
    const u = i.context, d = Ov(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? h : 1); p++) {
      const m = u.createAnalyser();
      m.fftSize = d, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, p) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(u.sampleRate * $v))), this.detector = es.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new Dv();
  onset = new zv();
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
      minClarity: l = 0.9,
      minRms: u = 0.01,
      stabilityMs: d = 240,
      centsTolerance: h = 35,
      minFreq: p = 70,
      maxFreq: m = 1450,
      onFrame: k,
      onStableNote: S
    } = this.opts, v = this.analysers.map((L, $) => (L.getFloatTimeDomainData(this.buffers[$]), sh(this.buffers[$], this.buffers[$].length - this.shortLength))), y = v.indexOf(Math.max(...v));
    y !== this.channel && v[y] > (v[this.channel] ?? 0) * Iv && (this.channel = y);
    const x = this.buffers[this.channel], T = v[this.channel], _ = Bv(x, x.length - this.shortLength), E = { rms: T, peak: _, channel: this.channel, levels: v }, w = T < u, V = this.onset.feed(T, i, u);
    if (w && sh(x, 0) < u) {
      this.gate.feed(null, i, d, !0, !1), k?.({ ...E, status: "silent" });
      return;
    }
    const [P, U] = this.detector.findPitch(x, this.mic.context.sampleRate);
    if (!isFinite(P) || U < l) {
      this.gate.feed(null, i, d, w, V), k?.({ ...E, status: w ? "silent" : "unclear", clarity: isFinite(U) ? U : 0 });
      return;
    }
    if (P < p || P > m) {
      this.gate.feed(null, i, d, w, V), k?.({ ...E, status: "out-of-range", frequency: P, clarity: U });
      return;
    }
    const { midi: K, cents: D } = Cp(P);
    if (Math.abs(D) > h) {
      this.gate.feed(null, i, d, w, V), k?.({ ...E, status: "off-pitch", frequency: P, clarity: U, midi: K, cents: D });
      return;
    }
    k?.({ ...E, status: "pitch", frequency: P, clarity: U, midi: K, cents: D });
    const B = this.gate.feed(K, i, d, w, V);
    B !== null && S?.({ midi: K, frequency: P, cents: D, clarity: U, timestamp: i, heldMs: B.heldMs });
  }
}
class Dv {
  constructor(i = 120, l = 80) {
    this.releaseMs = i, this.gapMs = l;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(i, l, u, d, h) {
    if (d ? (this.quietSince ??= l, l - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, h && (this.armed = !0, this.current = null)), i === null)
      return this.current && l - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: l, seen: l }), this.current.seen = l;
    const p = l - this.current.since;
    return p < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: p });
  }
}
class zv {
  constructor(i = 2, l = 300, u = 150) {
    this.ratio = i, this.windowMs = l, this.refractoryMs = u;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(i, l, u) {
    if (l - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: l, rms: i }], !1;
    for (; this.history.length && l - this.history[0].time > this.windowMs; ) this.history.shift();
    const d = this.history.length ? Math.min(...this.history.map((h) => h.rms)) : i;
    return this.history.push({ time: l, rms: i }), i < u * 1.5 || i < d * this.ratio ? !1 : (this.lastOnset = l, this.history = [{ time: l, rms: i }], !0);
  }
}
function sh(r, i = 0) {
  const l = Math.max(0, i);
  let u = 0;
  for (let d = l; d < r.length; d++) u += r[d] * r[d];
  return Math.sqrt(u / Math.max(1, r.length - l));
}
function Bv(r, i = 0) {
  let l = 0;
  for (let u = Math.max(0, i); u < r.length; u++) {
    const d = Math.abs(r[u]);
    d > l && (l = d);
  }
  return l;
}
const dr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let rr;
function lf() {
  return (!rr || rr.state === "closed") && (rr = new AudioContext()), rr;
}
function Vv() {
  const r = rr;
  rr = void 0, r?.close().catch(() => {
  });
}
const of = (r) => r instanceof Error ? r.name : "";
function Kv(r) {
  const i = of(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Uv {
  constructor(i = (l) => Tv(l, lf)) {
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
  async start(i, l, u) {
    this.stop();
    const d = this.generation;
    let h, p = !1;
    try {
      h = await this.opener(i || void 0);
    } catch (m) {
      if (!i || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(of(m))) throw m;
      h = await this.opener(void 0), p = !0;
    }
    if (d !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new Fv(h, { ...l });
      const m = () => {
        this.mic === h && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return h.stream.getTracks().forEach((S) => S.addEventListener("ended", m, { once: !0, signal: k.signal })), h.context.addEventListener?.("statechange", () => {
        h.context.state !== "running" && m();
      }, { signal: k.signal }), this.loop.start(), { label: h.label, deviceId: h.deviceId, channels: h.channelCount, sampleRate: h.context.sampleRate, fallback: p };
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
function uf(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const ah = (r) => Math.max(0, Math.min(1, (dr(r) + 60) / 60));
function Hv(r) {
  const i = [...r].sort((u, d) => u - d), l = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, l * 3)), noise: l, loud: l > 0.04 };
}
async function To(r) {
  const i = () => r.state === "running";
  if (i()) return;
  let l;
  try {
    await Promise.race([
      r.resume(),
      new Promise((u, d) => {
        l = setTimeout(() => d(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    l !== void 0 && clearTimeout(l);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function Ia(r) {
  const i = r instanceof Error ? r.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class us {
  constructor(i = lf) {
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
  async play(i, l) {
    this.stop();
    const u = this.token, d = this.provide();
    if (await To(d), u !== this.token) return !1;
    const h = d.createGain();
    h.connect(d.destination), this.master = h;
    const p = Array.from({ length: 12 }, (S, v) => 1 / (v + 1) ** 1.3), m = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return i.forEach((S, v) => {
      const y = d.createOscillator(), x = d.createGain(), T = d.currentTime + 0.05 + v * 0.8;
      m ? y.setPeriodicWave(m) : y.type = "triangle", y.frequency.value = Eo(S), x.gain.setValueAtTime(0, T), x.gain.linearRampToValueAtTime(0.22, T + 0.012), x.gain.exponentialRampToValueAtTime(1e-3, T + 0.7), y.connect(x), x.connect(h), y.start(T), y.stop(T + 0.72), l && this.noteTimers.push(setTimeout(() => {
        u === this.token && l(v);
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
  async playTimed(i, l, u, d) {
    if (this.stop(), !i.length) return !1;
    const h = this.token, p = this.provide();
    if (await To(p), h !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, l)), k = p.createGain();
    k.connect(p.destination), this.master = k;
    const S = Array.from({ length: 12 }, (_, E) => 1 / (E + 1) ** 1.3), v = p.createPeriodicWave?.(
      new Float32Array([0, ...S.map(() => 0)]),
      new Float32Array([0, ...S])
    ), y = p.currentTime + 0.05;
    let x = 0;
    return i.forEach((_, E) => {
      if (!Number.isFinite(_.beat) || _.beat < 0 || !Number.isFinite(_.duration) || _.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const w = y + _.beat * m, V = _.duration * m, P = w + Math.max(0.08, V * 0.94), U = p.createOscillator(), K = p.createGain();
      v ? U.setPeriodicWave(v) : U.type = "triangle", U.frequency.value = Eo(_.midi), K.gain.setValueAtTime(0, w), K.gain.linearRampToValueAtTime(0.22, w + 0.012), K.gain.exponentialRampToValueAtTime(1e-3, P - 0.01), U.connect(K), K.connect(k), U.start(w), U.stop(P), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(E);
      }, 50 + _.beat * m * 1e3));
      const D = i[E + 1]?.beat ?? 1 / 0;
      d && D > _.beat + _.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && d();
      }, 50 + _.beat * m * 1e3 + V * 1e3)), x = Math.max(x, _.beat + _.duration);
    }), !await new Promise((_) => {
      this.settle = _, this.timer = setTimeout(() => _(!0), 50 + x * m * 1e3 + 150);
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
  async loop(i, l, u = 75) {
    if (this.stop(), !i.length) return !1;
    const d = this.token, h = this.provide();
    if (await To(h), d !== this.token) return !1;
    const p = h.createGain();
    p.connect(h.destination), this.master = p;
    const m = Array.from({ length: 12 }, (E, w) => 1 / (w + 1) ** 1.3), k = h.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let S = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (E) => {
      d === this.token && Number.isFinite(E) && (S = 60 / Math.max(40, Math.min(140, E)));
    };
    const v = 1.6;
    let y = h.currentTime + 0.05, x = 0;
    const T = [], _ = () => {
      if (d === this.token) {
        if (y < h.currentTime - 0.02) {
          const E = Math.ceil((h.currentTime - y) / S);
          y += E * S, x = (x + E) % i.length, T.length = 0;
        }
        for (; y < h.currentTime + v; ) {
          const E = i[x], w = x, V = y, P = h.createOscillator(), U = h.createGain();
          k ? P.setPeriodicWave(k) : P.type = "triangle", P.frequency.value = Eo(E), U.gain.setValueAtTime(0, V), U.gain.linearRampToValueAtTime(0.22, V + 0.012), U.gain.exponentialRampToValueAtTime(1e-3, V + S * 0.975), P.connect(U), U.connect(p), P.start(V), P.stop(V + S * 0.985), T.push({ at: V, index: w }), y += S, x = (x + 1) % i.length;
        }
        for (; T.length && T[0].at <= h.currentTime + 0.01; ) {
          const E = T.shift();
          l?.(E.index);
        }
      }
    };
    return _(), this.loopTick = setInterval(_, 25), new Promise((E) => {
      this.settle = E;
    });
  }
}
function fi(r, i) {
  let l = 0;
  const u = i.map(([d, h, p]) => {
    const k = { position: d === null || h === null ? null : Ve(d, h), beat: l, duration: p };
    return l += p, k;
  });
  return { label: r, events: u, beats: l };
}
function Mo(r, ...i) {
  let l = 0;
  const u = i.flatMap((d) => {
    const h = d.events.map((p) => ({ ...p, beat: p.beat + l }));
    return l += d.beats, h;
  });
  return { label: r, events: u, beats: l };
}
const lh = fi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), oh = fi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), Gv = fi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), uh = fi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), ch = fi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), Wv = fi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), dh = fi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), hh = fi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Yv = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [lh, oh],
    whole: Mo("Melodia · A + B + C", lh, oh, Gv),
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
    fragments: [uh, ch],
    whole: Mo("Ukko Nooa · A + B", uh, ch),
    bonus: Wv,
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
    fragments: [dh, hh],
    whole: Mo("Siirtymämelodia · A + B", dh, hh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function Qv(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const fh = ["e", "B", "G", "D", "A", "E"];
function su({ pieceId: r, stage: i, onBeforePlay: l, stopHandleRef: u }) {
  const d = Yv[r], [h, p] = b.useState(i === "fingering" ? "a" : "whole"), [m, k] = b.useState(d.tempo), [S, v] = b.useState(!1), [y, x] = b.useState(!1), [T, _] = b.useState(i !== "memory"), [E, w] = b.useState(!1), [V, P] = b.useState(null), [U, K] = b.useState(""), D = b.useRef(new us()), B = b.useRef(0);
  function L() {
    B.current++, D.current.stop(), w(!1), P(null);
  }
  b.useEffect(() => {
    u && (u.current = L);
    const j = () => {
      document.hidden && L();
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), B.current++, D.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const $ = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: d.whole }] : [
    { id: "a", name: "Osa A", clip: d.fragments[0] },
    { id: "b", name: "Osa B", clip: d.fragments[1] },
    ...d.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: d.bonus }] : []
  ], ie = $.find((j) => j.id === h) ?? $[0], Z = ie.clip, Te = Qv(Z), Me = V === null ? null : Te[V]?.beat ?? null, ee = Me === null ? null : Z.events.find((j) => j.beat === Me)?.position ?? null, oe = b.useRef(null);
  Uh(oe, ".melody-playing", E && Me !== null ? String(Me) : "", { enabled: S && y, playback: E });
  const G = Z.beats / 4, ce = [...new Map(Z.events.filter((j) => j.position).map((j) => [Je(j.position), j.position])).values()], ue = ce.map((j) => j.fret), Q = ce.filter((j) => T || ee?.string === j.string && ee.fret === j.fret).map((j) => ({
    ...j,
    label: Ie(j.midi),
    kind: ee?.string === j.string && ee.fret === j.fret ? "playing" : Ye(j.midi) === d.tonic ? "answer" : "shape"
  })), le = {
    strings: [...new Set(ce.map((j) => j.string))],
    min: Math.min(...ue),
    max: Math.max(...ue),
    fixed: "box"
  };
  async function q() {
    if (E) {
      L();
      return;
    }
    l?.();
    const j = ++B.current;
    D.current.stop(), w(!0), P(null), K("");
    try {
      await D.current.playTimed(Te, m, (ne) => {
        j === B.current && P(ne);
      }, () => {
        j === B.current && P(null);
      });
    } catch (ne) {
      j === B.current && K(Ia(ne));
    } finally {
      j === B.current && (w(!1), P(null));
    }
  }
  function C(j) {
    L(), K(""), p(j);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${d.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (j) => {
    const ne = j.currentTarget.open;
    v(ne), ne || L();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${d.title}` : `Valinnainen melodiaharjoitus · ${d.title}` }),
    S && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: i === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ a.jsx("h4", { children: d.title }),
      /* @__PURE__ */ a.jsxs("p", { className: "melody-subtitle", children: [
        d.qualifier,
        " · 4/4 · ",
        G.toString().replace(".", ","),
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
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: $.map((j) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": ie.id === j.id,
          onClick: () => C(j.id),
          children: j.name
        },
        j.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": E, onClick: () => {
          q();
        }, children: E ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: m, onChange: (j) => {
            L(), k(Number(j.target.value));
          }, children: [60, 75, 84, 96, 108].concat([d.tempo]).sort((j, ne) => j - ne).filter((j, ne, me) => me.indexOf(j) === ne).map((j) => /* @__PURE__ */ a.jsxs("option", { value: j, children: [
            j,
            " BPM"
          ] }, j)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": y, onClick: () => x((j) => !j), children: y ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      U && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: U }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: E && V !== null ? `Nyt soi ${Ie(Te[V].midi)} · ${fh[ee.string]}-kieli, ${ee.fret}. nauha` : E ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(hi, { area: le, marks: Q, disabled: !0, follow: "playing", playback: E, caption: `${d.title}, ${ie.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": T,
              onClick: () => _((j) => !j),
              children: T ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      y && /* @__PURE__ */ a.jsxs("div", { ref: oe, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${d.title}, ${ie.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            Z.events.map((j, ne) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: j.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: j.beat % 4 === 0 ? `T${Math.floor(j.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: j.duration === 1 ? "♩" : `${j.duration} iskua` })
            ] }, ne))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: fh.map((j, ne) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: j }),
            Z.events.map((me, _e) => {
              const H = me.position?.string === ne, z = H && Me === me.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${me.beat % 4 === 0 ? "bar-start " : ""}${z ? "melody-playing " : ""}${H && Ye(me.position.midi) === d.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${j}-kieli, ${me.position.fret}. nauha, ${Ie(me.position.midi)}` : void 0,
                  children: H ? me.position.fret : "—"
                },
                _e
              );
            })
          ] }, ne)) })
        ] }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: d.note }),
      d.source && /* @__PURE__ */ a.jsx("p", { className: "melody-source", children: /* @__PURE__ */ a.jsx("a", { href: d.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const Go = Ue.fingeringBoxes(9, Ue.SCALES.mp, "pentatonic", [1, 2]), cf = [...new Map(Go.flatMap((r) => r.positions[0].strings.flatMap((i, l) => i.map((u) => {
  const d = Ve(l, u);
  return [Je(d), d];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), Aa = [5, 4, 3, 2, 1, 0].flatMap((r) => cf.filter((i) => i.string === r).sort((i, l) => i.fret - l.fret)), Wo = [
  ...Aa,
  ...Aa.slice(1, -1).reverse()
], Jv = [...Wo, Aa[0]], mh = new Set(
  Go[0].positions[0].strings.flatMap((r, i) => r.map((l) => {
    const u = Ve(i, l);
    return Je(u);
  })).filter((r) => Go[1].positions[0].strings.flatMap((i, l) => i.map((u) => Je(Ve(l, u)))).includes(r))
), Xv = [
  Ve(5, 5),
  Ve(5, 8),
  Ve(5, 10),
  Ve(4, 7),
  Ve(4, 10),
  Ve(3, 7),
  Ve(3, 10),
  Ve(3, 7),
  Ve(4, 10),
  Ve(4, 7),
  Ve(5, 10),
  Ve(5, 8),
  Ve(5, 5)
], df = "musiikin-kartta:skaalapolku:bridge-1-2:v1", hf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", _o = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], ph = (r) => Ye(r) === 9;
function vh() {
  try {
    const r = Number(localStorage.getItem(df));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function Zv() {
  try {
    const r = Number(localStorage.getItem(hf));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function qv({ onBack: r, onPosition: i }) {
  const [l, u] = b.useState(vh), [d, h] = b.useState(vh), [p, m] = b.useState(!1), [k, S] = b.useState("roots"), [v, y] = b.useState(Zv), [x, T] = b.useState(null), [_, E] = b.useState(null), [w, V] = b.useState(""), P = b.useRef(new us()), U = b.useRef(0), K = b.useRef(null), D = _ === null ? null : Wo[_];
  function B() {
    K.current?.(), U.current++, P.current.stop(), T(null), E(null);
  }
  b.useEffect(() => {
    const ee = () => {
      document.hidden && (U.current++, P.current.stop(), T(null), E(null));
    };
    return document.addEventListener("visibilitychange", ee), () => {
      document.removeEventListener("visibilitychange", ee), U.current++, P.current.stop();
    };
  }, []);
  async function L(ee) {
    K.current?.();
    const oe = ++U.current;
    P.current.stop(), E(null), V(""), T(ee);
    try {
      ee === "transition" ? await P.current.play(Xv.map((G) => G.midi)) : ee === "once" ? await P.current.play(Jv.map((G) => G.midi)) : await P.current.loop(Wo.map((G) => G.midi), (G) => {
        oe === U.current && E(G);
      }, v);
    } catch (G) {
      oe === U.current && V(Ia(G));
    } finally {
      oe === U.current && (T(null), E(null));
    }
  }
  function $(ee) {
    const oe = Math.max(40, Math.min(140, ee));
    y(oe), P.current.setLoopTempo(oe);
    try {
      localStorage.setItem(hf, String(oe));
    } catch {
    }
  }
  function ie(ee) {
    ee > l || (B(), h(ee), m(!1), S("roots"));
  }
  function Z() {
    B();
    const ee = Math.min(4, d + 1);
    if (h(ee), m(!1), S("roots"), ee > l) {
      u(ee);
      try {
        localStorage.setItem(df, String(ee));
      } catch {
      }
    }
  }
  const Te = (ee, oe) => d < 2 || d === 2 && p && mh.has(oe) || d === 3 && (k === "all" || k === "roots" && ph(ee)), Me = cf.filter((ee) => Te(ee.midi, Je(ee))).map((ee) => ({
    ...ee,
    label: d < 2 || d === 2 && p || d === 3 && k === "all" ? Ie(ee.midi) : "A",
    kind: d < 2 && D?.string === ee.string && D?.fret === ee.fret ? "playing" : ph(ee.midi) ? "answer" : mh.has(Je(ee)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      B(), r();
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
        B(), i(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        B(), i(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => ie(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: _o.map((ee, oe) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: oe === d ? "journey-step current" : "journey-step",
        "aria-current": oe === d ? "step" : void 0,
        disabled: oe > l,
        onClick: () => ie(oe),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: oe > l ? "🔒" : oe < l ? "✓" : oe + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: ee.title })
        ]
      },
      ee.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: _o[d].title }),
        /* @__PURE__ */ a.jsx("span", { children: d === 4 ? "Valmis" : `Harjoitus ${d + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: _o[d].detail }),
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
              Aa.length,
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
              "aria-pressed": x === "whole",
              onClick: () => x === "whole" ? B() : void L("whole"),
              children: x === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "once",
              onClick: () => x === "once" ? B() : void L("once"),
              children: x === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "transition",
              onClick: () => x === "transition" ? B() : void L("transition"),
              children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        d === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": p, onClick: () => m((ee) => !ee), children: p ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ie(1), children: "← Palaa sormitukseen" })
        ] }),
        d === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
            /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
            [
              { value: "roots", name: "Vain A-pohjasävelet" },
              { value: "all", name: "Molemmat positiot" },
              { value: "none", name: "Ei vihjeitä" }
            ].map((ee) => /* @__PURE__ */ a.jsxs("label", { children: [
              /* @__PURE__ */ a.jsx(
                "input",
                {
                  type: "radio",
                  name: "bridge-hints",
                  value: ee.value,
                  checked: k === ee.value,
                  onChange: () => S(ee.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: ee.name })
            ] }, ee.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x === "once" ? B() : void L("once"), children: x === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x === "transition" ? B() : void L("transition"), children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        d !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: x === "whole" ? D && d < 2 ? `Nyt soi ${Ie(D.midi, !1, !0)} · ${nn[D.string]}-kieli, nauha ${D.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : x === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : x === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        w && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: w }),
        /* @__PURE__ */ a.jsx(
          hi,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: x,
            marks: Me,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          d === 2 ? p ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : d === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
          su,
          {
            pieceId: "pentatonic-bridge",
            stage: d === 1 ? "fingering" : "memory",
            onBeforePlay: B,
            stopHandleRef: K
          },
          `bridge:${d}`
        ),
        d === 3 && /* @__PURE__ */ a.jsx(af, {}),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: d === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : d === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : d === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Z, children: d === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Hallussa: kaksi positiota" }),
        /* @__PURE__ */ a.jsx("p", { children: "Olet harjoitellut kahden boksin yhdistämistä. Kolmas positio on nyt käytettävissä. Voit myös palata muistiharjoitukseen ja kerrata kumpaa tahansa aikaisempaa positiota." }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ie(2), children: "Kertaa muistiharjoitus" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => i(1), children: "Kertaa positio 1" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => i(2), children: "Kertaa positio 2" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => i(3), children: "Siirry positioon 3 →" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsx("p", { children: l === 4 ? "Positio 3 käytettävissä" : "🔒 Positio 3" }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 3 avautuu, kun kirjaat yhdistämisharjoituksen suoritetuksi. Kahden position kertaus säilyy käytettävissä." })
    ] })
  ] });
}
const ts = "musiikin-kartta:skaalapolku:v1", Na = "musiikin-kartta:skaalapolku:position-2:v1", bo = "musiikin-kartta:skaalapolku:position-3:v1", Ca = "musiikin-kartta:skaalapolku:bridge-1-2:v1", La = "musiikin-kartta:skaalapolku:active-position:v1", ff = "musiikin-kartta:skaalapolku:tempo:v1", lr = 75, Yo = 40, Qo = 140;
function ek() {
  try {
    const r = localStorage.getItem(ff);
    if (r === null) return lr;
    const i = Number(r);
    return Number.isInteger(i) && i >= Yo && i <= Qo && i % 5 === 0 ? i : lr;
  } catch {
    return lr;
  }
}
const Po = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], kh = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Tn(r = ts) {
  try {
    const i = Number(localStorage.getItem(r));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function Ao() {
  try {
    const r = localStorage.getItem(La);
    return r === "3" && Tn(Ca) === 4 ? 3 : Tn(ts) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function tk() {
  try {
    return Tn(Na) === 4 && localStorage.getItem(La) === "bridge";
  } catch {
    return !1;
  }
}
function nk({ onBack: r }) {
  const [i, l] = b.useState(Ao), [u, d] = b.useState(tk), [h, p] = b.useState(() => ({
    1: Tn(ts),
    2: Tn(Na),
    3: Tn(bo)
  })), [m, k] = b.useState(() => Tn(Ao() === 3 ? bo : Ao() === 2 ? Na : ts)), S = h[i], [v, y] = b.useState(!1), [x, T] = b.useState("roots"), [_, E] = b.useState(ek), [w, V] = b.useState(null), [P, U] = b.useState(null), [K, D] = b.useState(""), B = b.useRef(new us()), L = b.useRef(0), $ = b.useRef(null);
  function ie(H) {
    const z = Math.max(Yo, Math.min(Qo, H));
    E(z), B.current.setLoopTempo(z);
    try {
      localStorage.setItem(ff, String(z));
    } catch {
    }
  }
  function Z() {
    $.current?.(), L.current++, B.current.stop(), V(null), U(null);
  }
  b.useEffect(() => {
    const H = () => {
      document.hidden && (L.current++, B.current.stop(), V(null), U(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), L.current++, B.current.stop();
    };
  }, []);
  const Te = Ue.fingeringBoxes(9, Ue.SCALES.mp, "pentatonic", [i])[0].positions[0], Me = Te.strings.flatMap((H, z) => H.map((J) => Ve(z, J))).sort((H, z) => H.midi - z.midi || z.string - H.string), ee = [...Me, ...Me.slice(1, -1).reverse()], oe = P === null ? null : ee[P], G = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], ce = Te.start, ue = Te.end, Q = (H) => Ye(H) === 9, le = (H) => m < 2 ? !0 : m === 2 ? v && Q(H) : x === "scale" || x === "roots" && Q(H), q = Me.filter((H) => le(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && x === "scale" ? Ie(H.midi) : "A",
    kind: m < 2 && oe?.string === H.string && oe.fret === H.fret ? "playing" : Q(H.midi) ? "answer" : "shape"
  }));
  async function C(H) {
    $.current?.();
    const z = ++L.current;
    B.current.stop(), U(null), D(""), V(H);
    try {
      H === "phrase" ? await B.current.play(G) : await B.current.loop(ee.map((J) => J.midi), (J) => {
        z === L.current && U(J);
      }, m === 2 ? _ : lr);
    } catch (J) {
      z === L.current && D(Ia(J));
    } finally {
      z === L.current && (V(null), U(null));
    }
  }
  function j() {
    Z();
    const H = Math.min(4, m + 1);
    if (k(H), y(!1), T("roots"), H > S) {
      p((J) => ({ ...J, [i]: H }));
      const z = i === 1 ? ts : i === 2 ? Na : bo;
      try {
        localStorage.setItem(z, String(H));
      } catch {
      }
    }
  }
  function ne(H) {
    H > S || (Z(), k(H), y(!1), T("roots"));
  }
  function me(H) {
    if (!(H === 2 && h[1] < 4) && !(H === 3 && Tn(Ca) < 4)) {
      Z(), d(!1), l(H), k(h[H]), y(!1), T("roots"), D("");
      try {
        localStorage.setItem(La, String(H));
      } catch {
      }
    }
  }
  function _e() {
    if (!(h[2] < 4)) {
      Z(), d(!0), y(!1), D("");
      try {
        localStorage.setItem(La, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(qv, { onBack: r, onPosition: me }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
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
      ce,
      "–",
      ue,
      " · 6 kieltä"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": i === 1, onClick: () => me(1), children: "Positio 1" }),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 2,
          disabled: h[1] < 4,
          onClick: () => me(2),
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
          disabled: Tn(Ca) < 4,
          onClick: () => me(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: Po.map((H, z) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: z === m ? "journey-step current" : "journey-step",
        "aria-current": z === m ? "step" : void 0,
        disabled: z > S,
        onClick: () => ne(z),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: z > S ? "🔒" : z < S ? "✓" : z + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: z === 4 ? `Positio ${i} harjoiteltu` : H.title })
        ]
      },
      H.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${i} harjoiteltu` : Po[m].title }),
        /* @__PURE__ */ a.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Po[m].detail }),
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
              disabled: _ <= Yo,
              onClick: () => ie(_ - 5),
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
              disabled: _ >= Qo,
              onClick: () => ie(_ + 5),
              children: "+ 5"
            }
          ),
          _ !== lr && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => ie(lr),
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
              onClick: () => w === "loop" ? Z() : void C("loop"),
              children: w === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => w === "phrase" ? Z() : void C("phrase"), children: w === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: w === "loop" ? oe && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Ie(oe.midi, !1, !0)} · ${nn[oe.string]}-kieli, nauha ${oe.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        K && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: K }),
        m >= 1 && m <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          m === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => y((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ne(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              kh.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: x === H.value,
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
          /* @__PURE__ */ a.jsx(hi, { area: { strings: [0, 1, 2, 3, 4, 5], min: ce, max: ue, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: w, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? kh.find((H) => H.value === x).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(hi, { area: { strings: [0, 1, 2, 3, 4, 5], min: ce, max: ue, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: w, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ a.jsx(
          su,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: Z,
            stopHandleRef: $
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ a.jsx(af, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: j, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      m === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: i === 1 ? "Valmis seuraavaan positioon" : i === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: i === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : i === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ne(2), children: "Kertaa muistiharjoitus" }),
        i === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => me(2), children: "Siirry positioon 2 →" }) : i === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: _e, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => me(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        h[1] < 4 ? "🔒 Positio 2" : h[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        h[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Tn(Ca) < 4 ? "🔒 Positio 3" : h[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const ik = ["ionian", "aeolian"], sr = {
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
      Ve(4, 3),
      Ve(4, 5),
      Ve(3, 2),
      Ve(3, 3),
      Ve(3, 5),
      Ve(2, 2),
      Ve(2, 4),
      Ve(2, 5)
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
      Ve(5, 5),
      Ve(5, 7),
      Ve(5, 8),
      Ve(4, 5),
      Ve(4, 7),
      Ve(4, 8),
      Ve(3, 5),
      Ve(3, 7)
    ],
    phrase: [45, 48, 52, 55, 57, 55, 52, 48, 45],
    accompaniment: [45, 48, 52, 48]
  }
}, mf = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", pf = "musiikin-kartta:moodipolku:active:v1", rk = (r) => {
  const i = sr[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, sk = (r) => [...rk(r), sr[r].positions[0]], yh = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ta(r) {
  try {
    const i = Number(localStorage.getItem(mf(r)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function gh() {
  try {
    return localStorage.getItem(pf) === "aeolian" && Ta("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function ak({ onBack: r }) {
  const [i, l] = b.useState(gh), [u, d] = b.useState(() => ({
    ionian: Ta("ionian"),
    aeolian: Ta("aeolian")
  })), [h, p] = b.useState(() => Ta(gh())), [m, k] = b.useState(null), [S, v] = b.useState(null), [y, x] = b.useState(!1), [T, _] = b.useState("roots"), [E, w] = b.useState(""), [V, P] = b.useState(null), [U, K] = b.useState(null), D = b.useRef(new us()), B = b.useRef(0), L = b.useRef(null), $ = sr[i], ie = sk(i), Z = m === "scale" && S !== null ? ie[S] : null;
  function Te() {
    L.current?.(), B.current++, D.current.stop(), k(null), v(null);
  }
  b.useEffect(() => {
    const j = () => {
      document.hidden && (B.current++, D.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), B.current++, D.current.stop();
    };
  }, []);
  async function Me(j, ne, me = !1) {
    L.current?.();
    const _e = ++B.current;
    D.current.stop(), v(null), w(""), k(j);
    try {
      const H = me ? await D.current.loop(ne, void 0, 75) : await D.current.play(ne, (z) => {
        _e === B.current && j === "scale" && v(z);
      });
      return _e === B.current && H;
    } catch (H) {
      return _e === B.current && w(Ia(H)), !1;
    } finally {
      _e === B.current && (k(null), v(null));
    }
  }
  function ee(j) {
    j > u[i] || (Te(), p(j), P(null), K(null), x(!1), _("roots"), w(""));
  }
  function oe() {
    Te();
    const j = Math.min(5, h + 1);
    if (p(j), P(null), K(null), x(!1), _("roots"), j > u[i]) {
      d((ne) => ({ ...ne, [i]: j }));
      try {
        localStorage.setItem(mf(i), String(j));
      } catch {
      }
    }
  }
  function G(j) {
    if (!(j === "aeolian" && u.ionian < 5)) {
      Te(), l(j), p(u[j]), P(null), K(null), x(!1), _("roots"), w("");
      try {
        localStorage.setItem(pf, j);
      } catch {
      }
    }
  }
  async function ce() {
    Te(), K(null), P(null);
    const j = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Me("comparison", sr[j].phrase) && P(j);
  }
  const ue = (j) => Ye(j) === $.tonic, Q = $.positions.filter((j) => h < 2 ? !0 : h === 2 ? y && ue(j.midi) : h === 4 ? T === "all" || T === "roots" && ue(j.midi) : !1).map((j) => ({
    ...j,
    label: h === 2 || h === 4 && T === "roots" ? $.tonicName : Ie(j.midi),
    kind: Z?.string === j.string && Z.fret === j.fret ? "playing" : ue(j.midi) ? "answer" : "shape"
  })), le = [...new Set($.positions.map((j) => j.string))], q = Math.min(...$.positions.map((j) => j.fret)), C = Math.max(...$.positions.map((j) => j.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      Te(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      ik.indexOf(i) + 1,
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": i === "ionian", onClick: () => G("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": i === "aeolian",
          disabled: u.ionian < 5,
          onClick: () => G("aeolian"),
          children: [
            "2. A-aiolinen ",
            u.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ a.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      yh.map((j, ne) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: h === ne ? "journey-step current" : "journey-step",
          "aria-current": h === ne ? "step" : void 0,
          disabled: ne > u[i],
          onClick: () => ee(ne),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ne > u[i] ? "🔒" : ne < u[i] ? "✓" : ne + 1 }),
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
          onClick: () => ee(5),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: u[i] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ a.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: h === 5 ? "Moodi harjoiteltu" : yh[h] }),
        /* @__PURE__ */ a.jsx("span", { children: h === 5 ? "Valmis" : "Harjoitus " + (h + 1) + " / 5" })
      ] }),
      h === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
      h === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      h === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        $.tonicName,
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
                ce();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          V !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Me("comparison", sr[V].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        V !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: U !== null || m !== null,
                onClick: () => K("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: U !== null || m !== null,
                onClick: () => K("aeolian"),
                children: "A"
              }
            )
          ] }),
          U !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            U === V ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            sr[V].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      h === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
          ].map(([j, ne]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: j,
                checked: T === j,
                onChange: () => _(j)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: ne })
          ] }, j))
        ] })
      ] }),
      h === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x((j) => !j), children: y ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      h < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? Te() : void Me("scale", ie.map((j) => j.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      h === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? Te() : void Me("accompaniment", $.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      h < 2 && m === "scale" && Z && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        Ie(Z.midi, !1, !0),
        " · ",
        nn[Z.string],
        "-kieli, nauha ",
        Z.fret,
        "."
      ] }),
      h !== 3 && h !== 5 && /* @__PURE__ */ a.jsx(
        hi,
        {
          area: { strings: le, min: q, max: C, fixed: "box" },
          marks: Q,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: $.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
        su,
        {
          pieceId: "nooa",
          stage: h === 1 ? "fingering" : "memory",
          onBeforePlay: Te,
          stopHandleRef: L
        },
        `nooa:${h}`
      ),
      E && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: E }),
      h < 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ a.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: oe, children: h === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      h === 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          $.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(2), children: "Kertaa muistiharjoitus" }),
        i === "ionian" && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => G("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        i === "aeolian" && /* @__PURE__ */ a.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function lk({ onBack: r }) {
  const [i, l] = b.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(nk, { onBack: () => l(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(ak, { onBack: () => l(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "SKAALAT JA MOODIT" }),
    /* @__PURE__ */ a.jsx("h2", { id: "scale-tracks-title", children: "Mitä haluat opetella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse pentatoniset tai moodit. Voit palata valintaan milloin tahansa. Kummankin polun eteneminen tallentuu erikseen." }),
    /* @__PURE__ */ a.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => l("pentatonic"), children: [
        /* @__PURE__ */ a.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "01" }),
        /* @__PURE__ */ a.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Pentatoniset" }),
          /* @__PURE__ */ a.jsx("span", { children: "A-mollipentatoninen: positiot 1–3, niiden yhdistäminen, kuuntelu ja improvisointi." }),
          /* @__PURE__ */ a.jsx("small", { children: "Jatka nykyistä harjoittelua" })
        ] }),
        /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => l("modes"), children: [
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
const Zr = [0, 2, 4, 5, 7, 9, 11], Sa = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function ok({ onBack: r }) {
  const [i, l] = b.useState(0), [u, d] = b.useState([]), [h, p] = b.useState(!1), [m, k] = b.useState(""), [S, v] = b.useState(0), y = i >= Zr.length, x = Zr[Math.min(i, Zr.length - 1)], T = hr(Sa.strings, Sa.min, Sa.max).filter((D) => Ye(D.midi) === x), _ = T.filter((D) => !u.includes(Je(D))), E = _.length === 0 && !y, w = !E && h ? _[0] : void 0, V = [
    ...T.filter((D) => u.includes(Je(D))).map((D) => ({ ...D, kind: "answer", label: Ie(D.midi) })),
    ...w ? [{ ...w, kind: "anchor", label: "?" }] : []
  ];
  function P(D) {
    if (y || E) return;
    const B = Je(D);
    if (Ye(D.midi) !== x) {
      v((ie) => ie + 1), k(`Valitsit sävelen ${Ie(D.midi)}. Etsi ${Ie(x)}.`);
      return;
    }
    if (u.includes(B)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const L = [...u, B];
    d(L), p(!1);
    const $ = T.length - L.length;
    k($ ? `Oikein! ${Ie(x)} löytyi ${nn[D.string]}-kieleltä (${bi(D.fret)}). Vielä ${$}.` : `Löysit kaikki ${T.length} ${Ie(x)}-säveltä tällä alueella.`);
  }
  function U() {
    E && (l((D) => D + 1), d([]), p(!1), k(""));
  }
  function K() {
    l(0), d([]), p(!1), k(""), v(0);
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
        S ? `Vääriä valintoja yhteensä ${S}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: K, children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          "Etsi kaikki ",
          Ie(x),
          "-sävelet"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          "Sävel ",
          i + 1,
          " / ",
          Zr.length
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Napauta otelaudalta kaikki ",
        Ie(x),
        "-sävelet. Löydetyt kohdat jäävät näkyviin. Voit käyttää vihjettä tarvittaessa."
      ] }),
      /* @__PURE__ */ a.jsxs("p", { className: "note-progress", role: "status", "aria-live": "polite", children: [
        "Löydetty ",
        u.length,
        " / ",
        T.length
      ] }),
      /* @__PURE__ */ a.jsx(
        hi,
        {
          area: Sa,
          marks: V,
          onAnswer: P,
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
          children: m
        }
      ),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        !E && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": h,
            onClick: () => p((D) => !D),
            children: h ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        E && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: U, children: i === Zr.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const uk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Lo = ["C", "G", "D", "Em"], xh = ["C", "G", "D", "Em", "Am", "E", "A"], ck = { min: 0, max: 3, fixed: "" };
function jh(r) {
  const i = [...r];
  for (let l = i.length - 1; l > 0; l--) {
    const u = Math.floor(Math.random() * (l + 1));
    [i[l], i[u]] = [i[u], i[l]];
  }
  return i;
}
function dk({ onBack: r }) {
  const [i, l] = b.useState(4), [u, d] = b.useState(() => jh(Lo)), [h, p] = b.useState(0), [m, k] = b.useState(null), [S, v] = b.useState([]), [y, x] = b.useState(0), T = h >= u.length, _ = uk[u[Math.min(h, u.length - 1)]], E = i === 4 ? Lo : xh, w = _.frets.flatMap((L, $) => L === null ? [] : [$]), V = _.frets.flatMap((L, $) => L === null ? [$] : []), P = { ...ck, strings: w }, U = _.frets.flatMap((L, $) => L === null ? [] : [{
    ...Ve($, L),
    kind: L === 0 ? "anchor" : "shape",
    label: L === 0 ? "○" : "●"
  }]);
  function K(L = i) {
    l(L), d(jh(L === 4 ? Lo : xh)), p(0), k(null), v([]), x(0);
  }
  function D(L) {
    m || T || S.includes(L) || (L === _.name ? k(L) : (v(($) => [...$, L]), x(($) => $ + 1)));
  }
  function B() {
    m && (p((L) => L + 1), k(null), v([]));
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
            onChange: () => K(4)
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
            onChange: () => K(7)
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
        y ? `Vääriä valintoja yhteensä ${y}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => K(), children: "Harjoittele uudelleen" }) })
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
        hi,
        {
          area: P,
          marks: U,
          mutedStrings: V,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: E.map((L) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: m === L ? "right" : S.includes(L) ? "wrong" : "",
          disabled: !!m || S.includes(L),
          "aria-pressed": m === L,
          onClick: () => D(L),
          children: L
        },
        L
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
      m && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: B, children: h === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const we = (r, i) => ({ first: r, ...i ? { second: i } : {} }), or = () => [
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
], vf = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], hk = [
  { id: "intro", title: "Intro", start: 0, bars: [we("Gm", "F"), we("Gm"), we("B♭", "F"), we("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: or(), lyrics: [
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
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: or(), lyrics: [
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
    bars: or(),
    lyrics: vf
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
], fk = [
  { id: "intro", title: "Intro", start: 0, bars: [we("Gm", "F"), we("Gm"), we("B♭", "F"), we("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: or(), lyrics: [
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
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: or(), lyrics: [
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
    bars: or(),
    lyrics: vf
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
  acoustic: hk,
  normal: fk
}, mk = "normal", Jo = "yksi-sointu-kaksi-askelta", au = {
  acoustic: Jo + "-akustinen",
  normal: Jo + "-normaali"
}, kf = (r) => r === Jo || Object.values(au).includes(r ?? "");
function pk(r) {
  const i = Object.entries(au).find(([, l]) => l === r);
  return i ? i[0] : null;
}
const vk = (r) => au[r], Sh = (r) => {
  const i = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function lu(r, i = "acoustic") {
  const l = fr[i], u = l[r], d = l[r + 1];
  return d ? (d.start - u.start) / u.bars.length : 240 / 69;
}
function ou(r, i = "acoustic") {
  const l = fr[i], u = Math.max(0, Number.isFinite(r) ? r : 0);
  let d = 0;
  for (let y = 1; y < l.length && !(u < l[y].start); y++)
    d = y;
  const h = l[d];
  let p = 0;
  for (; p + 1 < h.bars.length && u >= ls(d, p + 1, i); )
    p++;
  const m = ls(d, p, i), k = lu(d, i) / 4;
  let S = 1;
  for (; S < 4 && u >= m + S * k; ) S++;
  const v = h.bars[p];
  return {
    section: h,
    sectionIndex: d,
    barIndex: p,
    beat: S,
    chord: v.second && S >= 3 ? v.second : v.first
  };
}
function ls(r, i, l = "acoustic") {
  return fr[l][r].start + lu(r, l) * i;
}
function kk(r) {
  return fr[r].flatMap((i, l) => i.bars.flatMap((u, d) => {
    const h = ls(l, d, r), p = { section: i, sectionIndex: l, barIndex: d, part: "first", chord: u.first, time: h };
    if (!u.second) return [p];
    const m = lu(l, r) / 2;
    return [p, { ...p, part: "second", chord: u.second, time: h + m }];
  }));
}
function yk(r, i = "acoustic", l = !1) {
  const u = fr[i], d = ou(r, i), h = d.section.bars[d.barIndex], p = d.beat >= 3 && h.second ? "second" : "first", m = kk(i), k = m.findIndex((T) => T.sectionIndex === d.sectionIndex && T.barIndex === d.barIndex && T.part === p), v = [
    ...m.slice(k + 1).map((T) => ({ ...T, wrapped: !1 })),
    ...l ? m.slice(0, k + 1).map((T) => ({ ...T, wrapped: !0 })) : []
  ].find((T) => T.chord !== d.chord) ?? null;
  let y = null;
  const x = d.sectionIndex === u.length - 1;
  if (d.barIndex === d.section.bars.length - 1 && (!x || l)) {
    const T = x ? 0 : d.sectionIndex + 1, _ = u[T], E = _.bars[0].first;
    y = {
      section: _,
      sectionIndex: T,
      firstChord: E,
      wrapped: x,
      continues: E === (h.second ?? h.first)
    };
  }
  return { nextChord: v, nextSection: y };
}
function gk(r) {
  const i = r.filter((m) => m.lyrics?.length), l = (m) => 1 + (m.lyrics?.length ?? 0), u = i.reduce((m, k) => m + l(k), 0);
  let d = 0, h = 1 / 0, p = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(u - 2 * p);
    (k < h || k === h && p >= u - p) && (d = m, h = k), m < i.length && (p += l(i[m]));
  }
  return [i.slice(0, d), i.slice(d)];
}
const Xo = ["Gm", "F", "B♭", "E♭", "Dm", "C"], yf = "musiikin-kartta:kappale-sointuvihjeet:v1", Ma = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, wh = {
  showChords: !0,
  level: 0,
  fadeOrder: Ma
};
function wa(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function Eh(r) {
  if (!r) return { ...wh, fadeOrder: { ...Ma } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const l = i, u = l.level, d = { ...Ma }, h = l.fadeOrder;
    if (h && typeof h == "object") {
      const p = h;
      for (const m of Xo)
        [1, 2, 3, 4].includes(p[m]) && (d[m] = p[m]);
    }
    return {
      showChords: typeof l.showChords == "boolean" ? l.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: d
    };
  } catch {
    return { ...wh, fadeOrder: { ...Ma } };
  }
}
function xk() {
  try {
    return Eh(localStorage.getItem(yf));
  } catch {
    return Eh(null);
  }
}
const jk = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Sk(r) {
  const i = jk.exec(r.trim());
  if (!i) return r;
  const [, l, , u = "", d = ""] = i;
  return l + "5" + u + d;
}
const wk = (r, i) => i === "power" ? Sk(r) : r, Ek = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Nk = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Ck({ version: r, position: i, loop: l = !1, onSeek: u }) {
  const [d, h] = b.useState(xk), [p, m] = b.useState(null), [k, S] = b.useState(!1), [v, y] = b.useState("full"), x = (G) => wk(G, v), T = fr[r], _ = ou(i, r), { section: E, sectionIndex: w, barIndex: V, beat: P, chord: U } = _, K = P >= 3 && E.bars[V].second ? "second" : "first", D = (G, ce, ue) => `${r}:${G}:${ce}:${ue}`, B = (G, ce) => D(E.id, G, ce), L = B(V, K), $ = wa(U, d), ie = $ && p === L, Z = (G, ce, ue) => !wa(G, d) || p === B(ce, ue), Te = d.showChords && d.level === 0, Me = Xo.filter((G) => wa(G, d)).length, { nextSection: ee } = yk(i, r, l), oe = !!ee && wa(ee.firstChord, d);
  return b.useEffect(() => {
    m(null);
  }, [L]), b.useEffect(() => {
    try {
      localStorage.setItem(yf, JSON.stringify(d));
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
              h((ce) => ({ ...ce, showChords: G.target.checked })), m(null);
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
            onChange: (G) => S(G.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([G, ce]) => /* @__PURE__ */ a.jsxs("label", { children: [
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
          /* @__PURE__ */ a.jsx("span", { children: ce })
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
              const ce = Number(G.target.value);
              h((ue) => ({ ...ue, level: ce })), m(null);
            },
            children: Ek.map((G) => /* @__PURE__ */ a.jsx("option", { value: G.value, children: G.label }, G.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Me === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Me}/6 sointua` })
    ] }),
    d.showChords && d.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: Xo.map((G) => /* @__PURE__ */ a.jsxs("label", { children: [
        G,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": G + ": piilotusvaihe",
            value: d.fadeOrder[G],
            onChange: (ce) => {
              const ue = Number(ce.target.value);
              h((Q) => ({ ...Q, fadeOrder: { ...Q.fadeOrder, [G]: ue } })), m(null);
            },
            children: Nk.map((ce) => /* @__PURE__ */ a.jsx("option", { value: ce.value, children: ce.label }, ce.value))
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
            value: E.id,
            onChange: (G) => {
              const ce = T.find((ue) => ue.id === G.target.value);
              ce && u(ce.start);
            },
            children: T.map((G) => /* @__PURE__ */ a.jsxs("option", { value: G.id, children: [
              Sh(G.start),
              " · ",
              G.title
            ] }, G.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          $ && !ie ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: $ && !ie ? "?" : x(U) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            E.title,
            ", tahti ",
            V + 1,
            ", isku ",
            P,
            "/4"
          ] }),
          $ && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => m(ie ? null : L),
              children: ie ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        ee && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: oe ? "?" : x(ee.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": E.title + ": tahdit", children: E.bars.map((G, ce) => {
      const ue = ce === V, Q = ue && (P < 3 || !G.second), le = ue && P >= 3 && !!G.second, q = Z(G.first, ce, "first"), C = G.second ? Z(G.second, ce, "second") : !1, j = (q ? x(G.first) : "sointu piilossa") + (G.second ? " " + (C ? x(G.second) : "sointu piilossa") : "") + (Te && G.passingBass ? " (basson kulku " + G.passingBass + ")" : "") + (Te && G.possibleChord ? " (" + x(G.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (ue ? " active" : ""),
          "aria-pressed": ue,
          "aria-label": "Tahti " + (ce + 1) + ": " + j + ". Siirry kohtaan " + Sh(ls(w, ce, r)),
          onClick: () => u(ls(w, ce, r)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              ce + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: Q && q ? "now" : "", children: q ? x(G.first) : "?" }),
              G.second && /* @__PURE__ */ a.jsx("strong", { className: le && C ? "now" : "", children: C ? x(G.second) : "?" })
            ] }),
            Te && G.passingBass && /* @__PURE__ */ a.jsxs("small", { children: [
              "Basso: (",
              G.passingBass,
              "), isku 4"
            ] }),
            Te && G.possibleChord && /* @__PURE__ */ a.jsxs("small", { children: [
              "Mahdollinen (",
              x(G.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        ce
      );
    }) }),
    k ? /* @__PURE__ */ a.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ a.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: gk(T).map((G, ce) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: G.map((ue) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ a.jsx("h5", { children: ue.title }),
        ue.lyrics?.map((Q, le) => /* @__PURE__ */ a.jsx("p", { children: Q }, le))
      ] }, ue.id)) }, ce)) }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : E.lyrics && /* @__PURE__ */ a.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ a.jsxs("h4", { children: [
        E.title,
        ": sanat"
      ] }),
      E.lyrics.map((G, ce) => /* @__PURE__ */ a.jsx("p", { children: G }, ce))
    ] }),
    Te && E.note && /* @__PURE__ */ a.jsx("p", { className: "song-chord-note", children: E.note })
  ] });
}
const Ra = 7, Tk = { name: "bluesasteikko", base: Ue.SCALES.mp.base, add: [[6, "♭5"]] }, Ro = [
  {
    id: "mp",
    title: "G-mollipentatoninen",
    scale: Ue.SCALES.mp,
    system: "pentatonic",
    note: "G-mollipentatoninen on hyvä lähtökohta kappaleen improvisointiin. Kuuntele, miten eri sävelet sopivat kulloinkin soivaan sointuun."
  },
  {
    id: "blues",
    title: "G-bluesasteikko",
    scale: Tk,
    system: "pentatonic",
    note: "Bluesille ominainen lisäsävel D♭ (♭5) on jännite- ja ohitussävel: soita se ohimennen C:n ja D:n välissä, älä jää siihen pitkäksi kohdesäveleksi."
  },
  {
    id: "aeolian",
    title: "G-luonnollinen molli (aiolinen)",
    scale: Ue.SCALES.aeolian,
    system: "3nps",
    note: "Kappaleen mollisävellajin kaikki seitsemän säveltä. Kitarasoolon C-soinnun aikana E♭ hankaa soinnun E-säveltä vastaan."
  }
];
function Mk(r) {
  return Ue.scaleNotes(r).map(([i, l]) => Ue.noteName(Ra, i, l));
}
const gf = (r) => r === "pentatonic" ? 5 : 7;
function _k(r, i, l) {
  const u = i.filter((m) => m >= 1 && m <= gf(r.system)), d = Ue.fingeringBoxes(Ra, r.scale, r.system, u, l);
  if (r.id !== "blues") return d;
  const h = r.scale.add.map(([m]) => (Ra + m) % 12), p = (m, k) => k >= 0 && k <= l && h.includes((Ue.OPEN_PITCHES[m] + k) % 12);
  return d.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const S = k.strings.map((y, x) => {
      if (!y.length) return y;
      const T = y[y.length - 1];
      return p(x, T + 1) ? [...y.slice(0, -1), T + 1] : y;
    }), v = S.flat();
    return { ...k, strings: S, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const Nh = 17;
function bk({ open: r }) {
  const [i, l] = b.useState("mp"), [u, d] = b.useState({ pentatonic: [], "3nps": [] }), [h, p] = b.useState(!1), [m, k] = b.useState(!1), S = b.useRef(null), v = Ro.find((w) => w.id === i) ?? Ro[0], y = u[v.system], x = _k(v, y, Nh), T = x.some((w) => w.positions.length > 0), _ = Ue.renderBoard(Ra, v.scale, Nh, {
    automatic: !0,
    boxes: x,
    onlyBoxNotes: T && h,
    label: v.title + (y.length ? ", " + y.map((w) => "boksi " + w).join(", ") : "")
  });
  b.useEffect(() => {
    const w = S.current;
    !w || !r || x.length === 1 && Ue.revealPositions(w, ".box-highlight");
  }, [_, r]);
  function E(w, V) {
    d((P) => ({ ...P, [v.system]: V ? [...P[v.system], w].sort((U, K) => U - K) : P[v.system].filter((U) => U !== w) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (w) => l(w.target.value), children: Ro.map((w) => /* @__PURE__ */ a.jsx("option", { value: w.id, children: w.title }, w.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Mk(v.scale).join(" · ") })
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
      /* @__PURE__ */ a.jsx("summary", { onClick: (w) => {
        w.preventDefault(), k((V) => !V);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: gf(v.system) }, (w, V) => V + 1).map((w) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": w, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: w,
            checked: y.includes(w),
            onChange: (V) => E(w, V.target.checked)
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
            checked: T && h,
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
const St = ["backing", "guitar", "vocals"], Pk = 0.05, Ak = 5e-3;
function Lk(r) {
  const i = globalThis.navigator?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
  const l = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!l) throw new Error("Web Audio API puuttuu");
  if (r)
    try {
      return new l(r);
    } catch {
    }
  return new l();
}
const ci = 1152, Rk = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], Ok = [44100, 48e3, 32e3];
function _a(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const l = [];
  let u = 0, d = 0, h = i;
  for (; h + 4 <= r.length && r[h] === 255 && (r[h + 1] & 224) === 224; ) {
    const T = r[h + 1], _ = r[h + 2], E = r[h + 3];
    if ((T >> 3 & 3) !== 3 || (T >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const w = Rk[_ >> 4 & 15] * 1e3, V = Ok[_ >> 2 & 3];
    if (!w || !V) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${h}`);
    const P = Math.floor(144 * w / V) + (_ >> 1 & 1);
    if (h + P > r.length) break;
    if (!u)
      u = V, d = (E >> 6 & 3) === 3 ? 1 : 2;
    else if (V !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    l.push(h), h += P;
  }
  if (!l.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let p = 0, m = 0, k = 0;
  const S = l[0] + 4 + (d === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(S, S + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const T = r[S + 7], _ = S + 8 + (T & 1 ? 4 : 0) + (T & 2 ? 4 : 0) + (T & 4 ? 100 : 0) + (T & 8 ? 4 : 0), E = r.subarray(_, _ + 4);
    if (_ + 24 <= l[1] && E.length === 4 && [...E].every((w) => w >= 32 && w < 127)) {
      const w = _ + 21;
      p = r[w] << 4 | r[w + 1] >> 4, m = (r[w + 1] & 15) << 8 | r[w + 2];
    }
  }
  const y = Uint32Array.from(l.slice(k)), x = Math.max(0, y.length * ci - p - m);
  return { sampleRate: u, channels: d, frameOffsets: y, dataEnd: h, delay: p, padding: m, length: x };
}
const xf = 2, $k = 1;
function Oo(r, i, l, u = 0) {
  const d = i + r.delay, h = d + l, p = r.frameOffsets.length, m = Math.max(0, Math.floor(d / ci) - xf), k = Math.min(p, Math.ceil(h / ci) + $k + Math.ceil(u / ci));
  return { firstFrame: m, endFrame: k, skip: d - m * ci + u };
}
const Ik = [[100, 160], [1e3, 1060], [3e3, 3060]], ns = 2048, Dn = (xf + 1) * ci;
function jf(r) {
  if (r.length < Dn + ns) return !1;
  let i = 0;
  for (let l = Dn; l < Dn + ns; l++) i += r[l] * r[l];
  return i >= 1e-6;
}
function Fk(r, i, l, u, d = 1700) {
  if (!jf(i)) return null;
  const h = u * ci - l.delay;
  let p = null, m = 1 / 0;
  for (let S = 0; S <= d; S++) {
    const v = h - S;
    if (v + Dn < 0 || v + Dn + ns > r.length) continue;
    let y = 0;
    for (let x = Dn; x < Dn + ns && y < m; x += 8) y = Math.max(y, Math.abs(i[x] - r[v + x]));
    y < m && (m = y, p = S);
  }
  if (p === null) return null;
  let k = 0;
  for (let S = Dn; S < Dn + ns; S++) k = Math.max(k, Math.abs(i[S] - r[h - p + S]));
  return k <= 1e-4 ? p : null;
}
function $o(r, i, l) {
  const u = l.endFrame < i.frameOffsets.length ? i.frameOffsets[l.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[l.firstFrame], u);
}
function Dk(r, i) {
  let l;
  try {
    l = _a(r);
  } catch {
    return null;
  }
  const u = l.frameOffsets;
  if (u.length < 3) return null;
  const d = u[0], h = u[1] - d;
  for (let k = 2; k < u.length; k++) if (u[k] - u[k - 1] !== h) return null;
  const p = Math.floor((i - d) / h);
  if (p < u.length || d + p * h !== i) return null;
  const m = new Uint32Array(p);
  for (let k = 0; k < p; k++) m[k] = d + k * h;
  return { ...l, frameOffsets: m, dataEnd: i, length: Math.max(0, p * ci - l.delay - l.padding) };
}
function zk(r) {
  return r.length < 10 ? null : (r[0] === 73 && r[1] === 68 && r[2] === 51 ? 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class Bk {
  constructor(i, l) {
    this.total = i, this.now = l, this.bytes = new Uint8Array(i);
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
    const l = i.getReader();
    try {
      for (; ; ) {
        const { value: u, done: d } = await l.read();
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
        l.releaseLock();
      } catch {
      }
    }
  }
  /** Ennustettu rakenne käyttöön: tarkistetaan jo saapuneet ja jatkossa saapuvat kehysotsakkeet. */
  useLayout(i) {
    this.layout = i;
    const l = i.frameOffsets[0];
    this.headerKey = this.bytes[l + 1] << 8 | this.bytes[l + 2] & 254, this.verify();
  }
  verify() {
    const i = this.layout;
    if (!i || this.error) return;
    const l = i.frameOffsets;
    for (; this.verified < l.length && l[this.verified] + 4 <= this.received; ) {
      const u = l[this.verified], d = this.bytes[u + 1] << 8 | this.bytes[u + 2] & 254;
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
      for (const l of this.waiters.splice(0)) l.reject(i);
    }
  }
  notify() {
    const i = this.waiters.filter((l) => this.done || this.received >= l.need);
    this.waiters = this.waiters.filter((l) => !i.includes(l));
    for (const l of i) l.resolve();
  }
  /** Valmis, kun tavut [0, end) ovat saapuneet (ja ennustetun rakenteen kehysotsakkeet tarkistettu niiltä osin). */
  waitForBytes(i) {
    return this.error ? Promise.reject(this.error) : this.done || this.received >= i ? Promise.resolve() : new Promise((l, u) => this.waiters.push({ need: i, resolve: l, reject: u }));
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
const Ch = 16, Vk = 0.8;
function Kk(r, i) {
  if (r.done) return !0;
  const l = r.layout;
  if (!l || i <= 0) return !1;
  const u = l.frameOffsets[0], d = (r.total - u) / i, h = u + d * Ch + 4 * (l.frameOffsets[1] - u);
  if (r.received < h) return !1;
  const p = r.rate();
  if (p === null) return !1;
  const m = r.total - Vk * p * Math.max(0, i - Ch);
  return r.received >= m;
}
const Uk = 10, Th = 4, Hk = 6, Gk = 400, Wk = 256, Yk = 480;
class Mh extends Error {
}
class _h extends Error {
}
const Sf = (r, i) => i ? Sf(i, r % i) : r, bh = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class Io {
  constructor(i, l = {}) {
    this.context = i, this.fetchImpl = l.fetch ?? ((h, p) => fetch(h, p)), this.now = l.now ?? (() => performance.now()), this.setIntervalImpl = l.setInterval ?? ((h, p) => setInterval(h, p)), this.clearIntervalImpl = l.clearInterval ?? ((h) => clearInterval(h)), this.decoderFor = l.decoderFor, this.progressive = l.progressive ?? !1, this.sleep = l.sleep ?? ((h) => new Promise((p) => setTimeout(p, h)));
    const u = {}, d = {};
    for (const h of St)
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
  record(i, l = {}) {
    this.events.push({ kind: i, ms: Math.round(this.now()), ...l }), this.events.length > 500 && this.events.shift();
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
    return this.slots.reduce((i, l) => i + St.reduce((u, d) => {
      const h = l.buffers[d];
      return u + h.length * h.numberOfChannels * 4;
    }, 0), 0);
  }
  /** Ladatut pakatut MP3-tavut. */
  get compressedBytes() {
    return this.data ? St.reduce((i, l) => i + this.data[l].bytes.byteLength, 0) : 0;
  }
  /** Lataa yhden version kolme MP3:a ja purkaa ensimmäisen palan valmiiksi. Edellinen versio vapautetaan ensin. */
  async load(i) {
    this.release();
    const l = ++this.loadToken, u = new AbortController();
    this.controller = u;
    const d = () => l === this.loadToken;
    this.error = "", this.errorKind = null, this.setState("ladataan");
    const h = this.now();
    this.record("lataus-alku");
    try {
      const p = {};
      if (this.progressive) {
        const x = await this.loadProgressive(i, u, h);
        if (!d()) return "peruttu";
        Object.assign(p, x);
      } else {
        const x = await Promise.all(St.map(async (T) => {
          const _ = await this.fetchImpl(i[T], { signal: u.signal });
          if (!_.ok) throw new Error(`${T}: HTTP ${_.status}`);
          const E = new Uint8Array(await _.arrayBuffer());
          return this.record("ladattu", { track: T, bytes: E.byteLength, kesto: Math.round(this.now() - h) }), E;
        }));
        if (!d()) return "peruttu";
        St.forEach((T, _) => {
          p[T] = { bytes: x[_], layout: _a(x[_]) };
        }), this.setState("puretaan");
      }
      if (new Set(St.map((x) => p[x].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = p.backing.layout.sampleRate, S = Math.max(...St.map((x) => p[x].layout.channels));
      (k !== this.rate || S !== this.channels) && (this.slots = []), this.rate = k, this.channels = S;
      const v = this.grid;
      if (v > Yk) throw new _h(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...St.map((x) => p[x].layout.length)) / v) * v, this.data = p, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(p, d), !d()) return "peruttu";
      const y = await this.obtain(0);
      if (!d()) return "peruttu";
      if (!y) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((x) => Kk(x, this.duration)); ) {
          const x = this.streams.find((T) => T.error);
          if (x) throw x.error;
          if (await this.sleep(100), !d()) return "peruttu";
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
    } catch (p) {
      return d() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = p instanceof Error ? p.message : String(p), this.errorKind = p instanceof Mh ? "kalibrointi" : p instanceof _h ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
    }
  }
  /** Peruu kesken olevan latauksen tai ensimmäisen palan purun. */
  cancel() {
    this.state !== "ladataan" && this.state !== "puretaan" || (this.loadToken++, this.controller?.abort(), this.controller = null, this.record("peruttu"), this.setState("tyhja"));
  }
  /** Pysäyttää toiston ja unohtaa version (versionvaihto). Allas säilyy uudelleenkäyttöä varten. */
  release() {
    this.cancel(), this.stopSession(), this.abortStreams(), this.setWaiting(!1);
    const i = this.data !== null;
    this.data = null, this.length = 0, this.offset = 0, this.gen++;
    for (const l of this.slots)
      l.ready = !1, l.gen = -1;
    i && this.record("vapautettu"), this.state !== "tyhja" && this.setState("tyhja");
  }
  /** Vapauttaa kaiken, myös altaan ja raitojen tasosolmut. AudioContextin sulkee omistaja. */
  dispose() {
    this.release(), this.slots = [];
    for (const i of St)
      this.inputs[i].disconnect(), this.levels[i].disconnect();
  }
  /**
   * Soittaa kaikki raidat kohdasta at. Jos kohdan pala on valmiina, ääni alkaa START_LEAD_SECONDS:n päästä,
   * muuten heti kun pala on purettu. Palauttaa false, jos kappaletta ei ole ladattu.
   */
  play(i = this.offset) {
    if (this.state !== "valmis" || this.length <= 0) return !1;
    this.stopSession();
    const l = this.grid, u = Math.max(0, Math.min(Math.round(i * this.rate / l) * l, this.length - l));
    return this.session = { id: ++this.sessionId, items: [], nextFrame: null, nextTimeline: u, ending: !1 }, this.offset = u / this.rate, this.timer = this.setIntervalImpl(() => {
      this.pump();
    }, Gk), this.pump(), !0;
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
    const l = this.session;
    if (!l) return;
    if (i) {
      l.ending = !1, this.pump();
      return;
    }
    const u = this.context.currentTime * this.context.sampleRate, d = l.items.findIndex((h, p) => p > 0 && h.timelineStart === 0 && h.frame > u);
    if (d > 0) {
      const h = l.items.splice(d);
      for (const p of h) this.stopItem(p);
      l.nextFrame = h[0].frame, l.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, l) {
    const u = this.levels[i].gain;
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(l, this.context.currentTime, Ak) : u.value = l;
  }
  level(i) {
    return this.levels[i].gain.value;
  }
  /** Aikajanan kohta kontekstin kellon hetkellä contextTime: se pala, jonka ajastettu alku on viimeksi ohitettu. */
  position(i = this.context.currentTime) {
    const l = this.session;
    if (!l || !l.items.length) return this.offset;
    const u = i * this.context.sampleRate;
    let d = l.items[0];
    for (const p of l.items)
      if (p.frame <= u) d = p;
      else break;
    if (u <= d.frame) return d.timelineStart / this.rate;
    const h = Math.min((u - d.frame) * this.rate / this.context.sampleRate, d.length);
    return Math.min(d.timelineStart + h, this.length) / this.rate;
  }
  /** Kuuluva kohta nyt (kuten D1): getOutputTimestamp, tai kontekstin kello miinus ilmoitetut viiveet. */
  audiblePosition(i = this.now()) {
    const l = this.context.getOutputTimestamp?.();
    let u;
    return l && typeof l.contextTime == "number" && typeof l.performanceTime == "number" && l.contextTime > 0 ? u = l.contextTime + (i - l.performanceTime) / 1e3 : u = this.context.currentTime - (this.context.outputLatency ?? 0) - (this.context.baseLatency ?? 0), this.position(Math.min(u, this.context.currentTime));
  }
  /** Purkaa aikajanan näytteet [start, start + length) uusiin taulukoihin (testejä ja tarkistuksia varten, ei altaaseen). */
  async readRange(i, l, u) {
    const d = this.data?.[i];
    if (!d) throw new Error("Kappaletta ei ole ladattu");
    const h = Oo(d.layout, l, u, this.decoderDelay ?? 0);
    await d.ready?.(bh(d.layout, h.endFrame));
    const p = await this.decoder().decodeAudioData($o(d.bytes, d.layout, h).buffer);
    return Array.from({ length: p.numberOfChannels }, (m, k) => p.getChannelData(k).slice(h.skip, h.skip + u));
  }
  /**
   * Käynnistää raitojen virtalatauksen ja palauttaa rakenteen heti, kun alkutavut riittävät
   * ennustukseen. Jos ennustus ei ole varma (tai virtaa ei ole), raita ladataan kokonaan ennen jäsennystä.
   */
  async loadProgressive(i, l, u) {
    const d = new AbortController();
    this.streamController = d, l.signal.addEventListener("abort", () => d.abort(), { once: !0 });
    const h = [];
    this.streams = h;
    const p = await Promise.all(St.map(async (m) => {
      const k = await this.fetchImpl(i[m], { signal: d.signal });
      if (!k.ok) throw new Error(`${m}: HTTP ${k.status}`);
      const S = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(S) || S <= 0) {
        const T = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: T.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [m, { bytes: T, layout: _a(T) }];
      }
      const v = new Bk(S, this.now);
      h.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: m, bytes: S, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const y = Math.min(S, zk(v.bytes.subarray(0, v.received)) ?? S);
      await v.waitForBytes(y), this.record("ensitavut", { track: m, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let x = Dk(v.bytes.subarray(0, Math.max(y, v.received)), S);
      if (x || (this.record("virta-ei-ennustetta", { track: m }), await v.waitForBytes(S), x = _a(v.bytes)), v.useLayout(x), v.error) throw v.error;
      return [m, { bytes: v.bytes, layout: x, ready: (T) => v.waitForBytes(T), has: (T) => v.has(T) }];
    }));
    return Object.fromEntries(p);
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
    const i = this.streams.length === St.length;
    return {
      received: this.streams.reduce((l, u) => l + u.received, 0),
      total: i ? this.streams.reduce((l, u) => l + u.total, 0) : null,
      complete: this.streams.every((l) => l.done) && (i || this.data !== null)
    };
  }
  /** Ladattu osuus (0…1) virtalatauksessa; 1, kun kaikki on ladattu tai virtaa ei käytetä. */
  get downloadProgress() {
    if (!this.streams.length) return this.data ? 1 : 0;
    const i = this.streams.reduce((l, u) => l + u.total, 0);
    return this.streams.reduce((l, u) => l + u.received, 0) / i;
  }
  /**
   * Mittaa kerran, miten selaimen dekooderi kohdistaa raakakehysten purun aikajanaan (Apple 0, Chromiumin FFmpeg 529
   * näytettä). Kokeillaan ikkunoita ja raitoja, kunnes löytyy ääntä ja bittitarkka vastaavuus. Jos ei löydy, lataus
   * päättyy hallittuun virheeseen eikä viivettä arvata (väärä arvo siirtäisi koko kappaleen).
   */
  async calibrate(i, l) {
    const u = this.decoder(), d = [], h = [];
    for (const p of St) {
      const m = i[p].layout.frameOffsets.length, k = Ik.filter(([, S]) => m > S + 2);
      if (!k.length && m >= 16) {
        const S = Math.max(4, Math.floor(m / 3));
        k.push([S, Math.min(m - 2, S + 60)]);
      }
      for (const [S, v] of k) h.push([p, S, v]);
    }
    h.sort((p, m) => p[2] - m[2]);
    for (const [p, m, k] of h) {
      const { bytes: S, layout: v } = i[p];
      if (await i[p].ready?.(v.frameOffsets[k]), !l()) return;
      const y = await u.decodeAudioData($o(S, v, { firstFrame: m, endFrame: k }).buffer);
      if (!l()) return;
      if (!jf(y.getChannelData(0))) {
        d.push(`${p}@${m}: hiljainen`);
        continue;
      }
      const x = await u.decodeAudioData(S.slice(0, v.frameOffsets[k]).buffer);
      if (!l()) return;
      const T = Fk(x.getChannelData(0), y.getChannelData(0), v, m);
      if (T !== null) {
        this.decoderDelay = T, this.record("kalibroitu", { track: p, kehys: m, dekooderiviive: T });
        return;
      }
      d.push(`${p}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: d }), new Mh("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / Sf(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(Uk * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), l = i.find((u) => !u.ready || u.gen !== this.gen);
    if (l) return l;
    if (i.length && this.slots.length >= Th) return i.reduce((u, d) => u.used <= d.used ? u : d);
    if (this.slots.length < Th) {
      const u = {};
      for (const h of St) u[h] = this.context.createBuffer(this.channels, this.segmentLength, this.rate);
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
    const l = this.gen, u = this.slots.find((S) => S.ready && S.gen === l && i >= S.start && i < S.start + S.length);
    if (u)
      return u.used = ++this.useCounter, Promise.resolve(u);
    const d = this.pending.find((S) => S.gen === l && i >= S.start && i < S.start + S.length);
    if (d) return d.promise;
    const h = this.data, p = this.freeSlot();
    if (!p || !h) return Promise.resolve(null);
    const m = Math.min(this.segmentLength, this.length - i), k = { gen: l, start: i, length: m, promise: Promise.resolve(null) };
    return k.promise = this.fill(p, h, l, i, m).finally(() => {
      this.pending = this.pending.filter((S) => S !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, l, u, d, h) {
    Object.assign(i, { gen: u, start: d, length: h, ready: !1, filling: !0 });
    const p = this.now();
    try {
      const m = this.decoder(), S = St.map((y) => Oo(l[y].layout, d, h, this.decoderDelay ?? 0)).map((y, x) => bh(l[St[x]].layout, y.endFrame));
      if (St.some((y, x) => l[y].has && !l[y].has(S[x]))) {
        this.session && this.setWaiting(!0);
        try {
          await Promise.all(St.map((y, x) => l[y].ready?.(S[x])));
        } catch (y) {
          if (u !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw y;
        }
        this.session && this.setWaiting(!1);
      }
      const v = await Promise.all(St.map(async (y) => {
        const { bytes: x, layout: T } = l[y], _ = Oo(T, d, h, this.decoderDelay ?? 0), E = await m.decodeAudioData($o(x, T, _).buffer);
        return { track: y, buffer: E, plan: _ };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: y, buffer: x, plan: T } of v) {
        const _ = i.buffers[y];
        for (let E = 0; E < _.numberOfChannels; E++) {
          const w = x.getChannelData(Math.min(E, x.numberOfChannels - 1)).subarray(T.skip, T.skip + h);
          _.copyToChannel(w, E, 0), w.length < h && (_.copyToChannel(new Float32Array(h - w.length), E, w.length), this.record("pala-lyhyt", { track: y, start: d, puuttuu: h - w.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: d / this.rate, length: h / this.rate, kesto: Math.round(this.now() - p) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Ajastaa paloja, kunnes ääntä on LOOKAHEAD_SECONDS valmiina. Vain yksi kierros kerrallaan. */
  async pump() {
    if (this.pumping) {
      this.pumpQueued = !0;
      return;
    }
    const i = this.session;
    if (i) {
      this.pumping = !0;
      try {
        for (; !i.ending; ) {
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= Hk) return;
          let l = i.nextTimeline;
          if (l >= this.length) {
            if (!this.looping) {
              i.ending = !0, this.obtain(0).catch(() => this.record("alku-esipurku-virhe"));
              return;
            }
            l = 0;
          }
          const u = await this.obtain(l);
          if (this.session !== i) return;
          if (!u) {
            this.record("allas-taynna");
            return;
          }
          if (l === 0 && i.nextTimeline >= this.length && !this.looping) {
            i.ending = !0;
            return;
          }
          this.schedule(i, u, l);
        }
      } catch (l) {
        this.session === i && this.fail(l);
      } finally {
        this.pumping = !1, this.pumpQueued && (this.pumpQueued = !1, this.pump());
      }
    }
  }
  schedule(i, l, u) {
    const d = this.context.sampleRate, h = u - l.start, p = l.length - h, m = Math.ceil((this.context.currentTime + Pk) * d);
    let k = i.nextFrame ?? m;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * d) + Wk && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * d - i.nextFrame) / d * 1e3) }), k = m);
    const S = k / d, v = Math.round(p * d / this.rate), y = St.map((T) => {
      const _ = this.context.createBufferSource();
      return _.buffer = l.buffers[T], _.connect(this.inputs[T]), _.start(S, h / this.rate), _.stop((k + v) / d), _;
    }), x = { slot: l, frame: k, timelineStart: u, length: p, sources: y, done: !1 };
    l.users++, y[0].onended = () => this.finished(i, x), i.items.push(x), i.items.length === 1 ? this.record("soitto", { when: S, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: S, offset: u / this.rate, pituus: p / this.rate }), i.nextFrame = k + v, i.nextTimeline = u + p;
  }
  stopItem(i) {
    if (!i.done) {
      i.done = !0, i.slot.users = Math.max(0, i.slot.users - 1);
      for (const l of i.sources) {
        l.onended = null;
        try {
          l.stop();
        } catch {
        }
        l.disconnect();
      }
    }
  }
  finished(i, l) {
    if (l.done) return;
    l.done = !0, l.slot.users = Math.max(0, l.slot.users - 1);
    for (const d of l.sources)
      d.onended = null, d.disconnect();
    if (this.session !== i) return;
    const u = i.items.indexOf(l);
    if (u > 0 && i.items.splice(0, u), i.ending && i.items[i.items.length - 1] === l) {
      this.stopSession(), this.offset = this.duration, this.record("loppu"), this.onEnded?.();
      return;
    }
    this.pump();
  }
  stopSession() {
    const i = this.session;
    this.session = null, this.setWaiting(!1), this.timer !== null && (this.clearIntervalImpl(this.timer), this.timer = null);
    for (const l of i?.items ?? []) this.stopItem(l);
  }
  fail(i) {
    this.stopSession(), this.error = i instanceof Error ? i.message : String(i), this.record("virhe", { message: this.error }), this.setState("virhe"), this.onError?.(this.error);
  }
}
const Qk = 250, Jk = 1e3, wf = 0.5, Xk = 2e3;
class Zk {
  samples = [];
  /** contextSeconds = AudioContext.currentTime, wallMs = performance.now(). */
  sample(i, l) {
    const u = this.samples[this.samples.length - 1];
    u && l <= u.wall || (this.samples.push({ context: i, wall: l }), this.samples.length > 32 && this.samples.shift());
  }
  /** Nollaa näytteet (sivu piiloon tai näkyviin, uusi konteksti, palautus): piilossa kello saa pysähtyä. */
  reset() {
    this.samples = [];
  }
  /**
   * Uusinta näytettä verrataan uusimpaan vähintään minWindowMs vanhempaan näytteeseen.
   * 'unknown', jos vertailukohtaa ei ole.
   */
  status(i = Qk) {
    const l = this.samples[this.samples.length - 1];
    if (!l) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const d = this.samples[u], h = l.wall - d.wall;
      if (h < i) continue;
      return (l.context - d.context) * 1e3 < wf * h ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function Ph(r, i, l) {
  return new Promise((u, d) => {
    const h = setTimeout(() => d(new Error(`${l}: aikaraja ${i} ms`)), i);
    r.then((p) => {
      clearTimeout(h), u(p);
    }, (p) => {
      clearTimeout(h), d(p);
    });
  });
}
async function qk(r, i = Xk) {
  try {
    return r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof r.suspend == "function" && r.state === "running" && await Ph(r.suspend(), i, "suspend"), r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await Ph(r.resume(), i, "resume"), r.state !== "running" ? { ok: !1, reason: `tila ${r.state}` } : { ok: !0 }));
  } catch (l) {
    const u = l instanceof DOMException || l instanceof Error ? l.name : "", d = l instanceof Error ? l.message : String(l);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${d}` : d };
  }
}
async function ey(r, {
  ms: i = 300,
  now: l = () => performance.now(),
  wait: u = (d) => new Promise((h) => setTimeout(h, d))
} = {}) {
  const d = r(), h = l();
  await u(i);
  const p = (r() - d) * 1e3, m = l() - h;
  return p >= wf * Math.max(i, m);
}
const ty = 2e3, Fo = { visible: !1, text: "", percent: null, announce: "" };
function ny(r) {
  return r.complete ? 100 : r.total ? Math.min(99, Math.floor(r.received / r.total * 100)) : null;
}
class iy {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, l, u) {
    if (!i || l === "tyhja" || l === "virhe")
      return this.reset(), Fo;
    if (!i.complete) {
      this.doneUntil = 0;
      const d = ny(i);
      if (d === null && l === "ladataan") return Fo;
      this.sawIncomplete = !0;
      const h = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, d === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: h } : { visible: !0, text: `Ladattu ${d} %`, percent: d, announce: h };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + ty, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : Fo;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const ry = { visible: !1, text: "", percent: null, announce: "" }, sy = 1e3;
function ay({ read: r, state: i }) {
  const l = b.useRef(new iy()), [u, d] = b.useState(ry), h = b.useRef(r);
  h.current = r, b.useEffect(() => {
    const m = setInterval(() => {
      const k = h.current(), S = l.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      d((v) => v.visible === S.visible && v.text === S.text && v.percent === S.percent && (S.announce === "" || v.announce === S.announce) && (S.visible || v.announce === "") ? v : { ...S, announce: S.visible ? S.announce || v.announce : "" });
    }, sy);
    return () => clearInterval(m);
  }, []);
  const p = i === "ladataan" || i === "puretaan";
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    p && !(u.visible && u.percent !== null) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: i === "ladataan" ? "Ladataan kappaleen raitoja…" : "Valmistellaan raitoja soittoa varten…" }),
    u.visible && /* @__PURE__ */ a.jsxs("div", { className: "song-load", children: [
      /* @__PURE__ */ a.jsx("span", { id: "song-load-label", children: u.text }),
      u.percent !== null && /* @__PURE__ */ a.jsx("progress", { max: 100, value: u.percent, "aria-labelledby": "song-load-label" })
    ] }),
    /* @__PURE__ */ a.jsx("span", { className: "sr-only", role: "status", children: u.announce })
  ] });
}
const ly = b.memo(ay, (r, i) => r.state === i.state), uu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), oy = uu.get("soitin") === "vanha", cn = !oy, Ef = cn && typeof navigator < "u" && navigator.webdriver === !0, uy = Ef && uu.get("naytetaajuus") === "44100" ? 44100 : 48e3, cy = cn && uu.get("lataus") !== "koko";
function dy() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const hy = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let Nf = null;
function fy() {
  return pk(new URLSearchParams(location.search).get("kappale")) ?? Nf ?? mk;
}
function my(r) {
  Nf = r;
  const i = new URL(location.href);
  kf(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", vk(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const py = {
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
}, Ah = 1e-3;
function Lh(r, i) {
  try {
    r.currentTime = i;
  } catch {
  }
}
function Rh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function vy({ onBack: r }) {
  const i = b.useRef(null), l = b.useRef(null), u = b.useRef(null), d = b.useRef(0), h = b.useRef(new sf()), p = b.useRef(null), m = b.useRef(null), k = b.useRef(0), S = b.useRef(new Zk()), v = b.useRef(!1), y = b.useRef(!1), x = b.useRef(!1), [T, _] = b.useState(""), [E, w] = b.useState(!1), [V, P] = b.useState("tyhja"), [U, K] = b.useState(!1), [D, B] = b.useState(fy), L = py[D], [$, ie] = b.useState(!1), [Z, Te] = b.useState(!0), [Me, ee] = b.useState(!0), [oe, G] = b.useState(!1), [ce, ue] = b.useState(!1), [Q, le] = b.useState(!1), [q, C] = b.useState(av), [j] = b.useState(() => xv()), ne = b.useRef(null), [me, _e] = b.useState(""), [H, z] = b.useState(0), [J, X] = b.useState(0), [xe, pe] = b.useState("");
  function ke(I = !1, ae, ye) {
    const se = i.current;
    if (se)
      for (const Re of [l.current, u.current])
        Re && (!ae || Re === ae) && h.current.align(se, Re, I, void 0, ye);
  }
  function Ne() {
    return [
      ["backing", i.current, !0],
      ["guitar", l.current, Z],
      ["vocals", u.current, Me]
    ];
  }
  function je(I = q, ae) {
    if (cn) {
      const ye = m.current?.player;
      if (ye) for (const [se, , Re] of Ne()) ye.setLevel(se, No(se, I, ae?.[se] ?? Re));
      return;
    }
    for (const [ye, se, Re] of Ne()) {
      if (!se) continue;
      const de = No(ye, I, ae?.[ye] ?? Re);
      if (j === "webaudio" && ne.current?.routed(se))
        ne.current.setLevel(se, de);
      else
        try {
          se.volume = No(ye, I);
        } catch {
        }
    }
  }
  function $e(I) {
    C(I), lv(I), je(I);
  }
  function be() {
    if (cn) {
      const I = m.current?.player;
      I?.playing && z(I.pause());
    }
    d.current++, i.current?.pause(), l.current?.pause(), u.current?.pause(), ie(!1);
  }
  function Ke(I) {
    if (I !== D) {
      cn && (k.current++, m.current?.player.release()), p.current = null, be();
      for (const ae of [i.current, l.current, u.current])
        if (ae)
          try {
            ae.currentTime = 0;
          } catch {
          }
      z(0), X(0), pe(""), B(I), my(I);
    }
  }
  function qe(I) {
    if (cn) {
      const se = m.current?.player, Re = Math.max(0, Math.min(I, J > 0 ? J : I));
      z(Re), se?.state === "valmis" ? se.seek(Re) : p.current = Re;
      return;
    }
    const ae = i.current;
    if (!ae || !Number.isFinite(I)) return;
    const ye = Math.max(0, Math.min(I, Number.isFinite(ae.duration) ? ae.duration : I));
    p.current = ye, z(ye), Lh(ae, ye);
  }
  function He(I) {
    const ae = p.current;
    if (ae === null || I !== i.current || I.seeking) return;
    const ye = Number.isFinite(I.duration) ? Math.min(ae, I.duration) : ae;
    if (ye !== ae && (p.current = ye, z(ye)), Math.abs(I.currentTime - ye) < Ah) return;
    const se = I.seekable;
    for (let Re = 0; Re < se.length; Re++)
      if (se.start(Re) <= ye && ye <= se.end(Re)) {
        Lh(I, ye);
        return;
      }
  }
  function tt(I) {
    if (I !== i.current) return;
    const ae = p.current;
    if (ae === null)
      z(I.currentTime);
    else if (I.readyState >= 1 && !I.seeking && Math.abs(I.currentTime - ae) < Ah) {
      p.current = null, ke(!0);
      return;
    }
    I.paused || ke();
  }
  function rt() {
    if (m.current) return m.current;
    try {
      const I = Lk({ sampleRate: uy }), ae = new Io(I, { progressive: cy });
      return ae.onStateChange = P, ae.onWaitingChange = K, ae.onError = (ye) => {
        ie(!1), z(ae.position()), pe(`Toisto keskeytyi (${ye}). Paina Soita uudelleen.`);
      }, ae.onEnded = () => {
        ie(!1), z(ae.duration);
      }, I.onstatechange = () => {
        I.state === "interrupted" && (x.current = !0), I.state !== "running" && ae.playing && (z(ae.pause()), ie(!1));
      }, S.current.reset(), v.current = !1, m.current = { context: I, player: ae }, x.current = !1, je(), ae.setLoop(oe), Ef && (window.__kappaleD1 = { context: I, player: ae }), m.current;
    } catch (I) {
      return pe("Web Audio ei ole käytettävissä tässä selaimessa. " + (I instanceof Error ? I.message : "")), w(!0), null;
    }
  }
  function mt() {
    k.current++;
    const I = m.current;
    m.current = null, I && (I.context.onstatechange = null, I.player.dispose(), I.context.close().catch(() => {
    })), S.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function Xe(I, ae) {
    y.current = !0, _("Palautetaan ääntä…");
    try {
      const ye = await qk(I), se = ye.ok && await ey(() => I.currentTime);
      if (ae !== k.current) return !1;
      if (S.current.reset(), se)
        return v.current = !1, !0;
      if (ye.reason?.startsWith("NotAllowedError"))
        return pe("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const Re = m.current?.player.position() ?? 0;
      return mt(), p.current = Re, z(Re), P("tyhja"), pe("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      y.current = !1, _("");
    }
  }
  function De() {
    const I = m.current?.player, ae = p.current ?? (I?.state === "valmis" ? I.position() : H);
    mt(), p.current = ae > 0 ? ae : null, z(ae), P("tyhja");
  }
  async function et() {
    if (y.current) return;
    _(""), x.current && m.current && !$ && De();
    const I = rt();
    if (!I) return;
    const { context: ae, player: ye } = I;
    if ($) {
      z(ye.pause()), ie(!1);
      return;
    }
    if (ye.state === "ladataan" || ye.state === "puretaan") {
      k.current++, ye.cancel();
      return;
    }
    const se = ae.state === "running" ? Promise.resolve() : ae.resume().catch(() => {
    });
    pe(""), w(!1);
    const Re = ++k.current;
    if (ye.state !== "valmis") {
      const he = await ye.load({ backing: L.backing, guitar: L.guitar, vocals: L.vocals });
      if (Re !== k.current) return;
      if (he === "virhe") {
        const Le = ye instanceof Io ? ye.errorKind : "lataus", ze = Le === "kalibrointi" || Le === "naytetaajuus";
        pe(ze ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ye.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), w(ze);
        return;
      }
      if (he !== "valmis") return;
      X(ye.duration);
    }
    if (await se, Re !== k.current) return;
    if (x.current) {
      _("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (ae.state !== "running") {
      pe(`Ääni ei käynnistynyt (Web Audio: ${ae.state}). Paina Soita uudelleen.`);
      return;
    }
    if ((v.current || S.current.status() === "stalled") && (!await Xe(ae, Re) || Re !== k.current))
      return;
    p.current !== null && (ye.seek(p.current), p.current = null);
    let de = ye.position();
    if (de >= ye.duration - 0.05 && (de = 0), !ye.play(de)) {
      pe("Toisto epäonnistui. Paina Soita uudelleen.");
      return;
    }
    z(de), ie(!0);
  }
  async function vt() {
    if (cn) {
      await et();
      return;
    }
    const I = i.current, ae = l.current, ye = u.current;
    if (!I || !ae || !ye) return;
    if ($) {
      be();
      return;
    }
    pe("");
    const se = p.current ?? I.currentTime;
    if (Number.isFinite(I.duration) && se >= I.duration - 0.05 && qe(0), He(I), j === "webaudio") {
      const he = ne.current ??= new wv(), Le = he.unlock() && [I, ae, ye].map((ze) => he.route(ze)).every(Boolean);
      _e(Le ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + he.lastError);
    }
    je(), ae.muted = !Z, ye.muted = !Me, ke(!0, void 0, uv);
    const Re = ++d.current;
    Z || ae.pause(), Me || ye.pause();
    const de = [I, ...Z ? [ae] : [], ...Me ? [ye] : []];
    if (!rf(de)) {
      dv(de);
      const he = await hv(de, cv, () => Re !== d.current);
      if (he === "ohitettu" || Re !== d.current) return;
      if (he === "virhe") {
        be(), pe("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (h.current.hold(performance.now() + th), await Promise.all(de.map((he) => he.play())), Re !== d.current) return;
      if (h.current.hold(performance.now() + th), ke(), ie(!0), j === "webaudio" && ne.current?.routed(I)) {
        const he = ne.current;
        setTimeout(() => {
          Re === d.current && he.state !== "running" && pe(`Ääni ei käynnistynyt (Web Audio: ${he.state}). Pysäytä ja soita uudelleen.${he.lastError ? " " + he.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (Re !== d.current) return;
      be(), pe("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function It(I, ae, ye) {
    if (!I) return;
    if (I.muted = !ae, !ae) {
      I.pause();
      return;
    }
    !i.current || !$ || (ke(!0, I), I.play().catch(() => pe(ye + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function At(I) {
    Te(I), je(q, { guitar: I }), It(l.current, I, "Kitararaita");
  }
  function Kt(I) {
    ee(I), je(q, { vocals: I }), It(u.current, I, "Lauluraita");
  }
  return b.useEffect(() => {
    const I = () => {
      document.hidden && be();
    };
    return document.addEventListener("visibilitychange", I), () => {
      document.removeEventListener("visibilitychange", I), d.current++, i.current?.pause(), l.current?.pause(), u.current?.pause(), ne.current?.close(), mt();
    };
  }, []), b.useEffect(() => {
    if (!cn) return;
    const I = S.current, ae = () => {
      I.reset(), document.hidden && m.current && (x.current = !0);
    };
    document.addEventListener("visibilitychange", ae);
    const ye = hy(), se = () => {
      ye?.state === "interrupted" && m.current && (x.current = !0);
    };
    ye?.addEventListener?.("statechange", se);
    const Re = setInterval(() => {
      const de = m.current;
      if (!de || document.hidden || de.context.state !== "running" || y.current) {
        I.reset();
        return;
      }
      I.sample(de.context.currentTime, performance.now()), !(!de.player.playing || I.status(Jk) !== "stalled") && (v.current = !0, z(de.player.pause()), ie(!1), pe("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(Re), document.removeEventListener("visibilitychange", ae), ye?.removeEventListener?.("statechange", se);
    };
  }, []), b.useEffect(() => {
    je();
  }, [D]), b.useEffect(() => {
    m.current?.player.setLoop(oe);
  }, [oe]), b.useEffect(() => {
    if (!cn || !$) return;
    let I = 0, ae = "", ye = 0;
    const se = () => {
      const Re = m.current?.player;
      if (Re?.playing) {
        const de = Re.audiblePosition(), he = ou(de, D), Le = `${he.sectionIndex}:${he.barIndex}:${he.beat}`, ze = performance.now();
        (Le !== ae || ze - ye > 250) && (ae = Le, ye = ze, z(de));
      }
      I = requestAnimationFrame(se);
    };
    return I = requestAnimationFrame(se), () => cancelAnimationFrame(I);
  }, [$, D]), /* @__PURE__ */ a.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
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
          value: D,
          onChange: (I) => Ke(I.target.value),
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
          L.label,
          " · ",
          L.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          vt();
        }, children: $ ? "■ Tauko" : V === "ladataan" || V === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: J > 0 ? J : 1,
            step: 0.1,
            value: Math.min(H, J > 0 ? J : 1),
            disabled: J <= 0,
            onChange: (I) => qe(Number(I.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          Rh(H),
          " / ",
          Rh(J)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: Z,
              onChange: (I) => At(I.target.checked)
            }
          ),
          " Kitara kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: Me,
              onChange: (I) => Kt(I.target.checked)
            }
          ),
          " Laulu kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: oe,
              onChange: (I) => G(I.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": j, children: [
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
              onChange: (I) => $e(Number(I.target.value))
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-hidden": "true", children: [
            q,
            " %"
          ] })
        ] })
      ] }),
      me && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: me }),
      /* @__PURE__ */ a.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ a.jsxs("a", { href: L.download, download: L.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ a.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ a.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          L.label,
          ", koko kappale · ",
          L.downloadSize
        ] })
      ] }),
      xe && /* @__PURE__ */ a.jsxs("p", { className: "backing-error", role: "alert", children: [
        xe,
        E && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          " ",
          /* @__PURE__ */ a.jsx("a", { href: dy(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      T && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: T }),
      cn && U && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(ly, { state: V, read: () => {
        const I = m.current?.player;
        return I instanceof Io ? { status: I.downloadStatus, state: I.state } : null;
      } }),
      !cn && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: i,
            src: L.backing,
            preload: "metadata",
            loop: oe,
            onLoadedMetadata: (I) => {
              I.currentTarget === i.current && (X(I.currentTarget.duration), He(I.currentTarget));
            },
            onProgress: (I) => He(I.currentTarget),
            onCanPlay: (I) => He(I.currentTarget),
            onTimeUpdate: (I) => tt(I.currentTarget),
            onEnded: (I) => {
              I.currentTarget !== i.current || I.currentTarget.loop || (p.current = null, l.current?.pause(), u.current?.pause(), ie(!1), z(I.currentTarget.duration));
            },
            onPause: (I) => {
              I.currentTarget === i.current && ie(!1);
            },
            onError: () => pe(L.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          D + "-backing"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: l,
            src: L.guitar,
            preload: "metadata",
            muted: !Z,
            loop: oe,
            onLoadedMetadata: () => {
              i.current?.paused && ke(!0);
            },
            onError: () => pe(L.label + ": kitararaita puuttuu tai ei lataudu.")
          },
          D + "-guitar"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: u,
            src: L.vocals,
            preload: "metadata",
            muted: !Me,
            loop: oe,
            onLoadedMetadata: () => {
              i.current?.paused && ke(!0);
            },
            onError: () => pe(L.label + ": lauluraita puuttuu tai ei lataudu.")
          },
          D + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: ce, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), ue((ae) => !ae);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(Ck, { version: D, position: H, loop: oe, onSeek: qe })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), le((ae) => !ae);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(bk, { open: Q })
    ] })
  ] });
}
const Zo = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, ba = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), Cf = (r) => {
  const i = Math.round(r);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, qo = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function ky(r, i, l, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${qo(l)}. Vaihda laite Mikrofonin asetuksista.`,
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
function Tf({ frame: r, threshold: i }) {
  const l = r?.rms ?? 0, u = dr(l), d = (r?.peak ?? 0) >= 0.98 ? "clip" : l >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${d}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${ba(Math.max(-60, u), 0)} desibeliä${l >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${ah(l) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${ah(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function yy({ mic: r, frame: i, heard: l, s: u, now: d }) {
  const h = uf(r.phase, i), p = l && d - l.at < 1500 ? l : null, m = h === "pitch" || h === "untuned" || p ? p ? `Kuulen: ${Ie(p.midi, u.flats, !0)} · ${Cf(p.cents)} senttiä${p.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : h === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : h === "silent" ? "Kuuntelen… soita sävel" : Zo[h];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${h}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ a.jsx(Tf, { frame: i, threshold: u.minRms })
  ] });
}
function gy({ mic: r, frame: i, heard: l, accepted: u, now: d, s: h, change: p, devices: m, locked: k, calibrating: S, calibration: v, onTest: y, onStop: x, onCalibrate: T }) {
  const _ = b.useId(), E = uf(r.phase, i), w = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", V = r.phase === "on", P = l && d - l.at < 1500 ? l : null, U = P && (E === "pitch" || E === "untuned"), K = V && (i?.peak ?? 0) >= 0.98, D = r.phase === "error" ? [] : ky(E, h, r.info, K), B = !h.device || m.some(($) => $.deviceId === h.device), L = ($, ie) => p({ ...h, [$]: ie });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${_}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${_}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: h.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${E}`, "data-testid": "mic-state", "data-reading": E, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : Zo[E],
      E === "pitch" && P ? ` ${Ie(P.midi, h.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${qo(r.info)}.` : r.phase === "error" ? r.error : Zo[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    V && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          qo(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(Tf, { frame: i, threshold: h.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            ba(Math.max(-60, dr(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: P ? Ie(P.midi, h.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: P ? `${ba(P.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: P ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          Cf(P.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${P.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, P.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: P ? `${Math.round(P.clarity * 100)} %` : i?.clarity !== void 0 && E === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(h.clarity * 100)} %` : "–" })
      ] })
    ] }),
    V && u && d - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Ie(u.midi, h.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    D.length > 0 && V && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: D.map(($) => /* @__PURE__ */ a.jsx("li", { children: $ }, $)) }),
    r.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      w ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: x, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: h.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: y, children: "Testaa mikrofoni" }),
      w && V && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: S, onClick: T, children: S ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && r.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${_}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${_}-device`, value: h.device, onChange: ($) => L("device", $.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !B && /* @__PURE__ */ a.jsx("option", { value: h.device, children: "Aiemmin valittu laite" }),
              m.map(($, ie) => /* @__PURE__ */ a.jsx("option", { value: $.deviceId, children: $.label || `Äänitulo ${ie + 1}` }, $.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-rms`, children: [
              "Äänikynnys · ",
              ba(dr(h.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: h.minRms, onChange: ($) => L("minRms", Number($.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(h.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: h.clarity, onChange: ($) => L("clarity", Number($.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-stability`, children: [
              "Vakaa sävel vähintään · ",
              h.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-stability`, type: "range", min: "120", max: "800", step: "20", value: h.stability, onChange: ($) => L("stability", Number($.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-cents`, children: [
              "Vireen toleranssi · ±",
              h.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-cents`, type: "range", min: "10", max: "45", step: "1", value: h.cents, onChange: ($) => L("cents", Number($.target.value)) })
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
const xy = (r) => r.mode === "scale" ? Ue.scaleNotes(Ue.SCALES[r.scale]) : _i[r.mode === "caged" ? "maj" : r.chord].tones, Oh = (r, i) => xy(r).find(([l]) => l === i)?.[1], Mf = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", jy = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function Sy(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function wy(r, i, l, u, d) {
  return i.choices === "degree" ? `Oikein! ${is(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : Mf(r) ? `Oikein! ${i.degree}. aste on ${is(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${Ie(i.reference, r.flats, !0)} → ${i.name} on ${rs[i.interval]} ${jy(i)}.` : r.mode === "notes" ? l === "board" && d ? `Oikein! ${Ie(d.midi, r.flats)} on ${Fh[d.string]}: ${bi(d.fret)}.` : `Oikein! Soitit sävelen ${Ie(u, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Ey(r, i, l, u, d) {
  if (l === "note") return `Ei ${Ie(u, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (l === "degree") return `Ei ${Oh(r, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!d) return "Vastaus ei osunut. Yritä uudelleen.";
  const h = Ye(d.midi) === Ye(i.midi);
  if (r.mode === "notes")
    return d.string !== i.position.string ? `Tuo on ${nn[d.string]}-kieli. Etsi sävel ${nu[i.position.string]}.` : h ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${Ie(d.midi, r.flats)}. Etsi ${i.name}.`;
  if (Mf(r)) {
    const p = Ye(d.midi - r.root), m = Oh(r, p), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? h && i.check === "pitch" && d.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : h ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${is(r.root, p, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${Ie(d.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return h ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Ie(d.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Ny(r, i, l) {
  const u = Ie(l, r.flats, !0);
  return Ye(l) === Ye(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function _f(r, i = !1) {
  const l = r.split(":"), u = (p) => Number(l[p]), d = (...p) => p.every((m) => Number.isInteger(u(m))), h = (p, m) => nn[p] ? `${nn[p]}-kieli, ${bi(m)}` : null;
  switch (l[0]) {
    case "notes":
      return d(1, 2) ? h(u(1), u(2)) : null;
    case "ear-note":
      return d(1) ? `Kuultu sävel ${Ie(u(1), i)}${l[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return l.length === 2 && d(1) ? `Kuule ja toista: ${Ie(u(1), i, !0)}` : d(1, 2) && h(u(1), u(2)) ? `Kuule ja toista: ${h(u(1), u(2))}` : null;
    case "interval":
      return d(1) && rs[u(1)] ? `${rs[u(1)]} ${l[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const p = l[2];
      if (!d(1, 3) || !_i[p]) return null;
      const m = _i[p].tones.find(([k]) => k === u(3))?.[1];
      return m ? `${Dh(u(1), p)}: ${m}. aste${l[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const p = Ue.SCALES[l[2]];
      if (!d(1) || !p) return null;
      const m = `${di(u(1))}-${p.name}`;
      if (l.length === 5 && d(3)) {
        const k = Ue.scaleNotes(p).find(([S]) => S === u(3))?.[1];
        return k ? `${m}: ${k}. aste${l[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return d(3, 4) && h(u(3), u(4)) ? `${m}: ${h(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!d(1) || !"CAGED".includes(l[2] ?? "?")) return null;
      const p = `${di(u(1))}-duuri, ${l[2]}-muoto`;
      if (l.length === 4 && d(3)) {
        const m = _i.maj.tones.find(([k]) => k === u(3))?.[1];
        return m ? `${p}: ${m}. aste` : null;
      }
      return d(3, 4) && h(u(3), u(4)) ? `${p}: ${h(u(3), u(4))}` : null;
    }
    default:
      return null;
  }
}
function $h(r) {
  return Object.entries(r).flatMap(([i, l]) => {
    const [u, d, h, ...p] = i.split(":");
    return !p.length || !["solo", "guided"].includes(h) ? [] : [{ key: i, input: u, check: d, guided: h === "guided", item: p.join(":"), mode: p[0], stat: l }];
  });
}
const eu = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Cy = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Ty(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${ar(r.mode)}${r.hints ? ` · ${Oa[r.hints].title}` : ""} · ${i} · keskimäärin ${eu(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function My({ store: r, s: i, locked: l, changed: u }) {
  const [d, h] = b.useState(""), p = b.useRef(null), { recent: m, sessions: k, stats: S } = r.data, v = Pi(i), y = Bh(i), x = [...new Set(m.map((P) => P.mode))].map((P) => {
    const U = m.filter((K) => K.mode === P);
    return { mode: P, ...Vo(U), last: Math.max(...U.map((K) => K.at)) };
  }).sort((P, U) => U.last - P.last), T = $h(S).filter((P) => !P.guided && P.mode === i.mode && P.input === v && P.check === y && P.stat.attempts >= 3).map((P) => ({ ...P, score: iu(P.stat), text: _f(P.item, i.flats) })).filter((P) => P.text && P.score < 0.8).sort((P, U) => P.score - U.score).slice(0, 5), _ = $h(S).reduce((P, U) => P + U.stat.attempts, 0);
  function E() {
    const P = new Blob([JSON.stringify(r.data, null, 2)], { type: "application/json" }), U = URL.createObjectURL(P), K = document.createElement("a");
    K.href = U, K.download = "musiikin-kartta-harjoittelu.json", K.click(), setTimeout(() => URL.revokeObjectURL(U), 1e3);
  }
  async function w(P) {
    if (P)
      try {
        const U = await P.text();
        if (_ && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        r.restore(U), h("Varmuuskopio palautettu."), u();
      } catch {
        h("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        p.current && (p.current.value = "");
      }
  }
  function V() {
    window.confirm("Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät. Tätä ei voi perua.") && (r.clearProgress(), h("Harjoitustulokset poistettu."), u());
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
        /* @__PURE__ */ a.jsx("tbody", { children: x.map((P) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: ar(P.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: P.count }),
          /* @__PURE__ */ a.jsx("td", { children: P.solo ? `${P.soloFirst}/${P.solo} · ${Math.round(P.soloFirst / P.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: P.guided }),
          /* @__PURE__ */ a.jsx("td", { children: eu(P.ms / P.count) })
        ] }, P.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    T.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        ar(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: T.map((P) => /* @__PURE__ */ a.jsxs("li", { children: [
        P.text,
        " · viime aikoina ",
        Math.round(ss(P.stat) * 100),
        " % heti oikein · ",
        eu(as(P.stat))
      ] }, P.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: _ ? `Harjoituksessa ${ar(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Cy[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(Up, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: S, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      k.length ? /* @__PURE__ */ a.jsx("ul", { children: k.slice(-10).reverse().map((P) => /* @__PURE__ */ a.jsx("li", { children: Ty(P) }, P.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Tulokset ovat vain tämän selaimen muistissa. Lataa varmuuskopio, jos haluat siirtää ne toiseen selaimeen tai säilyttää ne selaintietojen tyhjennyksen yli." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: E, children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: l, onClick: () => p.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: p, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (P) => {
          w(P.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: l || !_, onClick: V, children: "Poista harjoitustulokset" })
      ] }),
      d && /* @__PURE__ */ a.jsx("p", { role: "status", children: d })
    ] }),
    r.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: r.warning })
  ] });
}
function _y() {
  try {
    return new Wd(localStorage);
  } catch {
    return new Wd();
  }
}
const Ih = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), by = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Py = [0, 2, 4, 5, 7, 9, 11];
function Ay(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Ly() {
  const [r] = b.useState(_y), [i, l] = b.useState(() => Pp(location.search, r.data.settings)), [, u] = b.useReducer((R) => R + 1, 0), d = b.useRef(null), h = b.useRef(new Uv()), p = b.useRef(new us()), m = b.useRef(0), k = b.useRef(), S = b.useRef(), v = b.useRef(null), y = b.useRef(0), x = b.useRef(null), T = b.useRef(i);
  T.current = i;
  const [_, E] = b.useState({ phase: "off", purpose: "none" }), w = b.useRef(_), V = (R) => {
    w.current = R, E(R);
  }, [P, U] = b.useState(null), [K, D] = b.useState(null), [B, L] = b.useState(null), [$, ie] = b.useState(0), [Z, Te] = b.useState([]), [Me, ee] = b.useState(!1), [oe, G] = b.useState(!1), [ce, ue] = b.useState(""), [Q, le] = b.useState("info"), [q, C] = b.useState(""), [j, ne] = b.useState(0), [me, _e] = b.useState([]), [H, z] = b.useState([]), [J, X] = b.useState(null), [xe, pe] = b.useState(!1), [ke, Ne] = b.useState(""), [je, $e] = b.useState(""), [be, Ke] = b.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : kf(R.get("kappale")) ? "songs" : tv(R.get("polku"));
  }), [qe, He] = b.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.get("polku") === "otelauta" && R.get("harjoitus") === "savelten-etsinta";
  });
  function tt() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), He(!0);
  }
  function rt() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), He(!1);
  }
  function mt() {
    Ke(null), He(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Xe = () => {
    Mv().then(Te).catch(() => {
    });
  };
  function De() {
    clearTimeout(S.current), v.current = null, pe(!1);
  }
  function et() {
    U(null), D(null), L(null);
  }
  function vt() {
    h.current.stop(), De(), V({ phase: "off", purpose: "none" }), et();
  }
  async function It(R) {
    if (h.current.active && w.current.phase === "on")
      return De(), V({ ...w.current, purpose: R }), h.current.rearm(), !0;
    V({ phase: "requesting", purpose: R }), et();
    try {
      const ve = await h.current.start(T.current.device, {
        ...Ih(T.current),
        onFrame: (Ge) => ae.current.frame(Ge),
        onStableNote: (Ge) => ae.current.stable(Ge)
      }, () => ae.current.lost());
      return ve ? (V({ phase: "on", purpose: R, info: ve }), Xe(), !0) : !1;
    } catch (ve) {
      return V({ phase: "error", purpose: "none", error: Kv(ve) }), !1;
    }
  }
  function At(R) {
    v.current?.push(R.rms);
    const ve = performance.now();
    ve - y.current < 66 || (y.current = ve, U(R), ie(ve), R.midi !== void 0 && R.frequency !== void 0 && D({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: ve }));
  }
  function Kt(R) {
    w.current.purpose === "test" ? L(R) : w.current.purpose === "round" && Ft(R.midi, "mic", void 0, R.heldMs);
  }
  function I() {
    const R = w.current.purpose === "round";
    De(), et(), V({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const ve = d.current;
    R && ve && ["active", "feedback", "paused"].includes(ve.phase) && (he(), G(!1), ve.pause(), C("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const ae = b.useRef({ frame: At, stable: Kt, lost: I });
  ae.current = { frame: At, stable: Kt, lost: I };
  function ye(R) {
    const ve = Pa(R), Ge = ve.device !== T.current.device;
    T.current = ve, l(ve), r.settings(ve), C(""), h.current.active && (Ge && w.current.purpose === "test" ? (vt(), It("test")) : h.current.setOptions(Ih(ve)));
  }
  function se(R) {
    $e(""), d.current = null, He(!1), Ke(R);
  }
  function Re() {
    Ne(""), It("test");
  }
  function de() {
    w.current.phase !== "on" || w.current.purpose !== "test" || (De(), v.current = [], pe(!0), Ne("Mitataan taustakohinaa kolme sekuntia. Älä soita."), S.current = setTimeout(() => {
      const R = v.current ?? [];
      if (De(), R.length < 10) {
        Ne("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: ve, noise: Ge, loud: Xt } = Hv(R);
      ye({ ...T.current, minRms: ve }), Ne(`Taustakohina on ${Math.round(dr(Ge))} dB ja äänikynnys nyt ${Math.round(dr(ve))} dB. ${Xt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function he() {
    m.current++, clearTimeout(k.current), p.current.stop();
  }
  function Le(R, ve) {
    if (!R.results.length) return;
    const Ge = Vo(R.results);
    r.session({
      id: R.id,
      mode: R.settings.mode,
      count: Ge.count,
      first: Ge.first,
      ms: Ge.ms,
      solo: Ge.solo,
      soloFirst: Ge.soloFirst,
      hints: R.settings.hints,
      at: Date.now(),
      complete: ve
    });
  }
  async function ze(R) {
    if (!R.question?.sound.length || R.phase !== "active") return;
    he();
    const ve = m.current;
    R.pause(), h.current.pause(), G(!0), le("info"), ue("Kuuntele…"), u();
    try {
      await p.current.play(R.question.sound);
    } catch {
      ve === m.current && C("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    ve !== m.current || d.current !== R || (R.resume(), h.current.resume(), G(!1), ue(""), u());
  }
  async function ut(R) {
    _e([]), z([]), X(null), C(""), ne(R.hintLevel), h.current.rearm(), le("info"), ue(""), u(), R.question?.sound.length && await ze(R);
  }
  async function dn() {
    const R = T.current, ve = zo(R);
    if (ve) {
      C(ve);
      return;
    }
    he();
    const Ge = m.current;
    if (C(""), Ne(""), $e(""), ja(R)) {
      ee(!0);
      const dt = await It("round");
      if (Ge !== m.current) return;
      if (ee(!1), !dt) {
        C("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else w.current.phase !== "off" && vt();
    const Xt = new ev(R, () => r.data.stats, (dt) => r.record(dt));
    try {
      Xt.start();
    } catch (dt) {
      w.current.purpose === "round" && vt(), C(dt instanceof Error ? dt.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    d.current = Xt, requestAnimationFrame(() => x.current?.scrollIntoView({ block: "start", behavior: "auto" })), await ut(Xt);
  }
  function Ct() {
    he(), ee(!1), vt();
  }
  function Ft(R, ve, Ge, Xt = 0) {
    const dt = d.current, Dt = dt?.question;
    if (!dt || !Dt || dt.phase !== "active") return;
    const kr = dt.answer(R, ve, Ge, Xt);
    if (kr !== "ignored") {
      if (kr === "candidate")
        X(R), le("bad"), ue(Ny(dt.settings, Dt, R));
      else if (kr === "wrong")
        Ge ? _e((Mt) => [...Mt, Ge]) : z((Mt) => [...Mt, R]), le("bad"), ue(Ey(dt.settings, Dt, ve, R, Ge));
      else if (X(null), le("good"), ue(wy(dt.settings, Dt, ve, R, Ge)), Le(dt, !1), dt.settings.advance) {
        const Mt = m.current;
        k.current = setTimeout(() => {
          Mt === m.current && Mn();
        }, ve === "mic" ? 1800 : 1400);
      }
      u();
    }
  }
  async function Mn() {
    const R = d.current;
    if (!(!R || R.phase !== "feedback")) {
      he();
      try {
        R.next();
      } catch (ve) {
        hn(!1), C(ve instanceof Error ? ve.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (R.phase === "done") {
        hn(!0);
        return;
      }
      await ut(R);
    }
  }
  function hn(R = !1) {
    he(), G(!1), ee(!1), (w.current.purpose === "round" || w.current.phase === "requesting") && vt();
    const ve = d.current;
    ve && (ve.stop(), Le(ve, R)), X(null), ne(0), _e([]), z([]), C(""), $e(R ? "complete" : "stopped"), le("info"), ue(""), u();
  }
  function _n() {
    const R = d.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    he(), G(!1), R.pause();
    const ve = w.current.purpose === "round";
    ve && vt(), le("info"), ue(`Harjoitus on tauolla.${ve ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function cs() {
    const R = d.current;
    if (!R || R.phase !== "paused" || oe) return;
    he();
    const ve = m.current;
    if (C(""), ja(R.settings)) {
      ee(!0);
      const Ge = await It("round");
      if (ve !== m.current) return;
      if (ee(!1), !Ge) {
        C("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), le("info"), ue(""), u(), R.phase === "active" && (h.current.rearm(), R.question?.sound.length && await ze(R));
  }
  function mr(R) {
    const ve = d.current;
    !ve || ve.phase !== "active" || (ve.useHint(R), ne(R), u());
  }
  const mi = b.useRef({ hidden: () => {
  }, restored: () => {
  } });
  mi.current = {
    hidden: () => {
      const R = d.current;
      R && ["active", "feedback"].includes(R.phase) || oe ? _n() : w.current.phase !== "off" && w.current.phase !== "error" && (he(), ee(!1), vt());
    },
    restored: () => {
      ee(!1), G(!1), V({ phase: "off", purpose: "none" }), et(), u();
    }
  }, b.useEffect(() => {
    Xe();
    const R = () => Xe();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const ve = () => {
      m.current++, clearTimeout(k.current), clearTimeout(S.current), h.current.stop(), p.current.stop(), Vv(), d.current?.pause();
    }, Ge = () => {
      document.hidden && mi.current.hidden();
    }, Xt = (dt) => {
      dt.persisted && mi.current.restored();
    };
    return document.addEventListener("visibilitychange", Ge), window.addEventListener("pagehide", ve), window.addEventListener("pageshow", Xt), () => {
      ve(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Ge), window.removeEventListener("pagehide", ve), window.removeEventListener("pageshow", Xt);
    };
  }, []);
  const Li = b.useRef(null), pi = `${d.current?.id}:${d.current?.index}:${d.current?.phase}:${oe}`;
  b.useEffect(() => {
    const R = d.current, ve = x.current, Ge = document.activeElement;
    !R || !ve || !(Ge === document.body || ve.contains(Ge)) || (R.phase === "feedback" ? Li.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !oe && (Ge === document.body || Ge === Li.current) && ve.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [pi]);
  const Be = d.current, nt = !!Be && ["active", "paused", "feedback"].includes(Be.phase), st = nt ? Be.settings : i, kt = nt ? Be.question : void 0, Ut = !!kt && !!Be?.answered, fn = nt && Be.phase === "paused" && !oe && !Ut, Bn = nt && Be.phase === "active" && !oe, pr = nt ? null : zo(i), vr = nt || Me, ds = Ai(st), bn = Gp(st), Vn = kt && !Ut ? j : 0, Ri = kt ? qp(st, kt, Ut ? 2 : Vn) : { marks: [], text: "" }, hs = [...new Map([...Ri.marks, ...Ut ? [] : me.map((R) => ({ ...R, label: Ie(R.midi, st.flats), kind: "wrong" }))].map((R) => [Je(R), R])).values()], fs = nt && ja(st), ms = !!kt && !fn && (kt.choices === "position" || hs.length > 0), Tt = Be ? Vo(Be.results) : null, ps = !Be || st.hints !== "fade" ? "" : Be.index <= 3 ? " · vastaus näkyy" : Be.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", vs = Be && !nt ? Be.results.filter((R) => R.errors > 0 || R.hint) : [], [Fa, ct] = Ay(st), Kn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
  return !nt && be === null ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ a.jsx(iv, { onSelect: se })
  ] }) : !nt && be === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ a.jsx(lk, { onBack: mt })
  ] }) : !nt && be === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    jn,
    qe ? /* @__PURE__ */ a.jsx(ok, { onBack: rt }) : /* @__PURE__ */ a.jsx(rv, { onBack: mt, onNotes: tt })
  ] }) : !nt && be === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ a.jsx(dk, { onBack: mt })
  ] }) : !nt && be === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ a.jsx(vy, { onBack: mt })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: Fa, children: [
      "Lue tämän harjoituksen teoria: ",
      ct,
      " →"
    ] }) }),
    be !== "legacy" && /* @__PURE__ */ a.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
        nt && hn(), mt();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ a.jsx("h2", { children: be === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ a.jsx("p", { children: be === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    nt ? /* @__PURE__ */ a.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ a.jsx("strong", { children: ar(st.mode) }),
      " · ",
      Xd(st)
    ] }) : be === "legacy" ? /* @__PURE__ */ a.jsx(Zd, { s: i, change: ye, locked: vr, problem: pr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(Zd, { s: i, change: ye, locked: vr, problem: pr })
    ] }),
    !nt && (be === "legacy" || ja(i)) && /* @__PURE__ */ a.jsx(
      gy,
      {
        mic: _,
        frame: P,
        heard: K,
        accepted: B,
        now: $,
        s: i,
        change: ye,
        devices: Z,
        locked: Me,
        calibrating: xe,
        calibration: ke,
        onTest: Re,
        onStop: vt,
        onCalibrate: de
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: x, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: ar(st.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: nt ? `Kysymys ${Be.index}${Be.total ? " / " + Be.total : " · vapaa harjoittelu"} · ${Oa[st.hints].title}${ps}${Be.phase === "paused" && !oe ? " · tauolla" : ""}` : je === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !nt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        Be && Be.results.length > 0 && Tt ? /* @__PURE__ */ a.jsxs("div", { className: "round-summary", "data-testid": "round-summary", children: [
          /* @__PURE__ */ a.jsx("h3", { children: je === "complete" ? "Kierros valmis" : "Harjoitus lopetettu" }),
          /* @__PURE__ */ a.jsxs("dl", { children: [
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Itsenäisesti heti oikein" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-solo", children: Tt.solo ? `${Tt.soloFirst} / ${Tt.solo}` : "–" })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Vihjeen kanssa" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-guided", children: Tt.guided })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Keskimääräinen aika" }),
              /* @__PURE__ */ a.jsx("dd", { children: by(Tt.ms / Tt.count) })
            ] })
          ] }),
          Tt.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          vs.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(vs.map((R) => _f(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: Xd(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Me ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Ct, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !!pr, onClick: () => {
          dn();
        }, children: Be?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !Be && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      nt && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: fn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: fn ? "Kysymys palaa näkyviin, kun jatkat." : oe ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Sy(st, kt) }),
        Be.hintLevel > 0 && !Ut && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: st.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        fs && /* @__PURE__ */ a.jsx(yy, { mic: _, frame: P, heard: K, s: st, now: $ }),
        kt.choices === "note" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (st.accidentals ? Array.from({ length: 12 }, (R, ve) => ve) : Py).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.midi % 12 ? "right" : "", disabled: !Bn || H.includes(R), onClick: () => Ft(R, "note"), children: Ie(R, st.flats) }, R)) }),
        kt.choices === "degree" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (st.mode === "scale" ? Ue.scaleNotes(Ue.SCALES[st.scale]) : _i[st.chord].tones).map(([R, ve]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.interval ? "right" : "", disabled: !Bn || H.includes(R), onClick: () => Ft(R, "degree"), children: ve }, R)) }),
        ms && /* @__PURE__ */ a.jsx(
          hi,
          {
            area: bn,
            marks: hs,
            disabled: !Bn || kt.choices !== "position" || st.input === "mic",
            onAnswer: (R) => Ft(R.midi, "board", R),
            caption: ds.fixed === "shape" ? `${st.shape}-muodon alue` : ds.fixed === "box" ? `Boksin ${st.box} alue` : "Otelauta"
          }
        ),
        !Ut && !fn && Vn > 0 && Ri.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Ri.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${Q}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: ce }),
        J !== null && Be.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Be.confirmWrong(), X(null), ue("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        q && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: q }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          Be.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Li, onClick: () => {
            Mn();
          }, children: Be.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          Be.phase === "active" && !Ut && !oe && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Vn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => mr(Math.max(1, Be.hintLevel)), children: Be.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Vn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => mr(2), children: "Näytä vastaus" }),
            Vn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ne(0), children: "Piilota vihje" })
          ] }),
          kt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !Bn, onClick: () => {
            ze(Be);
          }, children: "Kuuntele uudelleen" }),
          Be.phase === "paused" && !oe ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Me, onClick: () => {
            cs();
          }, children: Me ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: _n, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => hn(), children: "Lopeta harjoitus" })
        ] }),
        Be.phase === "feedback" && st.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: Tt?.count ? `Vastattu ${Tt.count} · itsenäisesti heti oikein ${Tt.soloFirst}/${Tt.solo}${Tt.guided ? ` · vihjeen kanssa ${Tt.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !nt && q && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: q })
    ] }),
    !nt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Ue.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: Ap(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(My, { store: r, s: i, locked: vr, changed: () => {
        const R = Pa(r.data.settings);
        T.current = R, l(R), u();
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
wp.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(Ly, {}));
//# sourceMappingURL=app.js.map
