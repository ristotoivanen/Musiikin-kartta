function $d(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u;
}
var fo = { exports: {} }, ii = {}, ho = { exports: {} }, we = {};
var cc;
function Vd() {
  if (cc) return we;
  cc = 1;
  var u = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = /* @__PURE__ */ Symbol.for("react.strict_mode"), f = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), g = /* @__PURE__ */ Symbol.for("react.context"), k = /* @__PURE__ */ Symbol.for("react.forward_ref"), S = /* @__PURE__ */ Symbol.for("react.suspense"), T = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), _ = Symbol.iterator;
  function R(y) {
    return y === null || typeof y != "object" ? null : (y = _ && y[_] || y["@@iterator"], typeof y == "function" ? y : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, N = Object.assign, L = {};
  function I(y, C, ue) {
    this.props = y, this.context = C, this.refs = L, this.updater = ue || M;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(y, C) {
    if (typeof y != "object" && typeof y != "function" && y != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, y, C, "setState");
  }, I.prototype.forceUpdate = function(y) {
    this.updater.enqueueForceUpdate(this, y, "forceUpdate");
  };
  function Y() {
  }
  Y.prototype = I.prototype;
  function O(y, C, ue) {
    this.props = y, this.context = C, this.refs = L, this.updater = ue || M;
  }
  var K = O.prototype = new Y();
  K.constructor = O, N(K, I.prototype), K.isPureReactComponent = !0;
  var b = Array.isArray, Q = Object.prototype.hasOwnProperty, H = { current: null }, re = { key: !0, ref: !0, __self: !0, __source: !0 };
  function he(y, C, ue) {
    var de, pe = {}, me = null, D = null;
    if (C != null) for (de in C.ref !== void 0 && (D = C.ref), C.key !== void 0 && (me = "" + C.key), C) Q.call(C, de) && !re.hasOwnProperty(de) && (pe[de] = C[de]);
    var V = arguments.length - 2;
    if (V === 1) pe.children = ue;
    else if (1 < V) {
      for (var z = Array(V), J = 0; J < V; J++) z[J] = arguments[J + 2];
      pe.children = z;
    }
    if (y && y.defaultProps) for (de in V = y.defaultProps, V) pe[de] === void 0 && (pe[de] = V[de]);
    return { $$typeof: u, type: y, key: me, ref: D, props: pe, _owner: H.current };
  }
  function Ne(y, C) {
    return { $$typeof: u, type: y.type, key: C, ref: y.ref, props: y.props, _owner: y._owner };
  }
  function xe(y) {
    return typeof y == "object" && y !== null && y.$$typeof === u;
  }
  function We(y) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + y.replace(/[=:]/g, function(ue) {
      return C[ue];
    });
  }
  var De = /\/+/g;
  function Re(y, C) {
    return typeof y == "object" && y !== null && y.key != null ? We("" + y.key) : C.toString(36);
  }
  function Be(y, C, ue, de, pe) {
    var me = typeof y;
    (me === "undefined" || me === "boolean") && (y = null);
    var D = !1;
    if (y === null) D = !0;
    else switch (me) {
      case "string":
      case "number":
        D = !0;
        break;
      case "object":
        switch (y.$$typeof) {
          case u:
          case i:
            D = !0;
        }
    }
    if (D) return D = y, pe = pe(D), y = de === "" ? "." + Re(D, 0) : de, b(pe) ? (ue = "", y != null && (ue = y.replace(De, "$&/") + "/"), Be(pe, C, ue, "", function(J) {
      return J;
    })) : pe != null && (xe(pe) && (pe = Ne(pe, ue + (!pe.key || D && D.key === pe.key ? "" : ("" + pe.key).replace(De, "$&/") + "/") + y)), C.push(pe)), 1;
    if (D = 0, de = de === "" ? "." : de + ":", b(y)) for (var V = 0; V < y.length; V++) {
      me = y[V];
      var z = de + Re(me, V);
      D += Be(me, C, ue, z, pe);
    }
    else if (z = R(y), typeof z == "function") for (y = z.call(y), V = 0; !(me = y.next()).done; ) me = me.value, z = de + Re(me, V++), D += Be(me, C, ue, z, pe);
    else if (me === "object") throw C = String(y), Error("Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(y).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead.");
    return D;
  }
  function Ke(y, C, ue) {
    if (y == null) return y;
    var de = [], pe = 0;
    return Be(y, de, "", "", function(me) {
      return C.call(ue, me, pe++);
    }), de;
  }
  function Pe(y) {
    if (y._status === -1) {
      var C = y._result;
      C = C(), C.then(function(ue) {
        (y._status === 0 || y._status === -1) && (y._status = 1, y._result = ue);
      }, function(ue) {
        (y._status === 0 || y._status === -1) && (y._status = 2, y._result = ue);
      }), y._status === -1 && (y._status = 0, y._result = C);
    }
    if (y._status === 1) return y._result.default;
    throw y._result;
  }
  var Ee = { current: null }, $ = { transition: null }, ee = { ReactCurrentDispatcher: Ee, ReactCurrentBatchConfig: $, ReactCurrentOwner: H };
  function U() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return we.Children = { map: Ke, forEach: function(y, C, ue) {
    Ke(y, function() {
      C.apply(this, arguments);
    }, ue);
  }, count: function(y) {
    var C = 0;
    return Ke(y, function() {
      C++;
    }), C;
  }, toArray: function(y) {
    return Ke(y, function(C) {
      return C;
    }) || [];
  }, only: function(y) {
    if (!xe(y)) throw Error("React.Children.only expected to receive a single React element child.");
    return y;
  } }, we.Component = I, we.Fragment = o, we.Profiler = f, we.PureComponent = O, we.StrictMode = c, we.Suspense = S, we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ee, we.act = U, we.cloneElement = function(y, C, ue) {
    if (y == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + y + ".");
    var de = N({}, y.props), pe = y.key, me = y.ref, D = y._owner;
    if (C != null) {
      if (C.ref !== void 0 && (me = C.ref, D = H.current), C.key !== void 0 && (pe = "" + C.key), y.type && y.type.defaultProps) var V = y.type.defaultProps;
      for (z in C) Q.call(C, z) && !re.hasOwnProperty(z) && (de[z] = C[z] === void 0 && V !== void 0 ? V[z] : C[z]);
    }
    var z = arguments.length - 2;
    if (z === 1) de.children = ue;
    else if (1 < z) {
      V = Array(z);
      for (var J = 0; J < z; J++) V[J] = arguments[J + 2];
      de.children = V;
    }
    return { $$typeof: u, type: y.type, key: pe, ref: me, props: de, _owner: D };
  }, we.createContext = function(y) {
    return y = { $$typeof: g, _currentValue: y, _currentValue2: y, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, y.Provider = { $$typeof: d, _context: y }, y.Consumer = y;
  }, we.createElement = he, we.createFactory = function(y) {
    var C = he.bind(null, y);
    return C.type = y, C;
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(y) {
    return { $$typeof: k, render: y };
  }, we.isValidElement = xe, we.lazy = function(y) {
    return { $$typeof: j, _payload: { _status: -1, _result: y }, _init: Pe };
  }, we.memo = function(y, C) {
    return { $$typeof: T, type: y, compare: C === void 0 ? null : C };
  }, we.startTransition = function(y) {
    var C = $.transition;
    $.transition = {};
    try {
      y();
    } finally {
      $.transition = C;
    }
  }, we.unstable_act = U, we.useCallback = function(y, C) {
    return Ee.current.useCallback(y, C);
  }, we.useContext = function(y) {
    return Ee.current.useContext(y);
  }, we.useDebugValue = function() {
  }, we.useDeferredValue = function(y) {
    return Ee.current.useDeferredValue(y);
  }, we.useEffect = function(y, C) {
    return Ee.current.useEffect(y, C);
  }, we.useId = function() {
    return Ee.current.useId();
  }, we.useImperativeHandle = function(y, C, ue) {
    return Ee.current.useImperativeHandle(y, C, ue);
  }, we.useInsertionEffect = function(y, C) {
    return Ee.current.useInsertionEffect(y, C);
  }, we.useLayoutEffect = function(y, C) {
    return Ee.current.useLayoutEffect(y, C);
  }, we.useMemo = function(y, C) {
    return Ee.current.useMemo(y, C);
  }, we.useReducer = function(y, C, ue) {
    return Ee.current.useReducer(y, C, ue);
  }, we.useRef = function(y) {
    return Ee.current.useRef(y);
  }, we.useState = function(y) {
    return Ee.current.useState(y);
  }, we.useSyncExternalStore = function(y, C, ue) {
    return Ee.current.useSyncExternalStore(y, C, ue);
  }, we.useTransition = function() {
    return Ee.current.useTransition();
  }, we.version = "18.3.1", we;
}
var fc;
function Mo() {
  return fc || (fc = 1, ho.exports = Vd()), ho.exports;
}
var dc;
function Ud() {
  if (dc) return ii;
  dc = 1;
  var u = Mo(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, f = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function g(k, S, T) {
    var j, _ = {}, R = null, M = null;
    T !== void 0 && (R = "" + T), S.key !== void 0 && (R = "" + S.key), S.ref !== void 0 && (M = S.ref);
    for (j in S) c.call(S, j) && !d.hasOwnProperty(j) && (_[j] = S[j]);
    if (k && k.defaultProps) for (j in S = k.defaultProps, S) _[j] === void 0 && (_[j] = S[j]);
    return { $$typeof: i, type: k, key: R, ref: M, props: _, _owner: f.current };
  }
  return ii.Fragment = o, ii.jsx = g, ii.jsxs = g, ii;
}
var hc;
function Hd() {
  return hc || (hc = 1, fo.exports = Ud()), fo.exports;
}
var p = Hd(), Me = Mo(), ks = {}, po = { exports: {} }, xt = {}, mo = { exports: {} }, vo = {};
var pc;
function Wd() {
  return pc || (pc = 1, (function(u) {
    function i($, ee) {
      var U = $.length;
      $.push(ee);
      e: for (; 0 < U; ) {
        var y = U - 1 >>> 1, C = $[y];
        if (0 < f(C, ee)) $[y] = ee, $[U] = C, U = y;
        else break e;
      }
    }
    function o($) {
      return $.length === 0 ? null : $[0];
    }
    function c($) {
      if ($.length === 0) return null;
      var ee = $[0], U = $.pop();
      if (U !== ee) {
        $[0] = U;
        e: for (var y = 0, C = $.length, ue = C >>> 1; y < ue; ) {
          var de = 2 * (y + 1) - 1, pe = $[de], me = de + 1, D = $[me];
          if (0 > f(pe, U)) me < C && 0 > f(D, pe) ? ($[y] = D, $[me] = U, y = me) : ($[y] = pe, $[de] = U, y = de);
          else if (me < C && 0 > f(D, U)) $[y] = D, $[me] = U, y = me;
          else break e;
        }
      }
      return ee;
    }
    function f($, ee) {
      var U = $.sortIndex - ee.sortIndex;
      return U !== 0 ? U : $.id - ee.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      u.unstable_now = function() {
        return d.now();
      };
    } else {
      var g = Date, k = g.now();
      u.unstable_now = function() {
        return g.now() - k;
      };
    }
    var S = [], T = [], j = 1, _ = null, R = 3, M = !1, N = !1, L = !1, I = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, O = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function K($) {
      for (var ee = o(T); ee !== null; ) {
        if (ee.callback === null) c(T);
        else if (ee.startTime <= $) c(T), ee.sortIndex = ee.expirationTime, i(S, ee);
        else break;
        ee = o(T);
      }
    }
    function b($) {
      if (L = !1, K($), !N) if (o(S) !== null) N = !0, Pe(Q);
      else {
        var ee = o(T);
        ee !== null && Ee(b, ee.startTime - $);
      }
    }
    function Q($, ee) {
      N = !1, L && (L = !1, Y(he), he = -1), M = !0;
      var U = R;
      try {
        for (K(ee), _ = o(S); _ !== null && (!(_.expirationTime > ee) || $ && !We()); ) {
          var y = _.callback;
          if (typeof y == "function") {
            _.callback = null, R = _.priorityLevel;
            var C = y(_.expirationTime <= ee);
            ee = u.unstable_now(), typeof C == "function" ? _.callback = C : _ === o(S) && c(S), K(ee);
          } else c(S);
          _ = o(S);
        }
        if (_ !== null) var ue = !0;
        else {
          var de = o(T);
          de !== null && Ee(b, de.startTime - ee), ue = !1;
        }
        return ue;
      } finally {
        _ = null, R = U, M = !1;
      }
    }
    var H = !1, re = null, he = -1, Ne = 5, xe = -1;
    function We() {
      return !(u.unstable_now() - xe < Ne);
    }
    function De() {
      if (re !== null) {
        var $ = u.unstable_now();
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
        $(u.unstable_now());
      }, ee);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function($) {
      $.callback = null;
    }, u.unstable_continueExecution = function() {
      N || M || (N = !0, Pe(Q));
    }, u.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ne = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, u.unstable_getFirstCallbackNode = function() {
      return o(S);
    }, u.unstable_next = function($) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var ee = 3;
          break;
        default:
          ee = R;
      }
      var U = R;
      R = ee;
      try {
        return $();
      } finally {
        R = U;
      }
    }, u.unstable_pauseExecution = function() {
    }, u.unstable_requestPaint = function() {
    }, u.unstable_runWithPriority = function($, ee) {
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
      var U = R;
      R = $;
      try {
        return ee();
      } finally {
        R = U;
      }
    }, u.unstable_scheduleCallback = function($, ee, U) {
      var y = u.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? y + U : y) : U = y, $) {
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
      return C = U + C, $ = { id: j++, callback: ee, priorityLevel: $, startTime: U, expirationTime: C, sortIndex: -1 }, U > y ? ($.sortIndex = U, i(T, $), o(S) === null && $ === o(T) && (L ? (Y(he), he = -1) : L = !0, Ee(b, U - y))) : ($.sortIndex = C, i(S, $), N || M || (N = !0, Pe(Q))), $;
    }, u.unstable_shouldYield = We, u.unstable_wrapCallback = function($) {
      var ee = R;
      return function() {
        var U = R;
        R = ee;
        try {
          return $.apply(this, arguments);
        } finally {
          R = U;
        }
      };
    };
  })(vo)), vo;
}
var mc;
function Kd() {
  return mc || (mc = 1, mo.exports = Wd()), mo.exports;
}
var vc;
function Qd() {
  if (vc) return xt;
  vc = 1;
  var u = Mo(), i = Kd();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var c = /* @__PURE__ */ new Set(), f = {};
  function d(e, t) {
    g(e, t), g(e + "Capture", t);
  }
  function g(e, t) {
    for (f[e] = t, e = 0; e < t.length; e++) c.add(t[e]);
  }
  var k = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), S = Object.prototype.hasOwnProperty, T = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, j = {}, _ = {};
  function R(e) {
    return S.call(_, e) ? !0 : S.call(j, e) ? !1 : T.test(e) ? _[e] = !0 : (j[e] = !0, !1);
  }
  function M(e, t, n, r) {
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
  function N(e, t, n, r) {
    if (t === null || typeof t > "u" || M(e, t, n, r)) return !0;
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
  function L(e, t, n, r, s, l, a) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = s, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = a;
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
  var Y = /[\-:]([a-z])/g;
  function O(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      Y,
      O
    );
    I[t] = new L(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Y, O);
    I[t] = new L(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Y, O);
    I[t] = new L(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    I[e] = new L(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), I.xlinkHref = new L("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    I[e] = new L(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function K(e, t, n, r) {
    var s = I.hasOwnProperty(t) ? I[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (N(t, n, s, r) && (n = null), r || s === null ? R(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName, r = s.attributeNamespace, n === null ? e.removeAttribute(t) : (s = s.type, n = s === 3 || s === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var b = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Q = /* @__PURE__ */ Symbol.for("react.element"), H = /* @__PURE__ */ Symbol.for("react.portal"), re = /* @__PURE__ */ Symbol.for("react.fragment"), he = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ne = /* @__PURE__ */ Symbol.for("react.profiler"), xe = /* @__PURE__ */ Symbol.for("react.provider"), We = /* @__PURE__ */ Symbol.for("react.context"), De = /* @__PURE__ */ Symbol.for("react.forward_ref"), Re = /* @__PURE__ */ Symbol.for("react.suspense"), Be = /* @__PURE__ */ Symbol.for("react.suspense_list"), Ke = /* @__PURE__ */ Symbol.for("react.memo"), Pe = /* @__PURE__ */ Symbol.for("react.lazy"), Ee = /* @__PURE__ */ Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var U = Object.assign, y;
  function C(e) {
    if (y === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      y = t && t[1] || "";
    }
    return `
` + y + e;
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
`), a = s.length - 1, h = l.length - 1; 1 <= a && 0 <= h && s[a] !== l[h]; ) h--;
        for (; 1 <= a && 0 <= h; a--, h--) if (s[a] !== l[h]) {
          if (a !== 1 || h !== 1)
            do
              if (a--, h--, 0 > h || s[a] !== l[h]) {
                var m = `
` + s[a].replace(" at new ", " at ");
                return e.displayName && m.includes("<anonymous>") && (m = m.replace("<anonymous>", e.displayName)), m;
              }
            while (1 <= a && 0 <= h);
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
      case Ne:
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
  function V(e) {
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
  function z(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function J(e) {
    var t = z(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var s = n.get, l = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return s.call(this);
      }, set: function(a) {
        r = "" + a, l.call(this, a);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(a) {
        r = "" + a;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function ce(e) {
    e._valueTracker || (e._valueTracker = J(e));
  }
  function te(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = z(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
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
    return U({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ve(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = V(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && K(e, "checked", t, !1);
  }
  function Te(e, t) {
    ge(e, t);
    var n = V(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? ze(e, t.type, n) : t.hasOwnProperty("defaultValue") && ze(e, t.type, V(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Qe(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function ze(e, t, n) {
    (t !== "number" || ie(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var $e = Array.isArray;
  function Xe(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < n.length; s++) t["$" + n[s]] = !0;
      for (n = 0; n < e.length; n++) s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + V(n), t = null, s = 0; s < e.length; s++) {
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
    return U({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ve(e, t) {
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
    e._wrapperState = { initialValue: V(n) };
  }
  function je(e, t) {
    var n = V(t.value), r = V(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Je(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Vt(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Nn(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Vt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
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
  function Ut(e, t) {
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
  var ae = U({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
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
      t && (t = Fi(t), Zt(e.stateNode, e.type, t));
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
  function Ro(e, t) {
    return e(t);
  }
  function Po() {
  }
  var Ns = !1;
  function Lo(e, t, n) {
    if (Ns) return e(t, n);
    Ns = !0;
    try {
      return Ro(e, t, n);
    } finally {
      Ns = !1, (ht !== null || Wt !== null) && (Po(), qn());
    }
  }
  function Sr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Fi(n);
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
  if (k) try {
    var Er = {};
    Object.defineProperty(Er, "passive", { get: function() {
      Ms = !0;
    } }), window.addEventListener("test", Er, Er), window.removeEventListener("test", Er, Er);
  } catch {
    Ms = !1;
  }
  function Kc(e, t, n, r, s, l, a, h, m) {
    var E = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, E);
    } catch (A) {
      this.onError(A);
    }
  }
  var _r = !1, di = null, hi = !1, Rs = null, Qc = { onError: function(e) {
    _r = !0, di = e;
  } };
  function Gc(e, t, n, r, s, l, a, h, m) {
    _r = !1, di = null, Kc.apply(Qc, arguments);
  }
  function qc(e, t, n, r, s, l, a, h, m) {
    if (Gc.apply(this, arguments), _r) {
      if (_r) {
        var E = di;
        _r = !1, di = null;
      } else throw Error(o(198));
      hi || (hi = !0, Rs = E);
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
  function Ao(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Fo(e) {
    if (Mn(e) !== e) throw Error(o(188));
  }
  function Yc(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Mn(e), t === null) throw Error(o(188));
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
        for (var a = !1, h = s.child; h; ) {
          if (h === n) {
            a = !0, n = s, r = l;
            break;
          }
          if (h === r) {
            a = !0, r = s, n = l;
            break;
          }
          h = h.sibling;
        }
        if (!a) {
          for (h = l.child; h; ) {
            if (h === n) {
              a = !0, n = l, r = s;
              break;
            }
            if (h === r) {
              a = !0, r = l, n = s;
              break;
            }
            h = h.sibling;
          }
          if (!a) throw Error(o(189));
        }
      }
      if (n.alternate !== r) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function Io(e) {
    return e = Yc(e), e !== null ? zo(e) : null;
  }
  function zo(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = zo(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Oo = i.unstable_scheduleCallback, Do = i.unstable_cancelCallback, Xc = i.unstable_shouldYield, Jc = i.unstable_requestPaint, Ze = i.unstable_now, Zc = i.unstable_getCurrentPriorityLevel, Ps = i.unstable_ImmediatePriority, Bo = i.unstable_UserBlockingPriority, pi = i.unstable_NormalPriority, bc = i.unstable_LowPriority, $o = i.unstable_IdlePriority, mi = null, Kt = null;
  function ef(e) {
    if (Kt && typeof Kt.onCommitFiberRoot == "function") try {
      Kt.onCommitFiberRoot(mi, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ft = Math.clz32 ? Math.clz32 : rf, tf = Math.log, nf = Math.LN2;
  function rf(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (tf(e) / nf | 0) | 0;
  }
  var vi = 64, yi = 4194304;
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
  function gi(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, s = e.suspendedLanes, l = e.pingedLanes, a = n & 268435455;
    if (a !== 0) {
      var h = a & ~s;
      h !== 0 ? r = Tr(h) : (l &= a, l !== 0 && (r = Tr(l)));
    } else a = n & ~s, a !== 0 ? r = Tr(a) : l !== 0 && (r = Tr(l));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & s) === 0 && (s = r & -r, l = t & -t, s >= l || s === 16 && (l & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ft(t), s = 1 << n, r |= e[n], t &= ~s;
    return r;
  }
  function sf(e, t) {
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
  function lf(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, l = e.pendingLanes; 0 < l; ) {
      var a = 31 - Ft(l), h = 1 << a, m = s[a];
      m === -1 ? ((h & n) === 0 || (h & r) !== 0) && (s[a] = sf(h, t)) : m <= t && (e.expiredLanes |= h), l &= ~h;
    }
  }
  function Ls(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Vo() {
    var e = vi;
    return vi <<= 1, (vi & 4194240) === 0 && (vi = 64), e;
  }
  function As(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function jr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ft(t), e[t] = n;
  }
  function of(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var s = 31 - Ft(n), l = 1 << s;
      t[s] = 0, r[s] = -1, e[s] = -1, n &= ~l;
    }
  }
  function Fs(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - Ft(n), s = 1 << r;
      s & t | e[r] & t && (e[r] |= t), n &= ~s;
    }
  }
  var Ce = 0;
  function Uo(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ho, Is, Wo, Ko, Qo, zs = !1, ki = [], un = null, cn = null, fn = null, Cr = /* @__PURE__ */ new Map(), Nr = /* @__PURE__ */ new Map(), dn = [], af = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Go(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        un = null;
        break;
      case "dragenter":
      case "dragleave":
        cn = null;
        break;
      case "mouseover":
      case "mouseout":
        fn = null;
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
    return e === null || e.nativeEvent !== l ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: l, targetContainers: [s] }, t !== null && (t = Hr(t), t !== null && Is(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function uf(e, t, n, r, s) {
    switch (t) {
      case "focusin":
        return un = Mr(un, e, t, n, r, s), !0;
      case "dragenter":
        return cn = Mr(cn, e, t, n, r, s), !0;
      case "mouseover":
        return fn = Mr(fn, e, t, n, r, s), !0;
      case "pointerover":
        var l = s.pointerId;
        return Cr.set(l, Mr(Cr.get(l) || null, e, t, n, r, s)), !0;
      case "gotpointercapture":
        return l = s.pointerId, Nr.set(l, Mr(Nr.get(l) || null, e, t, n, r, s)), !0;
    }
    return !1;
  }
  function qo(e) {
    var t = Rn(e.target);
    if (t !== null) {
      var n = Mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Ao(n), t !== null) {
            e.blockedOn = t, Qo(e.priority, function() {
              Wo(n);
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
  function wi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ds(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Ae = r, n.target.dispatchEvent(r), Ae = null;
      } else return t = Hr(n), t !== null && Is(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Yo(e, t, n) {
    wi(e) && n.delete(t);
  }
  function cf() {
    zs = !1, un !== null && wi(un) && (un = null), cn !== null && wi(cn) && (cn = null), fn !== null && wi(fn) && (fn = null), Cr.forEach(Yo), Nr.forEach(Yo);
  }
  function Rr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, zs || (zs = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, cf)));
  }
  function Pr(e) {
    function t(s) {
      return Rr(s, e);
    }
    if (0 < ki.length) {
      Rr(ki[0], e);
      for (var n = 1; n < ki.length; n++) {
        var r = ki[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (un !== null && Rr(un, e), cn !== null && Rr(cn, e), fn !== null && Rr(fn, e), Cr.forEach(t), Nr.forEach(t), n = 0; n < dn.length; n++) r = dn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < dn.length && (n = dn[0], n.blockedOn === null); ) qo(n), n.blockedOn === null && dn.shift();
  }
  var Yn = b.ReactCurrentBatchConfig, xi = !0;
  function ff(e, t, n, r) {
    var s = Ce, l = Yn.transition;
    Yn.transition = null;
    try {
      Ce = 1, Os(e, t, n, r);
    } finally {
      Ce = s, Yn.transition = l;
    }
  }
  function df(e, t, n, r) {
    var s = Ce, l = Yn.transition;
    Yn.transition = null;
    try {
      Ce = 4, Os(e, t, n, r);
    } finally {
      Ce = s, Yn.transition = l;
    }
  }
  function Os(e, t, n, r) {
    if (xi) {
      var s = Ds(e, t, n, r);
      if (s === null) tl(e, t, r, Si, n), Go(e, r);
      else if (uf(s, e, t, n, r)) r.stopPropagation();
      else if (Go(e, r), t & 4 && -1 < af.indexOf(e)) {
        for (; s !== null; ) {
          var l = Hr(s);
          if (l !== null && Ho(l), l = Ds(e, t, n, r), l === null && tl(e, t, r, Si, n), l === s) break;
          s = l;
        }
        s !== null && r.stopPropagation();
      } else tl(e, t, r, null, n);
    }
  }
  var Si = null;
  function Ds(e, t, n, r) {
    if (Si = null, e = et(r), e = Rn(e), e !== null) if (t = Mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Ao(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Si = e, null;
  }
  function Xo(e) {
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
        switch (Zc()) {
          case Ps:
            return 1;
          case Bo:
            return 4;
          case pi:
          case bc:
            return 16;
          case $o:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var hn = null, Bs = null, Ei = null;
  function Jo() {
    if (Ei) return Ei;
    var e, t = Bs, n = t.length, r, s = "value" in hn ? hn.value : hn.textContent, l = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++) ;
    var a = n - e;
    for (r = 1; r <= a && t[n - r] === s[l - r]; r++) ;
    return Ei = s.slice(e, 1 < r ? 1 - r : void 0);
  }
  function _i(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ti() {
    return !0;
  }
  function Zo() {
    return !1;
  }
  function St(e) {
    function t(n, r, s, l, a) {
      this._reactName = n, this._targetInst = s, this.type = r, this.nativeEvent = l, this.target = a, this.currentTarget = null;
      for (var h in e) e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(l) : l[h]);
      return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? Ti : Zo, this.isPropagationStopped = Zo, this;
    }
    return U(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ti);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ti);
    }, persist: function() {
    }, isPersistent: Ti }), t;
  }
  var Xn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, $s = St(Xn), Lr = U({}, Xn, { view: 0, detail: 0 }), hf = St(Lr), Vs, Us, Ar, ji = U({}, Lr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ws, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Ar && (Ar && e.type === "mousemove" ? (Vs = e.screenX - Ar.screenX, Us = e.screenY - Ar.screenY) : Us = Vs = 0, Ar = e), Vs);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Us;
  } }), bo = St(ji), pf = U({}, ji, { dataTransfer: 0 }), mf = St(pf), vf = U({}, Lr, { relatedTarget: 0 }), Hs = St(vf), yf = U({}, Xn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), gf = St(yf), kf = U({}, Xn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), wf = St(kf), xf = U({}, Xn, { data: 0 }), ea = St(xf), Sf = {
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
  }, Ef = {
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
  }, _f = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Tf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = _f[e]) ? !!t[e] : !1;
  }
  function Ws() {
    return Tf;
  }
  var jf = U({}, Lr, { key: function(e) {
    if (e.key) {
      var t = Sf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = _i(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ef[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ws, charCode: function(e) {
    return e.type === "keypress" ? _i(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? _i(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Cf = St(jf), Nf = U({}, ji, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ta = St(Nf), Mf = U({}, Lr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ws }), Rf = St(Mf), Pf = U({}, Xn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Lf = St(Pf), Af = U({}, ji, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ff = St(Af), If = [9, 13, 27, 32], Ks = k && "CompositionEvent" in window, Fr = null;
  k && "documentMode" in document && (Fr = document.documentMode);
  var zf = k && "TextEvent" in window && !Fr, na = k && (!Ks || Fr && 8 < Fr && 11 >= Fr), ra = " ", ia = !1;
  function sa(e, t) {
    switch (e) {
      case "keyup":
        return If.indexOf(t.keyCode) !== -1;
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
  function la(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Jn = !1;
  function Of(e, t) {
    switch (e) {
      case "compositionend":
        return la(t);
      case "keypress":
        return t.which !== 32 ? null : (ia = !0, ra);
      case "textInput":
        return e = t.data, e === ra && ia ? null : e;
      default:
        return null;
    }
  }
  function Df(e, t) {
    if (Jn) return e === "compositionend" || !Ks && sa(e, t) ? (e = Jo(), Ei = Bs = hn = null, Jn = !1, e) : null;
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
        return na && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Bf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function oa(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Bf[e.type] : t === "textarea";
  }
  function aa(e, t, n, r) {
    Gn(r), t = Pi(t, "onChange"), 0 < t.length && (n = new $s("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Ir = null, zr = null;
  function $f(e) {
    ja(e, 0);
  }
  function Ci(e) {
    var t = nr(e);
    if (te(t)) return e;
  }
  function Vf(e, t) {
    if (e === "change") return t;
  }
  var ua = !1;
  if (k) {
    var Qs;
    if (k) {
      var Gs = "oninput" in document;
      if (!Gs) {
        var ca = document.createElement("div");
        ca.setAttribute("oninput", "return;"), Gs = typeof ca.oninput == "function";
      }
      Qs = Gs;
    } else Qs = !1;
    ua = Qs && (!document.documentMode || 9 < document.documentMode);
  }
  function fa() {
    Ir && (Ir.detachEvent("onpropertychange", da), zr = Ir = null);
  }
  function da(e) {
    if (e.propertyName === "value" && Ci(zr)) {
      var t = [];
      aa(t, zr, e, et(e)), Lo($f, t);
    }
  }
  function Uf(e, t, n) {
    e === "focusin" ? (fa(), Ir = t, zr = n, Ir.attachEvent("onpropertychange", da)) : e === "focusout" && fa();
  }
  function Hf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ci(zr);
  }
  function Wf(e, t) {
    if (e === "click") return Ci(t);
  }
  function Kf(e, t) {
    if (e === "input" || e === "change") return Ci(t);
  }
  function Qf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var It = typeof Object.is == "function" ? Object.is : Qf;
  function Or(e, t) {
    if (It(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var s = n[r];
      if (!S.call(t, s) || !It(e[s], t[s])) return !1;
    }
    return !0;
  }
  function ha(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function pa(e, t) {
    var n = ha(e);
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
      n = ha(n);
    }
  }
  function ma(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ma(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function va() {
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
  function Gf(e) {
    var t = va(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && ma(n.ownerDocument.documentElement, n)) {
      if (r !== null && qs(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var s = n.textContent.length, l = Math.min(r.start, s);
          r = r.end === void 0 ? l : Math.min(r.end, s), !e.extend && l > r && (s = r, r = l, l = s), s = pa(n, l);
          var a = pa(
            n,
            r
          );
          s && a && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== a.node || e.focusOffset !== a.offset) && (t = t.createRange(), t.setStart(s.node, s.offset), e.removeAllRanges(), l > r ? (e.addRange(t), e.extend(a.node, a.offset)) : (t.setEnd(a.node, a.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var qf = k && "documentMode" in document && 11 >= document.documentMode, Zn = null, Ys = null, Dr = null, Xs = !1;
  function ya(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Xs || Zn == null || Zn !== ie(r) || (r = Zn, "selectionStart" in r && qs(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Dr && Or(Dr, r) || (Dr = r, r = Pi(Ys, "onSelect"), 0 < r.length && (t = new $s("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Zn)));
  }
  function Ni(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var bn = { animationend: Ni("Animation", "AnimationEnd"), animationiteration: Ni("Animation", "AnimationIteration"), animationstart: Ni("Animation", "AnimationStart"), transitionend: Ni("Transition", "TransitionEnd") }, Js = {}, ga = {};
  k && (ga = document.createElement("div").style, "AnimationEvent" in window || (delete bn.animationend.animation, delete bn.animationiteration.animation, delete bn.animationstart.animation), "TransitionEvent" in window || delete bn.transitionend.transition);
  function Mi(e) {
    if (Js[e]) return Js[e];
    if (!bn[e]) return e;
    var t = bn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ga) return Js[e] = t[n];
    return e;
  }
  var ka = Mi("animationend"), wa = Mi("animationiteration"), xa = Mi("animationstart"), Sa = Mi("transitionend"), Ea = /* @__PURE__ */ new Map(), _a = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function pn(e, t) {
    Ea.set(e, t), d(t, [e]);
  }
  for (var Zs = 0; Zs < _a.length; Zs++) {
    var bs = _a[Zs], Yf = bs.toLowerCase(), Xf = bs[0].toUpperCase() + bs.slice(1);
    pn(Yf, "on" + Xf);
  }
  pn(ka, "onAnimationEnd"), pn(wa, "onAnimationIteration"), pn(xa, "onAnimationStart"), pn("dblclick", "onDoubleClick"), pn("focusin", "onFocus"), pn("focusout", "onBlur"), pn(Sa, "onTransitionEnd"), g("onMouseEnter", ["mouseout", "mouseover"]), g("onMouseLeave", ["mouseout", "mouseover"]), g("onPointerEnter", ["pointerout", "pointerover"]), g("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Br = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Jf = new Set("cancel close invalid load scroll toggle".split(" ").concat(Br));
  function Ta(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, qc(r, t, void 0, e), e.currentTarget = null;
  }
  function ja(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], s = r.event;
      r = r.listeners;
      e: {
        var l = void 0;
        if (t) for (var a = r.length - 1; 0 <= a; a--) {
          var h = r[a], m = h.instance, E = h.currentTarget;
          if (h = h.listener, m !== l && s.isPropagationStopped()) break e;
          Ta(s, h, E), l = m;
        }
        else for (a = 0; a < r.length; a++) {
          if (h = r[a], m = h.instance, E = h.currentTarget, h = h.listener, m !== l && s.isPropagationStopped()) break e;
          Ta(s, h, E), l = m;
        }
      }
    }
    if (hi) throw e = Rs, hi = !1, Rs = null, e;
  }
  function Fe(e, t) {
    var n = t[ol];
    n === void 0 && (n = t[ol] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ca(t, e, 2, !1), n.add(r));
  }
  function el(e, t, n) {
    var r = 0;
    t && (r |= 4), Ca(n, e, r, t);
  }
  var Ri = "_reactListening" + Math.random().toString(36).slice(2);
  function $r(e) {
    if (!e[Ri]) {
      e[Ri] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (Jf.has(n) || el(n, !1, e), el(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ri] || (t[Ri] = !0, el("selectionchange", !1, t));
    }
  }
  function Ca(e, t, n, r) {
    switch (Xo(t)) {
      case 1:
        var s = ff;
        break;
      case 4:
        s = df;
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
      var a = r.tag;
      if (a === 3 || a === 4) {
        var h = r.stateNode.containerInfo;
        if (h === s || h.nodeType === 8 && h.parentNode === s) break;
        if (a === 4) for (a = r.return; a !== null; ) {
          var m = a.tag;
          if ((m === 3 || m === 4) && (m = a.stateNode.containerInfo, m === s || m.nodeType === 8 && m.parentNode === s)) return;
          a = a.return;
        }
        for (; h !== null; ) {
          if (a = Rn(h), a === null) return;
          if (m = a.tag, m === 5 || m === 6) {
            r = l = a;
            continue e;
          }
          h = h.parentNode;
        }
      }
      r = r.return;
    }
    Lo(function() {
      var E = l, A = et(n), F = [];
      e: {
        var P = Ea.get(e);
        if (P !== void 0) {
          var W = $s, q = e;
          switch (e) {
            case "keypress":
              if (_i(n) === 0) break e;
            case "keydown":
            case "keyup":
              W = Cf;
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
              W = bo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              W = mf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              W = Rf;
              break;
            case ka:
            case wa:
            case xa:
              W = gf;
              break;
            case Sa:
              W = Lf;
              break;
            case "scroll":
              W = hf;
              break;
            case "wheel":
              W = Ff;
              break;
            case "copy":
            case "cut":
            case "paste":
              W = wf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              W = ta;
          }
          var X = (t & 4) !== 0, be = !X && e === "scroll", w = X ? P !== null ? P + "Capture" : null : P;
          X = [];
          for (var v = E, x; v !== null; ) {
            x = v;
            var B = x.stateNode;
            if (x.tag === 5 && B !== null && (x = B, w !== null && (B = Sr(v, w), B != null && X.push(Vr(v, B, x)))), be) break;
            v = v.return;
          }
          0 < X.length && (P = new W(P, q, null, n, A), F.push({ event: P, listeners: X }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (P = e === "mouseover" || e === "pointerover", W = e === "mouseout" || e === "pointerout", P && n !== Ae && (q = n.relatedTarget || n.fromElement) && (Rn(q) || q[bt])) break e;
          if ((W || P) && (P = A.window === A ? A : (P = A.ownerDocument) ? P.defaultView || P.parentWindow : window, W ? (q = n.relatedTarget || n.toElement, W = E, q = q ? Rn(q) : null, q !== null && (be = Mn(q), q !== be || q.tag !== 5 && q.tag !== 6) && (q = null)) : (W = null, q = E), W !== q)) {
            if (X = bo, B = "onMouseLeave", w = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (X = ta, B = "onPointerLeave", w = "onPointerEnter", v = "pointer"), be = W == null ? P : nr(W), x = q == null ? P : nr(q), P = new X(B, v + "leave", W, n, A), P.target = be, P.relatedTarget = x, B = null, Rn(A) === E && (X = new X(w, v + "enter", q, n, A), X.target = x, X.relatedTarget = be, B = X), be = B, W && q) t: {
              for (X = W, w = q, v = 0, x = X; x; x = er(x)) v++;
              for (x = 0, B = w; B; B = er(B)) x++;
              for (; 0 < v - x; ) X = er(X), v--;
              for (; 0 < x - v; ) w = er(w), x--;
              for (; v--; ) {
                if (X === w || w !== null && X === w.alternate) break t;
                X = er(X), w = er(w);
              }
              X = null;
            }
            else X = null;
            W !== null && Na(F, P, W, X, !1), q !== null && be !== null && Na(F, be, q, X, !0);
          }
        }
        e: {
          if (P = E ? nr(E) : window, W = P.nodeName && P.nodeName.toLowerCase(), W === "select" || W === "input" && P.type === "file") var Z = Vf;
          else if (oa(P)) if (ua) Z = Kf;
          else {
            Z = Hf;
            var se = Uf;
          }
          else (W = P.nodeName) && W.toLowerCase() === "input" && (P.type === "checkbox" || P.type === "radio") && (Z = Wf);
          if (Z && (Z = Z(e, E))) {
            aa(F, Z, n, A);
            break e;
          }
          se && se(e, P, E), e === "focusout" && (se = P._wrapperState) && se.controlled && P.type === "number" && ze(P, "number", P.value);
        }
        switch (se = E ? nr(E) : window, e) {
          case "focusin":
            (oa(se) || se.contentEditable === "true") && (Zn = se, Ys = E, Dr = null);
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
            Xs = !1, ya(F, n, A);
            break;
          case "selectionchange":
            if (qf) break;
          case "keydown":
          case "keyup":
            ya(F, n, A);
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
        else Jn ? sa(e, n) && (fe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (fe = "onCompositionStart");
        fe && (na && n.locale !== "ko" && (Jn || fe !== "onCompositionStart" ? fe === "onCompositionEnd" && Jn && (le = Jo()) : (hn = A, Bs = "value" in hn ? hn.value : hn.textContent, Jn = !0)), se = Pi(E, fe), 0 < se.length && (fe = new ea(fe, e, null, n, A), F.push({ event: fe, listeners: se }), le ? fe.data = le : (le = la(n), le !== null && (fe.data = le)))), (le = zf ? Of(e, n) : Df(e, n)) && (E = Pi(E, "onBeforeInput"), 0 < E.length && (A = new ea("onBeforeInput", "beforeinput", null, n, A), F.push({ event: A, listeners: E }), A.data = le));
      }
      ja(F, t);
    });
  }
  function Vr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Pi(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var s = e, l = s.stateNode;
      s.tag === 5 && l !== null && (s = l, l = Sr(e, n), l != null && r.unshift(Vr(e, l, s)), l = Sr(e, t), l != null && r.push(Vr(e, l, s))), e = e.return;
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
  function Na(e, t, n, r, s) {
    for (var l = t._reactName, a = []; n !== null && n !== r; ) {
      var h = n, m = h.alternate, E = h.stateNode;
      if (m !== null && m === r) break;
      h.tag === 5 && E !== null && (h = E, s ? (m = Sr(n, l), m != null && a.unshift(Vr(n, m, h))) : s || (m = Sr(n, l), m != null && a.push(Vr(n, m, h)))), n = n.return;
    }
    a.length !== 0 && e.push({ event: t, listeners: a });
  }
  var Zf = /\r\n?/g, bf = /\u0000|\uFFFD/g;
  function Ma(e) {
    return (typeof e == "string" ? e : "" + e).replace(Zf, `
`).replace(bf, "");
  }
  function Li(e, t, n) {
    if (t = Ma(t), Ma(e) !== t && n) throw Error(o(425));
  }
  function Ai() {
  }
  var nl = null, rl = null;
  function il(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var sl = typeof setTimeout == "function" ? setTimeout : void 0, ed = typeof clearTimeout == "function" ? clearTimeout : void 0, Ra = typeof Promise == "function" ? Promise : void 0, td = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ra < "u" ? function(e) {
    return Ra.resolve(null).then(e).catch(nd);
  } : sl;
  function nd(e) {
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
  function mn(e) {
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
  function Pa(e) {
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
  var tr = Math.random().toString(36).slice(2), Qt = "__reactFiber$" + tr, Ur = "__reactProps$" + tr, bt = "__reactContainer$" + tr, ol = "__reactEvents$" + tr, rd = "__reactListeners$" + tr, id = "__reactHandles$" + tr;
  function Rn(e) {
    var t = e[Qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bt] || n[Qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Pa(e); e !== null; ) {
          if (n = e[Qt]) return n;
          e = Pa(e);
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
  function Fi(e) {
    return e[Ur] || null;
  }
  var al = [], rr = -1;
  function vn(e) {
    return { current: e };
  }
  function Ie(e) {
    0 > rr || (e.current = al[rr], al[rr] = null, rr--);
  }
  function Le(e, t) {
    rr++, al[rr] = e.current, e.current = t;
  }
  var yn = {}, ut = vn(yn), vt = vn(!1), Pn = yn;
  function ir(e, t) {
    var n = e.type.contextTypes;
    if (!n) return yn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var s = {}, l;
    for (l in n) s[l] = t[l];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = s), s;
  }
  function yt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ii() {
    Ie(vt), Ie(ut);
  }
  function La(e, t, n) {
    if (ut.current !== yn) throw Error(o(168));
    Le(ut, t), Le(vt, n);
  }
  function Aa(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var s in r) if (!(s in t)) throw Error(o(108, D(e) || "Unknown", s));
    return U({}, n, r);
  }
  function zi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || yn, Pn = ut.current, Le(ut, e), Le(vt, vt.current), !0;
  }
  function Fa(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = Aa(e, t, Pn), r.__reactInternalMemoizedMergedChildContext = e, Ie(vt), Ie(ut), Le(ut, e)) : Ie(vt), Le(vt, n);
  }
  var en = null, Oi = !1, ul = !1;
  function Ia(e) {
    en === null ? en = [e] : en.push(e);
  }
  function sd(e) {
    Oi = !0, Ia(e);
  }
  function gn() {
    if (!ul && en !== null) {
      ul = !0;
      var e = 0, t = Ce;
      try {
        var n = en;
        for (Ce = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        en = null, Oi = !1;
      } catch (s) {
        throw en !== null && (en = en.slice(e + 1)), Oo(Ps, gn), s;
      } finally {
        Ce = t, ul = !1;
      }
    }
    return null;
  }
  var sr = [], lr = 0, Di = null, Bi = 0, Ct = [], Nt = 0, Ln = null, tn = 1, nn = "";
  function An(e, t) {
    sr[lr++] = Bi, sr[lr++] = Di, Di = e, Bi = t;
  }
  function za(e, t, n) {
    Ct[Nt++] = tn, Ct[Nt++] = nn, Ct[Nt++] = Ln, Ln = e;
    var r = tn;
    e = nn;
    var s = 32 - Ft(r) - 1;
    r &= ~(1 << s), n += 1;
    var l = 32 - Ft(t) + s;
    if (30 < l) {
      var a = s - s % 5;
      l = (r & (1 << a) - 1).toString(32), r >>= a, s -= a, tn = 1 << 32 - Ft(t) + s | n << s | r, nn = l + e;
    } else tn = 1 << l | n << s | r, nn = e;
  }
  function cl(e) {
    e.return !== null && (An(e, 1), za(e, 1, 0));
  }
  function fl(e) {
    for (; e === Di; ) Di = sr[--lr], sr[lr] = null, Bi = sr[--lr], sr[lr] = null;
    for (; e === Ln; ) Ln = Ct[--Nt], Ct[Nt] = null, nn = Ct[--Nt], Ct[Nt] = null, tn = Ct[--Nt], Ct[Nt] = null;
  }
  var Et = null, _t = null, Oe = !1, zt = null;
  function Oa(e, t) {
    var n = Lt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Da(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Et = e, _t = mn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Et = e, _t = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Ln !== null ? { id: tn, overflow: nn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Lt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Et = e, _t = null, !0) : !1;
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
        if (!Da(e, t)) {
          if (dl(e)) throw Error(o(418));
          t = mn(n.nextSibling);
          var r = Et;
          t && Da(e, t) ? Oa(r, n) : (e.flags = e.flags & -4097 | 2, Oe = !1, Et = e);
        }
      } else {
        if (dl(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Oe = !1, Et = e;
      }
    }
  }
  function Ba(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Et = e;
  }
  function $i(e) {
    if (e !== Et) return !1;
    if (!Oe) return Ba(e), Oe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !il(e.type, e.memoizedProps)), t && (t = _t)) {
      if (dl(e)) throw $a(), Error(o(418));
      for (; t; ) Oa(e, t), t = mn(t.nextSibling);
    }
    if (Ba(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                _t = mn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        _t = null;
      }
    } else _t = Et ? mn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function $a() {
    for (var e = _t; e; ) e = mn(e.nextSibling);
  }
  function or() {
    _t = Et = null, Oe = !1;
  }
  function pl(e) {
    zt === null ? zt = [e] : zt.push(e);
  }
  var ld = b.ReactCurrentBatchConfig;
  function Wr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(o(147, e));
        var s = r, l = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === l ? t.ref : (t = function(a) {
          var h = s.refs;
          a === null ? delete h[l] : h[l] = a;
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
  function Va(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ua(e) {
    function t(w, v) {
      if (e) {
        var x = w.deletions;
        x === null ? (w.deletions = [v], w.flags |= 16) : x.push(v);
      }
    }
    function n(w, v) {
      if (!e) return null;
      for (; v !== null; ) t(w, v), v = v.sibling;
      return null;
    }
    function r(w, v) {
      for (w = /* @__PURE__ */ new Map(); v !== null; ) v.key !== null ? w.set(v.key, v) : w.set(v.index, v), v = v.sibling;
      return w;
    }
    function s(w, v) {
      return w = jn(w, v), w.index = 0, w.sibling = null, w;
    }
    function l(w, v, x) {
      return w.index = x, e ? (x = w.alternate, x !== null ? (x = x.index, x < v ? (w.flags |= 2, v) : x) : (w.flags |= 2, v)) : (w.flags |= 1048576, v);
    }
    function a(w) {
      return e && w.alternate === null && (w.flags |= 2), w;
    }
    function h(w, v, x, B) {
      return v === null || v.tag !== 6 ? (v = so(x, w.mode, B), v.return = w, v) : (v = s(v, x), v.return = w, v);
    }
    function m(w, v, x, B) {
      var Z = x.type;
      return Z === re ? A(w, v, x.props.children, B, x.key) : v !== null && (v.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === Pe && Va(Z) === v.type) ? (B = s(v, x.props), B.ref = Wr(w, v, x), B.return = w, B) : (B = fs(x.type, x.key, x.props, null, w.mode, B), B.ref = Wr(w, v, x), B.return = w, B);
    }
    function E(w, v, x, B) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== x.containerInfo || v.stateNode.implementation !== x.implementation ? (v = lo(x, w.mode, B), v.return = w, v) : (v = s(v, x.children || []), v.return = w, v);
    }
    function A(w, v, x, B, Z) {
      return v === null || v.tag !== 7 ? (v = Vn(x, w.mode, B, Z), v.return = w, v) : (v = s(v, x), v.return = w, v);
    }
    function F(w, v, x) {
      if (typeof v == "string" && v !== "" || typeof v == "number") return v = so("" + v, w.mode, x), v.return = w, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Q:
            return x = fs(v.type, v.key, v.props, null, w.mode, x), x.ref = Wr(w, null, v), x.return = w, x;
          case H:
            return v = lo(v, w.mode, x), v.return = w, v;
          case Pe:
            var B = v._init;
            return F(w, B(v._payload), x);
        }
        if ($e(v) || ee(v)) return v = Vn(v, w.mode, x, null), v.return = w, v;
        Vi(w, v);
      }
      return null;
    }
    function P(w, v, x, B) {
      var Z = v !== null ? v.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number") return Z !== null ? null : h(w, v, "" + x, B);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Q:
            return x.key === Z ? m(w, v, x, B) : null;
          case H:
            return x.key === Z ? E(w, v, x, B) : null;
          case Pe:
            return Z = x._init, P(
              w,
              v,
              Z(x._payload),
              B
            );
        }
        if ($e(x) || ee(x)) return Z !== null ? null : A(w, v, x, B, null);
        Vi(w, x);
      }
      return null;
    }
    function W(w, v, x, B, Z) {
      if (typeof B == "string" && B !== "" || typeof B == "number") return w = w.get(x) || null, h(v, w, "" + B, Z);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case Q:
            return w = w.get(B.key === null ? x : B.key) || null, m(v, w, B, Z);
          case H:
            return w = w.get(B.key === null ? x : B.key) || null, E(v, w, B, Z);
          case Pe:
            var se = B._init;
            return W(w, v, x, se(B._payload), Z);
        }
        if ($e(B) || ee(B)) return w = w.get(x) || null, A(v, w, B, Z, null);
        Vi(v, B);
      }
      return null;
    }
    function q(w, v, x, B) {
      for (var Z = null, se = null, le = v, fe = v = 0, lt = null; le !== null && fe < x.length; fe++) {
        le.index > fe ? (lt = le, le = null) : lt = le.sibling;
        var _e = P(w, le, x[fe], B);
        if (_e === null) {
          le === null && (le = lt);
          break;
        }
        e && le && _e.alternate === null && t(w, le), v = l(_e, v, fe), se === null ? Z = _e : se.sibling = _e, se = _e, le = lt;
      }
      if (fe === x.length) return n(w, le), Oe && An(w, fe), Z;
      if (le === null) {
        for (; fe < x.length; fe++) le = F(w, x[fe], B), le !== null && (v = l(le, v, fe), se === null ? Z = le : se.sibling = le, se = le);
        return Oe && An(w, fe), Z;
      }
      for (le = r(w, le); fe < x.length; fe++) lt = W(le, w, fe, x[fe], B), lt !== null && (e && lt.alternate !== null && le.delete(lt.key === null ? fe : lt.key), v = l(lt, v, fe), se === null ? Z = lt : se.sibling = lt, se = lt);
      return e && le.forEach(function(Cn) {
        return t(w, Cn);
      }), Oe && An(w, fe), Z;
    }
    function X(w, v, x, B) {
      var Z = ee(x);
      if (typeof Z != "function") throw Error(o(150));
      if (x = Z.call(x), x == null) throw Error(o(151));
      for (var se = Z = null, le = v, fe = v = 0, lt = null, _e = x.next(); le !== null && !_e.done; fe++, _e = x.next()) {
        le.index > fe ? (lt = le, le = null) : lt = le.sibling;
        var Cn = P(w, le, _e.value, B);
        if (Cn === null) {
          le === null && (le = lt);
          break;
        }
        e && le && Cn.alternate === null && t(w, le), v = l(Cn, v, fe), se === null ? Z = Cn : se.sibling = Cn, se = Cn, le = lt;
      }
      if (_e.done) return n(
        w,
        le
      ), Oe && An(w, fe), Z;
      if (le === null) {
        for (; !_e.done; fe++, _e = x.next()) _e = F(w, _e.value, B), _e !== null && (v = l(_e, v, fe), se === null ? Z = _e : se.sibling = _e, se = _e);
        return Oe && An(w, fe), Z;
      }
      for (le = r(w, le); !_e.done; fe++, _e = x.next()) _e = W(le, w, fe, _e.value, B), _e !== null && (e && _e.alternate !== null && le.delete(_e.key === null ? fe : _e.key), v = l(_e, v, fe), se === null ? Z = _e : se.sibling = _e, se = _e);
      return e && le.forEach(function(Bd) {
        return t(w, Bd);
      }), Oe && An(w, fe), Z;
    }
    function be(w, v, x, B) {
      if (typeof x == "object" && x !== null && x.type === re && x.key === null && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Q:
            e: {
              for (var Z = x.key, se = v; se !== null; ) {
                if (se.key === Z) {
                  if (Z = x.type, Z === re) {
                    if (se.tag === 7) {
                      n(w, se.sibling), v = s(se, x.props.children), v.return = w, w = v;
                      break e;
                    }
                  } else if (se.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === Pe && Va(Z) === se.type) {
                    n(w, se.sibling), v = s(se, x.props), v.ref = Wr(w, se, x), v.return = w, w = v;
                    break e;
                  }
                  n(w, se);
                  break;
                } else t(w, se);
                se = se.sibling;
              }
              x.type === re ? (v = Vn(x.props.children, w.mode, B, x.key), v.return = w, w = v) : (B = fs(x.type, x.key, x.props, null, w.mode, B), B.ref = Wr(w, v, x), B.return = w, w = B);
            }
            return a(w);
          case H:
            e: {
              for (se = x.key; v !== null; ) {
                if (v.key === se) if (v.tag === 4 && v.stateNode.containerInfo === x.containerInfo && v.stateNode.implementation === x.implementation) {
                  n(w, v.sibling), v = s(v, x.children || []), v.return = w, w = v;
                  break e;
                } else {
                  n(w, v);
                  break;
                }
                else t(w, v);
                v = v.sibling;
              }
              v = lo(x, w.mode, B), v.return = w, w = v;
            }
            return a(w);
          case Pe:
            return se = x._init, be(w, v, se(x._payload), B);
        }
        if ($e(x)) return q(w, v, x, B);
        if (ee(x)) return X(w, v, x, B);
        Vi(w, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" ? (x = "" + x, v !== null && v.tag === 6 ? (n(w, v.sibling), v = s(v, x), v.return = w, w = v) : (n(w, v), v = so(x, w.mode, B), v.return = w, w = v), a(w)) : n(w, v);
    }
    return be;
  }
  var ar = Ua(!0), Ha = Ua(!1), Ui = vn(null), Hi = null, ur = null, ml = null;
  function vl() {
    ml = ur = Hi = null;
  }
  function yl(e) {
    var t = Ui.current;
    Ie(Ui), e._currentValue = t;
  }
  function gl(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function cr(e, t) {
    Hi = e, ml = ur = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (gt = !0), e.firstContext = null);
  }
  function Mt(e) {
    var t = e._currentValue;
    if (ml !== e) if (e = { context: e, memoizedValue: t, next: null }, ur === null) {
      if (Hi === null) throw Error(o(308));
      ur = e, Hi.dependencies = { lanes: 0, firstContext: e };
    } else ur = ur.next = e;
    return t;
  }
  var Fn = null;
  function kl(e) {
    Fn === null ? Fn = [e] : Fn.push(e);
  }
  function Wa(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n, kl(t)) : (n.next = s.next, s.next = n), t.interleaved = n, rn(e, r);
  }
  function rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var kn = !1;
  function wl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ka(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function sn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function wn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Se & 2) !== 0) {
      var s = r.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), r.pending = t, rn(e, n);
    }
    return s = r.interleaved, s === null ? (t.next = t, kl(r)) : (t.next = s.next, s.next = t), r.interleaved = t, rn(e, n);
  }
  function Wi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Fs(e, n);
    }
  }
  function Qa(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var s = null, l = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var a = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          l === null ? s = l = a : l = l.next = a, n = n.next;
        } while (n !== null);
        l === null ? s = l = t : l = l.next = t;
      } else s = l = t;
      n = { baseState: r.baseState, firstBaseUpdate: s, lastBaseUpdate: l, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Ki(e, t, n, r) {
    var s = e.updateQueue;
    kn = !1;
    var l = s.firstBaseUpdate, a = s.lastBaseUpdate, h = s.shared.pending;
    if (h !== null) {
      s.shared.pending = null;
      var m = h, E = m.next;
      m.next = null, a === null ? l = E : a.next = E, a = m;
      var A = e.alternate;
      A !== null && (A = A.updateQueue, h = A.lastBaseUpdate, h !== a && (h === null ? A.firstBaseUpdate = E : h.next = E, A.lastBaseUpdate = m));
    }
    if (l !== null) {
      var F = s.baseState;
      a = 0, A = E = m = null, h = l;
      do {
        var P = h.lane, W = h.eventTime;
        if ((r & P) === P) {
          A !== null && (A = A.next = {
            eventTime: W,
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          });
          e: {
            var q = e, X = h;
            switch (P = t, W = n, X.tag) {
              case 1:
                if (q = X.payload, typeof q == "function") {
                  F = q.call(W, F, P);
                  break e;
                }
                F = q;
                break e;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = X.payload, P = typeof q == "function" ? q.call(W, F, P) : q, P == null) break e;
                F = U({}, F, P);
                break e;
              case 2:
                kn = !0;
            }
          }
          h.callback !== null && h.lane !== 0 && (e.flags |= 64, P = s.effects, P === null ? s.effects = [h] : P.push(h));
        } else W = { eventTime: W, lane: P, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, A === null ? (E = A = W, m = F) : A = A.next = W, a |= P;
        if (h = h.next, h === null) {
          if (h = s.shared.pending, h === null) break;
          P = h, h = P.next, P.next = null, s.lastBaseUpdate = P, s.shared.pending = null;
        }
      } while (!0);
      if (A === null && (m = F), s.baseState = m, s.firstBaseUpdate = E, s.lastBaseUpdate = A, t = s.shared.interleaved, t !== null) {
        s = t;
        do
          a |= s.lane, s = s.next;
        while (s !== t);
      } else l === null && (s.shared.lanes = 0);
      On |= a, e.lanes = a, e.memoizedState = F;
    }
  }
  function Ga(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], s = r.callback;
      if (s !== null) {
        if (r.callback = null, r = n, typeof s != "function") throw Error(o(191, s));
        s.call(r);
      }
    }
  }
  var Kr = {}, Gt = vn(Kr), Qr = vn(Kr), Gr = vn(Kr);
  function In(e) {
    if (e === Kr) throw Error(o(174));
    return e;
  }
  function xl(e, t) {
    switch (Le(Gr, t), Le(Qr, e), Le(Gt, Kr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Nn(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Nn(t, e);
    }
    Ie(Gt), Le(Gt, t);
  }
  function fr() {
    Ie(Gt), Ie(Qr), Ie(Gr);
  }
  function qa(e) {
    In(Gr.current);
    var t = In(Gt.current), n = Nn(t, e.type);
    t !== n && (Le(Qr, e), Le(Gt, n));
  }
  function Sl(e) {
    Qr.current === e && (Ie(Gt), Ie(Qr));
  }
  var Ue = vn(0);
  function Qi(e) {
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
  var Gi = b.ReactCurrentDispatcher, Tl = b.ReactCurrentBatchConfig, zn = 0, He = null, nt = null, it = null, qi = !1, qr = !1, Yr = 0, od = 0;
  function ct() {
    throw Error(o(321));
  }
  function jl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!It(e[n], t[n])) return !1;
    return !0;
  }
  function Cl(e, t, n, r, s, l) {
    if (zn = l, He = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Gi.current = e === null || e.memoizedState === null ? fd : dd, e = n(r, s), qr) {
      l = 0;
      do {
        if (qr = !1, Yr = 0, 25 <= l) throw Error(o(301));
        l += 1, it = nt = null, t.updateQueue = null, Gi.current = hd, e = n(r, s);
      } while (qr);
    }
    if (Gi.current = Ji, t = nt !== null && nt.next !== null, zn = 0, it = nt = He = null, qi = !1, t) throw Error(o(300));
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
        var a = s.next;
        s.next = l.next, l.next = a;
      }
      r.baseQueue = s = l, n.pending = null;
    }
    if (s !== null) {
      l = s.next, r = r.baseState;
      var h = a = null, m = null, E = l;
      do {
        var A = E.lane;
        if ((zn & A) === A) m !== null && (m = m.next = { lane: 0, action: E.action, hasEagerState: E.hasEagerState, eagerState: E.eagerState, next: null }), r = E.hasEagerState ? E.eagerState : e(r, E.action);
        else {
          var F = {
            lane: A,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null
          };
          m === null ? (h = m = F, a = r) : m = m.next = F, He.lanes |= A, On |= A;
        }
        E = E.next;
      } while (E !== null && E !== l);
      m === null ? a = r : m.next = h, It(r, t.memoizedState) || (gt = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = m, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      s = e;
      do
        l = s.lane, He.lanes |= l, On |= l, s = s.next;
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
      var a = s = s.next;
      do
        l = e(l, a.action), a = a.next;
      while (a !== s);
      It(l, t.memoizedState) || (gt = !0), t.memoizedState = l, t.baseQueue === null && (t.baseState = l), n.lastRenderedState = l;
    }
    return [l, r];
  }
  function Ya() {
  }
  function Xa(e, t) {
    var n = He, r = Rt(), s = t(), l = !It(r.memoizedState, s);
    if (l && (r.memoizedState = s, gt = !0), r = r.queue, Pl(ba.bind(null, n, r, e), [e]), r.getSnapshot !== t || l || it !== null && it.memoizedState.tag & 1) {
      if (n.flags |= 2048, Jr(9, Za.bind(null, n, r, s, t), void 0, null), st === null) throw Error(o(349));
      (zn & 30) !== 0 || Ja(n, t, s);
    }
    return s;
  }
  function Ja(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = He.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, He.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Za(e, t, n, r) {
    t.value = n, t.getSnapshot = r, eu(t) && tu(e);
  }
  function ba(e, t, n) {
    return n(function() {
      eu(t) && tu(e);
    });
  }
  function eu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !It(e, n);
    } catch {
      return !0;
    }
  }
  function tu(e) {
    var t = rn(e, 1);
    t !== null && $t(t, e, 1, -1);
  }
  function nu(e) {
    var t = qt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Xr, lastRenderedState: e }, t.queue = e, e = e.dispatch = cd.bind(null, He, e), [t.memoizedState, e];
  }
  function Jr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = He.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, He.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function ru() {
    return Rt().memoizedState;
  }
  function Yi(e, t, n, r) {
    var s = qt();
    He.flags |= e, s.memoizedState = Jr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Xi(e, t, n, r) {
    var s = Rt();
    r = r === void 0 ? null : r;
    var l = void 0;
    if (nt !== null) {
      var a = nt.memoizedState;
      if (l = a.destroy, r !== null && jl(r, a.deps)) {
        s.memoizedState = Jr(t, n, l, r);
        return;
      }
    }
    He.flags |= e, s.memoizedState = Jr(1 | t, n, l, r);
  }
  function iu(e, t) {
    return Yi(8390656, 8, e, t);
  }
  function Pl(e, t) {
    return Xi(2048, 8, e, t);
  }
  function su(e, t) {
    return Xi(4, 2, e, t);
  }
  function lu(e, t) {
    return Xi(4, 4, e, t);
  }
  function ou(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function au(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Xi(4, 4, ou.bind(null, t, e), n);
  }
  function Ll() {
  }
  function uu(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && jl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function cu(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && jl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function fu(e, t, n) {
    return (zn & 21) === 0 ? (e.baseState && (e.baseState = !1, gt = !0), e.memoizedState = n) : (It(n, t) || (n = Vo(), He.lanes |= n, On |= n, e.baseState = !0), t);
  }
  function ad(e, t) {
    var n = Ce;
    Ce = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Tl.transition;
    Tl.transition = {};
    try {
      e(!1), t();
    } finally {
      Ce = n, Tl.transition = r;
    }
  }
  function du() {
    return Rt().memoizedState;
  }
  function ud(e, t, n) {
    var r = _n(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, hu(e)) pu(t, n);
    else if (n = Wa(e, t, n, r), n !== null) {
      var s = mt();
      $t(n, e, r, s), mu(n, t, r);
    }
  }
  function cd(e, t, n) {
    var r = _n(e), s = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (hu(e)) pu(t, s);
    else {
      var l = e.alternate;
      if (e.lanes === 0 && (l === null || l.lanes === 0) && (l = t.lastRenderedReducer, l !== null)) try {
        var a = t.lastRenderedState, h = l(a, n);
        if (s.hasEagerState = !0, s.eagerState = h, It(h, a)) {
          var m = t.interleaved;
          m === null ? (s.next = s, kl(t)) : (s.next = m.next, m.next = s), t.interleaved = s;
          return;
        }
      } catch {
      }
      n = Wa(e, t, s, r), n !== null && (s = mt(), $t(n, e, r, s), mu(n, t, r));
    }
  }
  function hu(e) {
    var t = e.alternate;
    return e === He || t !== null && t === He;
  }
  function pu(e, t) {
    qr = qi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function mu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Fs(e, n);
    }
  }
  var Ji = { readContext: Mt, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, fd = { readContext: Mt, useCallback: function(e, t) {
    return qt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Mt, useEffect: iu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Yi(
      4194308,
      4,
      ou.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Yi(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Yi(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = qt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = qt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = ud.bind(null, He, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = qt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: nu, useDebugValue: Ll, useDeferredValue: function(e) {
    return qt().memoizedState = e;
  }, useTransition: function() {
    var e = nu(!1), t = e[0];
    return e = ad.bind(null, e[1]), qt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = He, s = qt();
    if (Oe) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), st === null) throw Error(o(349));
      (zn & 30) !== 0 || Ja(r, t, n);
    }
    s.memoizedState = n;
    var l = { value: n, getSnapshot: t };
    return s.queue = l, iu(ba.bind(
      null,
      r,
      l,
      e
    ), [e]), r.flags |= 2048, Jr(9, Za.bind(null, r, l, n, t), void 0, null), n;
  }, useId: function() {
    var e = qt(), t = st.identifierPrefix;
    if (Oe) {
      var n = nn, r = tn;
      n = (r & ~(1 << 32 - Ft(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Yr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = od++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, dd = {
    readContext: Mt,
    useCallback: uu,
    useContext: Mt,
    useEffect: Pl,
    useImperativeHandle: au,
    useInsertionEffect: su,
    useLayoutEffect: lu,
    useMemo: cu,
    useReducer: Ml,
    useRef: ru,
    useState: function() {
      return Ml(Xr);
    },
    useDebugValue: Ll,
    useDeferredValue: function(e) {
      var t = Rt();
      return fu(t, nt.memoizedState, e);
    },
    useTransition: function() {
      var e = Ml(Xr)[0], t = Rt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ya,
    useSyncExternalStore: Xa,
    useId: du,
    unstable_isNewReconciler: !1
  }, hd = { readContext: Mt, useCallback: uu, useContext: Mt, useEffect: Pl, useImperativeHandle: au, useInsertionEffect: su, useLayoutEffect: lu, useMemo: cu, useReducer: Rl, useRef: ru, useState: function() {
    return Rl(Xr);
  }, useDebugValue: Ll, useDeferredValue: function(e) {
    var t = Rt();
    return nt === null ? t.memoizedState = e : fu(t, nt.memoizedState, e);
  }, useTransition: function() {
    var e = Rl(Xr)[0], t = Rt().memoizedState;
    return [e, t];
  }, useMutableSource: Ya, useSyncExternalStore: Xa, useId: du, unstable_isNewReconciler: !1 };
  function Ot(e, t) {
    if (e && e.defaultProps) {
      t = U({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Al(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : U({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Zi = { isMounted: function(e) {
    return (e = e._reactInternals) ? Mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), s = _n(e), l = sn(r, s);
    l.payload = t, n != null && (l.callback = n), t = wn(e, l, s), t !== null && ($t(t, e, s, r), Wi(t, e, s));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), s = _n(e), l = sn(r, s);
    l.tag = 1, l.payload = t, n != null && (l.callback = n), t = wn(e, l, s), t !== null && ($t(t, e, s, r), Wi(t, e, s));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = mt(), r = _n(e), s = sn(n, r);
    s.tag = 2, t != null && (s.callback = t), t = wn(e, s, r), t !== null && ($t(t, e, r, n), Wi(t, e, r));
  } };
  function vu(e, t, n, r, s, l, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, l, a) : t.prototype && t.prototype.isPureReactComponent ? !Or(n, r) || !Or(s, l) : !0;
  }
  function yu(e, t, n) {
    var r = !1, s = yn, l = t.contextType;
    return typeof l == "object" && l !== null ? l = Mt(l) : (s = yt(t) ? Pn : ut.current, r = t.contextTypes, l = (r = r != null) ? ir(e, s) : yn), t = new t(n, l), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Zi, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = s, e.__reactInternalMemoizedMaskedChildContext = l), t;
  }
  function gu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Zi.enqueueReplaceState(t, t.state, null);
  }
  function Fl(e, t, n, r) {
    var s = e.stateNode;
    s.props = n, s.state = e.memoizedState, s.refs = {}, wl(e);
    var l = t.contextType;
    typeof l == "object" && l !== null ? s.context = Mt(l) : (l = yt(t) ? Pn : ut.current, s.context = ir(e, l)), s.state = e.memoizedState, l = t.getDerivedStateFromProps, typeof l == "function" && (Al(e, t, l, n), s.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), t !== s.state && Zi.enqueueReplaceState(s, s.state, null), Ki(e, n, s, r), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308);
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
  function Il(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function zl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var pd = typeof WeakMap == "function" ? WeakMap : Map;
  function ku(e, t, n) {
    n = sn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ss || (ss = !0, Jl = r), zl(e, t);
    }, n;
  }
  function wu(e, t, n) {
    n = sn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var s = t.value;
      n.payload = function() {
        return r(s);
      }, n.callback = function() {
        zl(e, t);
      };
    }
    var l = e.stateNode;
    return l !== null && typeof l.componentDidCatch == "function" && (n.callback = function() {
      zl(e, t), typeof r != "function" && (Sn === null ? Sn = /* @__PURE__ */ new Set([this]) : Sn.add(this));
      var a = t.stack;
      this.componentDidCatch(t.value, { componentStack: a !== null ? a : "" });
    }), n;
  }
  function xu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new pd();
      var s = /* @__PURE__ */ new Set();
      r.set(t, s);
    } else s = r.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), r.set(t, s));
    s.has(n) || (s.add(n), e = Nd.bind(null, e, t, n), t.then(e, e));
  }
  function Su(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Eu(e, t, n, r, s) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = sn(-1, 1), t.tag = 2, wn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = s, e);
  }
  var md = b.ReactCurrentOwner, gt = !1;
  function pt(e, t, n, r) {
    t.child = e === null ? Ha(t, null, n, r) : ar(t, e.child, n, r);
  }
  function _u(e, t, n, r, s) {
    n = n.render;
    var l = t.ref;
    return cr(t, s), r = Cl(e, t, n, r, l, s), n = Nl(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, ln(e, t, s)) : (Oe && n && cl(t), t.flags |= 1, pt(e, t, r, s), t.child);
  }
  function Tu(e, t, n, r, s) {
    if (e === null) {
      var l = n.type;
      return typeof l == "function" && !io(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = l, ju(e, t, l, r, s)) : (e = fs(n.type, null, r, t, t.mode, s), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (l = e.child, (e.lanes & s) === 0) {
      var a = l.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Or, n(a, r) && e.ref === t.ref) return ln(e, t, s);
    }
    return t.flags |= 1, e = jn(l, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ju(e, t, n, r, s) {
    if (e !== null) {
      var l = e.memoizedProps;
      if (Or(l, r) && e.ref === t.ref) if (gt = !1, t.pendingProps = r = l, (e.lanes & s) !== 0) (e.flags & 131072) !== 0 && (gt = !0);
      else return t.lanes = e.lanes, ln(e, t, s);
    }
    return Ol(e, t, n, r, s);
  }
  function Cu(e, t, n) {
    var r = t.pendingProps, s = r.children, l = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Le(pr, Tt), Tt |= n;
    else {
      if ((n & 1073741824) === 0) return e = l !== null ? l.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Le(pr, Tt), Tt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = l !== null ? l.baseLanes : n, Le(pr, Tt), Tt |= r;
    }
    else l !== null ? (r = l.baseLanes | n, t.memoizedState = null) : r = n, Le(pr, Tt), Tt |= r;
    return pt(e, t, s, n), t.child;
  }
  function Nu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ol(e, t, n, r, s) {
    var l = yt(n) ? Pn : ut.current;
    return l = ir(t, l), cr(t, s), n = Cl(e, t, n, r, l, s), r = Nl(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, ln(e, t, s)) : (Oe && r && cl(t), t.flags |= 1, pt(e, t, n, s), t.child);
  }
  function Mu(e, t, n, r, s) {
    if (yt(n)) {
      var l = !0;
      zi(t);
    } else l = !1;
    if (cr(t, s), t.stateNode === null) es(e, t), yu(t, n, r), Fl(t, n, r, s), r = !0;
    else if (e === null) {
      var a = t.stateNode, h = t.memoizedProps;
      a.props = h;
      var m = a.context, E = n.contextType;
      typeof E == "object" && E !== null ? E = Mt(E) : (E = yt(n) ? Pn : ut.current, E = ir(t, E));
      var A = n.getDerivedStateFromProps, F = typeof A == "function" || typeof a.getSnapshotBeforeUpdate == "function";
      F || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (h !== r || m !== E) && gu(t, a, r, E), kn = !1;
      var P = t.memoizedState;
      a.state = P, Ki(t, r, a, s), m = t.memoizedState, h !== r || P !== m || vt.current || kn ? (typeof A == "function" && (Al(t, n, A, r), m = t.memoizedState), (h = kn || vu(t, n, h, r, P, m, E)) ? (F || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = E, r = h) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      a = t.stateNode, Ka(e, t), h = t.memoizedProps, E = t.type === t.elementType ? h : Ot(t.type, h), a.props = E, F = t.pendingProps, P = a.context, m = n.contextType, typeof m == "object" && m !== null ? m = Mt(m) : (m = yt(n) ? Pn : ut.current, m = ir(t, m));
      var W = n.getDerivedStateFromProps;
      (A = typeof W == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (h !== F || P !== m) && gu(t, a, r, m), kn = !1, P = t.memoizedState, a.state = P, Ki(t, r, a, s);
      var q = t.memoizedState;
      h !== F || P !== q || vt.current || kn ? (typeof W == "function" && (Al(t, n, W, r), q = t.memoizedState), (E = kn || vu(t, n, E, r, P, q, m) || !1) ? (A || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, q, m), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, q, m)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || h === e.memoizedProps && P === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && P === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = q), a.props = r, a.state = q, a.context = m, r = E) : (typeof a.componentDidUpdate != "function" || h === e.memoizedProps && P === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && P === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Dl(e, t, n, r, l, s);
  }
  function Dl(e, t, n, r, s, l) {
    Nu(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return s && Fa(t, n, !1), ln(e, t, l);
    r = t.stateNode, md.current = t;
    var h = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = ar(t, e.child, null, l), t.child = ar(t, null, h, l)) : pt(e, t, h, l), t.memoizedState = r.state, s && Fa(t, n, !0), t.child;
  }
  function Ru(e) {
    var t = e.stateNode;
    t.pendingContext ? La(e, t.pendingContext, t.pendingContext !== t.context) : t.context && La(e, t.context, !1), xl(e, t.containerInfo);
  }
  function Pu(e, t, n, r, s) {
    return or(), pl(s), t.flags |= 256, pt(e, t, n, r), t.child;
  }
  var Bl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function $l(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Lu(e, t, n) {
    var r = t.pendingProps, s = Ue.current, l = !1, a = (t.flags & 128) !== 0, h;
    if ((h = a) || (h = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0), h ? (l = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1), Le(Ue, s & 1), e === null)
      return hl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (a = r.children, e = r.fallback, l ? (r = t.mode, l = t.child, a = { mode: "hidden", children: a }, (r & 1) === 0 && l !== null ? (l.childLanes = 0, l.pendingProps = a) : l = ds(a, r, 0, null), e = Vn(e, r, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = $l(n), t.memoizedState = Bl, e) : Vl(t, a));
    if (s = e.memoizedState, s !== null && (h = s.dehydrated, h !== null)) return vd(e, t, a, r, h, s, n);
    if (l) {
      l = r.fallback, a = t.mode, s = e.child, h = s.sibling;
      var m = { mode: "hidden", children: r.children };
      return (a & 1) === 0 && t.child !== s ? (r = t.child, r.childLanes = 0, r.pendingProps = m, t.deletions = null) : (r = jn(s, m), r.subtreeFlags = s.subtreeFlags & 14680064), h !== null ? l = jn(h, l) : (l = Vn(l, a, n, null), l.flags |= 2), l.return = t, r.return = t, r.sibling = l, t.child = r, r = l, l = t.child, a = e.child.memoizedState, a = a === null ? $l(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, l.memoizedState = a, l.childLanes = e.childLanes & ~n, t.memoizedState = Bl, r;
    }
    return l = e.child, e = l.sibling, r = jn(l, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Vl(e, t) {
    return t = ds({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function bi(e, t, n, r) {
    return r !== null && pl(r), ar(t, e.child, null, n), e = Vl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function vd(e, t, n, r, s, l, a) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Il(Error(o(422))), bi(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (l = r.fallback, s = t.mode, r = ds({ mode: "visible", children: r.children }, s, 0, null), l = Vn(l, s, a, null), l.flags |= 2, r.return = t, l.return = t, r.sibling = l, t.child = r, (t.mode & 1) !== 0 && ar(t, e.child, null, a), t.child.memoizedState = $l(a), t.memoizedState = Bl, l);
    if ((t.mode & 1) === 0) return bi(e, t, a, null);
    if (s.data === "$!") {
      if (r = s.nextSibling && s.nextSibling.dataset, r) var h = r.dgst;
      return r = h, l = Error(o(419)), r = Il(l, r, void 0), bi(e, t, a, r);
    }
    if (h = (a & e.childLanes) !== 0, gt || h) {
      if (r = st, r !== null) {
        switch (a & -a) {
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
        s = (s & (r.suspendedLanes | a)) !== 0 ? 0 : s, s !== 0 && s !== l.retryLane && (l.retryLane = s, rn(e, s), $t(r, e, s, -1));
      }
      return ro(), r = Il(Error(o(421))), bi(e, t, a, r);
    }
    return s.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Md.bind(null, e), s._reactRetry = t, null) : (e = l.treeContext, _t = mn(s.nextSibling), Et = t, Oe = !0, zt = null, e !== null && (Ct[Nt++] = tn, Ct[Nt++] = nn, Ct[Nt++] = Ln, tn = e.id, nn = e.overflow, Ln = t), t = Vl(t, r.children), t.flags |= 4096, t);
  }
  function Au(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), gl(e.return, t, n);
  }
  function Ul(e, t, n, r, s) {
    var l = e.memoizedState;
    l === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: s } : (l.isBackwards = t, l.rendering = null, l.renderingStartTime = 0, l.last = r, l.tail = n, l.tailMode = s);
  }
  function Fu(e, t, n) {
    var r = t.pendingProps, s = r.revealOrder, l = r.tail;
    if (pt(e, t, r.children, n), r = Ue.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Au(e, n, t);
        else if (e.tag === 19) Au(e, n, t);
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
    if (Le(Ue, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (s) {
      case "forwards":
        for (n = t.child, s = null; n !== null; ) e = n.alternate, e !== null && Qi(e) === null && (s = n), n = n.sibling;
        n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), Ul(t, !1, s, n, l);
        break;
      case "backwards":
        for (n = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && Qi(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = n, n = s, s = e;
        }
        Ul(t, !0, n, null, l);
        break;
      case "together":
        Ul(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function es(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function ln(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), On |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = jn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = jn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function yd(e, t, n) {
    switch (t.tag) {
      case 3:
        Ru(t), or();
        break;
      case 5:
        qa(t);
        break;
      case 1:
        yt(t.type) && zi(t);
        break;
      case 4:
        xl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, s = t.memoizedProps.value;
        Le(Ui, r._currentValue), r._currentValue = s;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Le(Ue, Ue.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Lu(e, t, n) : (Le(Ue, Ue.current & 1), e = ln(e, t, n), e !== null ? e.sibling : null);
        Le(Ue, Ue.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Fu(e, t, n);
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Le(Ue, Ue.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Cu(e, t, n);
    }
    return ln(e, t, n);
  }
  var Iu, Hl, zu, Ou;
  Iu = function(e, t) {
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
  }, zu = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
      e = t.stateNode, In(Gt.current);
      var l = null;
      switch (n) {
        case "input":
          s = ne(e, s), r = ne(e, r), l = [];
          break;
        case "select":
          s = U({}, s, { value: void 0 }), r = U({}, r, { value: void 0 }), l = [];
          break;
        case "textarea":
          s = jt(e, s), r = jt(e, r), l = [];
          break;
        default:
          typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ai);
      }
      ye(n, r);
      var a;
      n = null;
      for (E in s) if (!r.hasOwnProperty(E) && s.hasOwnProperty(E) && s[E] != null) if (E === "style") {
        var h = s[E];
        for (a in h) h.hasOwnProperty(a) && (n || (n = {}), n[a] = "");
      } else E !== "dangerouslySetInnerHTML" && E !== "children" && E !== "suppressContentEditableWarning" && E !== "suppressHydrationWarning" && E !== "autoFocus" && (f.hasOwnProperty(E) ? l || (l = []) : (l = l || []).push(E, null));
      for (E in r) {
        var m = r[E];
        if (h = s?.[E], r.hasOwnProperty(E) && m !== h && (m != null || h != null)) if (E === "style") if (h) {
          for (a in h) !h.hasOwnProperty(a) || m && m.hasOwnProperty(a) || (n || (n = {}), n[a] = "");
          for (a in m) m.hasOwnProperty(a) && h[a] !== m[a] && (n || (n = {}), n[a] = m[a]);
        } else n || (l || (l = []), l.push(
          E,
          n
        )), n = m;
        else E === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, h = h ? h.__html : void 0, m != null && h !== m && (l = l || []).push(E, m)) : E === "children" ? typeof m != "string" && typeof m != "number" || (l = l || []).push(E, "" + m) : E !== "suppressContentEditableWarning" && E !== "suppressHydrationWarning" && (f.hasOwnProperty(E) ? (m != null && E === "onScroll" && Fe("scroll", e), l || h === m || (l = [])) : (l = l || []).push(E, m));
      }
      n && (l = l || []).push("style", n);
      var E = l;
      (t.updateQueue = E) && (t.flags |= 4);
    }
  }, Ou = function(e, t, n, r) {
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
  function gd(e, t, n) {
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
        return yt(t.type) && Ii(), ft(t), null;
      case 3:
        return r = t.stateNode, fr(), Ie(vt), Ie(ut), _l(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && ($i(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, zt !== null && (eo(zt), zt = null))), Hl(e, t), ft(t), null;
      case 5:
        Sl(t);
        var s = In(Gr.current);
        if (n = t.type, e !== null && t.stateNode != null) zu(e, t, n, r, s), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return ft(t), null;
          }
          if (e = In(Gt.current), $i(t)) {
            r = t.stateNode, n = t.type;
            var l = t.memoizedProps;
            switch (r[Qt] = t, r[Ur] = l, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Fe("cancel", r), Fe("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Fe("load", r);
                break;
              case "video":
              case "audio":
                for (s = 0; s < Br.length; s++) Fe(Br[s], r);
                break;
              case "source":
                Fe("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Fe(
                  "error",
                  r
                ), Fe("load", r);
                break;
              case "details":
                Fe("toggle", r);
                break;
              case "input":
                ve(r, l), Fe("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!l.multiple }, Fe("invalid", r);
                break;
              case "textarea":
                Ve(r, l), Fe("invalid", r);
            }
            ye(n, l), s = null;
            for (var a in l) if (l.hasOwnProperty(a)) {
              var h = l[a];
              a === "children" ? typeof h == "string" ? r.textContent !== h && (l.suppressHydrationWarning !== !0 && Li(r.textContent, h, e), s = ["children", h]) : typeof h == "number" && r.textContent !== "" + h && (l.suppressHydrationWarning !== !0 && Li(
                r.textContent,
                h,
                e
              ), s = ["children", "" + h]) : f.hasOwnProperty(a) && h != null && a === "onScroll" && Fe("scroll", r);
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
                typeof l.onClick == "function" && (r.onclick = Ai);
            }
            r = s, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            a = s.nodeType === 9 ? s : s.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Vt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[Qt] = t, e[Ur] = r, Iu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (a = ke(n, r), n) {
                case "dialog":
                  Fe("cancel", e), Fe("close", e), s = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Fe("load", e), s = r;
                  break;
                case "video":
                case "audio":
                  for (s = 0; s < Br.length; s++) Fe(Br[s], e);
                  s = r;
                  break;
                case "source":
                  Fe("error", e), s = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Fe(
                    "error",
                    e
                  ), Fe("load", e), s = r;
                  break;
                case "details":
                  Fe("toggle", e), s = r;
                  break;
                case "input":
                  ve(e, r), s = ne(e, r), Fe("invalid", e);
                  break;
                case "option":
                  s = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, s = U({}, r, { value: void 0 }), Fe("invalid", e);
                  break;
                case "textarea":
                  Ve(e, r), s = jt(e, r), Fe("invalid", e);
                  break;
                default:
                  s = r;
              }
              ye(n, s), h = s;
              for (l in h) if (h.hasOwnProperty(l)) {
                var m = h[l];
                l === "style" ? Jt(e, m) : l === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, m != null && Xt(e, m)) : l === "children" ? typeof m == "string" ? (n !== "textarea" || m !== "") && Ut(e, m) : typeof m == "number" && Ut(e, "" + m) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (f.hasOwnProperty(l) ? m != null && l === "onScroll" && Fe("scroll", e) : m != null && K(e, l, m, a));
              }
              switch (n) {
                case "input":
                  ce(e), Qe(e, r, !1);
                  break;
                case "textarea":
                  ce(e), Je(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + V(r.value));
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
                  typeof s.onClick == "function" && (e.onclick = Ai);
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
        if (e && t.stateNode != null) Ou(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = In(Gr.current), In(Gt.current), $i(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Qt] = t, (l = r.nodeValue !== n) && (e = Et, e !== null)) switch (e.tag) {
              case 3:
                Li(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Li(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            l && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Qt] = t, t.stateNode = r;
        }
        return ft(t), null;
      case 13:
        if (Ie(Ue), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Oe && _t !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) $a(), or(), t.flags |= 98560, l = !1;
          else if (l = $i(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
              l[Qt] = t;
            } else or(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ft(t), l = !1;
          } else zt !== null && (eo(zt), zt = null), l = !0;
          if (!l) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ue.current & 1) !== 0 ? rt === 0 && (rt = 3) : ro())), t.updateQueue !== null && (t.flags |= 4), ft(t), null);
      case 4:
        return fr(), Hl(e, t), e === null && $r(t.stateNode.containerInfo), ft(t), null;
      case 10:
        return yl(t.type._context), ft(t), null;
      case 17:
        return yt(t.type) && Ii(), ft(t), null;
      case 19:
        if (Ie(Ue), l = t.memoizedState, l === null) return ft(t), null;
        if (r = (t.flags & 128) !== 0, a = l.rendering, a === null) if (r) Zr(l, !1);
        else {
          if (rt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (a = Qi(e), a !== null) {
              for (t.flags |= 128, Zr(l, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) l = n, e = r, l.flags &= 14680066, a = l.alternate, a === null ? (l.childLanes = 0, l.lanes = e, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = a.childLanes, l.lanes = a.lanes, l.child = a.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = a.memoizedProps, l.memoizedState = a.memoizedState, l.updateQueue = a.updateQueue, l.type = a.type, e = a.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Le(Ue, Ue.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          l.tail !== null && Ze() > mr && (t.flags |= 128, r = !0, Zr(l, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Qi(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Zr(l, !0), l.tail === null && l.tailMode === "hidden" && !a.alternate && !Oe) return ft(t), null;
          } else 2 * Ze() - l.renderingStartTime > mr && n !== 1073741824 && (t.flags |= 128, r = !0, Zr(l, !1), t.lanes = 4194304);
          l.isBackwards ? (a.sibling = t.child, t.child = a) : (n = l.last, n !== null ? n.sibling = a : t.child = a, l.last = a);
        }
        return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = Ze(), t.sibling = null, n = Ue.current, Le(Ue, r ? n & 1 | 2 : n & 1), t) : (ft(t), null);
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
  function kd(e, t) {
    switch (fl(t), t.tag) {
      case 1:
        return yt(t.type) && Ii(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return fr(), Ie(vt), Ie(ut), _l(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Sl(t), null;
      case 13:
        if (Ie(Ue), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          or();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ie(Ue), null;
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
  var ts = !1, dt = !1, wd = typeof WeakSet == "function" ? WeakSet : Set, G = null;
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
  var Du = !1;
  function xd(e, t) {
    if (nl = xi, e = va(), qs(e)) {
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
          var a = 0, h = -1, m = -1, E = 0, A = 0, F = e, P = null;
          t: for (; ; ) {
            for (var W; F !== n || s !== 0 && F.nodeType !== 3 || (h = a + s), F !== l || r !== 0 && F.nodeType !== 3 || (m = a + r), F.nodeType === 3 && (a += F.nodeValue.length), (W = F.firstChild) !== null; )
              P = F, F = W;
            for (; ; ) {
              if (F === e) break t;
              if (P === n && ++E === s && (h = a), P === l && ++A === r && (m = a), (W = F.nextSibling) !== null) break;
              F = P, P = F.parentNode;
            }
            F = W;
          }
          n = h === -1 || m === -1 ? null : { start: h, end: m };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (rl = { focusedElem: e, selectionRange: n }, xi = !1, G = t; G !== null; ) if (t = G, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, G = e;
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
              var X = q.memoizedProps, be = q.memoizedState, w = t.stateNode, v = w.getSnapshotBeforeUpdate(t.elementType === t.type ? X : Ot(t.type, X), be);
              w.__reactInternalSnapshotBeforeUpdate = v;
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
    return q = Du, Du = !1, q;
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
  function ns(e, t) {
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
  function Bu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Bu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Qt], delete t[Ur], delete t[ol], delete t[rd], delete t[id])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function $u(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Vu(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || $u(e.return)) return null;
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
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ai));
    else if (r !== 4 && (e = e.child, e !== null)) for (Ql(e, t, n), e = e.sibling; e !== null; ) Ql(e, t, n), e = e.sibling;
  }
  function Gl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Gl(e, t, n), e = e.sibling; e !== null; ) Gl(e, t, n), e = e.sibling;
  }
  var ot = null, Dt = !1;
  function xn(e, t, n) {
    for (n = n.child; n !== null; ) Uu(e, t, n), n = n.sibling;
  }
  function Uu(e, t, n) {
    if (Kt && typeof Kt.onCommitFiberUnmount == "function") try {
      Kt.onCommitFiberUnmount(mi, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        dt || hr(n, t);
      case 6:
        var r = ot, s = Dt;
        ot = null, xn(e, t, n), ot = r, Dt = s, ot !== null && (Dt ? (e = ot, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ot.removeChild(n.stateNode));
        break;
      case 18:
        ot !== null && (Dt ? (e = ot, n = n.stateNode, e.nodeType === 8 ? ll(e.parentNode, n) : e.nodeType === 1 && ll(e, n), Pr(e)) : ll(ot, n.stateNode));
        break;
      case 4:
        r = ot, s = Dt, ot = n.stateNode.containerInfo, Dt = !0, xn(e, t, n), ot = r, Dt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!dt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          s = r = r.next;
          do {
            var l = s, a = l.destroy;
            l = l.tag, a !== void 0 && ((l & 2) !== 0 || (l & 4) !== 0) && Wl(n, t, a), s = s.next;
          } while (s !== r);
        }
        xn(e, t, n);
        break;
      case 1:
        if (!dt && (hr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (h) {
          Ge(n, t, h);
        }
        xn(e, t, n);
        break;
      case 21:
        xn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (dt = (r = dt) || n.memoizedState !== null, xn(e, t, n), dt = r) : xn(e, t, n);
        break;
      default:
        xn(e, t, n);
    }
  }
  function Hu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new wd()), t.forEach(function(r) {
        var s = Rd.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(s, s));
      });
    }
  }
  function Bt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var s = n[r];
      try {
        var l = e, a = t, h = a;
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
        Uu(l, a, s), ot = null, Dt = !1;
        var m = s.alternate;
        m !== null && (m.return = null), s.return = null;
      } catch (E) {
        Ge(s, t, E);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Wu(t, e), t = t.sibling;
  }
  function Wu(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Bt(t, e), Yt(e), r & 4) {
          try {
            br(3, e, e.return), ns(3, e);
          } catch (X) {
            Ge(e, e.return, X);
          }
          try {
            br(5, e, e.return);
          } catch (X) {
            Ge(e, e.return, X);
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
            Ut(s, "");
          } catch (X) {
            Ge(e, e.return, X);
          }
        }
        if (r & 4 && (s = e.stateNode, s != null)) {
          var l = e.memoizedProps, a = n !== null ? n.memoizedProps : l, h = e.type, m = e.updateQueue;
          if (e.updateQueue = null, m !== null) try {
            h === "input" && l.type === "radio" && l.name != null && ge(s, l), ke(h, a);
            var E = ke(h, l);
            for (a = 0; a < m.length; a += 2) {
              var A = m[a], F = m[a + 1];
              A === "style" ? Jt(s, F) : A === "dangerouslySetInnerHTML" ? Xt(s, F) : A === "children" ? Ut(s, F) : K(s, A, F, E);
            }
            switch (h) {
              case "input":
                Te(s, l);
                break;
              case "textarea":
                je(s, l);
                break;
              case "select":
                var P = s._wrapperState.wasMultiple;
                s._wrapperState.wasMultiple = !!l.multiple;
                var W = l.value;
                W != null ? Xe(s, !!l.multiple, W, !1) : P !== !!l.multiple && (l.defaultValue != null ? Xe(
                  s,
                  !!l.multiple,
                  l.defaultValue,
                  !0
                ) : Xe(s, !!l.multiple, l.multiple ? [] : "", !1));
            }
            s[Ur] = l;
          } catch (X) {
            Ge(e, e.return, X);
          }
        }
        break;
      case 6:
        if (Bt(t, e), Yt(e), r & 4) {
          if (e.stateNode === null) throw Error(o(162));
          s = e.stateNode, l = e.memoizedProps;
          try {
            s.nodeValue = l;
          } catch (X) {
            Ge(e, e.return, X);
          }
        }
        break;
      case 3:
        if (Bt(t, e), Yt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Pr(t.containerInfo);
        } catch (X) {
          Ge(e, e.return, X);
        }
        break;
      case 4:
        Bt(t, e), Yt(e);
        break;
      case 13:
        Bt(t, e), Yt(e), s = e.child, s.flags & 8192 && (l = s.memoizedState !== null, s.stateNode.isHidden = l, !l || s.alternate !== null && s.alternate.memoizedState !== null || (Xl = Ze())), r & 4 && Hu(e);
        break;
      case 22:
        if (A = n !== null && n.memoizedState !== null, e.mode & 1 ? (dt = (E = dt) || A, Bt(t, e), dt = E) : Bt(t, e), Yt(e), r & 8192) {
          if (E = e.memoizedState !== null, (e.stateNode.isHidden = E) && !A && (e.mode & 1) !== 0) for (G = e, A = e.child; A !== null; ) {
            for (F = G = A; G !== null; ) {
              switch (P = G, W = P.child, P.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  br(4, P, P.return);
                  break;
                case 1:
                  hr(P, P.return);
                  var q = P.stateNode;
                  if (typeof q.componentWillUnmount == "function") {
                    r = P, n = P.return;
                    try {
                      t = r, q.props = t.memoizedProps, q.state = t.memoizedState, q.componentWillUnmount();
                    } catch (X) {
                      Ge(r, n, X);
                    }
                  }
                  break;
                case 5:
                  hr(P, P.return);
                  break;
                case 22:
                  if (P.memoizedState !== null) {
                    Gu(F);
                    continue;
                  }
              }
              W !== null ? (W.return = P, G = W) : Gu(F);
            }
            A = A.sibling;
          }
          e: for (A = null, F = e; ; ) {
            if (F.tag === 5) {
              if (A === null) {
                A = F;
                try {
                  s = F.stateNode, E ? (l = s.style, typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none") : (h = F.stateNode, m = F.memoizedProps.style, a = m != null && m.hasOwnProperty("display") ? m.display : null, h.style.display = oe("display", a));
                } catch (X) {
                  Ge(e, e.return, X);
                }
              }
            } else if (F.tag === 6) {
              if (A === null) try {
                F.stateNode.nodeValue = E ? "" : F.memoizedProps;
              } catch (X) {
                Ge(e, e.return, X);
              }
            } else if ((F.tag !== 22 && F.tag !== 23 || F.memoizedState === null || F === e) && F.child !== null) {
              F.child.return = F, F = F.child;
              continue;
            }
            if (F === e) break e;
            for (; F.sibling === null; ) {
              if (F.return === null || F.return === e) break e;
              A === F && (A = null), F = F.return;
            }
            A === F && (A = null), F.sibling.return = F.return, F = F.sibling;
          }
        }
        break;
      case 19:
        Bt(t, e), Yt(e), r & 4 && Hu(e);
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
            if ($u(n)) {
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
            r.flags & 32 && (Ut(s, ""), r.flags &= -33);
            var l = Vu(e);
            Gl(e, l, s);
            break;
          case 3:
          case 4:
            var a = r.stateNode.containerInfo, h = Vu(e);
            Ql(e, h, a);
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
  function Sd(e, t, n) {
    G = e, Ku(e);
  }
  function Ku(e, t, n) {
    for (var r = (e.mode & 1) !== 0; G !== null; ) {
      var s = G, l = s.child;
      if (s.tag === 22 && r) {
        var a = s.memoizedState !== null || ts;
        if (!a) {
          var h = s.alternate, m = h !== null && h.memoizedState !== null || dt;
          h = ts;
          var E = dt;
          if (ts = a, (dt = m) && !E) for (G = s; G !== null; ) a = G, m = a.child, a.tag === 22 && a.memoizedState !== null ? qu(s) : m !== null ? (m.return = a, G = m) : qu(s);
          for (; l !== null; ) G = l, Ku(l), l = l.sibling;
          G = s, ts = h, dt = E;
        }
        Qu(e);
      } else (s.subtreeFlags & 8772) !== 0 && l !== null ? (l.return = s, G = l) : Qu(e);
    }
  }
  function Qu(e) {
    for (; G !== null; ) {
      var t = G;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              dt || ns(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !dt) if (n === null) r.componentDidMount();
              else {
                var s = t.elementType === t.type ? n.memoizedProps : Ot(t.type, n.memoizedProps);
                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var l = t.updateQueue;
              l !== null && Ga(t, l, r);
              break;
            case 3:
              var a = t.updateQueue;
              if (a !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Ga(t, a, n);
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
                  var A = E.memoizedState;
                  if (A !== null) {
                    var F = A.dehydrated;
                    F !== null && Pr(F);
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
        } catch (P) {
          Ge(t, t.return, P);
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
  function Gu(e) {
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
  function qu(e) {
    for (; G !== null; ) {
      var t = G;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ns(4, t);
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
            var a = t.return;
            try {
              Kl(t);
            } catch (m) {
              Ge(t, a, m);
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
  var Ed = Math.ceil, rs = b.ReactCurrentDispatcher, ql = b.ReactCurrentOwner, Pt = b.ReactCurrentBatchConfig, Se = 0, st = null, tt = null, at = 0, Tt = 0, pr = vn(0), rt = 0, ei = null, On = 0, is = 0, Yl = 0, ti = null, kt = null, Xl = 0, mr = 1 / 0, on = null, ss = !1, Jl = null, Sn = null, ls = !1, En = null, os = 0, ni = 0, Zl = null, as = -1, us = 0;
  function mt() {
    return (Se & 6) !== 0 ? Ze() : as !== -1 ? as : as = Ze();
  }
  function _n(e) {
    return (e.mode & 1) === 0 ? 1 : (Se & 2) !== 0 && at !== 0 ? at & -at : ld.transition !== null ? (us === 0 && (us = Vo()), us) : (e = Ce, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Xo(e.type)), e);
  }
  function $t(e, t, n, r) {
    if (50 < ni) throw ni = 0, Zl = null, Error(o(185));
    jr(e, n, r), ((Se & 2) === 0 || e !== st) && (e === st && ((Se & 2) === 0 && (is |= n), rt === 4 && Tn(e, at)), wt(e, r), n === 1 && Se === 0 && (t.mode & 1) === 0 && (mr = Ze() + 500, Oi && gn()));
  }
  function wt(e, t) {
    var n = e.callbackNode;
    lf(e, t);
    var r = gi(e, e === st ? at : 0);
    if (r === 0) n !== null && Do(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Do(n), t === 1) e.tag === 0 ? sd(Xu.bind(null, e)) : Ia(Xu.bind(null, e)), td(function() {
        (Se & 6) === 0 && gn();
      }), n = null;
      else {
        switch (Uo(r)) {
          case 1:
            n = Ps;
            break;
          case 4:
            n = Bo;
            break;
          case 16:
            n = pi;
            break;
          case 536870912:
            n = $o;
            break;
          default:
            n = pi;
        }
        n = ic(n, Yu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Yu(e, t) {
    if (as = -1, us = 0, (Se & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (vr() && e.callbackNode !== n) return null;
    var r = gi(e, e === st ? at : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = cs(e, r);
    else {
      t = r;
      var s = Se;
      Se |= 2;
      var l = Zu();
      (st !== e || at !== t) && (on = null, mr = Ze() + 500, Bn(e, t));
      do
        try {
          jd();
          break;
        } catch (h) {
          Ju(e, h);
        }
      while (!0);
      vl(), rs.current = l, Se = s, tt !== null ? t = 0 : (st = null, at = 0, t = rt);
    }
    if (t !== 0) {
      if (t === 2 && (s = Ls(e), s !== 0 && (r = s, t = bl(e, s))), t === 1) throw n = ei, Bn(e, 0), Tn(e, r), wt(e, Ze()), n;
      if (t === 6) Tn(e, r);
      else {
        if (s = e.current.alternate, (r & 30) === 0 && !_d(s) && (t = cs(e, r), t === 2 && (l = Ls(e), l !== 0 && (r = l, t = bl(e, l))), t === 1)) throw n = ei, Bn(e, 0), Tn(e, r), wt(e, Ze()), n;
        switch (e.finishedWork = s, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            $n(e, kt, on);
            break;
          case 3:
            if (Tn(e, r), (r & 130023424) === r && (t = Xl + 500 - Ze(), 10 < t)) {
              if (gi(e, 0) !== 0) break;
              if (s = e.suspendedLanes, (s & r) !== r) {
                mt(), e.pingedLanes |= e.suspendedLanes & s;
                break;
              }
              e.timeoutHandle = sl($n.bind(null, e, kt, on), t);
              break;
            }
            $n(e, kt, on);
            break;
          case 4:
            if (Tn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, s = -1; 0 < r; ) {
              var a = 31 - Ft(r);
              l = 1 << a, a = t[a], a > s && (s = a), r &= ~l;
            }
            if (r = s, r = Ze() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ed(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = sl($n.bind(null, e, kt, on), r);
              break;
            }
            $n(e, kt, on);
            break;
          case 5:
            $n(e, kt, on);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return wt(e, Ze()), e.callbackNode === n ? Yu.bind(null, e) : null;
  }
  function bl(e, t) {
    var n = ti;
    return e.current.memoizedState.isDehydrated && (Bn(e, t).flags |= 256), e = cs(e, t), e !== 2 && (t = kt, kt = n, t !== null && eo(t)), e;
  }
  function eo(e) {
    kt === null ? kt = e : kt.push.apply(kt, e);
  }
  function _d(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var s = n[r], l = s.getSnapshot;
          s = s.value;
          try {
            if (!It(l(), s)) return !1;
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
  function Tn(e, t) {
    for (t &= ~Yl, t &= ~is, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Ft(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Xu(e) {
    if ((Se & 6) !== 0) throw Error(o(327));
    vr();
    var t = gi(e, 0);
    if ((t & 1) === 0) return wt(e, Ze()), null;
    var n = cs(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ls(e);
      r !== 0 && (t = r, n = bl(e, r));
    }
    if (n === 1) throw n = ei, Bn(e, 0), Tn(e, t), wt(e, Ze()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, $n(e, kt, on), wt(e, Ze()), null;
  }
  function to(e, t) {
    var n = Se;
    Se |= 1;
    try {
      return e(t);
    } finally {
      Se = n, Se === 0 && (mr = Ze() + 500, Oi && gn());
    }
  }
  function Dn(e) {
    En !== null && En.tag === 0 && (Se & 6) === 0 && vr();
    var t = Se;
    Se |= 1;
    var n = Pt.transition, r = Ce;
    try {
      if (Pt.transition = null, Ce = 1, e) return e();
    } finally {
      Ce = r, Pt.transition = n, Se = t, (Se & 6) === 0 && gn();
    }
  }
  function no() {
    Tt = pr.current, Ie(pr);
  }
  function Bn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, ed(n)), tt !== null) for (n = tt.return; n !== null; ) {
      var r = n;
      switch (fl(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Ii();
          break;
        case 3:
          fr(), Ie(vt), Ie(ut), _l();
          break;
        case 5:
          Sl(r);
          break;
        case 4:
          fr();
          break;
        case 13:
          Ie(Ue);
          break;
        case 19:
          Ie(Ue);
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
    if (st = e, tt = e = jn(e.current, null), at = Tt = t, rt = 0, ei = null, Yl = is = On = 0, kt = ti = null, Fn !== null) {
      for (t = 0; t < Fn.length; t++) if (n = Fn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var s = r.next, l = n.pending;
        if (l !== null) {
          var a = l.next;
          l.next = s, r.next = a;
        }
        n.pending = r;
      }
      Fn = null;
    }
    return e;
  }
  function Ju(e, t) {
    do {
      var n = tt;
      try {
        if (vl(), Gi.current = Ji, qi) {
          for (var r = He.memoizedState; r !== null; ) {
            var s = r.queue;
            s !== null && (s.pending = null), r = r.next;
          }
          qi = !1;
        }
        if (zn = 0, it = nt = He = null, qr = !1, Yr = 0, ql.current = null, n === null || n.return === null) {
          rt = 1, ei = t, tt = null;
          break;
        }
        e: {
          var l = e, a = n.return, h = n, m = t;
          if (t = at, h.flags |= 32768, m !== null && typeof m == "object" && typeof m.then == "function") {
            var E = m, A = h, F = A.tag;
            if ((A.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var P = A.alternate;
              P ? (A.updateQueue = P.updateQueue, A.memoizedState = P.memoizedState, A.lanes = P.lanes) : (A.updateQueue = null, A.memoizedState = null);
            }
            var W = Su(a);
            if (W !== null) {
              W.flags &= -257, Eu(W, a, h, l, t), W.mode & 1 && xu(l, E, t), t = W, m = E;
              var q = t.updateQueue;
              if (q === null) {
                var X = /* @__PURE__ */ new Set();
                X.add(m), t.updateQueue = X;
              } else q.add(m);
              break e;
            } else {
              if ((t & 1) === 0) {
                xu(l, E, t), ro();
                break e;
              }
              m = Error(o(426));
            }
          } else if (Oe && h.mode & 1) {
            var be = Su(a);
            if (be !== null) {
              (be.flags & 65536) === 0 && (be.flags |= 256), Eu(be, a, h, l, t), pl(dr(m, h));
              break e;
            }
          }
          l = m = dr(m, h), rt !== 4 && (rt = 2), ti === null ? ti = [l] : ti.push(l), l = a;
          do {
            switch (l.tag) {
              case 3:
                l.flags |= 65536, t &= -t, l.lanes |= t;
                var w = ku(l, m, t);
                Qa(l, w);
                break e;
              case 1:
                h = m;
                var v = l.type, x = l.stateNode;
                if ((l.flags & 128) === 0 && (typeof v.getDerivedStateFromError == "function" || x !== null && typeof x.componentDidCatch == "function" && (Sn === null || !Sn.has(x)))) {
                  l.flags |= 65536, t &= -t, l.lanes |= t;
                  var B = wu(l, h, t);
                  Qa(l, B);
                  break e;
                }
            }
            l = l.return;
          } while (l !== null);
        }
        ec(n);
      } catch (Z) {
        t = Z, tt === n && n !== null && (tt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Zu() {
    var e = rs.current;
    return rs.current = Ji, e === null ? Ji : e;
  }
  function ro() {
    (rt === 0 || rt === 3 || rt === 2) && (rt = 4), st === null || (On & 268435455) === 0 && (is & 268435455) === 0 || Tn(st, at);
  }
  function cs(e, t) {
    var n = Se;
    Se |= 2;
    var r = Zu();
    (st !== e || at !== t) && (on = null, Bn(e, t));
    do
      try {
        Td();
        break;
      } catch (s) {
        Ju(e, s);
      }
    while (!0);
    if (vl(), Se = n, rs.current = r, tt !== null) throw Error(o(261));
    return st = null, at = 0, rt;
  }
  function Td() {
    for (; tt !== null; ) bu(tt);
  }
  function jd() {
    for (; tt !== null && !Xc(); ) bu(tt);
  }
  function bu(e) {
    var t = rc(e.alternate, e, Tt);
    e.memoizedProps = e.pendingProps, t === null ? ec(e) : tt = t, ql.current = null;
  }
  function ec(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = gd(n, t, Tt), n !== null) {
          tt = n;
          return;
        }
      } else {
        if (n = kd(n, t), n !== null) {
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
  function $n(e, t, n) {
    var r = Ce, s = Pt.transition;
    try {
      Pt.transition = null, Ce = 1, Cd(e, t, n, r);
    } finally {
      Pt.transition = s, Ce = r;
    }
    return null;
  }
  function Cd(e, t, n, r) {
    do
      vr();
    while (En !== null);
    if ((Se & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var l = n.lanes | n.childLanes;
    if (of(e, l), e === st && (tt = st = null, at = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ls || (ls = !0, ic(pi, function() {
      return vr(), null;
    })), l = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || l) {
      l = Pt.transition, Pt.transition = null;
      var a = Ce;
      Ce = 1;
      var h = Se;
      Se |= 4, ql.current = null, xd(e, n), Wu(n, e), Gf(rl), xi = !!nl, rl = nl = null, e.current = n, Sd(n), Jc(), Se = h, Ce = a, Pt.transition = l;
    } else e.current = n;
    if (ls && (ls = !1, En = e, os = s), l = e.pendingLanes, l === 0 && (Sn = null), ef(n.stateNode), wt(e, Ze()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) s = t[n], r(s.value, { componentStack: s.stack, digest: s.digest });
    if (ss) throw ss = !1, e = Jl, Jl = null, e;
    return (os & 1) !== 0 && e.tag !== 0 && vr(), l = e.pendingLanes, (l & 1) !== 0 ? e === Zl ? ni++ : (ni = 0, Zl = e) : ni = 0, gn(), null;
  }
  function vr() {
    if (En !== null) {
      var e = Uo(os), t = Pt.transition, n = Ce;
      try {
        if (Pt.transition = null, Ce = 16 > e ? 16 : e, En === null) var r = !1;
        else {
          if (e = En, En = null, os = 0, (Se & 6) !== 0) throw Error(o(331));
          var s = Se;
          for (Se |= 4, G = e.current; G !== null; ) {
            var l = G, a = l.child;
            if ((G.flags & 16) !== 0) {
              var h = l.deletions;
              if (h !== null) {
                for (var m = 0; m < h.length; m++) {
                  var E = h[m];
                  for (G = E; G !== null; ) {
                    var A = G;
                    switch (A.tag) {
                      case 0:
                      case 11:
                      case 15:
                        br(8, A, l);
                    }
                    var F = A.child;
                    if (F !== null) F.return = A, G = F;
                    else for (; G !== null; ) {
                      A = G;
                      var P = A.sibling, W = A.return;
                      if (Bu(A), A === E) {
                        G = null;
                        break;
                      }
                      if (P !== null) {
                        P.return = W, G = P;
                        break;
                      }
                      G = W;
                    }
                  }
                }
                var q = l.alternate;
                if (q !== null) {
                  var X = q.child;
                  if (X !== null) {
                    q.child = null;
                    do {
                      var be = X.sibling;
                      X.sibling = null, X = be;
                    } while (X !== null);
                  }
                }
                G = l;
              }
            }
            if ((l.subtreeFlags & 2064) !== 0 && a !== null) a.return = l, G = a;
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
          var v = e.current;
          for (G = v; G !== null; ) {
            a = G;
            var x = a.child;
            if ((a.subtreeFlags & 2064) !== 0 && x !== null) x.return = a, G = x;
            else e: for (a = v; G !== null; ) {
              if (h = G, (h.flags & 2048) !== 0) try {
                switch (h.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ns(9, h);
                }
              } catch (Z) {
                Ge(h, h.return, Z);
              }
              if (h === a) {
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
          if (Se = s, gn(), Kt && typeof Kt.onPostCommitFiberRoot == "function") try {
            Kt.onPostCommitFiberRoot(mi, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Ce = n, Pt.transition = t;
      }
    }
    return !1;
  }
  function tc(e, t, n) {
    t = dr(n, t), t = ku(e, t, 1), e = wn(e, t, 1), t = mt(), e !== null && (jr(e, 1, t), wt(e, t));
  }
  function Ge(e, t, n) {
    if (e.tag === 3) tc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        tc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Sn === null || !Sn.has(r))) {
          e = dr(n, e), e = wu(t, e, 1), t = wn(t, e, 1), e = mt(), t !== null && (jr(t, 1, e), wt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Nd(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = mt(), e.pingedLanes |= e.suspendedLanes & n, st === e && (at & n) === n && (rt === 4 || rt === 3 && (at & 130023424) === at && 500 > Ze() - Xl ? Bn(e, 0) : Yl |= n), wt(e, t);
  }
  function nc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = yi, yi <<= 1, (yi & 130023424) === 0 && (yi = 4194304)));
    var n = mt();
    e = rn(e, t), e !== null && (jr(e, t, n), wt(e, n));
  }
  function Md(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), nc(e, n);
  }
  function Rd(e, t) {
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
    r !== null && r.delete(t), nc(e, n);
  }
  var rc;
  rc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || vt.current) gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return gt = !1, yd(e, t, n);
      gt = (e.flags & 131072) !== 0;
    }
    else gt = !1, Oe && (t.flags & 1048576) !== 0 && za(t, Bi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        es(e, t), e = t.pendingProps;
        var s = ir(t, ut.current);
        cr(t, n), s = Cl(null, t, r, e, s, n);
        var l = Nl();
        return t.flags |= 1, typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, yt(r) ? (l = !0, zi(t)) : l = !1, t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, wl(t), s.updater = Zi, t.stateNode = s, s._reactInternals = t, Fl(t, r, e, n), t = Dl(null, t, r, !0, l, n)) : (t.tag = 0, Oe && l && cl(t), pt(null, t, s, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (es(e, t), e = t.pendingProps, s = r._init, r = s(r._payload), t.type = r, s = t.tag = Ld(r), e = Ot(r, e), s) {
            case 0:
              t = Ol(null, t, r, e, n);
              break e;
            case 1:
              t = Mu(null, t, r, e, n);
              break e;
            case 11:
              t = _u(null, t, r, e, n);
              break e;
            case 14:
              t = Tu(null, t, r, Ot(r.type, e), n);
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
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), Mu(e, t, r, s, n);
      case 3:
        e: {
          if (Ru(t), e === null) throw Error(o(387));
          r = t.pendingProps, l = t.memoizedState, s = l.element, Ka(e, t), Ki(t, r, null, n);
          var a = t.memoizedState;
          if (r = a.element, l.isDehydrated) if (l = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = l, t.memoizedState = l, t.flags & 256) {
            s = dr(Error(o(423)), t), t = Pu(e, t, r, n, s);
            break e;
          } else if (r !== s) {
            s = dr(Error(o(424)), t), t = Pu(e, t, r, n, s);
            break e;
          } else for (_t = mn(t.stateNode.containerInfo.firstChild), Et = t, Oe = !0, zt = null, n = Ha(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return qa(t), e === null && hl(t), r = t.type, s = t.pendingProps, l = e !== null ? e.memoizedProps : null, a = s.children, il(r, s) ? a = null : l !== null && il(r, l) && (t.flags |= 32), Nu(e, t), pt(e, t, a, n), t.child;
      case 6:
        return e === null && hl(t), null;
      case 13:
        return Lu(e, t, n);
      case 4:
        return xl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ar(t, null, r, n) : pt(e, t, r, n), t.child;
      case 11:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), _u(e, t, r, s, n);
      case 7:
        return pt(e, t, t.pendingProps, n), t.child;
      case 8:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, s = t.pendingProps, l = t.memoizedProps, a = s.value, Le(Ui, r._currentValue), r._currentValue = a, l !== null) if (It(l.value, a)) {
            if (l.children === s.children && !vt.current) {
              t = ln(e, t, n);
              break e;
            }
          } else for (l = t.child, l !== null && (l.return = t); l !== null; ) {
            var h = l.dependencies;
            if (h !== null) {
              a = l.child;
              for (var m = h.firstContext; m !== null; ) {
                if (m.context === r) {
                  if (l.tag === 1) {
                    m = sn(-1, n & -n), m.tag = 2;
                    var E = l.updateQueue;
                    if (E !== null) {
                      E = E.shared;
                      var A = E.pending;
                      A === null ? m.next = m : (m.next = A.next, A.next = m), E.pending = m;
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
            } else if (l.tag === 10) a = l.type === t.type ? null : l.child;
            else if (l.tag === 18) {
              if (a = l.return, a === null) throw Error(o(341));
              a.lanes |= n, h = a.alternate, h !== null && (h.lanes |= n), gl(a, n, t), a = l.sibling;
            } else a = l.child;
            if (a !== null) a.return = l;
            else for (a = l; a !== null; ) {
              if (a === t) {
                a = null;
                break;
              }
              if (l = a.sibling, l !== null) {
                l.return = a.return, a = l;
                break;
              }
              a = a.return;
            }
            l = a;
          }
          pt(e, t, s.children, n), t = t.child;
        }
        return t;
      case 9:
        return s = t.type, r = t.pendingProps.children, cr(t, n), s = Mt(s), r = r(s), t.flags |= 1, pt(e, t, r, n), t.child;
      case 14:
        return r = t.type, s = Ot(r, t.pendingProps), s = Ot(r.type, s), Tu(e, t, r, s, n);
      case 15:
        return ju(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), es(e, t), t.tag = 1, yt(r) ? (e = !0, zi(t)) : e = !1, cr(t, n), yu(t, r, s), Fl(t, r, s, n), Dl(null, t, r, !0, e, n);
      case 19:
        return Fu(e, t, n);
      case 22:
        return Cu(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function ic(e, t) {
    return Oo(e, t);
  }
  function Pd(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Lt(e, t, n, r) {
    return new Pd(e, t, n, r);
  }
  function io(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ld(e) {
    if (typeof e == "function") return io(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === De) return 11;
      if (e === Ke) return 14;
    }
    return 2;
  }
  function jn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Lt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function fs(e, t, n, r, s, l) {
    var a = 2;
    if (r = e, typeof e == "function") io(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else e: switch (e) {
      case re:
        return Vn(n.children, s, l, t);
      case he:
        a = 8, s |= 8;
        break;
      case Ne:
        return e = Lt(12, n, t, s | 2), e.elementType = Ne, e.lanes = l, e;
      case Re:
        return e = Lt(13, n, t, s), e.elementType = Re, e.lanes = l, e;
      case Be:
        return e = Lt(19, n, t, s), e.elementType = Be, e.lanes = l, e;
      case Ee:
        return ds(n, s, l, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case xe:
            a = 10;
            break e;
          case We:
            a = 9;
            break e;
          case De:
            a = 11;
            break e;
          case Ke:
            a = 14;
            break e;
          case Pe:
            a = 16, r = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = Lt(a, n, t, s), t.elementType = e, t.type = r, t.lanes = l, t;
  }
  function Vn(e, t, n, r) {
    return e = Lt(7, e, r, t), e.lanes = n, e;
  }
  function ds(e, t, n, r) {
    return e = Lt(22, e, r, t), e.elementType = Ee, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function so(e, t, n) {
    return e = Lt(6, e, null, t), e.lanes = n, e;
  }
  function lo(e, t, n) {
    return t = Lt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Ad(e, t, n, r, s) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = As(0), this.expirationTimes = As(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = As(0), this.identifierPrefix = r, this.onRecoverableError = s, this.mutableSourceEagerHydrationData = null;
  }
  function oo(e, t, n, r, s, l, a, h, m) {
    return e = new Ad(e, t, n, h, m), t === 1 ? (t = 1, l === !0 && (t |= 8)) : t = 0, l = Lt(3, null, null, t), e.current = l, l.stateNode = e, l.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, wl(l), e;
  }
  function Fd(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: H, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function sc(e) {
    if (!e) return yn;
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
      if (yt(n)) return Aa(e, n, t);
    }
    return t;
  }
  function lc(e, t, n, r, s, l, a, h, m) {
    return e = oo(n, r, !0, e, s, l, a, h, m), e.context = sc(null), n = e.current, r = mt(), s = _n(n), l = sn(r, s), l.callback = t ?? null, wn(n, l, s), e.current.lanes = s, jr(e, s, r), wt(e, r), e;
  }
  function hs(e, t, n, r) {
    var s = t.current, l = mt(), a = _n(s);
    return n = sc(n), t.context === null ? t.context = n : t.pendingContext = n, t = sn(l, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = wn(s, t, a), e !== null && ($t(e, s, a, l), Wi(e, s, a)), a;
  }
  function ps(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function oc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ao(e, t) {
    oc(e, t), (e = e.alternate) && oc(e, t);
  }
  function Id() {
    return null;
  }
  var ac = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function uo(e) {
    this._internalRoot = e;
  }
  ms.prototype.render = uo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    hs(e, t, null, null);
  }, ms.prototype.unmount = uo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Dn(function() {
        hs(null, e, null, null);
      }), t[bt] = null;
    }
  };
  function ms(e) {
    this._internalRoot = e;
  }
  ms.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ko();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < dn.length && t !== 0 && t < dn[n].priority; n++) ;
      dn.splice(n, 0, e), n === 0 && qo(e);
    }
  };
  function co(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function vs(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function uc() {
  }
  function zd(e, t, n, r, s) {
    if (s) {
      if (typeof r == "function") {
        var l = r;
        r = function() {
          var E = ps(a);
          l.call(E);
        };
      }
      var a = lc(t, r, e, 0, null, !1, !1, "", uc);
      return e._reactRootContainer = a, e[bt] = a.current, $r(e.nodeType === 8 ? e.parentNode : e), Dn(), a;
    }
    for (; s = e.lastChild; ) e.removeChild(s);
    if (typeof r == "function") {
      var h = r;
      r = function() {
        var E = ps(m);
        h.call(E);
      };
    }
    var m = oo(e, 0, !1, null, null, !1, !1, "", uc);
    return e._reactRootContainer = m, e[bt] = m.current, $r(e.nodeType === 8 ? e.parentNode : e), Dn(function() {
      hs(t, m, n, r);
    }), m;
  }
  function ys(e, t, n, r, s) {
    var l = n._reactRootContainer;
    if (l) {
      var a = l;
      if (typeof s == "function") {
        var h = s;
        s = function() {
          var m = ps(a);
          h.call(m);
        };
      }
      hs(t, a, e, s);
    } else a = zd(n, t, e, s, r);
    return ps(a);
  }
  Ho = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Tr(t.pendingLanes);
          n !== 0 && (Fs(t, n | 1), wt(t, Ze()), (Se & 6) === 0 && (mr = Ze() + 500, gn()));
        }
        break;
      case 13:
        Dn(function() {
          var r = rn(e, 1);
          if (r !== null) {
            var s = mt();
            $t(r, e, 1, s);
          }
        }), ao(e, 1);
    }
  }, Is = function(e) {
    if (e.tag === 13) {
      var t = rn(e, 134217728);
      if (t !== null) {
        var n = mt();
        $t(t, e, 134217728, n);
      }
      ao(e, 134217728);
    }
  }, Wo = function(e) {
    if (e.tag === 13) {
      var t = _n(e), n = rn(e, t);
      if (n !== null) {
        var r = mt();
        $t(n, e, t, r);
      }
      ao(e, t);
    }
  }, Ko = function() {
    return Ce;
  }, Qo = function(e, t) {
    var n = Ce;
    try {
      return Ce = e, t();
    } finally {
      Ce = n;
    }
  }, Zt = function(e, t, n) {
    switch (t) {
      case "input":
        if (Te(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var s = Fi(r);
              if (!s) throw Error(o(90));
              te(r), Te(r, s);
            }
          }
        }
        break;
      case "textarea":
        je(e, n);
        break;
      case "select":
        t = n.value, t != null && Xe(e, !!n.multiple, t, !1);
    }
  }, Ro = to, Po = Dn;
  var Od = { usingClientEntryPoint: !1, Events: [Hr, nr, Fi, Gn, qn, to] }, ri = { findFiberByHostInstance: Rn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Dd = { bundleType: ri.bundleType, version: ri.version, rendererPackageName: ri.rendererPackageName, rendererConfig: ri.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: b.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Io(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ri.findFiberByHostInstance || Id, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var gs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!gs.isDisabled && gs.supportsFiber) try {
      mi = gs.inject(Dd), Kt = gs;
    } catch {
    }
  }
  return xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Od, xt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!co(t)) throw Error(o(200));
    return Fd(e, t, null, n);
  }, xt.createRoot = function(e, t) {
    if (!co(e)) throw Error(o(299));
    var n = !1, r = "", s = ac;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = oo(e, 1, !1, null, null, n, !1, r, s), e[bt] = t.current, $r(e.nodeType === 8 ? e.parentNode : e), new uo(t);
  }, xt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Io(t), e = e === null ? null : e.stateNode, e;
  }, xt.flushSync = function(e) {
    return Dn(e);
  }, xt.hydrate = function(e, t, n) {
    if (!vs(t)) throw Error(o(200));
    return ys(null, e, t, !0, n);
  }, xt.hydrateRoot = function(e, t, n) {
    if (!co(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, s = !1, l = "", a = ac;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = lc(t, null, e, 1, n ?? null, s, !1, l, a), e[bt] = t.current, $r(e), r) for (e = 0; e < r.length; e++) n = r[e], s = n._getVersion, s = s(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(
      n,
      s
    );
    return new ms(t);
  }, xt.render = function(e, t, n) {
    if (!vs(t)) throw Error(o(200));
    return ys(null, e, t, !1, n);
  }, xt.unmountComponentAtNode = function(e) {
    if (!vs(e)) throw Error(o(40));
    return e._reactRootContainer ? (Dn(function() {
      ys(null, null, e, !1, function() {
        e._reactRootContainer = null, e[bt] = null;
      });
    }), !0) : !1;
  }, xt.unstable_batchedUpdates = to, xt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!vs(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return ys(e, t, n, !1, r);
  }, xt.version = "18.3.1-next-f1338f8080-20240426", xt;
}
var yc;
function Gd() {
  if (yc) return po.exports;
  yc = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (i) {
        console.error(i);
      }
  }
  return u(), po.exports = Qd(), po.exports;
}
var gc;
function qd() {
  if (gc) return ks;
  gc = 1;
  var u = Gd();
  return ks.createRoot = u.createRoot, ks.hydrateRoot = u.hydrateRoot, ks;
}
var Yd = qd();
const Xd = (() => {
  const u = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], c = [64, 59, 55, 50, 45, 40], f = c.at(-1), d = { pentatonic: 15, "3nps": 17 }, g = 7, k = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], S = ["e", "B", "G", "D", "A", "E"], T = ["ohut e", "B", "G", "D", "A", "paksu E"], j = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], _ = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], R = {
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
  }, M = 26, N = 72, L = 30, I = 54, Y = 34, O = 11, K = (M + N) / 2, b = L + (c.length - 1) * Y + 30, Q = (D) => N + D * I, H = (D) => D === 0 ? K : Q(D) - I / 2, re = (D) => L + D * Y;
  function he(D, V, z) {
    const J = i.indexOf(u[D][0]) + Number(z.slice(-1)) - 1, ce = J % i.length, te = o[ce] + 12 * Math.floor(J / i.length), ie = D + V - te;
    return i[ce] + (ie < 0 ? "♭" : "♯").repeat(Math.abs(ie));
  }
  function Ne(D) {
    return [...D.base, ...D.add].sort((V, z) => V[0] - z[0]);
  }
  function xe(D, V, z) {
    const J = V + (z ? 1 : 0), ce = k[J % k.length], te = Math.min(...ce.map(([Te]) => Te)), ie = Math.max(...ce.map(([, Te]) => Te));
    let ge = (D - f % 12 + 12) % 12 - (z ? 8 : 5) + 12 * Math.floor(J / k.length);
    return te + ge < 0 && (ge += 12), ie + ge > d.pentatonic && (ge -= 12), {
      strings: ce.map((Te) => Te.map((Qe) => Qe + ge)),
      start: te + ge,
      end: ie + ge
    };
  }
  function We(D, V, z) {
    const J = z[V], ce = (D + J - f % 12 + 12) % 12, te = f + ce - J, ie = c.map((ne, ve) => {
      const ge = V + (c.length - 1 - ve) * 3;
      return [ge, ge + 1, ge + 2].map((Te) => {
        const Qe = Math.floor(Te / z.length), ze = z[Te % z.length];
        return te + ze + 12 * Qe - ne;
      });
    });
    return {
      strings: ie,
      start: Math.min(...ie.map((ne) => ne[0])),
      end: Math.max(...ie.map((ne) => ne.at(-1)))
    };
  }
  function De(D, V) {
    const z = [], J = Math.ceil(-D.end / 12) * 12;
    for (let te = J; D.start + te <= V; te += 12) {
      const ie = D.strings.map((ve) => ve.map((ge) => ge + te).filter((ge) => ge >= 0 && ge <= V)), ne = ie.flat();
      z.push({
        strings: ie,
        start: Math.min(...ne),
        end: Math.max(...ne),
        partial: D.start + te < 0 || D.end + te > V
      });
    }
    const ce = z.filter((te) => !te.partial);
    return ce.length ? ce : z;
  }
  function Re(D) {
    return Ne(D).length === g;
  }
  function Be(D, V, z) {
    const J = Re(V);
    D.querySelector('[value="3nps"]').disabled = !J, D.value = J ? z ?? "3nps" : "pentatonic";
  }
  function Ke(D, V, z, J, ce) {
    const te = Ne(V).map(([ie]) => ie);
    return J.map((ie) => {
      const ne = ie - 1, ve = z === "3nps" ? We(D, ne, te) : xe(D, ne, V.base === _), ge = ce === void 0 ? [ve] : De(ve, ce);
      return { number: ie, positions: ge };
    });
  }
  function Pe(D, V) {
    const z = D.getBoundingClientRect(), J = D.querySelectorAll(V);
    let ce = 1 / 0;
    J.forEach((te) => {
      const ie = te.getBoundingClientRect();
      let ne = 0;
      ie.left < z.left ? ne = ie.left - z.left - 8 : ie.right > z.right && (ne = ie.right - z.right + 8), Math.abs(ne) < Math.abs(ce) && (ce = ne);
    }), Number.isFinite(ce) && (D.scrollLeft += ce);
  }
  function Ee(D, V = !1) {
    const z = D === "3nps" ? g : k.length;
    return Array.from({ length: z }, (J, ce) => {
      const te = ce + 1;
      return '<label class="box-toggle" data-box="' + te + '"><input type="checkbox" value="' + te + '"' + (V && ce === 0 ? " checked" : "") + "> Boksi " + te + "</label>";
    }).join("");
  }
  function $(D, V) {
    const z = Ne(V), J = new Map(z.map(([te, ie]) => [te, he(D, te, ie)])), ce = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return z.flatMap(([te, ie]) => ce.flatMap(({ suffix: ne, base: ve }) => {
      const ge = ve.map(([Te]) => J.get((te + Te) % 12));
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
  function ee(D, V) {
    const z = D.base.map(([te]) => (D.root + te) % 12), J = c.map((te) => {
      const ie = [];
      for (let ne = 0; ne <= V; ne++) {
        const ve = (te + ne) % 12;
        z.includes(ve) && ie.push({ fret: ne, pitch: ve });
      }
      return ie;
    }), ce = [];
    for (let te = 0; te <= J.length - 3; te++)
      for (const ie of J[te])
        for (const ne of J[te + 1])
          if (ie.pitch !== ne.pitch)
            for (const ve of J[te + 2]) {
              if (ve.pitch === ie.pitch || ve.pitch === ne.pitch) continue;
              const ge = [ie.fret, ne.fret, ve.fret], Te = Math.min(...ge), Qe = Math.max(...ge);
              if (Qe - Te > 3) continue;
              const ze = Array(c.length).fill(null);
              ze.splice(te, 3, ...ge), ce.push({ strings: ze, low: Te, high: Qe });
            }
    return ce.sort((te, ie) => te.high - ie.high || te.low - ie.low);
  }
  const U = {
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
  }, y = [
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
  function C(D, V) {
    const z = U[D + ":" + V];
    if (z) return { frets: z, barre: null };
    let J = null;
    return y.forEach(({ string: ce, openPC: te, shapes: ie }) => {
      const ne = ie[V];
      if (!ne) return;
      let ve = (D - te + 12) % 12;
      if (ve + Math.min(...ne.filter((Qe) => Qe !== null)) < 0 && (ve += 12), J && J.fret <= ve) return;
      const ge = ne.map((Qe) => Qe === null ? null : ve + Qe), Te = ve > 0 && ne.at(-1) === 0 ? { fret: ve, from: ce, to: ne.length - 1 } : null;
      J = { fret: ve, frets: ge, barre: Te };
    }), J && { frets: J.frets, barre: J.barre };
  }
  function ue(D, { frets: V, barre: z }, J) {
    const ge = [...c].reverse(), Te = V.filter((je) => je > 0), ze = !Te.length || Math.max(...Te) <= 4 && (V.includes(0) || Math.min(...Te) === 1) ? 1 : Math.min(...Te), $e = (je) => 24 + je * 14, Xe = (je) => 30 + (je - ze) * 18 + 18 / 2, jt = 102;
    let Ve = '<svg class="chord-svg" viewBox="0 0 108 ' + (jt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + J + "-ote paksusta kielestä ohueen: " + V.map((je) => je ?? "x").join(" ") + '">';
    for (let je = 0; je <= 4; je++)
      Ve += '<line class="' + (je === 0 && ze === 1 ? "nut" : "fret") + '" x1="' + $e(0) + '" y1="' + (30 + je * 18) + '" x2="' + $e(5) + '" y2="' + (30 + je * 18) + '"/>';
    return V.forEach((je, Je) => {
      Ve += '<line class="string" x1="' + $e(Je) + '" y1="30" x2="' + $e(Je) + '" y2="' + jt + '"/>';
    }), ze > 1 && (Ve += '<text class="fret-label" x="15" y="' + (Xe(ze) + 4) + '">' + ze + "</text>"), z && (Ve += '<rect class="barre" x="' + ($e(z.from) - 6.5) + '" y="' + (Xe(z.fret) - 6.5) + '" width="' + ((z.to - z.from) * 14 + 13) + '" height="13" rx="6.5"/>'), V.forEach((je, Je) => {
      if (je === null) {
        Ve += '<text class="marker" x="' + $e(Je) + '" y="22">×</text>';
        return;
      }
      const Vt = (ge[Je] + je) % 12 === D;
      if (je === 0) {
        Ve += '<circle class="open' + (Vt ? " root-open" : "") + '" cx="' + $e(Je) + '" cy="18" r="4.5"/>';
        return;
      }
      z && je === z.fret && Je >= z.from && Je <= z.to && !Vt || (Ve += '<circle class="' + (Vt ? "root" : "tone") + '" cx="' + $e(Je) + '" cy="' + Xe(je) + '" r="6.5"/>');
    }), Ve + "</svg>";
  }
  function de(D, V) {
    const z = new URLSearchParams(location.search), J = u.indexOf(z.get("toonikka")), ce = z.get("asteikko");
    return {
      rootPC: J === -1 ? D : J,
      scaleId: Object.hasOwn(R, ce) ? ce : V
    };
  }
  function pe(D, V, z) {
    return D + "?" + new URLSearchParams({ toonikka: u[V], asteikko: z });
  }
  function me(D, V, z, {
    boxes: J = [],
    onlyBoxNotes: ce = !1,
    automatic: te = !0,
    focusDegree: ie = "",
    grip: ne = null,
    barre: ve = null,
    label: ge = u[D] + " " + V.name,
    notes: Te = null,
    targets: Qe = !1,
    muteFret: ze = null
  } = {}) {
    const $e = Q(z), Xe = $e + 48, jt = Xe + 28, Ve = L - 14, je = re(c.length - 1) + 14, Je = je - Ve, Vt = te ? 680 : Math.ceil(jt * 0.64), Nn = J.flatMap((ae) => ae.positions), At = {};
    V.base.forEach(([ae, ye]) => At[(D + ae) % 12] = { deg: ye, added: !1 }), V.add.forEach(([ae, ye]) => At[(D + ae) % 12] = { deg: ye, added: !0 });
    const Xt = c.map((ae, ye) => !!ne && ne[ye] === null), Ut = !!ne && ze !== null, Ht = T.filter((ae, ye) => Xt[ye]).reverse(), xr = ge + ". " + z + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Ht.length ? " Soittamatta jäävät kielet: " + Ht.join(", ") + "." : "");
    let oe = '<svg viewBox="0 0 ' + jt + " " + b + '" style="min-width:' + Vt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Qe ? "group" : "img") + '" aria-label="' + xr + '">';
    oe += '<rect x="' + M + '" y="' + Ve + '" width="' + (N - M) + '" height="' + Je + '" rx="6" fill="#2a2338"/>', oe += '<rect x="' + N + '" y="' + Ve + '" width="' + ($e - N) + '" height="' + Je + '" fill="#231a12"/>', oe += '<rect x="' + $e + '" y="' + Ve + '" width="' + (jt - $e - 4) + '" height="' + Je + '" rx="8" fill="#32251e"/>';
    for (let ae = 1; ae <= z; ae++)
      oe += '<line x1="' + Q(ae) + '" y1="' + Ve + '" x2="' + Q(ae) + '" y2="' + je + '" stroke="#6f5b47" stroke-width="2"/>';
    oe += '<rect x="' + (N - 3) + '" y="' + Ve + '" width="6" height="' + Je + '" rx="2" fill="#d8cbb6"/>', oe += '<rect x="' + (Xe - 11) + '" y="' + (Ve + 3) + '" width="22" height="' + (Je - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', oe += '<rect x="' + (Xe - 4) + '" y="' + (Ve + 7) + '" width="3" height="' + (Je - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const Jt = (Ve + je) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((ae) => ae <= z).forEach((ae) => oe += '<circle cx="' + H(ae) + '" cy="' + Jt + '" r="5.5" fill="#7a6550"/>');
    for (let ae = 12; ae <= z; ae += 12)
      oe += '<circle cx="' + H(ae) + '" cy="' + (Jt - Y) + '" r="5.5" fill="#7a6550"/>', oe += '<circle cx="' + H(ae) + '" cy="' + (Jt + Y) + '" r="5.5" fill="#7a6550"/>';
    oe += '<text x="' + K + '" y="' + (b - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', oe += '<text x="' + N + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', oe += '<text x="' + Xe + '" y="' + (b - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let ae = 1; ae <= z; ae++)
      oe += '<text x="' + H(ae) + '" y="' + (b - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + ae + "</text>";
    if (J.forEach(({ number: ae, positions: ye }) => {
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
    }), c.forEach((ae, ye) => {
      const ke = 1 + ye * 0.45, Ae = re(ye), et = Xt[ye] && !Ut;
      et ? oe += '<text class="muted-mark" x="' + K + '" y="' + (Ae + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Xt[ye] && ze === 0 || (oe += '<line x1="' + (M + 4) + '" y1="' + Ae + '" x2="' + (N - 4) + '" y2="' + Ae + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), oe += "<g" + (et ? ' opacity=".35"' : "") + ">", oe += '<line x1="' + N + '" y1="' + Ae + '" x2="' + (Xe + 5) + '" y2="' + Ae + '" stroke="#b9b9c4" stroke-width="' + ke.toFixed(2) + '"/>', oe += '<circle cx="' + (Xe + 5) + '" cy="' + Ae + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', oe += "</g>", oe += '<text x="13" y="' + (Ae + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + S[ye] + "</text>";
    }), ne && ve && ve.fret >= 1 && ve.fret <= z) {
      const ae = re(ve.from), ye = re(ve.to), ke = Math.min(ae, ye) - 6, Ae = Math.max(ae, ye) + 6;
      oe += '<rect class="barre-indicator" x="' + (H(ve.fret) - 7) + '" y="' + ke + '" width="14" height="' + (Ae - ke) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Qe && (oe += '<g class="fret-targets">', c.forEach((ae, ye) => {
      for (let ke = 0; ke <= z; ke++) {
        const Ae = ke ? T[ye] + "-kieli, " + ke + ". nauha" : "vapaa " + T[ye] + "-kieli", et = ke ? I : N - M - 6;
        oe += '<rect class="fret-target" role="button" tabindex="0" data-string="' + ye + '" data-fret="' + ke + '" data-midi="' + (ae + ke) + '" aria-label="' + Ae + '" x="' + (H(ke) - et / 2) + '" y="' + (re(ye) - Y / 2) + '" width="' + et + '" height="' + Y + '" fill="transparent"/>';
      }
    }), oe += "</g>"), (Te ?? []).forEach(({ string: ae, fret: ye, label: ke, kind: Ae }) => {
      oe += '<g class="octave-note octave-' + Ae + '">', oe += '<circle cx="' + H(ye) + '" cy="' + re(ae) + '" r="' + O + '"/>', oe += '<text x="' + H(ye) + '" y="' + (re(ae) + 3.5) + '" font-size="' + (ke.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + ke + "</text>", oe += "</g>";
    }), ne && (oe += '<g class="grip-notes">'), (Te ? [] : c).forEach((ae, ye) => {
      for (let ke = 0; ke <= z; ke++) {
        const Ae = (ae + ke) % 12;
        if (!(Ae in At) || ne && ne[ye] !== ke || ce && !Nn.some(({ strings: Gn }) => {
          const qn = Gn[ye];
          return qn.length > 0 && ke >= qn[0] && ke <= qn.at(-1);
        })) continue;
        const et = At[Ae], Zt = et.deg === "1", ht = et.added ? "#f0a13c" : Zt ? "#4b2fd6" : "#6d4aff", Wt = et.added ? "#1a1430" : "#fff";
        et.deg === ie && (oe += '<circle class="focus-note" cx="' + H(ke) + '" cy="' + re(ye) + '" r="14.5"/>');
        const Qn = ne ? ' data-string="' + (ye + 1) + '" data-fret="' + ke + '" data-degree="' + et.deg + '"' : "";
        oe += "<circle" + Qn + ' cx="' + H(ke) + '" cy="' + re(ye) + '" r="' + O + '" fill="' + ht + '" stroke="' + (Zt ? "#fff" : "#1a1430") + '" stroke-width="' + (Zt ? 2.5 : 1) + '"/>', oe += '<text x="' + H(ke) + '" y="' + (re(ye) + 3.5) + '" font-size="' + (et.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Wt + '" text-anchor="middle">' + et.deg + "</text>";
      }
    }), ne && (oe += "</g>"), Ut && Xt.forEach((ae, ye) => {
      if (!ae) return;
      const ke = H(ze), Ae = re(ye);
      oe += '<g class="muted-mark grip-mute" data-string="' + (ye + 1) + '" data-fret="' + ze + '">', oe += '<circle cx="' + ke + '" cy="' + Ae + '" r="9" fill="' + (ze === 0 ? "#2a2338" : "#231a12") + '"/>', oe += '<text x="' + ke + '" y="' + (Ae + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', oe += "</g>";
    }), oe += "</svg>", oe;
  }
  return {
    CHROM: u,
    OPEN_PITCHES: c,
    PENT_MAJ: _,
    SCALES: R,
    noteName: he,
    scaleNotes: Ne,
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
globalThis.MusicMapFretboard = Xd;
function yo(u) {
  return 440 * Math.pow(2, (u - 69) / 12);
}
function Jd(u) {
  return 69 + 12 * Math.log2(u / 440);
}
function Zd(u) {
  const i = Jd(u), o = Math.round(i), c = (i - o) * 100;
  return { midi: o, cents: c };
}
const Ac = globalThis.MusicMapFretboard, bd = (u) => (u % 12 + 12) % 12, eh = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], th = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], nh = (u, i = !1, o = !1) => (i ? th : eh)[bd(u)] + (o ? Math.floor(u / 12) - 1 : ""), _o = ["ohut E", "B", "G", "D", "A", "paksu E"], rh = (u) => u === 0 ? "vapaa kieli" : `${u}. nauha`, ih = (u, i) => ({ string: u, fret: i, midi: Ac.OPEN_PITCHES[u] + i });
function sh(u, i, o) {
  return [...u].sort((c, f) => c - f).flatMap((c) => Array.from({ length: Math.max(0, o - i + 1) }, (f, d) => ih(c, i + d)));
}
const si = (u) => `${u.string}:${u.fret}`, lh = 4e3;
class kc extends Error {
  name = "MicSetupError";
}
async function oh(u, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new kc("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const o = {
    audio: {
      deviceId: u ? { exact: u } : void 0,
      // Selaimen puheenkäsittely vääristäisi kitaran sävelkorkeuden ja vaimentaisi soivan sävelen.
      echoCancellation: !1,
      noiseSuppression: !1,
      autoGainControl: !1,
      // Äänikortin soitintulo voi olla toinen kanava; mono-pyyntö summaisi kanavat puoleen tasoon.
      channelCount: { ideal: 2 }
    },
    video: !1
  }, c = await navigator.mediaDevices.getUserMedia(o);
  let f;
  try {
    if (f = i ? i() : new AudioContext(), f.state !== "running") {
      let T;
      await Promise.race([
        f.resume(),
        new Promise((j, _) => {
          T = setTimeout(() => _(new kc("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), lh);
        })
      ]).finally(() => clearTimeout(T));
    }
    const d = f.createMediaStreamSource(c), g = f, k = c.getAudioTracks?.()[0] ?? c.getTracks()[0], S = k?.getSettings?.() ?? {};
    return {
      context: f,
      source: d,
      stream: c,
      label: k?.label ?? "",
      deviceId: S.deviceId ?? "",
      channelCount: S.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((T) => T.stop()), d.disconnect(), i || g.close().catch(() => {
        });
      }
    };
  } catch (d) {
    throw c.getTracks().forEach((g) => g.stop()), i || await f?.close().catch(() => {
    }), d;
  }
}
async function ah() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var go, wc;
function uh() {
  if (wc) return go;
  wc = 1;
  function u(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var o = new Array(this.size * 2), c = 0; c < o.length; c += 2) {
      const T = Math.PI * c / this.size;
      o[c] = Math.cos(T), o[c + 1] = -Math.sin(T);
    }
    this.table = o;
    for (var f = 0, d = 1; this.size > d; d <<= 1)
      f++;
    this._width = f % 2 === 0 ? f - 1 : f, this._bitrev = new Array(1 << this._width);
    for (var g = 0; g < this._bitrev.length; g++) {
      this._bitrev[g] = 0;
      for (var k = 0; k < this._width; k += 2) {
        var S = this._width - k - 2;
        this._bitrev[g] |= (g >>> k & 3) << S;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return go = u, u.prototype.fromComplexArray = function(o, c) {
    for (var f = c || new Array(o.length >>> 1), d = 0; d < o.length; d += 2)
      f[d >>> 1] = o[d];
    return f;
  }, u.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var c = 0; c < o.length; c++)
      o[c] = 0;
    return o;
  }, u.prototype.toComplexArray = function(o, c) {
    for (var f = c || this.createComplexArray(), d = 0; d < f.length; d += 2)
      f[d] = o[d >>> 1], f[d + 1] = 0;
    return f;
  }, u.prototype.completeSpectrum = function(o) {
    for (var c = this._csize, f = c >>> 1, d = 2; d < f; d += 2)
      o[c - d] = o[d], o[c - d + 1] = -o[d + 1];
  }, u.prototype.transform = function(o, c) {
    if (o === c)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = c, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, u.prototype.realTransform = function(o, c) {
    if (o === c)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = c, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, u.prototype.inverseTransform = function(o, c) {
    if (o === c)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = c, this._inv = 1, this._transform4();
    for (var f = 0; f < o.length; f++)
      o[f] /= this.size;
    this._out = null, this._data = null;
  }, u.prototype._transform4 = function() {
    var o = this._out, c = this._csize, f = this._width, d = 1 << f, g = c / d << 1, k, S, T = this._bitrev;
    if (g === 4)
      for (k = 0, S = 0; k < c; k += g, S++) {
        const I = T[S];
        this._singleTransform2(k, I, d);
      }
    else
      for (k = 0, S = 0; k < c; k += g, S++) {
        const I = T[S];
        this._singleTransform4(k, I, d);
      }
    var j = this._inv ? -1 : 1, _ = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      g = c / d << 1;
      var R = g >>> 2;
      for (k = 0; k < c; k += g)
        for (var M = k + R, N = k, L = 0; N < M; N += 2, L += d) {
          const I = N, Y = I + R, O = Y + R, K = O + R, b = o[I], Q = o[I + 1], H = o[Y], re = o[Y + 1], he = o[O], Ne = o[O + 1], xe = o[K], We = o[K + 1], De = b, Re = Q, Be = _[L], Ke = j * _[L + 1], Pe = H * Be - re * Ke, Ee = H * Ke + re * Be, $ = _[2 * L], ee = j * _[2 * L + 1], U = he * $ - Ne * ee, y = he * ee + Ne * $, C = _[3 * L], ue = j * _[3 * L + 1], de = xe * C - We * ue, pe = xe * ue + We * C, me = De + U, D = Re + y, V = De - U, z = Re - y, J = Pe + de, ce = Ee + pe, te = j * (Pe - de), ie = j * (Ee - pe), ne = me + J, ve = D + ce, ge = me - J, Te = D - ce, Qe = V + ie, ze = z - te, $e = V - ie, Xe = z + te;
          o[I] = ne, o[I + 1] = ve, o[Y] = Qe, o[Y + 1] = ze, o[O] = ge, o[O + 1] = Te, o[K] = $e, o[K + 1] = Xe;
        }
    }
  }, u.prototype._singleTransform2 = function(o, c, f) {
    const d = this._out, g = this._data, k = g[c], S = g[c + 1], T = g[c + f], j = g[c + f + 1], _ = k + T, R = S + j, M = k - T, N = S - j;
    d[o] = _, d[o + 1] = R, d[o + 2] = M, d[o + 3] = N;
  }, u.prototype._singleTransform4 = function(o, c, f) {
    const d = this._out, g = this._data, k = this._inv ? -1 : 1, S = f * 2, T = f * 3, j = g[c], _ = g[c + 1], R = g[c + f], M = g[c + f + 1], N = g[c + S], L = g[c + S + 1], I = g[c + T], Y = g[c + T + 1], O = j + N, K = _ + L, b = j - N, Q = _ - L, H = R + I, re = M + Y, he = k * (R - I), Ne = k * (M - Y), xe = O + H, We = K + re, De = b + Ne, Re = Q - he, Be = O - H, Ke = K - re, Pe = b - Ne, Ee = Q + he;
    d[o] = xe, d[o + 1] = We, d[o + 2] = De, d[o + 3] = Re, d[o + 4] = Be, d[o + 5] = Ke, d[o + 6] = Pe, d[o + 7] = Ee;
  }, u.prototype._realTransform4 = function() {
    var o = this._out, c = this._csize, f = this._width, d = 1 << f, g = c / d << 1, k, S, T = this._bitrev;
    if (g === 4)
      for (k = 0, S = 0; k < c; k += g, S++) {
        const ae = T[S];
        this._singleRealTransform2(k, ae >>> 1, d >>> 1);
      }
    else
      for (k = 0, S = 0; k < c; k += g, S++) {
        const ae = T[S];
        this._singleRealTransform4(k, ae >>> 1, d >>> 1);
      }
    var j = this._inv ? -1 : 1, _ = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      g = c / d << 1;
      var R = g >>> 1, M = R >>> 1, N = M >>> 1;
      for (k = 0; k < c; k += g)
        for (var L = 0, I = 0; L <= N; L += 2, I += d) {
          var Y = k + L, O = Y + M, K = O + M, b = K + M, Q = o[Y], H = o[Y + 1], re = o[O], he = o[O + 1], Ne = o[K], xe = o[K + 1], We = o[b], De = o[b + 1], Re = Q, Be = H, Ke = _[I], Pe = j * _[I + 1], Ee = re * Ke - he * Pe, $ = re * Pe + he * Ke, ee = _[2 * I], U = j * _[2 * I + 1], y = Ne * ee - xe * U, C = Ne * U + xe * ee, ue = _[3 * I], de = j * _[3 * I + 1], pe = We * ue - De * de, me = We * de + De * ue, D = Re + y, V = Be + C, z = Re - y, J = Be - C, ce = Ee + pe, te = $ + me, ie = j * (Ee - pe), ne = j * ($ - me), ve = D + ce, ge = V + te, Te = z + ne, Qe = J - ie;
          if (o[Y] = ve, o[Y + 1] = ge, o[O] = Te, o[O + 1] = Qe, L === 0) {
            var ze = D - ce, $e = V - te;
            o[K] = ze, o[K + 1] = $e;
            continue;
          }
          if (L !== N) {
            var Xe = z, jt = -J, Ve = D, je = -V, Je = -j * ne, Vt = -j * ie, Nn = -j * te, At = -j * ce, Xt = Xe + Je, Ut = jt + Vt, Ht = Ve + At, xr = je - Nn, oe = k + M - L, Jt = k + R - L;
            o[oe] = Xt, o[oe + 1] = Ut, o[Jt] = Ht, o[Jt + 1] = xr;
          }
        }
    }
  }, u.prototype._singleRealTransform2 = function(o, c, f) {
    const d = this._out, g = this._data, k = g[c], S = g[c + f], T = k + S, j = k - S;
    d[o] = T, d[o + 1] = 0, d[o + 2] = j, d[o + 3] = 0;
  }, u.prototype._singleRealTransform4 = function(o, c, f) {
    const d = this._out, g = this._data, k = this._inv ? -1 : 1, S = f * 2, T = f * 3, j = g[c], _ = g[c + f], R = g[c + S], M = g[c + T], N = j + R, L = j - R, I = _ + M, Y = k * (_ - M), O = N + I, K = L, b = -Y, Q = N - I, H = L, re = Y;
    d[o] = O, d[o + 1] = 0, d[o + 2] = K, d[o + 3] = b, d[o + 4] = Q, d[o + 5] = 0, d[o + 6] = H, d[o + 7] = re;
  }, go;
}
var ch = uh();
const fh = /* @__PURE__ */ $d(ch);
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
    this._inputLength = i, this._fft = new fh(ph(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
    const c = this._transformBuffer;
    for (let f = 0; f < c.length; f += 2)
      c[f] = c[f] * c[f] + c[f + 1] * c[f + 1], c[f + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let f = 0; f < i.length; f++)
      o[f] = this._inverseBuffer[2 * f];
    return o;
  }
}
function dh(u) {
  const i = [];
  let o = !1, c = -1 / 0, f = -1;
  for (let d = 1; d < u.length - 1; d++)
    u[d - 1] <= 0 && u[d] > 0 ? (o = !0, f = d, c = u[d]) : u[d - 1] > 0 && u[d] <= 0 ? (o = !1, f !== -1 && i.push(f)) : o && u[d] > c && (c = u[d], f = d);
  return i;
}
function hh(u, i) {
  const [o, c, f] = [u - 1, u, u + 1], [d, g, k] = [i[o], i[c], i[f]], S = d / 2 - g + k / 2, T = -(d / 2) * (c + f) + g * (o + f) - k / 2 * (o + c), j = d * c * f / 2 - g * o * f + k * o * c / 2, _ = -T / (2 * S), R = S * _ * _ + T * _ + j;
  return [_, R];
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
    const c = dh(this._nsdfBuffer);
    if (c.length === 0)
      return [0, 0];
    const f = Math.max(...c.map((S) => this._nsdfBuffer[S])), d = c.find(
      (S) => this._nsdfBuffer[S] >= this._clarityThreshold * f
    ), [g, k] = hh(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
      this._nsdfBuffer
    );
    return [o / g, Math.min(k, 1)];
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
    for (let c = 0; c < i.length; c++)
      o += i[c] ** 2;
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
    let o = 2 * this._nsdfBuffer[0], c;
    for (c = 0; c < this._nsdfBuffer.length && o > 0; c++)
      this._nsdfBuffer[c] = 2 * this._nsdfBuffer[c] / o, o -= i[c] ** 2 + i[i.length - c - 1] ** 2;
    for (; c < this._nsdfBuffer.length; c++)
      this._nsdfBuffer[c] = 0;
  }
}
function ph(u) {
  return u--, u |= u >> 1, u |= u >> 2, u |= u >> 4, u |= u >> 8, u |= u >> 16, u++, u;
}
function mh(u) {
  const i = u * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const vh = 0.05, yh = 1.5;
class gh {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const c = i.context, f = mh(c.sampleRate), d = Math.max(1, Math.min(2, i.channelCount ?? 1));
    d > 1 && typeof c.createChannelSplitter == "function" && (this.splitter = c.createChannelSplitter(d), i.source.connect(this.splitter));
    for (let g = 0; g < (this.splitter ? d : 1); g++) {
      const k = c.createAnalyser();
      k.fftSize = f, k.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(k, g) : i.source.connect(k), this.analysers.push(k), this.buffers.push(new Float32Array(new ArrayBuffer(f * 4)));
    }
    this.shortLength = Math.min(f, Math.max(256, Math.round(c.sampleRate * vh))), this.detector = fi.forFloat32Array(f), this.detector.minVolumeDecibels = -60;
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
  gate = new kh();
  onset = new Fc();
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
      minRms: c = 0.01,
      stabilityMs: f = 240,
      centsTolerance: d = 35,
      minFreq: g = 70,
      maxFreq: k = 1450,
      onFrame: S,
      onStableNote: T
    } = this.opts, j = this.analysers.map((re, he) => (re.getFloatTimeDomainData(this.buffers[he]), xc(this.buffers[he], this.buffers[he].length - this.shortLength))), _ = j.indexOf(Math.max(...j));
    _ !== this.channel && j[_] > (j[this.channel] ?? 0) * yh && (this.channel = _);
    const R = this.buffers[this.channel], M = j[this.channel], N = wh(R, R.length - this.shortLength), L = { rms: M, peak: N, channel: this.channel, levels: j }, I = M < c, Y = this.onset.feed(M, i, c);
    if (I && xc(R, 0) < c) {
      this.gate.feed(null, i, f, !0, !1), S?.({ ...L, status: "silent" });
      return;
    }
    const [O, K] = this.detector.findPitch(R, this.mic.context.sampleRate);
    if (!isFinite(O) || K < o) {
      this.gate.feed(null, i, f, I, Y), S?.({ ...L, status: I ? "silent" : "unclear", clarity: isFinite(K) ? K : 0 });
      return;
    }
    if (O < g || O > k) {
      this.gate.feed(null, i, f, I, Y), S?.({ ...L, status: "out-of-range", frequency: O, clarity: K });
      return;
    }
    const { midi: b, cents: Q } = Zd(O);
    if (Math.abs(Q) > d) {
      this.gate.feed(null, i, f, I, Y), S?.({ ...L, status: "off-pitch", frequency: O, clarity: K, midi: b, cents: Q });
      return;
    }
    S?.({ ...L, status: "pitch", frequency: O, clarity: K, midi: b, cents: Q });
    const H = this.gate.feed(b, i, f, I, Y);
    H !== null && T?.({ midi: b, frequency: O, cents: Q, clarity: K, timestamp: i, heldMs: H.heldMs });
  }
}
class kh {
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
  feed(i, o, c, f, d) {
    if (f ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, d && (this.armed = !0, this.current = null)), i === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: o, seen: o }), this.current.seen = o;
    const g = o - this.current.since;
    return g < c ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: g });
  }
}
class Fc {
  constructor(i = 2, o = 300, c = 150) {
    this.ratio = i, this.windowMs = o, this.refractoryMs = c;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(i, o, c) {
    if (o - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: o, rms: i }], !1;
    for (; this.history.length && o - this.history[0].time > this.windowMs; ) this.history.shift();
    const f = this.history.length ? Math.min(...this.history.map((d) => d.rms)) : i;
    return this.history.push({ time: o, rms: i }), i < c * 1.5 || i < f * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: i }], !0);
  }
}
function xc(u, i = 0) {
  const o = Math.max(0, i);
  let c = 0;
  for (let f = o; f < u.length; f++) c += u[f] * u[f];
  return Math.sqrt(c / Math.max(1, u.length - o));
}
function wh(u, i = 0) {
  let o = 0;
  for (let c = Math.max(0, i); c < u.length; c++) {
    const f = Math.abs(u[c]);
    f > o && (o = f);
  }
  return o;
}
const xs = (u) => u > 0 ? Math.max(-90, 20 * Math.log10(u)) : -90;
let gr;
function Ic() {
  return (!gr || gr.state === "closed") && (gr = new AudioContext()), gr;
}
function xh() {
  const u = gr;
  gr = void 0, u?.close().catch(() => {
  });
}
const zc = (u) => u instanceof Error ? u.name : "";
function Sh(u) {
  const i = zc(u);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? u.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Eh {
  constructor(i = (o) => oh(o, Ic)) {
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
  async start(i, o, c) {
    this.stop();
    const f = this.generation;
    let d, g = !1;
    try {
      d = await this.opener(i || void 0);
    } catch (k) {
      if (!i || f !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(zc(k))) throw k;
      d = await this.opener(void 0), g = !0;
    }
    if (f !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new gh(d, { ...o });
      const k = () => {
        this.mic === d && (this.stop(), c());
      }, S = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((T) => T.addEventListener("ended", k, { once: !0, signal: S.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && k();
      }, { signal: S.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: g };
    } catch (k) {
      throw this.stop(), k;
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
function _h(u) {
  const i = [...u].sort((c, f) => c - f), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function ko(u) {
  const i = () => u.state === "running";
  if (i()) return;
  let o;
  try {
    await Promise.race([
      u.resume(),
      new Promise((c, f) => {
        o = setTimeout(() => f(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function Th(u) {
  const i = u instanceof Error ? u.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : u instanceof Error && u.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Sc {
  constructor(i = Ic) {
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
    const c = this.token, f = this.provide();
    if (await ko(f), c !== this.token) return !1;
    const d = f.createGain();
    d.connect(f.destination), this.master = d;
    const g = Array.from({ length: 12 }, (T, j) => 1 / (j + 1) ** 1.3), k = f.createPeriodicWave?.(new Float32Array([0, ...g.map(() => 0)]), new Float32Array([0, ...g]));
    return i.forEach((T, j) => {
      const _ = f.createOscillator(), R = f.createGain(), M = f.currentTime + 0.05 + j * 0.8;
      k ? _.setPeriodicWave(k) : _.type = "triangle", _.frequency.value = yo(T), R.gain.setValueAtTime(0, M), R.gain.linearRampToValueAtTime(0.22, M + 0.012), R.gain.exponentialRampToValueAtTime(1e-3, M + 0.7), _.connect(R), R.connect(d), _.start(M), _.stop(M + 0.72), o && this.noteTimers.push(setTimeout(() => {
        c === this.token && o(j);
      }, 50 + j * 800));
    }), !await new Promise((T) => {
      this.settle = T, this.timer = setTimeout(() => T(!0), i.length * 800 + 350);
    }) || c !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], d.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(i, o, c, f) {
    if (this.stop(), !i.length) return !1;
    const d = this.token, g = this.provide();
    if (await ko(g), d !== this.token) return !1;
    const k = 60 / Math.max(40, Math.min(140, o)), S = g.createGain();
    S.connect(g.destination), this.master = S;
    const T = Array.from({ length: 12 }, (N, L) => 1 / (L + 1) ** 1.3), j = g.createPeriodicWave?.(
      new Float32Array([0, ...T.map(() => 0)]),
      new Float32Array([0, ...T])
    ), _ = g.currentTime + 0.05;
    let R = 0;
    return i.forEach((N, L) => {
      if (!Number.isFinite(N.beat) || N.beat < 0 || !Number.isFinite(N.duration) || N.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const I = _ + N.beat * k, Y = N.duration * k, O = I + Math.max(0.08, Y * 0.94), K = g.createOscillator(), b = g.createGain();
      j ? K.setPeriodicWave(j) : K.type = "triangle", K.frequency.value = yo(N.midi), b.gain.setValueAtTime(0, I), b.gain.linearRampToValueAtTime(0.22, I + 0.012), b.gain.exponentialRampToValueAtTime(1e-3, O - 0.01), K.connect(b), b.connect(S), K.start(I), K.stop(O), c && this.noteTimers.push(setTimeout(() => {
        d === this.token && c(L);
      }, 50 + N.beat * k * 1e3));
      const Q = i[L + 1]?.beat ?? 1 / 0;
      f && Q > N.beat + N.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && f();
      }, 50 + N.beat * k * 1e3 + Y * 1e3)), R = Math.max(R, N.beat + N.duration);
    }), !await new Promise((N) => {
      this.settle = N, this.timer = setTimeout(() => N(!0), 50 + R * k * 1e3 + 150);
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
  async loop(i, o, c = 75) {
    if (this.stop(), !i.length) return !1;
    const f = this.token, d = this.provide();
    if (await ko(d), f !== this.token) return !1;
    const g = d.createGain();
    g.connect(d.destination), this.master = g;
    const k = Array.from({ length: 12 }, (L, I) => 1 / (I + 1) ** 1.3), S = d.createPeriodicWave?.(new Float32Array([0, ...k.map(() => 0)]), new Float32Array([0, ...k]));
    let T = 60 / Math.max(40, Math.min(140, c));
    this.adjustLoopTempo = (L) => {
      f === this.token && Number.isFinite(L) && (T = 60 / Math.max(40, Math.min(140, L)));
    };
    const j = 1.6;
    let _ = d.currentTime + 0.05, R = 0;
    const M = [], N = () => {
      if (f === this.token) {
        if (_ < d.currentTime - 0.02) {
          const L = Math.ceil((d.currentTime - _) / T);
          _ += L * T, R = (R + L) % i.length, M.length = 0;
        }
        for (; _ < d.currentTime + j; ) {
          const L = i[R], I = R, Y = _, O = d.createOscillator(), K = d.createGain();
          S ? O.setPeriodicWave(S) : O.type = "triangle", O.frequency.value = yo(L), K.gain.setValueAtTime(0, Y), K.gain.linearRampToValueAtTime(0.22, Y + 0.012), K.gain.exponentialRampToValueAtTime(1e-3, Y + T * 0.975), O.connect(K), K.connect(g), O.start(Y), O.stop(Y + T * 0.985), M.push({ at: Y, index: I }), _ += T, R = (R + 1) % i.length;
        }
        for (; M.length && M[0].at <= d.currentTime + 0.01; ) {
          const L = M.shift();
          o?.(L.index);
        }
      }
    };
    return N(), this.loopTick = setInterval(N, 25), new Promise((L) => {
      this.settle = L;
    });
  }
}
const jh = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), Ch = 0.25;
class Ec {
  constructor(i) {
    this.opts = i;
  }
  opts;
  onset = new Fc();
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
    const { minRms: c, stabilityMs: f, releaseMs: d = 120, gapMs: g = 80 } = this.opts, k = i.rms < c, S = this.onset.feed(i.rms, o, c);
    if (k ? (this.quietSince ??= o, o - this.quietSince >= d && this.arm("quiet")) : (this.quietSince = null, S && this.arm("onset")), this.notePeak = Math.max(this.notePeak, i.rms), i.status !== "pitch" || i.midi === void 0)
      return this.current && o - this.current.seen > g && (this.current = null), this.reason = i.status === "pitch" ? "unclear" : i.status, null;
    const T = i.midi;
    let j = this.armedBy;
    if (!this.armed) {
      const M = this.previous;
      if (!M || T === M.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (jh.has(Math.abs(T - M.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (i.rms < M.peak * Ch)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      j = "pitch-change";
    }
    (!this.current || this.current.midi !== T) && (this.current = { midi: T, since: o, seen: o, armedBy: j }, j === "pitch-change" && (this.notePeak = i.rms)), this.current.seen = o;
    const _ = o - this.current.since;
    if (_ < f)
      return this.reason = "stabilizing", null;
    const R = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: T, peak: this.notePeak }, this.last = { midi: T, at: o, armedBy: R }, this.count++, this.reason = null, { midi: T, frequency: i.frequency ?? 0, cents: i.cents ?? 0, clarity: i.clarity ?? 0, timestamp: o, heldMs: _, armedBy: R };
  }
  arm(i) {
    this.armed = !0, this.armedBy = i, this.current = null, this.notePeak = 0;
  }
}
const Kn = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function Nh(u, i, o) {
  return (c) => {
    const f = i.feed(c, o());
    u.onFrame(c, i.state()), f && u.onStable(f);
  };
}
class Mh {
  mic = new Eh();
  player = new Sc();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new Sc();
  minRms = Kn.minRms;
  detector = new Ec({ minRms: Kn.minRms, stabilityMs: Kn.stabilityMs });
  async openMic(i, o) {
    this.detector = new Ec({ minRms: this.minRms, stabilityMs: Kn.stabilityMs });
    const c = Nh(i, this.detector, () => performance.now());
    return this.mic.start(o, { ...Kn, minRms: this.minRms, onFrame: c }, i.onEnded);
  }
  async listDevices() {
    return (await ah()).filter((o) => o.deviceId !== "default" && o.deviceId !== "communications").map((o, c) => ({ id: o.deviceId, label: o.label || `Äänitulo ${c + 1}` }));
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
const Rh = [64, 59, 55, 50, 45, 40], To = [0, 1, 2, 3, 4, 5], Ph = 0, Lh = 5, Hn = (u, i, o, c) => ({
  id: u,
  title: i,
  tip: c,
  spots: o.map(([f, d]) => ({ string: f, fret: d })),
  midi: o.map(([f, d]) => Rh[f] + d)
}), Wn = (u, i) => i.map((o) => [u, o]), li = 1, ws = 2, oi = 59, ai = Hn("opastus", "Opastus: kaksi säveltä", Wn(li, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), qe = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [li], instruction: "Soita riffi B-kieleltä.", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    Hn("b-kaari", "Ensimmäinen kaiku", Wn(li, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    Hn("b-vaihto", "Edestakaisin", Wn(li, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    Hn("b-takaisin", "Kaari takaisin", Wn(li, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [ws], instruction: "Soita riffi G-kieleltä.", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    Hn("g-nousu", "G-kielen kaari", Wn(ws, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    Hn("g-toisto", "Kaksi samaa", Wn(ws, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    Hn("g-hyppy", "Hyppy alas", Wn(ws, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
];
qe.flatMap((u) => u.riffs);
const Ah = (u) => qe.find((i) => i.riffs.some((o) => o.id === u));
class Fh {
  constructor(i, o, c) {
    if (this.round = o, this.input = c, !i.length || i.some((f) => !Number.isInteger(f))) throw new Error("Säveljonossa pitää olla vähintään yksi kokonaislukuinen MIDI-sävel.");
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
    const o = this.position, c = this.expected[o], f = i.midi;
    if (f === c) {
      const g = this.slots[o] === "red" ? "yellow" : "green";
      return this.slots[o] = g, this.position++, { type: "accepted", index: o, midi: f, complete: this.complete, mark: g };
    }
    const d = ((f - c) % 12 + 12) % 12 === 0;
    return this.wrongs++, d && this.octaves++, this.slots[o] = "red", { type: "wrong", index: o, expected: c, played: f, octave: d };
  }
}
const Ih = 3;
class zh {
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
    return this.failed >= Ih;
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
    return this.absorb(), this.current = new Fh(this.expected, i, this.input), this.current;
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
class Oh {
  constructor(i = 250, o = 150, c = 1500) {
    this.minMs = i, this.quietMs = o, this.maxMs = c;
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
    const c = o - this.startedAt;
    return c >= this.minMs && this.quietSince !== null && o - this.quietSince >= this.quietMs ? (this.startedAt = null, "ready-quiet") : c >= this.maxMs ? (this.startedAt = null, "ready-timeout") : "settling";
  }
  cancel() {
    this.startedAt = null, this.quietSince = null;
  }
}
const Oc = 440, jo = (u) => Oc * 2 ** ((u - 69) / 12), _s = (u, i) => 1200 * Math.log2(u / i), Ss = 5, Dh = 100, Ts = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], Bh = (u) => {
  const i = [...u].sort((c, f) => c - f), o = i.length >> 1;
  return i.length % 2 ? i[o] : (i[o - 1] + i[o]) / 2;
}, $h = (u) => Ts.reduce((i, o) => Math.abs(_s(u, jo(o.midi))) < Math.abs(_s(u, jo(i.midi))) ? o : i);
class Vh {
  constructor(i = 160, o = 5, c = 25, f = 0.35) {
    this.windowMs = i, this.minSamples = o, this.maxSpreadCents = c, this.smoothing = f;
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
    this.target = i === null ? null : Ts.find((o) => o.midi === i) ?? null, this.smoothed = null;
  }
  get selected() {
    return this.target;
  }
  reset() {
    this.samples = [], this.smoothed = null;
  }
  feed(i, o) {
    const c = (i.status === "pitch" || i.status === "off-pitch") && i.frequency !== void 0 && i.frequency > 0;
    c && (this.samples.push({ at: o, frequency: i.frequency }), this.lastAt = o), this.samples = this.samples.filter((M) => o - M.at <= this.windowMs), !c && o - this.lastAt > this.windowMs && (this.smoothed = null);
    const f = this.target ?? Ts[0];
    if (!this.samples.length)
      return { status: i.status === "silent" ? "no-signal" : "unreliable", target: f, auto: !this.target };
    const d = Bh(this.samples.map((M) => M.frequency)), g = _s(Math.max(...this.samples.map((M) => M.frequency)), Math.min(...this.samples.map((M) => M.frequency))), k = this.samples[this.samples.length - 1].at - this.samples[0].at, S = this.target ?? $h(d), T = Math.round(69 + 12 * Math.log2(d / Oc));
    if (this.samples.length < this.minSamples || k < 100 || g > this.maxSpreadCents)
      return { status: "unreliable", target: S, auto: !this.target, frequency: d, heardMidi: T };
    const j = _s(d, jo(S.midi));
    if (Math.abs(j) > Dh)
      return this.smoothed = null, { status: "far", target: S, auto: !this.target, frequency: d, cents: j, heardMidi: T };
    this.smoothed = this.smoothed === null ? j : this.smoothed + this.smoothing * (j - this.smoothed);
    const _ = this.smoothed;
    return { status: Math.abs(_) <= Ss ? "in-tune" : _ < 0 ? "flat" : "sharp", target: S, auto: !this.target, frequency: d, cents: _, heardMidi: T };
  }
}
const wo = ["mic-check", "tools", "ready", "model-playing", "output-settling", "listening", "success", "retry", "level-complete"], Uh = ["ready", "listening", "success", "retry", "level-complete"], _c = ["ready", "success", "retry"], Hh = 1e3, Wh = 80, Ye = (u) => nh(u, !1, !0), Tc = (u) => u.midi.map(() => "pending");
class Kh {
  constructor(i, o, c = () => performance.now()) {
    this.audio = i, this.store = o, this.clock = c;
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
      minRms: Kn.minRms,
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
  settler = new Oh();
  settleTimer;
  roundStart = null;
  replays = 0;
  pausedFrom = null;
  /** Mikrofonitestin tai työkalujen jälkeen jatkettava riffi (laitteen vaihto kesken riffin). */
  afterCheck = null;
  toolsReturn = "idle";
  calibration = null;
  tunerEngine = new Vh();
  lastView = -1 / 0;
  routed = { count: 0, last: null };
  /** Vastaustavan tallennettu kohta: opastus, tason seuraava riffi tai läpäisty taso. */
  position(i) {
    const o = this.store.level(i);
    if (!this.store.data.tutorialDone) return { riff: ai, tutorial: !0, level: qe[0], riffNumber: 1, marks: Tc(ai) };
    const c = this.store.currentRiff(i) ?? o.riffs[o.riffs.length - 1];
    return { riff: c, tutorial: !1, level: o, riffNumber: o.riffs.indexOf(c) + 1, marks: Tc(c) };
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
    const c = ++this.micSession, f = {
      onFrame: (d, g) => {
        c === this.micSession && this.onFrame(d, g);
      },
      onStable: (d) => {
        c === this.micSession && this.onStable(d);
      },
      onEnded: () => {
        c === this.micSession && this.micLost();
      }
    };
    try {
      const d = await this.audio.openMic(f, this.state.device);
      if (o !== this.op || c !== this.micSession || !d) return;
      this.micOpen = !0, this.set({ micInfo: d }), this.refreshDevices(), i();
    } catch (d) {
      if (o !== this.op) return;
      this.micOpen = !1, this.set({ phase: "error", error: Sh(d), micInfo: null });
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
    const o = _h(i), c = o.loud ? Kn.minRms : o.threshold;
    this.audio.setMinRms(c), this.audio.rearm();
    const f = this.state.phase === "mic-check";
    this.set({ calibrating: !1, minRms: c, noise: o, feedback: o.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : f ? { tone: "info", text: `Soita vapaa B-kieli (${Ye(oi)}) ja anna sen soida hetki.` } : null });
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
    const c = this.position(this.state.input);
    if (!c.tutorial && !i && this.store.currentRiff(this.state.input) === null) {
      this.showLevelComplete();
      return;
    }
    const f = c.tutorial ? ai : i ?? c.riff, d = !!this.practice && this.practiceRiff === f.id && this.practice.input === this.state.input;
    d || (this.practice = new zh(f.midi, this.state.input), this.practiceRiff = f.id), this.replays = 0, this.roundStart = null, this.set({
      ...c,
      riff: f,
      riffNumber: c.tutorial ? 1 : c.level.riffs.indexOf(f) + 1,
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
    const c = i ? "model-playing" : this.state.phase;
    this.set({ phase: c, playing: null, modelPlaying: !0 });
    let f;
    try {
      f = await this.audio.playModel(this.state.riff.midi, (d) => {
        o === this.op && this.set({ playing: d });
      });
    } catch (d) {
      if (o !== this.op) return;
      this.set({ feedback: { tone: "bad", text: Th(d) + " Voit silti soittaa riffin sävelvihjeen avulla." } }), f = !0;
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
    const c = this.clock(), f = { status: i.status, midi: i.status === "pitch" || i.status === "off-pitch" ? i.midi : void 0 }, d = this.state.heard;
    (!d || d.status !== f.status || d.midi !== f.midi) && this.set({ heard: f });
    const g = this.state.phase;
    this.calibration && (g === "mic-check" || g === "tools") && (this.calibration.samples.push(i.rms), c - this.calibration.start >= Hh && this.finishCalibration(this.calibration.samples)), g === "output-settling" && this.settler.feed(i.status === "silent", c) !== "settling" && this.startListening();
    const k = g === "tools" ? this.tunerEngine.feed(i, c) : null, S = this.state.diagOpen || g === "tools" || g === "mic-check";
    (k || S) && c - this.lastView >= Wh && (this.lastView = c, this.set({ ...k ? { tuner: k } : {}, ...S ? { diag: { frame: i, pluck: o, minRms: this.state.minRms, routed: this.routed } } : {} }));
  }
  route(i, o) {
    this.routed = { count: this.routed.count + 1, last: { midi: i.midi, at: i.timestamp, route: o, phase: this.state.phase } }, this.state.diag && this.set({ diag: { ...this.state.diag, routed: this.routed } });
  }
  onStable(i) {
    const o = this.state.phase;
    if (o === "mic-check" && !this.state.calibrating) {
      this.route(i, "mic-check");
      const c = i.midi === oi;
      this.set({ lastStable: i.midi, check: c ? "ok" : "other", feedback: c ? { tone: "good", text: `Kuulin ${Ye(i.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${Ye(i.midi)}. Mikrofoni toimii, mutta testisävel on ${Ye(oi)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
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
    return this.state.input !== "board" || !Uh.includes(o) ? !1 : (this.audio.pluck(i), o === "listening" && this.answer(i, "board"), !0);
  }
  answer(i, o) {
    const c = this.checker;
    if (!c) return;
    const f = c.feed({ midi: i, round: this.round, input: o }), d = c.expected.length;
    f.type === "accepted" ? (this.set({ index: f.index + 1, marks: c.marks, feedback: { tone: "good", text: f.mark === "yellow" ? `${Ye(i)} löytyi (${f.index + 1}/${d}). Kohta korjattiin, joten pallukka on keltainen.` : `${Ye(i)} oikein (${f.index + 1}/${d}).` } }), f.complete && this.finish(c)) : f.type === "wrong" && this.set({ marks: c.marks, feedback: { tone: "bad", text: o === "mic" ? `Väärä sävel (kuulin ${Ye(f.played)}). Kokeile uudelleen.` : "Väärä sävel. Kokeile uudelleen." } });
  }
  /**
   * Riffi soitettu loppuun. Kirjataan kerran.
   * - Virheetön → success: pelaaja valitsee itse Soita uudelleen tai Seuraava riffi.
   * - Keltaisia → retry: vihreät ja keltaiset jäävät näkyviin. Ei automaattista mallia eikä uutta
   *   yritystä; pelaaja voi kuunnella ja kokeilla vapaasti ja valitsee itse Yritä uudelleen.
   * Molemmissa vapaa kokeilu: mikrofoni kuulee, mutta mitään ei arvioida.
   */
  finish(i) {
    const o = this.state.riff, c = this.practice.finish(), f = this.practice.failedAttempts, d = this.round;
    this.store.record({
      riff: o.id,
      input: i.input,
      hint: i.hintUsed,
      passed: c,
      wrong: i.wrongCount,
      octave: i.octaveCount,
      replays: this.replays,
      ms: Math.max(0, Math.round(this.clock() - (this.roundStart ?? this.clock()))),
      at: Date.now()
    }, () => {
      this.round === d && this.state.phase === "listening" && this.showResult(o, i, c, f);
    });
  }
  showResult(i, o, c, f) {
    this.set({ completedLevels: this.store.completedLevels(o.input), unlockedLevels: this.store.unlockedLevels(o.input), failedAttempts: f }), i.id === ai.id ? (this.practice = null, this.set({ feedback: { tone: "good", text: c ? `Hienoa! Opastus on tehty. Seuraavaksi ${qe[0].name}: kolme riffiä ${qe[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Opastus on tehty. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä." } }), this.enterFreeTry("success")) : c ? (this.practice = null, this.set({ feedback: { tone: "good", text: o.hintUsed ? "Virheetön, vihjeen kanssa! Riffi läpäisty." : "Virheetön! Kaikki pallukat vihreinä – riffi läpäisty." } }), this.enterFreeTry("success")) : (this.set({ feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä. Voit kuunnella ja kokeilla säveliä vapaasti – niitä ei arvioida ennen kuin valitset Yritä uudelleen." + (this.practice.memoryActive ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa yrityksessä." : "") } }), this.enterFreeTry("retry"));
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
    this.audio.stopModel(), this.set({ modelPlaying: !1, playing: null }), this.state.phase === "model-playing" ? this.afterModel(i) : _c.includes(this.state.phase) && this.enterFreeTry(this.state.phase);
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
    const o = this.state.feedback, c = () => {
      i === "mic-check" ? this.enterMicCheck() : i === "tools" ? this.enterTools(this.state.tool) : _c.includes(i) ? (this.set({ feedback: o }), this.enterFreeTry(i)) : this.startListening();
    };
    this.state.input === "mic" ? this.openMicThen(c) : c();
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
const Co = "writes", Dc = "writeRevision", Bc = "writeId", $c = 2e3, js = 2e3, Qh = 5e3;
let Un;
function Gh() {
  if (Un) return Un;
  const u = new Promise((i, o) => {
    let c = !0;
    const f = () => {
      c = !1, clearTimeout(g);
    }, d = (S) => {
      f(), o(new Error(S));
    }, g = setTimeout(() => d("Selaintietokanta ei vastannut."), js), k = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const S = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      S.onupgradeneeded = () => {
        c ? S.result.createObjectStore(Co) : S.transaction?.abort();
      }, S.onsuccess = () => {
        const T = S.result;
        if (!c) {
          T.close();
          return;
        }
        f(), T.onversionchange = T.onclose = () => {
          T.close(), Un === u && (Un = void 0);
        }, i(T);
      }, S.onerror = S.onblocked = k;
    } catch {
      k();
    }
  });
  return Un = u, u.catch(() => {
    Un === u && (Un = void 0);
  }), u;
}
function kr(u) {
  try {
    const i = JSON.parse(u ?? "null"), o = i?.[Dc];
    return {
      version: i?.version,
      id: i?.[Bc],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function qh(u, i, o) {
  return i === void 0 ? u : { ...u, [Dc]: i, [Bc]: o };
}
function Yh(u) {
  return u ? "revision" in u ? { last: { ...u, version: kr(u.raw ?? null).version } } : u : {};
}
function Cs(u, i) {
  return u.revision === i.revision && u.id === i.id;
}
function an() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Es(u, i, o, c) {
  return new Promise((f, d) => {
    const g = o - Date.now();
    if (g <= 0) {
      d(an());
      return;
    }
    const k = u.transaction(Co, "readwrite", { durability: "strict" });
    let S = !0, T;
    const j = () => {
      S = !1, clearTimeout(R);
    }, _ = (M) => {
      if (S) {
        j();
        try {
          k.abort();
        } catch {
        }
        d(M);
      }
    }, R = setTimeout(() => _(an()), g);
    k.oncomplete = () => {
      S && (j(), f(T));
    }, k.onabort = () => {
      S && (j(), d(k.error ?? an()));
    };
    try {
      const M = k.objectStore(Co), N = M.get(i);
      N.onsuccess = () => {
        if (S) {
          if (Date.now() >= o) {
            _(an());
            return;
          }
          try {
            T = c(Yh(N.result), M);
          } catch (L) {
            _(L);
          }
        }
      };
    } catch (M) {
      _(M);
    }
  });
}
function Xh(u) {
  return { revision: u.revision, id: u.id, version: u.version, writtenAt: u.writtenAt };
}
function Jh(u, i, o) {
  setTimeout(() => {
    Es(u, i, Date.now() + js, (c, f) => {
      c.last && Cs(c.last, o) && f.put({ ...c, last: Xh(c.last) }, i);
    }).catch(() => {
    });
  }, $c);
}
function jc(u, i) {
  if (!i) return u;
  if (u === null) return;
  const o = kr(u);
  if (!(o.revision === void 0 ? u === i.predecessor : o.revision < i.revision || o.revision === i.revision && !Cs(i, o))) return u;
  if (o.version !== i.version) return;
  const f = Date.now() - i.writtenAt;
  if (i.raw !== void 0 && f >= 0 && f <= $c) return i.raw;
}
async function Zh(u, i, o, c) {
  const f = Date.now() + js, d = crypto.randomUUID();
  let g;
  for (; !g; )
    g = await Es(u, i, f, (S, T) => {
      const j = o(), _ = kr(j);
      let R = S.last;
      if (S.intent) {
        if (!Cs(S.intent, _)) return;
        R = { ...S.intent, version: _.version, writtenAt: Date.now() };
      }
      const M = jc(j, R);
      if (M === void 0) return;
      const N = Math.max(R?.revision ?? 0, kr(M).revision ?? 0) + 1;
      if (!Number.isSafeInteger(N)) throw an();
      const L = { revision: N, id: d };
      return T.put({ last: R, intent: L }, i), L;
    }), g || await new Promise((S) => setTimeout(S, 25));
  let k = !1;
  try {
    const S = await Es(u, i, f, (T, j) => {
      if (T.intent?.id !== g.id) throw an();
      const _ = o(), R = jc(_, T.last);
      if (R === void 0) throw an();
      const M = kr(R);
      if ((M.revision ?? 0) >= g.revision) throw an();
      k = !0;
      const N = c(R, g.revision, g.id);
      if (N === void 0) {
        j.put({ last: T.last }, i);
        return;
      }
      const L = kr(N);
      if (!Cs(g, L)) throw an();
      const I = R !== _ ? T.last?.predecessor : M.revision === void 0 ? _ ?? void 0 : void 0, Y = { ...g, raw: N, predecessor: I, version: L.version, writtenAt: Date.now() };
      return j.put({ last: Y }, i), Y;
    });
    S && Jh(u, i, S);
  } catch (S) {
    throw k || Es(u, i, Date.now() + js, (T, j) => {
      T.intent?.id === g.id && j.put({ last: T.last }, i);
    }).catch(() => {
    }), S;
  }
}
async function bh(u, i, o, c) {
  async function f() {
    await Zh(await Gh(), u, i, o);
  }
  if (!c) return f();
  const d = new AbortController();
  let g = !1, k;
  try {
    await new Promise((S, T) => {
      k = setTimeout(() => {
        T(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), d.abort();
      }, Qh), c.request(u, { signal: d.signal }, () => {
        if (!d.signal.aborted)
          return g = !0, clearTimeout(k), f().then(S, T);
      }).catch(T);
    });
  } catch (S) {
    if (clearTimeout(k), g || d.signal.aborted) throw S;
    await f();
  }
}
const ep = 4e3, Cc = 12, tp = 1500;
function np(u, i) {
  const o = u.left + u.stickyLeft, c = u.right;
  let f = 0;
  if (i.left < o ? f = i.left - o - Cc : i.right > c && (f = i.right - c + Cc), f === 0) return null;
  const d = Math.max(0, Math.min(u.maxScroll, u.scrollLeft + f));
  return Math.abs(d - u.scrollLeft) < 1 ? null : d;
}
function rp(u, i) {
  return i.right <= u.left + u.stickyLeft || i.left >= u.right;
}
function ip(u, i, o, { stickySelector: c, enabled: f = !0, playback: d } = {}) {
  const g = Me.useRef(0), k = Me.useRef(!1), S = Me.useRef(""), T = Me.useRef(0), j = Me.useRef(d);
  Me.useEffect(() => {
    const _ = u.current;
    if (!_ || !f) return;
    const R = () => {
      g.current = Date.now() + ep;
    }, M = () => {
      k.current = !0, R();
    }, N = () => {
      k.current && (k.current = !1, R());
    }, L = (I) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(I.key) && R();
    };
    return _.addEventListener("pointerdown", M, { passive: !0 }), _.addEventListener("touchstart", M, { passive: !0 }), _.addEventListener("wheel", R, { passive: !0 }), _.addEventListener("keydown", L), window.addEventListener("pointerup", N, { passive: !0 }), window.addEventListener("pointercancel", N, { passive: !0 }), window.addEventListener("touchend", N, { passive: !0 }), window.addEventListener("touchcancel", N, { passive: !0 }), () => {
      _.removeEventListener("pointerdown", M), _.removeEventListener("touchstart", M), _.removeEventListener("wheel", R), _.removeEventListener("keydown", L), window.removeEventListener("pointerup", N), window.removeEventListener("pointercancel", N), window.removeEventListener("touchend", N), window.removeEventListener("touchcancel", N);
    };
  }, [u, f]), Me.useLayoutEffect(() => {
    const _ = d !== void 0 && !!d && d !== j.current;
    j.current = d, _ && !k.current && (g.current = 0);
  }, [d]), Me.useLayoutEffect(() => {
    d === void 0 && S.current === "" && o !== "" && Date.now() - T.current > tp && !k.current && (g.current = 0), S.current !== "" && o === "" && (T.current = Date.now()), S.current = o;
    const _ = u.current;
    if (!_ || !f || !o || k.current || Date.now() < g.current) return;
    const R = _.querySelector(i);
    if (!R) return;
    const M = _.getBoundingClientRect(), N = R.getBoundingClientRect(), L = c ? _.querySelector(c) : null, I = L && getComputedStyle(L).position === "sticky" ? L.getBoundingClientRect().width : 0, Y = {
      left: M.left,
      right: M.left + _.clientWidth,
      scrollLeft: _.scrollLeft,
      maxScroll: _.scrollWidth - _.clientWidth,
      stickyLeft: I
    }, O = np(Y, N);
    if (O === null) return;
    const b = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || rp(Y, N);
    typeof _.scrollTo == "function" ? _.scrollTo({ left: O, behavior: b ? "auto" : "smooth" }) : _.scrollLeft = O;
  }, [u, i, o, c, f, d]);
}
const sp = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), lp = ["e", "B", "G", "D", "A", "E"];
function op({ string: u }) {
  return /* @__PURE__ */ p.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ p.jsxs("span", { children: [
      u + 1,
      " · ",
      /* @__PURE__ */ p.jsx("strong", { children: lp[u] })
    ] }),
    u === 0 ? /* @__PURE__ */ p.jsx("small", { children: "ohuin" }) : u === 5 ? /* @__PURE__ */ p.jsx("small", { children: "paksuin" }) : null
  ] });
}
const ap = (u) => ({ "--string-thickness": 1.25 + u * 0.45 + "px" }), up = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function cp({ min: u, max: i }) {
  return /* @__PURE__ */ p.jsx("thead", { children: /* @__PURE__ */ p.jsxs("tr", { children: [
    /* @__PURE__ */ p.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - u + 1 }, (o, c) => {
      const f = u + c;
      return /* @__PURE__ */ p.jsxs("th", { scope: "col", className: f === 0 ? "open-fret" : "", children: [
        f,
        f > 0 && f % 12 === 0 ? /* @__PURE__ */ p.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : sp.has(f) ? /* @__PURE__ */ p.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, f);
    })
  ] }) });
}
function fp({ area: u, marks: i = [], mutedStrings: o = [], disabled: c = !1, onAnswer: f, caption: d = "Otelauta", follow: g = "hints", playback: k }) {
  const S = { "--cols": u.max - u.min + 1 }, { strings: T, min: j, max: _ } = u, [R, M] = Me.useState({ string: Math.min(...T), fret: j }), N = Me.useRef(null), L = new Map(i.map((Q) => [si(Q), Q])), I = i.map((Q) => `${si(Q)}${Q.kind}`).join(",");
  Me.useEffect(() => {
    if (g !== "hints") return;
    const Q = N.current, H = Q?.querySelector(".target, .anchor");
    Q && H && (Q.scrollLeft += H.getBoundingClientRect().left - Q.getBoundingClientRect().left - Q.clientWidth / 2 + H.clientWidth / 2);
  }, [I, g]), Me.useEffect(() => {
    g === "playing" && N.current && (N.current.scrollLeft = 0);
  }, [g, j, _]);
  const Y = i.find((Q) => Q.kind === "playing");
  ip(N, ".playing", Y ? si(Y) : "", { stickySelector: "tbody th", enabled: g === "playing", playback: k });
  const [O, K] = Me.useState({ left: !1, right: !1 });
  Me.useEffect(() => {
    const Q = N.current;
    if (!Q) return;
    const H = () => {
      const he = Q.scrollLeft > 2, Ne = Q.scrollLeft + Q.clientWidth < Q.scrollWidth - 2;
      K((xe) => xe.left === he && xe.right === Ne ? xe : { left: he, right: Ne });
    };
    H(), Q.addEventListener("scroll", H, { passive: !0 });
    const re = typeof ResizeObserver > "u" ? null : new ResizeObserver(H);
    return re?.observe(Q), () => {
      Q.removeEventListener("scroll", H), re?.disconnect();
    };
  }, [I, j, _]);
  const b = T.includes(R.string) && R.fret >= j && R.fret <= _ ? R : { string: Math.min(...T), fret: j };
  return /* @__PURE__ */ p.jsxs("div", { className: "fret-wrap" + (O.left ? " more-left" : "") + (O.right ? " more-right" : ""), children: [
    (O.left || O.right) && /* @__PURE__ */ p.jsxs("p", { className: "fret-scroll-hint", children: [
      O.left && /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      O.left && O.right ? "molemmilla puolilla" : O.right ? "oikealla" : "vasemmalla",
      O.right && /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ p.jsx("div", { ref: N, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ p.jsxs("table", { className: "practice-board", style: S, children: [
      /* @__PURE__ */ p.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ p.jsx(cp, { min: j, max: _ }),
      /* @__PURE__ */ p.jsx("tbody", { children: Ac.OPEN_PITCHES.map((Q, H) => /* @__PURE__ */ p.jsxs("tr", { className: T.includes(H) ? "" : "unused", style: ap(H), children: [
        /* @__PURE__ */ p.jsxs("th", { scope: "row", "aria-label": `${H + 1}. kieli: ${_o[H]}${o.includes(H) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ p.jsx(op, { string: H }),
          o.includes(H) && /* @__PURE__ */ p.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        sh([H], j, _).map((re) => {
          const he = L.get(si(re)), Ne = `${_o[H]}-kieli, ${rh(re.fret)}`;
          return /* @__PURE__ */ p.jsx("td", { className: `${re.fret === 0 ? "open-fret " : ""}${he ? he.kind === "answer" ? "target" : he.kind : ""}`, children: /* @__PURE__ */ p.jsx(
            "button",
            {
              type: "button",
              "data-string": H,
              "data-fret": re.fret,
              tabIndex: b.string === H && b.fret === re.fret ? 0 : -1,
              onFocus: () => M(re),
              onKeyDown: (xe) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(xe.key)) return;
                xe.preventDefault();
                const We = [...T].sort((Ke, Pe) => Ke - Pe), De = We.indexOf(H), Re = xe.key === "ArrowUp" ? We[Math.max(0, De - 1)] : xe.key === "ArrowDown" ? We[Math.min(We.length - 1, De + 1)] : H, Be = xe.key === "Home" ? j : xe.key === "End" ? _ : Math.max(j, Math.min(_, re.fret + (xe.key === "ArrowRight" ? 1 : xe.key === "ArrowLeft" ? -1 : 0)));
                xe.currentTarget.closest("table")?.querySelector(`button[data-string="${Re}"][data-fret="${Be}"]`)?.focus();
              },
              disabled: c || !T.includes(H),
              "aria-label": Ne + (he ? `, ${up[he.kind]}${he.label ? " " + he.label : ""}` : ""),
              onClick: () => f?.(re),
              children: he ? /* @__PURE__ */ p.jsx("span", { className: "dot", children: he.label || "●" }) : null
            }
          ) }, re.fret);
        })
      ] }, H)) })
    ] }) })
  ] });
}
const wr = (u, i = 1) => u.toFixed(i).replace(".", ","), yr = (u) => {
  const i = Math.round(xs(u));
  return `${i < 0 ? "−" : ""}${Math.abs(i)} dB`;
}, Vc = (u) => (u > 0 ? "+" : u < 0 ? "−" : "±") + wr(Math.abs(u), 0);
function xo({ s: u, game: i }) {
  const o = u.devices.some((c) => c.id === u.device);
  return /* @__PURE__ */ p.jsxs("div", { className: "riff-device", children: [
    /* @__PURE__ */ p.jsx("label", { htmlFor: "riff-device", children: "Äänitulo" }),
    /* @__PURE__ */ p.jsxs("select", { id: "riff-device", value: o || !u.device ? u.device : "", onChange: (c) => i.setDevice(c.target.value), children: [
      /* @__PURE__ */ p.jsx("option", { value: "", children: "Järjestelmän oletus" }),
      u.devices.map((c) => /* @__PURE__ */ p.jsx("option", { value: c.id, children: c.label }, c.id))
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "riff-help", "data-testid": "mic-device", children: [
      u.micInfo ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        "Käytössä: ",
        /* @__PURE__ */ p.jsx("strong", { children: u.micInfo.label || "nimetön äänitulo" }),
        " · ",
        u.micInfo.channels,
        " ",
        u.micInfo.channels === 1 ? "kanava" : "kanavaa",
        " · ",
        wr(u.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      u.micInfo?.fallback && /* @__PURE__ */ p.jsx(p.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !u.devices.length && u.micInfo && /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const dp = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, Nc = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, Mc = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, hp = { game: "riffiyritykseen", "mic-check": "mikrofonitestiin", "not-routed": "ei välitetty (ei vastausvuoroa)" };
function pp({ s: u }) {
  const i = u.diag;
  if (!i) return /* @__PURE__ */ p.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const o = i.frame, c = i.pluck, f = o.rms >= i.minRms, d = Math.max(0, Math.min(100, (xs(o.rms) + 60) / 60 * 100)), g = Math.max(0, Math.min(100, (xs(i.minRms) + 60) / 60 * 100)), k = (S, T, j, _) => /* @__PURE__ */ p.jsxs("li", { className: S ? "ok" : "no", "data-testid": `diag-${_}`, children: [
    /* @__PURE__ */ p.jsxs("strong", { children: [
      /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: S ? "●" : "○" }),
      " ",
      T
    ] }),
    /* @__PURE__ */ p.jsx("span", { children: j })
  ] });
  return /* @__PURE__ */ p.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ p.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(xs(o.rms)), children: [
      /* @__PURE__ */ p.jsx("span", { className: "fill", style: { width: d + "%" } }),
      /* @__PURE__ */ p.jsx("span", { className: "threshold", style: { left: g + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ p.jsxs("ol", { className: "riff-stages", children: [
      k(f, "1. Ääntä mikrofonista", /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        yr(o.rms),
        " (kynnys ",
        yr(i.minRms),
        ")",
        o.levels.length > 1 ? ` · kanavat ${o.levels.map(yr).join(" / ")}, analysoidaan kanavaa ${o.channel + 1}` : "",
        o.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      k(o.status === "pitch" || o.status === "off-pitch", "2. Sävelkorkeus", o.frequency ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        wr(o.frequency),
        " Hz · ",
        o.midi !== void 0 ? `${Ye(o.midi)} (MIDI ${o.midi})` : "–",
        " · ",
        o.cents !== void 0 ? `${Vc(o.cents)} snt` : "",
        " · selkeys ",
        Math.round((o.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        dp[o.status],
        o.clarity ? ` Selkeys ${Math.round(o.clarity * 100)} %.` : ""
      ] }), "pitch"),
      k(
        !!c.candidate && c.reason === "stabilizing" || !!c.last && c.reason === null,
        "3. Vakaa sävel",
        c.candidate ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          Ye(c.candidate.midi),
          ": ",
          Math.round(c.candidate.heldMs),
          " / 240 ms"
        ] }) : c.reason ? Nc[c.reason] : "–",
        "stable"
      ),
      k(c.armed, "4. Uusi näppäily", /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        c.armed ? `Valmis hyväksymään (${Mc[c.armedBy]}).` : c.reason ? Nc[c.reason] : "Odotetaan uutta näppäystä.",
        c.last && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ p.jsx("strong", { children: Ye(c.last.midi) }),
          " (",
          Mc[c.last.armedBy],
          "), näppäilyjä ",
          c.count,
          "."
        ] })
      ] }), "pluck"),
      k(i.routed.last?.route === "game", "5. Välitetty pelille", i.routed.last ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        Ye(i.routed.last.midi),
        " → ",
        hp[i.routed.last.route],
        " · yhteensä ",
        i.routed.count
      ] }) : "Ei vielä näppäilyjä.", "routed")
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "riff-help", children: [
      "Taustakohina ",
      u.noise ? `${yr(u.noise.noise)} → äänikynnys ${yr(u.minRms)}` : `ei mitattu, oletuskynnys ${yr(u.minRms)}`,
      ". Diagnostiikka ei lähetä mitään peliin."
    ] })
  ] });
}
const mp = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function vp({ s: u, game: i }) {
  const o = u.tuner, c = o?.cents ?? 0, f = o && ["flat", "in-tune", "sharp"].includes(o.status), d = 50 + Math.max(-50, Math.min(50, c));
  return /* @__PURE__ */ p.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ p.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ p.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": u.tunerTarget === null, onClick: () => i.setTunerTarget(null), children: "Auto" }),
      Ts.map((g) => /* @__PURE__ */ p.jsxs("button", { type: "button", "aria-pressed": u.tunerTarget === g.midi, onClick: () => i.setTunerTarget(g.midi), children: [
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
        wr(440 * 2 ** ((o.target.midi - 69) / 12), 2),
        " Hz)",
        o.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ p.jsx("p", { className: "value", "data-testid": "tuner-cents", children: f ? `${Vc(c)} senttiä` : "–" }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ p.jsx("span", { className: "zone", style: { left: `${50 - Ss}%`, width: `${Ss * 2}%` } }),
        f && /* @__PURE__ */ p.jsx("span", { className: "needle", style: { left: d + "%" } }),
        /* @__PURE__ */ p.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ p.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ p.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ p.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: o?.status === "far" && o.heardMidi !== void 0 ? `Kuulen ${Ye(o.heardMidi)} (${wr(o.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${o.target.name}. Tarkista, että soitat oikeaa kieltä.` : mp[o?.status ?? "no-signal"] }),
      o?.frequency && o.status !== "far" && /* @__PURE__ */ p.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        wr(o.frequency, 2),
        " Hz",
        o.heardMidi !== void 0 ? ` · lähin sävel ${Ye(o.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      Ss,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin peli, mutta sen lukemat eivät koskaan mene peliin."
    ] })
  ] });
}
const yp = { strings: To, min: Ph, max: Lh, fixed: "" }, gp = (u) => u.level.strings, kp = {
  manual: "Peli on tauolla.",
  background: "Peli pysähtyi, koska välilehti siirtyi taustalle. Mikrofoni ja äänet on suljettu.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite ja jatka."
}, wp = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, Rc = { pending: "", red: "✗", green: "✓", yellow: "↻" };
function Pc(u) {
  const i = u.heard;
  return i ? i.status === "silent" ? "alle äänikynnyksen" : i.status === "pitch" && i.midi !== void 0 ? Ye(i.midi) : i.status === "off-pitch" && i.midi !== void 0 ? `${Ye(i.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function xp(u) {
  const i = /* @__PURE__ */ new Map();
  return u.riff.spots.forEach((o, c) => {
    const f = { ...o, midi: u.riff.midi[c] }, d = si(f), g = i.get(d);
    i.set(d, { ...f, kind: u.playing === c ? "playing" : g?.kind ?? "answer", label: g ? `${g.label}·${c + 1}` : String(c + 1) });
  }), [...i.values()];
}
const So = (u) => `${qe[u - 1]?.name ?? `Kotitreeni ${u}`} – ${qe[u - 1]?.title ?? ""}`;
function Sp({ s: u }) {
  const i = u.riff.midi.length;
  return /* @__PURE__ */ p.jsx("ol", { className: "riff-slots", "aria-label": `Ratkaistu ${u.index} / ${i} säveltä`, "data-testid": "slots", children: u.riff.midi.map((o, c) => {
    const f = u.marks[c] ?? "pending", d = u.modelPlaying && u.playing === c, g = (f === "pending" || f === "red") && c === u.index && u.phase === "listening", k = f === "pending" && u.memory[c] != null, S = f === "green" || f === "yellow" ? Ye(o) : d ? "♪" : k ? Ye(u.memory[c]) : Rc[f] || (g ? "?" : "");
    return /* @__PURE__ */ p.jsxs(
      "li",
      {
        className: `${f}${g ? " current" : ""}${d ? " model" : ""}${k ? " memory" : ""}`,
        "data-mark": f,
        "aria-label": `${c + 1}. sävel: ${wp[f]}${k ? `, muistivihje ${Ye(u.memory[c])}` : ""}${g ? ", vuorossa" : ""}`,
        children: [
          /* @__PURE__ */ p.jsx("span", { className: "slot-note", "aria-hidden": "true", children: S }),
          (f === "green" || f === "yellow") && /* @__PURE__ */ p.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: Rc[f] })
        ]
      },
      c
    );
  }) });
}
function Ep({ game: u }) {
  const i = Me.useSyncExternalStore(u.subscribe, u.getState), [o, c] = Me.useState(null), f = Me.useRef(), d = ["ready", "model-playing", "output-settling", "listening", "success", "retry", "paused"].includes(i.phase), g = d ? "play" : i.phase, k = Me.useRef(null), S = Me.useRef(null), T = Me.useRef(g);
  Me.useEffect(() => {
    T.current !== g && (g === "level-complete" ? S.current?.focus() : k.current?.focus()), T.current = g;
  }, [g]), Me.useEffect(() => {
    const O = () => {
      document.visibilityState === "hidden" && u.pause("background");
    }, K = () => u.stop(), b = () => {
      u.refreshDevices();
    };
    return document.addEventListener("visibilitychange", O), window.addEventListener("pagehide", K), navigator.mediaDevices?.addEventListener?.("devicechange", b), () => {
      document.removeEventListener("visibilitychange", O), window.removeEventListener("pagehide", K), navigator.mediaDevices?.removeEventListener?.("devicechange", b), clearTimeout(f.current);
    };
  }, [u]);
  const j = i.riff.midi.length, _ = i.input === "board", R = _ && ["ready", "listening", "success", "retry"].includes(i.phase), M = gp(i);
  function N() {
    clearTimeout(f.current), c(null), u.stop();
  }
  function L(O) {
    u.tap(O.midi) && (clearTimeout(f.current), c((K) => ({ p: O, n: (K?.n ?? 0) + 1 })), f.current = setTimeout(() => c(null), 450));
  }
  const I = [
    ...i.hint ? xp(i) : [],
    ...o && _ ? [{ ...o.p, kind: "playing", label: Ye(o.p.midi) }] : []
  ];
  if (i.phase === "idle") {
    const O = (Q) => u.progress(Q), K = O(i.input).level, b = (Q) => `${qe[O(Q).level - 1].name}, suoritettu ${O(Q).completed.length}/${qe.length}`;
    return /* @__PURE__ */ p.jsxs("section", { className: "riff-game", "data-phase": "idle", "aria-labelledby": "riff-title", children: [
      /* @__PURE__ */ p.jsxs("a", { className: "back-link riff-back", href: "kitaraharjoittelija.html?polku=otelauta", children: [
        /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: "←" }),
        " Takaisin harjoitusvalikkoon"
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "intro riff-intro", children: [
        /* @__PURE__ */ p.jsx("h1", { id: "riff-title", ref: k, tabIndex: -1, children: "Riffikaiku (beta)" }),
        /* @__PURE__ */ p.jsx("p", { children: "Kuuntele lyhyt riffi ja soita se takaisin samassa järjestyksessä. Harjoittele omaan tahtiisi." })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-next", "data-testid": "next-training", children: [
        /* @__PURE__ */ p.jsx("p", { className: "eyebrow", children: O("mic").completed.length || O("board").completed.length ? "JATKA" : "ALOITA TÄSTÄ" }),
        /* @__PURE__ */ p.jsx("h2", { children: So(K) }),
        /* @__PURE__ */ p.jsx("p", { children: "Kolme lyhyttä riffiä. Harjoituskieli näkyy korostettuna otelaudalla." })
      ] }),
      /* @__PURE__ */ p.jsx("h2", { children: "Millä soitat?" }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-choices", children: [
        /* @__PURE__ */ p.jsxs("button", { type: "button", className: "riff-choice", onClick: () => u.startMic(), children: [
          /* @__PURE__ */ p.jsx("strong", { children: "Oikea kitara" }),
          /* @__PURE__ */ p.jsx("span", { children: "Soita omalla kitaralla. Valitse äänitulo, testaa mikrofoni ja viritä halutessasi. Ääni käsitellään vain tässä selaimessa eikä sitä tallenneta." })
        ] }),
        /* @__PURE__ */ p.jsxs("button", { type: "button", className: "riff-choice", onClick: () => u.startBoard(), children: [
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
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "link", onClick: () => u.openTools("tuner"), children: "Viritin" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "link", onClick: () => u.openTools("diagnostics"), children: "Mikrofonin diagnostiikka" })
      ] })
    ] });
  }
  const Y = i.phase === "ready" ? "Kuuntele riffi aloittaaksesi." : i.phase === "model-playing" ? "Kuuntele riffi…" : i.phase === "output-settling" ? "Valmistaudu…" : i.phase === "listening" ? i.modelPlaying ? "Kuuntele riffi…" : "Sinun vuorosi!" : i.phase === "success" ? "Riffi läpäisty!" : i.phase === "retry" ? "Riffi soitettu loppuun" : i.phase === "paused" ? kp[i.pausedReason ?? "manual"] : "";
  return /* @__PURE__ */ p.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-input": i.input, "aria-labelledby": "riff-title", children: [
    !d && /* @__PURE__ */ p.jsxs("div", { className: "riff-top", children: [
      /* @__PURE__ */ p.jsx("h1", { id: "riff-title", ref: k, tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ p.jsxs("span", { children: [
        i.input === "mic" ? "Oikea kitara" : "Virtuaalikitara",
        i.micInfo && i.input === "mic" ? ` · ${i.micInfo.label}` : ""
      ] })
    ] }),
    i.phase === "permission" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", children: [
      /* @__PURE__ */ p.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa…" }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Salli mikrofoni selaimen kysymyksestä. Voit myös pelata virtuaalikitaralla." }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.startBoard(), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: N, children: "Takaisin aloitukseen" })
      ] })
    ] }),
    i.phase === "error" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", children: [
      /* @__PURE__ */ p.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: i.error }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => u.startBoard(), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.startMic(), children: "Yritä mikrofonia uudelleen" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: N, children: "Takaisin aloitukseen" })
      ] }),
      i.devices.length > 0 && /* @__PURE__ */ p.jsx(xo, { s: i, game: u })
    ] }),
    i.phase === "mic-check" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", "data-testid": "mic-setup", children: [
      /* @__PURE__ */ p.jsx("h2", { children: "Oikea kitara: valmistelu" }),
      /* @__PURE__ */ p.jsx(xo, { s: i, game: u }),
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
        /* @__PURE__ */ p.jsx("strong", { "data-testid": "heard", children: Pc(i) })
      ] }),
      i.feedback && /* @__PURE__ */ p.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", "data-testid": "feedback", children: i.feedback.text }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", disabled: i.check === "waiting", onClick: () => u.continueAfterCheck(), children: i.check === "other" ? "Aloita silti harjoitus" : "Aloita harjoitus" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.openTools("tuner"), children: "Viritä kitara (valinnainen)" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.openTools("diagnostics"), children: "Mikrofonin diagnostiikka" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.switchInput("board"), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: N, children: "Takaisin aloitukseen" })
      ] }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Jos sävel ei tunnistu, avaa diagnostiikka: se näyttää, tuleeko ääntä, tunnistuuko sävelkorkeus ja hyväksytäänkö näppäily." })
    ] }),
    i.phase === "tools" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", "data-testid": "tools", children: [
      /* @__PURE__ */ p.jsxs("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": i.tool === "tuner", onClick: () => u.setTool("tuner"), children: "Viritin" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": i.tool === "diagnostics", onClick: () => u.setTool("diagnostics"), children: "Diagnostiikka" })
      ] }),
      /* @__PURE__ */ p.jsx(xo, { s: i, game: u }),
      i.calibrating && /* @__PURE__ */ p.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
      i.feedback && !i.calibrating && /* @__PURE__ */ p.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", children: i.feedback.text }),
      i.tool === "tuner" ? /* @__PURE__ */ p.jsx(vp, { s: i, game: u }) : /* @__PURE__ */ p.jsx(pp, { s: i }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => u.startFromTools(), children: "Aloita harjoitus" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.closeTools(), children: "Takaisin" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.calibrate(), disabled: i.calibrating, children: "Mittaa taustakohina uudelleen" })
      ] })
    ] }),
    i.phase === "levels" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", "data-testid": "levels", children: [
      /* @__PURE__ */ p.jsx("h2", { children: "Kotitreenit" }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Jokainen kotitreeni harjoittaa yhtä kieltä kolmella riffillä. Seuraava avautuu edellisen suorittamisesta." }),
      /* @__PURE__ */ p.jsx("ol", { className: "riff-levels", children: qe.map((O) => {
        const K = i.completedLevels.includes(O.number), b = i.unlockedLevels.includes(O.number), Q = u.progress(i.input).level === O.number;
        return /* @__PURE__ */ p.jsxs("li", { className: K ? "done" : b ? "open" : "locked", children: [
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsxs("strong", { children: [
              O.name,
              " – ",
              O.title
            ] }),
            /* @__PURE__ */ p.jsx("span", { children: K ? "suoritettu" : Q ? "kesken" : b ? "avattu" : "lukittu" })
          ] }),
          b && /* @__PURE__ */ p.jsx("button", { type: "button", className: Q ? "primary" : "", onClick: () => u.chooseLevel(O.number, K && !Q), children: Q ? "Jatka" : K ? "Harjoittele uudelleen" : "Aloita" })
        ] }, O.number);
      }) }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Muiden kielten kotitreenit tulevat myöhemmin." }),
      /* @__PURE__ */ p.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ p.jsx("button", { type: "button", onClick: N, children: "Takaisin aloitukseen" }) })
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
        i.level.number < qe.length && /* @__PURE__ */ p.jsxs("button", { type: "button", className: "primary", onClick: () => u.continueLevel(), children: [
          "Jatka: ",
          qe[i.level.number].name
        ] }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.repeatLevel(), children: "Harjoittele uudelleen" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.openLevels(), children: "Kotitreenit" })
      ] }),
      /* @__PURE__ */ p.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ p.jsx("button", { type: "button", onClick: N, children: "Takaisin aloitukseen" }) })
    ] }),
    d && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ p.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ p.jsx("p", { className: "riff-brand", children: "Riffikaiku (beta)" }),
        /* @__PURE__ */ p.jsx("h1", { id: "riff-title", ref: k, tabIndex: -1, "data-testid": "level-heading", children: i.tutorial ? `${qe[0].name} · Opastus` : `${i.level.name} · Riffi ${i.riffNumber}/${i.level.riffs.length}` }),
        /* @__PURE__ */ p.jsx("p", { className: "riff-name", children: i.tutorial ? "Kaksi säveltä" : i.riff.title })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-turn", children: [
        /* @__PURE__ */ p.jsx("p", { className: `riff-status ${i.phase === "listening" && !i.modelPlaying ? "turn" : i.phase === "success" ? "good" : ""}`, role: "status", "data-testid": "riff-status", children: Y }),
        /* @__PURE__ */ p.jsx("p", { className: "riff-instruction", "data-testid": "instruction", children: i.level.instruction })
      ] }),
      /* @__PURE__ */ p.jsx(Sp, { s: i }),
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
        /* @__PURE__ */ p.jsx("strong", { "data-testid": "heard", children: i.modelPlaying ? "tauolla mallin ajan" : Pc(i) })
      ] }),
      i.hint && /* @__PURE__ */ p.jsxs("div", { className: "riff-hint", "data-testid": "hint", children: [
        /* @__PURE__ */ p.jsxs("p", { children: [
          /* @__PURE__ */ p.jsx("strong", { children: "Sävelet:" }),
          " ",
          i.riff.midi.map(Ye).join(" – ")
        ] }),
        /* @__PURE__ */ p.jsx("p", { children: i.riff.tip })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: `riff-board ${M.length < To.length ? "has-focus" : ""} ${M.map((O) => `focus-s${O}`).join(" ")}`, "data-testid": "board", children: [
        M.length < To.length && /* @__PURE__ */ p.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
          /* @__PURE__ */ p.jsx("span", { className: "swatch", "aria-hidden": "true" }),
          " Harjoituskieli: ",
          M.map((O) => `${_o[O]}-kieli`).join(" ja "),
          M.length === 1 ? ` (${_p(M[0])})` : ""
        ] }),
        /* @__PURE__ */ p.jsx(
          fp,
          {
            area: yp,
            marks: I,
            disabled: !R,
            onAnswer: L,
            caption: _ ? R ? "Virtuaalikitara: kaikki kuusi kieltä, nauhat 0–5" : "Virtuaalikitara: odota mallin loppuun" : "Otelauta: soita oikealla kitaralla (mikrofoni kuulee vain sävelkorkeuden)"
          }
        )
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        i.phase === "paused" && /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => u.resume(), children: "Jatka" }),
        i.phase === "success" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => u.next(), children: i.tutorial ? `Aloita ${qe[0].name}` : "Seuraava riffi" }),
          !i.tutorial && /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => u.playAgain(), children: "Soita uudelleen" })
        ] }),
        i.phase === "retry" && /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => u.retry(), children: "Yritä uudelleen" }),
        i.phase !== "paused" && /* @__PURE__ */ p.jsx(
          "button",
          {
            type: "button",
            className: ["ready", "listening", "output-settling", "model-playing"].includes(i.phase) ? "primary" : "",
            onClick: () => u.listen(),
            "aria-pressed": i.modelPlaying,
            "data-testid": "listen",
            children: i.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi"
          }
        ),
        i.phase !== "paused" && /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": i.hint, onClick: () => u.toggleHint(), children: i.hint ? "Piilota vihje" : "Vihje" })
      ] }),
      /* @__PURE__ */ p.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ p.jsx("button", { type: "button", onClick: N, children: "Lopeta harjoitus" }) })
    ] })
  ] });
}
function _p(u) {
  return ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"][u];
}
const Eo = "musiikin-kartta:riffikaiku:v1", Tp = ["mic", "board"], Uc = "kotitreenit", Hc = () => ({
  version: 1,
  structure: Uc,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] }
}), ui = (u) => typeof u == "number" && Number.isFinite(u) && u >= 0, Wc = (u) => u === "mic" || u === "board", No = (u) => Number.isInteger(u) && qe.some((i) => i.number === u), jp = (u) => {
  const i = u;
  return !!i && typeof i == "object" && ui(i.done) && ui(i.solo) && ui(i.lastAt) && i.solo <= i.done && (i.passed === void 0 || ui(i.passed) && i.passed <= i.done && i.solo <= i.passed);
}, Cp = (u) => {
  const i = u;
  return !!i && typeof i == "object" && typeof i.riff == "string" && Wc(i.input) && typeof i.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((o) => ui(i[o])) && (i.passed === void 0 || typeof i.passed == "boolean") && (i.level === void 0 || Number.isInteger(i.level) && i.level > 0);
};
function Np(u) {
  const i = Hc();
  if (!u) return i;
  let o;
  try {
    o = JSON.parse(u);
  } catch {
    return i;
  }
  const c = o;
  if (!c || c.version !== 1) return i;
  i.tutorialDone = c.tutorialDone === !0, i.fullBoard = c.fullBoard === !0, typeof c.device == "string" && (i.device = c.device.slice(0, 256)), Wc(c.input) && (i.input = c.input);
  const f = c.structure !== Uc;
  for (const d of Tp) {
    const g = c.stats?.[d];
    if (g && typeof g == "object")
      for (const [T, j] of Object.entries(g)) jp(j) && (i.stats[d][T] = { ...j });
    const k = c.run?.[d];
    if (f) {
      k && k.level === 1 && Array.isArray(k.passed) && (i.run[d] = { level: 1, passed: qe[0].riffs.map((T) => T.id).filter((T) => k.passed.includes(T)) });
      continue;
    }
    if (k && No(k.level) && Array.isArray(k.passed)) {
      const T = qe.find((j) => j.number === k.level).riffs.map((j) => j.id);
      i.run[d] = { level: k.level, passed: T.filter((j) => k.passed.includes(j)) };
    }
    const S = c.levels?.[d];
    Array.isArray(S) && (i.levels[d] = [...new Set(S.filter(No))].sort((T, j) => T - j));
  }
  return Array.isArray(c.results) && (i.results = c.results.filter(Cp).slice(-300).map((d) => f && !d.legacy ? { ...d, legacy: !0 } : d)), i;
}
class Mp {
  constructor(i, o) {
    this.storage = i, this.locks = o, this.data = Hc(), this.data = this.read().data;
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
  memoryOnly = !1;
  current() {
    if (!this.storage || this.memoryOnly) return null;
    try {
      return this.storage.getItem(Eo);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(i = this.current()) {
    if (!this.storage || this.memoryOnly) return { data: this.data, fields: null };
    try {
      const o = i === null ? {} : JSON.parse(i);
      if (o && typeof o == "object" && (i === null || o.version === 1))
        return { data: Np(i), fields: o };
    } catch {
    }
    return { data: this.data, fields: null };
  }
  change(i, o) {
    const c = this.pendingWrites ? null : this.read();
    c && (this.data = c.data);
    const f = i(this.data);
    if (f === void 0) return;
    if (!this.ordered || !this.storage || this.memoryOnly)
      return this.save(c?.fields ?? null, this.data), o?.(f), f;
    this.pendingWrites++;
    let d = f, g;
    return bh(Eo, () => this.current(), (j, _, R) => {
      const M = this.read(j), N = M.fields ? i(M.data) : void 0;
      if (N === void 0) {
        M.fields ? g = M.data : this.warnGame();
        return;
      }
      d = N;
      const L = this.save(M.fields, M.data, _, R);
      return L !== void 0 && (g = M.data), L;
    }, this.locks).catch(() => this.warnGame()).then(() => {
      this.pendingWrites--, !this.pendingWrites && !this.memoryOnly && g && (this.data = g), o?.(d);
    }), f;
  }
  get ordered() {
    return !!this.locks || typeof window < "u";
  }
  warnGame() {
    this.memoryOnly = !0, this.warning = "Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tulokset voivat kadota, kun suljet sivun.", this.listeners.forEach((i) => i());
  }
  save(i, o, c, f) {
    if (!i || !this.storage) {
      this.warnGame();
      return;
    }
    try {
      const d = JSON.stringify(qh({ ...i, ...o }, c, f));
      return this.storage.setItem(Eo, d), d;
    } catch {
      this.warnGame();
    }
  }
  changeSetting(i, o) {
    this.change((c) => {
      if (c[i] !== o)
        return c[i] = o, !0;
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
    const o = Math.max(this.data.run[i].level, ...this.data.levels[i].map((c) => c + 1));
    return qe.map((c) => c.number).filter((c) => c <= o);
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
    return this.level(i).riffs.find((c) => !o.passed.includes(c.id)) ?? null;
  }
  /** Aloittaa tason alusta (uusi kierros). Läpäistyt tasot säilyvät. */
  startLevel(i, o) {
    No(o) && this.change((c) => (c.run[i] = { level: o, passed: [] }, !0));
  }
  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(i, o) {
    return this.change((c) => {
      if (i.riff === ai.id)
        return c.tutorialDone = !0, { levelComplete: !1, firstPass: !1, firstStar: !1, newBest: !1 };
      const { input: f } = i, d = i.passed === !0, g = c.stats[f], k = g[i.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, S = d && !i.hint, T = d && (k.passed ?? 0) === 0, j = S && k.solo === 0, _ = k.best !== void 0 && i.wrong < k.best, R = k.best === void 0 ? i.wrong : Math.min(k.best, i.wrong);
      g[i.riff] = {
        ...k,
        done: k.done + 1,
        passed: (k.passed ?? 0) + (d ? 1 : 0),
        solo: k.solo + (S ? 1 : 0),
        lastAt: i.at,
        best: R
      }, c.results = [...c.results, { ...i, level: i.level ?? Ah(i.riff)?.number }].slice(-300);
      let M = !1;
      const N = c.run[f], L = qe.find((I) => I.number === N.level);
      return d && L.riffs.some((I) => I.id === i.riff) && !N.passed.includes(i.riff) && (N.passed = L.riffs.map((I) => I.id).filter((I) => I === i.riff || N.passed.includes(I)), N.passed.length === L.riffs.length && (M = !0, c.levels[f].includes(L.number) || (c.levels[f] = [...c.levels[f], L.number].sort((I, Y) => I - Y)))), { levelComplete: M, firstPass: T, firstStar: j, newBest: _ };
    }, o);
  }
}
function Rp() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
function Pp() {
  const [u] = Me.useState(() => new Mp(Rp(), navigator.locks)), [i] = Me.useState(() => new Kh(new Mh(), u)), o = Me.useSyncExternalStore(u.subscribe, u.getWarning);
  return Me.useEffect(() => () => {
    i.stop();
  }, [i]), /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    o && /* @__PURE__ */ p.jsx("p", { role: "status", className: "riff-help", children: o }),
    /* @__PURE__ */ p.jsx(Ep, { game: i })
  ] });
}
window.addEventListener("pagehide", () => xh());
const Lc = document.getElementById("riffikaiku");
Lc && Yd.createRoot(Lc).render(/* @__PURE__ */ p.jsx(Me.StrictMode, { children: /* @__PURE__ */ p.jsx(Pp, {}) }));
//# sourceMappingURL=app.js.map
