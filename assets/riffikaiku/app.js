function Kd(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var fo = { exports: {} }, ii = {}, ho = { exports: {} }, we = {};
var dc;
function Qd() {
  if (dc) return we;
  dc = 1;
  var a = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), f = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), g = /* @__PURE__ */ Symbol.for("react.context"), v = /* @__PURE__ */ Symbol.for("react.forward_ref"), S = /* @__PURE__ */ Symbol.for("react.suspense"), T = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), _ = Symbol.iterator;
  function P(k) {
    return k === null || typeof k != "object" ? null : (k = _ && k[_] || k["@@iterator"], typeof k == "function" ? k : null);
  }
  var A = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, R = Object.assign, L = {};
  function I(k, C, ue) {
    this.props = k, this.context = C, this.refs = L, this.updater = ue || A;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(k, C) {
    if (typeof k != "object" && typeof k != "function" && k != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, k, C, "setState");
  }, I.prototype.forceUpdate = function(k) {
    this.updater.enqueueForceUpdate(this, k, "forceUpdate");
  };
  function Z() {
  }
  Z.prototype = I.prototype;
  function O(k, C, ue) {
    this.props = k, this.context = C, this.refs = L, this.updater = ue || A;
  }
  var K = O.prototype = new Z();
  K.constructor = O, R(K, I.prototype), K.isPureReactComponent = !0;
  var b = Array.isArray, Q = Object.prototype.hasOwnProperty, H = { current: null }, re = { key: !0, ref: !0, __self: !0, __source: !0 };
  function he(k, C, ue) {
    var de, pe = {}, me = null, D = null;
    if (C != null) for (de in C.ref !== void 0 && (D = C.ref), C.key !== void 0 && (me = "" + C.key), C) Q.call(C, de) && !re.hasOwnProperty(de) && (pe[de] = C[de]);
    var U = arguments.length - 2;
    if (U === 1) pe.children = ue;
    else if (1 < U) {
      for (var F = Array(U), X = 0; X < U; X++) F[X] = arguments[X + 2];
      pe.children = F;
    }
    if (k && k.defaultProps) for (de in U = k.defaultProps, U) pe[de] === void 0 && (pe[de] = U[de]);
    return { $$typeof: a, type: k, key: me, ref: D, props: pe, _owner: H.current };
  }
  function Me(k, C) {
    return { $$typeof: a, type: k.type, key: C, ref: k.ref, props: k.props, _owner: k._owner };
  }
  function xe(k) {
    return typeof k == "object" && k !== null && k.$$typeof === a;
  }
  function We(k) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + k.replace(/[=:]/g, function(ue) {
      return C[ue];
    });
  }
  var De = /\/+/g;
  function Re(k, C) {
    return typeof k == "object" && k !== null && k.key != null ? We("" + k.key) : C.toString(36);
  }
  function Be(k, C, ue, de, pe) {
    var me = typeof k;
    (me === "undefined" || me === "boolean") && (k = null);
    var D = !1;
    if (k === null) D = !0;
    else switch (me) {
      case "string":
      case "number":
        D = !0;
        break;
      case "object":
        switch (k.$$typeof) {
          case a:
          case i:
            D = !0;
        }
    }
    if (D) return D = k, pe = pe(D), k = de === "" ? "." + Re(D, 0) : de, b(pe) ? (ue = "", k != null && (ue = k.replace(De, "$&/") + "/"), Be(pe, C, ue, "", function(X) {
      return X;
    })) : pe != null && (xe(pe) && (pe = Me(pe, ue + (!pe.key || D && D.key === pe.key ? "" : ("" + pe.key).replace(De, "$&/") + "/") + k)), C.push(pe)), 1;
    if (D = 0, de = de === "" ? "." : de + ":", b(k)) for (var U = 0; U < k.length; U++) {
      me = k[U];
      var F = de + Re(me, U);
      D += Be(me, C, ue, F, pe);
    }
    else if (F = P(k), typeof F == "function") for (k = F.call(k), U = 0; !(me = k.next()).done; ) me = me.value, F = de + Re(me, U++), D += Be(me, C, ue, F, pe);
    else if (me === "object") throw C = String(k), Error("Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(k).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead.");
    return D;
  }
  function Ke(k, C, ue) {
    if (k == null) return k;
    var de = [], pe = 0;
    return Be(k, de, "", "", function(me) {
      return C.call(ue, me, pe++);
    }), de;
  }
  function Pe(k) {
    if (k._status === -1) {
      var C = k._result;
      C = C(), C.then(function(ue) {
        (k._status === 0 || k._status === -1) && (k._status = 1, k._result = ue);
      }, function(ue) {
        (k._status === 0 || k._status === -1) && (k._status = 2, k._result = ue);
      }), k._status === -1 && (k._status = 0, k._result = C);
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var Ee = { current: null }, $ = { transition: null }, ee = { ReactCurrentDispatcher: Ee, ReactCurrentBatchConfig: $, ReactCurrentOwner: H };
  function V() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return we.Children = { map: Ke, forEach: function(k, C, ue) {
    Ke(k, function() {
      C.apply(this, arguments);
    }, ue);
  }, count: function(k) {
    var C = 0;
    return Ke(k, function() {
      C++;
    }), C;
  }, toArray: function(k) {
    return Ke(k, function(C) {
      return C;
    }) || [];
  }, only: function(k) {
    if (!xe(k)) throw Error("React.Children.only expected to receive a single React element child.");
    return k;
  } }, we.Component = I, we.Fragment = o, we.Profiler = f, we.PureComponent = O, we.StrictMode = u, we.Suspense = S, we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ee, we.act = V, we.cloneElement = function(k, C, ue) {
    if (k == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + k + ".");
    var de = R({}, k.props), pe = k.key, me = k.ref, D = k._owner;
    if (C != null) {
      if (C.ref !== void 0 && (me = C.ref, D = H.current), C.key !== void 0 && (pe = "" + C.key), k.type && k.type.defaultProps) var U = k.type.defaultProps;
      for (F in C) Q.call(C, F) && !re.hasOwnProperty(F) && (de[F] = C[F] === void 0 && U !== void 0 ? U[F] : C[F]);
    }
    var F = arguments.length - 2;
    if (F === 1) de.children = ue;
    else if (1 < F) {
      U = Array(F);
      for (var X = 0; X < F; X++) U[X] = arguments[X + 2];
      de.children = U;
    }
    return { $$typeof: a, type: k.type, key: pe, ref: me, props: de, _owner: D };
  }, we.createContext = function(k) {
    return k = { $$typeof: g, _currentValue: k, _currentValue2: k, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, k.Provider = { $$typeof: d, _context: k }, k.Consumer = k;
  }, we.createElement = he, we.createFactory = function(k) {
    var C = he.bind(null, k);
    return C.type = k, C;
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(k) {
    return { $$typeof: v, render: k };
  }, we.isValidElement = xe, we.lazy = function(k) {
    return { $$typeof: j, _payload: { _status: -1, _result: k }, _init: Pe };
  }, we.memo = function(k, C) {
    return { $$typeof: T, type: k, compare: C === void 0 ? null : C };
  }, we.startTransition = function(k) {
    var C = $.transition;
    $.transition = {};
    try {
      k();
    } finally {
      $.transition = C;
    }
  }, we.unstable_act = V, we.useCallback = function(k, C) {
    return Ee.current.useCallback(k, C);
  }, we.useContext = function(k) {
    return Ee.current.useContext(k);
  }, we.useDebugValue = function() {
  }, we.useDeferredValue = function(k) {
    return Ee.current.useDeferredValue(k);
  }, we.useEffect = function(k, C) {
    return Ee.current.useEffect(k, C);
  }, we.useId = function() {
    return Ee.current.useId();
  }, we.useImperativeHandle = function(k, C, ue) {
    return Ee.current.useImperativeHandle(k, C, ue);
  }, we.useInsertionEffect = function(k, C) {
    return Ee.current.useInsertionEffect(k, C);
  }, we.useLayoutEffect = function(k, C) {
    return Ee.current.useLayoutEffect(k, C);
  }, we.useMemo = function(k, C) {
    return Ee.current.useMemo(k, C);
  }, we.useReducer = function(k, C, ue) {
    return Ee.current.useReducer(k, C, ue);
  }, we.useRef = function(k) {
    return Ee.current.useRef(k);
  }, we.useState = function(k) {
    return Ee.current.useState(k);
  }, we.useSyncExternalStore = function(k, C, ue) {
    return Ee.current.useSyncExternalStore(k, C, ue);
  }, we.useTransition = function() {
    return Ee.current.useTransition();
  }, we.version = "18.3.1", we;
}
var hc;
function Ro() {
  return hc || (hc = 1, ho.exports = Qd()), ho.exports;
}
var pc;
function Gd() {
  if (pc) return ii;
  pc = 1;
  var a = Ro(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, f = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function g(v, S, T) {
    var j, _ = {}, P = null, A = null;
    T !== void 0 && (P = "" + T), S.key !== void 0 && (P = "" + S.key), S.ref !== void 0 && (A = S.ref);
    for (j in S) u.call(S, j) && !d.hasOwnProperty(j) && (_[j] = S[j]);
    if (v && v.defaultProps) for (j in S = v.defaultProps, S) _[j] === void 0 && (_[j] = S[j]);
    return { $$typeof: i, type: v, key: P, ref: A, props: _, _owner: f.current };
  }
  return ii.Fragment = o, ii.jsx = g, ii.jsxs = g, ii;
}
var mc;
function qd() {
  return mc || (mc = 1, fo.exports = Gd()), fo.exports;
}
var p = qd(), je = Ro(), ws = {}, po = { exports: {} }, xt = {}, mo = { exports: {} }, vo = {};
var vc;
function Yd() {
  return vc || (vc = 1, (function(a) {
    function i($, ee) {
      var V = $.length;
      $.push(ee);
      e: for (; 0 < V; ) {
        var k = V - 1 >>> 1, C = $[k];
        if (0 < f(C, ee)) $[k] = ee, $[V] = C, V = k;
        else break e;
      }
    }
    function o($) {
      return $.length === 0 ? null : $[0];
    }
    function u($) {
      if ($.length === 0) return null;
      var ee = $[0], V = $.pop();
      if (V !== ee) {
        $[0] = V;
        e: for (var k = 0, C = $.length, ue = C >>> 1; k < ue; ) {
          var de = 2 * (k + 1) - 1, pe = $[de], me = de + 1, D = $[me];
          if (0 > f(pe, V)) me < C && 0 > f(D, pe) ? ($[k] = D, $[me] = V, k = me) : ($[k] = pe, $[de] = V, k = de);
          else if (me < C && 0 > f(D, V)) $[k] = D, $[me] = V, k = me;
          else break e;
        }
      }
      return ee;
    }
    function f($, ee) {
      var V = $.sortIndex - ee.sortIndex;
      return V !== 0 ? V : $.id - ee.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      a.unstable_now = function() {
        return d.now();
      };
    } else {
      var g = Date, v = g.now();
      a.unstable_now = function() {
        return g.now() - v;
      };
    }
    var S = [], T = [], j = 1, _ = null, P = 3, A = !1, R = !1, L = !1, I = typeof setTimeout == "function" ? setTimeout : null, Z = typeof clearTimeout == "function" ? clearTimeout : null, O = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function K($) {
      for (var ee = o(T); ee !== null; ) {
        if (ee.callback === null) u(T);
        else if (ee.startTime <= $) u(T), ee.sortIndex = ee.expirationTime, i(S, ee);
        else break;
        ee = o(T);
      }
    }
    function b($) {
      if (L = !1, K($), !R) if (o(S) !== null) R = !0, Pe(Q);
      else {
        var ee = o(T);
        ee !== null && Ee(b, ee.startTime - $);
      }
    }
    function Q($, ee) {
      R = !1, L && (L = !1, Z(he), he = -1), A = !0;
      var V = P;
      try {
        for (K(ee), _ = o(S); _ !== null && (!(_.expirationTime > ee) || $ && !We()); ) {
          var k = _.callback;
          if (typeof k == "function") {
            _.callback = null, P = _.priorityLevel;
            var C = k(_.expirationTime <= ee);
            ee = a.unstable_now(), typeof C == "function" ? _.callback = C : _ === o(S) && u(S), K(ee);
          } else u(S);
          _ = o(S);
        }
        if (_ !== null) var ue = !0;
        else {
          var de = o(T);
          de !== null && Ee(b, de.startTime - ee), ue = !1;
        }
        return ue;
      } finally {
        _ = null, P = V, A = !1;
      }
    }
    var H = !1, re = null, he = -1, Me = 5, xe = -1;
    function We() {
      return !(a.unstable_now() - xe < Me);
    }
    function De() {
      if (re !== null) {
        var $ = a.unstable_now();
        xe = $;
        var ee = !0;
        try {
          ee = re(!0, $);
        } finally {
          ee ? Re() : (H = !1, re = null);
        }
      } else H = !1;
    }
    var Re;
    if (typeof O == "function") Re = function() {
      O(De);
    };
    else if (typeof MessageChannel < "u") {
      var Be = new MessageChannel(), Ke = Be.port2;
      Be.port1.onmessage = De, Re = function() {
        Ke.postMessage(null);
      };
    } else Re = function() {
      I(De, 0);
    };
    function Pe($) {
      re = $, H || (H = !0, Re());
    }
    function Ee($, ee) {
      he = I(function() {
        $(a.unstable_now());
      }, ee);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function($) {
      $.callback = null;
    }, a.unstable_continueExecution = function() {
      R || A || (R = !0, Pe(Q));
    }, a.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Me = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return P;
    }, a.unstable_getFirstCallbackNode = function() {
      return o(S);
    }, a.unstable_next = function($) {
      switch (P) {
        case 1:
        case 2:
        case 3:
          var ee = 3;
          break;
        default:
          ee = P;
      }
      var V = P;
      P = ee;
      try {
        return $();
      } finally {
        P = V;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function($, ee) {
      switch ($) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          $ = 3;
      }
      var V = P;
      P = $;
      try {
        return ee();
      } finally {
        P = V;
      }
    }, a.unstable_scheduleCallback = function($, ee, V) {
      var k = a.unstable_now();
      switch (typeof V == "object" && V !== null ? (V = V.delay, V = typeof V == "number" && 0 < V ? k + V : k) : V = k, $) {
        case 1:
          var C = -1;
          break;
        case 2:
          C = 250;
          break;
        case 5:
          C = 1073741823;
          break;
        case 4:
          C = 1e4;
          break;
        default:
          C = 5e3;
      }
      return C = V + C, $ = { id: j++, callback: ee, priorityLevel: $, startTime: V, expirationTime: C, sortIndex: -1 }, V > k ? ($.sortIndex = V, i(T, $), o(S) === null && $ === o(T) && (L ? (Z(he), he = -1) : L = !0, Ee(b, V - k))) : ($.sortIndex = C, i(S, $), R || A || (R = !0, Pe(Q))), $;
    }, a.unstable_shouldYield = We, a.unstable_wrapCallback = function($) {
      var ee = P;
      return function() {
        var V = P;
        P = ee;
        try {
          return $.apply(this, arguments);
        } finally {
          P = V;
        }
      };
    };
  })(vo)), vo;
}
var yc;
function Xd() {
  return yc || (yc = 1, mo.exports = Yd()), mo.exports;
}
var gc;
function Jd() {
  if (gc) return xt;
  gc = 1;
  var a = Ro(), i = Xd();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), f = {};
  function d(e, t) {
    g(e, t), g(e + "Capture", t);
  }
  function g(e, t) {
    for (f[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var v = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), S = Object.prototype.hasOwnProperty, T = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, j = {}, _ = {};
  function P(e) {
    return S.call(_, e) ? !0 : S.call(j, e) ? !1 : T.test(e) ? _[e] = !0 : (j[e] = !0, !1);
  }
  function A(e, t, n, r) {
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
  function R(e, t, n, r) {
    if (t === null || typeof t > "u" || A(e, t, n, r)) return !0;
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
  function L(e, t, n, r, s, l, c) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = s, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = c;
  }
  var I = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    I[e] = new L(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    I[t] = new L(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    I[e] = new L(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    I[e] = new L(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    I[e] = new L(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    I[e] = new L(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    I[e] = new L(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    I[e] = new L(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    I[e] = new L(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var Z = /[\-:]([a-z])/g;
  function O(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      Z,
      O
    );
    I[t] = new L(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Z, O);
    I[t] = new L(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Z, O);
    I[t] = new L(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    I[e] = new L(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), I.xlinkHref = new L("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    I[e] = new L(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function K(e, t, n, r) {
    var s = I.hasOwnProperty(t) ? I[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (R(t, n, s, r) && (n = null), r || s === null ? P(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName, r = s.attributeNamespace, n === null ? e.removeAttribute(t) : (s = s.type, n = s === 3 || s === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var b = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Q = /* @__PURE__ */ Symbol.for("react.element"), H = /* @__PURE__ */ Symbol.for("react.portal"), re = /* @__PURE__ */ Symbol.for("react.fragment"), he = /* @__PURE__ */ Symbol.for("react.strict_mode"), Me = /* @__PURE__ */ Symbol.for("react.profiler"), xe = /* @__PURE__ */ Symbol.for("react.provider"), We = /* @__PURE__ */ Symbol.for("react.context"), De = /* @__PURE__ */ Symbol.for("react.forward_ref"), Re = /* @__PURE__ */ Symbol.for("react.suspense"), Be = /* @__PURE__ */ Symbol.for("react.suspense_list"), Ke = /* @__PURE__ */ Symbol.for("react.memo"), Pe = /* @__PURE__ */ Symbol.for("react.lazy"), Ee = /* @__PURE__ */ Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var V = Object.assign, k;
  function C(e) {
    if (k === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      k = t && t[1] || "";
    }
    return `
` + k + e;
  }
  var ue = !1;
  function de(e, t) {
    if (!e || ue) return "";
    ue = !0;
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
        } catch (E) {
          var r = E;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (E) {
          r = E;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (E) {
          r = E;
        }
        e();
      }
    } catch (E) {
      if (E && r && typeof E.stack == "string") {
        for (var s = E.stack.split(`
`), l = r.stack.split(`
`), c = s.length - 1, h = l.length - 1; 1 <= c && 0 <= h && s[c] !== l[h]; ) h--;
        for (; 1 <= c && 0 <= h; c--, h--) if (s[c] !== l[h]) {
          if (c !== 1 || h !== 1)
            do
              if (c--, h--, 0 > h || s[c] !== l[h]) {
                var m = `
` + s[c].replace(" at new ", " at ");
                return e.displayName && m.includes("<anonymous>") && (m = m.replace("<anonymous>", e.displayName)), m;
              }
            while (1 <= c && 0 <= h);
          break;
        }
      }
    } finally {
      ue = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? C(e) : "";
  }
  function pe(e) {
    switch (e.tag) {
      case 5:
        return C(e.type);
      case 16:
        return C("Lazy");
      case 13:
        return C("Suspense");
      case 19:
        return C("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = de(e.type, !1), e;
      case 11:
        return e = de(e.type.render, !1), e;
      case 1:
        return e = de(e.type, !0), e;
      default:
        return "";
    }
  }
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case re:
        return "Fragment";
      case H:
        return "Portal";
      case Me:
        return "Profiler";
      case he:
        return "StrictMode";
      case Re:
        return "Suspense";
      case Be:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case We:
        return (e.displayName || "Context") + ".Consumer";
      case xe:
        return (e._context.displayName || "Context") + ".Provider";
      case De:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Ke:
        return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
      case Pe:
        t = e._payload, e = e._init;
        try {
          return me(e(t));
        } catch {
        }
    }
    return null;
  }
  function D(e) {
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
        return me(t);
      case 8:
        return t === he ? "StrictMode" : "Mode";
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
  function U(e) {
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
  function F(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function X(e) {
    var t = F(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var s = n.get, l = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return s.call(this);
      }, set: function(c) {
        r = "" + c, l.call(this, c);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(c) {
        r = "" + c;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function ce(e) {
    e._valueTracker || (e._valueTracker = X(e));
  }
  function te(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = F(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ie(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ne(e, t) {
    var n = t.checked;
    return V({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ve(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = U(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && K(e, "checked", t, !1);
  }
  function Te(e, t) {
    ge(e, t);
    var n = U(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Fe(e, t.type, n) : t.hasOwnProperty("defaultValue") && Fe(e, t.type, U(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Qe(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Fe(e, t, n) {
    (t !== "number" || ie(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var $e = Array.isArray;
  function Xe(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < n.length; s++) t["$" + n[s]] = !0;
      for (n = 0; n < e.length; n++) s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + U(n), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === n) {
          e[s].selected = !0, r && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function jt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return V({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ue(e, t) {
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
    e._wrapperState = { initialValue: U(n) };
  }
  function Ce(e, t) {
    var n = U(t.value), r = U(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Je(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Ut(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Cn(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ut(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var At, Xt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, s) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, s);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (At = At || document.createElement("div"), At.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = At.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Vt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ht = {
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
  }, xr = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ht).forEach(function(e) {
    xr.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Ht[t] = Ht[e];
    });
  });
  function oe(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Ht.hasOwnProperty(e) && Ht[e] ? ("" + t).trim() : t + "px";
  }
  function Jt(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, s = oe(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, s) : e[n] = s;
    }
  }
  var ae = V({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ye(e, t) {
    if (t) {
      if (ae[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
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
  var Ae = null;
  function et(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Zt = null, ht = null, Wt = null;
  function Qn(e) {
    if (e = Hr(e)) {
      if (typeof Zt != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = zi(t), Zt(e.stateNode, e.type, t));
    }
  }
  function Gn(e) {
    ht ? Wt ? Wt.push(e) : Wt = [e] : ht = e;
  }
  function qn() {
    if (ht) {
      var e = ht, t = Wt;
      if (Wt = ht = null, Qn(e), t) for (e = 0; e < t.length; e++) Qn(t[e]);
    }
  }
  function Lo(e, t) {
    return e(t);
  }
  function Ao() {
  }
  var Ns = !1;
  function Io(e, t, n) {
    if (Ns) return e(t, n);
    Ns = !0;
    try {
      return Lo(e, t, n);
    } finally {
      Ns = !1, (ht !== null || Wt !== null) && (Ao(), qn());
    }
  }
  function Sr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = zi(n);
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
  var Ms = !1;
  if (v) try {
    var Er = {};
    Object.defineProperty(Er, "passive", { get: function() {
      Ms = !0;
    } }), window.addEventListener("test", Er, Er), window.removeEventListener("test", Er, Er);
  } catch {
    Ms = !1;
  }
  function Xc(e, t, n, r, s, l, c, h, m) {
    var E = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, E);
    } catch (M) {
      this.onError(M);
    }
  }
  var _r = !1, hi = null, pi = !1, Rs = null, Jc = { onError: function(e) {
    _r = !0, hi = e;
  } };
  function Zc(e, t, n, r, s, l, c, h, m) {
    _r = !1, hi = null, Xc.apply(Jc, arguments);
  }
  function bc(e, t, n, r, s, l, c, h, m) {
    if (Zc.apply(this, arguments), _r) {
      if (_r) {
        var E = hi;
        _r = !1, hi = null;
      } else throw Error(o(198));
      pi || (pi = !0, Rs = E);
    }
  }
  function Nn(e) {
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
  function zo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Fo(e) {
    if (Nn(e) !== e) throw Error(o(188));
  }
  function ef(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Nn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var s = n.return;
      if (s === null) break;
      var l = s.alternate;
      if (l === null) {
        if (r = s.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (s.child === l.child) {
        for (l = s.child; l; ) {
          if (l === n) return Fo(s), e;
          if (l === r) return Fo(s), t;
          l = l.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== r.return) n = s, r = l;
      else {
        for (var c = !1, h = s.child; h; ) {
          if (h === n) {
            c = !0, n = s, r = l;
            break;
          }
          if (h === r) {
            c = !0, r = s, n = l;
            break;
          }
          h = h.sibling;
        }
        if (!c) {
          for (h = l.child; h; ) {
            if (h === n) {
              c = !0, n = l, r = s;
              break;
            }
            if (h === r) {
              c = !0, r = l, n = s;
              break;
            }
            h = h.sibling;
          }
          if (!c) throw Error(o(189));
        }
      }
      if (n.alternate !== r) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function Oo(e) {
    return e = ef(e), e !== null ? Do(e) : null;
  }
  function Do(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Do(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Bo = i.unstable_scheduleCallback, $o = i.unstable_cancelCallback, tf = i.unstable_shouldYield, nf = i.unstable_requestPaint, Ze = i.unstable_now, rf = i.unstable_getCurrentPriorityLevel, Ps = i.unstable_ImmediatePriority, Uo = i.unstable_UserBlockingPriority, mi = i.unstable_NormalPriority, sf = i.unstable_LowPriority, Vo = i.unstable_IdlePriority, vi = null, Kt = null;
  function lf(e) {
    if (Kt && typeof Kt.onCommitFiberRoot == "function") try {
      Kt.onCommitFiberRoot(vi, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var It = Math.clz32 ? Math.clz32 : uf, of = Math.log, af = Math.LN2;
  function uf(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (of(e) / af | 0) | 0;
  }
  var yi = 64, gi = 4194304;
  function Tr(e) {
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
  function ki(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, s = e.suspendedLanes, l = e.pingedLanes, c = n & 268435455;
    if (c !== 0) {
      var h = c & ~s;
      h !== 0 ? r = Tr(h) : (l &= c, l !== 0 && (r = Tr(l)));
    } else c = n & ~s, c !== 0 ? r = Tr(c) : l !== 0 && (r = Tr(l));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & s) === 0 && (s = r & -r, l = t & -t, s >= l || s === 16 && (l & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - It(t), s = 1 << n, r |= e[n], t &= ~s;
    return r;
  }
  function cf(e, t) {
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
  function ff(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, l = e.pendingLanes; 0 < l; ) {
      var c = 31 - It(l), h = 1 << c, m = s[c];
      m === -1 ? ((h & n) === 0 || (h & r) !== 0) && (s[c] = cf(h, t)) : m <= t && (e.expiredLanes |= h), l &= ~h;
    }
  }
  function Ls(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ho() {
    var e = yi;
    return yi <<= 1, (yi & 4194240) === 0 && (yi = 64), e;
  }
  function As(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function jr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - It(t), e[t] = n;
  }
  function df(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var s = 31 - It(n), l = 1 << s;
      t[s] = 0, r[s] = -1, e[s] = -1, n &= ~l;
    }
  }
  function Is(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - It(n), s = 1 << r;
      s & t | e[r] & t && (e[r] |= t), n &= ~s;
    }
  }
  var Ne = 0;
  function Wo(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ko, zs, Qo, Go, qo, Fs = !1, wi = [], an = null, un = null, cn = null, Cr = /* @__PURE__ */ new Map(), Nr = /* @__PURE__ */ new Map(), fn = [], hf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Yo(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        an = null;
        break;
      case "dragenter":
      case "dragleave":
        un = null;
        break;
      case "mouseover":
      case "mouseout":
        cn = null;
        break;
      case "pointerover":
      case "pointerout":
        Cr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Nr.delete(t.pointerId);
    }
  }
  function Mr(e, t, n, r, s, l) {
    return e === null || e.nativeEvent !== l ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: l, targetContainers: [s] }, t !== null && (t = Hr(t), t !== null && zs(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function pf(e, t, n, r, s) {
    switch (t) {
      case "focusin":
        return an = Mr(an, e, t, n, r, s), !0;
      case "dragenter":
        return un = Mr(un, e, t, n, r, s), !0;
      case "mouseover":
        return cn = Mr(cn, e, t, n, r, s), !0;
      case "pointerover":
        var l = s.pointerId;
        return Cr.set(l, Mr(Cr.get(l) || null, e, t, n, r, s)), !0;
      case "gotpointercapture":
        return l = s.pointerId, Nr.set(l, Mr(Nr.get(l) || null, e, t, n, r, s)), !0;
    }
    return !1;
  }
  function Xo(e) {
    var t = Mn(e.target);
    if (t !== null) {
      var n = Nn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = zo(n), t !== null) {
            e.blockedOn = t, qo(e.priority, function() {
              Qo(n);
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
  function xi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ds(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Ae = r, n.target.dispatchEvent(r), Ae = null;
      } else return t = Hr(n), t !== null && zs(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Jo(e, t, n) {
    xi(e) && n.delete(t);
  }
  function mf() {
    Fs = !1, an !== null && xi(an) && (an = null), un !== null && xi(un) && (un = null), cn !== null && xi(cn) && (cn = null), Cr.forEach(Jo), Nr.forEach(Jo);
  }
  function Rr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Fs || (Fs = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, mf)));
  }
  function Pr(e) {
    function t(s) {
      return Rr(s, e);
    }
    if (0 < wi.length) {
      Rr(wi[0], e);
      for (var n = 1; n < wi.length; n++) {
        var r = wi[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (an !== null && Rr(an, e), un !== null && Rr(un, e), cn !== null && Rr(cn, e), Cr.forEach(t), Nr.forEach(t), n = 0; n < fn.length; n++) r = fn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < fn.length && (n = fn[0], n.blockedOn === null); ) Xo(n), n.blockedOn === null && fn.shift();
  }
  var Yn = b.ReactCurrentBatchConfig, Si = !0;
  function vf(e, t, n, r) {
    var s = Ne, l = Yn.transition;
    Yn.transition = null;
    try {
      Ne = 1, Os(e, t, n, r);
    } finally {
      Ne = s, Yn.transition = l;
    }
  }
  function yf(e, t, n, r) {
    var s = Ne, l = Yn.transition;
    Yn.transition = null;
    try {
      Ne = 4, Os(e, t, n, r);
    } finally {
      Ne = s, Yn.transition = l;
    }
  }
  function Os(e, t, n, r) {
    if (Si) {
      var s = Ds(e, t, n, r);
      if (s === null) tl(e, t, r, Ei, n), Yo(e, r);
      else if (pf(s, e, t, n, r)) r.stopPropagation();
      else if (Yo(e, r), t & 4 && -1 < hf.indexOf(e)) {
        for (; s !== null; ) {
          var l = Hr(s);
          if (l !== null && Ko(l), l = Ds(e, t, n, r), l === null && tl(e, t, r, Ei, n), l === s) break;
          s = l;
        }
        s !== null && r.stopPropagation();
      } else tl(e, t, r, null, n);
    }
  }
  var Ei = null;
  function Ds(e, t, n, r) {
    if (Ei = null, e = et(r), e = Mn(e), e !== null) if (t = Nn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = zo(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ei = e, null;
  }
  function Zo(e) {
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
        switch (rf()) {
          case Ps:
            return 1;
          case Uo:
            return 4;
          case mi:
          case sf:
            return 16;
          case Vo:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var dn = null, Bs = null, _i = null;
  function bo() {
    if (_i) return _i;
    var e, t = Bs, n = t.length, r, s = "value" in dn ? dn.value : dn.textContent, l = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++) ;
    var c = n - e;
    for (r = 1; r <= c && t[n - r] === s[l - r]; r++) ;
    return _i = s.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Ti(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ji() {
    return !0;
  }
  function ea() {
    return !1;
  }
  function St(e) {
    function t(n, r, s, l, c) {
      this._reactName = n, this._targetInst = s, this.type = r, this.nativeEvent = l, this.target = c, this.currentTarget = null;
      for (var h in e) e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(l) : l[h]);
      return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? ji : ea, this.isPropagationStopped = ea, this;
    }
    return V(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ji);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ji);
    }, persist: function() {
    }, isPersistent: ji }), t;
  }
  var Xn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, $s = St(Xn), Lr = V({}, Xn, { view: 0, detail: 0 }), gf = St(Lr), Us, Vs, Ar, Ci = V({}, Lr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ws, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Ar && (Ar && e.type === "mousemove" ? (Us = e.screenX - Ar.screenX, Vs = e.screenY - Ar.screenY) : Vs = Us = 0, Ar = e), Us);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Vs;
  } }), ta = St(Ci), kf = V({}, Ci, { dataTransfer: 0 }), wf = St(kf), xf = V({}, Lr, { relatedTarget: 0 }), Hs = St(xf), Sf = V({}, Xn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Ef = St(Sf), _f = V({}, Xn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Tf = St(_f), jf = V({}, Xn, { data: 0 }), na = St(jf), Cf = {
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
  }, Nf = {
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
  }, Mf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Rf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Mf[e]) ? !!t[e] : !1;
  }
  function Ws() {
    return Rf;
  }
  var Pf = V({}, Lr, { key: function(e) {
    if (e.key) {
      var t = Cf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ti(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Nf[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ws, charCode: function(e) {
    return e.type === "keypress" ? Ti(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ti(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Lf = St(Pf), Af = V({}, Ci, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ra = St(Af), If = V({}, Lr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ws }), zf = St(If), Ff = V({}, Xn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Of = St(Ff), Df = V({}, Ci, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Bf = St(Df), $f = [9, 13, 27, 32], Ks = v && "CompositionEvent" in window, Ir = null;
  v && "documentMode" in document && (Ir = document.documentMode);
  var Uf = v && "TextEvent" in window && !Ir, ia = v && (!Ks || Ir && 8 < Ir && 11 >= Ir), sa = " ", la = !1;
  function oa(e, t) {
    switch (e) {
      case "keyup":
        return $f.indexOf(t.keyCode) !== -1;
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
  function aa(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Jn = !1;
  function Vf(e, t) {
    switch (e) {
      case "compositionend":
        return aa(t);
      case "keypress":
        return t.which !== 32 ? null : (la = !0, sa);
      case "textInput":
        return e = t.data, e === sa && la ? null : e;
      default:
        return null;
    }
  }
  function Hf(e, t) {
    if (Jn) return e === "compositionend" || !Ks && oa(e, t) ? (e = bo(), _i = Bs = dn = null, Jn = !1, e) : null;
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
        return ia && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Wf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ua(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Wf[e.type] : t === "textarea";
  }
  function ca(e, t, n, r) {
    Gn(r), t = Li(t, "onChange"), 0 < t.length && (n = new $s("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var zr = null, Fr = null;
  function Kf(e) {
    Na(e, 0);
  }
  function Ni(e) {
    var t = nr(e);
    if (te(t)) return e;
  }
  function Qf(e, t) {
    if (e === "change") return t;
  }
  var fa = !1;
  if (v) {
    var Qs;
    if (v) {
      var Gs = "oninput" in document;
      if (!Gs) {
        var da = document.createElement("div");
        da.setAttribute("oninput", "return;"), Gs = typeof da.oninput == "function";
      }
      Qs = Gs;
    } else Qs = !1;
    fa = Qs && (!document.documentMode || 9 < document.documentMode);
  }
  function ha() {
    zr && (zr.detachEvent("onpropertychange", pa), Fr = zr = null);
  }
  function pa(e) {
    if (e.propertyName === "value" && Ni(Fr)) {
      var t = [];
      ca(t, Fr, e, et(e)), Io(Kf, t);
    }
  }
  function Gf(e, t, n) {
    e === "focusin" ? (ha(), zr = t, Fr = n, zr.attachEvent("onpropertychange", pa)) : e === "focusout" && ha();
  }
  function qf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ni(Fr);
  }
  function Yf(e, t) {
    if (e === "click") return Ni(t);
  }
  function Xf(e, t) {
    if (e === "input" || e === "change") return Ni(t);
  }
  function Jf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zt = typeof Object.is == "function" ? Object.is : Jf;
  function Or(e, t) {
    if (zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var s = n[r];
      if (!S.call(t, s) || !zt(e[s], t[s])) return !1;
    }
    return !0;
  }
  function ma(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function va(e, t) {
    var n = ma(e);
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
      n = ma(n);
    }
  }
  function ya(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ya(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ga() {
    for (var e = window, t = ie(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ie(e.document);
    }
    return t;
  }
  function qs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Zf(e) {
    var t = ga(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && ya(n.ownerDocument.documentElement, n)) {
      if (r !== null && qs(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var s = n.textContent.length, l = Math.min(r.start, s);
          r = r.end === void 0 ? l : Math.min(r.end, s), !e.extend && l > r && (s = r, r = l, l = s), s = va(n, l);
          var c = va(
            n,
            r
          );
          s && c && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== c.node || e.focusOffset !== c.offset) && (t = t.createRange(), t.setStart(s.node, s.offset), e.removeAllRanges(), l > r ? (e.addRange(t), e.extend(c.node, c.offset)) : (t.setEnd(c.node, c.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var bf = v && "documentMode" in document && 11 >= document.documentMode, Zn = null, Ys = null, Dr = null, Xs = !1;
  function ka(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Xs || Zn == null || Zn !== ie(r) || (r = Zn, "selectionStart" in r && qs(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Dr && Or(Dr, r) || (Dr = r, r = Li(Ys, "onSelect"), 0 < r.length && (t = new $s("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Zn)));
  }
  function Mi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var bn = { animationend: Mi("Animation", "AnimationEnd"), animationiteration: Mi("Animation", "AnimationIteration"), animationstart: Mi("Animation", "AnimationStart"), transitionend: Mi("Transition", "TransitionEnd") }, Js = {}, wa = {};
  v && (wa = document.createElement("div").style, "AnimationEvent" in window || (delete bn.animationend.animation, delete bn.animationiteration.animation, delete bn.animationstart.animation), "TransitionEvent" in window || delete bn.transitionend.transition);
  function Ri(e) {
    if (Js[e]) return Js[e];
    if (!bn[e]) return e;
    var t = bn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in wa) return Js[e] = t[n];
    return e;
  }
  var xa = Ri("animationend"), Sa = Ri("animationiteration"), Ea = Ri("animationstart"), _a = Ri("transitionend"), Ta = /* @__PURE__ */ new Map(), ja = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function hn(e, t) {
    Ta.set(e, t), d(t, [e]);
  }
  for (var Zs = 0; Zs < ja.length; Zs++) {
    var bs = ja[Zs], ed = bs.toLowerCase(), td = bs[0].toUpperCase() + bs.slice(1);
    hn(ed, "on" + td);
  }
  hn(xa, "onAnimationEnd"), hn(Sa, "onAnimationIteration"), hn(Ea, "onAnimationStart"), hn("dblclick", "onDoubleClick"), hn("focusin", "onFocus"), hn("focusout", "onBlur"), hn(_a, "onTransitionEnd"), g("onMouseEnter", ["mouseout", "mouseover"]), g("onMouseLeave", ["mouseout", "mouseover"]), g("onPointerEnter", ["pointerout", "pointerover"]), g("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Br = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), nd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Br));
  function Ca(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, bc(r, t, void 0, e), e.currentTarget = null;
  }
  function Na(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], s = r.event;
      r = r.listeners;
      e: {
        var l = void 0;
        if (t) for (var c = r.length - 1; 0 <= c; c--) {
          var h = r[c], m = h.instance, E = h.currentTarget;
          if (h = h.listener, m !== l && s.isPropagationStopped()) break e;
          Ca(s, h, E), l = m;
        }
        else for (c = 0; c < r.length; c++) {
          if (h = r[c], m = h.instance, E = h.currentTarget, h = h.listener, m !== l && s.isPropagationStopped()) break e;
          Ca(s, h, E), l = m;
        }
      }
    }
    if (pi) throw e = Rs, pi = !1, Rs = null, e;
  }
  function Ie(e, t) {
    var n = t[ol];
    n === void 0 && (n = t[ol] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ma(t, e, 2, !1), n.add(r));
  }
  function el(e, t, n) {
    var r = 0;
    t && (r |= 4), Ma(n, e, r, t);
  }
  var Pi = "_reactListening" + Math.random().toString(36).slice(2);
  function $r(e) {
    if (!e[Pi]) {
      e[Pi] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (nd.has(n) || el(n, !1, e), el(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Pi] || (t[Pi] = !0, el("selectionchange", !1, t));
    }
  }
  function Ma(e, t, n, r) {
    switch (Zo(t)) {
      case 1:
        var s = vf;
        break;
      case 4:
        s = yf;
        break;
      default:
        s = Os;
    }
    n = s.bind(null, t, n, e), s = void 0, !Ms || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), r ? s !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: s }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, { passive: s }) : e.addEventListener(t, n, !1);
  }
  function tl(e, t, n, r, s) {
    var l = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var c = r.tag;
      if (c === 3 || c === 4) {
        var h = r.stateNode.containerInfo;
        if (h === s || h.nodeType === 8 && h.parentNode === s) break;
        if (c === 4) for (c = r.return; c !== null; ) {
          var m = c.tag;
          if ((m === 3 || m === 4) && (m = c.stateNode.containerInfo, m === s || m.nodeType === 8 && m.parentNode === s)) return;
          c = c.return;
        }
        for (; h !== null; ) {
          if (c = Mn(h), c === null) return;
          if (m = c.tag, m === 5 || m === 6) {
            r = l = c;
            continue e;
          }
          h = h.parentNode;
        }
      }
      r = r.return;
    }
    Io(function() {
      var E = l, M = et(n), z = [];
      e: {
        var N = Ta.get(e);
        if (N !== void 0) {
          var W = $s, q = e;
          switch (e) {
            case "keypress":
              if (Ti(n) === 0) break e;
            case "keydown":
            case "keyup":
              W = Lf;
              break;
            case "focusin":
              q = "focus", W = Hs;
              break;
            case "focusout":
              q = "blur", W = Hs;
              break;
            case "beforeblur":
            case "afterblur":
              W = Hs;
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
              W = ta;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              W = wf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              W = zf;
              break;
            case xa:
            case Sa:
            case Ea:
              W = Ef;
              break;
            case _a:
              W = Of;
              break;
            case "scroll":
              W = gf;
              break;
            case "wheel":
              W = Bf;
              break;
            case "copy":
            case "cut":
            case "paste":
              W = Tf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              W = ra;
          }
          var Y = (t & 4) !== 0, be = !Y && e === "scroll", w = Y ? N !== null ? N + "Capture" : null : N;
          Y = [];
          for (var y = E, x; y !== null; ) {
            x = y;
            var B = x.stateNode;
            if (x.tag === 5 && B !== null && (x = B, w !== null && (B = Sr(y, w), B != null && Y.push(Ur(y, B, x)))), be) break;
            y = y.return;
          }
          0 < Y.length && (N = new W(N, q, null, n, M), z.push({ event: N, listeners: Y }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", W = e === "mouseout" || e === "pointerout", N && n !== Ae && (q = n.relatedTarget || n.fromElement) && (Mn(q) || q[bt])) break e;
          if ((W || N) && (N = M.window === M ? M : (N = M.ownerDocument) ? N.defaultView || N.parentWindow : window, W ? (q = n.relatedTarget || n.toElement, W = E, q = q ? Mn(q) : null, q !== null && (be = Nn(q), q !== be || q.tag !== 5 && q.tag !== 6) && (q = null)) : (W = null, q = E), W !== q)) {
            if (Y = ta, B = "onMouseLeave", w = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (Y = ra, B = "onPointerLeave", w = "onPointerEnter", y = "pointer"), be = W == null ? N : nr(W), x = q == null ? N : nr(q), N = new Y(B, y + "leave", W, n, M), N.target = be, N.relatedTarget = x, B = null, Mn(M) === E && (Y = new Y(w, y + "enter", q, n, M), Y.target = x, Y.relatedTarget = be, B = Y), be = B, W && q) t: {
              for (Y = W, w = q, y = 0, x = Y; x; x = er(x)) y++;
              for (x = 0, B = w; B; B = er(B)) x++;
              for (; 0 < y - x; ) Y = er(Y), y--;
              for (; 0 < x - y; ) w = er(w), x--;
              for (; y--; ) {
                if (Y === w || w !== null && Y === w.alternate) break t;
                Y = er(Y), w = er(w);
              }
              Y = null;
            }
            else Y = null;
            W !== null && Ra(z, N, W, Y, !1), q !== null && be !== null && Ra(z, be, q, Y, !0);
          }
        }
        e: {
          if (N = E ? nr(E) : window, W = N.nodeName && N.nodeName.toLowerCase(), W === "select" || W === "input" && N.type === "file") var J = Qf;
          else if (ua(N)) if (fa) J = Xf;
          else {
            J = qf;
            var se = Gf;
          }
          else (W = N.nodeName) && W.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (J = Yf);
          if (J && (J = J(e, E))) {
            ca(z, J, n, M);
            break e;
          }
          se && se(e, N, E), e === "focusout" && (se = N._wrapperState) && se.controlled && N.type === "number" && Fe(N, "number", N.value);
        }
        switch (se = E ? nr(E) : window, e) {
          case "focusin":
            (ua(se) || se.contentEditable === "true") && (Zn = se, Ys = E, Dr = null);
            break;
          case "focusout":
            Dr = Ys = Zn = null;
            break;
          case "mousedown":
            Xs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Xs = !1, ka(z, n, M);
            break;
          case "selectionchange":
            if (bf) break;
          case "keydown":
          case "keyup":
            ka(z, n, M);
        }
        var le;
        if (Ks) e: {
          switch (e) {
            case "compositionstart":
              var fe = "onCompositionStart";
              break e;
            case "compositionend":
              fe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              fe = "onCompositionUpdate";
              break e;
          }
          fe = void 0;
        }
        else Jn ? oa(e, n) && (fe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (fe = "onCompositionStart");
        fe && (ia && n.locale !== "ko" && (Jn || fe !== "onCompositionStart" ? fe === "onCompositionEnd" && Jn && (le = bo()) : (dn = M, Bs = "value" in dn ? dn.value : dn.textContent, Jn = !0)), se = Li(E, fe), 0 < se.length && (fe = new na(fe, e, null, n, M), z.push({ event: fe, listeners: se }), le ? fe.data = le : (le = aa(n), le !== null && (fe.data = le)))), (le = Uf ? Vf(e, n) : Hf(e, n)) && (E = Li(E, "onBeforeInput"), 0 < E.length && (M = new na("onBeforeInput", "beforeinput", null, n, M), z.push({ event: M, listeners: E }), M.data = le));
      }
      Na(z, t);
    });
  }
  function Ur(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Li(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var s = e, l = s.stateNode;
      s.tag === 5 && l !== null && (s = l, l = Sr(e, n), l != null && r.unshift(Ur(e, l, s)), l = Sr(e, t), l != null && r.push(Ur(e, l, s))), e = e.return;
    }
    return r;
  }
  function er(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ra(e, t, n, r, s) {
    for (var l = t._reactName, c = []; n !== null && n !== r; ) {
      var h = n, m = h.alternate, E = h.stateNode;
      if (m !== null && m === r) break;
      h.tag === 5 && E !== null && (h = E, s ? (m = Sr(n, l), m != null && c.unshift(Ur(n, m, h))) : s || (m = Sr(n, l), m != null && c.push(Ur(n, m, h)))), n = n.return;
    }
    c.length !== 0 && e.push({ event: t, listeners: c });
  }
  var rd = /\r\n?/g, id = /\u0000|\uFFFD/g;
  function Pa(e) {
    return (typeof e == "string" ? e : "" + e).replace(rd, `
`).replace(id, "");
  }
  function Ai(e, t, n) {
    if (t = Pa(t), Pa(e) !== t && n) throw Error(o(425));
  }
  function Ii() {
  }
  var nl = null, rl = null;
  function il(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var sl = typeof setTimeout == "function" ? setTimeout : void 0, sd = typeof clearTimeout == "function" ? clearTimeout : void 0, La = typeof Promise == "function" ? Promise : void 0, ld = typeof queueMicrotask == "function" ? queueMicrotask : typeof La < "u" ? function(e) {
    return La.resolve(null).then(e).catch(od);
  } : sl;
  function od(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ll(e, t) {
    var n = t, r = 0;
    do {
      var s = n.nextSibling;
      if (e.removeChild(n), s && s.nodeType === 8) if (n = s.data, n === "/$") {
        if (r === 0) {
          e.removeChild(s), Pr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = s;
    } while (n);
    Pr(t);
  }
  function pn(e) {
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
  function Aa(e) {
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
  var tr = Math.random().toString(36).slice(2), Qt = "__reactFiber$" + tr, Vr = "__reactProps$" + tr, bt = "__reactContainer$" + tr, ol = "__reactEvents$" + tr, ad = "__reactListeners$" + tr, ud = "__reactHandles$" + tr;
  function Mn(e) {
    var t = e[Qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bt] || n[Qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Aa(e); e !== null; ) {
          if (n = e[Qt]) return n;
          e = Aa(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Hr(e) {
    return e = e[Qt] || e[bt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function nr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function zi(e) {
    return e[Vr] || null;
  }
  var al = [], rr = -1;
  function mn(e) {
    return { current: e };
  }
  function ze(e) {
    0 > rr || (e.current = al[rr], al[rr] = null, rr--);
  }
  function Le(e, t) {
    rr++, al[rr] = e.current, e.current = t;
  }
  var vn = {}, ut = mn(vn), vt = mn(!1), Rn = vn;
  function ir(e, t) {
    var n = e.type.contextTypes;
    if (!n) return vn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var s = {}, l;
    for (l in n) s[l] = t[l];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = s), s;
  }
  function yt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Fi() {
    ze(vt), ze(ut);
  }
  function Ia(e, t, n) {
    if (ut.current !== vn) throw Error(o(168));
    Le(ut, t), Le(vt, n);
  }
  function za(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var s in r) if (!(s in t)) throw Error(o(108, D(e) || "Unknown", s));
    return V({}, n, r);
  }
  function Oi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || vn, Rn = ut.current, Le(ut, e), Le(vt, vt.current), !0;
  }
  function Fa(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = za(e, t, Rn), r.__reactInternalMemoizedMergedChildContext = e, ze(vt), ze(ut), Le(ut, e)) : ze(vt), Le(vt, n);
  }
  var en = null, Di = !1, ul = !1;
  function Oa(e) {
    en === null ? en = [e] : en.push(e);
  }
  function cd(e) {
    Di = !0, Oa(e);
  }
  function yn() {
    if (!ul && en !== null) {
      ul = !0;
      var e = 0, t = Ne;
      try {
        var n = en;
        for (Ne = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        en = null, Di = !1;
      } catch (s) {
        throw en !== null && (en = en.slice(e + 1)), Bo(Ps, yn), s;
      } finally {
        Ne = t, ul = !1;
      }
    }
    return null;
  }
  var sr = [], lr = 0, Bi = null, $i = 0, Ct = [], Nt = 0, Pn = null, tn = 1, nn = "";
  function Ln(e, t) {
    sr[lr++] = $i, sr[lr++] = Bi, Bi = e, $i = t;
  }
  function Da(e, t, n) {
    Ct[Nt++] = tn, Ct[Nt++] = nn, Ct[Nt++] = Pn, Pn = e;
    var r = tn;
    e = nn;
    var s = 32 - It(r) - 1;
    r &= ~(1 << s), n += 1;
    var l = 32 - It(t) + s;
    if (30 < l) {
      var c = s - s % 5;
      l = (r & (1 << c) - 1).toString(32), r >>= c, s -= c, tn = 1 << 32 - It(t) + s | n << s | r, nn = l + e;
    } else tn = 1 << l | n << s | r, nn = e;
  }
  function cl(e) {
    e.return !== null && (Ln(e, 1), Da(e, 1, 0));
  }
  function fl(e) {
    for (; e === Bi; ) Bi = sr[--lr], sr[lr] = null, $i = sr[--lr], sr[lr] = null;
    for (; e === Pn; ) Pn = Ct[--Nt], Ct[Nt] = null, nn = Ct[--Nt], Ct[Nt] = null, tn = Ct[--Nt], Ct[Nt] = null;
  }
  var Et = null, _t = null, Oe = !1, Ft = null;
  function Ba(e, t) {
    var n = Lt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function $a(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Et = e, _t = pn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Et = e, _t = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Pn !== null ? { id: tn, overflow: nn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Lt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Et = e, _t = null, !0) : !1;
      default:
        return !1;
    }
  }
  function dl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function hl(e) {
    if (Oe) {
      var t = _t;
      if (t) {
        var n = t;
        if (!$a(e, t)) {
          if (dl(e)) throw Error(o(418));
          t = pn(n.nextSibling);
          var r = Et;
          t && $a(e, t) ? Ba(r, n) : (e.flags = e.flags & -4097 | 2, Oe = !1, Et = e);
        }
      } else {
        if (dl(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Oe = !1, Et = e;
      }
    }
  }
  function Ua(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Et = e;
  }
  function Ui(e) {
    if (e !== Et) return !1;
    if (!Oe) return Ua(e), Oe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !il(e.type, e.memoizedProps)), t && (t = _t)) {
      if (dl(e)) throw Va(), Error(o(418));
      for (; t; ) Ba(e, t), t = pn(t.nextSibling);
    }
    if (Ua(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                _t = pn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        _t = null;
      }
    } else _t = Et ? pn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Va() {
    for (var e = _t; e; ) e = pn(e.nextSibling);
  }
  function or() {
    _t = Et = null, Oe = !1;
  }
  function pl(e) {
    Ft === null ? Ft = [e] : Ft.push(e);
  }
  var fd = b.ReactCurrentBatchConfig;
  function Wr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(o(147, e));
        var s = r, l = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === l ? t.ref : (t = function(c) {
          var h = s.refs;
          c === null ? delete h[l] : h[l] = c;
        }, t._stringRef = l, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Vi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Ha(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Wa(e) {
    function t(w, y) {
      if (e) {
        var x = w.deletions;
        x === null ? (w.deletions = [y], w.flags |= 16) : x.push(y);
      }
    }
    function n(w, y) {
      if (!e) return null;
      for (; y !== null; ) t(w, y), y = y.sibling;
      return null;
    }
    function r(w, y) {
      for (w = /* @__PURE__ */ new Map(); y !== null; ) y.key !== null ? w.set(y.key, y) : w.set(y.index, y), y = y.sibling;
      return w;
    }
    function s(w, y) {
      return w = Tn(w, y), w.index = 0, w.sibling = null, w;
    }
    function l(w, y, x) {
      return w.index = x, e ? (x = w.alternate, x !== null ? (x = x.index, x < y ? (w.flags |= 2, y) : x) : (w.flags |= 2, y)) : (w.flags |= 1048576, y);
    }
    function c(w) {
      return e && w.alternate === null && (w.flags |= 2), w;
    }
    function h(w, y, x, B) {
      return y === null || y.tag !== 6 ? (y = so(x, w.mode, B), y.return = w, y) : (y = s(y, x), y.return = w, y);
    }
    function m(w, y, x, B) {
      var J = x.type;
      return J === re ? M(w, y, x.props.children, B, x.key) : y !== null && (y.elementType === J || typeof J == "object" && J !== null && J.$$typeof === Pe && Ha(J) === y.type) ? (B = s(y, x.props), B.ref = Wr(w, y, x), B.return = w, B) : (B = ds(x.type, x.key, x.props, null, w.mode, B), B.ref = Wr(w, y, x), B.return = w, B);
    }
    function E(w, y, x, B) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== x.containerInfo || y.stateNode.implementation !== x.implementation ? (y = lo(x, w.mode, B), y.return = w, y) : (y = s(y, x.children || []), y.return = w, y);
    }
    function M(w, y, x, B, J) {
      return y === null || y.tag !== 7 ? (y = $n(x, w.mode, B, J), y.return = w, y) : (y = s(y, x), y.return = w, y);
    }
    function z(w, y, x) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return y = so("" + y, w.mode, x), y.return = w, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Q:
            return x = ds(y.type, y.key, y.props, null, w.mode, x), x.ref = Wr(w, null, y), x.return = w, x;
          case H:
            return y = lo(y, w.mode, x), y.return = w, y;
          case Pe:
            var B = y._init;
            return z(w, B(y._payload), x);
        }
        if ($e(y) || ee(y)) return y = $n(y, w.mode, x, null), y.return = w, y;
        Vi(w, y);
      }
      return null;
    }
    function N(w, y, x, B) {
      var J = y !== null ? y.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number") return J !== null ? null : h(w, y, "" + x, B);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Q:
            return x.key === J ? m(w, y, x, B) : null;
          case H:
            return x.key === J ? E(w, y, x, B) : null;
          case Pe:
            return J = x._init, N(
              w,
              y,
              J(x._payload),
              B
            );
        }
        if ($e(x) || ee(x)) return J !== null ? null : M(w, y, x, B, null);
        Vi(w, x);
      }
      return null;
    }
    function W(w, y, x, B, J) {
      if (typeof B == "string" && B !== "" || typeof B == "number") return w = w.get(x) || null, h(y, w, "" + B, J);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case Q:
            return w = w.get(B.key === null ? x : B.key) || null, m(y, w, B, J);
          case H:
            return w = w.get(B.key === null ? x : B.key) || null, E(y, w, B, J);
          case Pe:
            var se = B._init;
            return W(w, y, x, se(B._payload), J);
        }
        if ($e(B) || ee(B)) return w = w.get(x) || null, M(y, w, B, J, null);
        Vi(y, B);
      }
      return null;
    }
    function q(w, y, x, B) {
      for (var J = null, se = null, le = y, fe = y = 0, lt = null; le !== null && fe < x.length; fe++) {
        le.index > fe ? (lt = le, le = null) : lt = le.sibling;
        var _e = N(w, le, x[fe], B);
        if (_e === null) {
          le === null && (le = lt);
          break;
        }
        e && le && _e.alternate === null && t(w, le), y = l(_e, y, fe), se === null ? J = _e : se.sibling = _e, se = _e, le = lt;
      }
      if (fe === x.length) return n(w, le), Oe && Ln(w, fe), J;
      if (le === null) {
        for (; fe < x.length; fe++) le = z(w, x[fe], B), le !== null && (y = l(le, y, fe), se === null ? J = le : se.sibling = le, se = le);
        return Oe && Ln(w, fe), J;
      }
      for (le = r(w, le); fe < x.length; fe++) lt = W(le, w, fe, x[fe], B), lt !== null && (e && lt.alternate !== null && le.delete(lt.key === null ? fe : lt.key), y = l(lt, y, fe), se === null ? J = lt : se.sibling = lt, se = lt);
      return e && le.forEach(function(jn) {
        return t(w, jn);
      }), Oe && Ln(w, fe), J;
    }
    function Y(w, y, x, B) {
      var J = ee(x);
      if (typeof J != "function") throw Error(o(150));
      if (x = J.call(x), x == null) throw Error(o(151));
      for (var se = J = null, le = y, fe = y = 0, lt = null, _e = x.next(); le !== null && !_e.done; fe++, _e = x.next()) {
        le.index > fe ? (lt = le, le = null) : lt = le.sibling;
        var jn = N(w, le, _e.value, B);
        if (jn === null) {
          le === null && (le = lt);
          break;
        }
        e && le && jn.alternate === null && t(w, le), y = l(jn, y, fe), se === null ? J = jn : se.sibling = jn, se = jn, le = lt;
      }
      if (_e.done) return n(
        w,
        le
      ), Oe && Ln(w, fe), J;
      if (le === null) {
        for (; !_e.done; fe++, _e = x.next()) _e = z(w, _e.value, B), _e !== null && (y = l(_e, y, fe), se === null ? J = _e : se.sibling = _e, se = _e);
        return Oe && Ln(w, fe), J;
      }
      for (le = r(w, le); !_e.done; fe++, _e = x.next()) _e = W(le, w, fe, _e.value, B), _e !== null && (e && _e.alternate !== null && le.delete(_e.key === null ? fe : _e.key), y = l(_e, y, fe), se === null ? J = _e : se.sibling = _e, se = _e);
      return e && le.forEach(function(Wd) {
        return t(w, Wd);
      }), Oe && Ln(w, fe), J;
    }
    function be(w, y, x, B) {
      if (typeof x == "object" && x !== null && x.type === re && x.key === null && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Q:
            e: {
              for (var J = x.key, se = y; se !== null; ) {
                if (se.key === J) {
                  if (J = x.type, J === re) {
                    if (se.tag === 7) {
                      n(w, se.sibling), y = s(se, x.props.children), y.return = w, w = y;
                      break e;
                    }
                  } else if (se.elementType === J || typeof J == "object" && J !== null && J.$$typeof === Pe && Ha(J) === se.type) {
                    n(w, se.sibling), y = s(se, x.props), y.ref = Wr(w, se, x), y.return = w, w = y;
                    break e;
                  }
                  n(w, se);
                  break;
                } else t(w, se);
                se = se.sibling;
              }
              x.type === re ? (y = $n(x.props.children, w.mode, B, x.key), y.return = w, w = y) : (B = ds(x.type, x.key, x.props, null, w.mode, B), B.ref = Wr(w, y, x), B.return = w, w = B);
            }
            return c(w);
          case H:
            e: {
              for (se = x.key; y !== null; ) {
                if (y.key === se) if (y.tag === 4 && y.stateNode.containerInfo === x.containerInfo && y.stateNode.implementation === x.implementation) {
                  n(w, y.sibling), y = s(y, x.children || []), y.return = w, w = y;
                  break e;
                } else {
                  n(w, y);
                  break;
                }
                else t(w, y);
                y = y.sibling;
              }
              y = lo(x, w.mode, B), y.return = w, w = y;
            }
            return c(w);
          case Pe:
            return se = x._init, be(w, y, se(x._payload), B);
        }
        if ($e(x)) return q(w, y, x, B);
        if (ee(x)) return Y(w, y, x, B);
        Vi(w, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" ? (x = "" + x, y !== null && y.tag === 6 ? (n(w, y.sibling), y = s(y, x), y.return = w, w = y) : (n(w, y), y = so(x, w.mode, B), y.return = w, w = y), c(w)) : n(w, y);
    }
    return be;
  }
  var ar = Wa(!0), Ka = Wa(!1), Hi = mn(null), Wi = null, ur = null, ml = null;
  function vl() {
    ml = ur = Wi = null;
  }
  function yl(e) {
    var t = Hi.current;
    ze(Hi), e._currentValue = t;
  }
  function gl(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function cr(e, t) {
    Wi = e, ml = ur = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (gt = !0), e.firstContext = null);
  }
  function Mt(e) {
    var t = e._currentValue;
    if (ml !== e) if (e = { context: e, memoizedValue: t, next: null }, ur === null) {
      if (Wi === null) throw Error(o(308));
      ur = e, Wi.dependencies = { lanes: 0, firstContext: e };
    } else ur = ur.next = e;
    return t;
  }
  var An = null;
  function kl(e) {
    An === null ? An = [e] : An.push(e);
  }
  function Qa(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n, kl(t)) : (n.next = s.next, s.next = n), t.interleaved = n, rn(e, r);
  }
  function rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var gn = !1;
  function wl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ga(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function sn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function kn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Se & 2) !== 0) {
      var s = r.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), r.pending = t, rn(e, n);
    }
    return s = r.interleaved, s === null ? (t.next = t, kl(r)) : (t.next = s.next, s.next = t), r.interleaved = t, rn(e, n);
  }
  function Ki(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Is(e, n);
    }
  }
  function qa(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var s = null, l = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var c = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          l === null ? s = l = c : l = l.next = c, n = n.next;
        } while (n !== null);
        l === null ? s = l = t : l = l.next = t;
      } else s = l = t;
      n = { baseState: r.baseState, firstBaseUpdate: s, lastBaseUpdate: l, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Qi(e, t, n, r) {
    var s = e.updateQueue;
    gn = !1;
    var l = s.firstBaseUpdate, c = s.lastBaseUpdate, h = s.shared.pending;
    if (h !== null) {
      s.shared.pending = null;
      var m = h, E = m.next;
      m.next = null, c === null ? l = E : c.next = E, c = m;
      var M = e.alternate;
      M !== null && (M = M.updateQueue, h = M.lastBaseUpdate, h !== c && (h === null ? M.firstBaseUpdate = E : h.next = E, M.lastBaseUpdate = m));
    }
    if (l !== null) {
      var z = s.baseState;
      c = 0, M = E = m = null, h = l;
      do {
        var N = h.lane, W = h.eventTime;
        if ((r & N) === N) {
          M !== null && (M = M.next = {
            eventTime: W,
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          });
          e: {
            var q = e, Y = h;
            switch (N = t, W = n, Y.tag) {
              case 1:
                if (q = Y.payload, typeof q == "function") {
                  z = q.call(W, z, N);
                  break e;
                }
                z = q;
                break e;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = Y.payload, N = typeof q == "function" ? q.call(W, z, N) : q, N == null) break e;
                z = V({}, z, N);
                break e;
              case 2:
                gn = !0;
            }
          }
          h.callback !== null && h.lane !== 0 && (e.flags |= 64, N = s.effects, N === null ? s.effects = [h] : N.push(h));
        } else W = { eventTime: W, lane: N, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, M === null ? (E = M = W, m = z) : M = M.next = W, c |= N;
        if (h = h.next, h === null) {
          if (h = s.shared.pending, h === null) break;
          N = h, h = N.next, N.next = null, s.lastBaseUpdate = N, s.shared.pending = null;
        }
      } while (!0);
      if (M === null && (m = z), s.baseState = m, s.firstBaseUpdate = E, s.lastBaseUpdate = M, t = s.shared.interleaved, t !== null) {
        s = t;
        do
          c |= s.lane, s = s.next;
        while (s !== t);
      } else l === null && (s.shared.lanes = 0);
      Fn |= c, e.lanes = c, e.memoizedState = z;
    }
  }
  function Ya(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], s = r.callback;
      if (s !== null) {
        if (r.callback = null, r = n, typeof s != "function") throw Error(o(191, s));
        s.call(r);
      }
    }
  }
  var Kr = {}, Gt = mn(Kr), Qr = mn(Kr), Gr = mn(Kr);
  function In(e) {
    if (e === Kr) throw Error(o(174));
    return e;
  }
  function xl(e, t) {
    switch (Le(Gr, t), Le(Qr, e), Le(Gt, Kr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Cn(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Cn(t, e);
    }
    ze(Gt), Le(Gt, t);
  }
  function fr() {
    ze(Gt), ze(Qr), ze(Gr);
  }
  function Xa(e) {
    In(Gr.current);
    var t = In(Gt.current), n = Cn(t, e.type);
    t !== n && (Le(Qr, e), Le(Gt, n));
  }
  function Sl(e) {
    Qr.current === e && (ze(Gt), ze(Qr));
  }
  var Ve = mn(0);
  function Gi(e) {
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
  var El = [];
  function _l() {
    for (var e = 0; e < El.length; e++) El[e]._workInProgressVersionPrimary = null;
    El.length = 0;
  }
  var qi = b.ReactCurrentDispatcher, Tl = b.ReactCurrentBatchConfig, zn = 0, He = null, nt = null, it = null, Yi = !1, qr = !1, Yr = 0, dd = 0;
  function ct() {
    throw Error(o(321));
  }
  function jl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!zt(e[n], t[n])) return !1;
    return !0;
  }
  function Cl(e, t, n, r, s, l) {
    if (zn = l, He = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, qi.current = e === null || e.memoizedState === null ? vd : yd, e = n(r, s), qr) {
      l = 0;
      do {
        if (qr = !1, Yr = 0, 25 <= l) throw Error(o(301));
        l += 1, it = nt = null, t.updateQueue = null, qi.current = gd, e = n(r, s);
      } while (qr);
    }
    if (qi.current = Zi, t = nt !== null && nt.next !== null, zn = 0, it = nt = He = null, Yi = !1, t) throw Error(o(300));
    return e;
  }
  function Nl() {
    var e = Yr !== 0;
    return Yr = 0, e;
  }
  function qt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return it === null ? He.memoizedState = it = e : it = it.next = e, it;
  }
  function Rt() {
    if (nt === null) {
      var e = He.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = nt.next;
    var t = it === null ? He.memoizedState : it.next;
    if (t !== null) it = t, nt = e;
    else {
      if (e === null) throw Error(o(310));
      nt = e, e = { memoizedState: nt.memoizedState, baseState: nt.baseState, baseQueue: nt.baseQueue, queue: nt.queue, next: null }, it === null ? He.memoizedState = it = e : it = it.next = e;
    }
    return it;
  }
  function Xr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ml(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = nt, s = r.baseQueue, l = n.pending;
    if (l !== null) {
      if (s !== null) {
        var c = s.next;
        s.next = l.next, l.next = c;
      }
      r.baseQueue = s = l, n.pending = null;
    }
    if (s !== null) {
      l = s.next, r = r.baseState;
      var h = c = null, m = null, E = l;
      do {
        var M = E.lane;
        if ((zn & M) === M) m !== null && (m = m.next = { lane: 0, action: E.action, hasEagerState: E.hasEagerState, eagerState: E.eagerState, next: null }), r = E.hasEagerState ? E.eagerState : e(r, E.action);
        else {
          var z = {
            lane: M,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null
          };
          m === null ? (h = m = z, c = r) : m = m.next = z, He.lanes |= M, Fn |= M;
        }
        E = E.next;
      } while (E !== null && E !== l);
      m === null ? c = r : m.next = h, zt(r, t.memoizedState) || (gt = !0), t.memoizedState = r, t.baseState = c, t.baseQueue = m, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      s = e;
      do
        l = s.lane, He.lanes |= l, Fn |= l, s = s.next;
      while (s !== e);
    } else s === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Rl(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, s = n.pending, l = t.memoizedState;
    if (s !== null) {
      n.pending = null;
      var c = s = s.next;
      do
        l = e(l, c.action), c = c.next;
      while (c !== s);
      zt(l, t.memoizedState) || (gt = !0), t.memoizedState = l, t.baseQueue === null && (t.baseState = l), n.lastRenderedState = l;
    }
    return [l, r];
  }
  function Ja() {
  }
  function Za(e, t) {
    var n = He, r = Rt(), s = t(), l = !zt(r.memoizedState, s);
    if (l && (r.memoizedState = s, gt = !0), r = r.queue, Pl(tu.bind(null, n, r, e), [e]), r.getSnapshot !== t || l || it !== null && it.memoizedState.tag & 1) {
      if (n.flags |= 2048, Jr(9, eu.bind(null, n, r, s, t), void 0, null), st === null) throw Error(o(349));
      (zn & 30) !== 0 || ba(n, t, s);
    }
    return s;
  }
  function ba(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = He.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, He.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function eu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, nu(t) && ru(e);
  }
  function tu(e, t, n) {
    return n(function() {
      nu(t) && ru(e);
    });
  }
  function nu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !zt(e, n);
    } catch {
      return !0;
    }
  }
  function ru(e) {
    var t = rn(e, 1);
    t !== null && $t(t, e, 1, -1);
  }
  function iu(e) {
    var t = qt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Xr, lastRenderedState: e }, t.queue = e, e = e.dispatch = md.bind(null, He, e), [t.memoizedState, e];
  }
  function Jr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = He.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, He.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function su() {
    return Rt().memoizedState;
  }
  function Xi(e, t, n, r) {
    var s = qt();
    He.flags |= e, s.memoizedState = Jr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Ji(e, t, n, r) {
    var s = Rt();
    r = r === void 0 ? null : r;
    var l = void 0;
    if (nt !== null) {
      var c = nt.memoizedState;
      if (l = c.destroy, r !== null && jl(r, c.deps)) {
        s.memoizedState = Jr(t, n, l, r);
        return;
      }
    }
    He.flags |= e, s.memoizedState = Jr(1 | t, n, l, r);
  }
  function lu(e, t) {
    return Xi(8390656, 8, e, t);
  }
  function Pl(e, t) {
    return Ji(2048, 8, e, t);
  }
  function ou(e, t) {
    return Ji(4, 2, e, t);
  }
  function au(e, t) {
    return Ji(4, 4, e, t);
  }
  function uu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function cu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ji(4, 4, uu.bind(null, t, e), n);
  }
  function Ll() {
  }
  function fu(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && jl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function du(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && jl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function hu(e, t, n) {
    return (zn & 21) === 0 ? (e.baseState && (e.baseState = !1, gt = !0), e.memoizedState = n) : (zt(n, t) || (n = Ho(), He.lanes |= n, Fn |= n, e.baseState = !0), t);
  }
  function hd(e, t) {
    var n = Ne;
    Ne = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Tl.transition;
    Tl.transition = {};
    try {
      e(!1), t();
    } finally {
      Ne = n, Tl.transition = r;
    }
  }
  function pu() {
    return Rt().memoizedState;
  }
  function pd(e, t, n) {
    var r = En(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, mu(e)) vu(t, n);
    else if (n = Qa(e, t, n, r), n !== null) {
      var s = mt();
      $t(n, e, r, s), yu(n, t, r);
    }
  }
  function md(e, t, n) {
    var r = En(e), s = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (mu(e)) vu(t, s);
    else {
      var l = e.alternate;
      if (e.lanes === 0 && (l === null || l.lanes === 0) && (l = t.lastRenderedReducer, l !== null)) try {
        var c = t.lastRenderedState, h = l(c, n);
        if (s.hasEagerState = !0, s.eagerState = h, zt(h, c)) {
          var m = t.interleaved;
          m === null ? (s.next = s, kl(t)) : (s.next = m.next, m.next = s), t.interleaved = s;
          return;
        }
      } catch {
      }
      n = Qa(e, t, s, r), n !== null && (s = mt(), $t(n, e, r, s), yu(n, t, r));
    }
  }
  function mu(e) {
    var t = e.alternate;
    return e === He || t !== null && t === He;
  }
  function vu(e, t) {
    qr = Yi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function yu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Is(e, n);
    }
  }
  var Zi = { readContext: Mt, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, vd = { readContext: Mt, useCallback: function(e, t) {
    return qt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Mt, useEffect: lu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Xi(
      4194308,
      4,
      uu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Xi(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Xi(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = qt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = qt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = pd.bind(null, He, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = qt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: iu, useDebugValue: Ll, useDeferredValue: function(e) {
    return qt().memoizedState = e;
  }, useTransition: function() {
    var e = iu(!1), t = e[0];
    return e = hd.bind(null, e[1]), qt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = He, s = qt();
    if (Oe) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), st === null) throw Error(o(349));
      (zn & 30) !== 0 || ba(r, t, n);
    }
    s.memoizedState = n;
    var l = { value: n, getSnapshot: t };
    return s.queue = l, lu(tu.bind(
      null,
      r,
      l,
      e
    ), [e]), r.flags |= 2048, Jr(9, eu.bind(null, r, l, n, t), void 0, null), n;
  }, useId: function() {
    var e = qt(), t = st.identifierPrefix;
    if (Oe) {
      var n = nn, r = tn;
      n = (r & ~(1 << 32 - It(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Yr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = dd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, yd = {
    readContext: Mt,
    useCallback: fu,
    useContext: Mt,
    useEffect: Pl,
    useImperativeHandle: cu,
    useInsertionEffect: ou,
    useLayoutEffect: au,
    useMemo: du,
    useReducer: Ml,
    useRef: su,
    useState: function() {
      return Ml(Xr);
    },
    useDebugValue: Ll,
    useDeferredValue: function(e) {
      var t = Rt();
      return hu(t, nt.memoizedState, e);
    },
    useTransition: function() {
      var e = Ml(Xr)[0], t = Rt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ja,
    useSyncExternalStore: Za,
    useId: pu,
    unstable_isNewReconciler: !1
  }, gd = { readContext: Mt, useCallback: fu, useContext: Mt, useEffect: Pl, useImperativeHandle: cu, useInsertionEffect: ou, useLayoutEffect: au, useMemo: du, useReducer: Rl, useRef: su, useState: function() {
    return Rl(Xr);
  }, useDebugValue: Ll, useDeferredValue: function(e) {
    var t = Rt();
    return nt === null ? t.memoizedState = e : hu(t, nt.memoizedState, e);
  }, useTransition: function() {
    var e = Rl(Xr)[0], t = Rt().memoizedState;
    return [e, t];
  }, useMutableSource: Ja, useSyncExternalStore: Za, useId: pu, unstable_isNewReconciler: !1 };
  function Ot(e, t) {
    if (e && e.defaultProps) {
      t = V({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Al(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : V({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var bi = { isMounted: function(e) {
    return (e = e._reactInternals) ? Nn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), s = En(e), l = sn(r, s);
    l.payload = t, n != null && (l.callback = n), t = kn(e, l, s), t !== null && ($t(t, e, s, r), Ki(t, e, s));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), s = En(e), l = sn(r, s);
    l.tag = 1, l.payload = t, n != null && (l.callback = n), t = kn(e, l, s), t !== null && ($t(t, e, s, r), Ki(t, e, s));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = mt(), r = En(e), s = sn(n, r);
    s.tag = 2, t != null && (s.callback = t), t = kn(e, s, r), t !== null && ($t(t, e, r, n), Ki(t, e, r));
  } };
  function gu(e, t, n, r, s, l, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, l, c) : t.prototype && t.prototype.isPureReactComponent ? !Or(n, r) || !Or(s, l) : !0;
  }
  function ku(e, t, n) {
    var r = !1, s = vn, l = t.contextType;
    return typeof l == "object" && l !== null ? l = Mt(l) : (s = yt(t) ? Rn : ut.current, r = t.contextTypes, l = (r = r != null) ? ir(e, s) : vn), t = new t(n, l), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = bi, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = s, e.__reactInternalMemoizedMaskedChildContext = l), t;
  }
  function wu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && bi.enqueueReplaceState(t, t.state, null);
  }
  function Il(e, t, n, r) {
    var s = e.stateNode;
    s.props = n, s.state = e.memoizedState, s.refs = {}, wl(e);
    var l = t.contextType;
    typeof l == "object" && l !== null ? s.context = Mt(l) : (l = yt(t) ? Rn : ut.current, s.context = ir(e, l)), s.state = e.memoizedState, l = t.getDerivedStateFromProps, typeof l == "function" && (Al(e, t, l, n), s.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), t !== s.state && bi.enqueueReplaceState(s, s.state, null), Qi(e, n, s, r), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function dr(e, t) {
    try {
      var n = "", r = t;
      do
        n += pe(r), r = r.return;
      while (r);
      var s = n;
    } catch (l) {
      s = `
Error generating stack: ` + l.message + `
` + l.stack;
    }
    return { value: e, source: t, stack: s, digest: null };
  }
  function zl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Fl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var kd = typeof WeakMap == "function" ? WeakMap : Map;
  function xu(e, t, n) {
    n = sn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ls || (ls = !0, Jl = r), Fl(e, t);
    }, n;
  }
  function Su(e, t, n) {
    n = sn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var s = t.value;
      n.payload = function() {
        return r(s);
      }, n.callback = function() {
        Fl(e, t);
      };
    }
    var l = e.stateNode;
    return l !== null && typeof l.componentDidCatch == "function" && (n.callback = function() {
      Fl(e, t), typeof r != "function" && (xn === null ? xn = /* @__PURE__ */ new Set([this]) : xn.add(this));
      var c = t.stack;
      this.componentDidCatch(t.value, { componentStack: c !== null ? c : "" });
    }), n;
  }
  function Eu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new kd();
      var s = /* @__PURE__ */ new Set();
      r.set(t, s);
    } else s = r.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), r.set(t, s));
    s.has(n) || (s.add(n), e = Ad.bind(null, e, t, n), t.then(e, e));
  }
  function _u(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Tu(e, t, n, r, s) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = sn(-1, 1), t.tag = 2, kn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = s, e);
  }
  var wd = b.ReactCurrentOwner, gt = !1;
  function pt(e, t, n, r) {
    t.child = e === null ? Ka(t, null, n, r) : ar(t, e.child, n, r);
  }
  function ju(e, t, n, r, s) {
    n = n.render;
    var l = t.ref;
    return cr(t, s), r = Cl(e, t, n, r, l, s), n = Nl(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, ln(e, t, s)) : (Oe && n && cl(t), t.flags |= 1, pt(e, t, r, s), t.child);
  }
  function Cu(e, t, n, r, s) {
    if (e === null) {
      var l = n.type;
      return typeof l == "function" && !io(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = l, Nu(e, t, l, r, s)) : (e = ds(n.type, null, r, t, t.mode, s), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (l = e.child, (e.lanes & s) === 0) {
      var c = l.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Or, n(c, r) && e.ref === t.ref) return ln(e, t, s);
    }
    return t.flags |= 1, e = Tn(l, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Nu(e, t, n, r, s) {
    if (e !== null) {
      var l = e.memoizedProps;
      if (Or(l, r) && e.ref === t.ref) if (gt = !1, t.pendingProps = r = l, (e.lanes & s) !== 0) (e.flags & 131072) !== 0 && (gt = !0);
      else return t.lanes = e.lanes, ln(e, t, s);
    }
    return Ol(e, t, n, r, s);
  }
  function Mu(e, t, n) {
    var r = t.pendingProps, s = r.children, l = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Le(pr, Tt), Tt |= n;
    else {
      if ((n & 1073741824) === 0) return e = l !== null ? l.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Le(pr, Tt), Tt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = l !== null ? l.baseLanes : n, Le(pr, Tt), Tt |= r;
    }
    else l !== null ? (r = l.baseLanes | n, t.memoizedState = null) : r = n, Le(pr, Tt), Tt |= r;
    return pt(e, t, s, n), t.child;
  }
  function Ru(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ol(e, t, n, r, s) {
    var l = yt(n) ? Rn : ut.current;
    return l = ir(t, l), cr(t, s), n = Cl(e, t, n, r, l, s), r = Nl(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, ln(e, t, s)) : (Oe && r && cl(t), t.flags |= 1, pt(e, t, n, s), t.child);
  }
  function Pu(e, t, n, r, s) {
    if (yt(n)) {
      var l = !0;
      Oi(t);
    } else l = !1;
    if (cr(t, s), t.stateNode === null) ts(e, t), ku(t, n, r), Il(t, n, r, s), r = !0;
    else if (e === null) {
      var c = t.stateNode, h = t.memoizedProps;
      c.props = h;
      var m = c.context, E = n.contextType;
      typeof E == "object" && E !== null ? E = Mt(E) : (E = yt(n) ? Rn : ut.current, E = ir(t, E));
      var M = n.getDerivedStateFromProps, z = typeof M == "function" || typeof c.getSnapshotBeforeUpdate == "function";
      z || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (h !== r || m !== E) && wu(t, c, r, E), gn = !1;
      var N = t.memoizedState;
      c.state = N, Qi(t, r, c, s), m = t.memoizedState, h !== r || N !== m || vt.current || gn ? (typeof M == "function" && (Al(t, n, M, r), m = t.memoizedState), (h = gn || gu(t, n, h, r, N, m, E)) ? (z || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = m), c.props = r, c.state = m, c.context = E, r = h) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      c = t.stateNode, Ga(e, t), h = t.memoizedProps, E = t.type === t.elementType ? h : Ot(t.type, h), c.props = E, z = t.pendingProps, N = c.context, m = n.contextType, typeof m == "object" && m !== null ? m = Mt(m) : (m = yt(n) ? Rn : ut.current, m = ir(t, m));
      var W = n.getDerivedStateFromProps;
      (M = typeof W == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (h !== z || N !== m) && wu(t, c, r, m), gn = !1, N = t.memoizedState, c.state = N, Qi(t, r, c, s);
      var q = t.memoizedState;
      h !== z || N !== q || vt.current || gn ? (typeof W == "function" && (Al(t, n, W, r), q = t.memoizedState), (E = gn || gu(t, n, E, r, N, q, m) || !1) ? (M || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(r, q, m), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(r, q, m)), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || h === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = q), c.props = r, c.state = q, c.context = m, r = E) : (typeof c.componentDidUpdate != "function" || h === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Dl(e, t, n, r, l, s);
  }
  function Dl(e, t, n, r, s, l) {
    Ru(e, t);
    var c = (t.flags & 128) !== 0;
    if (!r && !c) return s && Fa(t, n, !1), ln(e, t, l);
    r = t.stateNode, wd.current = t;
    var h = c && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && c ? (t.child = ar(t, e.child, null, l), t.child = ar(t, null, h, l)) : pt(e, t, h, l), t.memoizedState = r.state, s && Fa(t, n, !0), t.child;
  }
  function Lu(e) {
    var t = e.stateNode;
    t.pendingContext ? Ia(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ia(e, t.context, !1), xl(e, t.containerInfo);
  }
  function Au(e, t, n, r, s) {
    return or(), pl(s), t.flags |= 256, pt(e, t, n, r), t.child;
  }
  var Bl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function $l(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Iu(e, t, n) {
    var r = t.pendingProps, s = Ve.current, l = !1, c = (t.flags & 128) !== 0, h;
    if ((h = c) || (h = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0), h ? (l = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1), Le(Ve, s & 1), e === null)
      return hl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (c = r.children, e = r.fallback, l ? (r = t.mode, l = t.child, c = { mode: "hidden", children: c }, (r & 1) === 0 && l !== null ? (l.childLanes = 0, l.pendingProps = c) : l = hs(c, r, 0, null), e = $n(e, r, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = $l(n), t.memoizedState = Bl, e) : Ul(t, c));
    if (s = e.memoizedState, s !== null && (h = s.dehydrated, h !== null)) return xd(e, t, c, r, h, s, n);
    if (l) {
      l = r.fallback, c = t.mode, s = e.child, h = s.sibling;
      var m = { mode: "hidden", children: r.children };
      return (c & 1) === 0 && t.child !== s ? (r = t.child, r.childLanes = 0, r.pendingProps = m, t.deletions = null) : (r = Tn(s, m), r.subtreeFlags = s.subtreeFlags & 14680064), h !== null ? l = Tn(h, l) : (l = $n(l, c, n, null), l.flags |= 2), l.return = t, r.return = t, r.sibling = l, t.child = r, r = l, l = t.child, c = e.child.memoizedState, c = c === null ? $l(n) : { baseLanes: c.baseLanes | n, cachePool: null, transitions: c.transitions }, l.memoizedState = c, l.childLanes = e.childLanes & ~n, t.memoizedState = Bl, r;
    }
    return l = e.child, e = l.sibling, r = Tn(l, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Ul(e, t) {
    return t = hs({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function es(e, t, n, r) {
    return r !== null && pl(r), ar(t, e.child, null, n), e = Ul(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function xd(e, t, n, r, s, l, c) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = zl(Error(o(422))), es(e, t, c, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (l = r.fallback, s = t.mode, r = hs({ mode: "visible", children: r.children }, s, 0, null), l = $n(l, s, c, null), l.flags |= 2, r.return = t, l.return = t, r.sibling = l, t.child = r, (t.mode & 1) !== 0 && ar(t, e.child, null, c), t.child.memoizedState = $l(c), t.memoizedState = Bl, l);
    if ((t.mode & 1) === 0) return es(e, t, c, null);
    if (s.data === "$!") {
      if (r = s.nextSibling && s.nextSibling.dataset, r) var h = r.dgst;
      return r = h, l = Error(o(419)), r = zl(l, r, void 0), es(e, t, c, r);
    }
    if (h = (c & e.childLanes) !== 0, gt || h) {
      if (r = st, r !== null) {
        switch (c & -c) {
          case 4:
            s = 2;
            break;
          case 16:
            s = 8;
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
            s = 32;
            break;
          case 536870912:
            s = 268435456;
            break;
          default:
            s = 0;
        }
        s = (s & (r.suspendedLanes | c)) !== 0 ? 0 : s, s !== 0 && s !== l.retryLane && (l.retryLane = s, rn(e, s), $t(r, e, s, -1));
      }
      return ro(), r = zl(Error(o(421))), es(e, t, c, r);
    }
    return s.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Id.bind(null, e), s._reactRetry = t, null) : (e = l.treeContext, _t = pn(s.nextSibling), Et = t, Oe = !0, Ft = null, e !== null && (Ct[Nt++] = tn, Ct[Nt++] = nn, Ct[Nt++] = Pn, tn = e.id, nn = e.overflow, Pn = t), t = Ul(t, r.children), t.flags |= 4096, t);
  }
  function zu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), gl(e.return, t, n);
  }
  function Vl(e, t, n, r, s) {
    var l = e.memoizedState;
    l === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: s } : (l.isBackwards = t, l.rendering = null, l.renderingStartTime = 0, l.last = r, l.tail = n, l.tailMode = s);
  }
  function Fu(e, t, n) {
    var r = t.pendingProps, s = r.revealOrder, l = r.tail;
    if (pt(e, t, r.children, n), r = Ve.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && zu(e, n, t);
        else if (e.tag === 19) zu(e, n, t);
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
    if (Le(Ve, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (s) {
      case "forwards":
        for (n = t.child, s = null; n !== null; ) e = n.alternate, e !== null && Gi(e) === null && (s = n), n = n.sibling;
        n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), Vl(t, !1, s, n, l);
        break;
      case "backwards":
        for (n = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && Gi(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = n, n = s, s = e;
        }
        Vl(t, !0, n, null, l);
        break;
      case "together":
        Vl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ts(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function ln(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Fn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = Tn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Tn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Sd(e, t, n) {
    switch (t.tag) {
      case 3:
        Lu(t), or();
        break;
      case 5:
        Xa(t);
        break;
      case 1:
        yt(t.type) && Oi(t);
        break;
      case 4:
        xl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, s = t.memoizedProps.value;
        Le(Hi, r._currentValue), r._currentValue = s;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Le(Ve, Ve.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Iu(e, t, n) : (Le(Ve, Ve.current & 1), e = ln(e, t, n), e !== null ? e.sibling : null);
        Le(Ve, Ve.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Fu(e, t, n);
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Le(Ve, Ve.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Mu(e, t, n);
    }
    return ln(e, t, n);
  }
  var Ou, Hl, Du, Bu;
  Ou = function(e, t) {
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
  }, Hl = function() {
  }, Du = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
      e = t.stateNode, In(Gt.current);
      var l = null;
      switch (n) {
        case "input":
          s = ne(e, s), r = ne(e, r), l = [];
          break;
        case "select":
          s = V({}, s, { value: void 0 }), r = V({}, r, { value: void 0 }), l = [];
          break;
        case "textarea":
          s = jt(e, s), r = jt(e, r), l = [];
          break;
        default:
          typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ii);
      }
      ye(n, r);
      var c;
      n = null;
      for (E in s) if (!r.hasOwnProperty(E) && s.hasOwnProperty(E) && s[E] != null) if (E === "style") {
        var h = s[E];
        for (c in h) h.hasOwnProperty(c) && (n || (n = {}), n[c] = "");
      } else E !== "dangerouslySetInnerHTML" && E !== "children" && E !== "suppressContentEditableWarning" && E !== "suppressHydrationWarning" && E !== "autoFocus" && (f.hasOwnProperty(E) ? l || (l = []) : (l = l || []).push(E, null));
      for (E in r) {
        var m = r[E];
        if (h = s?.[E], r.hasOwnProperty(E) && m !== h && (m != null || h != null)) if (E === "style") if (h) {
          for (c in h) !h.hasOwnProperty(c) || m && m.hasOwnProperty(c) || (n || (n = {}), n[c] = "");
          for (c in m) m.hasOwnProperty(c) && h[c] !== m[c] && (n || (n = {}), n[c] = m[c]);
        } else n || (l || (l = []), l.push(
          E,
          n
        )), n = m;
        else E === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, h = h ? h.__html : void 0, m != null && h !== m && (l = l || []).push(E, m)) : E === "children" ? typeof m != "string" && typeof m != "number" || (l = l || []).push(E, "" + m) : E !== "suppressContentEditableWarning" && E !== "suppressHydrationWarning" && (f.hasOwnProperty(E) ? (m != null && E === "onScroll" && Ie("scroll", e), l || h === m || (l = [])) : (l = l || []).push(E, m));
      }
      n && (l = l || []).push("style", n);
      var E = l;
      (t.updateQueue = E) && (t.flags |= 4);
    }
  }, Bu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Zr(e, t) {
    if (!Oe) switch (e.tailMode) {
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
  function ft(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var s = e.child; s !== null; ) n |= s.lanes | s.childLanes, r |= s.subtreeFlags & 14680064, r |= s.flags & 14680064, s.return = e, s = s.sibling;
    else for (s = e.child; s !== null; ) n |= s.lanes | s.childLanes, r |= s.subtreeFlags, r |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Ed(e, t, n) {
    var r = t.pendingProps;
    switch (fl(t), t.tag) {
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
        return ft(t), null;
      case 1:
        return yt(t.type) && Fi(), ft(t), null;
      case 3:
        return r = t.stateNode, fr(), ze(vt), ze(ut), _l(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ui(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ft !== null && (eo(Ft), Ft = null))), Hl(e, t), ft(t), null;
      case 5:
        Sl(t);
        var s = In(Gr.current);
        if (n = t.type, e !== null && t.stateNode != null) Du(e, t, n, r, s), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return ft(t), null;
          }
          if (e = In(Gt.current), Ui(t)) {
            r = t.stateNode, n = t.type;
            var l = t.memoizedProps;
            switch (r[Qt] = t, r[Vr] = l, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Ie("cancel", r), Ie("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ie("load", r);
                break;
              case "video":
              case "audio":
                for (s = 0; s < Br.length; s++) Ie(Br[s], r);
                break;
              case "source":
                Ie("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Ie(
                  "error",
                  r
                ), Ie("load", r);
                break;
              case "details":
                Ie("toggle", r);
                break;
              case "input":
                ve(r, l), Ie("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!l.multiple }, Ie("invalid", r);
                break;
              case "textarea":
                Ue(r, l), Ie("invalid", r);
            }
            ye(n, l), s = null;
            for (var c in l) if (l.hasOwnProperty(c)) {
              var h = l[c];
              c === "children" ? typeof h == "string" ? r.textContent !== h && (l.suppressHydrationWarning !== !0 && Ai(r.textContent, h, e), s = ["children", h]) : typeof h == "number" && r.textContent !== "" + h && (l.suppressHydrationWarning !== !0 && Ai(
                r.textContent,
                h,
                e
              ), s = ["children", "" + h]) : f.hasOwnProperty(c) && h != null && c === "onScroll" && Ie("scroll", r);
            }
            switch (n) {
              case "input":
                ce(r), Qe(r, l, !0);
                break;
              case "textarea":
                ce(r), Je(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof l.onClick == "function" && (r.onclick = Ii);
            }
            r = s, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            c = s.nodeType === 9 ? s : s.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ut(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = c.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = c.createElement(n, { is: r.is }) : (e = c.createElement(n), n === "select" && (c = e, r.multiple ? c.multiple = !0 : r.size && (c.size = r.size))) : e = c.createElementNS(e, n), e[Qt] = t, e[Vr] = r, Ou(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (c = ke(n, r), n) {
                case "dialog":
                  Ie("cancel", e), Ie("close", e), s = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ie("load", e), s = r;
                  break;
                case "video":
                case "audio":
                  for (s = 0; s < Br.length; s++) Ie(Br[s], e);
                  s = r;
                  break;
                case "source":
                  Ie("error", e), s = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Ie(
                    "error",
                    e
                  ), Ie("load", e), s = r;
                  break;
                case "details":
                  Ie("toggle", e), s = r;
                  break;
                case "input":
                  ve(e, r), s = ne(e, r), Ie("invalid", e);
                  break;
                case "option":
                  s = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, s = V({}, r, { value: void 0 }), Ie("invalid", e);
                  break;
                case "textarea":
                  Ue(e, r), s = jt(e, r), Ie("invalid", e);
                  break;
                default:
                  s = r;
              }
              ye(n, s), h = s;
              for (l in h) if (h.hasOwnProperty(l)) {
                var m = h[l];
                l === "style" ? Jt(e, m) : l === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, m != null && Xt(e, m)) : l === "children" ? typeof m == "string" ? (n !== "textarea" || m !== "") && Vt(e, m) : typeof m == "number" && Vt(e, "" + m) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (f.hasOwnProperty(l) ? m != null && l === "onScroll" && Ie("scroll", e) : m != null && K(e, l, m, c));
              }
              switch (n) {
                case "input":
                  ce(e), Qe(e, r, !1);
                  break;
                case "textarea":
                  ce(e), Je(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + U(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, l = r.value, l != null ? Xe(e, !!r.multiple, l, !1) : r.defaultValue != null && Xe(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof s.onClick == "function" && (e.onclick = Ii);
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
        return ft(t), null;
      case 6:
        if (e && t.stateNode != null) Bu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = In(Gr.current), In(Gt.current), Ui(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Qt] = t, (l = r.nodeValue !== n) && (e = Et, e !== null)) switch (e.tag) {
              case 3:
                Ai(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ai(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            l && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Qt] = t, t.stateNode = r;
        }
        return ft(t), null;
      case 13:
        if (ze(Ve), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Oe && _t !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Va(), or(), t.flags |= 98560, l = !1;
          else if (l = Ui(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
              l[Qt] = t;
            } else or(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ft(t), l = !1;
          } else Ft !== null && (eo(Ft), Ft = null), l = !0;
          if (!l) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ve.current & 1) !== 0 ? rt === 0 && (rt = 3) : ro())), t.updateQueue !== null && (t.flags |= 4), ft(t), null);
      case 4:
        return fr(), Hl(e, t), e === null && $r(t.stateNode.containerInfo), ft(t), null;
      case 10:
        return yl(t.type._context), ft(t), null;
      case 17:
        return yt(t.type) && Fi(), ft(t), null;
      case 19:
        if (ze(Ve), l = t.memoizedState, l === null) return ft(t), null;
        if (r = (t.flags & 128) !== 0, c = l.rendering, c === null) if (r) Zr(l, !1);
        else {
          if (rt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (c = Gi(e), c !== null) {
              for (t.flags |= 128, Zr(l, !1), r = c.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) l = n, e = r, l.flags &= 14680066, c = l.alternate, c === null ? (l.childLanes = 0, l.lanes = e, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = c.childLanes, l.lanes = c.lanes, l.child = c.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = c.memoizedProps, l.memoizedState = c.memoizedState, l.updateQueue = c.updateQueue, l.type = c.type, e = c.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Le(Ve, Ve.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          l.tail !== null && Ze() > mr && (t.flags |= 128, r = !0, Zr(l, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Gi(c), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Zr(l, !0), l.tail === null && l.tailMode === "hidden" && !c.alternate && !Oe) return ft(t), null;
          } else 2 * Ze() - l.renderingStartTime > mr && n !== 1073741824 && (t.flags |= 128, r = !0, Zr(l, !1), t.lanes = 4194304);
          l.isBackwards ? (c.sibling = t.child, t.child = c) : (n = l.last, n !== null ? n.sibling = c : t.child = c, l.last = c);
        }
        return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = Ze(), t.sibling = null, n = Ve.current, Le(Ve, r ? n & 1 | 2 : n & 1), t) : (ft(t), null);
      case 22:
      case 23:
        return no(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Tt & 1073741824) !== 0 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function _d(e, t) {
    switch (fl(t), t.tag) {
      case 1:
        return yt(t.type) && Fi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return fr(), ze(vt), ze(ut), _l(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Sl(t), null;
      case 13:
        if (ze(Ve), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          or();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ze(Ve), null;
      case 4:
        return fr(), null;
      case 10:
        return yl(t.type._context), null;
      case 22:
      case 23:
        return no(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ns = !1, dt = !1, Td = typeof WeakSet == "function" ? WeakSet : Set, G = null;
  function hr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ge(e, t, r);
    }
    else n.current = null;
  }
  function Wl(e, t, n) {
    try {
      n();
    } catch (r) {
      Ge(e, t, r);
    }
  }
  var $u = !1;
  function jd(e, t) {
    if (nl = Si, e = ga(), qs(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var s = r.anchorOffset, l = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, l.nodeType;
          } catch {
            n = null;
            break e;
          }
          var c = 0, h = -1, m = -1, E = 0, M = 0, z = e, N = null;
          t: for (; ; ) {
            for (var W; z !== n || s !== 0 && z.nodeType !== 3 || (h = c + s), z !== l || r !== 0 && z.nodeType !== 3 || (m = c + r), z.nodeType === 3 && (c += z.nodeValue.length), (W = z.firstChild) !== null; )
              N = z, z = W;
            for (; ; ) {
              if (z === e) break t;
              if (N === n && ++E === s && (h = c), N === l && ++M === r && (m = c), (W = z.nextSibling) !== null) break;
              z = N, N = z.parentNode;
            }
            z = W;
          }
          n = h === -1 || m === -1 ? null : { start: h, end: m };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (rl = { focusedElem: e, selectionRange: n }, Si = !1, G = t; G !== null; ) if (t = G, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, G = e;
    else for (; G !== null; ) {
      t = G;
      try {
        var q = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (q !== null) {
              var Y = q.memoizedProps, be = q.memoizedState, w = t.stateNode, y = w.getSnapshotBeforeUpdate(t.elementType === t.type ? Y : Ot(t.type, Y), be);
              w.__reactInternalSnapshotBeforeUpdate = y;
            }
            break;
          case 3:
            var x = t.stateNode.containerInfo;
            x.nodeType === 1 ? x.textContent = "" : x.nodeType === 9 && x.documentElement && x.removeChild(x.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(o(163));
        }
      } catch (B) {
        Ge(t, t.return, B);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, G = e;
        break;
      }
      G = t.return;
    }
    return q = $u, $u = !1, q;
  }
  function br(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var s = r = r.next;
      do {
        if ((s.tag & e) === e) {
          var l = s.destroy;
          s.destroy = void 0, l !== void 0 && Wl(t, n, l);
        }
        s = s.next;
      } while (s !== r);
    }
  }
  function rs(e, t) {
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
  function Kl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Uu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Uu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Qt], delete t[Vr], delete t[ol], delete t[ad], delete t[ud])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Vu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Hu(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Vu(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ql(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ii));
    else if (r !== 4 && (e = e.child, e !== null)) for (Ql(e, t, n), e = e.sibling; e !== null; ) Ql(e, t, n), e = e.sibling;
  }
  function Gl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Gl(e, t, n), e = e.sibling; e !== null; ) Gl(e, t, n), e = e.sibling;
  }
  var ot = null, Dt = !1;
  function wn(e, t, n) {
    for (n = n.child; n !== null; ) Wu(e, t, n), n = n.sibling;
  }
  function Wu(e, t, n) {
    if (Kt && typeof Kt.onCommitFiberUnmount == "function") try {
      Kt.onCommitFiberUnmount(vi, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        dt || hr(n, t);
      case 6:
        var r = ot, s = Dt;
        ot = null, wn(e, t, n), ot = r, Dt = s, ot !== null && (Dt ? (e = ot, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ot.removeChild(n.stateNode));
        break;
      case 18:
        ot !== null && (Dt ? (e = ot, n = n.stateNode, e.nodeType === 8 ? ll(e.parentNode, n) : e.nodeType === 1 && ll(e, n), Pr(e)) : ll(ot, n.stateNode));
        break;
      case 4:
        r = ot, s = Dt, ot = n.stateNode.containerInfo, Dt = !0, wn(e, t, n), ot = r, Dt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!dt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          s = r = r.next;
          do {
            var l = s, c = l.destroy;
            l = l.tag, c !== void 0 && ((l & 2) !== 0 || (l & 4) !== 0) && Wl(n, t, c), s = s.next;
          } while (s !== r);
        }
        wn(e, t, n);
        break;
      case 1:
        if (!dt && (hr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (h) {
          Ge(n, t, h);
        }
        wn(e, t, n);
        break;
      case 21:
        wn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (dt = (r = dt) || n.memoizedState !== null, wn(e, t, n), dt = r) : wn(e, t, n);
        break;
      default:
        wn(e, t, n);
    }
  }
  function Ku(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Td()), t.forEach(function(r) {
        var s = zd.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(s, s));
      });
    }
  }
  function Bt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var s = n[r];
      try {
        var l = e, c = t, h = c;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 5:
              ot = h.stateNode, Dt = !1;
              break e;
            case 3:
              ot = h.stateNode.containerInfo, Dt = !0;
              break e;
            case 4:
              ot = h.stateNode.containerInfo, Dt = !0;
              break e;
          }
          h = h.return;
        }
        if (ot === null) throw Error(o(160));
        Wu(l, c, s), ot = null, Dt = !1;
        var m = s.alternate;
        m !== null && (m.return = null), s.return = null;
      } catch (E) {
        Ge(s, t, E);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Qu(t, e), t = t.sibling;
  }
  function Qu(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Bt(t, e), Yt(e), r & 4) {
          try {
            br(3, e, e.return), rs(3, e);
          } catch (Y) {
            Ge(e, e.return, Y);
          }
          try {
            br(5, e, e.return);
          } catch (Y) {
            Ge(e, e.return, Y);
          }
        }
        break;
      case 1:
        Bt(t, e), Yt(e), r & 512 && n !== null && hr(n, n.return);
        break;
      case 5:
        if (Bt(t, e), Yt(e), r & 512 && n !== null && hr(n, n.return), e.flags & 32) {
          var s = e.stateNode;
          try {
            Vt(s, "");
          } catch (Y) {
            Ge(e, e.return, Y);
          }
        }
        if (r & 4 && (s = e.stateNode, s != null)) {
          var l = e.memoizedProps, c = n !== null ? n.memoizedProps : l, h = e.type, m = e.updateQueue;
          if (e.updateQueue = null, m !== null) try {
            h === "input" && l.type === "radio" && l.name != null && ge(s, l), ke(h, c);
            var E = ke(h, l);
            for (c = 0; c < m.length; c += 2) {
              var M = m[c], z = m[c + 1];
              M === "style" ? Jt(s, z) : M === "dangerouslySetInnerHTML" ? Xt(s, z) : M === "children" ? Vt(s, z) : K(s, M, z, E);
            }
            switch (h) {
              case "input":
                Te(s, l);
                break;
              case "textarea":
                Ce(s, l);
                break;
              case "select":
                var N = s._wrapperState.wasMultiple;
                s._wrapperState.wasMultiple = !!l.multiple;
                var W = l.value;
                W != null ? Xe(s, !!l.multiple, W, !1) : N !== !!l.multiple && (l.defaultValue != null ? Xe(
                  s,
                  !!l.multiple,
                  l.defaultValue,
                  !0
                ) : Xe(s, !!l.multiple, l.multiple ? [] : "", !1));
            }
            s[Vr] = l;
          } catch (Y) {
            Ge(e, e.return, Y);
          }
        }
        break;
      case 6:
        if (Bt(t, e), Yt(e), r & 4) {
          if (e.stateNode === null) throw Error(o(162));
          s = e.stateNode, l = e.memoizedProps;
          try {
            s.nodeValue = l;
          } catch (Y) {
            Ge(e, e.return, Y);
          }
        }
        break;
      case 3:
        if (Bt(t, e), Yt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Pr(t.containerInfo);
        } catch (Y) {
          Ge(e, e.return, Y);
        }
        break;
      case 4:
        Bt(t, e), Yt(e);
        break;
      case 13:
        Bt(t, e), Yt(e), s = e.child, s.flags & 8192 && (l = s.memoizedState !== null, s.stateNode.isHidden = l, !l || s.alternate !== null && s.alternate.memoizedState !== null || (Xl = Ze())), r & 4 && Ku(e);
        break;
      case 22:
        if (M = n !== null && n.memoizedState !== null, e.mode & 1 ? (dt = (E = dt) || M, Bt(t, e), dt = E) : Bt(t, e), Yt(e), r & 8192) {
          if (E = e.memoizedState !== null, (e.stateNode.isHidden = E) && !M && (e.mode & 1) !== 0) for (G = e, M = e.child; M !== null; ) {
            for (z = G = M; G !== null; ) {
              switch (N = G, W = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  br(4, N, N.return);
                  break;
                case 1:
                  hr(N, N.return);
                  var q = N.stateNode;
                  if (typeof q.componentWillUnmount == "function") {
                    r = N, n = N.return;
                    try {
                      t = r, q.props = t.memoizedProps, q.state = t.memoizedState, q.componentWillUnmount();
                    } catch (Y) {
                      Ge(r, n, Y);
                    }
                  }
                  break;
                case 5:
                  hr(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    Yu(z);
                    continue;
                  }
              }
              W !== null ? (W.return = N, G = W) : Yu(z);
            }
            M = M.sibling;
          }
          e: for (M = null, z = e; ; ) {
            if (z.tag === 5) {
              if (M === null) {
                M = z;
                try {
                  s = z.stateNode, E ? (l = s.style, typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none") : (h = z.stateNode, m = z.memoizedProps.style, c = m != null && m.hasOwnProperty("display") ? m.display : null, h.style.display = oe("display", c));
                } catch (Y) {
                  Ge(e, e.return, Y);
                }
              }
            } else if (z.tag === 6) {
              if (M === null) try {
                z.stateNode.nodeValue = E ? "" : z.memoizedProps;
              } catch (Y) {
                Ge(e, e.return, Y);
              }
            } else if ((z.tag !== 22 && z.tag !== 23 || z.memoizedState === null || z === e) && z.child !== null) {
              z.child.return = z, z = z.child;
              continue;
            }
            if (z === e) break e;
            for (; z.sibling === null; ) {
              if (z.return === null || z.return === e) break e;
              M === z && (M = null), z = z.return;
            }
            M === z && (M = null), z.sibling.return = z.return, z = z.sibling;
          }
        }
        break;
      case 19:
        Bt(t, e), Yt(e), r & 4 && Ku(e);
        break;
      case 21:
        break;
      default:
        Bt(
          t,
          e
        ), Yt(e);
    }
  }
  function Yt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Vu(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (r.tag) {
          case 5:
            var s = r.stateNode;
            r.flags & 32 && (Vt(s, ""), r.flags &= -33);
            var l = Hu(e);
            Gl(e, l, s);
            break;
          case 3:
          case 4:
            var c = r.stateNode.containerInfo, h = Hu(e);
            Ql(e, h, c);
            break;
          default:
            throw Error(o(161));
        }
      } catch (m) {
        Ge(e, e.return, m);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Cd(e, t, n) {
    G = e, Gu(e);
  }
  function Gu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; G !== null; ) {
      var s = G, l = s.child;
      if (s.tag === 22 && r) {
        var c = s.memoizedState !== null || ns;
        if (!c) {
          var h = s.alternate, m = h !== null && h.memoizedState !== null || dt;
          h = ns;
          var E = dt;
          if (ns = c, (dt = m) && !E) for (G = s; G !== null; ) c = G, m = c.child, c.tag === 22 && c.memoizedState !== null ? Xu(s) : m !== null ? (m.return = c, G = m) : Xu(s);
          for (; l !== null; ) G = l, Gu(l), l = l.sibling;
          G = s, ns = h, dt = E;
        }
        qu(e);
      } else (s.subtreeFlags & 8772) !== 0 && l !== null ? (l.return = s, G = l) : qu(e);
    }
  }
  function qu(e) {
    for (; G !== null; ) {
      var t = G;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              dt || rs(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !dt) if (n === null) r.componentDidMount();
              else {
                var s = t.elementType === t.type ? n.memoizedProps : Ot(t.type, n.memoizedProps);
                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var l = t.updateQueue;
              l !== null && Ya(t, l, r);
              break;
            case 3:
              var c = t.updateQueue;
              if (c !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Ya(t, c, n);
              }
              break;
            case 5:
              var h = t.stateNode;
              if (n === null && t.flags & 4) {
                n = h;
                var m = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    m.autoFocus && n.focus();
                    break;
                  case "img":
                    m.src && (n.src = m.src);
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
                var E = t.alternate;
                if (E !== null) {
                  var M = E.memoizedState;
                  if (M !== null) {
                    var z = M.dehydrated;
                    z !== null && Pr(z);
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
          dt || t.flags & 512 && Kl(t);
        } catch (N) {
          Ge(t, t.return, N);
        }
      }
      if (t === e) {
        G = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, G = n;
        break;
      }
      G = t.return;
    }
  }
  function Yu(e) {
    for (; G !== null; ) {
      var t = G;
      if (t === e) {
        G = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, G = n;
        break;
      }
      G = t.return;
    }
  }
  function Xu(e) {
    for (; G !== null; ) {
      var t = G;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              rs(4, t);
            } catch (m) {
              Ge(t, n, m);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var s = t.return;
              try {
                r.componentDidMount();
              } catch (m) {
                Ge(t, s, m);
              }
            }
            var l = t.return;
            try {
              Kl(t);
            } catch (m) {
              Ge(t, l, m);
            }
            break;
          case 5:
            var c = t.return;
            try {
              Kl(t);
            } catch (m) {
              Ge(t, c, m);
            }
        }
      } catch (m) {
        Ge(t, t.return, m);
      }
      if (t === e) {
        G = null;
        break;
      }
      var h = t.sibling;
      if (h !== null) {
        h.return = t.return, G = h;
        break;
      }
      G = t.return;
    }
  }
  var Nd = Math.ceil, is = b.ReactCurrentDispatcher, ql = b.ReactCurrentOwner, Pt = b.ReactCurrentBatchConfig, Se = 0, st = null, tt = null, at = 0, Tt = 0, pr = mn(0), rt = 0, ei = null, Fn = 0, ss = 0, Yl = 0, ti = null, kt = null, Xl = 0, mr = 1 / 0, on = null, ls = !1, Jl = null, xn = null, os = !1, Sn = null, as = 0, ni = 0, Zl = null, us = -1, cs = 0;
  function mt() {
    return (Se & 6) !== 0 ? Ze() : us !== -1 ? us : us = Ze();
  }
  function En(e) {
    return (e.mode & 1) === 0 ? 1 : (Se & 2) !== 0 && at !== 0 ? at & -at : fd.transition !== null ? (cs === 0 && (cs = Ho()), cs) : (e = Ne, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Zo(e.type)), e);
  }
  function $t(e, t, n, r) {
    if (50 < ni) throw ni = 0, Zl = null, Error(o(185));
    jr(e, n, r), ((Se & 2) === 0 || e !== st) && (e === st && ((Se & 2) === 0 && (ss |= n), rt === 4 && _n(e, at)), wt(e, r), n === 1 && Se === 0 && (t.mode & 1) === 0 && (mr = Ze() + 500, Di && yn()));
  }
  function wt(e, t) {
    var n = e.callbackNode;
    ff(e, t);
    var r = ki(e, e === st ? at : 0);
    if (r === 0) n !== null && $o(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && $o(n), t === 1) e.tag === 0 ? cd(Zu.bind(null, e)) : Oa(Zu.bind(null, e)), ld(function() {
        (Se & 6) === 0 && yn();
      }), n = null;
      else {
        switch (Wo(r)) {
          case 1:
            n = Ps;
            break;
          case 4:
            n = Uo;
            break;
          case 16:
            n = mi;
            break;
          case 536870912:
            n = Vo;
            break;
          default:
            n = mi;
        }
        n = lc(n, Ju.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Ju(e, t) {
    if (us = -1, cs = 0, (Se & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (vr() && e.callbackNode !== n) return null;
    var r = ki(e, e === st ? at : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = fs(e, r);
    else {
      t = r;
      var s = Se;
      Se |= 2;
      var l = ec();
      (st !== e || at !== t) && (on = null, mr = Ze() + 500, Dn(e, t));
      do
        try {
          Pd();
          break;
        } catch (h) {
          bu(e, h);
        }
      while (!0);
      vl(), is.current = l, Se = s, tt !== null ? t = 0 : (st = null, at = 0, t = rt);
    }
    if (t !== 0) {
      if (t === 2 && (s = Ls(e), s !== 0 && (r = s, t = bl(e, s))), t === 1) throw n = ei, Dn(e, 0), _n(e, r), wt(e, Ze()), n;
      if (t === 6) _n(e, r);
      else {
        if (s = e.current.alternate, (r & 30) === 0 && !Md(s) && (t = fs(e, r), t === 2 && (l = Ls(e), l !== 0 && (r = l, t = bl(e, l))), t === 1)) throw n = ei, Dn(e, 0), _n(e, r), wt(e, Ze()), n;
        switch (e.finishedWork = s, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Bn(e, kt, on);
            break;
          case 3:
            if (_n(e, r), (r & 130023424) === r && (t = Xl + 500 - Ze(), 10 < t)) {
              if (ki(e, 0) !== 0) break;
              if (s = e.suspendedLanes, (s & r) !== r) {
                mt(), e.pingedLanes |= e.suspendedLanes & s;
                break;
              }
              e.timeoutHandle = sl(Bn.bind(null, e, kt, on), t);
              break;
            }
            Bn(e, kt, on);
            break;
          case 4:
            if (_n(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, s = -1; 0 < r; ) {
              var c = 31 - It(r);
              l = 1 << c, c = t[c], c > s && (s = c), r &= ~l;
            }
            if (r = s, r = Ze() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Nd(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = sl(Bn.bind(null, e, kt, on), r);
              break;
            }
            Bn(e, kt, on);
            break;
          case 5:
            Bn(e, kt, on);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return wt(e, Ze()), e.callbackNode === n ? Ju.bind(null, e) : null;
  }
  function bl(e, t) {
    var n = ti;
    return e.current.memoizedState.isDehydrated && (Dn(e, t).flags |= 256), e = fs(e, t), e !== 2 && (t = kt, kt = n, t !== null && eo(t)), e;
  }
  function eo(e) {
    kt === null ? kt = e : kt.push.apply(kt, e);
  }
  function Md(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var s = n[r], l = s.getSnapshot;
          s = s.value;
          try {
            if (!zt(l(), s)) return !1;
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
  function _n(e, t) {
    for (t &= ~Yl, t &= ~ss, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - It(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Zu(e) {
    if ((Se & 6) !== 0) throw Error(o(327));
    vr();
    var t = ki(e, 0);
    if ((t & 1) === 0) return wt(e, Ze()), null;
    var n = fs(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ls(e);
      r !== 0 && (t = r, n = bl(e, r));
    }
    if (n === 1) throw n = ei, Dn(e, 0), _n(e, t), wt(e, Ze()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Bn(e, kt, on), wt(e, Ze()), null;
  }
  function to(e, t) {
    var n = Se;
    Se |= 1;
    try {
      return e(t);
    } finally {
      Se = n, Se === 0 && (mr = Ze() + 500, Di && yn());
    }
  }
  function On(e) {
    Sn !== null && Sn.tag === 0 && (Se & 6) === 0 && vr();
    var t = Se;
    Se |= 1;
    var n = Pt.transition, r = Ne;
    try {
      if (Pt.transition = null, Ne = 1, e) return e();
    } finally {
      Ne = r, Pt.transition = n, Se = t, (Se & 6) === 0 && yn();
    }
  }
  function no() {
    Tt = pr.current, ze(pr);
  }
  function Dn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, sd(n)), tt !== null) for (n = tt.return; n !== null; ) {
      var r = n;
      switch (fl(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Fi();
          break;
        case 3:
          fr(), ze(vt), ze(ut), _l();
          break;
        case 5:
          Sl(r);
          break;
        case 4:
          fr();
          break;
        case 13:
          ze(Ve);
          break;
        case 19:
          ze(Ve);
          break;
        case 10:
          yl(r.type._context);
          break;
        case 22:
        case 23:
          no();
      }
      n = n.return;
    }
    if (st = e, tt = e = Tn(e.current, null), at = Tt = t, rt = 0, ei = null, Yl = ss = Fn = 0, kt = ti = null, An !== null) {
      for (t = 0; t < An.length; t++) if (n = An[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var s = r.next, l = n.pending;
        if (l !== null) {
          var c = l.next;
          l.next = s, r.next = c;
        }
        n.pending = r;
      }
      An = null;
    }
    return e;
  }
  function bu(e, t) {
    do {
      var n = tt;
      try {
        if (vl(), qi.current = Zi, Yi) {
          for (var r = He.memoizedState; r !== null; ) {
            var s = r.queue;
            s !== null && (s.pending = null), r = r.next;
          }
          Yi = !1;
        }
        if (zn = 0, it = nt = He = null, qr = !1, Yr = 0, ql.current = null, n === null || n.return === null) {
          rt = 1, ei = t, tt = null;
          break;
        }
        e: {
          var l = e, c = n.return, h = n, m = t;
          if (t = at, h.flags |= 32768, m !== null && typeof m == "object" && typeof m.then == "function") {
            var E = m, M = h, z = M.tag;
            if ((M.mode & 1) === 0 && (z === 0 || z === 11 || z === 15)) {
              var N = M.alternate;
              N ? (M.updateQueue = N.updateQueue, M.memoizedState = N.memoizedState, M.lanes = N.lanes) : (M.updateQueue = null, M.memoizedState = null);
            }
            var W = _u(c);
            if (W !== null) {
              W.flags &= -257, Tu(W, c, h, l, t), W.mode & 1 && Eu(l, E, t), t = W, m = E;
              var q = t.updateQueue;
              if (q === null) {
                var Y = /* @__PURE__ */ new Set();
                Y.add(m), t.updateQueue = Y;
              } else q.add(m);
              break e;
            } else {
              if ((t & 1) === 0) {
                Eu(l, E, t), ro();
                break e;
              }
              m = Error(o(426));
            }
          } else if (Oe && h.mode & 1) {
            var be = _u(c);
            if (be !== null) {
              (be.flags & 65536) === 0 && (be.flags |= 256), Tu(be, c, h, l, t), pl(dr(m, h));
              break e;
            }
          }
          l = m = dr(m, h), rt !== 4 && (rt = 2), ti === null ? ti = [l] : ti.push(l), l = c;
          do {
            switch (l.tag) {
              case 3:
                l.flags |= 65536, t &= -t, l.lanes |= t;
                var w = xu(l, m, t);
                qa(l, w);
                break e;
              case 1:
                h = m;
                var y = l.type, x = l.stateNode;
                if ((l.flags & 128) === 0 && (typeof y.getDerivedStateFromError == "function" || x !== null && typeof x.componentDidCatch == "function" && (xn === null || !xn.has(x)))) {
                  l.flags |= 65536, t &= -t, l.lanes |= t;
                  var B = Su(l, h, t);
                  qa(l, B);
                  break e;
                }
            }
            l = l.return;
          } while (l !== null);
        }
        nc(n);
      } catch (J) {
        t = J, tt === n && n !== null && (tt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ec() {
    var e = is.current;
    return is.current = Zi, e === null ? Zi : e;
  }
  function ro() {
    (rt === 0 || rt === 3 || rt === 2) && (rt = 4), st === null || (Fn & 268435455) === 0 && (ss & 268435455) === 0 || _n(st, at);
  }
  function fs(e, t) {
    var n = Se;
    Se |= 2;
    var r = ec();
    (st !== e || at !== t) && (on = null, Dn(e, t));
    do
      try {
        Rd();
        break;
      } catch (s) {
        bu(e, s);
      }
    while (!0);
    if (vl(), Se = n, is.current = r, tt !== null) throw Error(o(261));
    return st = null, at = 0, rt;
  }
  function Rd() {
    for (; tt !== null; ) tc(tt);
  }
  function Pd() {
    for (; tt !== null && !tf(); ) tc(tt);
  }
  function tc(e) {
    var t = sc(e.alternate, e, Tt);
    e.memoizedProps = e.pendingProps, t === null ? nc(e) : tt = t, ql.current = null;
  }
  function nc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Ed(n, t, Tt), n !== null) {
          tt = n;
          return;
        }
      } else {
        if (n = _d(n, t), n !== null) {
          n.flags &= 32767, tt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          rt = 6, tt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        tt = t;
        return;
      }
      tt = t = e;
    } while (t !== null);
    rt === 0 && (rt = 5);
  }
  function Bn(e, t, n) {
    var r = Ne, s = Pt.transition;
    try {
      Pt.transition = null, Ne = 1, Ld(e, t, n, r);
    } finally {
      Pt.transition = s, Ne = r;
    }
    return null;
  }
  function Ld(e, t, n, r) {
    do
      vr();
    while (Sn !== null);
    if ((Se & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var l = n.lanes | n.childLanes;
    if (df(e, l), e === st && (tt = st = null, at = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || os || (os = !0, lc(mi, function() {
      return vr(), null;
    })), l = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || l) {
      l = Pt.transition, Pt.transition = null;
      var c = Ne;
      Ne = 1;
      var h = Se;
      Se |= 4, ql.current = null, jd(e, n), Qu(n, e), Zf(rl), Si = !!nl, rl = nl = null, e.current = n, Cd(n), nf(), Se = h, Ne = c, Pt.transition = l;
    } else e.current = n;
    if (os && (os = !1, Sn = e, as = s), l = e.pendingLanes, l === 0 && (xn = null), lf(n.stateNode), wt(e, Ze()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) s = t[n], r(s.value, { componentStack: s.stack, digest: s.digest });
    if (ls) throw ls = !1, e = Jl, Jl = null, e;
    return (as & 1) !== 0 && e.tag !== 0 && vr(), l = e.pendingLanes, (l & 1) !== 0 ? e === Zl ? ni++ : (ni = 0, Zl = e) : ni = 0, yn(), null;
  }
  function vr() {
    if (Sn !== null) {
      var e = Wo(as), t = Pt.transition, n = Ne;
      try {
        if (Pt.transition = null, Ne = 16 > e ? 16 : e, Sn === null) var r = !1;
        else {
          if (e = Sn, Sn = null, as = 0, (Se & 6) !== 0) throw Error(o(331));
          var s = Se;
          for (Se |= 4, G = e.current; G !== null; ) {
            var l = G, c = l.child;
            if ((G.flags & 16) !== 0) {
              var h = l.deletions;
              if (h !== null) {
                for (var m = 0; m < h.length; m++) {
                  var E = h[m];
                  for (G = E; G !== null; ) {
                    var M = G;
                    switch (M.tag) {
                      case 0:
                      case 11:
                      case 15:
                        br(8, M, l);
                    }
                    var z = M.child;
                    if (z !== null) z.return = M, G = z;
                    else for (; G !== null; ) {
                      M = G;
                      var N = M.sibling, W = M.return;
                      if (Uu(M), M === E) {
                        G = null;
                        break;
                      }
                      if (N !== null) {
                        N.return = W, G = N;
                        break;
                      }
                      G = W;
                    }
                  }
                }
                var q = l.alternate;
                if (q !== null) {
                  var Y = q.child;
                  if (Y !== null) {
                    q.child = null;
                    do {
                      var be = Y.sibling;
                      Y.sibling = null, Y = be;
                    } while (Y !== null);
                  }
                }
                G = l;
              }
            }
            if ((l.subtreeFlags & 2064) !== 0 && c !== null) c.return = l, G = c;
            else e: for (; G !== null; ) {
              if (l = G, (l.flags & 2048) !== 0) switch (l.tag) {
                case 0:
                case 11:
                case 15:
                  br(9, l, l.return);
              }
              var w = l.sibling;
              if (w !== null) {
                w.return = l.return, G = w;
                break e;
              }
              G = l.return;
            }
          }
          var y = e.current;
          for (G = y; G !== null; ) {
            c = G;
            var x = c.child;
            if ((c.subtreeFlags & 2064) !== 0 && x !== null) x.return = c, G = x;
            else e: for (c = y; G !== null; ) {
              if (h = G, (h.flags & 2048) !== 0) try {
                switch (h.tag) {
                  case 0:
                  case 11:
                  case 15:
                    rs(9, h);
                }
              } catch (J) {
                Ge(h, h.return, J);
              }
              if (h === c) {
                G = null;
                break e;
              }
              var B = h.sibling;
              if (B !== null) {
                B.return = h.return, G = B;
                break e;
              }
              G = h.return;
            }
          }
          if (Se = s, yn(), Kt && typeof Kt.onPostCommitFiberRoot == "function") try {
            Kt.onPostCommitFiberRoot(vi, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Ne = n, Pt.transition = t;
      }
    }
    return !1;
  }
  function rc(e, t, n) {
    t = dr(n, t), t = xu(e, t, 1), e = kn(e, t, 1), t = mt(), e !== null && (jr(e, 1, t), wt(e, t));
  }
  function Ge(e, t, n) {
    if (e.tag === 3) rc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        rc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (xn === null || !xn.has(r))) {
          e = dr(n, e), e = Su(t, e, 1), t = kn(t, e, 1), e = mt(), t !== null && (jr(t, 1, e), wt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ad(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = mt(), e.pingedLanes |= e.suspendedLanes & n, st === e && (at & n) === n && (rt === 4 || rt === 3 && (at & 130023424) === at && 500 > Ze() - Xl ? Dn(e, 0) : Yl |= n), wt(e, t);
  }
  function ic(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = gi, gi <<= 1, (gi & 130023424) === 0 && (gi = 4194304)));
    var n = mt();
    e = rn(e, t), e !== null && (jr(e, t, n), wt(e, n));
  }
  function Id(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ic(e, n);
  }
  function zd(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, s = e.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    r !== null && r.delete(t), ic(e, n);
  }
  var sc;
  sc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || vt.current) gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return gt = !1, Sd(e, t, n);
      gt = (e.flags & 131072) !== 0;
    }
    else gt = !1, Oe && (t.flags & 1048576) !== 0 && Da(t, $i, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        ts(e, t), e = t.pendingProps;
        var s = ir(t, ut.current);
        cr(t, n), s = Cl(null, t, r, e, s, n);
        var l = Nl();
        return t.flags |= 1, typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, yt(r) ? (l = !0, Oi(t)) : l = !1, t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, wl(t), s.updater = bi, t.stateNode = s, s._reactInternals = t, Il(t, r, e, n), t = Dl(null, t, r, !0, l, n)) : (t.tag = 0, Oe && l && cl(t), pt(null, t, s, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (ts(e, t), e = t.pendingProps, s = r._init, r = s(r._payload), t.type = r, s = t.tag = Od(r), e = Ot(r, e), s) {
            case 0:
              t = Ol(null, t, r, e, n);
              break e;
            case 1:
              t = Pu(null, t, r, e, n);
              break e;
            case 11:
              t = ju(null, t, r, e, n);
              break e;
            case 14:
              t = Cu(null, t, r, Ot(r.type, e), n);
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
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), Ol(e, t, r, s, n);
      case 1:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), Pu(e, t, r, s, n);
      case 3:
        e: {
          if (Lu(t), e === null) throw Error(o(387));
          r = t.pendingProps, l = t.memoizedState, s = l.element, Ga(e, t), Qi(t, r, null, n);
          var c = t.memoizedState;
          if (r = c.element, l.isDehydrated) if (l = { element: r, isDehydrated: !1, cache: c.cache, pendingSuspenseBoundaries: c.pendingSuspenseBoundaries, transitions: c.transitions }, t.updateQueue.baseState = l, t.memoizedState = l, t.flags & 256) {
            s = dr(Error(o(423)), t), t = Au(e, t, r, n, s);
            break e;
          } else if (r !== s) {
            s = dr(Error(o(424)), t), t = Au(e, t, r, n, s);
            break e;
          } else for (_t = pn(t.stateNode.containerInfo.firstChild), Et = t, Oe = !0, Ft = null, n = Ka(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (or(), r === s) {
              t = ln(e, t, n);
              break e;
            }
            pt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Xa(t), e === null && hl(t), r = t.type, s = t.pendingProps, l = e !== null ? e.memoizedProps : null, c = s.children, il(r, s) ? c = null : l !== null && il(r, l) && (t.flags |= 32), Ru(e, t), pt(e, t, c, n), t.child;
      case 6:
        return e === null && hl(t), null;
      case 13:
        return Iu(e, t, n);
      case 4:
        return xl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ar(t, null, r, n) : pt(e, t, r, n), t.child;
      case 11:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), ju(e, t, r, s, n);
      case 7:
        return pt(e, t, t.pendingProps, n), t.child;
      case 8:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, s = t.pendingProps, l = t.memoizedProps, c = s.value, Le(Hi, r._currentValue), r._currentValue = c, l !== null) if (zt(l.value, c)) {
            if (l.children === s.children && !vt.current) {
              t = ln(e, t, n);
              break e;
            }
          } else for (l = t.child, l !== null && (l.return = t); l !== null; ) {
            var h = l.dependencies;
            if (h !== null) {
              c = l.child;
              for (var m = h.firstContext; m !== null; ) {
                if (m.context === r) {
                  if (l.tag === 1) {
                    m = sn(-1, n & -n), m.tag = 2;
                    var E = l.updateQueue;
                    if (E !== null) {
                      E = E.shared;
                      var M = E.pending;
                      M === null ? m.next = m : (m.next = M.next, M.next = m), E.pending = m;
                    }
                  }
                  l.lanes |= n, m = l.alternate, m !== null && (m.lanes |= n), gl(
                    l.return,
                    n,
                    t
                  ), h.lanes |= n;
                  break;
                }
                m = m.next;
              }
            } else if (l.tag === 10) c = l.type === t.type ? null : l.child;
            else if (l.tag === 18) {
              if (c = l.return, c === null) throw Error(o(341));
              c.lanes |= n, h = c.alternate, h !== null && (h.lanes |= n), gl(c, n, t), c = l.sibling;
            } else c = l.child;
            if (c !== null) c.return = l;
            else for (c = l; c !== null; ) {
              if (c === t) {
                c = null;
                break;
              }
              if (l = c.sibling, l !== null) {
                l.return = c.return, c = l;
                break;
              }
              c = c.return;
            }
            l = c;
          }
          pt(e, t, s.children, n), t = t.child;
        }
        return t;
      case 9:
        return s = t.type, r = t.pendingProps.children, cr(t, n), s = Mt(s), r = r(s), t.flags |= 1, pt(e, t, r, n), t.child;
      case 14:
        return r = t.type, s = Ot(r, t.pendingProps), s = Ot(r.type, s), Cu(e, t, r, s, n);
      case 15:
        return Nu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), ts(e, t), t.tag = 1, yt(r) ? (e = !0, Oi(t)) : e = !1, cr(t, n), ku(t, r, s), Il(t, r, s, n), Dl(null, t, r, !0, e, n);
      case 19:
        return Fu(e, t, n);
      case 22:
        return Mu(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function lc(e, t) {
    return Bo(e, t);
  }
  function Fd(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Lt(e, t, n, r) {
    return new Fd(e, t, n, r);
  }
  function io(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Od(e) {
    if (typeof e == "function") return io(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === De) return 11;
      if (e === Ke) return 14;
    }
    return 2;
  }
  function Tn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Lt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ds(e, t, n, r, s, l) {
    var c = 2;
    if (r = e, typeof e == "function") io(e) && (c = 1);
    else if (typeof e == "string") c = 5;
    else e: switch (e) {
      case re:
        return $n(n.children, s, l, t);
      case he:
        c = 8, s |= 8;
        break;
      case Me:
        return e = Lt(12, n, t, s | 2), e.elementType = Me, e.lanes = l, e;
      case Re:
        return e = Lt(13, n, t, s), e.elementType = Re, e.lanes = l, e;
      case Be:
        return e = Lt(19, n, t, s), e.elementType = Be, e.lanes = l, e;
      case Ee:
        return hs(n, s, l, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case xe:
            c = 10;
            break e;
          case We:
            c = 9;
            break e;
          case De:
            c = 11;
            break e;
          case Ke:
            c = 14;
            break e;
          case Pe:
            c = 16, r = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = Lt(c, n, t, s), t.elementType = e, t.type = r, t.lanes = l, t;
  }
  function $n(e, t, n, r) {
    return e = Lt(7, e, r, t), e.lanes = n, e;
  }
  function hs(e, t, n, r) {
    return e = Lt(22, e, r, t), e.elementType = Ee, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function so(e, t, n) {
    return e = Lt(6, e, null, t), e.lanes = n, e;
  }
  function lo(e, t, n) {
    return t = Lt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Dd(e, t, n, r, s) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = As(0), this.expirationTimes = As(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = As(0), this.identifierPrefix = r, this.onRecoverableError = s, this.mutableSourceEagerHydrationData = null;
  }
  function oo(e, t, n, r, s, l, c, h, m) {
    return e = new Dd(e, t, n, h, m), t === 1 ? (t = 1, l === !0 && (t |= 8)) : t = 0, l = Lt(3, null, null, t), e.current = l, l.stateNode = e, l.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, wl(l), e;
  }
  function Bd(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: H, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function oc(e) {
    if (!e) return vn;
    e = e._reactInternals;
    e: {
      if (Nn(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (yt(t.type)) {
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
      if (yt(n)) return za(e, n, t);
    }
    return t;
  }
  function ac(e, t, n, r, s, l, c, h, m) {
    return e = oo(n, r, !0, e, s, l, c, h, m), e.context = oc(null), n = e.current, r = mt(), s = En(n), l = sn(r, s), l.callback = t ?? null, kn(n, l, s), e.current.lanes = s, jr(e, s, r), wt(e, r), e;
  }
  function ps(e, t, n, r) {
    var s = t.current, l = mt(), c = En(s);
    return n = oc(n), t.context === null ? t.context = n : t.pendingContext = n, t = sn(l, c), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = kn(s, t, c), e !== null && ($t(e, s, c, l), Ki(e, s, c)), c;
  }
  function ms(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function uc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ao(e, t) {
    uc(e, t), (e = e.alternate) && uc(e, t);
  }
  function $d() {
    return null;
  }
  var cc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function uo(e) {
    this._internalRoot = e;
  }
  vs.prototype.render = uo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ps(e, t, null, null);
  }, vs.prototype.unmount = uo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      On(function() {
        ps(null, e, null, null);
      }), t[bt] = null;
    }
  };
  function vs(e) {
    this._internalRoot = e;
  }
  vs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Go();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < fn.length && t !== 0 && t < fn[n].priority; n++) ;
      fn.splice(n, 0, e), n === 0 && Xo(e);
    }
  };
  function co(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ys(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function fc() {
  }
  function Ud(e, t, n, r, s) {
    if (s) {
      if (typeof r == "function") {
        var l = r;
        r = function() {
          var E = ms(c);
          l.call(E);
        };
      }
      var c = ac(t, r, e, 0, null, !1, !1, "", fc);
      return e._reactRootContainer = c, e[bt] = c.current, $r(e.nodeType === 8 ? e.parentNode : e), On(), c;
    }
    for (; s = e.lastChild; ) e.removeChild(s);
    if (typeof r == "function") {
      var h = r;
      r = function() {
        var E = ms(m);
        h.call(E);
      };
    }
    var m = oo(e, 0, !1, null, null, !1, !1, "", fc);
    return e._reactRootContainer = m, e[bt] = m.current, $r(e.nodeType === 8 ? e.parentNode : e), On(function() {
      ps(t, m, n, r);
    }), m;
  }
  function gs(e, t, n, r, s) {
    var l = n._reactRootContainer;
    if (l) {
      var c = l;
      if (typeof s == "function") {
        var h = s;
        s = function() {
          var m = ms(c);
          h.call(m);
        };
      }
      ps(t, c, e, s);
    } else c = Ud(n, t, e, s, r);
    return ms(c);
  }
  Ko = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Tr(t.pendingLanes);
          n !== 0 && (Is(t, n | 1), wt(t, Ze()), (Se & 6) === 0 && (mr = Ze() + 500, yn()));
        }
        break;
      case 13:
        On(function() {
          var r = rn(e, 1);
          if (r !== null) {
            var s = mt();
            $t(r, e, 1, s);
          }
        }), ao(e, 1);
    }
  }, zs = function(e) {
    if (e.tag === 13) {
      var t = rn(e, 134217728);
      if (t !== null) {
        var n = mt();
        $t(t, e, 134217728, n);
      }
      ao(e, 134217728);
    }
  }, Qo = function(e) {
    if (e.tag === 13) {
      var t = En(e), n = rn(e, t);
      if (n !== null) {
        var r = mt();
        $t(n, e, t, r);
      }
      ao(e, t);
    }
  }, Go = function() {
    return Ne;
  }, qo = function(e, t) {
    var n = Ne;
    try {
      return Ne = e, t();
    } finally {
      Ne = n;
    }
  }, Zt = function(e, t, n) {
    switch (t) {
      case "input":
        if (Te(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var s = zi(r);
              if (!s) throw Error(o(90));
              te(r), Te(r, s);
            }
          }
        }
        break;
      case "textarea":
        Ce(e, n);
        break;
      case "select":
        t = n.value, t != null && Xe(e, !!n.multiple, t, !1);
    }
  }, Lo = to, Ao = On;
  var Vd = { usingClientEntryPoint: !1, Events: [Hr, nr, zi, Gn, qn, to] }, ri = { findFiberByHostInstance: Mn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Hd = { bundleType: ri.bundleType, version: ri.version, rendererPackageName: ri.rendererPackageName, rendererConfig: ri.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: b.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Oo(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ri.findFiberByHostInstance || $d, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ks = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ks.isDisabled && ks.supportsFiber) try {
      vi = ks.inject(Hd), Kt = ks;
    } catch {
    }
  }
  return xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Vd, xt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!co(t)) throw Error(o(200));
    return Bd(e, t, null, n);
  }, xt.createRoot = function(e, t) {
    if (!co(e)) throw Error(o(299));
    var n = !1, r = "", s = cc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = oo(e, 1, !1, null, null, n, !1, r, s), e[bt] = t.current, $r(e.nodeType === 8 ? e.parentNode : e), new uo(t);
  }, xt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Oo(t), e = e === null ? null : e.stateNode, e;
  }, xt.flushSync = function(e) {
    return On(e);
  }, xt.hydrate = function(e, t, n) {
    if (!ys(t)) throw Error(o(200));
    return gs(null, e, t, !0, n);
  }, xt.hydrateRoot = function(e, t, n) {
    if (!co(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, s = !1, l = "", c = cc;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (c = n.onRecoverableError)), t = ac(t, null, e, 1, n ?? null, s, !1, l, c), e[bt] = t.current, $r(e), r) for (e = 0; e < r.length; e++) n = r[e], s = n._getVersion, s = s(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(
      n,
      s
    );
    return new vs(t);
  }, xt.render = function(e, t, n) {
    if (!ys(t)) throw Error(o(200));
    return gs(null, e, t, !1, n);
  }, xt.unmountComponentAtNode = function(e) {
    if (!ys(e)) throw Error(o(40));
    return e._reactRootContainer ? (On(function() {
      gs(null, null, e, !1, function() {
        e._reactRootContainer = null, e[bt] = null;
      });
    }), !0) : !1;
  }, xt.unstable_batchedUpdates = to, xt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!ys(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return gs(e, t, n, !1, r);
  }, xt.version = "18.3.1-next-f1338f8080-20240426", xt;
}
var kc;
function Zd() {
  if (kc) return po.exports;
  kc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), po.exports = Jd(), po.exports;
}
var wc;
function bd() {
  if (wc) return ws;
  wc = 1;
  var a = Zd();
  return ws.createRoot = a.createRoot, ws.hydrateRoot = a.hydrateRoot, ws;
}
var eh = bd();
const th = (() => {
  const a = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], f = u.at(-1), d = { pentatonic: 15, "3nps": 17 }, g = 7, v = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], S = ["e", "B", "G", "D", "A", "E"], T = ["ohut e", "B", "G", "D", "A", "paksu E"], j = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], _ = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], P = {
    mp: {
      name: "mollipentatoninen",
      base: j,
      add: [],
      hint: "Kokeile samaa boksia doorisessa, fryygisessä tai aiolisessa moodissa."
    },
    dorian: {
      name: "doorinen",
      base: j,
      add: [[2, "2"], [9, "6"]],
      hint: "Lisäsävelet: 2. aste ja luonnollinen 6. aste – jazzia ja funkia."
    },
    phrygian: {
      name: "fryyginen",
      base: j,
      add: [[1, "♭2"], [8, "♭6"]],
      hint: "Alennettu 2. ja 6. aste antavat moodille tumman sävyn."
    },
    aeolian: {
      name: "aiolinen",
      base: j,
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
      base: _,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: _,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: _,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: _,
      add: [[5, "4"], [10, "♭7"]],
      hint: "Alennettu 7. aste on tuttu bluesista ja rockista."
    }
  }, A = 26, R = 72, L = 30, I = 54, Z = 34, O = 11, K = (A + R) / 2, b = L + (u.length - 1) * Z + 30, Q = (D) => R + D * I, H = (D) => D === 0 ? K : Q(D) - I / 2, re = (D) => L + D * Z;
  function he(D, U, F) {
    const X = i.indexOf(a[D][0]) + Number(F.slice(-1)) - 1, ce = X % i.length, te = o[ce] + 12 * Math.floor(X / i.length), ie = D + U - te;
    return i[ce] + (ie < 0 ? "♭" : "♯").repeat(Math.abs(ie));
  }
  function Me(D) {
    return [...D.base, ...D.add].sort((U, F) => U[0] - F[0]);
  }
  function xe(D, U, F) {
    const X = U + (F ? 1 : 0), ce = v[X % v.length], te = Math.min(...ce.map(([Te]) => Te)), ie = Math.max(...ce.map(([, Te]) => Te));
    let ge = (D - f % 12 + 12) % 12 - (F ? 8 : 5) + 12 * Math.floor(X / v.length);
    return te + ge < 0 && (ge += 12), ie + ge > d.pentatonic && (ge -= 12), {
      strings: ce.map((Te) => Te.map((Qe) => Qe + ge)),
      start: te + ge,
      end: ie + ge
    };
  }
  function We(D, U, F) {
    const X = F[U], ce = (D + X - f % 12 + 12) % 12, te = f + ce - X, ie = u.map((ne, ve) => {
      const ge = U + (u.length - 1 - ve) * 3;
      return [ge, ge + 1, ge + 2].map((Te) => {
        const Qe = Math.floor(Te / F.length), Fe = F[Te % F.length];
        return te + Fe + 12 * Qe - ne;
      });
    });
    return {
      strings: ie,
      start: Math.min(...ie.map((ne) => ne[0])),
      end: Math.max(...ie.map((ne) => ne.at(-1)))
    };
  }
  function De(D, U) {
    const F = [], X = Math.ceil(-D.end / 12) * 12;
    for (let te = X; D.start + te <= U; te += 12) {
      const ie = D.strings.map((ve) => ve.map((ge) => ge + te).filter((ge) => ge >= 0 && ge <= U)), ne = ie.flat();
      F.push({
        strings: ie,
        start: Math.min(...ne),
        end: Math.max(...ne),
        partial: D.start + te < 0 || D.end + te > U
      });
    }
    const ce = F.filter((te) => !te.partial);
    return ce.length ? ce : F;
  }
  function Re(D) {
    return Me(D).length === g;
  }
  function Be(D, U, F) {
    const X = Re(U);
    D.querySelector('[value="3nps"]').disabled = !X, D.value = X ? F ?? "3nps" : "pentatonic";
  }
  function Ke(D, U, F, X, ce) {
    const te = Me(U).map(([ie]) => ie);
    return X.map((ie) => {
      const ne = ie - 1, ve = F === "3nps" ? We(D, ne, te) : xe(D, ne, U.base === _), ge = ce === void 0 ? [ve] : De(ve, ce);
      return { number: ie, positions: ge };
    });
  }
  function Pe(D, U) {
    const F = D.getBoundingClientRect(), X = D.querySelectorAll(U);
    let ce = 1 / 0;
    X.forEach((te) => {
      const ie = te.getBoundingClientRect();
      let ne = 0;
      ie.left < F.left ? ne = ie.left - F.left - 8 : ie.right > F.right && (ne = ie.right - F.right + 8), Math.abs(ne) < Math.abs(ce) && (ce = ne);
    }), Number.isFinite(ce) && (D.scrollLeft += ce);
  }
  function Ee(D, U = !1) {
    const F = D === "3nps" ? g : v.length;
    return Array.from({ length: F }, (X, ce) => {
      const te = ce + 1;
      return '<label class="box-toggle" data-box="' + te + '"><input type="checkbox" value="' + te + '"' + (U && ce === 0 ? " checked" : "") + "> Boksi " + te + "</label>";
    }).join("");
  }
  function $(D, U) {
    const F = Me(U), X = new Map(F.map(([te, ie]) => [te, he(D, te, ie)])), ce = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return F.flatMap(([te, ie]) => ce.flatMap(({ suffix: ne, base: ve }) => {
      const ge = ve.map(([Te]) => X.get((te + Te) % 12));
      return ge.every(Boolean) ? {
        root: (D + te) % 12,
        degree: Number(String(ie).replace(/\D/g, "")),
        name: ge[0] + ne,
        notes: ge,
        base: ve,
        add: []
      } : [];
    }));
  }
  function ee(D, U) {
    const F = D.base.map(([te]) => (D.root + te) % 12), X = u.map((te) => {
      const ie = [];
      for (let ne = 0; ne <= U; ne++) {
        const ve = (te + ne) % 12;
        F.includes(ve) && ie.push({ fret: ne, pitch: ve });
      }
      return ie;
    }), ce = [];
    for (let te = 0; te <= X.length - 3; te++)
      for (const ie of X[te])
        for (const ne of X[te + 1])
          if (ie.pitch !== ne.pitch)
            for (const ve of X[te + 2]) {
              if (ve.pitch === ie.pitch || ve.pitch === ne.pitch) continue;
              const ge = [ie.fret, ne.fret, ve.fret], Te = Math.min(...ge), Qe = Math.max(...ge);
              if (Qe - Te > 3) continue;
              const Fe = Array(u.length).fill(null);
              Fe.splice(te, 3, ...ge), ce.push({ strings: Fe, low: Te, high: Qe });
            }
    return ce.sort((te, ie) => te.high - ie.high || te.low - ie.low);
  }
  const V = {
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
  }, k = [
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
  function C(D, U) {
    const F = V[D + ":" + U];
    if (F) return { frets: F, barre: null };
    let X = null;
    return k.forEach(({ string: ce, openPC: te, shapes: ie }) => {
      const ne = ie[U];
      if (!ne) return;
      let ve = (D - te + 12) % 12;
      if (ve + Math.min(...ne.filter((Qe) => Qe !== null)) < 0 && (ve += 12), X && X.fret <= ve) return;
      const ge = ne.map((Qe) => Qe === null ? null : ve + Qe), Te = ve > 0 && ne.at(-1) === 0 ? { fret: ve, from: ce, to: ne.length - 1 } : null;
      X = { fret: ve, frets: ge, barre: Te };
    }), X && { frets: X.frets, barre: X.barre };
  }
  function ue(D, { frets: U, barre: F }, X) {
    const ge = [...u].reverse(), Te = U.filter((Ce) => Ce > 0), Fe = !Te.length || Math.max(...Te) <= 4 && (U.includes(0) || Math.min(...Te) === 1) ? 1 : Math.min(...Te), $e = (Ce) => 24 + Ce * 14, Xe = (Ce) => 30 + (Ce - Fe) * 18 + 18 / 2, jt = 102;
    let Ue = '<svg class="chord-svg" viewBox="0 0 108 ' + (jt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + X + "-ote paksusta kielestä ohueen: " + U.map((Ce) => Ce ?? "x").join(" ") + '">';
    for (let Ce = 0; Ce <= 4; Ce++)
      Ue += '<line class="' + (Ce === 0 && Fe === 1 ? "nut" : "fret") + '" x1="' + $e(0) + '" y1="' + (30 + Ce * 18) + '" x2="' + $e(5) + '" y2="' + (30 + Ce * 18) + '"/>';
    return U.forEach((Ce, Je) => {
      Ue += '<line class="string" x1="' + $e(Je) + '" y1="30" x2="' + $e(Je) + '" y2="' + jt + '"/>';
    }), Fe > 1 && (Ue += '<text class="fret-label" x="15" y="' + (Xe(Fe) + 4) + '">' + Fe + "</text>"), F && (Ue += '<rect class="barre" x="' + ($e(F.from) - 6.5) + '" y="' + (Xe(F.fret) - 6.5) + '" width="' + ((F.to - F.from) * 14 + 13) + '" height="13" rx="6.5"/>'), U.forEach((Ce, Je) => {
      if (Ce === null) {
        Ue += '<text class="marker" x="' + $e(Je) + '" y="22">×</text>';
        return;
      }
      const Ut = (ge[Je] + Ce) % 12 === D;
      if (Ce === 0) {
        Ue += '<circle class="open' + (Ut ? " root-open" : "") + '" cx="' + $e(Je) + '" cy="18" r="4.5"/>';
        return;
      }
      F && Ce === F.fret && Je >= F.from && Je <= F.to && !Ut || (Ue += '<circle class="' + (Ut ? "root" : "tone") + '" cx="' + $e(Je) + '" cy="' + Xe(Ce) + '" r="6.5"/>');
    }), Ue + "</svg>";
  }
  function de(D, U) {
    const F = new URLSearchParams(location.search), X = a.indexOf(F.get("toonikka")), ce = F.get("asteikko");
    return {
      rootPC: X === -1 ? D : X,
      scaleId: Object.hasOwn(P, ce) ? ce : U
    };
  }
  function pe(D, U, F) {
    return D + "?" + new URLSearchParams({ toonikka: a[U], asteikko: F });
  }
  function me(D, U, F, {
    boxes: X = [],
    onlyBoxNotes: ce = !1,
    automatic: te = !0,
    focusDegree: ie = "",
    grip: ne = null,
    barre: ve = null,
    label: ge = a[D] + " " + U.name,
    notes: Te = null,
    targets: Qe = !1,
    muteFret: Fe = null
  } = {}) {
    const $e = Q(F), Xe = $e + 48, jt = Xe + 28, Ue = L - 14, Ce = re(u.length - 1) + 14, Je = Ce - Ue, Ut = te ? 680 : Math.ceil(jt * 0.64), Cn = X.flatMap((ae) => ae.positions), At = {};
    U.base.forEach(([ae, ye]) => At[(D + ae) % 12] = { deg: ye, added: !1 }), U.add.forEach(([ae, ye]) => At[(D + ae) % 12] = { deg: ye, added: !0 });
    const Xt = u.map((ae, ye) => !!ne && ne[ye] === null), Vt = !!ne && Fe !== null, Ht = T.filter((ae, ye) => Xt[ye]).reverse(), xr = ge + ". " + F + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Ht.length ? " Soittamatta jäävät kielet: " + Ht.join(", ") + "." : "");
    let oe = '<svg viewBox="0 0 ' + jt + " " + b + '" style="min-width:' + Ut + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Qe ? "group" : "img") + '" aria-label="' + xr + '">';
    oe += '<rect x="' + A + '" y="' + Ue + '" width="' + (R - A) + '" height="' + Je + '" rx="6" fill="#2a2338"/>', oe += '<rect x="' + R + '" y="' + Ue + '" width="' + ($e - R) + '" height="' + Je + '" fill="#231a12"/>', oe += '<rect x="' + $e + '" y="' + Ue + '" width="' + (jt - $e - 4) + '" height="' + Je + '" rx="8" fill="#32251e"/>';
    for (let ae = 1; ae <= F; ae++)
      oe += '<line x1="' + Q(ae) + '" y1="' + Ue + '" x2="' + Q(ae) + '" y2="' + Ce + '" stroke="#6f5b47" stroke-width="2"/>';
    oe += '<rect x="' + (R - 3) + '" y="' + Ue + '" width="6" height="' + Je + '" rx="2" fill="#d8cbb6"/>', oe += '<rect x="' + (Xe - 11) + '" y="' + (Ue + 3) + '" width="22" height="' + (Je - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', oe += '<rect x="' + (Xe - 4) + '" y="' + (Ue + 7) + '" width="3" height="' + (Je - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const Jt = (Ue + Ce) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((ae) => ae <= F).forEach((ae) => oe += '<circle cx="' + H(ae) + '" cy="' + Jt + '" r="5.5" fill="#7a6550"/>');
    for (let ae = 12; ae <= F; ae += 12)
      oe += '<circle cx="' + H(ae) + '" cy="' + (Jt - Z) + '" r="5.5" fill="#7a6550"/>', oe += '<circle cx="' + H(ae) + '" cy="' + (Jt + Z) + '" r="5.5" fill="#7a6550"/>';
    oe += '<text x="' + K + '" y="' + (b - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', oe += '<text x="' + R + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', oe += '<text x="' + Xe + '" y="' + (b - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let ae = 1; ae <= F; ae++)
      oe += '<text x="' + H(ae) + '" y="' + (b - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + ae + "</text>";
    if (X.forEach(({ number: ae, positions: ye }) => {
      ye.forEach((ke) => {
        const Ae = ke.partial ? "box-highlight box-partial" : "box-highlight";
        oe += '<g class="' + Ae + '" data-box="' + ae + '" aria-hidden="true">';
        const et = ke.strings.find((ht) => ht.length), Zt = (H(et[0]) + H(et.at(-1))) / 2;
        oe += '<text class="box-number" x="' + Zt + '" y="12">' + ae + "</text>", ke.strings.forEach((ht, Wt) => {
          if (!ht.length) return;
          const Qn = H(ht[0]) - 16, Gn = H(ht.at(-1)) - H(ht[0]) + 32;
          oe += '<rect class="box-band" x="' + Qn + '" y="' + (re(Wt) - 14) + '" width="' + Gn + '" height="28" rx="14"/>';
        }), oe += "</g>";
      });
    }), u.forEach((ae, ye) => {
      const ke = 1 + ye * 0.45, Ae = re(ye), et = Xt[ye] && !Vt;
      et ? oe += '<text class="muted-mark" x="' + K + '" y="' + (Ae + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Xt[ye] && Fe === 0 || (oe += '<line x1="' + (A + 4) + '" y1="' + Ae + '" x2="' + (R - 4) + '" y2="' + Ae + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), oe += "<g" + (et ? ' opacity=".35"' : "") + ">", oe += '<line x1="' + R + '" y1="' + Ae + '" x2="' + (Xe + 5) + '" y2="' + Ae + '" stroke="#b9b9c4" stroke-width="' + ke.toFixed(2) + '"/>', oe += '<circle cx="' + (Xe + 5) + '" cy="' + Ae + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', oe += "</g>", oe += '<text x="13" y="' + (Ae + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + S[ye] + "</text>";
    }), ne && ve && ve.fret >= 1 && ve.fret <= F) {
      const ae = re(ve.from), ye = re(ve.to), ke = Math.min(ae, ye) - 6, Ae = Math.max(ae, ye) + 6;
      oe += '<rect class="barre-indicator" x="' + (H(ve.fret) - 7) + '" y="' + ke + '" width="14" height="' + (Ae - ke) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Qe && (oe += '<g class="fret-targets">', u.forEach((ae, ye) => {
      for (let ke = 0; ke <= F; ke++) {
        const Ae = ke ? T[ye] + "-kieli, " + ke + ". nauha" : "vapaa " + T[ye] + "-kieli", et = ke ? I : R - A - 6;
        oe += '<rect class="fret-target" role="button" tabindex="0" data-string="' + ye + '" data-fret="' + ke + '" data-midi="' + (ae + ke) + '" aria-label="' + Ae + '" x="' + (H(ke) - et / 2) + '" y="' + (re(ye) - Z / 2) + '" width="' + et + '" height="' + Z + '" fill="transparent"/>';
      }
    }), oe += "</g>"), (Te ?? []).forEach(({ string: ae, fret: ye, label: ke, kind: Ae }) => {
      oe += '<g class="octave-note octave-' + Ae + '">', oe += '<circle cx="' + H(ye) + '" cy="' + re(ae) + '" r="' + O + '"/>', oe += '<text x="' + H(ye) + '" y="' + (re(ae) + 3.5) + '" font-size="' + (ke.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + ke + "</text>", oe += "</g>";
    }), ne && (oe += '<g class="grip-notes">'), (Te ? [] : u).forEach((ae, ye) => {
      for (let ke = 0; ke <= F; ke++) {
        const Ae = (ae + ke) % 12;
        if (!(Ae in At) || ne && ne[ye] !== ke || ce && !Cn.some(({ strings: Gn }) => {
          const qn = Gn[ye];
          return qn.length > 0 && ke >= qn[0] && ke <= qn.at(-1);
        })) continue;
        const et = At[Ae], Zt = et.deg === "1", ht = et.added ? "#f0a13c" : Zt ? "#4b2fd6" : "#6d4aff", Wt = et.added ? "#1a1430" : "#fff";
        et.deg === ie && (oe += '<circle class="focus-note" cx="' + H(ke) + '" cy="' + re(ye) + '" r="14.5"/>');
        const Qn = ne ? ' data-string="' + (ye + 1) + '" data-fret="' + ke + '" data-degree="' + et.deg + '"' : "";
        oe += "<circle" + Qn + ' cx="' + H(ke) + '" cy="' + re(ye) + '" r="' + O + '" fill="' + ht + '" stroke="' + (Zt ? "#fff" : "#1a1430") + '" stroke-width="' + (Zt ? 2.5 : 1) + '"/>', oe += '<text x="' + H(ke) + '" y="' + (re(ye) + 3.5) + '" font-size="' + (et.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Wt + '" text-anchor="middle">' + et.deg + "</text>";
      }
    }), ne && (oe += "</g>"), Vt && Xt.forEach((ae, ye) => {
      if (!ae) return;
      const ke = H(Fe), Ae = re(ye);
      oe += '<g class="muted-mark grip-mute" data-string="' + (ye + 1) + '" data-fret="' + Fe + '">', oe += '<circle cx="' + ke + '" cy="' + Ae + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', oe += '<text x="' + ke + '" y="' + (Ae + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', oe += "</g>";
    }), oe += "</svg>", oe;
  }
  return {
    CHROM: a,
    OPEN_PITCHES: u,
    PENT_MAJ: _,
    SCALES: P,
    noteName: he,
    scaleNotes: Me,
    scaleTriads: $,
    triadGrips: ee,
    chordGrip: C,
    renderChordDiagram: ue,
    selectionFromURL: de,
    selectionHref: pe,
    renderBoard: me,
    BOX_FRETS: d,
    supportsThreeNoteBoxes: Re,
    syncBoxSystem: Be,
    fingeringBoxes: Ke,
    boxOptions: Ee,
    revealPositions: Pe
  };
})();
globalThis.MusicMapFretboard = th;
function yo(a) {
  return 440 * Math.pow(2, (a - 69) / 12);
}
function nh(a) {
  return 69 + 12 * Math.log2(a / 440);
}
function rh(a) {
  const i = nh(a), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ic = globalThis.MusicMapFretboard, ih = (a) => (a % 12 + 12) % 12, sh = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], lh = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], oh = (a, i = !1, o = !1) => (i ? lh : sh)[ih(a)] + (o ? Math.floor(a / 12) - 1 : ""), Eo = ["ohut E", "B", "G", "D", "A", "paksu E"], ah = (a) => a === 0 ? "vapaa kieli" : `${a}. nauha`, uh = (a, i) => ({ string: a, fret: i, midi: Ic.OPEN_PITCHES[a] + i });
function ch(a, i, o) {
  return [...a].sort((u, f) => u - f).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (f, d) => uh(u, i + d)));
}
const si = (a) => `${a.string}:${a.fret}`, fh = 4e3;
class xc extends Error {
  name = "MicSetupError";
}
async function dh(a, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new xc("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const o = {
    audio: {
      deviceId: a ? { exact: a } : void 0,
      // Selaimen puheenkäsittely vääristäisi kitaran sävelkorkeuden ja vaimentaisi soivan sävelen.
      echoCancellation: !1,
      noiseSuppression: !1,
      autoGainControl: !1,
      // Äänikortin soitintulo voi olla toinen kanava; mono-pyyntö summaisi kanavat puoleen tasoon.
      channelCount: { ideal: 2 }
    },
    video: !1
  }, u = await navigator.mediaDevices.getUserMedia(o);
  let f;
  try {
    if (f = i ? i() : new AudioContext(), f.state !== "running") {
      let T;
      await Promise.race([
        f.resume(),
        new Promise((j, _) => {
          T = setTimeout(() => _(new xc("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), fh);
        })
      ]).finally(() => clearTimeout(T));
    }
    const d = f.createMediaStreamSource(u), g = f, v = u.getAudioTracks?.()[0] ?? u.getTracks()[0], S = v?.getSettings?.() ?? {};
    return {
      context: f,
      source: d,
      stream: u,
      label: v?.label ?? "",
      deviceId: S.deviceId ?? "",
      channelCount: S.channelCount ?? 1,
      stop: () => {
        u.getTracks().forEach((T) => T.stop()), d.disconnect(), i || g.close().catch(() => {
        });
      }
    };
  } catch (d) {
    throw u.getTracks().forEach((g) => g.stop()), i || await f?.close().catch(() => {
    }), d;
  }
}
async function hh() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var go, Sc;
function ph() {
  if (Sc) return go;
  Sc = 1;
  function a(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var o = new Array(this.size * 2), u = 0; u < o.length; u += 2) {
      const T = Math.PI * u / this.size;
      o[u] = Math.cos(T), o[u + 1] = -Math.sin(T);
    }
    this.table = o;
    for (var f = 0, d = 1; this.size > d; d <<= 1)
      f++;
    this._width = f % 2 === 0 ? f - 1 : f, this._bitrev = new Array(1 << this._width);
    for (var g = 0; g < this._bitrev.length; g++) {
      this._bitrev[g] = 0;
      for (var v = 0; v < this._width; v += 2) {
        var S = this._width - v - 2;
        this._bitrev[g] |= (g >>> v & 3) << S;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return go = a, a.prototype.fromComplexArray = function(o, u) {
    for (var f = u || new Array(o.length >>> 1), d = 0; d < o.length; d += 2)
      f[d >>> 1] = o[d];
    return f;
  }, a.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var u = 0; u < o.length; u++)
      o[u] = 0;
    return o;
  }, a.prototype.toComplexArray = function(o, u) {
    for (var f = u || this.createComplexArray(), d = 0; d < f.length; d += 2)
      f[d] = o[d >>> 1], f[d + 1] = 0;
    return f;
  }, a.prototype.completeSpectrum = function(o) {
    for (var u = this._csize, f = u >>> 1, d = 2; d < f; d += 2)
      o[u - d] = o[d], o[u - d + 1] = -o[d + 1];
  }, a.prototype.transform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, a.prototype.realTransform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, a.prototype.inverseTransform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 1, this._transform4();
    for (var f = 0; f < o.length; f++)
      o[f] /= this.size;
    this._out = null, this._data = null;
  }, a.prototype._transform4 = function() {
    var o = this._out, u = this._csize, f = this._width, d = 1 << f, g = u / d << 1, v, S, T = this._bitrev;
    if (g === 4)
      for (v = 0, S = 0; v < u; v += g, S++) {
        const I = T[S];
        this._singleTransform2(v, I, d);
      }
    else
      for (v = 0, S = 0; v < u; v += g, S++) {
        const I = T[S];
        this._singleTransform4(v, I, d);
      }
    var j = this._inv ? -1 : 1, _ = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      g = u / d << 1;
      var P = g >>> 2;
      for (v = 0; v < u; v += g)
        for (var A = v + P, R = v, L = 0; R < A; R += 2, L += d) {
          const I = R, Z = I + P, O = Z + P, K = O + P, b = o[I], Q = o[I + 1], H = o[Z], re = o[Z + 1], he = o[O], Me = o[O + 1], xe = o[K], We = o[K + 1], De = b, Re = Q, Be = _[L], Ke = j * _[L + 1], Pe = H * Be - re * Ke, Ee = H * Ke + re * Be, $ = _[2 * L], ee = j * _[2 * L + 1], V = he * $ - Me * ee, k = he * ee + Me * $, C = _[3 * L], ue = j * _[3 * L + 1], de = xe * C - We * ue, pe = xe * ue + We * C, me = De + V, D = Re + k, U = De - V, F = Re - k, X = Pe + de, ce = Ee + pe, te = j * (Pe - de), ie = j * (Ee - pe), ne = me + X, ve = D + ce, ge = me - X, Te = D - ce, Qe = U + ie, Fe = F - te, $e = U - ie, Xe = F + te;
          o[I] = ne, o[I + 1] = ve, o[Z] = Qe, o[Z + 1] = Fe, o[O] = ge, o[O + 1] = Te, o[K] = $e, o[K + 1] = Xe;
        }
    }
  }, a.prototype._singleTransform2 = function(o, u, f) {
    const d = this._out, g = this._data, v = g[u], S = g[u + 1], T = g[u + f], j = g[u + f + 1], _ = v + T, P = S + j, A = v - T, R = S - j;
    d[o] = _, d[o + 1] = P, d[o + 2] = A, d[o + 3] = R;
  }, a.prototype._singleTransform4 = function(o, u, f) {
    const d = this._out, g = this._data, v = this._inv ? -1 : 1, S = f * 2, T = f * 3, j = g[u], _ = g[u + 1], P = g[u + f], A = g[u + f + 1], R = g[u + S], L = g[u + S + 1], I = g[u + T], Z = g[u + T + 1], O = j + R, K = _ + L, b = j - R, Q = _ - L, H = P + I, re = A + Z, he = v * (P - I), Me = v * (A - Z), xe = O + H, We = K + re, De = b + Me, Re = Q - he, Be = O - H, Ke = K - re, Pe = b - Me, Ee = Q + he;
    d[o] = xe, d[o + 1] = We, d[o + 2] = De, d[o + 3] = Re, d[o + 4] = Be, d[o + 5] = Ke, d[o + 6] = Pe, d[o + 7] = Ee;
  }, a.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, f = this._width, d = 1 << f, g = u / d << 1, v, S, T = this._bitrev;
    if (g === 4)
      for (v = 0, S = 0; v < u; v += g, S++) {
        const ae = T[S];
        this._singleRealTransform2(v, ae >>> 1, d >>> 1);
      }
    else
      for (v = 0, S = 0; v < u; v += g, S++) {
        const ae = T[S];
        this._singleRealTransform4(v, ae >>> 1, d >>> 1);
      }
    var j = this._inv ? -1 : 1, _ = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      g = u / d << 1;
      var P = g >>> 1, A = P >>> 1, R = A >>> 1;
      for (v = 0; v < u; v += g)
        for (var L = 0, I = 0; L <= R; L += 2, I += d) {
          var Z = v + L, O = Z + A, K = O + A, b = K + A, Q = o[Z], H = o[Z + 1], re = o[O], he = o[O + 1], Me = o[K], xe = o[K + 1], We = o[b], De = o[b + 1], Re = Q, Be = H, Ke = _[I], Pe = j * _[I + 1], Ee = re * Ke - he * Pe, $ = re * Pe + he * Ke, ee = _[2 * I], V = j * _[2 * I + 1], k = Me * ee - xe * V, C = Me * V + xe * ee, ue = _[3 * I], de = j * _[3 * I + 1], pe = We * ue - De * de, me = We * de + De * ue, D = Re + k, U = Be + C, F = Re - k, X = Be - C, ce = Ee + pe, te = $ + me, ie = j * (Ee - pe), ne = j * ($ - me), ve = D + ce, ge = U + te, Te = F + ne, Qe = X - ie;
          if (o[Z] = ve, o[Z + 1] = ge, o[O] = Te, o[O + 1] = Qe, L === 0) {
            var Fe = D - ce, $e = U - te;
            o[K] = Fe, o[K + 1] = $e;
            continue;
          }
          if (L !== R) {
            var Xe = F, jt = -X, Ue = D, Ce = -U, Je = -j * ne, Ut = -j * ie, Cn = -j * te, At = -j * ce, Xt = Xe + Je, Vt = jt + Ut, Ht = Ue + At, xr = Ce - Cn, oe = v + A - L, Jt = v + P - L;
            o[oe] = Xt, o[oe + 1] = Vt, o[Jt] = Ht, o[Jt + 1] = xr;
          }
        }
    }
  }, a.prototype._singleRealTransform2 = function(o, u, f) {
    const d = this._out, g = this._data, v = g[u], S = g[u + f], T = v + S, j = v - S;
    d[o] = T, d[o + 1] = 0, d[o + 2] = j, d[o + 3] = 0;
  }, a.prototype._singleRealTransform4 = function(o, u, f) {
    const d = this._out, g = this._data, v = this._inv ? -1 : 1, S = f * 2, T = f * 3, j = g[u], _ = g[u + f], P = g[u + S], A = g[u + T], R = j + P, L = j - P, I = _ + A, Z = v * (_ - A), O = R + I, K = L, b = -Z, Q = R - I, H = L, re = Z;
    d[o] = O, d[o + 1] = 0, d[o + 2] = K, d[o + 3] = b, d[o + 4] = Q, d[o + 5] = 0, d[o + 6] = H, d[o + 7] = re;
  }, go;
}
var mh = ph();
const vh = /* @__PURE__ */ Kd(mh);
class ci {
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
    return new ci(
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
    return new ci(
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
    return new ci(i, (o) => Array(o));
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
    this._inputLength = i, this._fft = new vh(kh(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
    for (let f = 0; f < i.length; f++)
      this._paddedInputBuffer[f] = i[f];
    for (let f = i.length; f < this._paddedInputBuffer.length; f++)
      this._paddedInputBuffer[f] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const u = this._transformBuffer;
    for (let f = 0; f < u.length; f += 2)
      u[f] = u[f] * u[f] + u[f + 1] * u[f + 1], u[f + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let f = 0; f < i.length; f++)
      o[f] = this._inverseBuffer[2 * f];
    return o;
  }
}
function yh(a) {
  const i = [];
  let o = !1, u = -1 / 0, f = -1;
  for (let d = 1; d < a.length - 1; d++)
    a[d - 1] <= 0 && a[d] > 0 ? (o = !0, f = d, u = a[d]) : a[d - 1] > 0 && a[d] <= 0 ? (o = !1, f !== -1 && i.push(f)) : o && a[d] > u && (u = a[d], f = d);
  return i;
}
function gh(a, i) {
  const [o, u, f] = [a - 1, a, a + 1], [d, g, v] = [i[o], i[u], i[f]], S = d / 2 - g + v / 2, T = -(d / 2) * (u + f) + g * (o + f) - v / 2 * (o + u), j = d * u * f / 2 - g * o * f + v * o * u / 2, _ = -T / (2 * S), P = S * _ * _ + T * _ + j;
  return [_, P];
}
class fi {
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
    return new fi(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new fi(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new fi(i, (o) => Array(o));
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
    this._autocorrelator = new ci(i, o), this._nsdfBuffer = o(i);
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
    const u = yh(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const f = Math.max(...u.map((S) => this._nsdfBuffer[S])), d = u.find(
      (S) => this._nsdfBuffer[S] >= this._clarityThreshold * f
    ), [g, v] = gh(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
      this._nsdfBuffer
    );
    return [o / g, Math.min(v, 1)];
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
function kh(a) {
  return a--, a |= a >> 1, a |= a >> 2, a |= a >> 4, a |= a >> 8, a |= a >> 16, a++, a;
}
function wh(a) {
  const i = a * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const xh = 0.05, Sh = 1.5;
class Eh {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, f = wh(u.sampleRate), d = Math.max(1, Math.min(2, i.channelCount ?? 1));
    d > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(d), i.source.connect(this.splitter));
    for (let g = 0; g < (this.splitter ? d : 1); g++) {
      const v = u.createAnalyser();
      v.fftSize = f, v.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(v, g) : i.source.connect(v), this.analysers.push(v), this.buffers.push(new Float32Array(new ArrayBuffer(f * 4)));
    }
    this.shortLength = Math.min(f, Math.max(256, Math.round(u.sampleRate * xh))), this.detector = fi.forFloat32Array(f), this.detector.minVolumeDecibels = -60;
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
  gate = new _h();
  onset = new zc();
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
      stabilityMs: f = 240,
      centsTolerance: d = 35,
      minFreq: g = 70,
      maxFreq: v = 1450,
      onFrame: S,
      onStableNote: T
    } = this.opts, j = this.analysers.map((re, he) => (re.getFloatTimeDomainData(this.buffers[he]), Ec(this.buffers[he], this.buffers[he].length - this.shortLength))), _ = j.indexOf(Math.max(...j));
    _ !== this.channel && j[_] > (j[this.channel] ?? 0) * Sh && (this.channel = _);
    const P = this.buffers[this.channel], A = j[this.channel], R = Th(P, P.length - this.shortLength), L = { rms: A, peak: R, channel: this.channel, levels: j }, I = A < u, Z = this.onset.feed(A, i, u);
    if (I && Ec(P, 0) < u) {
      this.gate.feed(null, i, f, !0, !1), S?.({ ...L, status: "silent" });
      return;
    }
    const [O, K] = this.detector.findPitch(P, this.mic.context.sampleRate);
    if (!isFinite(O) || K < o) {
      this.gate.feed(null, i, f, I, Z), S?.({ ...L, status: I ? "silent" : "unclear", clarity: isFinite(K) ? K : 0 });
      return;
    }
    if (O < g || O > v) {
      this.gate.feed(null, i, f, I, Z), S?.({ ...L, status: "out-of-range", frequency: O, clarity: K });
      return;
    }
    const { midi: b, cents: Q } = rh(O);
    if (Math.abs(Q) > d) {
      this.gate.feed(null, i, f, I, Z), S?.({ ...L, status: "off-pitch", frequency: O, clarity: K, midi: b, cents: Q });
      return;
    }
    S?.({ ...L, status: "pitch", frequency: O, clarity: K, midi: b, cents: Q });
    const H = this.gate.feed(b, i, f, I, Z);
    H !== null && T?.({ midi: b, frequency: O, cents: Q, clarity: K, timestamp: i, heldMs: H.heldMs });
  }
}
class _h {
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
  feed(i, o, u, f, d) {
    if (f ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, d && (this.armed = !0, this.current = null)), i === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: o, seen: o }), this.current.seen = o;
    const g = o - this.current.since;
    return g < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: g });
  }
}
class zc {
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
    const f = this.history.length ? Math.min(...this.history.map((d) => d.rms)) : i;
    return this.history.push({ time: o, rms: i }), i < u * 1.5 || i < f * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: i }], !0);
  }
}
function Ec(a, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let f = o; f < a.length; f++) u += a[f] * a[f];
  return Math.sqrt(u / Math.max(1, a.length - o));
}
function Th(a, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < a.length; u++) {
    const f = Math.abs(a[u]);
    f > o && (o = f);
  }
  return o;
}
const Es = (a) => a > 0 ? Math.max(-90, 20 * Math.log10(a)) : -90;
let gr;
function Fc() {
  return (!gr || gr.state === "closed") && (gr = new AudioContext()), gr;
}
function jh() {
  const a = gr;
  gr = void 0, a?.close().catch(() => {
  });
}
const Oc = (a) => a instanceof Error ? a.name : "";
function Ch(a) {
  const i = Oc(a);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? a.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Nh {
  constructor(i = (o) => dh(o, Fc)) {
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
    const f = this.generation;
    let d, g = !1;
    try {
      d = await this.opener(i || void 0);
    } catch (v) {
      if (!i || f !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Oc(v))) throw v;
      d = await this.opener(void 0), g = !0;
    }
    if (f !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new Eh(d, { ...o });
      const v = () => {
        this.mic === d && (this.stop(), u());
      }, S = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((T) => T.addEventListener("ended", v, { once: !0, signal: S.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && v();
      }, { signal: S.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: g };
    } catch (v) {
      throw this.stop(), v;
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
function Mh(a) {
  const i = [...a].sort((u, f) => u - f), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function ko(a) {
  const i = () => a.state === "running";
  if (i()) return;
  let o;
  try {
    await Promise.race([
      a.resume(),
      new Promise((u, f) => {
        o = setTimeout(() => f(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function Rh(a) {
  const i = a instanceof Error ? a.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : a instanceof Error && a.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class _c {
  constructor(i = Fc) {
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
    const u = this.token, f = this.provide();
    if (await ko(f), u !== this.token) return !1;
    const d = f.createGain();
    d.connect(f.destination), this.master = d;
    const g = Array.from({ length: 12 }, (T, j) => 1 / (j + 1) ** 1.3), v = f.createPeriodicWave?.(new Float32Array([0, ...g.map(() => 0)]), new Float32Array([0, ...g]));
    return i.forEach((T, j) => {
      const _ = f.createOscillator(), P = f.createGain(), A = f.currentTime + 0.05 + j * 0.8;
      v ? _.setPeriodicWave(v) : _.type = "triangle", _.frequency.value = yo(T), P.gain.setValueAtTime(0, A), P.gain.linearRampToValueAtTime(0.22, A + 0.012), P.gain.exponentialRampToValueAtTime(1e-3, A + 0.7), _.connect(P), P.connect(d), _.start(A), _.stop(A + 0.72), o && this.noteTimers.push(setTimeout(() => {
        u === this.token && o(j);
      }, 50 + j * 800));
    }), !await new Promise((T) => {
      this.settle = T, this.timer = setTimeout(() => T(!0), i.length * 800 + 350);
    }) || u !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], d.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(i, o, u, f) {
    if (this.stop(), !i.length) return !1;
    const d = this.token, g = this.provide();
    if (await ko(g), d !== this.token) return !1;
    const v = 60 / Math.max(40, Math.min(140, o)), S = g.createGain();
    S.connect(g.destination), this.master = S;
    const T = Array.from({ length: 12 }, (R, L) => 1 / (L + 1) ** 1.3), j = g.createPeriodicWave?.(
      new Float32Array([0, ...T.map(() => 0)]),
      new Float32Array([0, ...T])
    ), _ = g.currentTime + 0.05;
    let P = 0;
    return i.forEach((R, L) => {
      if (!Number.isFinite(R.beat) || R.beat < 0 || !Number.isFinite(R.duration) || R.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const I = _ + R.beat * v, Z = R.duration * v, O = I + Math.max(0.08, Z * 0.94), K = g.createOscillator(), b = g.createGain();
      j ? K.setPeriodicWave(j) : K.type = "triangle", K.frequency.value = yo(R.midi), b.gain.setValueAtTime(0, I), b.gain.linearRampToValueAtTime(0.22, I + 0.012), b.gain.exponentialRampToValueAtTime(1e-3, O - 0.01), K.connect(b), b.connect(S), K.start(I), K.stop(O), u && this.noteTimers.push(setTimeout(() => {
        d === this.token && u(L);
      }, 50 + R.beat * v * 1e3));
      const Q = i[L + 1]?.beat ?? 1 / 0;
      f && Q > R.beat + R.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && f();
      }, 50 + R.beat * v * 1e3 + Z * 1e3)), P = Math.max(P, R.beat + R.duration);
    }), !await new Promise((R) => {
      this.settle = R, this.timer = setTimeout(() => R(!0), 50 + P * v * 1e3 + 150);
    }) || d !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], S.disconnect(), this.master = void 0, !0);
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
    const f = this.token, d = this.provide();
    if (await ko(d), f !== this.token) return !1;
    const g = d.createGain();
    g.connect(d.destination), this.master = g;
    const v = Array.from({ length: 12 }, (L, I) => 1 / (I + 1) ** 1.3), S = d.createPeriodicWave?.(new Float32Array([0, ...v.map(() => 0)]), new Float32Array([0, ...v]));
    let T = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (L) => {
      f === this.token && Number.isFinite(L) && (T = 60 / Math.max(40, Math.min(140, L)));
    };
    const j = 1.6;
    let _ = d.currentTime + 0.05, P = 0;
    const A = [], R = () => {
      if (f === this.token) {
        if (_ < d.currentTime - 0.02) {
          const L = Math.ceil((d.currentTime - _) / T);
          _ += L * T, P = (P + L) % i.length, A.length = 0;
        }
        for (; _ < d.currentTime + j; ) {
          const L = i[P], I = P, Z = _, O = d.createOscillator(), K = d.createGain();
          S ? O.setPeriodicWave(S) : O.type = "triangle", O.frequency.value = yo(L), K.gain.setValueAtTime(0, Z), K.gain.linearRampToValueAtTime(0.22, Z + 0.012), K.gain.exponentialRampToValueAtTime(1e-3, Z + T * 0.975), O.connect(K), K.connect(g), O.start(Z), O.stop(Z + T * 0.985), A.push({ at: Z, index: I }), _ += T, P = (P + 1) % i.length;
        }
        for (; A.length && A[0].at <= d.currentTime + 0.01; ) {
          const L = A.shift();
          o?.(L.index);
        }
      }
    };
    return R(), this.loopTick = setInterval(R, 25), new Promise((L) => {
      this.settle = L;
    });
  }
}
const Ph = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), Lh = 0.25;
class Tc {
  constructor(i) {
    this.opts = i;
  }
  opts;
  onset = new zc();
  armed = !1;
  armedBy = null;
  quietSince = null;
  current = null;
  /** Edellinen hyväksytty sävel ja sen huipputaso. Nollaus (reset/rearm) poistaa ne. */
  previous = null;
  /** Suurin taso nykyisen sävelen alusta (viritys tai uuden ehdokkaan alku) lähtien: näppäyksen huippu. */
  notePeak = 0;
  last = null;
  count = 0;
  reason = null;
  setMinRms(i) {
    this.opts = { ...this.opts, minRms: i };
  }
  get minRms() {
    return this.opts.minRms;
  }
  /**
   * Uusi kysymys tai jatko tauolta: soimaan jäänyt ääni ei saa vastata. Myös sävelvaihdosta
   * virittyminen estetään, kunnes seuraava näppäily on hyväksytty alukkeen tai hiljaisuuden kautta
   * (esim. mallisoiton kaiutinhäntä on eri sävel kuin pelaajan edellinen).
   */
  rearm() {
    this.armed = !1, this.armedBy = null, this.quietSince = null, this.current = null, this.previous = null;
  }
  reset() {
    this.rearm(), this.onset.reset(), this.reason = null;
  }
  state() {
    return {
      armed: this.armed,
      armedBy: this.armedBy,
      reason: this.reason,
      last: this.last,
      count: this.count,
      candidate: this.current ? { midi: this.current.midi, heldMs: Math.max(0, this.current.seen - this.current.since) } : null
    };
  }
  feed(i, o) {
    const { minRms: u, stabilityMs: f, releaseMs: d = 120, gapMs: g = 80 } = this.opts, v = i.rms < u, S = this.onset.feed(i.rms, o, u);
    if (v ? (this.quietSince ??= o, o - this.quietSince >= d && this.arm("quiet")) : (this.quietSince = null, S && this.arm("onset")), this.notePeak = Math.max(this.notePeak, i.rms), i.status !== "pitch" || i.midi === void 0)
      return this.current && o - this.current.seen > g && (this.current = null), this.reason = i.status === "pitch" ? "unclear" : i.status, null;
    const T = i.midi;
    let j = this.armedBy;
    if (!this.armed) {
      const A = this.previous;
      if (!A || T === A.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (Ph.has(Math.abs(T - A.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (i.rms < A.peak * Lh)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      j = "pitch-change";
    }
    (!this.current || this.current.midi !== T) && (this.current = { midi: T, since: o, seen: o, armedBy: j }, j === "pitch-change" && (this.notePeak = i.rms)), this.current.seen = o;
    const _ = o - this.current.since;
    if (_ < f)
      return this.reason = "stabilizing", null;
    const P = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: T, peak: this.notePeak }, this.last = { midi: T, at: o, armedBy: P }, this.count++, this.reason = null, { midi: T, frequency: i.frequency ?? 0, cents: i.cents ?? 0, clarity: i.clarity ?? 0, timestamp: o, heldMs: _, armedBy: P };
  }
  arm(i) {
    this.armed = !0, this.armedBy = i, this.current = null, this.notePeak = 0;
  }
}
const Wn = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function Ah(a, i, o) {
  return (u) => {
    const f = i.feed(u, o());
    a.onFrame(u, i.state()), f && a.onStable(f);
  };
}
class Ih {
  mic = new Nh();
  player = new _c();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new _c();
  minRms = Wn.minRms;
  detector = new Tc({ minRms: Wn.minRms, stabilityMs: Wn.stabilityMs });
  async openMic(i, o) {
    this.detector = new Tc({ minRms: this.minRms, stabilityMs: Wn.stabilityMs });
    const u = Ah(i, this.detector, () => performance.now());
    return this.mic.start(o, { ...Wn, minRms: this.minRms, onFrame: u }, i.onEnded);
  }
  async listDevices() {
    return (await hh()).filter((o) => o.deviceId !== "default" && o.deviceId !== "communications").map((o, u) => ({ id: o.deviceId, label: o.label || `Äänitulo ${u + 1}` }));
  }
  setMinRms(i) {
    this.minRms = i, this.mic.setOptions({ minRms: i }), this.detector.setMinRms(i);
  }
  pauseAnalysis() {
    this.mic.pause(), this.detector.reset();
  }
  resumeAnalysis() {
    this.mic.resume(), this.detector.reset();
  }
  rearm() {
    this.mic.rearm(), this.detector.rearm();
  }
  closeMic() {
    this.mic.stop(), this.detector.reset();
  }
  playModel(i, o) {
    return this.player.play(i, o);
  }
  stopModel() {
    this.player.stop(), this.strings.stop();
  }
  // Uusi painallus katkaisee edellisen sävelen: sama sävel kahdesti kuuluu kahtena näppäyksenä.
  pluck(i) {
    this.strings.play([i]).catch(() => {
    });
  }
}
const zh = [64, 59, 55, 50, 45, 40], _o = [0, 1, 2, 3, 4, 5], Fh = 0, Oh = 5, Vn = (a, i, o, u) => ({
  id: a,
  title: i,
  tip: u,
  spots: o.map(([f, d]) => ({ string: f, fret: d })),
  midi: o.map(([f, d]) => zh[f] + d)
}), Hn = (a, i) => i.map((o) => [a, o]), li = 1, xs = 2, oi = 59, ai = Vn("opastus", "Opastus: kaksi säveltä", Hn(li, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), qe = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [li], instruction: "Soita riffi B-kieleltä.", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    Vn("b-kaari", "Ensimmäinen kaiku", Hn(li, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    Vn("b-vaihto", "Edestakaisin", Hn(li, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    Vn("b-takaisin", "Kaari takaisin", Hn(li, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [xs], instruction: "Soita riffi G-kieleltä.", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    Vn("g-nousu", "G-kielen kaari", Hn(xs, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    Vn("g-toisto", "Kaksi samaa", Hn(xs, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    Vn("g-hyppy", "Hyppy alas", Hn(xs, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
];
qe.flatMap((a) => a.riffs);
const Dh = (a) => qe.find((i) => i.riffs.some((o) => o.id === a));
class Bh {
  constructor(i, o, u) {
    if (this.round = o, this.input = u, !i.length || i.some((f) => !Number.isInteger(f))) throw new Error("Säveljonossa pitää olla vähintään yksi kokonaislukuinen MIDI-sävel.");
    this.expected = [...i], this.slots = this.expected.map(() => "pending");
  }
  round;
  input;
  position = 0;
  hint = !1;
  wrongs = 0;
  octaves = 0;
  slots;
  expected;
  get index() {
    return this.position;
  }
  get complete() {
    return this.position >= this.expected.length;
  }
  get hintUsed() {
    return this.hint;
  }
  /** Väärät sävelet tällä yrityksellä (myös väärät oktaavit). */
  get wrongCount() {
    return this.wrongs;
  }
  /** Niistä väärässä oktaavissa soitetut. */
  get octaveCount() {
    return this.octaves;
  }
  /** Seuraavaksi odotettu MIDI-korkeus, tai null kun jono on valmis. */
  get next() {
    return this.complete ? null : this.expected[this.position];
  }
  /** Etenemispallukoiden tilat (kopio). */
  get marks() {
    return [...this.slots];
  }
  /** Valmis ja jokainen kohta vihreä. */
  get flawless() {
    return this.complete && this.slots.every((i) => i === "green");
  }
  useHint() {
    this.hint = !0;
  }
  feed(i) {
    if (i.round !== this.round) return { type: "ignored", reason: "stale-round" };
    if (i.input !== this.input) return { type: "ignored", reason: "wrong-input" };
    if (this.complete) return { type: "ignored", reason: "complete" };
    const o = this.position, u = this.expected[o], f = i.midi;
    if (f === u) {
      const g = this.slots[o] === "red" ? "yellow" : "green";
      return this.slots[o] = g, this.position++, { type: "accepted", index: o, midi: f, complete: this.complete, mark: g };
    }
    const d = ((f - u) % 12 + 12) % 12 === 0;
    return this.wrongs++, d && this.octaves++, this.slots[o] = "red", { type: "wrong", index: o, expected: u, played: f, octave: d };
  }
}
const $h = 3;
class Uh {
  constructor(i, o) {
    this.input = o, this.expected = [...i], this.known = this.expected.map(() => !1);
  }
  input;
  failed = 0;
  known;
  current = null;
  expected;
  get failedAttempts() {
    return this.failed;
  }
  get memoryActive() {
    return this.failed >= $h;
  }
  /** Paikkakohtaiset muistivihjeet: MIDI-korkeus näytettäväksi tai null. Tyhjä ennen kolmatta epäonnistumista. */
  get memory() {
    return this.expected.map((i, o) => this.memoryActive && this.known[o] ? i : null);
  }
  get attempt() {
    return this.current;
  }
  /** Uusi yritys: edellisen yrityksen vihreät paikat muistetaan (myös kesken jääneestä). */
  start(i) {
    return this.absorb(), this.current = new Bh(this.expected, i, this.input), this.current;
  }
  /** Loppuun soitettu yritys: palauttaa läpäisyn. Epäonnistunut kasvattaa laskuria kerran. */
  finish() {
    const i = this.current;
    return i?.complete ? (this.absorb(), this.current = null, i.flawless || this.failed++, i.flawless) : !1;
  }
  absorb() {
    this.current?.marks.forEach((i, o) => {
      i === "green" && (this.known[o] = !0);
    });
  }
}
class Vh {
  constructor(i = 250, o = 150, u = 1500) {
    this.minMs = i, this.quietMs = o, this.maxMs = u;
  }
  minMs;
  quietMs;
  maxMs;
  startedAt = null;
  quietSince = null;
  start(i) {
    this.startedAt = i, this.quietSince = null;
  }
  get active() {
    return this.startedAt !== null;
  }
  /** Palauttaa 'ready', kun kuuntelun saa aloittaa, ja syyn: hiljaisuus tai aikaraja. */
  feed(i, o) {
    if (this.startedAt === null) return "settling";
    i ? this.quietSince ??= o : this.quietSince = null;
    const u = o - this.startedAt;
    return u >= this.minMs && this.quietSince !== null && o - this.quietSince >= this.quietMs ? (this.startedAt = null, "ready-quiet") : u >= this.maxMs ? (this.startedAt = null, "ready-timeout") : "settling";
  }
  cancel() {
    this.startedAt = null, this.quietSince = null;
  }
}
const Dc = 440, To = (a) => Dc * 2 ** ((a - 69) / 12), js = (a, i) => 1200 * Math.log2(a / i), _s = 5, Hh = 100, Cs = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], Wh = (a) => {
  const i = [...a].sort((u, f) => u - f), o = i.length >> 1;
  return i.length % 2 ? i[o] : (i[o - 1] + i[o]) / 2;
}, Kh = (a) => Cs.reduce((i, o) => Math.abs(js(a, To(o.midi))) < Math.abs(js(a, To(i.midi))) ? o : i);
class Qh {
  constructor(i = 160, o = 5, u = 25, f = 0.35) {
    this.windowMs = i, this.minSamples = o, this.maxSpreadCents = u, this.smoothing = f;
  }
  windowMs;
  minSamples;
  maxSpreadCents;
  smoothing;
  samples = [];
  smoothed = null;
  target = null;
  lastAt = -1 / 0;
  /** null = automaattinen (lähin vapaa kieli). */
  setTarget(i) {
    this.target = i === null ? null : Cs.find((o) => o.midi === i) ?? null, this.smoothed = null;
  }
  get selected() {
    return this.target;
  }
  reset() {
    this.samples = [], this.smoothed = null;
  }
  feed(i, o) {
    const u = (i.status === "pitch" || i.status === "off-pitch") && i.frequency !== void 0 && i.frequency > 0;
    u && (this.samples.push({ at: o, frequency: i.frequency }), this.lastAt = o), this.samples = this.samples.filter((A) => o - A.at <= this.windowMs), !u && o - this.lastAt > this.windowMs && (this.smoothed = null);
    const f = this.target ?? Cs[0];
    if (!this.samples.length)
      return { status: i.status === "silent" ? "no-signal" : "unreliable", target: f, auto: !this.target };
    const d = Wh(this.samples.map((A) => A.frequency)), g = js(Math.max(...this.samples.map((A) => A.frequency)), Math.min(...this.samples.map((A) => A.frequency))), v = this.samples[this.samples.length - 1].at - this.samples[0].at, S = this.target ?? Kh(d), T = Math.round(69 + 12 * Math.log2(d / Dc));
    if (this.samples.length < this.minSamples || v < 100 || g > this.maxSpreadCents)
      return { status: "unreliable", target: S, auto: !this.target, frequency: d, heardMidi: T };
    const j = js(d, To(S.midi));
    if (Math.abs(j) > Hh)
      return this.smoothed = null, { status: "far", target: S, auto: !this.target, frequency: d, cents: j, heardMidi: T };
    this.smoothed = this.smoothed === null ? j : this.smoothed + this.smoothing * (j - this.smoothed);
    const _ = this.smoothed;
    return { status: Math.abs(_) <= _s ? "in-tune" : _ < 0 ? "flat" : "sharp", target: S, auto: !this.target, frequency: d, cents: _, heardMidi: T };
  }
}
const wo = ["mic-check", "tools", "ready", "model-playing", "output-settling", "listening", "success", "retry", "level-complete"], Gh = ["ready", "listening", "success", "retry", "level-complete"], jc = ["ready", "success", "retry"], qh = 1e3, Yh = 80, Ye = (a) => oh(a, !1, !0), Cc = (a) => a.midi.map(() => "pending");
class Xh {
  constructor(i, o, u = () => performance.now()) {
    this.audio = i, this.store = o, this.clock = u;
    const f = o.data.input;
    this.state = {
      phase: "idle",
      input: f,
      ...this.position(f),
      index: 0,
      memory: [],
      failedAttempts: 0,
      playing: null,
      modelPlaying: !1,
      hint: !1,
      heard: null,
      lastStable: null,
      check: "waiting",
      feedback: null,
      error: "",
      pausedReason: null,
      completedLevels: o.completedLevels(f),
      unlockedLevels: o.unlockedLevels(f),
      device: o.data.device,
      devices: [],
      micInfo: null,
      minRms: Wn.minRms,
      noise: null,
      calibrating: !1,
      tool: "tuner",
      tuner: null,
      tunerTarget: null,
      diag: null,
      diagOpen: !1
    };
  }
  audio;
  store;
  clock;
  state;
  listeners = /* @__PURE__ */ new Set();
  op = 0;
  micSession = 0;
  micOpen = !1;
  micChecked = !1;
  round = 0;
  practice = null;
  practiceRiff = null;
  settler = new Vh();
  settleTimer;
  roundStart = null;
  replays = 0;
  pausedFrom = null;
  /** Mikrofonitestin tai työkalujen jälkeen jatkettava riffi (laitteen vaihto kesken riffin). */
  afterCheck = null;
  toolsReturn = "idle";
  calibration = null;
  tunerEngine = new Qh();
  lastView = -1 / 0;
  routed = { count: 0, last: null };
  /** Vastaustavan tallennettu kohta: opastus, tason seuraava riffi tai läpäisty taso. */
  position(i) {
    const o = this.store.level(i);
    if (!this.store.data.tutorialDone) return { riff: ai, tutorial: !0, level: qe[0], riffNumber: 1, marks: Cc(ai) };
    const u = this.store.currentRiff(i) ?? o.riffs[o.riffs.length - 1];
    return { riff: u, tutorial: !1, level: o, riffNumber: o.riffs.indexOf(u) + 1, marks: Cc(u) };
  }
  // ---- tilaus (React: useSyncExternalStore) ----
  subscribe = (i) => (this.listeners.add(i), () => {
    this.listeners.delete(i);
  });
  getState = () => this.state;
  /** Aloitusnäkymän yhteenveto vastaustavoittain. */
  progress = (i) => ({ level: this.store.run(i).level, completed: this.store.completedLevels(i) });
  set(i) {
    this.state = { ...this.state, ...i }, this.listeners.forEach((o) => o());
  }
  selectInput(i) {
    this.store.setInput(i), this.set({
      input: i,
      error: "",
      completedLevels: this.store.completedLevels(i),
      unlockedLevels: this.store.unlockedLevels(i),
      ...i === "board" ? { heard: null, lastStable: null } : {}
    });
  }
  // ---- aloitus ----
  /** ”Oikea kitara”: lupa pyydetään vasta tästä painalluksesta. */
  startMic() {
    this.selectInput("mic"), this.openMicThen(() => this.micChecked ? this.beginRound() : this.enterMicCheck());
  }
  /** Virtuaalikitara: oma pelitapa, ei tarvitse mikrofonilupaa eikä oikeaa soitinta. */
  startBoard() {
    this.closeMic(), this.selectInput("board"), this.beginRound();
  }
  /** Vastaustavan vaihto: kummallakin tavalla on oma tasoeteneminen, joten jatketaan sen kohdasta. */
  switchInput(i) {
    i === this.state.input && this.state.phase !== "error" || (i === "board" ? this.startBoard() : this.startMic());
  }
  async openMicThen(i) {
    const o = ++this.op;
    this.cancelTimers(), this.audio.stopModel(), this.closeMic(), this.set({ phase: "permission", feedback: null, error: "", playing: null, heard: null });
    const u = ++this.micSession, f = {
      onFrame: (d, g) => {
        u === this.micSession && this.onFrame(d, g);
      },
      onStable: (d) => {
        u === this.micSession && this.onStable(d);
      },
      onEnded: () => {
        u === this.micSession && this.micLost();
      }
    };
    try {
      const d = await this.audio.openMic(f, this.state.device);
      if (o !== this.op || u !== this.micSession || !d) return;
      this.micOpen = !0, this.set({ micInfo: d }), this.refreshDevices(), i();
    } catch (d) {
      if (o !== this.op) return;
      this.micOpen = !1, this.set({ phase: "error", error: Ch(d), micInfo: null });
    }
  }
  /** Päivittää laitelistan (nimet näkyvät vasta luvan jälkeen). Kutsutaan myös devicechange-tapahtumasta. */
  async refreshDevices() {
    try {
      this.set({ devices: await this.audio.listDevices() });
    } catch {
    }
  }
  /**
   * Äänitulon vaihto sovelluksesta. Vanha virta suljetaan ja uusi avataan valitulla laitteella;
   * rinnakkaisia virtoja ei jää. Kesken riffin palataan mikrofonitestiin (uusi laite mitataan),
   * ja sama riffi jatkuu testin jälkeen alusta.
   */
  setDevice(i) {
    if (this.store.setDevice(i), this.set({ device: i }), this.state.input !== "mic" || !["permission", "error", ...wo, "paused"].includes(this.state.phase)) return;
    const o = this.state.phase;
    if (o === "tools") {
      this.openMicThen(() => this.enterTools(this.state.tool, !0));
      return;
    }
    !["mic-check", "permission", "error"].includes(o) && !this.state.tutorial && (this.afterCheck = this.state.riff), this.micChecked = !1, this.openMicThen(() => this.enterMicCheck());
  }
  enterMicCheck() {
    this.audio.resumeAnalysis(), this.startCalibration(), this.set({ phase: "mic-check", check: "waiting", lastStable: null });
  }
  /** Taustakohinan mittaus: äänikynnys mitatun kohinan mukaan (sama menetelmä kuin Kitaraharjoittelijassa). */
  calibrate() {
    this.micOpen && ["mic-check", "tools"].includes(this.state.phase) && this.startCalibration();
  }
  startCalibration() {
    this.calibration = { start: this.clock(), samples: [] }, this.set({ calibrating: !0, feedback: { tone: "info", text: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" } });
  }
  finishCalibration(i) {
    this.calibration = null;
    const o = Mh(i), u = o.loud ? Wn.minRms : o.threshold;
    this.audio.setMinRms(u), this.audio.rearm();
    const f = this.state.phase === "mic-check";
    this.set({ calibrating: !1, minRms: u, noise: o, feedback: o.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : f ? { tone: "info", text: `Soita vapaa B-kieli (${Ye(oi)}) ja anna sen soida hetki.` } : null });
  }
  /** Mikrofonitestin jälkeen: opastus tai tason seuraava riffi (tai laitteen vaihdossa kesken jäänyt riffi). */
  continueAfterCheck() {
    if (this.state.phase !== "mic-check" || this.state.check === "waiting") return;
    this.micChecked = !0;
    const i = this.afterCheck ?? void 0;
    this.afterCheck = null, this.beginRound(i);
  }
  // ---- työkalut: viritin ja diagnostiikka ----
  /** Avaa työkalun. Aloitusnäkymästä mikrofoni avataan ensin. Työkalut eivät koskaan anna pelivastauksia. */
  openTools(i) {
    const o = this.state.phase;
    if (o === "tools") {
      this.set({ tool: i });
      return;
    }
    if (o === "mic-check" && this.micOpen) {
      this.toolsReturn = "mic-check", this.enterTools(i);
      return;
    }
    o === "idle" && (this.toolsReturn = "idle", this.selectInput("mic"), this.openMicThen(() => this.enterTools(i, !0)));
  }
  enterTools(i, o = !1) {
    this.audio.resumeAnalysis(), this.tunerEngine.reset(), this.tunerEngine.setTarget(this.state.tunerTarget), o && this.startCalibration(), this.set({ phase: "tools", tool: i, tuner: null });
  }
  setTool(i) {
    this.state.phase === "tools" && this.set({ tool: i });
  }
  setTunerTarget(i) {
    this.tunerEngine.setTarget(i), this.set({ tunerTarget: i });
  }
  /** Takaisin: mikrofonitestiin tai aloitusnäkymään (mikrofoni suljetaan). */
  closeTools() {
    this.state.phase === "tools" && (this.toolsReturn === "mic-check" ? (this.audio.rearm(), this.set({ phase: "mic-check", feedback: this.state.check === "waiting" ? { tone: "info", text: `Soita vapaa B-kieli (${Ye(oi)}) ja anna sen soida hetki.` } : this.state.feedback })) : this.stop());
  }
  /** Virittimestä suoraan harjoitukseen: virittimen lukema osoittaa mikrofonin toimivan. */
  startFromTools() {
    if (this.state.phase !== "tools") return;
    this.micChecked = !0, this.calibration = null, this.set({ calibrating: !1 });
    const i = this.afterCheck ?? void 0;
    this.afterCheck = null, this.beginRound(i);
  }
  /** Diagnostiikkapaneeli pelin aikana (vain luku, ei vaikuta peliin). */
  setDiagnosticsOpen(i) {
    this.set({ diagOpen: i, ...i ? {} : { diag: null } });
  }
  // ---- tasovalikko ----
  openLevels() {
    ["idle", "level-complete", "success", "retry", "ready", "listening", "output-settling", "model-playing", "paused"].includes(this.state.phase) && (++this.op, this.cancelTimers(), this.audio.stopModel(), this.micOpen && this.audio.pauseAnalysis(), this.set({ modelPlaying: !1, playing: null, phase: "levels", unlockedLevels: this.store.unlockedLevels(this.state.input), completedLevels: this.store.completedLevels(this.state.input), feedback: null, hint: !1 }));
  }
  /**
   * Valitse taso: läpäisty, nykyinen tai seuraava avattu. Nykyinen taso jatkuu siitä, mihin jäätiin;
   * muu taso (tai restart) alkaa ensimmäisestä riffistä. Läpäistyt tasot säilyvät aina.
   */
  chooseLevel(i, o = !1) {
    this.state.phase !== "levels" || !this.store.unlockedLevels(this.state.input).includes(i) || ((o || i !== this.store.run(this.state.input).level) && this.store.startLevel(this.state.input, i), this.store.finishTutorial(), this.beginRound());
  }
  // ---- kierros ----
  /**
   * Uusi riffi (tai uusi yritys samalla riffillä: riff annettu).
   * start: 'ready' = pelaaja aloittaa kuuntelun itse (uusi riffi), 'model' = malli soi heti
   * (Soita uudelleen, automaattinen uusinta), 'listen' = suoraan vuoroon ilman mallia.
   */
  beginRound(i, o = "ready") {
    if (this.state.input === "mic" && !this.micOpen) {
      this.openMicThen(() => this.beginRound(i, o));
      return;
    }
    ++this.op, this.cancelTimers(), this.audio.stopModel(), this.set({ modelPlaying: !1, playing: null });
    const u = this.position(this.state.input);
    if (!u.tutorial && !i && this.store.currentRiff(this.state.input) === null) {
      this.showLevelComplete();
      return;
    }
    const f = u.tutorial ? ai : i ?? u.riff, d = !!this.practice && this.practiceRiff === f.id && this.practice.input === this.state.input;
    d || (this.practice = new Uh(f.midi, this.state.input), this.practiceRiff = f.id), this.replays = 0, this.roundStart = null, this.set({
      ...u,
      riff: f,
      riffNumber: u.tutorial ? 1 : u.level.riffs.indexOf(f) + 1,
      hint: d ? this.state.hint : !1,
      feedback: null,
      lastStable: null,
      unlockedLevels: this.store.unlockedLevels(this.state.input),
      tuner: null,
      diag: this.state.diagOpen ? this.state.diag : null
    }), this.startAttempt(), o === "model" ? this.playModel(!0) : o === "listen" ? (this.micOpen && this.audio.resumeAnalysis(), this.startListening()) : this.enterFreeTry("ready");
  }
  /** Uusi yritys samassa sarjassa: kierrostunniste vaihtuu, pallukat harmaiksi, muistivihjeet näkyviin. */
  startAttempt() {
    const i = this.practice.start(++this.round);
    return this.state.hint && i.useHint(), this.set({ index: 0, marks: i.marks, memory: this.practice.memory, failedAttempts: this.practice.failedAttempts, lastStable: null }), i;
  }
  get checker() {
    return this.practice?.attempt ?? null;
  }
  async playModel(i) {
    const o = ++this.op;
    this.cancelTimers(), this.micOpen && this.audio.pauseAnalysis();
    const u = i ? "model-playing" : this.state.phase;
    this.set({ phase: u, playing: null, modelPlaying: !0 });
    let f;
    try {
      f = await this.audio.playModel(this.state.riff.midi, (d) => {
        o === this.op && this.set({ playing: d });
      });
    } catch (d) {
      if (o !== this.op) return;
      this.set({ feedback: { tone: "bad", text: Rh(d) + " Voit silti soittaa riffin sävelvihjeen avulla." } }), f = !0;
    }
    o !== this.op || !f || (this.set({ playing: null, modelPlaying: !1 }), i ? this.afterModel(o) : this.enterFreeTry(this.state.phase));
  }
  afterModel(i) {
    this.state.input === "mic" && this.micOpen ? (this.audio.resumeAnalysis(), this.settler.start(this.clock()), this.set({ phase: "output-settling" }), this.settleTimer = setTimeout(() => {
      i === this.op && this.state.phase === "output-settling" && this.startListening();
    }, this.settler.maxMs + 200)) : this.startListening();
  }
  startListening() {
    this.cancelTimers(), this.micOpen && this.audio.rearm(), this.roundStart ??= this.clock(), this.set({ phase: "listening" });
  }
  cancelTimers() {
    clearTimeout(this.settleTimer), this.settleTimer = void 0, this.settler.cancel();
  }
  /**
   * Vapaa kokeilu: mikrofonin analyysi käy (pelaaja näkee, mitä soittaa), mutta näppäilyt eivät mene
   * tarkistajalle (onStable reitittää vain listening-vaiheessa). Virtuaalikitara soi (FREE_PLAY).
   */
  enterFreeTry(i) {
    this.micOpen && this.audio.resumeAnalysis(), this.set({ phase: i });
  }
  // ---- mikrofonin tapahtumat ----
  onFrame(i, o) {
    const u = this.clock(), f = { status: i.status, midi: i.status === "pitch" || i.status === "off-pitch" ? i.midi : void 0 }, d = this.state.heard;
    (!d || d.status !== f.status || d.midi !== f.midi) && this.set({ heard: f });
    const g = this.state.phase;
    this.calibration && (g === "mic-check" || g === "tools") && (this.calibration.samples.push(i.rms), u - this.calibration.start >= qh && this.finishCalibration(this.calibration.samples)), g === "output-settling" && this.settler.feed(i.status === "silent", u) !== "settling" && this.startListening();
    const v = g === "tools" ? this.tunerEngine.feed(i, u) : null, S = this.state.diagOpen || g === "tools" || g === "mic-check";
    (v || S) && u - this.lastView >= Yh && (this.lastView = u, this.set({ ...v ? { tuner: v } : {}, ...S ? { diag: { frame: i, pluck: o, minRms: this.state.minRms, routed: this.routed } } : {} }));
  }
  route(i, o) {
    this.routed = { count: this.routed.count + 1, last: { midi: i.midi, at: i.timestamp, route: o, phase: this.state.phase } }, this.state.diag && this.set({ diag: { ...this.state.diag, routed: this.routed } });
  }
  onStable(i) {
    const o = this.state.phase;
    if (o === "mic-check" && !this.state.calibrating) {
      this.route(i, "mic-check");
      const u = i.midi === oi;
      this.set({ lastStable: i.midi, check: u ? "ok" : "other", feedback: u ? { tone: "good", text: `Kuulin ${Ye(i.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${Ye(i.midi)}. Mikrofoni toimii, mutta testisävel on ${Ye(oi)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
      return;
    }
    if (o !== "listening" || this.state.input !== "mic") {
      this.route(i, "not-routed");
      return;
    }
    this.route(i, "game"), this.set({ lastStable: i.midi }), this.answer(i.midi, "mic");
  }
  /**
   * Virtuaalikitaran painallus. Jokainen painallus soi ja on täsmälleen yksi syötetapahtuma, joten
   * sama sävel kahdesti (A–A) on kaksi painallusta. Vastaukseksi lasketaan vain vastausvuorossa;
   * riffin jälkeen otelaudalla voi soitella vapaasti. Mallisoiton aikana otelauta on lukittu.
   */
  tap(i) {
    const o = this.state.phase;
    return this.state.input !== "board" || !Gh.includes(o) ? !1 : (this.audio.pluck(i), o === "listening" && this.answer(i, "board"), !0);
  }
  answer(i, o) {
    const u = this.checker;
    if (!u) return;
    const f = u.feed({ midi: i, round: this.round, input: o }), d = u.expected.length;
    f.type === "accepted" ? (this.set({ index: f.index + 1, marks: u.marks, feedback: { tone: "good", text: f.mark === "yellow" ? `${Ye(i)} löytyi (${f.index + 1}/${d}). Kohta korjattiin, joten pallukka on keltainen.` : `${Ye(i)} oikein (${f.index + 1}/${d}).` } }), f.complete && this.finish(u)) : f.type === "wrong" && this.set({ marks: u.marks, feedback: { tone: "bad", text: o === "mic" ? `Väärä sävel (kuulin ${Ye(f.played)}). Kokeile uudelleen.` : "Väärä sävel. Kokeile uudelleen." } });
  }
  /**
   * Riffi soitettu loppuun. Kirjataan kerran.
   * - Virheetön → success: pelaaja valitsee itse Soita uudelleen tai Seuraava riffi.
   * - Keltaisia → retry: vihreät ja keltaiset jäävät näkyviin. Ei automaattista mallia eikä uutta
   *   yritystä; pelaaja voi kuunnella ja kokeilla vapaasti ja valitsee itse Yritä uudelleen.
   * Molemmissa vapaa kokeilu: mikrofoni kuulee, mutta mitään ei arvioida.
   */
  finish(i) {
    const o = this.state.riff, u = this.practice.finish(), f = this.practice.failedAttempts, d = this.round;
    this.store.record({
      riff: o.id,
      input: i.input,
      hint: i.hintUsed,
      passed: u,
      wrong: i.wrongCount,
      octave: i.octaveCount,
      replays: this.replays,
      ms: Math.max(0, Math.round(this.clock() - (this.roundStart ?? this.clock()))),
      at: Date.now()
    }, () => {
      this.round === d && this.state.phase === "listening" && this.showResult(o, i, u, f);
    });
  }
  showResult(i, o, u, f) {
    this.set({ completedLevels: this.store.completedLevels(o.input), unlockedLevels: this.store.unlockedLevels(o.input), failedAttempts: f }), i.id === ai.id ? (this.practice = null, this.set({ feedback: { tone: "good", text: u ? `Hienoa! Opastus on tehty. Seuraavaksi ${qe[0].name}: kolme riffiä ${qe[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Opastus on tehty. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä." } }), this.enterFreeTry("success")) : u ? (this.practice = null, this.set({ feedback: { tone: "good", text: o.hintUsed ? "Virheetön, vihjeen kanssa! Riffi läpäisty." : "Virheetön! Kaikki pallukat vihreinä – riffi läpäisty." } }), this.enterFreeTry("success")) : (this.set({ feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä. Voit kuunnella ja kokeilla säveliä vapaasti – niitä ei arvioida ennen kuin valitset Yritä uudelleen." + (this.practice.memoryActive ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa yrityksessä." : "") } }), this.enterFreeTry("retry"));
  }
  showLevelComplete() {
    this.micOpen && this.audio.pauseAnalysis();
    const i = this.store.level(this.state.input);
    this.set({
      phase: "level-complete",
      level: i,
      completedLevels: this.store.completedLevels(this.state.input),
      unlockedLevels: this.store.unlockedLevels(this.state.input),
      feedback: null,
      hint: !1
    });
  }
  // ---- sivutoiminnot ----
  /**
   * Kuuntele riffi / Pysäytä kuuntelu (sama painike).
   * - Kesken yrityksen malli soi, eikä mitään nollata: sama paikka, samat pallukat, muistivihjeet ja laskurit.
   *   Mikrofonin analyysi on tauolla mallin ajan, ja vuoro jatkuu suojavaiheen kautta.
   * - ready: ensimmäinen kuuntelu, sitten vuoro.
   * - success / retry: pelkkä kuuntelu, vaihe ja pallukat eivät muutu.
   */
  listen() {
    if (this.state.modelPlaying) {
      this.stopListening();
      return;
    }
    const i = this.state.phase;
    if (i === "success" || i === "retry") {
      this.playModel(!1);
      return;
    }
    ["ready", "listening", "output-settling"].includes(i) && (i !== "ready" && this.replays++, this.playModel(!0));
  }
  /** Pysäytä kuuntelu: malli katkeaa, eteneminen säilyy; vuoro jatkuu suojavaiheen kautta. */
  stopListening() {
    if (!this.state.modelPlaying) return;
    const i = ++this.op;
    this.audio.stopModel(), this.set({ modelPlaying: !1, playing: null }), this.state.phase === "model-playing" ? this.afterModel(i) : jc.includes(this.state.phase) && this.enterFreeTry(this.state.phase);
  }
  /** Aloita uusi yritys samalla riffillä ilman mallia. Kesken jäänyt yritys ei ole epäonnistunut kokonaisyritys. */
  restart() {
    const i = this.state.phase;
    if (i === "retry") {
      this.beginRound(this.state.riff, "listen");
      return;
    }
    ["ready", "listening", "output-settling", "model-playing"].includes(i) && (this.state.modelPlaying && this.stopListening(), this.startAttempt(), this.set({ feedback: { tone: "info", text: "Uusi yritys: aloita riffi alusta." } }), this.micOpen && this.audio.resumeAnalysis(), this.startListening());
  }
  /**
   * Yritä uudelleen (keltaisten jälkeen): uusi arvioitava yritys ensimmäisestä sävelestä. Värit ja
   * eteneminen nollataan, muistivihjeet säilyvät. Malli ei soi itsestään; sitä voi kuunnella milloin vain.
   */
  retry() {
    this.state.phase === "retry" && this.beginRound(this.state.riff, "listen");
  }
  /** Soita uudelleen (virheettömän jälkeen): sama riffi uutena yrityksenä. Läpäisy säilyy. */
  playAgain() {
    this.state.phase === "success" && !this.state.tutorial && this.beginRound(this.state.riff, "listen");
  }
  toggleHint() {
    const i = !this.state.hint;
    i && this.checker?.useHint(), this.set({ hint: i });
  }
  /** Seuraava riffi; kotitreenin kolmannen jälkeen onnittelunäkymä. */
  next() {
    this.state.phase === "success" && this.beginRound();
  }
  /** Onnittelunäkymästä: seuraava taso. Ei koskaan automaattisesti. */
  continueLevel() {
    if (this.state.phase !== "level-complete") return;
    const i = this.state.level.number + 1;
    qe.some((o) => o.number === i) && (this.store.startLevel(this.state.input, i), this.beginRound());
  }
  /** Onnittelunäkymästä: sama taso alusta (tai annettu taso, esim. viimeisen jälkeen taso 1). */
  repeatLevel(i = this.state.level.number) {
    this.state.phase === "level-complete" && (this.store.startLevel(this.state.input, i), this.beginRound());
  }
  /** Tauko: soitto pysähtyy ja mikrofoni vapautetaan. Jatko vaatii painalluksen. */
  pause(i) {
    wo.includes(this.state.phase) && (this.pausedFrom = this.state.phase, ++this.op, this.cancelTimers(), this.calibration = null, this.audio.stopModel(), this.closeMic(), this.set({ phase: "paused", pausedReason: i, playing: null, modelPlaying: !1, heard: null, calibrating: !1 }));
  }
  resume() {
    if (this.state.phase !== "paused") return;
    const i = this.pausedFrom ?? "listening";
    if (this.pausedFrom = null, this.set({ pausedReason: null }), i === "level-complete") {
      this.set({ phase: i });
      return;
    }
    const o = this.state.feedback, u = () => {
      i === "mic-check" ? this.enterMicCheck() : i === "tools" ? this.enterTools(this.state.tool) : jc.includes(i) ? (this.set({ feedback: o }), this.enterFreeTry(i)) : this.startListening();
    };
    this.state.input === "mic" ? this.openMicThen(u) : u();
  }
  micLost() {
    const i = this.state.phase;
    this.closeMic(), this.calibration = null, wo.includes(i) && (this.pausedFrom = i, ++this.op, this.cancelTimers(), this.audio.stopModel(), this.set({ phase: "paused", pausedReason: "mic-lost", playing: null, modelPlaying: !1, heard: null, micInfo: null, calibrating: !1 }));
  }
  /** Lopeta: kaikki pysähtyy, aloitusnäkymä. Edistyminen on jo tallennettu. */
  stop() {
    ++this.op, this.cancelTimers(), this.calibration = null, this.audio.stopModel(), this.closeMic(), this.practice = null, this.pausedFrom = null, this.afterCheck = null, this.set({
      phase: "idle",
      playing: null,
      modelPlaying: !1,
      heard: null,
      feedback: null,
      error: "",
      pausedReason: null,
      index: 0,
      hint: !1,
      memory: [],
      failedAttempts: 0,
      calibrating: !1,
      micInfo: null,
      diag: null,
      tuner: null,
      ...this.position(this.state.input)
    });
  }
  closeMic() {
    this.micSession++, this.micOpen && this.audio.closeMic(), this.micOpen = !1;
  }
}
const jo = "writes", Bc = "writeRevision", $c = "writeId", Po = 2e3, Jh = 5e3;
let Un;
function Uc() {
  if (Un) return Un;
  const a = new Promise((i, o) => {
    let u = !0;
    const f = () => {
      u = !1, clearTimeout(g);
    }, d = (S) => {
      f(), o(new Error(S));
    }, g = setTimeout(() => d("Selaintietokanta ei vastannut."), Po), v = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const S = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      S.onupgradeneeded = (T) => {
        u ? T.oldVersion === 0 && S.result.createObjectStore(jo) : S.transaction?.abort();
      }, S.onsuccess = () => {
        const T = S.result;
        if (!u) {
          T.close();
          return;
        }
        f(), T.onversionchange = T.onclose = () => {
          T.close(), Un === a && (Un = void 0);
        }, i(T);
      }, S.onerror = S.onblocked = v;
    } catch {
      v();
    }
  });
  return Un = a, a.catch(() => {
    Un === a && (Un = void 0);
  }), a;
}
function di(a) {
  try {
    const i = JSON.parse(a ?? "null"), o = i?.[Bc];
    return {
      version: i?.version,
      id: i?.[$c],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function Zh(a, i, o) {
  return i === void 0 ? a : { ...a, [Bc]: i, [$c]: o };
}
function bh(a) {
  return a ? "revision" in a ? { last: { ...a, version: di(a.raw ?? null).version } } : a : {};
}
function Ts(a, i) {
  return a.revision === i.revision && a.id === i.id;
}
function Kn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Vc(a, i, o, u) {
  return new Promise((f, d) => {
    const g = o - Date.now();
    if (g <= 0) {
      d(Kn());
      return;
    }
    const v = a.transaction(jo, "readwrite", { durability: "strict" });
    let S = !0, T;
    const j = () => {
      S = !1, clearTimeout(P);
    }, _ = (A) => {
      if (S) {
        j();
        try {
          v.abort();
        } catch {
        }
        d(A);
      }
    }, P = setTimeout(() => _(Kn()), g);
    v.oncomplete = () => {
      S && (j(), f(T));
    }, v.onabort = () => {
      S && (j(), d(v.error ?? Kn()));
    };
    try {
      const A = v.objectStore(jo), R = A.get(i);
      R.onsuccess = () => {
        if (S) {
          if (Date.now() >= o) {
            _(Kn());
            return;
          }
          try {
            T = u(bh(R.result), A);
          } catch (L) {
            _(L);
          }
        }
      };
    } catch (A) {
      _(A);
    }
  });
}
class wr extends Error {
}
async function Hc(a, i) {
  const o = a.getItem(i);
  if (o === null) return { raw: o, digest: null };
  const u = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(o)), f = Array.from(new Uint8Array(u), (d) => d.toString(16).padStart(2, "0")).join("");
  return { raw: o, digest: f };
}
function Wc(a, i) {
  const o = di(i);
  if (a.intent) {
    if (Ts(a.intent, o)) return i;
    throw new wr();
  }
  const u = a.last;
  if (!u || Ts(u, o)) return i;
  if (u.raw !== void 0 && Ts(u, di(u.raw)) && i === u.predecessor) return u.raw;
  throw new wr();
}
function ep(a, i, o) {
  return i === a.raw || i === null || o === a.predecessor;
}
async function Co(a, i) {
  for (; ; )
    try {
      return await i();
    } catch (o) {
      if (!(o instanceof wr)) throw o;
      if (Date.now() + 25 >= a)
        throw new Error("Selaintallennuksen tilaa ei voitu varmistaa. Eriävää kopiota ei korvattu.");
      await new Promise((u) => setTimeout(u, 25));
    }
}
async function No(a, i, o, u) {
  const f = await Hc(o, i).catch(() => {
  });
  return Vc(a, i, u, (d, g) => {
    const v = d.confirmed;
    if (!v) {
      if (!f) throw Kn();
      const j = o.getItem(i), _ = Wc(d, j);
      return { raw: _, mirrored: _ === j };
    }
    const S = { raw: v.raw, mirrored: !1 };
    if (!f) return S;
    const T = o.getItem(i);
    if (T !== v.raw) {
      if (T !== f.raw) throw new wr();
      if (!ep(v, T, f.digest)) return S;
      try {
        o.setItem(i, v.raw);
      } catch {
        return S;
      }
    }
    return v.mirrored || g.put({ confirmed: { ...v, mirrored: !0 } }, i), { ...S, mirrored: !0 };
  });
}
function tp(a, i, o) {
  return Kc(a, async () => {
    const u = await Uc(), f = Date.now() + Po;
    return Co(f, () => No(u, a, i, f));
  }, o);
}
function np(a, i, o, u) {
  return Kc(a, async () => {
    const f = await Uc(), d = Date.now() + Po, g = crypto.randomUUID(), v = await Co(d, async () => {
      const S = await Hc(i, a), T = await Vc(f, a, d, (j, _) => {
        const P = i.getItem(a);
        if (P !== S.raw) throw new wr();
        const A = j.confirmed;
        if (A && P !== A.raw) return;
        const R = A ? A.raw : Wc(j, P), L = Math.max(A?.revision ?? 0, j.last?.revision ?? 0, di(R).revision ?? 0) + 1;
        if (!Number.isSafeInteger(L)) throw Kn();
        const I = o(R, L, g);
        if (I === void 0) return { raw: R };
        if (!Ts({ revision: L, id: g }, di(I))) throw Kn();
        return _.put({ confirmed: { revision: L, id: g, raw: I, predecessor: S.digest, mirrored: !1 } }, a), { raw: I };
      });
      if (T) return T.raw;
      throw await No(f, a, i, d), new wr();
    });
    try {
      return await Co(d, () => No(f, a, i, d));
    } catch {
      return { raw: v, mirrored: !1 };
    }
  }, u);
}
async function Kc(a, i, o) {
  if (!o) return i();
  const u = new AbortController();
  let f = !1, d;
  try {
    return await new Promise((g, v) => {
      d = setTimeout(() => {
        v(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, Jh), o.request(a, { signal: u.signal }, () => {
        if (!u.signal.aborted)
          return f = !0, clearTimeout(d), i().then(g, v);
      }).catch(v);
    });
  } catch (g) {
    if (clearTimeout(d), f || u.signal.aborted) throw g;
    return i();
  }
}
const rp = 4e3, Nc = 12, ip = 1500;
function sp(a, i) {
  const o = a.left + a.stickyLeft, u = a.right;
  let f = 0;
  if (i.left < o ? f = i.left - o - Nc : i.right > u && (f = i.right - u + Nc), f === 0) return null;
  const d = Math.max(0, Math.min(a.maxScroll, a.scrollLeft + f));
  return Math.abs(d - a.scrollLeft) < 1 ? null : d;
}
function lp(a, i) {
  return i.right <= a.left + a.stickyLeft || i.left >= a.right;
}
function op(a, i, o, { stickySelector: u, enabled: f = !0, playback: d } = {}) {
  const g = je.useRef(0), v = je.useRef(!1), S = je.useRef(""), T = je.useRef(0), j = je.useRef(d);
  je.useEffect(() => {
    const _ = a.current;
    if (!_ || !f) return;
    const P = () => {
      g.current = Date.now() + rp;
    }, A = () => {
      v.current = !0, P();
    }, R = () => {
      v.current && (v.current = !1, P());
    }, L = (I) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(I.key) && P();
    };
    return _.addEventListener("pointerdown", A, { passive: !0 }), _.addEventListener("touchstart", A, { passive: !0 }), _.addEventListener("wheel", P, { passive: !0 }), _.addEventListener("keydown", L), window.addEventListener("pointerup", R, { passive: !0 }), window.addEventListener("pointercancel", R, { passive: !0 }), window.addEventListener("touchend", R, { passive: !0 }), window.addEventListener("touchcancel", R, { passive: !0 }), () => {
      _.removeEventListener("pointerdown", A), _.removeEventListener("touchstart", A), _.removeEventListener("wheel", P), _.removeEventListener("keydown", L), window.removeEventListener("pointerup", R), window.removeEventListener("pointercancel", R), window.removeEventListener("touchend", R), window.removeEventListener("touchcancel", R);
    };
  }, [a, f]), je.useLayoutEffect(() => {
    const _ = d !== void 0 && !!d && d !== j.current;
    j.current = d, _ && !v.current && (g.current = 0);
  }, [d]), je.useLayoutEffect(() => {
    d === void 0 && S.current === "" && o !== "" && Date.now() - T.current > ip && !v.current && (g.current = 0), S.current !== "" && o === "" && (T.current = Date.now()), S.current = o;
    const _ = a.current;
    if (!_ || !f || !o || v.current || Date.now() < g.current) return;
    const P = _.querySelector(i);
    if (!P) return;
    const A = _.getBoundingClientRect(), R = P.getBoundingClientRect(), L = u ? _.querySelector(u) : null, I = L && getComputedStyle(L).position === "sticky" ? L.getBoundingClientRect().width : 0, Z = {
      left: A.left,
      right: A.left + _.clientWidth,
      scrollLeft: _.scrollLeft,
      maxScroll: _.scrollWidth - _.clientWidth,
      stickyLeft: I
    }, O = sp(Z, R);
    if (O === null) return;
    const b = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || lp(Z, R);
    typeof _.scrollTo == "function" ? _.scrollTo({ left: O, behavior: b ? "auto" : "smooth" }) : _.scrollLeft = O;
  }, [a, i, o, u, f, d]);
}
const ap = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), up = ["e", "B", "G", "D", "A", "E"];
function cp({ string: a }) {
  return /* @__PURE__ */ p.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ p.jsxs("span", { children: [
      a + 1,
      " · ",
      /* @__PURE__ */ p.jsx("strong", { children: up[a] })
    ] }),
    a === 0 ? /* @__PURE__ */ p.jsx("small", { children: "ohuin" }) : a === 5 ? /* @__PURE__ */ p.jsx("small", { children: "paksuin" }) : null
  ] });
}
const fp = (a) => ({ "--string-thickness": 1.25 + a * 0.45 + "px" }), dp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function hp({ min: a, max: i }) {
  return /* @__PURE__ */ p.jsx("thead", { children: /* @__PURE__ */ p.jsxs("tr", { children: [
    /* @__PURE__ */ p.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - a + 1 }, (o, u) => {
      const f = a + u;
      return /* @__PURE__ */ p.jsxs("th", { scope: "col", className: f === 0 ? "open-fret" : "", children: [
        f,
        f > 0 && f % 12 === 0 ? /* @__PURE__ */ p.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : ap.has(f) ? /* @__PURE__ */ p.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, f);
    })
  ] }) });
}
function pp({ area: a, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: f, caption: d = "Otelauta", follow: g = "hints", playback: v }) {
  const S = { "--cols": a.max - a.min + 1 }, { strings: T, min: j, max: _ } = a, [P, A] = je.useState({ string: Math.min(...T), fret: j }), R = je.useRef(null), L = new Map(i.map((Q) => [si(Q), Q])), I = i.map((Q) => `${si(Q)}${Q.kind}`).join(",");
  je.useEffect(() => {
    if (g !== "hints") return;
    const Q = R.current, H = Q?.querySelector(".target, .anchor");
    Q && H && (Q.scrollLeft += H.getBoundingClientRect().left - Q.getBoundingClientRect().left - Q.clientWidth / 2 + H.clientWidth / 2);
  }, [I, g]), je.useEffect(() => {
    g === "playing" && R.current && (R.current.scrollLeft = 0);
  }, [g, j, _]);
  const Z = i.find((Q) => Q.kind === "playing");
  op(R, ".playing", Z ? si(Z) : "", { stickySelector: "tbody th", enabled: g === "playing", playback: v });
  const [O, K] = je.useState({ left: !1, right: !1 });
  je.useEffect(() => {
    const Q = R.current;
    if (!Q) return;
    const H = () => {
      const he = Q.scrollLeft > 2, Me = Q.scrollLeft + Q.clientWidth < Q.scrollWidth - 2;
      K((xe) => xe.left === he && xe.right === Me ? xe : { left: he, right: Me });
    };
    H(), Q.addEventListener("scroll", H, { passive: !0 });
    const re = typeof ResizeObserver > "u" ? null : new ResizeObserver(H);
    return re?.observe(Q), () => {
      Q.removeEventListener("scroll", H), re?.disconnect();
    };
  }, [I, j, _]);
  const b = T.includes(P.string) && P.fret >= j && P.fret <= _ ? P : { string: Math.min(...T), fret: j };
  return /* @__PURE__ */ p.jsxs("div", { className: "fret-wrap" + (O.left ? " more-left" : "") + (O.right ? " more-right" : ""), children: [
    (O.left || O.right) && /* @__PURE__ */ p.jsxs("p", { className: "fret-scroll-hint", children: [
      O.left && /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      O.left && O.right ? "molemmilla puolilla" : O.right ? "oikealla" : "vasemmalla",
      O.right && /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ p.jsx("div", { ref: R, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ p.jsxs("table", { className: "practice-board", style: S, children: [
      /* @__PURE__ */ p.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ p.jsx(hp, { min: j, max: _ }),
      /* @__PURE__ */ p.jsx("tbody", { children: Ic.OPEN_PITCHES.map((Q, H) => /* @__PURE__ */ p.jsxs("tr", { className: T.includes(H) ? "" : "unused", style: fp(H), children: [
        /* @__PURE__ */ p.jsxs("th", { scope: "row", "aria-label": `${H + 1}. kieli: ${Eo[H]}${o.includes(H) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ p.jsx(cp, { string: H }),
          o.includes(H) && /* @__PURE__ */ p.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        ch([H], j, _).map((re) => {
          const he = L.get(si(re)), Me = `${Eo[H]}-kieli, ${ah(re.fret)}`;
          return /* @__PURE__ */ p.jsx("td", { className: `${re.fret === 0 ? "open-fret " : ""}${he ? he.kind === "answer" ? "target" : he.kind : ""}`, children: /* @__PURE__ */ p.jsx(
            "button",
            {
              type: "button",
              "data-string": H,
              "data-fret": re.fret,
              tabIndex: b.string === H && b.fret === re.fret ? 0 : -1,
              onFocus: () => A(re),
              onKeyDown: (xe) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(xe.key)) return;
                xe.preventDefault();
                const We = [...T].sort((Ke, Pe) => Ke - Pe), De = We.indexOf(H), Re = xe.key === "ArrowUp" ? We[Math.max(0, De - 1)] : xe.key === "ArrowDown" ? We[Math.min(We.length - 1, De + 1)] : H, Be = xe.key === "Home" ? j : xe.key === "End" ? _ : Math.max(j, Math.min(_, re.fret + (xe.key === "ArrowRight" ? 1 : xe.key === "ArrowLeft" ? -1 : 0)));
                xe.currentTarget.closest("table")?.querySelector(`button[data-string="${Re}"][data-fret="${Be}"]`)?.focus();
              },
              disabled: u || !T.includes(H),
              "aria-label": Me + (he ? `, ${dp[he.kind]}${he.label ? " " + he.label : ""}` : ""),
              onClick: () => f?.(re),
              children: he ? /* @__PURE__ */ p.jsx("span", { className: "dot", children: he.label || "●" }) : null
            }
          ) }, re.fret);
        })
      ] }, H)) })
    ] }) })
  ] });
}
const kr = (a, i = 1) => a.toFixed(i).replace(".", ","), yr = (a) => {
  const i = Math.round(Es(a));
  return `${i < 0 ? "−" : ""}${Math.abs(i)} dB`;
}, Qc = (a) => (a > 0 ? "+" : a < 0 ? "−" : "±") + kr(Math.abs(a), 0);
function xo({ s: a, game: i }) {
  const o = a.devices.some((u) => u.id === a.device);
  return /* @__PURE__ */ p.jsxs("div", { className: "riff-device", children: [
    /* @__PURE__ */ p.jsx("label", { htmlFor: "riff-device", children: "Äänitulo" }),
    /* @__PURE__ */ p.jsxs("select", { id: "riff-device", value: o || !a.device ? a.device : "", onChange: (u) => i.setDevice(u.target.value), children: [
      /* @__PURE__ */ p.jsx("option", { value: "", children: "Järjestelmän oletus" }),
      a.devices.map((u) => /* @__PURE__ */ p.jsx("option", { value: u.id, children: u.label }, u.id))
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "riff-help", "data-testid": "mic-device", children: [
      a.micInfo ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        "Käytössä: ",
        /* @__PURE__ */ p.jsx("strong", { children: a.micInfo.label || "nimetön äänitulo" }),
        " · ",
        a.micInfo.channels,
        " ",
        a.micInfo.channels === 1 ? "kanava" : "kanavaa",
        " · ",
        kr(a.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      a.micInfo?.fallback && /* @__PURE__ */ p.jsx(p.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !a.devices.length && a.micInfo && /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const mp = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, Mc = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, Rc = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, vp = { game: "riffiyritykseen", "mic-check": "mikrofonitestiin", "not-routed": "ei välitetty (ei vastausvuoroa)" };
function yp({ s: a }) {
  const i = a.diag;
  if (!i) return /* @__PURE__ */ p.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const o = i.frame, u = i.pluck, f = o.rms >= i.minRms, d = Math.max(0, Math.min(100, (Es(o.rms) + 60) / 60 * 100)), g = Math.max(0, Math.min(100, (Es(i.minRms) + 60) / 60 * 100)), v = (S, T, j, _) => /* @__PURE__ */ p.jsxs("li", { className: S ? "ok" : "no", "data-testid": `diag-${_}`, children: [
    /* @__PURE__ */ p.jsxs("strong", { children: [
      /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: S ? "●" : "○" }),
      " ",
      T
    ] }),
    /* @__PURE__ */ p.jsx("span", { children: j })
  ] });
  return /* @__PURE__ */ p.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ p.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(Es(o.rms)), children: [
      /* @__PURE__ */ p.jsx("span", { className: "fill", style: { width: d + "%" } }),
      /* @__PURE__ */ p.jsx("span", { className: "threshold", style: { left: g + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ p.jsxs("ol", { className: "riff-stages", children: [
      v(f, "1. Ääntä mikrofonista", /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        yr(o.rms),
        " (kynnys ",
        yr(i.minRms),
        ")",
        o.levels.length > 1 ? ` · kanavat ${o.levels.map(yr).join(" / ")}, analysoidaan kanavaa ${o.channel + 1}` : "",
        o.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      v(o.status === "pitch" || o.status === "off-pitch", "2. Sävelkorkeus", o.frequency ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        kr(o.frequency),
        " Hz · ",
        o.midi !== void 0 ? `${Ye(o.midi)} (MIDI ${o.midi})` : "–",
        " · ",
        o.cents !== void 0 ? `${Qc(o.cents)} snt` : "",
        " · selkeys ",
        Math.round((o.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        mp[o.status],
        o.clarity ? ` Selkeys ${Math.round(o.clarity * 100)} %.` : ""
      ] }), "pitch"),
      v(
        !!u.candidate && u.reason === "stabilizing" || !!u.last && u.reason === null,
        "3. Vakaa sävel",
        u.candidate ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          Ye(u.candidate.midi),
          ": ",
          Math.round(u.candidate.heldMs),
          " / 240 ms"
        ] }) : u.reason ? Mc[u.reason] : "–",
        "stable"
      ),
      v(u.armed, "4. Uusi näppäily", /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        u.armed ? `Valmis hyväksymään (${Rc[u.armedBy]}).` : u.reason ? Mc[u.reason] : "Odotetaan uutta näppäystä.",
        u.last && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ p.jsx("strong", { children: Ye(u.last.midi) }),
          " (",
          Rc[u.last.armedBy],
          "), näppäilyjä ",
          u.count,
          "."
        ] })
      ] }), "pluck"),
      v(i.routed.last?.route === "game", "5. Välitetty pelille", i.routed.last ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        Ye(i.routed.last.midi),
        " → ",
        vp[i.routed.last.route],
        " · yhteensä ",
        i.routed.count
      ] }) : "Ei vielä näppäilyjä.", "routed")
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "riff-help", children: [
      "Taustakohina ",
      a.noise ? `${yr(a.noise.noise)} → äänikynnys ${yr(a.minRms)}` : `ei mitattu, oletuskynnys ${yr(a.minRms)}`,
      ". Diagnostiikka ei lähetä mitään peliin."
    ] })
  ] });
}
const gp = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function kp({ s: a, game: i }) {
  const o = a.tuner, u = o?.cents ?? 0, f = o && ["flat", "in-tune", "sharp"].includes(o.status), d = 50 + Math.max(-50, Math.min(50, u));
  return /* @__PURE__ */ p.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ p.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ p.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": a.tunerTarget === null, onClick: () => i.setTunerTarget(null), children: "Auto" }),
      Cs.map((g) => /* @__PURE__ */ p.jsxs("button", { type: "button", "aria-pressed": a.tunerTarget === g.midi, onClick: () => i.setTunerTarget(g.midi), children: [
        /* @__PURE__ */ p.jsx("strong", { children: g.name }),
        /* @__PURE__ */ p.jsxs("small", { children: [
          g.number,
          ". kieli"
        ] })
      ] }, g.midi))
    ] }),
    /* @__PURE__ */ p.jsxs("div", { className: `riff-tuner-readout ${o?.status ?? "no-signal"}`, role: "status", "data-testid": "tuner-status", "data-status": o?.status ?? "no-signal", children: [
      /* @__PURE__ */ p.jsx("p", { className: "target", children: o ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        "Tavoite ",
        /* @__PURE__ */ p.jsx("strong", { children: o.target.name }),
        " (",
        kr(440 * 2 ** ((o.target.midi - 69) / 12), 2),
        " Hz)",
        o.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ p.jsx("p", { className: "value", "data-testid": "tuner-cents", children: f ? `${Qc(u)} senttiä` : "–" }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ p.jsx("span", { className: "zone", style: { left: `${50 - _s}%`, width: `${_s * 2}%` } }),
        f && /* @__PURE__ */ p.jsx("span", { className: "needle", style: { left: d + "%" } }),
        /* @__PURE__ */ p.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ p.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ p.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ p.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: o?.status === "far" && o.heardMidi !== void 0 ? `Kuulen ${Ye(o.heardMidi)} (${kr(o.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${o.target.name}. Tarkista, että soitat oikeaa kieltä.` : gp[o?.status ?? "no-signal"] }),
      o?.frequency && o.status !== "far" && /* @__PURE__ */ p.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        kr(o.frequency, 2),
        " Hz",
        o.heardMidi !== void 0 ? ` · lähin sävel ${Ye(o.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      _s,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin peli, mutta sen lukemat eivät koskaan mene peliin."
    ] })
  ] });
}
const wp = { strings: _o, min: Fh, max: Oh, fixed: "" }, xp = (a) => a.level.strings, Sp = {
  manual: "Peli on tauolla.",
  background: "Peli pysähtyi, koska välilehti siirtyi taustalle. Mikrofoni ja äänet on suljettu.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite ja jatka."
}, Ep = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, Pc = { pending: "", red: "✗", green: "✓", yellow: "↻" };
function Lc(a) {
  const i = a.heard;
  return i ? i.status === "silent" ? "alle äänikynnyksen" : i.status === "pitch" && i.midi !== void 0 ? Ye(i.midi) : i.status === "off-pitch" && i.midi !== void 0 ? `${Ye(i.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function _p(a) {
  const i = /* @__PURE__ */ new Map();
  return a.riff.spots.forEach((o, u) => {
    const f = { ...o, midi: a.riff.midi[u] }, d = si(f), g = i.get(d);
    i.set(d, { ...f, kind: a.playing === u ? "playing" : g?.kind ?? "answer", label: g ? `${g.label}·${u + 1}` : String(u + 1) });
  }), [...i.values()];
}
const So = (a) => `${qe[a - 1]?.name ?? `Kotitreeni ${a}`} – ${qe[a - 1]?.title ?? ""}`;
function Tp({ s: a }) {
  const i = a.riff.midi.length;
  return /* @__PURE__ */ p.jsx("ol", { className: "riff-slots", "aria-label": `Ratkaistu ${a.index} / ${i} säveltä`, "data-testid": "slots", children: a.riff.midi.map((o, u) => {
    const f = a.marks[u] ?? "pending", d = a.modelPlaying && a.playing === u, g = (f === "pending" || f === "red") && u === a.index && a.phase === "listening", v = f === "pending" && a.memory[u] != null, S = f === "green" || f === "yellow" ? Ye(o) : d ? "♪" : v ? Ye(a.memory[u]) : Pc[f] || (g ? "?" : "");
    return /* @__PURE__ */ p.jsxs(
      "li",
      {
        className: `${f}${g ? " current" : ""}${d ? " model" : ""}${v ? " memory" : ""}`,
        "data-mark": f,
        "aria-label": `${u + 1}. sävel: ${Ep[f]}${v ? `, muistivihje ${Ye(a.memory[u])}` : ""}${g ? ", vuorossa" : ""}`,
        children: [
          /* @__PURE__ */ p.jsx("span", { className: "slot-note", "aria-hidden": "true", children: S }),
          (f === "green" || f === "yellow") && /* @__PURE__ */ p.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: Pc[f] })
        ]
      },
      u
    );
  }) });
}
function jp({ game: a }) {
  const i = je.useSyncExternalStore(a.subscribe, a.getState), [o, u] = je.useState(null), f = je.useRef(), d = ["ready", "model-playing", "output-settling", "listening", "success", "retry", "paused"].includes(i.phase), g = d ? "play" : i.phase, v = je.useRef(null), S = je.useRef(null), T = je.useRef(g);
  je.useEffect(() => {
    T.current !== g && (g === "level-complete" ? S.current?.focus() : v.current?.focus()), T.current = g;
  }, [g]), je.useEffect(() => {
    const O = () => {
      document.visibilityState === "hidden" && a.pause("background");
    }, K = () => a.stop(), b = () => {
      a.refreshDevices();
    };
    return document.addEventListener("visibilitychange", O), window.addEventListener("pagehide", K), navigator.mediaDevices?.addEventListener?.("devicechange", b), () => {
      document.removeEventListener("visibilitychange", O), window.removeEventListener("pagehide", K), navigator.mediaDevices?.removeEventListener?.("devicechange", b), clearTimeout(f.current);
    };
  }, [a]);
  const j = i.riff.midi.length, _ = i.input === "board", P = _ && ["ready", "listening", "success", "retry"].includes(i.phase), A = xp(i);
  function R() {
    clearTimeout(f.current), u(null), a.stop();
  }
  function L(O) {
    a.tap(O.midi) && (clearTimeout(f.current), u((K) => ({ p: O, n: (K?.n ?? 0) + 1 })), f.current = setTimeout(() => u(null), 450));
  }
  const I = [
    ...i.hint ? _p(i) : [],
    ...o && _ ? [{ ...o.p, kind: "playing", label: Ye(o.p.midi) }] : []
  ];
  if (i.phase === "idle") {
    const O = (Q) => a.progress(Q), K = O(i.input).level, b = (Q) => `${qe[O(Q).level - 1].name}, suoritettu ${O(Q).completed.length}/${qe.length}`;
    return /* @__PURE__ */ p.jsxs("section", { className: "riff-game", "data-phase": "idle", "aria-labelledby": "riff-title", children: [
      /* @__PURE__ */ p.jsxs("a", { className: "back-link riff-back", href: "kitaraharjoittelija.html?polku=otelauta", children: [
        /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: "←" }),
        " Takaisin harjoitusvalikkoon"
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "intro riff-intro", children: [
        /* @__PURE__ */ p.jsx("h1", { id: "riff-title", ref: v, tabIndex: -1, children: "Riffikaiku (beta)" }),
        /* @__PURE__ */ p.jsx("p", { children: "Kuuntele lyhyt riffi ja soita se takaisin samassa järjestyksessä. Harjoittele omaan tahtiisi." })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-next", "data-testid": "next-training", children: [
        /* @__PURE__ */ p.jsx("p", { className: "eyebrow", children: O("mic").completed.length || O("board").completed.length ? "JATKA" : "ALOITA TÄSTÄ" }),
        /* @__PURE__ */ p.jsx("h2", { children: So(K) }),
        /* @__PURE__ */ p.jsx("p", { children: "Kolme lyhyttä riffiä. Harjoituskieli näkyy korostettuna otelaudalla." })
      ] }),
      /* @__PURE__ */ p.jsx("h2", { children: "Millä soitat?" }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-choices", children: [
        /* @__PURE__ */ p.jsxs("button", { type: "button", className: "riff-choice", onClick: () => a.startMic(), children: [
          /* @__PURE__ */ p.jsx("strong", { children: "Oikea kitara" }),
          /* @__PURE__ */ p.jsx("span", { children: "Soita omalla kitaralla. Valitse äänitulo, testaa mikrofoni ja viritä halutessasi. Ääni käsitellään vain tässä selaimessa eikä sitä tallenneta." })
        ] }),
        /* @__PURE__ */ p.jsxs("button", { type: "button", className: "riff-choice", onClick: () => a.startBoard(), children: [
          /* @__PURE__ */ p.jsx("strong", { children: "Virtuaalikitara" }),
          /* @__PURE__ */ p.jsx("span", { children: "Soita otelaudalla hiirellä, kosketuksella tai näppäimistöllä. Ei mikrofonia." })
        ] })
      ] }),
      /* @__PURE__ */ p.jsxs("p", { className: "riff-tally", "data-testid": "tally", children: [
        "Oikea kitara: ",
        b("mic"),
        " · Virtuaalikitara: ",
        b("board")
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-tools-links", role: "group", "aria-label": "Oikean kitaran työkalut", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "link", onClick: () => a.openTools("tuner"), children: "Viritin" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "link", onClick: () => a.openTools("diagnostics"), children: "Mikrofonin diagnostiikka" })
      ] })
    ] });
  }
  const Z = i.phase === "ready" ? "Kuuntele riffi aloittaaksesi." : i.phase === "model-playing" ? "Kuuntele riffi…" : i.phase === "output-settling" ? "Valmistaudu…" : i.phase === "listening" ? i.modelPlaying ? "Kuuntele riffi…" : "Sinun vuorosi!" : i.phase === "success" ? "Riffi läpäisty!" : i.phase === "retry" ? "Riffi soitettu loppuun" : i.phase === "paused" ? Sp[i.pausedReason ?? "manual"] : "";
  return /* @__PURE__ */ p.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-input": i.input, "aria-labelledby": "riff-title", children: [
    !d && /* @__PURE__ */ p.jsxs("div", { className: "riff-top", children: [
      /* @__PURE__ */ p.jsx("h1", { id: "riff-title", ref: v, tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ p.jsxs("span", { children: [
        i.input === "mic" ? "Oikea kitara" : "Virtuaalikitara",
        i.micInfo && i.input === "mic" ? ` · ${i.micInfo.label}` : ""
      ] })
    ] }),
    i.phase === "permission" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", children: [
      /* @__PURE__ */ p.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa…" }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Salli mikrofoni selaimen kysymyksestä. Voit myös pelata virtuaalikitaralla." }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.startBoard(), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" })
      ] })
    ] }),
    i.phase === "error" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", children: [
      /* @__PURE__ */ p.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: i.error }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => a.startBoard(), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.startMic(), children: "Yritä mikrofonia uudelleen" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" })
      ] }),
      i.devices.length > 0 && /* @__PURE__ */ p.jsx(xo, { s: i, game: a })
    ] }),
    i.phase === "mic-check" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", "data-testid": "mic-setup", children: [
      /* @__PURE__ */ p.jsx("h2", { children: "Oikea kitara: valmistelu" }),
      /* @__PURE__ */ p.jsx(xo, { s: i, game: a }),
      /* @__PURE__ */ p.jsx("h3", { children: "Mikrofonin testi" }),
      i.calibrating ? /* @__PURE__ */ p.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }) : /* @__PURE__ */ p.jsxs("p", { children: [
        "Soita ",
        /* @__PURE__ */ p.jsxs("strong", { children: [
          "vapaa B-kieli (",
          Ye(oi),
          ")"
        ] }),
        ", toiseksi ohuin kieli, ja anna sen soida hetki."
      ] }),
      /* @__PURE__ */ p.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ p.jsx("strong", { "data-testid": "heard", children: Lc(i) })
      ] }),
      i.feedback && /* @__PURE__ */ p.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", "data-testid": "feedback", children: i.feedback.text }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", disabled: i.check === "waiting", onClick: () => a.continueAfterCheck(), children: i.check === "other" ? "Aloita silti harjoitus" : "Aloita harjoitus" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.openTools("tuner"), children: "Viritä kitara (valinnainen)" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.openTools("diagnostics"), children: "Mikrofonin diagnostiikka" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.switchInput("board"), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" })
      ] }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Jos sävel ei tunnistu, avaa diagnostiikka: se näyttää, tuleeko ääntä, tunnistuuko sävelkorkeus ja hyväksytäänkö näppäily." })
    ] }),
    i.phase === "tools" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", "data-testid": "tools", children: [
      /* @__PURE__ */ p.jsxs("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": i.tool === "tuner", onClick: () => a.setTool("tuner"), children: "Viritin" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": i.tool === "diagnostics", onClick: () => a.setTool("diagnostics"), children: "Diagnostiikka" })
      ] }),
      /* @__PURE__ */ p.jsx(xo, { s: i, game: a }),
      i.calibrating && /* @__PURE__ */ p.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
      i.feedback && !i.calibrating && /* @__PURE__ */ p.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", children: i.feedback.text }),
      i.tool === "tuner" ? /* @__PURE__ */ p.jsx(kp, { s: i, game: a }) : /* @__PURE__ */ p.jsx(yp, { s: i }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => a.startFromTools(), children: "Aloita harjoitus" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.closeTools(), children: "Takaisin" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.calibrate(), disabled: i.calibrating, children: "Mittaa taustakohina uudelleen" })
      ] })
    ] }),
    i.phase === "levels" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", "data-testid": "levels", children: [
      /* @__PURE__ */ p.jsx("h2", { children: "Kotitreenit" }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Jokainen kotitreeni harjoittaa yhtä kieltä kolmella riffillä. Seuraava avautuu edellisen suorittamisesta." }),
      /* @__PURE__ */ p.jsx("ol", { className: "riff-levels", children: qe.map((O) => {
        const K = i.completedLevels.includes(O.number), b = i.unlockedLevels.includes(O.number), Q = a.progress(i.input).level === O.number;
        return /* @__PURE__ */ p.jsxs("li", { className: K ? "done" : b ? "open" : "locked", children: [
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsxs("strong", { children: [
              O.name,
              " – ",
              O.title
            ] }),
            /* @__PURE__ */ p.jsx("span", { children: K ? "suoritettu" : Q ? "kesken" : b ? "avattu" : "lukittu" })
          ] }),
          b && /* @__PURE__ */ p.jsx("button", { type: "button", className: Q ? "primary" : "", onClick: () => a.chooseLevel(O.number, K && !Q), children: Q ? "Jatka" : K ? "Harjoittele uudelleen" : "Aloita" })
        ] }, O.number);
      }) }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Muiden kielten kotitreenit tulevat myöhemmin." }),
      /* @__PURE__ */ p.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ p.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" }) })
    ] }),
    i.phase === "level-complete" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel riff-cleared", "data-testid": "level-complete", children: [
      /* @__PURE__ */ p.jsx("h2", { tabIndex: -1, ref: S, children: "Onneksi olkoon!" }),
      /* @__PURE__ */ p.jsxs("p", { className: "riff-cleared-big", children: [
        So(i.level.number),
        " suoritettu!"
      ] }),
      i.level.number < qe.length ? /* @__PURE__ */ p.jsxs("p", { children: [
        "Soitit kaikki kolme riffiä oikein. Olet valmis seuraavaan kotitreeniin: ",
        So(i.level.number + 1),
        "."
      ] }) : /* @__PURE__ */ p.jsx("p", { children: "Olet suorittanut kaikki nykyiset kotitreenit. Muiden kielten kotitreenit ovat tulossa." }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        i.level.number < qe.length && /* @__PURE__ */ p.jsxs("button", { type: "button", className: "primary", onClick: () => a.continueLevel(), children: [
          "Jatka: ",
          qe[i.level.number].name
        ] }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.repeatLevel(), children: "Harjoittele uudelleen" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.openLevels(), children: "Kotitreenit" })
      ] }),
      /* @__PURE__ */ p.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ p.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" }) })
    ] }),
    d && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ p.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ p.jsx("p", { className: "riff-brand", children: "Riffikaiku (beta)" }),
        /* @__PURE__ */ p.jsx("h1", { id: "riff-title", ref: v, tabIndex: -1, "data-testid": "level-heading", children: i.tutorial ? `${qe[0].name} · Opastus` : `${i.level.name} · Riffi ${i.riffNumber}/${i.level.riffs.length}` }),
        /* @__PURE__ */ p.jsx("p", { className: "riff-name", children: i.tutorial ? "Kaksi säveltä" : i.riff.title })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-turn", children: [
        /* @__PURE__ */ p.jsx("p", { className: `riff-status ${i.phase === "listening" && !i.modelPlaying ? "turn" : i.phase === "success" ? "good" : ""}`, role: "status", "data-testid": "riff-status", children: Z }),
        /* @__PURE__ */ p.jsx("p", { className: "riff-instruction", "data-testid": "instruction", children: i.level.instruction })
      ] }),
      /* @__PURE__ */ p.jsx(Tp, { s: i }),
      /* @__PURE__ */ p.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
        "Ratkaistu ",
        i.index,
        "/",
        j,
        i.memory.some((O) => O !== null) ? " · muistivihjeet käytössä" : ""
      ] }),
      i.feedback && /* @__PURE__ */ p.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", "data-testid": "feedback", children: i.feedback.text }),
      i.input === "mic" && i.phase !== "paused" && /* @__PURE__ */ p.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee",
        ["ready", "success", "retry"].includes(i.phase) && !i.modelPlaying ? " (vapaa kokeilu, ei arvioida)" : "",
        ": ",
        /* @__PURE__ */ p.jsx("strong", { "data-testid": "heard", children: i.modelPlaying ? "tauolla mallin ajan" : Lc(i) })
      ] }),
      i.hint && /* @__PURE__ */ p.jsxs("div", { className: "riff-hint", "data-testid": "hint", children: [
        /* @__PURE__ */ p.jsxs("p", { children: [
          /* @__PURE__ */ p.jsx("strong", { children: "Sävelet:" }),
          " ",
          i.riff.midi.map(Ye).join(" – ")
        ] }),
        /* @__PURE__ */ p.jsx("p", { children: i.riff.tip })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: `riff-board ${A.length < _o.length ? "has-focus" : ""} ${A.map((O) => `focus-s${O}`).join(" ")}`, "data-testid": "board", children: [
        A.length < _o.length && /* @__PURE__ */ p.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
          /* @__PURE__ */ p.jsx("span", { className: "swatch", "aria-hidden": "true" }),
          " Harjoituskieli: ",
          A.map((O) => `${Eo[O]}-kieli`).join(" ja "),
          A.length === 1 ? ` (${Cp(A[0])})` : ""
        ] }),
        /* @__PURE__ */ p.jsx(
          pp,
          {
            area: wp,
            marks: I,
            disabled: !P,
            onAnswer: L,
            caption: _ ? P ? "Virtuaalikitara: kaikki kuusi kieltä, nauhat 0–5" : "Virtuaalikitara: odota mallin loppuun" : "Otelauta: soita oikealla kitaralla (mikrofoni kuulee vain sävelkorkeuden)"
          }
        )
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        i.phase === "paused" && /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => a.resume(), children: "Jatka" }),
        i.phase === "success" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => a.next(), children: i.tutorial ? `Aloita ${qe[0].name}` : "Seuraava riffi" }),
          !i.tutorial && /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => a.playAgain(), children: "Soita uudelleen" })
        ] }),
        i.phase === "retry" && /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => a.retry(), children: "Yritä uudelleen" }),
        i.phase !== "paused" && /* @__PURE__ */ p.jsx(
          "button",
          {
            type: "button",
            className: ["ready", "listening", "output-settling", "model-playing"].includes(i.phase) ? "primary" : "",
            onClick: () => a.listen(),
            "aria-pressed": i.modelPlaying,
            "data-testid": "listen",
            children: i.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi"
          }
        ),
        i.phase !== "paused" && /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": i.hint, onClick: () => a.toggleHint(), children: i.hint ? "Piilota vihje" : "Vihje" })
      ] }),
      /* @__PURE__ */ p.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ p.jsx("button", { type: "button", onClick: R, children: "Lopeta harjoitus" }) })
    ] })
  ] });
}
function Cp(a) {
  return ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"][a];
}
const Ss = "musiikin-kartta:riffikaiku:v1", Np = ["mic", "board"], Gc = "kotitreenit", qc = () => ({
  version: 1,
  structure: Gc,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] }
}), ui = (a) => typeof a == "number" && Number.isFinite(a) && a >= 0, Yc = (a) => a === "mic" || a === "board", Mo = (a) => Number.isInteger(a) && qe.some((i) => i.number === a), Mp = (a) => {
  const i = a;
  return !!i && typeof i == "object" && ui(i.done) && ui(i.solo) && ui(i.lastAt) && i.solo <= i.done && (i.passed === void 0 || ui(i.passed) && i.passed <= i.done && i.solo <= i.passed);
}, Rp = (a) => {
  const i = a;
  return !!i && typeof i == "object" && typeof i.riff == "string" && Yc(i.input) && typeof i.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((o) => ui(i[o])) && (i.passed === void 0 || typeof i.passed == "boolean") && (i.level === void 0 || Number.isInteger(i.level) && i.level > 0);
};
function Pp(a) {
  const i = qc();
  if (!a) return i;
  let o;
  try {
    o = JSON.parse(a);
  } catch {
    return i;
  }
  const u = o;
  if (!u || u.version !== 1) return i;
  i.tutorialDone = u.tutorialDone === !0, i.fullBoard = u.fullBoard === !0, typeof u.device == "string" && (i.device = u.device.slice(0, 256)), Yc(u.input) && (i.input = u.input);
  const f = u.structure !== Gc;
  for (const d of Np) {
    const g = u.stats?.[d];
    if (g && typeof g == "object")
      for (const [T, j] of Object.entries(g)) Mp(j) && (i.stats[d][T] = { ...j });
    const v = u.run?.[d];
    if (f) {
      v && v.level === 1 && Array.isArray(v.passed) && (i.run[d] = { level: 1, passed: qe[0].riffs.map((T) => T.id).filter((T) => v.passed.includes(T)) });
      continue;
    }
    if (v && Mo(v.level) && Array.isArray(v.passed)) {
      const T = qe.find((j) => j.number === v.level).riffs.map((j) => j.id);
      i.run[d] = { level: v.level, passed: T.filter((j) => v.passed.includes(j)) };
    }
    const S = u.levels?.[d];
    Array.isArray(S) && (i.levels[d] = [...new Set(S.filter(Mo))].sort((T, j) => T - j));
  }
  return Array.isArray(u.results) && (i.results = u.results.filter(Rp).slice(-300).map((d) => f && !d.legacy ? { ...d, legacy: !0 } : d)), i;
}
class Lp {
  constructor(i, o) {
    this.storage = i, this.locks = o, this.data = qc(), this.data = this.read().data;
  }
  storage;
  locks;
  data;
  warning = "";
  listeners = /* @__PURE__ */ new Set();
  getWarning = () => this.warning;
  subscribe = (i) => (this.listeners.add(i), () => {
    this.listeners.delete(i);
  });
  pendingWrites = 0;
  initialization;
  gameQueue = Promise.resolve();
  unsavedGame = /* @__PURE__ */ new Set();
  get unconfirmed() {
    return [...this.unsavedGame];
  }
  getUnconfirmedCount = () => this.unsavedGame.size;
  memoryOnly = !1;
  initialize() {
    return this.initialization ??= this.recover();
  }
  async recover() {
    if (!(!this.storage || !this.ordered))
      try {
        const i = await tp(Ss, this.storage, this.locks), o = this.read(i.raw);
        if (!o.fields) {
          this.warnGame();
          return;
        }
        this.pendingWrites || (this.data = o.data), this.warning = i.mirrored ? "" : "Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
      } catch {
        this.warnGame();
      } finally {
        this.listeners.forEach((i) => i());
      }
  }
  current() {
    if (!this.storage) return null;
    try {
      return this.storage.getItem(Ss);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(i = this.current()) {
    if (!this.storage) return { data: this.data, fields: null };
    try {
      const o = i === null ? {} : JSON.parse(i);
      if (o && typeof o == "object" && (i === null || o.version === 1))
        return { data: Pp(i), fields: o };
    } catch {
    }
    return { data: this.data, fields: null };
  }
  change(i, o) {
    const u = this.pendingWrites || this.memoryOnly ? null : this.read();
    u && (this.data = u.data);
    const f = i(this.data);
    if (f === void 0 && !this.ordered) return;
    if (!this.ordered || !this.storage) {
      const v = u?.fields && this.gameRaw(u.fields, this.data);
      let S = !1;
      if (v && this.storage)
        try {
          this.storage.setItem(Ss, v), S = !0;
        } catch {
          this.warnGame();
        }
      else (this.storage || this.ordered) && this.warnGame();
      return f !== void 0 && o?.(f, S), f;
    }
    const d = this.storage;
    this.pendingWrites++;
    let g = f;
    return this.gameQueue = this.gameQueue.then(async () => {
      try {
        const v = await np(Ss, d, (S, T, j) => {
          const _ = this.read(S);
          if (!_.fields) throw new Error("Pelin tallenne on tuntematon.");
          const P = i(_.data);
          if (P !== void 0)
            return g = P, this.gameRaw(_.fields, _.data, T, j);
        }, this.locks);
        this.memoryOnly = !1, this.warning = v.mirrored ? "" : "Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.", this.pendingWrites === 1 && (this.data = this.read(v.raw).data), g !== void 0 && o?.(g, !0);
      } catch {
        this.warnGame(), g !== void 0 && o?.(g, !1);
      } finally {
        this.pendingWrites--, this.listeners.forEach((v) => v());
      }
    }), f;
  }
  get ordered() {
    return !!this.locks || typeof window < "u";
  }
  warnGame() {
    this.memoryOnly = !0, this.warning = "Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tuloksia voi ladata erikseen.", this.listeners.forEach((i) => i());
  }
  gameRaw(i, o, u, f) {
    return JSON.stringify(Zh({ ...i, ...o }, u, f));
  }
  changeSetting(i, o) {
    this.change((u) => {
      if (u[i] !== o)
        return u[i] = o, !0;
    });
  }
  setInput(i) {
    this.changeSetting("input", i);
  }
  setFullBoard(i) {
    this.changeSetting("fullBoard", i);
  }
  setDevice(i) {
    this.changeSetting("device", i);
  }
  /** Tasot, jotka voi valita tasovalikosta: läpäistyt, nykyinen ja seuraava läpäisemätön. */
  unlockedLevels(i) {
    const o = Math.max(this.data.run[i].level, ...this.data.levels[i].map((u) => u + 1));
    return qe.map((u) => u.number).filter((u) => u <= o);
  }
  finishTutorial() {
    this.change((i) => {
      if (!i.tutorialDone)
        return i.tutorialDone = !0, !0;
    });
  }
  run(i) {
    return this.data.run[i];
  }
  completedLevels(i) {
    return this.data.levels[i];
  }
  level(i) {
    return qe.find((o) => o.number === this.data.run[i].level);
  }
  /** Tasokierroksen seuraava läpäisemätön riffi, tai null kun kaikki kolme on läpäisty. */
  currentRiff(i) {
    const o = this.data.run[i];
    return this.level(i).riffs.find((u) => !o.passed.includes(u.id)) ?? null;
  }
  /** Aloittaa tason alusta (uusi kierros). Läpäistyt tasot säilyvät. */
  startLevel(i, o) {
    Mo(o) && this.change((u) => (u.run[i] = { level: o, passed: [] }, !0));
  }
  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(i, o) {
    return this.change((u) => {
      if (i.riff === ai.id)
        return u.tutorialDone = !0, { levelComplete: !1, firstPass: !1, firstStar: !1, newBest: !1 };
      const { input: f } = i, d = i.passed === !0, g = u.stats[f], v = g[i.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, S = d && !i.hint, T = d && (v.passed ?? 0) === 0, j = S && v.solo === 0, _ = v.best !== void 0 && i.wrong < v.best, P = v.best === void 0 ? i.wrong : Math.min(v.best, i.wrong);
      g[i.riff] = {
        ...v,
        done: v.done + 1,
        passed: (v.passed ?? 0) + (d ? 1 : 0),
        solo: v.solo + (S ? 1 : 0),
        lastAt: i.at,
        best: P
      }, u.results = [...u.results, { ...i, level: i.level ?? Dh(i.riff)?.number }].slice(-300);
      let A = !1;
      const R = u.run[f], L = qe.find((I) => I.number === R.level);
      return d && L.riffs.some((I) => I.id === i.riff) && !R.passed.includes(i.riff) && (R.passed = L.riffs.map((I) => I.id).filter((I) => I === i.riff || R.passed.includes(I)), R.passed.length === L.riffs.length && (A = !0, u.levels[f].includes(L.number) || (u.levels[f] = [...u.levels[f], L.number].sort((I, Z) => I - Z)))), { levelComplete: A, firstPass: T, firstStar: j, newBest: _ };
    }, (u, f) => {
      !f && this.ordered && (this.unsavedGame.add(i), this.listeners.forEach((d) => d())), o?.(u);
    });
  }
}
function Ap() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
function Ip({ store: a }) {
  const [i] = je.useState(() => new Xh(new Ih(), a));
  return je.useEffect(() => () => {
    i.stop();
  }, [i]), /* @__PURE__ */ p.jsx(jp, { game: i });
}
function zp() {
  const [a] = je.useState(() => new Lp(Ap(), navigator.locks)), [i, o] = je.useState(!0);
  je.useEffect(() => {
    let g = !0;
    return a.initialize().then(() => {
      g && o(!1);
    }), () => {
      g = !1;
    };
  }, [a]);
  const u = je.useSyncExternalStore(a.subscribe, a.getWarning), f = je.useSyncExternalStore(a.subscribe, a.getUnconfirmedCount);
  function d() {
    const g = new Blob([JSON.stringify({ type: "riffikaiku-vahvistamattomat", game: a.unconfirmed }, null, 2)], { type: "application/json" }), v = URL.createObjectURL(g), S = document.createElement("a");
    S.href = v, S.download = "riffikaiku-vahvistamattomat.json", S.click(), setTimeout(() => URL.revokeObjectURL(v), 1e3);
  }
  return i ? /* @__PURE__ */ p.jsx("p", { role: "status", children: "Tarkistetaan selaintallennus…" }) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    u && /* @__PURE__ */ p.jsx("p", { role: "status", className: "riff-help", children: u }),
    f > 0 && /* @__PURE__ */ p.jsx("button", { type: "button", onClick: d, children: "Lataa vahvistamattomat riffitulokset" }),
    /* @__PURE__ */ p.jsx(Ip, { store: a })
  ] });
}
window.addEventListener("pagehide", () => jh());
const Ac = document.getElementById("riffikaiku");
Ac && eh.createRoot(Ac).render(/* @__PURE__ */ p.jsx(je.StrictMode, { children: /* @__PURE__ */ p.jsx(zp, {}) }));
//# sourceMappingURL=app.js.map
