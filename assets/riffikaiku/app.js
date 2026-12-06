function Id(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var oo = { exports: {} }, ni = {}, ao = { exports: {} }, we = {};
var lc;
function Od() {
  if (lc) return we;
  lc = 1;
  var c = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), f = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), k = /* @__PURE__ */ Symbol.for("react.context"), g = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), T = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), E = Symbol.iterator;
  function P(y) {
    return y === null || typeof y != "object" ? null : (y = E && y[E] || y["@@iterator"], typeof y == "function" ? y : null);
  }
  var z = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, L = Object.assign, N = {};
  function A(y, C, ue) {
    this.props = y, this.context = C, this.refs = N, this.updater = ue || z;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(y, C) {
    if (typeof y != "object" && typeof y != "function" && y != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, y, C, "setState");
  }, A.prototype.forceUpdate = function(y) {
    this.updater.enqueueForceUpdate(this, y, "forceUpdate");
  };
  function q() {
  }
  q.prototype = A.prototype;
  function I(y, C, ue) {
    this.props = y, this.context = C, this.refs = N, this.updater = ue || z;
  }
  var W = I.prototype = new q();
  W.constructor = I, L(W, A.prototype), W.isPureReactComponent = !0;
  var J = Array.isArray, K = Object.prototype.hasOwnProperty, U = { current: null }, ne = { key: !0, ref: !0, __self: !0, __source: !0 };
  function he(y, C, ue) {
    var de, pe = {}, me = null, D = null;
    if (C != null) for (de in C.ref !== void 0 && (D = C.ref), C.key !== void 0 && (me = "" + C.key), C) K.call(C, de) && !ne.hasOwnProperty(de) && (pe[de] = C[de]);
    var V = arguments.length - 2;
    if (V === 1) pe.children = ue;
    else if (1 < V) {
      for (var O = Array(V), Z = 0; Z < V; Z++) O[Z] = arguments[Z + 2];
      pe.children = O;
    }
    if (y && y.defaultProps) for (de in V = y.defaultProps, V) pe[de] === void 0 && (pe[de] = V[de]);
    return { $$typeof: c, type: y, key: me, ref: D, props: pe, _owner: U.current };
  }
  function Ne(y, C) {
    return { $$typeof: c, type: y.type, key: C, ref: y.ref, props: y.props, _owner: y._owner };
  }
  function xe(y) {
    return typeof y == "object" && y !== null && y.$$typeof === c;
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
          case c:
          case s:
            D = !0;
        }
    }
    if (D) return D = y, pe = pe(D), y = de === "" ? "." + Re(D, 0) : de, J(pe) ? (ue = "", y != null && (ue = y.replace(De, "$&/") + "/"), Be(pe, C, ue, "", function(Z) {
      return Z;
    })) : pe != null && (xe(pe) && (pe = Ne(pe, ue + (!pe.key || D && D.key === pe.key ? "" : ("" + pe.key).replace(De, "$&/") + "/") + y)), C.push(pe)), 1;
    if (D = 0, de = de === "" ? "." : de + ":", J(y)) for (var V = 0; V < y.length; V++) {
      me = y[V];
      var O = de + Re(me, V);
      D += Be(me, C, ue, O, pe);
    }
    else if (O = P(y), typeof O == "function") for (y = O.call(y), V = 0; !(me = y.next()).done; ) me = me.value, O = de + Re(me, V++), D += Be(me, C, ue, O, pe);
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
  var Ee = { current: null }, $ = { transition: null }, ee = { ReactCurrentDispatcher: Ee, ReactCurrentBatchConfig: $, ReactCurrentOwner: U };
  function H() {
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
  } }, we.Component = A, we.Fragment = o, we.Profiler = f, we.PureComponent = I, we.StrictMode = u, we.Suspense = _, we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ee, we.act = H, we.cloneElement = function(y, C, ue) {
    if (y == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + y + ".");
    var de = L({}, y.props), pe = y.key, me = y.ref, D = y._owner;
    if (C != null) {
      if (C.ref !== void 0 && (me = C.ref, D = U.current), C.key !== void 0 && (pe = "" + C.key), y.type && y.type.defaultProps) var V = y.type.defaultProps;
      for (O in C) K.call(C, O) && !ne.hasOwnProperty(O) && (de[O] = C[O] === void 0 && V !== void 0 ? V[O] : C[O]);
    }
    var O = arguments.length - 2;
    if (O === 1) de.children = ue;
    else if (1 < O) {
      V = Array(O);
      for (var Z = 0; Z < O; Z++) V[Z] = arguments[Z + 2];
      de.children = V;
    }
    return { $$typeof: c, type: y.type, key: pe, ref: me, props: de, _owner: D };
  }, we.createContext = function(y) {
    return y = { $$typeof: k, _currentValue: y, _currentValue2: y, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, y.Provider = { $$typeof: d, _context: y }, y.Consumer = y;
  }, we.createElement = he, we.createFactory = function(y) {
    var C = he.bind(null, y);
    return C.type = y, C;
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(y) {
    return { $$typeof: g, render: y };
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
  }, we.unstable_act = H, we.useCallback = function(y, C) {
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
var oc;
function To() {
  return oc || (oc = 1, ao.exports = Od()), ao.exports;
}
var ac;
function Dd() {
  if (ac) return ni;
  ac = 1;
  var c = To(), s = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, f = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function k(g, _, T) {
    var j, E = {}, P = null, z = null;
    T !== void 0 && (P = "" + T), _.key !== void 0 && (P = "" + _.key), _.ref !== void 0 && (z = _.ref);
    for (j in _) u.call(_, j) && !d.hasOwnProperty(j) && (E[j] = _[j]);
    if (g && g.defaultProps) for (j in _ = g.defaultProps, _) E[j] === void 0 && (E[j] = _[j]);
    return { $$typeof: s, type: g, key: P, ref: z, props: E, _owner: f.current };
  }
  return ni.Fragment = o, ni.jsx = k, ni.jsxs = k, ni;
}
var uc;
function Bd() {
  return uc || (uc = 1, oo.exports = Dd()), oo.exports;
}
var p = Bd(), Me = To(), gs = {}, uo = { exports: {} }, xt = {}, co = { exports: {} }, fo = {};
var cc;
function $d() {
  return cc || (cc = 1, (function(c) {
    function s($, ee) {
      var H = $.length;
      $.push(ee);
      e: for (; 0 < H; ) {
        var y = H - 1 >>> 1, C = $[y];
        if (0 < f(C, ee)) $[y] = ee, $[H] = C, H = y;
        else break e;
      }
    }
    function o($) {
      return $.length === 0 ? null : $[0];
    }
    function u($) {
      if ($.length === 0) return null;
      var ee = $[0], H = $.pop();
      if (H !== ee) {
        $[0] = H;
        e: for (var y = 0, C = $.length, ue = C >>> 1; y < ue; ) {
          var de = 2 * (y + 1) - 1, pe = $[de], me = de + 1, D = $[me];
          if (0 > f(pe, H)) me < C && 0 > f(D, pe) ? ($[y] = D, $[me] = H, y = me) : ($[y] = pe, $[de] = H, y = de);
          else if (me < C && 0 > f(D, H)) $[y] = D, $[me] = H, y = me;
          else break e;
        }
      }
      return ee;
    }
    function f($, ee) {
      var H = $.sortIndex - ee.sortIndex;
      return H !== 0 ? H : $.id - ee.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      c.unstable_now = function() {
        return d.now();
      };
    } else {
      var k = Date, g = k.now();
      c.unstable_now = function() {
        return k.now() - g;
      };
    }
    var _ = [], T = [], j = 1, E = null, P = 3, z = !1, L = !1, N = !1, A = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, I = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function W($) {
      for (var ee = o(T); ee !== null; ) {
        if (ee.callback === null) u(T);
        else if (ee.startTime <= $) u(T), ee.sortIndex = ee.expirationTime, s(_, ee);
        else break;
        ee = o(T);
      }
    }
    function J($) {
      if (N = !1, W($), !L) if (o(_) !== null) L = !0, Pe(K);
      else {
        var ee = o(T);
        ee !== null && Ee(J, ee.startTime - $);
      }
    }
    function K($, ee) {
      L = !1, N && (N = !1, q(he), he = -1), z = !0;
      var H = P;
      try {
        for (W(ee), E = o(_); E !== null && (!(E.expirationTime > ee) || $ && !We()); ) {
          var y = E.callback;
          if (typeof y == "function") {
            E.callback = null, P = E.priorityLevel;
            var C = y(E.expirationTime <= ee);
            ee = c.unstable_now(), typeof C == "function" ? E.callback = C : E === o(_) && u(_), W(ee);
          } else u(_);
          E = o(_);
        }
        if (E !== null) var ue = !0;
        else {
          var de = o(T);
          de !== null && Ee(J, de.startTime - ee), ue = !1;
        }
        return ue;
      } finally {
        E = null, P = H, z = !1;
      }
    }
    var U = !1, ne = null, he = -1, Ne = 5, xe = -1;
    function We() {
      return !(c.unstable_now() - xe < Ne);
    }
    function De() {
      if (ne !== null) {
        var $ = c.unstable_now();
        xe = $;
        var ee = !0;
        try {
          ee = ne(!0, $);
        } finally {
          ee ? Re() : (U = !1, ne = null);
        }
      } else U = !1;
    }
    var Re;
    if (typeof I == "function") Re = function() {
      I(De);
    };
    else if (typeof MessageChannel < "u") {
      var Be = new MessageChannel(), Ke = Be.port2;
      Be.port1.onmessage = De, Re = function() {
        Ke.postMessage(null);
      };
    } else Re = function() {
      A(De, 0);
    };
    function Pe($) {
      ne = $, U || (U = !0, Re());
    }
    function Ee($, ee) {
      he = A(function() {
        $(c.unstable_now());
      }, ee);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function($) {
      $.callback = null;
    }, c.unstable_continueExecution = function() {
      L || z || (L = !0, Pe(K));
    }, c.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ne = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return P;
    }, c.unstable_getFirstCallbackNode = function() {
      return o(_);
    }, c.unstable_next = function($) {
      switch (P) {
        case 1:
        case 2:
        case 3:
          var ee = 3;
          break;
        default:
          ee = P;
      }
      var H = P;
      P = ee;
      try {
        return $();
      } finally {
        P = H;
      }
    }, c.unstable_pauseExecution = function() {
    }, c.unstable_requestPaint = function() {
    }, c.unstable_runWithPriority = function($, ee) {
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
      var H = P;
      P = $;
      try {
        return ee();
      } finally {
        P = H;
      }
    }, c.unstable_scheduleCallback = function($, ee, H) {
      var y = c.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? y + H : y) : H = y, $) {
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
      return C = H + C, $ = { id: j++, callback: ee, priorityLevel: $, startTime: H, expirationTime: C, sortIndex: -1 }, H > y ? ($.sortIndex = H, s(T, $), o(_) === null && $ === o(T) && (N ? (q(he), he = -1) : N = !0, Ee(J, H - y))) : ($.sortIndex = C, s(_, $), L || z || (L = !0, Pe(K))), $;
    }, c.unstable_shouldYield = We, c.unstable_wrapCallback = function($) {
      var ee = P;
      return function() {
        var H = P;
        P = ee;
        try {
          return $.apply(this, arguments);
        } finally {
          P = H;
        }
      };
    };
  })(fo)), fo;
}
var fc;
function Vd() {
  return fc || (fc = 1, co.exports = $d()), co.exports;
}
var dc;
function Ud() {
  if (dc) return xt;
  dc = 1;
  var c = To(), s = Vd();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), f = {};
  function d(e, t) {
    k(e, t), k(e + "Capture", t);
  }
  function k(e, t) {
    for (f[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var g = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), _ = Object.prototype.hasOwnProperty, T = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, j = {}, E = {};
  function P(e) {
    return _.call(E, e) ? !0 : _.call(j, e) ? !1 : T.test(e) ? E[e] = !0 : (j[e] = !0, !1);
  }
  function z(e, t, n, r) {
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
  function L(e, t, n, r) {
    if (t === null || typeof t > "u" || z(e, t, n, r)) return !0;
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
  function N(e, t, n, r, i, l, a) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = a;
  }
  var A = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    A[e] = new N(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    A[t] = new N(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    A[e] = new N(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    A[e] = new N(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    A[e] = new N(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    A[e] = new N(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    A[e] = new N(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    A[e] = new N(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    A[e] = new N(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var q = /[\-:]([a-z])/g;
  function I(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      q,
      I
    );
    A[t] = new N(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(q, I);
    A[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(q, I);
    A[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    A[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), A.xlinkHref = new N("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    A[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function W(e, t, n, r) {
    var i = A.hasOwnProperty(t) ? A[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (L(t, n, i, r) && (n = null), r || i === null ? P(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var J = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, K = /* @__PURE__ */ Symbol.for("react.element"), U = /* @__PURE__ */ Symbol.for("react.portal"), ne = /* @__PURE__ */ Symbol.for("react.fragment"), he = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ne = /* @__PURE__ */ Symbol.for("react.profiler"), xe = /* @__PURE__ */ Symbol.for("react.provider"), We = /* @__PURE__ */ Symbol.for("react.context"), De = /* @__PURE__ */ Symbol.for("react.forward_ref"), Re = /* @__PURE__ */ Symbol.for("react.suspense"), Be = /* @__PURE__ */ Symbol.for("react.suspense_list"), Ke = /* @__PURE__ */ Symbol.for("react.memo"), Pe = /* @__PURE__ */ Symbol.for("react.lazy"), Ee = /* @__PURE__ */ Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var H = Object.assign, y;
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
        } catch (S) {
          var r = S;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (S) {
          r = S;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (S) {
          r = S;
        }
        e();
      }
    } catch (S) {
      if (S && r && typeof S.stack == "string") {
        for (var i = S.stack.split(`
`), l = r.stack.split(`
`), a = i.length - 1, h = l.length - 1; 1 <= a && 0 <= h && i[a] !== l[h]; ) h--;
        for (; 1 <= a && 0 <= h; a--, h--) if (i[a] !== l[h]) {
          if (a !== 1 || h !== 1)
            do
              if (a--, h--, 0 > h || i[a] !== l[h]) {
                var m = `
` + i[a].replace(" at new ", " at ");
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
      case ne:
        return "Fragment";
      case U:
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
  function O(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Z(e) {
    var t = O(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var i = n.get, l = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return i.call(this);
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
    e._valueTracker || (e._valueTracker = Z(e));
  }
  function te(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = O(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ie(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function re(e, t) {
    var n = t.checked;
    return H({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ve(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = V(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && W(e, "checked", t, !1);
  }
  function Te(e, t) {
    ge(e, t);
    var n = V(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Ie(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ie(e, t.type, V(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Qe(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Ie(e, t, n) {
    (t !== "number" || ie(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var $e = Array.isArray;
  function Xe(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + V(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, r && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function jt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return H({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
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
  function Cn(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Vt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var At, Xt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, i);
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
  }, kr = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ht).forEach(function(e) {
    kr.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Ht[t] = Ht[e];
    });
  });
  function oe(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Ht.hasOwnProperty(e) && Ht[e] ? ("" + t).trim() : t + "px";
  }
  function Jt(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = oe(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
  }
  var ae = H({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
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
  function Kn(e) {
    if (e = Vr(e)) {
      if (typeof Zt != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Ai(t), Zt(e.stateNode, e.type, t));
    }
  }
  function Qn(e) {
    ht ? Wt ? Wt.push(e) : Wt = [e] : ht = e;
  }
  function Gn() {
    if (ht) {
      var e = ht, t = Wt;
      if (Wt = ht = null, Kn(e), t) for (e = 0; e < t.length; e++) Kn(t[e]);
    }
  }
  function jo(e, t) {
    return e(t);
  }
  function Co() {
  }
  var _s = !1;
  function No(e, t, n) {
    if (_s) return e(t, n);
    _s = !0;
    try {
      return jo(e, t, n);
    } finally {
      _s = !1, (ht !== null || Wt !== null) && (Co(), Gn());
    }
  }
  function wr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Ai(n);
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
  var Ts = !1;
  if (g) try {
    var xr = {};
    Object.defineProperty(xr, "passive", { get: function() {
      Ts = !0;
    } }), window.addEventListener("test", xr, xr), window.removeEventListener("test", xr, xr);
  } catch {
    Ts = !1;
  }
  function Vc(e, t, n, r, i, l, a, h, m) {
    var S = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, S);
    } catch (R) {
      this.onError(R);
    }
  }
  var Sr = !1, fi = null, di = !1, js = null, Uc = { onError: function(e) {
    Sr = !0, fi = e;
  } };
  function Hc(e, t, n, r, i, l, a, h, m) {
    Sr = !1, fi = null, Vc.apply(Uc, arguments);
  }
  function Wc(e, t, n, r, i, l, a, h, m) {
    if (Hc.apply(this, arguments), Sr) {
      if (Sr) {
        var S = fi;
        Sr = !1, fi = null;
      } else throw Error(o(198));
      di || (di = !0, js = S);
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
  function Mo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Ro(e) {
    if (Nn(e) !== e) throw Error(o(188));
  }
  function Kc(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Nn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var i = n.return;
      if (i === null) break;
      var l = i.alternate;
      if (l === null) {
        if (r = i.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (i.child === l.child) {
        for (l = i.child; l; ) {
          if (l === n) return Ro(i), e;
          if (l === r) return Ro(i), t;
          l = l.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== r.return) n = i, r = l;
      else {
        for (var a = !1, h = i.child; h; ) {
          if (h === n) {
            a = !0, n = i, r = l;
            break;
          }
          if (h === r) {
            a = !0, r = i, n = l;
            break;
          }
          h = h.sibling;
        }
        if (!a) {
          for (h = l.child; h; ) {
            if (h === n) {
              a = !0, n = l, r = i;
              break;
            }
            if (h === r) {
              a = !0, r = l, n = i;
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
  function Po(e) {
    return e = Kc(e), e !== null ? Lo(e) : null;
  }
  function Lo(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Lo(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ao = s.unstable_scheduleCallback, Fo = s.unstable_cancelCallback, Qc = s.unstable_shouldYield, Gc = s.unstable_requestPaint, Ze = s.unstable_now, qc = s.unstable_getCurrentPriorityLevel, Cs = s.unstable_ImmediatePriority, zo = s.unstable_UserBlockingPriority, hi = s.unstable_NormalPriority, Yc = s.unstable_LowPriority, Io = s.unstable_IdlePriority, pi = null, Kt = null;
  function Xc(e) {
    if (Kt && typeof Kt.onCommitFiberRoot == "function") try {
      Kt.onCommitFiberRoot(pi, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ft = Math.clz32 ? Math.clz32 : bc, Jc = Math.log, Zc = Math.LN2;
  function bc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Jc(e) / Zc | 0) | 0;
  }
  var mi = 64, vi = 4194304;
  function Er(e) {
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
  function yi(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, i = e.suspendedLanes, l = e.pingedLanes, a = n & 268435455;
    if (a !== 0) {
      var h = a & ~i;
      h !== 0 ? r = Er(h) : (l &= a, l !== 0 && (r = Er(l)));
    } else a = n & ~i, a !== 0 ? r = Er(a) : l !== 0 && (r = Er(l));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, l = t & -t, i >= l || i === 16 && (l & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ft(t), i = 1 << n, r |= e[n], t &= ~i;
    return r;
  }
  function ef(e, t) {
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
  function tf(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, l = e.pendingLanes; 0 < l; ) {
      var a = 31 - Ft(l), h = 1 << a, m = i[a];
      m === -1 ? ((h & n) === 0 || (h & r) !== 0) && (i[a] = ef(h, t)) : m <= t && (e.expiredLanes |= h), l &= ~h;
    }
  }
  function Ns(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Oo() {
    var e = mi;
    return mi <<= 1, (mi & 4194240) === 0 && (mi = 64), e;
  }
  function Ms(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function _r(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ft(t), e[t] = n;
  }
  function nf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var i = 31 - Ft(n), l = 1 << i;
      t[i] = 0, r[i] = -1, e[i] = -1, n &= ~l;
    }
  }
  function Rs(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - Ft(n), i = 1 << r;
      i & t | e[r] & t && (e[r] |= t), n &= ~i;
    }
  }
  var Ce = 0;
  function Do(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Bo, Ps, $o, Vo, Uo, Ls = !1, gi = [], an = null, un = null, cn = null, Tr = /* @__PURE__ */ new Map(), jr = /* @__PURE__ */ new Map(), fn = [], rf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Ho(e, t) {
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
        Tr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        jr.delete(t.pointerId);
    }
  }
  function Cr(e, t, n, r, i, l) {
    return e === null || e.nativeEvent !== l ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: l, targetContainers: [i] }, t !== null && (t = Vr(t), t !== null && Ps(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function sf(e, t, n, r, i) {
    switch (t) {
      case "focusin":
        return an = Cr(an, e, t, n, r, i), !0;
      case "dragenter":
        return un = Cr(un, e, t, n, r, i), !0;
      case "mouseover":
        return cn = Cr(cn, e, t, n, r, i), !0;
      case "pointerover":
        var l = i.pointerId;
        return Tr.set(l, Cr(Tr.get(l) || null, e, t, n, r, i)), !0;
      case "gotpointercapture":
        return l = i.pointerId, jr.set(l, Cr(jr.get(l) || null, e, t, n, r, i)), !0;
    }
    return !1;
  }
  function Wo(e) {
    var t = Mn(e.target);
    if (t !== null) {
      var n = Nn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Mo(n), t !== null) {
            e.blockedOn = t, Uo(e.priority, function() {
              $o(n);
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
  function ki(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Fs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Ae = r, n.target.dispatchEvent(r), Ae = null;
      } else return t = Vr(n), t !== null && Ps(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Ko(e, t, n) {
    ki(e) && n.delete(t);
  }
  function lf() {
    Ls = !1, an !== null && ki(an) && (an = null), un !== null && ki(un) && (un = null), cn !== null && ki(cn) && (cn = null), Tr.forEach(Ko), jr.forEach(Ko);
  }
  function Nr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ls || (Ls = !0, s.unstable_scheduleCallback(s.unstable_NormalPriority, lf)));
  }
  function Mr(e) {
    function t(i) {
      return Nr(i, e);
    }
    if (0 < gi.length) {
      Nr(gi[0], e);
      for (var n = 1; n < gi.length; n++) {
        var r = gi[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (an !== null && Nr(an, e), un !== null && Nr(un, e), cn !== null && Nr(cn, e), Tr.forEach(t), jr.forEach(t), n = 0; n < fn.length; n++) r = fn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < fn.length && (n = fn[0], n.blockedOn === null); ) Wo(n), n.blockedOn === null && fn.shift();
  }
  var qn = J.ReactCurrentBatchConfig, wi = !0;
  function of(e, t, n, r) {
    var i = Ce, l = qn.transition;
    qn.transition = null;
    try {
      Ce = 1, As(e, t, n, r);
    } finally {
      Ce = i, qn.transition = l;
    }
  }
  function af(e, t, n, r) {
    var i = Ce, l = qn.transition;
    qn.transition = null;
    try {
      Ce = 4, As(e, t, n, r);
    } finally {
      Ce = i, qn.transition = l;
    }
  }
  function As(e, t, n, r) {
    if (wi) {
      var i = Fs(e, t, n, r);
      if (i === null) Js(e, t, r, xi, n), Ho(e, r);
      else if (sf(i, e, t, n, r)) r.stopPropagation();
      else if (Ho(e, r), t & 4 && -1 < rf.indexOf(e)) {
        for (; i !== null; ) {
          var l = Vr(i);
          if (l !== null && Bo(l), l = Fs(e, t, n, r), l === null && Js(e, t, r, xi, n), l === i) break;
          i = l;
        }
        i !== null && r.stopPropagation();
      } else Js(e, t, r, null, n);
    }
  }
  var xi = null;
  function Fs(e, t, n, r) {
    if (xi = null, e = et(r), e = Mn(e), e !== null) if (t = Nn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Mo(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return xi = e, null;
  }
  function Qo(e) {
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
        switch (qc()) {
          case Cs:
            return 1;
          case zo:
            return 4;
          case hi:
          case Yc:
            return 16;
          case Io:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var dn = null, zs = null, Si = null;
  function Go() {
    if (Si) return Si;
    var e, t = zs, n = t.length, r, i = "value" in dn ? dn.value : dn.textContent, l = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var a = n - e;
    for (r = 1; r <= a && t[n - r] === i[l - r]; r++) ;
    return Si = i.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Ei(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function _i() {
    return !0;
  }
  function qo() {
    return !1;
  }
  function St(e) {
    function t(n, r, i, l, a) {
      this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = l, this.target = a, this.currentTarget = null;
      for (var h in e) e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(l) : l[h]);
      return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? _i : qo, this.isPropagationStopped = qo, this;
    }
    return H(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = _i);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = _i);
    }, persist: function() {
    }, isPersistent: _i }), t;
  }
  var Yn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Is = St(Yn), Rr = H({}, Yn, { view: 0, detail: 0 }), uf = St(Rr), Os, Ds, Pr, Ti = H({}, Rr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: $s, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Pr && (Pr && e.type === "mousemove" ? (Os = e.screenX - Pr.screenX, Ds = e.screenY - Pr.screenY) : Ds = Os = 0, Pr = e), Os);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ds;
  } }), Yo = St(Ti), cf = H({}, Ti, { dataTransfer: 0 }), ff = St(cf), df = H({}, Rr, { relatedTarget: 0 }), Bs = St(df), hf = H({}, Yn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), pf = St(hf), mf = H({}, Yn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), vf = St(mf), yf = H({}, Yn, { data: 0 }), Xo = St(yf), gf = {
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
  }, kf = {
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
  }, wf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function xf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = wf[e]) ? !!t[e] : !1;
  }
  function $s() {
    return xf;
  }
  var Sf = H({}, Rr, { key: function(e) {
    if (e.key) {
      var t = gf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ei(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? kf[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: $s, charCode: function(e) {
    return e.type === "keypress" ? Ei(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ei(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Ef = St(Sf), _f = H({}, Ti, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Jo = St(_f), Tf = H({}, Rr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: $s }), jf = St(Tf), Cf = H({}, Yn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Nf = St(Cf), Mf = H({}, Ti, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Rf = St(Mf), Pf = [9, 13, 27, 32], Vs = g && "CompositionEvent" in window, Lr = null;
  g && "documentMode" in document && (Lr = document.documentMode);
  var Lf = g && "TextEvent" in window && !Lr, Zo = g && (!Vs || Lr && 8 < Lr && 11 >= Lr), bo = " ", ea = !1;
  function ta(e, t) {
    switch (e) {
      case "keyup":
        return Pf.indexOf(t.keyCode) !== -1;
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
  function na(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Xn = !1;
  function Af(e, t) {
    switch (e) {
      case "compositionend":
        return na(t);
      case "keypress":
        return t.which !== 32 ? null : (ea = !0, bo);
      case "textInput":
        return e = t.data, e === bo && ea ? null : e;
      default:
        return null;
    }
  }
  function Ff(e, t) {
    if (Xn) return e === "compositionend" || !Vs && ta(e, t) ? (e = Go(), Si = zs = dn = null, Xn = !1, e) : null;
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
        return Zo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var zf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ra(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!zf[e.type] : t === "textarea";
  }
  function ia(e, t, n, r) {
    Qn(r), t = Ri(t, "onChange"), 0 < t.length && (n = new Is("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Ar = null, Fr = null;
  function If(e) {
    Sa(e, 0);
  }
  function ji(e) {
    var t = tr(e);
    if (te(t)) return e;
  }
  function Of(e, t) {
    if (e === "change") return t;
  }
  var sa = !1;
  if (g) {
    var Us;
    if (g) {
      var Hs = "oninput" in document;
      if (!Hs) {
        var la = document.createElement("div");
        la.setAttribute("oninput", "return;"), Hs = typeof la.oninput == "function";
      }
      Us = Hs;
    } else Us = !1;
    sa = Us && (!document.documentMode || 9 < document.documentMode);
  }
  function oa() {
    Ar && (Ar.detachEvent("onpropertychange", aa), Fr = Ar = null);
  }
  function aa(e) {
    if (e.propertyName === "value" && ji(Fr)) {
      var t = [];
      ia(t, Fr, e, et(e)), No(If, t);
    }
  }
  function Df(e, t, n) {
    e === "focusin" ? (oa(), Ar = t, Fr = n, Ar.attachEvent("onpropertychange", aa)) : e === "focusout" && oa();
  }
  function Bf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return ji(Fr);
  }
  function $f(e, t) {
    if (e === "click") return ji(t);
  }
  function Vf(e, t) {
    if (e === "input" || e === "change") return ji(t);
  }
  function Uf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zt = typeof Object.is == "function" ? Object.is : Uf;
  function zr(e, t) {
    if (zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var i = n[r];
      if (!_.call(t, i) || !zt(e[i], t[i])) return !1;
    }
    return !0;
  }
  function ua(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ca(e, t) {
    var n = ua(e);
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
      n = ua(n);
    }
  }
  function fa(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? fa(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function da() {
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
  function Ws(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Hf(e) {
    var t = da(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && fa(n.ownerDocument.documentElement, n)) {
      if (r !== null && Ws(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = n.textContent.length, l = Math.min(r.start, i);
          r = r.end === void 0 ? l : Math.min(r.end, i), !e.extend && l > r && (i = r, r = l, l = i), i = ca(n, l);
          var a = ca(
            n,
            r
          );
          i && a && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== a.node || e.focusOffset !== a.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), l > r ? (e.addRange(t), e.extend(a.node, a.offset)) : (t.setEnd(a.node, a.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Wf = g && "documentMode" in document && 11 >= document.documentMode, Jn = null, Ks = null, Ir = null, Qs = !1;
  function ha(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Qs || Jn == null || Jn !== ie(r) || (r = Jn, "selectionStart" in r && Ws(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Ir && zr(Ir, r) || (Ir = r, r = Ri(Ks, "onSelect"), 0 < r.length && (t = new Is("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Jn)));
  }
  function Ci(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Zn = { animationend: Ci("Animation", "AnimationEnd"), animationiteration: Ci("Animation", "AnimationIteration"), animationstart: Ci("Animation", "AnimationStart"), transitionend: Ci("Transition", "TransitionEnd") }, Gs = {}, pa = {};
  g && (pa = document.createElement("div").style, "AnimationEvent" in window || (delete Zn.animationend.animation, delete Zn.animationiteration.animation, delete Zn.animationstart.animation), "TransitionEvent" in window || delete Zn.transitionend.transition);
  function Ni(e) {
    if (Gs[e]) return Gs[e];
    if (!Zn[e]) return e;
    var t = Zn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in pa) return Gs[e] = t[n];
    return e;
  }
  var ma = Ni("animationend"), va = Ni("animationiteration"), ya = Ni("animationstart"), ga = Ni("transitionend"), ka = /* @__PURE__ */ new Map(), wa = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function hn(e, t) {
    ka.set(e, t), d(t, [e]);
  }
  for (var qs = 0; qs < wa.length; qs++) {
    var Ys = wa[qs], Kf = Ys.toLowerCase(), Qf = Ys[0].toUpperCase() + Ys.slice(1);
    hn(Kf, "on" + Qf);
  }
  hn(ma, "onAnimationEnd"), hn(va, "onAnimationIteration"), hn(ya, "onAnimationStart"), hn("dblclick", "onDoubleClick"), hn("focusin", "onFocus"), hn("focusout", "onBlur"), hn(ga, "onTransitionEnd"), k("onMouseEnter", ["mouseout", "mouseover"]), k("onMouseLeave", ["mouseout", "mouseover"]), k("onPointerEnter", ["pointerout", "pointerover"]), k("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Or = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Gf = new Set("cancel close invalid load scroll toggle".split(" ").concat(Or));
  function xa(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Wc(r, t, void 0, e), e.currentTarget = null;
  }
  function Sa(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], i = r.event;
      r = r.listeners;
      e: {
        var l = void 0;
        if (t) for (var a = r.length - 1; 0 <= a; a--) {
          var h = r[a], m = h.instance, S = h.currentTarget;
          if (h = h.listener, m !== l && i.isPropagationStopped()) break e;
          xa(i, h, S), l = m;
        }
        else for (a = 0; a < r.length; a++) {
          if (h = r[a], m = h.instance, S = h.currentTarget, h = h.listener, m !== l && i.isPropagationStopped()) break e;
          xa(i, h, S), l = m;
        }
      }
    }
    if (di) throw e = js, di = !1, js = null, e;
  }
  function Fe(e, t) {
    var n = t[rl];
    n === void 0 && (n = t[rl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ea(t, e, 2, !1), n.add(r));
  }
  function Xs(e, t, n) {
    var r = 0;
    t && (r |= 4), Ea(n, e, r, t);
  }
  var Mi = "_reactListening" + Math.random().toString(36).slice(2);
  function Dr(e) {
    if (!e[Mi]) {
      e[Mi] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Gf.has(n) || Xs(n, !1, e), Xs(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Mi] || (t[Mi] = !0, Xs("selectionchange", !1, t));
    }
  }
  function Ea(e, t, n, r) {
    switch (Qo(t)) {
      case 1:
        var i = of;
        break;
      case 4:
        i = af;
        break;
      default:
        i = As;
    }
    n = i.bind(null, t, n, e), i = void 0, !Ts || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
  }
  function Js(e, t, n, r, i) {
    var l = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var a = r.tag;
      if (a === 3 || a === 4) {
        var h = r.stateNode.containerInfo;
        if (h === i || h.nodeType === 8 && h.parentNode === i) break;
        if (a === 4) for (a = r.return; a !== null; ) {
          var m = a.tag;
          if ((m === 3 || m === 4) && (m = a.stateNode.containerInfo, m === i || m.nodeType === 8 && m.parentNode === i)) return;
          a = a.return;
        }
        for (; h !== null; ) {
          if (a = Mn(h), a === null) return;
          if (m = a.tag, m === 5 || m === 6) {
            r = l = a;
            continue e;
          }
          h = h.parentNode;
        }
      }
      r = r.return;
    }
    No(function() {
      var S = l, R = et(n), F = [];
      e: {
        var M = ka.get(e);
        if (M !== void 0) {
          var Q = Is, Y = e;
          switch (e) {
            case "keypress":
              if (Ei(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = Ef;
              break;
            case "focusin":
              Y = "focus", Q = Bs;
              break;
            case "focusout":
              Y = "blur", Q = Bs;
              break;
            case "beforeblur":
            case "afterblur":
              Q = Bs;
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
              Q = Yo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = ff;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = jf;
              break;
            case ma:
            case va:
            case ya:
              Q = pf;
              break;
            case ga:
              Q = Nf;
              break;
            case "scroll":
              Q = uf;
              break;
            case "wheel":
              Q = Rf;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = vf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = Jo;
          }
          var X = (t & 4) !== 0, be = !X && e === "scroll", w = X ? M !== null ? M + "Capture" : null : M;
          X = [];
          for (var v = S, x; v !== null; ) {
            x = v;
            var B = x.stateNode;
            if (x.tag === 5 && B !== null && (x = B, w !== null && (B = wr(v, w), B != null && X.push(Br(v, B, x)))), be) break;
            v = v.return;
          }
          0 < X.length && (M = new Q(M, Y, null, n, R), F.push({ event: M, listeners: X }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (M = e === "mouseover" || e === "pointerover", Q = e === "mouseout" || e === "pointerout", M && n !== Ae && (Y = n.relatedTarget || n.fromElement) && (Mn(Y) || Y[bt])) break e;
          if ((Q || M) && (M = R.window === R ? R : (M = R.ownerDocument) ? M.defaultView || M.parentWindow : window, Q ? (Y = n.relatedTarget || n.toElement, Q = S, Y = Y ? Mn(Y) : null, Y !== null && (be = Nn(Y), Y !== be || Y.tag !== 5 && Y.tag !== 6) && (Y = null)) : (Q = null, Y = S), Q !== Y)) {
            if (X = Yo, B = "onMouseLeave", w = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (X = Jo, B = "onPointerLeave", w = "onPointerEnter", v = "pointer"), be = Q == null ? M : tr(Q), x = Y == null ? M : tr(Y), M = new X(B, v + "leave", Q, n, R), M.target = be, M.relatedTarget = x, B = null, Mn(R) === S && (X = new X(w, v + "enter", Y, n, R), X.target = x, X.relatedTarget = be, B = X), be = B, Q && Y) t: {
              for (X = Q, w = Y, v = 0, x = X; x; x = bn(x)) v++;
              for (x = 0, B = w; B; B = bn(B)) x++;
              for (; 0 < v - x; ) X = bn(X), v--;
              for (; 0 < x - v; ) w = bn(w), x--;
              for (; v--; ) {
                if (X === w || w !== null && X === w.alternate) break t;
                X = bn(X), w = bn(w);
              }
              X = null;
            }
            else X = null;
            Q !== null && _a(F, M, Q, X, !1), Y !== null && be !== null && _a(F, be, Y, X, !0);
          }
        }
        e: {
          if (M = S ? tr(S) : window, Q = M.nodeName && M.nodeName.toLowerCase(), Q === "select" || Q === "input" && M.type === "file") var b = Of;
          else if (ra(M)) if (sa) b = Vf;
          else {
            b = Bf;
            var se = Df;
          }
          else (Q = M.nodeName) && Q.toLowerCase() === "input" && (M.type === "checkbox" || M.type === "radio") && (b = $f);
          if (b && (b = b(e, S))) {
            ia(F, b, n, R);
            break e;
          }
          se && se(e, M, S), e === "focusout" && (se = M._wrapperState) && se.controlled && M.type === "number" && Ie(M, "number", M.value);
        }
        switch (se = S ? tr(S) : window, e) {
          case "focusin":
            (ra(se) || se.contentEditable === "true") && (Jn = se, Ks = S, Ir = null);
            break;
          case "focusout":
            Ir = Ks = Jn = null;
            break;
          case "mousedown":
            Qs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Qs = !1, ha(F, n, R);
            break;
          case "selectionchange":
            if (Wf) break;
          case "keydown":
          case "keyup":
            ha(F, n, R);
        }
        var le;
        if (Vs) e: {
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
        else Xn ? ta(e, n) && (fe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (fe = "onCompositionStart");
        fe && (Zo && n.locale !== "ko" && (Xn || fe !== "onCompositionStart" ? fe === "onCompositionEnd" && Xn && (le = Go()) : (dn = R, zs = "value" in dn ? dn.value : dn.textContent, Xn = !0)), se = Ri(S, fe), 0 < se.length && (fe = new Xo(fe, e, null, n, R), F.push({ event: fe, listeners: se }), le ? fe.data = le : (le = na(n), le !== null && (fe.data = le)))), (le = Lf ? Af(e, n) : Ff(e, n)) && (S = Ri(S, "onBeforeInput"), 0 < S.length && (R = new Xo("onBeforeInput", "beforeinput", null, n, R), F.push({ event: R, listeners: S }), R.data = le));
      }
      Sa(F, t);
    });
  }
  function Br(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ri(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var i = e, l = i.stateNode;
      i.tag === 5 && l !== null && (i = l, l = wr(e, n), l != null && r.unshift(Br(e, l, i)), l = wr(e, t), l != null && r.push(Br(e, l, i))), e = e.return;
    }
    return r;
  }
  function bn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function _a(e, t, n, r, i) {
    for (var l = t._reactName, a = []; n !== null && n !== r; ) {
      var h = n, m = h.alternate, S = h.stateNode;
      if (m !== null && m === r) break;
      h.tag === 5 && S !== null && (h = S, i ? (m = wr(n, l), m != null && a.unshift(Br(n, m, h))) : i || (m = wr(n, l), m != null && a.push(Br(n, m, h)))), n = n.return;
    }
    a.length !== 0 && e.push({ event: t, listeners: a });
  }
  var qf = /\r\n?/g, Yf = /\u0000|\uFFFD/g;
  function Ta(e) {
    return (typeof e == "string" ? e : "" + e).replace(qf, `
`).replace(Yf, "");
  }
  function Pi(e, t, n) {
    if (t = Ta(t), Ta(e) !== t && n) throw Error(o(425));
  }
  function Li() {
  }
  var Zs = null, bs = null;
  function el(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var tl = typeof setTimeout == "function" ? setTimeout : void 0, Xf = typeof clearTimeout == "function" ? clearTimeout : void 0, ja = typeof Promise == "function" ? Promise : void 0, Jf = typeof queueMicrotask == "function" ? queueMicrotask : typeof ja < "u" ? function(e) {
    return ja.resolve(null).then(e).catch(Zf);
  } : tl;
  function Zf(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function nl(e, t) {
    var n = t, r = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
        if (r === 0) {
          e.removeChild(i), Mr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = i;
    } while (n);
    Mr(t);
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
  function Ca(e) {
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
  var er = Math.random().toString(36).slice(2), Qt = "__reactFiber$" + er, $r = "__reactProps$" + er, bt = "__reactContainer$" + er, rl = "__reactEvents$" + er, bf = "__reactListeners$" + er, ed = "__reactHandles$" + er;
  function Mn(e) {
    var t = e[Qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bt] || n[Qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ca(e); e !== null; ) {
          if (n = e[Qt]) return n;
          e = Ca(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Vr(e) {
    return e = e[Qt] || e[bt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function tr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ai(e) {
    return e[$r] || null;
  }
  var il = [], nr = -1;
  function mn(e) {
    return { current: e };
  }
  function ze(e) {
    0 > nr || (e.current = il[nr], il[nr] = null, nr--);
  }
  function Le(e, t) {
    nr++, il[nr] = e.current, e.current = t;
  }
  var vn = {}, ut = mn(vn), vt = mn(!1), Rn = vn;
  function rr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return vn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, l;
    for (l in n) i[l] = t[l];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
  }
  function yt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Fi() {
    ze(vt), ze(ut);
  }
  function Na(e, t, n) {
    if (ut.current !== vn) throw Error(o(168));
    Le(ut, t), Le(vt, n);
  }
  function Ma(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(o(108, D(e) || "Unknown", i));
    return H({}, n, r);
  }
  function zi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || vn, Rn = ut.current, Le(ut, e), Le(vt, vt.current), !0;
  }
  function Ra(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = Ma(e, t, Rn), r.__reactInternalMemoizedMergedChildContext = e, ze(vt), ze(ut), Le(ut, e)) : ze(vt), Le(vt, n);
  }
  var en = null, Ii = !1, sl = !1;
  function Pa(e) {
    en === null ? en = [e] : en.push(e);
  }
  function td(e) {
    Ii = !0, Pa(e);
  }
  function yn() {
    if (!sl && en !== null) {
      sl = !0;
      var e = 0, t = Ce;
      try {
        var n = en;
        for (Ce = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        en = null, Ii = !1;
      } catch (i) {
        throw en !== null && (en = en.slice(e + 1)), Ao(Cs, yn), i;
      } finally {
        Ce = t, sl = !1;
      }
    }
    return null;
  }
  var ir = [], sr = 0, Oi = null, Di = 0, Ct = [], Nt = 0, Pn = null, tn = 1, nn = "";
  function Ln(e, t) {
    ir[sr++] = Di, ir[sr++] = Oi, Oi = e, Di = t;
  }
  function La(e, t, n) {
    Ct[Nt++] = tn, Ct[Nt++] = nn, Ct[Nt++] = Pn, Pn = e;
    var r = tn;
    e = nn;
    var i = 32 - Ft(r) - 1;
    r &= ~(1 << i), n += 1;
    var l = 32 - Ft(t) + i;
    if (30 < l) {
      var a = i - i % 5;
      l = (r & (1 << a) - 1).toString(32), r >>= a, i -= a, tn = 1 << 32 - Ft(t) + i | n << i | r, nn = l + e;
    } else tn = 1 << l | n << i | r, nn = e;
  }
  function ll(e) {
    e.return !== null && (Ln(e, 1), La(e, 1, 0));
  }
  function ol(e) {
    for (; e === Oi; ) Oi = ir[--sr], ir[sr] = null, Di = ir[--sr], ir[sr] = null;
    for (; e === Pn; ) Pn = Ct[--Nt], Ct[Nt] = null, nn = Ct[--Nt], Ct[Nt] = null, tn = Ct[--Nt], Ct[Nt] = null;
  }
  var Et = null, _t = null, Oe = !1, It = null;
  function Aa(e, t) {
    var n = Lt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Fa(e, t) {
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
  function al(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function ul(e) {
    if (Oe) {
      var t = _t;
      if (t) {
        var n = t;
        if (!Fa(e, t)) {
          if (al(e)) throw Error(o(418));
          t = pn(n.nextSibling);
          var r = Et;
          t && Fa(e, t) ? Aa(r, n) : (e.flags = e.flags & -4097 | 2, Oe = !1, Et = e);
        }
      } else {
        if (al(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Oe = !1, Et = e;
      }
    }
  }
  function za(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Et = e;
  }
  function Bi(e) {
    if (e !== Et) return !1;
    if (!Oe) return za(e), Oe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !el(e.type, e.memoizedProps)), t && (t = _t)) {
      if (al(e)) throw Ia(), Error(o(418));
      for (; t; ) Aa(e, t), t = pn(t.nextSibling);
    }
    if (za(e), e.tag === 13) {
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
  function Ia() {
    for (var e = _t; e; ) e = pn(e.nextSibling);
  }
  function lr() {
    _t = Et = null, Oe = !1;
  }
  function cl(e) {
    It === null ? It = [e] : It.push(e);
  }
  var nd = J.ReactCurrentBatchConfig;
  function Ur(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(o(147, e));
        var i = r, l = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === l ? t.ref : (t = function(a) {
          var h = i.refs;
          a === null ? delete h[l] : h[l] = a;
        }, t._stringRef = l, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function $i(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Oa(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Da(e) {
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
    function i(w, v) {
      return w = Tn(w, v), w.index = 0, w.sibling = null, w;
    }
    function l(w, v, x) {
      return w.index = x, e ? (x = w.alternate, x !== null ? (x = x.index, x < v ? (w.flags |= 2, v) : x) : (w.flags |= 2, v)) : (w.flags |= 1048576, v);
    }
    function a(w) {
      return e && w.alternate === null && (w.flags |= 2), w;
    }
    function h(w, v, x, B) {
      return v === null || v.tag !== 6 ? (v = to(x, w.mode, B), v.return = w, v) : (v = i(v, x), v.return = w, v);
    }
    function m(w, v, x, B) {
      var b = x.type;
      return b === ne ? R(w, v, x.props.children, B, x.key) : v !== null && (v.elementType === b || typeof b == "object" && b !== null && b.$$typeof === Pe && Oa(b) === v.type) ? (B = i(v, x.props), B.ref = Ur(w, v, x), B.return = w, B) : (B = cs(x.type, x.key, x.props, null, w.mode, B), B.ref = Ur(w, v, x), B.return = w, B);
    }
    function S(w, v, x, B) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== x.containerInfo || v.stateNode.implementation !== x.implementation ? (v = no(x, w.mode, B), v.return = w, v) : (v = i(v, x.children || []), v.return = w, v);
    }
    function R(w, v, x, B, b) {
      return v === null || v.tag !== 7 ? (v = $n(x, w.mode, B, b), v.return = w, v) : (v = i(v, x), v.return = w, v);
    }
    function F(w, v, x) {
      if (typeof v == "string" && v !== "" || typeof v == "number") return v = to("" + v, w.mode, x), v.return = w, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case K:
            return x = cs(v.type, v.key, v.props, null, w.mode, x), x.ref = Ur(w, null, v), x.return = w, x;
          case U:
            return v = no(v, w.mode, x), v.return = w, v;
          case Pe:
            var B = v._init;
            return F(w, B(v._payload), x);
        }
        if ($e(v) || ee(v)) return v = $n(v, w.mode, x, null), v.return = w, v;
        $i(w, v);
      }
      return null;
    }
    function M(w, v, x, B) {
      var b = v !== null ? v.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number") return b !== null ? null : h(w, v, "" + x, B);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case K:
            return x.key === b ? m(w, v, x, B) : null;
          case U:
            return x.key === b ? S(w, v, x, B) : null;
          case Pe:
            return b = x._init, M(
              w,
              v,
              b(x._payload),
              B
            );
        }
        if ($e(x) || ee(x)) return b !== null ? null : R(w, v, x, B, null);
        $i(w, x);
      }
      return null;
    }
    function Q(w, v, x, B, b) {
      if (typeof B == "string" && B !== "" || typeof B == "number") return w = w.get(x) || null, h(v, w, "" + B, b);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case K:
            return w = w.get(B.key === null ? x : B.key) || null, m(v, w, B, b);
          case U:
            return w = w.get(B.key === null ? x : B.key) || null, S(v, w, B, b);
          case Pe:
            var se = B._init;
            return Q(w, v, x, se(B._payload), b);
        }
        if ($e(B) || ee(B)) return w = w.get(x) || null, R(v, w, B, b, null);
        $i(v, B);
      }
      return null;
    }
    function Y(w, v, x, B) {
      for (var b = null, se = null, le = v, fe = v = 0, lt = null; le !== null && fe < x.length; fe++) {
        le.index > fe ? (lt = le, le = null) : lt = le.sibling;
        var _e = M(w, le, x[fe], B);
        if (_e === null) {
          le === null && (le = lt);
          break;
        }
        e && le && _e.alternate === null && t(w, le), v = l(_e, v, fe), se === null ? b = _e : se.sibling = _e, se = _e, le = lt;
      }
      if (fe === x.length) return n(w, le), Oe && Ln(w, fe), b;
      if (le === null) {
        for (; fe < x.length; fe++) le = F(w, x[fe], B), le !== null && (v = l(le, v, fe), se === null ? b = le : se.sibling = le, se = le);
        return Oe && Ln(w, fe), b;
      }
      for (le = r(w, le); fe < x.length; fe++) lt = Q(le, w, fe, x[fe], B), lt !== null && (e && lt.alternate !== null && le.delete(lt.key === null ? fe : lt.key), v = l(lt, v, fe), se === null ? b = lt : se.sibling = lt, se = lt);
      return e && le.forEach(function(jn) {
        return t(w, jn);
      }), Oe && Ln(w, fe), b;
    }
    function X(w, v, x, B) {
      var b = ee(x);
      if (typeof b != "function") throw Error(o(150));
      if (x = b.call(x), x == null) throw Error(o(151));
      for (var se = b = null, le = v, fe = v = 0, lt = null, _e = x.next(); le !== null && !_e.done; fe++, _e = x.next()) {
        le.index > fe ? (lt = le, le = null) : lt = le.sibling;
        var jn = M(w, le, _e.value, B);
        if (jn === null) {
          le === null && (le = lt);
          break;
        }
        e && le && jn.alternate === null && t(w, le), v = l(jn, v, fe), se === null ? b = jn : se.sibling = jn, se = jn, le = lt;
      }
      if (_e.done) return n(
        w,
        le
      ), Oe && Ln(w, fe), b;
      if (le === null) {
        for (; !_e.done; fe++, _e = x.next()) _e = F(w, _e.value, B), _e !== null && (v = l(_e, v, fe), se === null ? b = _e : se.sibling = _e, se = _e);
        return Oe && Ln(w, fe), b;
      }
      for (le = r(w, le); !_e.done; fe++, _e = x.next()) _e = Q(le, w, fe, _e.value, B), _e !== null && (e && _e.alternate !== null && le.delete(_e.key === null ? fe : _e.key), v = l(_e, v, fe), se === null ? b = _e : se.sibling = _e, se = _e);
      return e && le.forEach(function(zd) {
        return t(w, zd);
      }), Oe && Ln(w, fe), b;
    }
    function be(w, v, x, B) {
      if (typeof x == "object" && x !== null && x.type === ne && x.key === null && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case K:
            e: {
              for (var b = x.key, se = v; se !== null; ) {
                if (se.key === b) {
                  if (b = x.type, b === ne) {
                    if (se.tag === 7) {
                      n(w, se.sibling), v = i(se, x.props.children), v.return = w, w = v;
                      break e;
                    }
                  } else if (se.elementType === b || typeof b == "object" && b !== null && b.$$typeof === Pe && Oa(b) === se.type) {
                    n(w, se.sibling), v = i(se, x.props), v.ref = Ur(w, se, x), v.return = w, w = v;
                    break e;
                  }
                  n(w, se);
                  break;
                } else t(w, se);
                se = se.sibling;
              }
              x.type === ne ? (v = $n(x.props.children, w.mode, B, x.key), v.return = w, w = v) : (B = cs(x.type, x.key, x.props, null, w.mode, B), B.ref = Ur(w, v, x), B.return = w, w = B);
            }
            return a(w);
          case U:
            e: {
              for (se = x.key; v !== null; ) {
                if (v.key === se) if (v.tag === 4 && v.stateNode.containerInfo === x.containerInfo && v.stateNode.implementation === x.implementation) {
                  n(w, v.sibling), v = i(v, x.children || []), v.return = w, w = v;
                  break e;
                } else {
                  n(w, v);
                  break;
                }
                else t(w, v);
                v = v.sibling;
              }
              v = no(x, w.mode, B), v.return = w, w = v;
            }
            return a(w);
          case Pe:
            return se = x._init, be(w, v, se(x._payload), B);
        }
        if ($e(x)) return Y(w, v, x, B);
        if (ee(x)) return X(w, v, x, B);
        $i(w, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" ? (x = "" + x, v !== null && v.tag === 6 ? (n(w, v.sibling), v = i(v, x), v.return = w, w = v) : (n(w, v), v = to(x, w.mode, B), v.return = w, w = v), a(w)) : n(w, v);
    }
    return be;
  }
  var or = Da(!0), Ba = Da(!1), Vi = mn(null), Ui = null, ar = null, fl = null;
  function dl() {
    fl = ar = Ui = null;
  }
  function hl(e) {
    var t = Vi.current;
    ze(Vi), e._currentValue = t;
  }
  function pl(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ur(e, t) {
    Ui = e, fl = ar = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (gt = !0), e.firstContext = null);
  }
  function Mt(e) {
    var t = e._currentValue;
    if (fl !== e) if (e = { context: e, memoizedValue: t, next: null }, ar === null) {
      if (Ui === null) throw Error(o(308));
      ar = e, Ui.dependencies = { lanes: 0, firstContext: e };
    } else ar = ar.next = e;
    return t;
  }
  var An = null;
  function ml(e) {
    An === null ? An = [e] : An.push(e);
  }
  function $a(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n, ml(t)) : (n.next = i.next, i.next = n), t.interleaved = n, rn(e, r);
  }
  function rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var gn = !1;
  function vl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Va(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function sn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function kn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Se & 2) !== 0) {
      var i = r.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, rn(e, n);
    }
    return i = r.interleaved, i === null ? (t.next = t, ml(r)) : (t.next = i.next, i.next = t), r.interleaved = t, rn(e, n);
  }
  function Hi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Rs(e, n);
    }
  }
  function Ua(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var i = null, l = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var a = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          l === null ? i = l = a : l = l.next = a, n = n.next;
        } while (n !== null);
        l === null ? i = l = t : l = l.next = t;
      } else i = l = t;
      n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: l, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Wi(e, t, n, r) {
    var i = e.updateQueue;
    gn = !1;
    var l = i.firstBaseUpdate, a = i.lastBaseUpdate, h = i.shared.pending;
    if (h !== null) {
      i.shared.pending = null;
      var m = h, S = m.next;
      m.next = null, a === null ? l = S : a.next = S, a = m;
      var R = e.alternate;
      R !== null && (R = R.updateQueue, h = R.lastBaseUpdate, h !== a && (h === null ? R.firstBaseUpdate = S : h.next = S, R.lastBaseUpdate = m));
    }
    if (l !== null) {
      var F = i.baseState;
      a = 0, R = S = m = null, h = l;
      do {
        var M = h.lane, Q = h.eventTime;
        if ((r & M) === M) {
          R !== null && (R = R.next = {
            eventTime: Q,
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          });
          e: {
            var Y = e, X = h;
            switch (M = t, Q = n, X.tag) {
              case 1:
                if (Y = X.payload, typeof Y == "function") {
                  F = Y.call(Q, F, M);
                  break e;
                }
                F = Y;
                break e;
              case 3:
                Y.flags = Y.flags & -65537 | 128;
              case 0:
                if (Y = X.payload, M = typeof Y == "function" ? Y.call(Q, F, M) : Y, M == null) break e;
                F = H({}, F, M);
                break e;
              case 2:
                gn = !0;
            }
          }
          h.callback !== null && h.lane !== 0 && (e.flags |= 64, M = i.effects, M === null ? i.effects = [h] : M.push(h));
        } else Q = { eventTime: Q, lane: M, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, R === null ? (S = R = Q, m = F) : R = R.next = Q, a |= M;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null) break;
          M = h, h = M.next, M.next = null, i.lastBaseUpdate = M, i.shared.pending = null;
        }
      } while (!0);
      if (R === null && (m = F), i.baseState = m, i.firstBaseUpdate = S, i.lastBaseUpdate = R, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          a |= i.lane, i = i.next;
        while (i !== t);
      } else l === null && (i.shared.lanes = 0);
      In |= a, e.lanes = a, e.memoizedState = F;
    }
  }
  function Ha(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = n, typeof i != "function") throw Error(o(191, i));
        i.call(r);
      }
    }
  }
  var Hr = {}, Gt = mn(Hr), Wr = mn(Hr), Kr = mn(Hr);
  function Fn(e) {
    if (e === Hr) throw Error(o(174));
    return e;
  }
  function yl(e, t) {
    switch (Le(Kr, t), Le(Wr, e), Le(Gt, Hr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Cn(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Cn(t, e);
    }
    ze(Gt), Le(Gt, t);
  }
  function cr() {
    ze(Gt), ze(Wr), ze(Kr);
  }
  function Wa(e) {
    Fn(Kr.current);
    var t = Fn(Gt.current), n = Cn(t, e.type);
    t !== n && (Le(Wr, e), Le(Gt, n));
  }
  function gl(e) {
    Wr.current === e && (ze(Gt), ze(Wr));
  }
  var Ue = mn(0);
  function Ki(e) {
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
  var kl = [];
  function wl() {
    for (var e = 0; e < kl.length; e++) kl[e]._workInProgressVersionPrimary = null;
    kl.length = 0;
  }
  var Qi = J.ReactCurrentDispatcher, xl = J.ReactCurrentBatchConfig, zn = 0, He = null, nt = null, it = null, Gi = !1, Qr = !1, Gr = 0, rd = 0;
  function ct() {
    throw Error(o(321));
  }
  function Sl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!zt(e[n], t[n])) return !1;
    return !0;
  }
  function El(e, t, n, r, i, l) {
    if (zn = l, He = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Qi.current = e === null || e.memoizedState === null ? od : ad, e = n(r, i), Qr) {
      l = 0;
      do {
        if (Qr = !1, Gr = 0, 25 <= l) throw Error(o(301));
        l += 1, it = nt = null, t.updateQueue = null, Qi.current = ud, e = n(r, i);
      } while (Qr);
    }
    if (Qi.current = Xi, t = nt !== null && nt.next !== null, zn = 0, it = nt = He = null, Gi = !1, t) throw Error(o(300));
    return e;
  }
  function _l() {
    var e = Gr !== 0;
    return Gr = 0, e;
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
  function qr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Tl(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = nt, i = r.baseQueue, l = n.pending;
    if (l !== null) {
      if (i !== null) {
        var a = i.next;
        i.next = l.next, l.next = a;
      }
      r.baseQueue = i = l, n.pending = null;
    }
    if (i !== null) {
      l = i.next, r = r.baseState;
      var h = a = null, m = null, S = l;
      do {
        var R = S.lane;
        if ((zn & R) === R) m !== null && (m = m.next = { lane: 0, action: S.action, hasEagerState: S.hasEagerState, eagerState: S.eagerState, next: null }), r = S.hasEagerState ? S.eagerState : e(r, S.action);
        else {
          var F = {
            lane: R,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null
          };
          m === null ? (h = m = F, a = r) : m = m.next = F, He.lanes |= R, In |= R;
        }
        S = S.next;
      } while (S !== null && S !== l);
      m === null ? a = r : m.next = h, zt(r, t.memoizedState) || (gt = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = m, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      i = e;
      do
        l = i.lane, He.lanes |= l, In |= l, i = i.next;
      while (i !== e);
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function jl(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, i = n.pending, l = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var a = i = i.next;
      do
        l = e(l, a.action), a = a.next;
      while (a !== i);
      zt(l, t.memoizedState) || (gt = !0), t.memoizedState = l, t.baseQueue === null && (t.baseState = l), n.lastRenderedState = l;
    }
    return [l, r];
  }
  function Ka() {
  }
  function Qa(e, t) {
    var n = He, r = Rt(), i = t(), l = !zt(r.memoizedState, i);
    if (l && (r.memoizedState = i, gt = !0), r = r.queue, Cl(Ya.bind(null, n, r, e), [e]), r.getSnapshot !== t || l || it !== null && it.memoizedState.tag & 1) {
      if (n.flags |= 2048, Yr(9, qa.bind(null, n, r, i, t), void 0, null), st === null) throw Error(o(349));
      (zn & 30) !== 0 || Ga(n, t, i);
    }
    return i;
  }
  function Ga(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = He.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, He.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function qa(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Xa(t) && Ja(e);
  }
  function Ya(e, t, n) {
    return n(function() {
      Xa(t) && Ja(e);
    });
  }
  function Xa(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !zt(e, n);
    } catch {
      return !0;
    }
  }
  function Ja(e) {
    var t = rn(e, 1);
    t !== null && $t(t, e, 1, -1);
  }
  function Za(e) {
    var t = qt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: qr, lastRenderedState: e }, t.queue = e, e = e.dispatch = ld.bind(null, He, e), [t.memoizedState, e];
  }
  function Yr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = He.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, He.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function ba() {
    return Rt().memoizedState;
  }
  function qi(e, t, n, r) {
    var i = qt();
    He.flags |= e, i.memoizedState = Yr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Yi(e, t, n, r) {
    var i = Rt();
    r = r === void 0 ? null : r;
    var l = void 0;
    if (nt !== null) {
      var a = nt.memoizedState;
      if (l = a.destroy, r !== null && Sl(r, a.deps)) {
        i.memoizedState = Yr(t, n, l, r);
        return;
      }
    }
    He.flags |= e, i.memoizedState = Yr(1 | t, n, l, r);
  }
  function eu(e, t) {
    return qi(8390656, 8, e, t);
  }
  function Cl(e, t) {
    return Yi(2048, 8, e, t);
  }
  function tu(e, t) {
    return Yi(4, 2, e, t);
  }
  function nu(e, t) {
    return Yi(4, 4, e, t);
  }
  function ru(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function iu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Yi(4, 4, ru.bind(null, t, e), n);
  }
  function Nl() {
  }
  function su(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Sl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function lu(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Sl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function ou(e, t, n) {
    return (zn & 21) === 0 ? (e.baseState && (e.baseState = !1, gt = !0), e.memoizedState = n) : (zt(n, t) || (n = Oo(), He.lanes |= n, In |= n, e.baseState = !0), t);
  }
  function id(e, t) {
    var n = Ce;
    Ce = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = xl.transition;
    xl.transition = {};
    try {
      e(!1), t();
    } finally {
      Ce = n, xl.transition = r;
    }
  }
  function au() {
    return Rt().memoizedState;
  }
  function sd(e, t, n) {
    var r = En(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, uu(e)) cu(t, n);
    else if (n = $a(e, t, n, r), n !== null) {
      var i = mt();
      $t(n, e, r, i), fu(n, t, r);
    }
  }
  function ld(e, t, n) {
    var r = En(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (uu(e)) cu(t, i);
    else {
      var l = e.alternate;
      if (e.lanes === 0 && (l === null || l.lanes === 0) && (l = t.lastRenderedReducer, l !== null)) try {
        var a = t.lastRenderedState, h = l(a, n);
        if (i.hasEagerState = !0, i.eagerState = h, zt(h, a)) {
          var m = t.interleaved;
          m === null ? (i.next = i, ml(t)) : (i.next = m.next, m.next = i), t.interleaved = i;
          return;
        }
      } catch {
      }
      n = $a(e, t, i, r), n !== null && (i = mt(), $t(n, e, r, i), fu(n, t, r));
    }
  }
  function uu(e) {
    var t = e.alternate;
    return e === He || t !== null && t === He;
  }
  function cu(e, t) {
    Qr = Gi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function fu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Rs(e, n);
    }
  }
  var Xi = { readContext: Mt, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, od = { readContext: Mt, useCallback: function(e, t) {
    return qt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Mt, useEffect: eu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, qi(
      4194308,
      4,
      ru.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return qi(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return qi(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = qt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = qt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = sd.bind(null, He, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = qt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Za, useDebugValue: Nl, useDeferredValue: function(e) {
    return qt().memoizedState = e;
  }, useTransition: function() {
    var e = Za(!1), t = e[0];
    return e = id.bind(null, e[1]), qt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = He, i = qt();
    if (Oe) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), st === null) throw Error(o(349));
      (zn & 30) !== 0 || Ga(r, t, n);
    }
    i.memoizedState = n;
    var l = { value: n, getSnapshot: t };
    return i.queue = l, eu(Ya.bind(
      null,
      r,
      l,
      e
    ), [e]), r.flags |= 2048, Yr(9, qa.bind(null, r, l, n, t), void 0, null), n;
  }, useId: function() {
    var e = qt(), t = st.identifierPrefix;
    if (Oe) {
      var n = nn, r = tn;
      n = (r & ~(1 << 32 - Ft(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Gr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = rd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, ad = {
    readContext: Mt,
    useCallback: su,
    useContext: Mt,
    useEffect: Cl,
    useImperativeHandle: iu,
    useInsertionEffect: tu,
    useLayoutEffect: nu,
    useMemo: lu,
    useReducer: Tl,
    useRef: ba,
    useState: function() {
      return Tl(qr);
    },
    useDebugValue: Nl,
    useDeferredValue: function(e) {
      var t = Rt();
      return ou(t, nt.memoizedState, e);
    },
    useTransition: function() {
      var e = Tl(qr)[0], t = Rt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ka,
    useSyncExternalStore: Qa,
    useId: au,
    unstable_isNewReconciler: !1
  }, ud = { readContext: Mt, useCallback: su, useContext: Mt, useEffect: Cl, useImperativeHandle: iu, useInsertionEffect: tu, useLayoutEffect: nu, useMemo: lu, useReducer: jl, useRef: ba, useState: function() {
    return jl(qr);
  }, useDebugValue: Nl, useDeferredValue: function(e) {
    var t = Rt();
    return nt === null ? t.memoizedState = e : ou(t, nt.memoizedState, e);
  }, useTransition: function() {
    var e = jl(qr)[0], t = Rt().memoizedState;
    return [e, t];
  }, useMutableSource: Ka, useSyncExternalStore: Qa, useId: au, unstable_isNewReconciler: !1 };
  function Ot(e, t) {
    if (e && e.defaultProps) {
      t = H({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ml(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : H({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ji = { isMounted: function(e) {
    return (e = e._reactInternals) ? Nn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), i = En(e), l = sn(r, i);
    l.payload = t, n != null && (l.callback = n), t = kn(e, l, i), t !== null && ($t(t, e, i, r), Hi(t, e, i));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), i = En(e), l = sn(r, i);
    l.tag = 1, l.payload = t, n != null && (l.callback = n), t = kn(e, l, i), t !== null && ($t(t, e, i, r), Hi(t, e, i));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = mt(), r = En(e), i = sn(n, r);
    i.tag = 2, t != null && (i.callback = t), t = kn(e, i, r), t !== null && ($t(t, e, r, n), Hi(t, e, r));
  } };
  function du(e, t, n, r, i, l, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, l, a) : t.prototype && t.prototype.isPureReactComponent ? !zr(n, r) || !zr(i, l) : !0;
  }
  function hu(e, t, n) {
    var r = !1, i = vn, l = t.contextType;
    return typeof l == "object" && l !== null ? l = Mt(l) : (i = yt(t) ? Rn : ut.current, r = t.contextTypes, l = (r = r != null) ? rr(e, i) : vn), t = new t(n, l), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ji, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = l), t;
  }
  function pu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ji.enqueueReplaceState(t, t.state, null);
  }
  function Rl(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, vl(e);
    var l = t.contextType;
    typeof l == "object" && l !== null ? i.context = Mt(l) : (l = yt(t) ? Rn : ut.current, i.context = rr(e, l)), i.state = e.memoizedState, l = t.getDerivedStateFromProps, typeof l == "function" && (Ml(e, t, l, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && Ji.enqueueReplaceState(i, i.state, null), Wi(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function fr(e, t) {
    try {
      var n = "", r = t;
      do
        n += pe(r), r = r.return;
      while (r);
      var i = n;
    } catch (l) {
      i = `
Error generating stack: ` + l.message + `
` + l.stack;
    }
    return { value: e, source: t, stack: i, digest: null };
  }
  function Pl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Ll(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var cd = typeof WeakMap == "function" ? WeakMap : Map;
  function mu(e, t, n) {
    n = sn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      is || (is = !0, Gl = r), Ll(e, t);
    }, n;
  }
  function vu(e, t, n) {
    n = sn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = t.value;
      n.payload = function() {
        return r(i);
      }, n.callback = function() {
        Ll(e, t);
      };
    }
    var l = e.stateNode;
    return l !== null && typeof l.componentDidCatch == "function" && (n.callback = function() {
      Ll(e, t), typeof r != "function" && (xn === null ? xn = /* @__PURE__ */ new Set([this]) : xn.add(this));
      var a = t.stack;
      this.componentDidCatch(t.value, { componentStack: a !== null ? a : "" });
    }), n;
  }
  function yu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new cd();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(n) || (i.add(n), e = _d.bind(null, e, t, n), t.then(e, e));
  }
  function gu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function ku(e, t, n, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = sn(-1, 1), t.tag = 2, kn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var fd = J.ReactCurrentOwner, gt = !1;
  function pt(e, t, n, r) {
    t.child = e === null ? Ba(t, null, n, r) : or(t, e.child, n, r);
  }
  function wu(e, t, n, r, i) {
    n = n.render;
    var l = t.ref;
    return ur(t, i), r = El(e, t, n, r, l, i), n = _l(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, ln(e, t, i)) : (Oe && n && ll(t), t.flags |= 1, pt(e, t, r, i), t.child);
  }
  function xu(e, t, n, r, i) {
    if (e === null) {
      var l = n.type;
      return typeof l == "function" && !eo(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = l, Su(e, t, l, r, i)) : (e = cs(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (l = e.child, (e.lanes & i) === 0) {
      var a = l.memoizedProps;
      if (n = n.compare, n = n !== null ? n : zr, n(a, r) && e.ref === t.ref) return ln(e, t, i);
    }
    return t.flags |= 1, e = Tn(l, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Su(e, t, n, r, i) {
    if (e !== null) {
      var l = e.memoizedProps;
      if (zr(l, r) && e.ref === t.ref) if (gt = !1, t.pendingProps = r = l, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (gt = !0);
      else return t.lanes = e.lanes, ln(e, t, i);
    }
    return Al(e, t, n, r, i);
  }
  function Eu(e, t, n) {
    var r = t.pendingProps, i = r.children, l = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Le(hr, Tt), Tt |= n;
    else {
      if ((n & 1073741824) === 0) return e = l !== null ? l.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Le(hr, Tt), Tt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = l !== null ? l.baseLanes : n, Le(hr, Tt), Tt |= r;
    }
    else l !== null ? (r = l.baseLanes | n, t.memoizedState = null) : r = n, Le(hr, Tt), Tt |= r;
    return pt(e, t, i, n), t.child;
  }
  function _u(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Al(e, t, n, r, i) {
    var l = yt(n) ? Rn : ut.current;
    return l = rr(t, l), ur(t, i), n = El(e, t, n, r, l, i), r = _l(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, ln(e, t, i)) : (Oe && r && ll(t), t.flags |= 1, pt(e, t, n, i), t.child);
  }
  function Tu(e, t, n, r, i) {
    if (yt(n)) {
      var l = !0;
      zi(t);
    } else l = !1;
    if (ur(t, i), t.stateNode === null) bi(e, t), hu(t, n, r), Rl(t, n, r, i), r = !0;
    else if (e === null) {
      var a = t.stateNode, h = t.memoizedProps;
      a.props = h;
      var m = a.context, S = n.contextType;
      typeof S == "object" && S !== null ? S = Mt(S) : (S = yt(n) ? Rn : ut.current, S = rr(t, S));
      var R = n.getDerivedStateFromProps, F = typeof R == "function" || typeof a.getSnapshotBeforeUpdate == "function";
      F || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (h !== r || m !== S) && pu(t, a, r, S), gn = !1;
      var M = t.memoizedState;
      a.state = M, Wi(t, r, a, i), m = t.memoizedState, h !== r || M !== m || vt.current || gn ? (typeof R == "function" && (Ml(t, n, R, r), m = t.memoizedState), (h = gn || du(t, n, h, r, M, m, S)) ? (F || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = S, r = h) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      a = t.stateNode, Va(e, t), h = t.memoizedProps, S = t.type === t.elementType ? h : Ot(t.type, h), a.props = S, F = t.pendingProps, M = a.context, m = n.contextType, typeof m == "object" && m !== null ? m = Mt(m) : (m = yt(n) ? Rn : ut.current, m = rr(t, m));
      var Q = n.getDerivedStateFromProps;
      (R = typeof Q == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (h !== F || M !== m) && pu(t, a, r, m), gn = !1, M = t.memoizedState, a.state = M, Wi(t, r, a, i);
      var Y = t.memoizedState;
      h !== F || M !== Y || vt.current || gn ? (typeof Q == "function" && (Ml(t, n, Q, r), Y = t.memoizedState), (S = gn || du(t, n, S, r, M, Y, m) || !1) ? (R || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, Y, m), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, Y, m)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || h === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Y), a.props = r, a.state = Y, a.context = m, r = S) : (typeof a.componentDidUpdate != "function" || h === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Fl(e, t, n, r, l, i);
  }
  function Fl(e, t, n, r, i, l) {
    _u(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return i && Ra(t, n, !1), ln(e, t, l);
    r = t.stateNode, fd.current = t;
    var h = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = or(t, e.child, null, l), t.child = or(t, null, h, l)) : pt(e, t, h, l), t.memoizedState = r.state, i && Ra(t, n, !0), t.child;
  }
  function ju(e) {
    var t = e.stateNode;
    t.pendingContext ? Na(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Na(e, t.context, !1), yl(e, t.containerInfo);
  }
  function Cu(e, t, n, r, i) {
    return lr(), cl(i), t.flags |= 256, pt(e, t, n, r), t.child;
  }
  var zl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Il(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Nu(e, t, n) {
    var r = t.pendingProps, i = Ue.current, l = !1, a = (t.flags & 128) !== 0, h;
    if ((h = a) || (h = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), h ? (l = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), Le(Ue, i & 1), e === null)
      return ul(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (a = r.children, e = r.fallback, l ? (r = t.mode, l = t.child, a = { mode: "hidden", children: a }, (r & 1) === 0 && l !== null ? (l.childLanes = 0, l.pendingProps = a) : l = fs(a, r, 0, null), e = $n(e, r, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = Il(n), t.memoizedState = zl, e) : Ol(t, a));
    if (i = e.memoizedState, i !== null && (h = i.dehydrated, h !== null)) return dd(e, t, a, r, h, i, n);
    if (l) {
      l = r.fallback, a = t.mode, i = e.child, h = i.sibling;
      var m = { mode: "hidden", children: r.children };
      return (a & 1) === 0 && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = m, t.deletions = null) : (r = Tn(i, m), r.subtreeFlags = i.subtreeFlags & 14680064), h !== null ? l = Tn(h, l) : (l = $n(l, a, n, null), l.flags |= 2), l.return = t, r.return = t, r.sibling = l, t.child = r, r = l, l = t.child, a = e.child.memoizedState, a = a === null ? Il(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, l.memoizedState = a, l.childLanes = e.childLanes & ~n, t.memoizedState = zl, r;
    }
    return l = e.child, e = l.sibling, r = Tn(l, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Ol(e, t) {
    return t = fs({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Zi(e, t, n, r) {
    return r !== null && cl(r), or(t, e.child, null, n), e = Ol(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function dd(e, t, n, r, i, l, a) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Pl(Error(o(422))), Zi(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (l = r.fallback, i = t.mode, r = fs({ mode: "visible", children: r.children }, i, 0, null), l = $n(l, i, a, null), l.flags |= 2, r.return = t, l.return = t, r.sibling = l, t.child = r, (t.mode & 1) !== 0 && or(t, e.child, null, a), t.child.memoizedState = Il(a), t.memoizedState = zl, l);
    if ((t.mode & 1) === 0) return Zi(e, t, a, null);
    if (i.data === "$!") {
      if (r = i.nextSibling && i.nextSibling.dataset, r) var h = r.dgst;
      return r = h, l = Error(o(419)), r = Pl(l, r, void 0), Zi(e, t, a, r);
    }
    if (h = (a & e.childLanes) !== 0, gt || h) {
      if (r = st, r !== null) {
        switch (a & -a) {
          case 4:
            i = 2;
            break;
          case 16:
            i = 8;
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
            i = 32;
            break;
          case 536870912:
            i = 268435456;
            break;
          default:
            i = 0;
        }
        i = (i & (r.suspendedLanes | a)) !== 0 ? 0 : i, i !== 0 && i !== l.retryLane && (l.retryLane = i, rn(e, i), $t(r, e, i, -1));
      }
      return bl(), r = Pl(Error(o(421))), Zi(e, t, a, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Td.bind(null, e), i._reactRetry = t, null) : (e = l.treeContext, _t = pn(i.nextSibling), Et = t, Oe = !0, It = null, e !== null && (Ct[Nt++] = tn, Ct[Nt++] = nn, Ct[Nt++] = Pn, tn = e.id, nn = e.overflow, Pn = t), t = Ol(t, r.children), t.flags |= 4096, t);
  }
  function Mu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), pl(e.return, t, n);
  }
  function Dl(e, t, n, r, i) {
    var l = e.memoizedState;
    l === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (l.isBackwards = t, l.rendering = null, l.renderingStartTime = 0, l.last = r, l.tail = n, l.tailMode = i);
  }
  function Ru(e, t, n) {
    var r = t.pendingProps, i = r.revealOrder, l = r.tail;
    if (pt(e, t, r.children, n), r = Ue.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Mu(e, n, t);
        else if (e.tag === 19) Mu(e, n, t);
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
    else switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && Ki(e) === null && (i = n), n = n.sibling;
        n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Dl(t, !1, i, n, l);
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && Ki(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        Dl(t, !0, n, null, l);
        break;
      case "together":
        Dl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function bi(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function ln(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), In |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = Tn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Tn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function hd(e, t, n) {
    switch (t.tag) {
      case 3:
        ju(t), lr();
        break;
      case 5:
        Wa(t);
        break;
      case 1:
        yt(t.type) && zi(t);
        break;
      case 4:
        yl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        Le(Vi, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Le(Ue, Ue.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Nu(e, t, n) : (Le(Ue, Ue.current & 1), e = ln(e, t, n), e !== null ? e.sibling : null);
        Le(Ue, Ue.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Ru(e, t, n);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Le(Ue, Ue.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Eu(e, t, n);
    }
    return ln(e, t, n);
  }
  var Pu, Bl, Lu, Au;
  Pu = function(e, t) {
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
  }, Bl = function() {
  }, Lu = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, Fn(Gt.current);
      var l = null;
      switch (n) {
        case "input":
          i = re(e, i), r = re(e, r), l = [];
          break;
        case "select":
          i = H({}, i, { value: void 0 }), r = H({}, r, { value: void 0 }), l = [];
          break;
        case "textarea":
          i = jt(e, i), r = jt(e, r), l = [];
          break;
        default:
          typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Li);
      }
      ye(n, r);
      var a;
      n = null;
      for (S in i) if (!r.hasOwnProperty(S) && i.hasOwnProperty(S) && i[S] != null) if (S === "style") {
        var h = i[S];
        for (a in h) h.hasOwnProperty(a) && (n || (n = {}), n[a] = "");
      } else S !== "dangerouslySetInnerHTML" && S !== "children" && S !== "suppressContentEditableWarning" && S !== "suppressHydrationWarning" && S !== "autoFocus" && (f.hasOwnProperty(S) ? l || (l = []) : (l = l || []).push(S, null));
      for (S in r) {
        var m = r[S];
        if (h = i?.[S], r.hasOwnProperty(S) && m !== h && (m != null || h != null)) if (S === "style") if (h) {
          for (a in h) !h.hasOwnProperty(a) || m && m.hasOwnProperty(a) || (n || (n = {}), n[a] = "");
          for (a in m) m.hasOwnProperty(a) && h[a] !== m[a] && (n || (n = {}), n[a] = m[a]);
        } else n || (l || (l = []), l.push(
          S,
          n
        )), n = m;
        else S === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, h = h ? h.__html : void 0, m != null && h !== m && (l = l || []).push(S, m)) : S === "children" ? typeof m != "string" && typeof m != "number" || (l = l || []).push(S, "" + m) : S !== "suppressContentEditableWarning" && S !== "suppressHydrationWarning" && (f.hasOwnProperty(S) ? (m != null && S === "onScroll" && Fe("scroll", e), l || h === m || (l = [])) : (l = l || []).push(S, m));
      }
      n && (l = l || []).push("style", n);
      var S = l;
      (t.updateQueue = S) && (t.flags |= 4);
    }
  }, Au = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Xr(e, t) {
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
    if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
    else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function pd(e, t, n) {
    var r = t.pendingProps;
    switch (ol(t), t.tag) {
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
        return r = t.stateNode, cr(), ze(vt), ze(ut), wl(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Bi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, It !== null && (Xl(It), It = null))), Bl(e, t), ft(t), null;
      case 5:
        gl(t);
        var i = Fn(Kr.current);
        if (n = t.type, e !== null && t.stateNode != null) Lu(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return ft(t), null;
          }
          if (e = Fn(Gt.current), Bi(t)) {
            r = t.stateNode, n = t.type;
            var l = t.memoizedProps;
            switch (r[Qt] = t, r[$r] = l, e = (t.mode & 1) !== 0, n) {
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
                for (i = 0; i < Or.length; i++) Fe(Or[i], r);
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
            ye(n, l), i = null;
            for (var a in l) if (l.hasOwnProperty(a)) {
              var h = l[a];
              a === "children" ? typeof h == "string" ? r.textContent !== h && (l.suppressHydrationWarning !== !0 && Pi(r.textContent, h, e), i = ["children", h]) : typeof h == "number" && r.textContent !== "" + h && (l.suppressHydrationWarning !== !0 && Pi(
                r.textContent,
                h,
                e
              ), i = ["children", "" + h]) : f.hasOwnProperty(a) && h != null && a === "onScroll" && Fe("scroll", r);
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
                typeof l.onClick == "function" && (r.onclick = Li);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            a = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Vt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[Qt] = t, e[$r] = r, Pu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (a = ke(n, r), n) {
                case "dialog":
                  Fe("cancel", e), Fe("close", e), i = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Fe("load", e), i = r;
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < Or.length; i++) Fe(Or[i], e);
                  i = r;
                  break;
                case "source":
                  Fe("error", e), i = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Fe(
                    "error",
                    e
                  ), Fe("load", e), i = r;
                  break;
                case "details":
                  Fe("toggle", e), i = r;
                  break;
                case "input":
                  ve(e, r), i = re(e, r), Fe("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = H({}, r, { value: void 0 }), Fe("invalid", e);
                  break;
                case "textarea":
                  Ve(e, r), i = jt(e, r), Fe("invalid", e);
                  break;
                default:
                  i = r;
              }
              ye(n, i), h = i;
              for (l in h) if (h.hasOwnProperty(l)) {
                var m = h[l];
                l === "style" ? Jt(e, m) : l === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, m != null && Xt(e, m)) : l === "children" ? typeof m == "string" ? (n !== "textarea" || m !== "") && Ut(e, m) : typeof m == "number" && Ut(e, "" + m) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (f.hasOwnProperty(l) ? m != null && l === "onScroll" && Fe("scroll", e) : m != null && W(e, l, m, a));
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
                  typeof i.onClick == "function" && (e.onclick = Li);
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
        if (e && t.stateNode != null) Au(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = Fn(Kr.current), Fn(Gt.current), Bi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Qt] = t, (l = r.nodeValue !== n) && (e = Et, e !== null)) switch (e.tag) {
              case 3:
                Pi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Pi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            l && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Qt] = t, t.stateNode = r;
        }
        return ft(t), null;
      case 13:
        if (ze(Ue), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Oe && _t !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Ia(), lr(), t.flags |= 98560, l = !1;
          else if (l = Bi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
              l[Qt] = t;
            } else lr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ft(t), l = !1;
          } else It !== null && (Xl(It), It = null), l = !0;
          if (!l) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ue.current & 1) !== 0 ? rt === 0 && (rt = 3) : bl())), t.updateQueue !== null && (t.flags |= 4), ft(t), null);
      case 4:
        return cr(), Bl(e, t), e === null && Dr(t.stateNode.containerInfo), ft(t), null;
      case 10:
        return hl(t.type._context), ft(t), null;
      case 17:
        return yt(t.type) && Fi(), ft(t), null;
      case 19:
        if (ze(Ue), l = t.memoizedState, l === null) return ft(t), null;
        if (r = (t.flags & 128) !== 0, a = l.rendering, a === null) if (r) Xr(l, !1);
        else {
          if (rt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (a = Ki(e), a !== null) {
              for (t.flags |= 128, Xr(l, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) l = n, e = r, l.flags &= 14680066, a = l.alternate, a === null ? (l.childLanes = 0, l.lanes = e, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = a.childLanes, l.lanes = a.lanes, l.child = a.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = a.memoizedProps, l.memoizedState = a.memoizedState, l.updateQueue = a.updateQueue, l.type = a.type, e = a.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Le(Ue, Ue.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          l.tail !== null && Ze() > pr && (t.flags |= 128, r = !0, Xr(l, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Ki(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Xr(l, !0), l.tail === null && l.tailMode === "hidden" && !a.alternate && !Oe) return ft(t), null;
          } else 2 * Ze() - l.renderingStartTime > pr && n !== 1073741824 && (t.flags |= 128, r = !0, Xr(l, !1), t.lanes = 4194304);
          l.isBackwards ? (a.sibling = t.child, t.child = a) : (n = l.last, n !== null ? n.sibling = a : t.child = a, l.last = a);
        }
        return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = Ze(), t.sibling = null, n = Ue.current, Le(Ue, r ? n & 1 | 2 : n & 1), t) : (ft(t), null);
      case 22:
      case 23:
        return Zl(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Tt & 1073741824) !== 0 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function md(e, t) {
    switch (ol(t), t.tag) {
      case 1:
        return yt(t.type) && Fi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return cr(), ze(vt), ze(ut), wl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return gl(t), null;
      case 13:
        if (ze(Ue), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          lr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ze(Ue), null;
      case 4:
        return cr(), null;
      case 10:
        return hl(t.type._context), null;
      case 22:
      case 23:
        return Zl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var es = !1, dt = !1, vd = typeof WeakSet == "function" ? WeakSet : Set, G = null;
  function dr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ge(e, t, r);
    }
    else n.current = null;
  }
  function $l(e, t, n) {
    try {
      n();
    } catch (r) {
      Ge(e, t, r);
    }
  }
  var Fu = !1;
  function yd(e, t) {
    if (Zs = wi, e = da(), Ws(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset, l = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, l.nodeType;
          } catch {
            n = null;
            break e;
          }
          var a = 0, h = -1, m = -1, S = 0, R = 0, F = e, M = null;
          t: for (; ; ) {
            for (var Q; F !== n || i !== 0 && F.nodeType !== 3 || (h = a + i), F !== l || r !== 0 && F.nodeType !== 3 || (m = a + r), F.nodeType === 3 && (a += F.nodeValue.length), (Q = F.firstChild) !== null; )
              M = F, F = Q;
            for (; ; ) {
              if (F === e) break t;
              if (M === n && ++S === i && (h = a), M === l && ++R === r && (m = a), (Q = F.nextSibling) !== null) break;
              F = M, M = F.parentNode;
            }
            F = Q;
          }
          n = h === -1 || m === -1 ? null : { start: h, end: m };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (bs = { focusedElem: e, selectionRange: n }, wi = !1, G = t; G !== null; ) if (t = G, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, G = e;
    else for (; G !== null; ) {
      t = G;
      try {
        var Y = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Y !== null) {
              var X = Y.memoizedProps, be = Y.memoizedState, w = t.stateNode, v = w.getSnapshotBeforeUpdate(t.elementType === t.type ? X : Ot(t.type, X), be);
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
    return Y = Fu, Fu = !1, Y;
  }
  function Jr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var i = r = r.next;
      do {
        if ((i.tag & e) === e) {
          var l = i.destroy;
          i.destroy = void 0, l !== void 0 && $l(t, n, l);
        }
        i = i.next;
      } while (i !== r);
    }
  }
  function ts(e, t) {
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
  function Vl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function zu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, zu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Qt], delete t[$r], delete t[rl], delete t[bf], delete t[ed])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Iu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ou(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Iu(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ul(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Li));
    else if (r !== 4 && (e = e.child, e !== null)) for (Ul(e, t, n), e = e.sibling; e !== null; ) Ul(e, t, n), e = e.sibling;
  }
  function Hl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Hl(e, t, n), e = e.sibling; e !== null; ) Hl(e, t, n), e = e.sibling;
  }
  var ot = null, Dt = !1;
  function wn(e, t, n) {
    for (n = n.child; n !== null; ) Du(e, t, n), n = n.sibling;
  }
  function Du(e, t, n) {
    if (Kt && typeof Kt.onCommitFiberUnmount == "function") try {
      Kt.onCommitFiberUnmount(pi, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        dt || dr(n, t);
      case 6:
        var r = ot, i = Dt;
        ot = null, wn(e, t, n), ot = r, Dt = i, ot !== null && (Dt ? (e = ot, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ot.removeChild(n.stateNode));
        break;
      case 18:
        ot !== null && (Dt ? (e = ot, n = n.stateNode, e.nodeType === 8 ? nl(e.parentNode, n) : e.nodeType === 1 && nl(e, n), Mr(e)) : nl(ot, n.stateNode));
        break;
      case 4:
        r = ot, i = Dt, ot = n.stateNode.containerInfo, Dt = !0, wn(e, t, n), ot = r, Dt = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!dt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          i = r = r.next;
          do {
            var l = i, a = l.destroy;
            l = l.tag, a !== void 0 && ((l & 2) !== 0 || (l & 4) !== 0) && $l(n, t, a), i = i.next;
          } while (i !== r);
        }
        wn(e, t, n);
        break;
      case 1:
        if (!dt && (dr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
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
  function Bu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new vd()), t.forEach(function(r) {
        var i = jd.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      });
    }
  }
  function Bt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var i = n[r];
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
        Du(l, a, i), ot = null, Dt = !1;
        var m = i.alternate;
        m !== null && (m.return = null), i.return = null;
      } catch (S) {
        Ge(i, t, S);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) $u(t, e), t = t.sibling;
  }
  function $u(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Bt(t, e), Yt(e), r & 4) {
          try {
            Jr(3, e, e.return), ts(3, e);
          } catch (X) {
            Ge(e, e.return, X);
          }
          try {
            Jr(5, e, e.return);
          } catch (X) {
            Ge(e, e.return, X);
          }
        }
        break;
      case 1:
        Bt(t, e), Yt(e), r & 512 && n !== null && dr(n, n.return);
        break;
      case 5:
        if (Bt(t, e), Yt(e), r & 512 && n !== null && dr(n, n.return), e.flags & 32) {
          var i = e.stateNode;
          try {
            Ut(i, "");
          } catch (X) {
            Ge(e, e.return, X);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var l = e.memoizedProps, a = n !== null ? n.memoizedProps : l, h = e.type, m = e.updateQueue;
          if (e.updateQueue = null, m !== null) try {
            h === "input" && l.type === "radio" && l.name != null && ge(i, l), ke(h, a);
            var S = ke(h, l);
            for (a = 0; a < m.length; a += 2) {
              var R = m[a], F = m[a + 1];
              R === "style" ? Jt(i, F) : R === "dangerouslySetInnerHTML" ? Xt(i, F) : R === "children" ? Ut(i, F) : W(i, R, F, S);
            }
            switch (h) {
              case "input":
                Te(i, l);
                break;
              case "textarea":
                je(i, l);
                break;
              case "select":
                var M = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!l.multiple;
                var Q = l.value;
                Q != null ? Xe(i, !!l.multiple, Q, !1) : M !== !!l.multiple && (l.defaultValue != null ? Xe(
                  i,
                  !!l.multiple,
                  l.defaultValue,
                  !0
                ) : Xe(i, !!l.multiple, l.multiple ? [] : "", !1));
            }
            i[$r] = l;
          } catch (X) {
            Ge(e, e.return, X);
          }
        }
        break;
      case 6:
        if (Bt(t, e), Yt(e), r & 4) {
          if (e.stateNode === null) throw Error(o(162));
          i = e.stateNode, l = e.memoizedProps;
          try {
            i.nodeValue = l;
          } catch (X) {
            Ge(e, e.return, X);
          }
        }
        break;
      case 3:
        if (Bt(t, e), Yt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Mr(t.containerInfo);
        } catch (X) {
          Ge(e, e.return, X);
        }
        break;
      case 4:
        Bt(t, e), Yt(e);
        break;
      case 13:
        Bt(t, e), Yt(e), i = e.child, i.flags & 8192 && (l = i.memoizedState !== null, i.stateNode.isHidden = l, !l || i.alternate !== null && i.alternate.memoizedState !== null || (Ql = Ze())), r & 4 && Bu(e);
        break;
      case 22:
        if (R = n !== null && n.memoizedState !== null, e.mode & 1 ? (dt = (S = dt) || R, Bt(t, e), dt = S) : Bt(t, e), Yt(e), r & 8192) {
          if (S = e.memoizedState !== null, (e.stateNode.isHidden = S) && !R && (e.mode & 1) !== 0) for (G = e, R = e.child; R !== null; ) {
            for (F = G = R; G !== null; ) {
              switch (M = G, Q = M.child, M.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Jr(4, M, M.return);
                  break;
                case 1:
                  dr(M, M.return);
                  var Y = M.stateNode;
                  if (typeof Y.componentWillUnmount == "function") {
                    r = M, n = M.return;
                    try {
                      t = r, Y.props = t.memoizedProps, Y.state = t.memoizedState, Y.componentWillUnmount();
                    } catch (X) {
                      Ge(r, n, X);
                    }
                  }
                  break;
                case 5:
                  dr(M, M.return);
                  break;
                case 22:
                  if (M.memoizedState !== null) {
                    Hu(F);
                    continue;
                  }
              }
              Q !== null ? (Q.return = M, G = Q) : Hu(F);
            }
            R = R.sibling;
          }
          e: for (R = null, F = e; ; ) {
            if (F.tag === 5) {
              if (R === null) {
                R = F;
                try {
                  i = F.stateNode, S ? (l = i.style, typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none") : (h = F.stateNode, m = F.memoizedProps.style, a = m != null && m.hasOwnProperty("display") ? m.display : null, h.style.display = oe("display", a));
                } catch (X) {
                  Ge(e, e.return, X);
                }
              }
            } else if (F.tag === 6) {
              if (R === null) try {
                F.stateNode.nodeValue = S ? "" : F.memoizedProps;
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
              R === F && (R = null), F = F.return;
            }
            R === F && (R = null), F.sibling.return = F.return, F = F.sibling;
          }
        }
        break;
      case 19:
        Bt(t, e), Yt(e), r & 4 && Bu(e);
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
            if (Iu(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (r.tag) {
          case 5:
            var i = r.stateNode;
            r.flags & 32 && (Ut(i, ""), r.flags &= -33);
            var l = Ou(e);
            Hl(e, l, i);
            break;
          case 3:
          case 4:
            var a = r.stateNode.containerInfo, h = Ou(e);
            Ul(e, h, a);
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
  function gd(e, t, n) {
    G = e, Vu(e);
  }
  function Vu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; G !== null; ) {
      var i = G, l = i.child;
      if (i.tag === 22 && r) {
        var a = i.memoizedState !== null || es;
        if (!a) {
          var h = i.alternate, m = h !== null && h.memoizedState !== null || dt;
          h = es;
          var S = dt;
          if (es = a, (dt = m) && !S) for (G = i; G !== null; ) a = G, m = a.child, a.tag === 22 && a.memoizedState !== null ? Wu(i) : m !== null ? (m.return = a, G = m) : Wu(i);
          for (; l !== null; ) G = l, Vu(l), l = l.sibling;
          G = i, es = h, dt = S;
        }
        Uu(e);
      } else (i.subtreeFlags & 8772) !== 0 && l !== null ? (l.return = i, G = l) : Uu(e);
    }
  }
  function Uu(e) {
    for (; G !== null; ) {
      var t = G;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              dt || ts(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !dt) if (n === null) r.componentDidMount();
              else {
                var i = t.elementType === t.type ? n.memoizedProps : Ot(t.type, n.memoizedProps);
                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var l = t.updateQueue;
              l !== null && Ha(t, l, r);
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
                Ha(t, a, n);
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
                var S = t.alternate;
                if (S !== null) {
                  var R = S.memoizedState;
                  if (R !== null) {
                    var F = R.dehydrated;
                    F !== null && Mr(F);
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
          dt || t.flags & 512 && Vl(t);
        } catch (M) {
          Ge(t, t.return, M);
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
  function Hu(e) {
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
  function Wu(e) {
    for (; G !== null; ) {
      var t = G;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ts(4, t);
            } catch (m) {
              Ge(t, n, m);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var i = t.return;
              try {
                r.componentDidMount();
              } catch (m) {
                Ge(t, i, m);
              }
            }
            var l = t.return;
            try {
              Vl(t);
            } catch (m) {
              Ge(t, l, m);
            }
            break;
          case 5:
            var a = t.return;
            try {
              Vl(t);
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
  var kd = Math.ceil, ns = J.ReactCurrentDispatcher, Wl = J.ReactCurrentOwner, Pt = J.ReactCurrentBatchConfig, Se = 0, st = null, tt = null, at = 0, Tt = 0, hr = mn(0), rt = 0, Zr = null, In = 0, rs = 0, Kl = 0, br = null, kt = null, Ql = 0, pr = 1 / 0, on = null, is = !1, Gl = null, xn = null, ss = !1, Sn = null, ls = 0, ei = 0, ql = null, os = -1, as = 0;
  function mt() {
    return (Se & 6) !== 0 ? Ze() : os !== -1 ? os : os = Ze();
  }
  function En(e) {
    return (e.mode & 1) === 0 ? 1 : (Se & 2) !== 0 && at !== 0 ? at & -at : nd.transition !== null ? (as === 0 && (as = Oo()), as) : (e = Ce, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Qo(e.type)), e);
  }
  function $t(e, t, n, r) {
    if (50 < ei) throw ei = 0, ql = null, Error(o(185));
    _r(e, n, r), ((Se & 2) === 0 || e !== st) && (e === st && ((Se & 2) === 0 && (rs |= n), rt === 4 && _n(e, at)), wt(e, r), n === 1 && Se === 0 && (t.mode & 1) === 0 && (pr = Ze() + 500, Ii && yn()));
  }
  function wt(e, t) {
    var n = e.callbackNode;
    tf(e, t);
    var r = yi(e, e === st ? at : 0);
    if (r === 0) n !== null && Fo(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Fo(n), t === 1) e.tag === 0 ? td(Qu.bind(null, e)) : Pa(Qu.bind(null, e)), Jf(function() {
        (Se & 6) === 0 && yn();
      }), n = null;
      else {
        switch (Do(r)) {
          case 1:
            n = Cs;
            break;
          case 4:
            n = zo;
            break;
          case 16:
            n = hi;
            break;
          case 536870912:
            n = Io;
            break;
          default:
            n = hi;
        }
        n = ec(n, Ku.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Ku(e, t) {
    if (os = -1, as = 0, (Se & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (mr() && e.callbackNode !== n) return null;
    var r = yi(e, e === st ? at : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = us(e, r);
    else {
      t = r;
      var i = Se;
      Se |= 2;
      var l = qu();
      (st !== e || at !== t) && (on = null, pr = Ze() + 500, Dn(e, t));
      do
        try {
          Sd();
          break;
        } catch (h) {
          Gu(e, h);
        }
      while (!0);
      dl(), ns.current = l, Se = i, tt !== null ? t = 0 : (st = null, at = 0, t = rt);
    }
    if (t !== 0) {
      if (t === 2 && (i = Ns(e), i !== 0 && (r = i, t = Yl(e, i))), t === 1) throw n = Zr, Dn(e, 0), _n(e, r), wt(e, Ze()), n;
      if (t === 6) _n(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !wd(i) && (t = us(e, r), t === 2 && (l = Ns(e), l !== 0 && (r = l, t = Yl(e, l))), t === 1)) throw n = Zr, Dn(e, 0), _n(e, r), wt(e, Ze()), n;
        switch (e.finishedWork = i, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Bn(e, kt, on);
            break;
          case 3:
            if (_n(e, r), (r & 130023424) === r && (t = Ql + 500 - Ze(), 10 < t)) {
              if (yi(e, 0) !== 0) break;
              if (i = e.suspendedLanes, (i & r) !== r) {
                mt(), e.pingedLanes |= e.suspendedLanes & i;
                break;
              }
              e.timeoutHandle = tl(Bn.bind(null, e, kt, on), t);
              break;
            }
            Bn(e, kt, on);
            break;
          case 4:
            if (_n(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var a = 31 - Ft(r);
              l = 1 << a, a = t[a], a > i && (i = a), r &= ~l;
            }
            if (r = i, r = Ze() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * kd(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = tl(Bn.bind(null, e, kt, on), r);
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
    return wt(e, Ze()), e.callbackNode === n ? Ku.bind(null, e) : null;
  }
  function Yl(e, t) {
    var n = br;
    return e.current.memoizedState.isDehydrated && (Dn(e, t).flags |= 256), e = us(e, t), e !== 2 && (t = kt, kt = n, t !== null && Xl(t)), e;
  }
  function Xl(e) {
    kt === null ? kt = e : kt.push.apply(kt, e);
  }
  function wd(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var i = n[r], l = i.getSnapshot;
          i = i.value;
          try {
            if (!zt(l(), i)) return !1;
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
    for (t &= ~Kl, t &= ~rs, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Ft(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Qu(e) {
    if ((Se & 6) !== 0) throw Error(o(327));
    mr();
    var t = yi(e, 0);
    if ((t & 1) === 0) return wt(e, Ze()), null;
    var n = us(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ns(e);
      r !== 0 && (t = r, n = Yl(e, r));
    }
    if (n === 1) throw n = Zr, Dn(e, 0), _n(e, t), wt(e, Ze()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Bn(e, kt, on), wt(e, Ze()), null;
  }
  function Jl(e, t) {
    var n = Se;
    Se |= 1;
    try {
      return e(t);
    } finally {
      Se = n, Se === 0 && (pr = Ze() + 500, Ii && yn());
    }
  }
  function On(e) {
    Sn !== null && Sn.tag === 0 && (Se & 6) === 0 && mr();
    var t = Se;
    Se |= 1;
    var n = Pt.transition, r = Ce;
    try {
      if (Pt.transition = null, Ce = 1, e) return e();
    } finally {
      Ce = r, Pt.transition = n, Se = t, (Se & 6) === 0 && yn();
    }
  }
  function Zl() {
    Tt = hr.current, ze(hr);
  }
  function Dn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Xf(n)), tt !== null) for (n = tt.return; n !== null; ) {
      var r = n;
      switch (ol(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Fi();
          break;
        case 3:
          cr(), ze(vt), ze(ut), wl();
          break;
        case 5:
          gl(r);
          break;
        case 4:
          cr();
          break;
        case 13:
          ze(Ue);
          break;
        case 19:
          ze(Ue);
          break;
        case 10:
          hl(r.type._context);
          break;
        case 22:
        case 23:
          Zl();
      }
      n = n.return;
    }
    if (st = e, tt = e = Tn(e.current, null), at = Tt = t, rt = 0, Zr = null, Kl = rs = In = 0, kt = br = null, An !== null) {
      for (t = 0; t < An.length; t++) if (n = An[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var i = r.next, l = n.pending;
        if (l !== null) {
          var a = l.next;
          l.next = i, r.next = a;
        }
        n.pending = r;
      }
      An = null;
    }
    return e;
  }
  function Gu(e, t) {
    do {
      var n = tt;
      try {
        if (dl(), Qi.current = Xi, Gi) {
          for (var r = He.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          Gi = !1;
        }
        if (zn = 0, it = nt = He = null, Qr = !1, Gr = 0, Wl.current = null, n === null || n.return === null) {
          rt = 1, Zr = t, tt = null;
          break;
        }
        e: {
          var l = e, a = n.return, h = n, m = t;
          if (t = at, h.flags |= 32768, m !== null && typeof m == "object" && typeof m.then == "function") {
            var S = m, R = h, F = R.tag;
            if ((R.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var M = R.alternate;
              M ? (R.updateQueue = M.updateQueue, R.memoizedState = M.memoizedState, R.lanes = M.lanes) : (R.updateQueue = null, R.memoizedState = null);
            }
            var Q = gu(a);
            if (Q !== null) {
              Q.flags &= -257, ku(Q, a, h, l, t), Q.mode & 1 && yu(l, S, t), t = Q, m = S;
              var Y = t.updateQueue;
              if (Y === null) {
                var X = /* @__PURE__ */ new Set();
                X.add(m), t.updateQueue = X;
              } else Y.add(m);
              break e;
            } else {
              if ((t & 1) === 0) {
                yu(l, S, t), bl();
                break e;
              }
              m = Error(o(426));
            }
          } else if (Oe && h.mode & 1) {
            var be = gu(a);
            if (be !== null) {
              (be.flags & 65536) === 0 && (be.flags |= 256), ku(be, a, h, l, t), cl(fr(m, h));
              break e;
            }
          }
          l = m = fr(m, h), rt !== 4 && (rt = 2), br === null ? br = [l] : br.push(l), l = a;
          do {
            switch (l.tag) {
              case 3:
                l.flags |= 65536, t &= -t, l.lanes |= t;
                var w = mu(l, m, t);
                Ua(l, w);
                break e;
              case 1:
                h = m;
                var v = l.type, x = l.stateNode;
                if ((l.flags & 128) === 0 && (typeof v.getDerivedStateFromError == "function" || x !== null && typeof x.componentDidCatch == "function" && (xn === null || !xn.has(x)))) {
                  l.flags |= 65536, t &= -t, l.lanes |= t;
                  var B = vu(l, h, t);
                  Ua(l, B);
                  break e;
                }
            }
            l = l.return;
          } while (l !== null);
        }
        Xu(n);
      } catch (b) {
        t = b, tt === n && n !== null && (tt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function qu() {
    var e = ns.current;
    return ns.current = Xi, e === null ? Xi : e;
  }
  function bl() {
    (rt === 0 || rt === 3 || rt === 2) && (rt = 4), st === null || (In & 268435455) === 0 && (rs & 268435455) === 0 || _n(st, at);
  }
  function us(e, t) {
    var n = Se;
    Se |= 2;
    var r = qu();
    (st !== e || at !== t) && (on = null, Dn(e, t));
    do
      try {
        xd();
        break;
      } catch (i) {
        Gu(e, i);
      }
    while (!0);
    if (dl(), Se = n, ns.current = r, tt !== null) throw Error(o(261));
    return st = null, at = 0, rt;
  }
  function xd() {
    for (; tt !== null; ) Yu(tt);
  }
  function Sd() {
    for (; tt !== null && !Qc(); ) Yu(tt);
  }
  function Yu(e) {
    var t = bu(e.alternate, e, Tt);
    e.memoizedProps = e.pendingProps, t === null ? Xu(e) : tt = t, Wl.current = null;
  }
  function Xu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = pd(n, t, Tt), n !== null) {
          tt = n;
          return;
        }
      } else {
        if (n = md(n, t), n !== null) {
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
    var r = Ce, i = Pt.transition;
    try {
      Pt.transition = null, Ce = 1, Ed(e, t, n, r);
    } finally {
      Pt.transition = i, Ce = r;
    }
    return null;
  }
  function Ed(e, t, n, r) {
    do
      mr();
    while (Sn !== null);
    if ((Se & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var l = n.lanes | n.childLanes;
    if (nf(e, l), e === st && (tt = st = null, at = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ss || (ss = !0, ec(hi, function() {
      return mr(), null;
    })), l = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || l) {
      l = Pt.transition, Pt.transition = null;
      var a = Ce;
      Ce = 1;
      var h = Se;
      Se |= 4, Wl.current = null, yd(e, n), $u(n, e), Hf(bs), wi = !!Zs, bs = Zs = null, e.current = n, gd(n), Gc(), Se = h, Ce = a, Pt.transition = l;
    } else e.current = n;
    if (ss && (ss = !1, Sn = e, ls = i), l = e.pendingLanes, l === 0 && (xn = null), Xc(n.stateNode), wt(e, Ze()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (is) throw is = !1, e = Gl, Gl = null, e;
    return (ls & 1) !== 0 && e.tag !== 0 && mr(), l = e.pendingLanes, (l & 1) !== 0 ? e === ql ? ei++ : (ei = 0, ql = e) : ei = 0, yn(), null;
  }
  function mr() {
    if (Sn !== null) {
      var e = Do(ls), t = Pt.transition, n = Ce;
      try {
        if (Pt.transition = null, Ce = 16 > e ? 16 : e, Sn === null) var r = !1;
        else {
          if (e = Sn, Sn = null, ls = 0, (Se & 6) !== 0) throw Error(o(331));
          var i = Se;
          for (Se |= 4, G = e.current; G !== null; ) {
            var l = G, a = l.child;
            if ((G.flags & 16) !== 0) {
              var h = l.deletions;
              if (h !== null) {
                for (var m = 0; m < h.length; m++) {
                  var S = h[m];
                  for (G = S; G !== null; ) {
                    var R = G;
                    switch (R.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Jr(8, R, l);
                    }
                    var F = R.child;
                    if (F !== null) F.return = R, G = F;
                    else for (; G !== null; ) {
                      R = G;
                      var M = R.sibling, Q = R.return;
                      if (zu(R), R === S) {
                        G = null;
                        break;
                      }
                      if (M !== null) {
                        M.return = Q, G = M;
                        break;
                      }
                      G = Q;
                    }
                  }
                }
                var Y = l.alternate;
                if (Y !== null) {
                  var X = Y.child;
                  if (X !== null) {
                    Y.child = null;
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
                  Jr(9, l, l.return);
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
                    ts(9, h);
                }
              } catch (b) {
                Ge(h, h.return, b);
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
          if (Se = i, yn(), Kt && typeof Kt.onPostCommitFiberRoot == "function") try {
            Kt.onPostCommitFiberRoot(pi, e);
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
  function Ju(e, t, n) {
    t = fr(n, t), t = mu(e, t, 1), e = kn(e, t, 1), t = mt(), e !== null && (_r(e, 1, t), wt(e, t));
  }
  function Ge(e, t, n) {
    if (e.tag === 3) Ju(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Ju(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (xn === null || !xn.has(r))) {
          e = fr(n, e), e = vu(t, e, 1), t = kn(t, e, 1), e = mt(), t !== null && (_r(t, 1, e), wt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function _d(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = mt(), e.pingedLanes |= e.suspendedLanes & n, st === e && (at & n) === n && (rt === 4 || rt === 3 && (at & 130023424) === at && 500 > Ze() - Ql ? Dn(e, 0) : Kl |= n), wt(e, t);
  }
  function Zu(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = vi, vi <<= 1, (vi & 130023424) === 0 && (vi = 4194304)));
    var n = mt();
    e = rn(e, t), e !== null && (_r(e, t, n), wt(e, n));
  }
  function Td(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Zu(e, n);
  }
  function jd(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    r !== null && r.delete(t), Zu(e, n);
  }
  var bu;
  bu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || vt.current) gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return gt = !1, hd(e, t, n);
      gt = (e.flags & 131072) !== 0;
    }
    else gt = !1, Oe && (t.flags & 1048576) !== 0 && La(t, Di, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        bi(e, t), e = t.pendingProps;
        var i = rr(t, ut.current);
        ur(t, n), i = El(null, t, r, e, i, n);
        var l = _l();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, yt(r) ? (l = !0, zi(t)) : l = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, vl(t), i.updater = Ji, t.stateNode = i, i._reactInternals = t, Rl(t, r, e, n), t = Fl(null, t, r, !0, l, n)) : (t.tag = 0, Oe && l && ll(t), pt(null, t, i, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (bi(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Nd(r), e = Ot(r, e), i) {
            case 0:
              t = Al(null, t, r, e, n);
              break e;
            case 1:
              t = Tu(null, t, r, e, n);
              break e;
            case 11:
              t = wu(null, t, r, e, n);
              break e;
            case 14:
              t = xu(null, t, r, Ot(r.type, e), n);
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
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ot(r, i), Al(e, t, r, i, n);
      case 1:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ot(r, i), Tu(e, t, r, i, n);
      case 3:
        e: {
          if (ju(t), e === null) throw Error(o(387));
          r = t.pendingProps, l = t.memoizedState, i = l.element, Va(e, t), Wi(t, r, null, n);
          var a = t.memoizedState;
          if (r = a.element, l.isDehydrated) if (l = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = l, t.memoizedState = l, t.flags & 256) {
            i = fr(Error(o(423)), t), t = Cu(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = fr(Error(o(424)), t), t = Cu(e, t, r, n, i);
            break e;
          } else for (_t = pn(t.stateNode.containerInfo.firstChild), Et = t, Oe = !0, It = null, n = Ba(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (lr(), r === i) {
              t = ln(e, t, n);
              break e;
            }
            pt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Wa(t), e === null && ul(t), r = t.type, i = t.pendingProps, l = e !== null ? e.memoizedProps : null, a = i.children, el(r, i) ? a = null : l !== null && el(r, l) && (t.flags |= 32), _u(e, t), pt(e, t, a, n), t.child;
      case 6:
        return e === null && ul(t), null;
      case 13:
        return Nu(e, t, n);
      case 4:
        return yl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = or(t, null, r, n) : pt(e, t, r, n), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ot(r, i), wu(e, t, r, i, n);
      case 7:
        return pt(e, t, t.pendingProps, n), t.child;
      case 8:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, l = t.memoizedProps, a = i.value, Le(Vi, r._currentValue), r._currentValue = a, l !== null) if (zt(l.value, a)) {
            if (l.children === i.children && !vt.current) {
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
                    var S = l.updateQueue;
                    if (S !== null) {
                      S = S.shared;
                      var R = S.pending;
                      R === null ? m.next = m : (m.next = R.next, R.next = m), S.pending = m;
                    }
                  }
                  l.lanes |= n, m = l.alternate, m !== null && (m.lanes |= n), pl(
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
              a.lanes |= n, h = a.alternate, h !== null && (h.lanes |= n), pl(a, n, t), a = l.sibling;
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
          pt(e, t, i.children, n), t = t.child;
        }
        return t;
      case 9:
        return i = t.type, r = t.pendingProps.children, ur(t, n), i = Mt(i), r = r(i), t.flags |= 1, pt(e, t, r, n), t.child;
      case 14:
        return r = t.type, i = Ot(r, t.pendingProps), i = Ot(r.type, i), xu(e, t, r, i, n);
      case 15:
        return Su(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ot(r, i), bi(e, t), t.tag = 1, yt(r) ? (e = !0, zi(t)) : e = !1, ur(t, n), hu(t, r, i), Rl(t, r, i, n), Fl(null, t, r, !0, e, n);
      case 19:
        return Ru(e, t, n);
      case 22:
        return Eu(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function ec(e, t) {
    return Ao(e, t);
  }
  function Cd(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Lt(e, t, n, r) {
    return new Cd(e, t, n, r);
  }
  function eo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Nd(e) {
    if (typeof e == "function") return eo(e) ? 1 : 0;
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
  function cs(e, t, n, r, i, l) {
    var a = 2;
    if (r = e, typeof e == "function") eo(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else e: switch (e) {
      case ne:
        return $n(n.children, i, l, t);
      case he:
        a = 8, i |= 8;
        break;
      case Ne:
        return e = Lt(12, n, t, i | 2), e.elementType = Ne, e.lanes = l, e;
      case Re:
        return e = Lt(13, n, t, i), e.elementType = Re, e.lanes = l, e;
      case Be:
        return e = Lt(19, n, t, i), e.elementType = Be, e.lanes = l, e;
      case Ee:
        return fs(n, i, l, t);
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
    return t = Lt(a, n, t, i), t.elementType = e, t.type = r, t.lanes = l, t;
  }
  function $n(e, t, n, r) {
    return e = Lt(7, e, r, t), e.lanes = n, e;
  }
  function fs(e, t, n, r) {
    return e = Lt(22, e, r, t), e.elementType = Ee, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function to(e, t, n) {
    return e = Lt(6, e, null, t), e.lanes = n, e;
  }
  function no(e, t, n) {
    return t = Lt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Md(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ms(0), this.expirationTimes = Ms(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ms(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function ro(e, t, n, r, i, l, a, h, m) {
    return e = new Md(e, t, n, h, m), t === 1 ? (t = 1, l === !0 && (t |= 8)) : t = 0, l = Lt(3, null, null, t), e.current = l, l.stateNode = e, l.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, vl(l), e;
  }
  function Rd(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: U, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function tc(e) {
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
      if (yt(n)) return Ma(e, n, t);
    }
    return t;
  }
  function nc(e, t, n, r, i, l, a, h, m) {
    return e = ro(n, r, !0, e, i, l, a, h, m), e.context = tc(null), n = e.current, r = mt(), i = En(n), l = sn(r, i), l.callback = t ?? null, kn(n, l, i), e.current.lanes = i, _r(e, i, r), wt(e, r), e;
  }
  function ds(e, t, n, r) {
    var i = t.current, l = mt(), a = En(i);
    return n = tc(n), t.context === null ? t.context = n : t.pendingContext = n, t = sn(l, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = kn(i, t, a), e !== null && ($t(e, i, a, l), Hi(e, i, a)), a;
  }
  function hs(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function rc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function io(e, t) {
    rc(e, t), (e = e.alternate) && rc(e, t);
  }
  function Pd() {
    return null;
  }
  var ic = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function so(e) {
    this._internalRoot = e;
  }
  ps.prototype.render = so.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ds(e, t, null, null);
  }, ps.prototype.unmount = so.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      On(function() {
        ds(null, e, null, null);
      }), t[bt] = null;
    }
  };
  function ps(e) {
    this._internalRoot = e;
  }
  ps.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Vo();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < fn.length && t !== 0 && t < fn[n].priority; n++) ;
      fn.splice(n, 0, e), n === 0 && Wo(e);
    }
  };
  function lo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ms(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function sc() {
  }
  function Ld(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var l = r;
        r = function() {
          var S = hs(a);
          l.call(S);
        };
      }
      var a = nc(t, r, e, 0, null, !1, !1, "", sc);
      return e._reactRootContainer = a, e[bt] = a.current, Dr(e.nodeType === 8 ? e.parentNode : e), On(), a;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var h = r;
      r = function() {
        var S = hs(m);
        h.call(S);
      };
    }
    var m = ro(e, 0, !1, null, null, !1, !1, "", sc);
    return e._reactRootContainer = m, e[bt] = m.current, Dr(e.nodeType === 8 ? e.parentNode : e), On(function() {
      ds(t, m, n, r);
    }), m;
  }
  function vs(e, t, n, r, i) {
    var l = n._reactRootContainer;
    if (l) {
      var a = l;
      if (typeof i == "function") {
        var h = i;
        i = function() {
          var m = hs(a);
          h.call(m);
        };
      }
      ds(t, a, e, i);
    } else a = Ld(n, t, e, i, r);
    return hs(a);
  }
  Bo = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Er(t.pendingLanes);
          n !== 0 && (Rs(t, n | 1), wt(t, Ze()), (Se & 6) === 0 && (pr = Ze() + 500, yn()));
        }
        break;
      case 13:
        On(function() {
          var r = rn(e, 1);
          if (r !== null) {
            var i = mt();
            $t(r, e, 1, i);
          }
        }), io(e, 1);
    }
  }, Ps = function(e) {
    if (e.tag === 13) {
      var t = rn(e, 134217728);
      if (t !== null) {
        var n = mt();
        $t(t, e, 134217728, n);
      }
      io(e, 134217728);
    }
  }, $o = function(e) {
    if (e.tag === 13) {
      var t = En(e), n = rn(e, t);
      if (n !== null) {
        var r = mt();
        $t(n, e, t, r);
      }
      io(e, t);
    }
  }, Vo = function() {
    return Ce;
  }, Uo = function(e, t) {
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
              var i = Ai(r);
              if (!i) throw Error(o(90));
              te(r), Te(r, i);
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
  }, jo = Jl, Co = On;
  var Ad = { usingClientEntryPoint: !1, Events: [Vr, tr, Ai, Qn, Gn, Jl] }, ti = { findFiberByHostInstance: Mn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Fd = { bundleType: ti.bundleType, version: ti.version, rendererPackageName: ti.rendererPackageName, rendererConfig: ti.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: J.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Po(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ti.findFiberByHostInstance || Pd, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ys = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ys.isDisabled && ys.supportsFiber) try {
      pi = ys.inject(Fd), Kt = ys;
    } catch {
    }
  }
  return xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ad, xt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!lo(t)) throw Error(o(200));
    return Rd(e, t, null, n);
  }, xt.createRoot = function(e, t) {
    if (!lo(e)) throw Error(o(299));
    var n = !1, r = "", i = ic;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = ro(e, 1, !1, null, null, n, !1, r, i), e[bt] = t.current, Dr(e.nodeType === 8 ? e.parentNode : e), new so(t);
  }, xt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Po(t), e = e === null ? null : e.stateNode, e;
  }, xt.flushSync = function(e) {
    return On(e);
  }, xt.hydrate = function(e, t, n) {
    if (!ms(t)) throw Error(o(200));
    return vs(null, e, t, !0, n);
  }, xt.hydrateRoot = function(e, t, n) {
    if (!lo(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, i = !1, l = "", a = ic;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = nc(t, null, e, 1, n ?? null, i, !1, l, a), e[bt] = t.current, Dr(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
      n,
      i
    );
    return new ps(t);
  }, xt.render = function(e, t, n) {
    if (!ms(t)) throw Error(o(200));
    return vs(null, e, t, !1, n);
  }, xt.unmountComponentAtNode = function(e) {
    if (!ms(e)) throw Error(o(40));
    return e._reactRootContainer ? (On(function() {
      vs(null, null, e, !1, function() {
        e._reactRootContainer = null, e[bt] = null;
      });
    }), !0) : !1;
  }, xt.unstable_batchedUpdates = Jl, xt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!ms(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return vs(e, t, n, !1, r);
  }, xt.version = "18.3.1-next-f1338f8080-20240426", xt;
}
var hc;
function Hd() {
  if (hc) return uo.exports;
  hc = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (s) {
        console.error(s);
      }
  }
  return c(), uo.exports = Ud(), uo.exports;
}
var pc;
function Wd() {
  if (pc) return gs;
  pc = 1;
  var c = Hd();
  return gs.createRoot = c.createRoot, gs.hydrateRoot = c.hydrateRoot, gs;
}
var Kd = Wd();
const Qd = (() => {
  const c = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], s = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], f = u.at(-1), d = { pentatonic: 15, "3nps": 17 }, k = 7, g = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], _ = ["e", "B", "G", "D", "A", "E"], T = ["ohut e", "B", "G", "D", "A", "paksu E"], j = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], E = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], P = {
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
      base: E,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: E,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: E,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: E,
      add: [[5, "4"], [10, "♭7"]],
      hint: "Alennettu 7. aste on tuttu bluesista ja rockista."
    }
  }, z = 26, L = 72, N = 30, A = 54, q = 34, I = 11, W = (z + L) / 2, J = N + (u.length - 1) * q + 30, K = (D) => L + D * A, U = (D) => D === 0 ? W : K(D) - A / 2, ne = (D) => N + D * q;
  function he(D, V, O) {
    const Z = s.indexOf(c[D][0]) + Number(O.slice(-1)) - 1, ce = Z % s.length, te = o[ce] + 12 * Math.floor(Z / s.length), ie = D + V - te;
    return s[ce] + (ie < 0 ? "♭" : "♯").repeat(Math.abs(ie));
  }
  function Ne(D) {
    return [...D.base, ...D.add].sort((V, O) => V[0] - O[0]);
  }
  function xe(D, V, O) {
    const Z = V + (O ? 1 : 0), ce = g[Z % g.length], te = Math.min(...ce.map(([Te]) => Te)), ie = Math.max(...ce.map(([, Te]) => Te));
    let ge = (D - f % 12 + 12) % 12 - (O ? 8 : 5) + 12 * Math.floor(Z / g.length);
    return te + ge < 0 && (ge += 12), ie + ge > d.pentatonic && (ge -= 12), {
      strings: ce.map((Te) => Te.map((Qe) => Qe + ge)),
      start: te + ge,
      end: ie + ge
    };
  }
  function We(D, V, O) {
    const Z = O[V], ce = (D + Z - f % 12 + 12) % 12, te = f + ce - Z, ie = u.map((re, ve) => {
      const ge = V + (u.length - 1 - ve) * 3;
      return [ge, ge + 1, ge + 2].map((Te) => {
        const Qe = Math.floor(Te / O.length), Ie = O[Te % O.length];
        return te + Ie + 12 * Qe - re;
      });
    });
    return {
      strings: ie,
      start: Math.min(...ie.map((re) => re[0])),
      end: Math.max(...ie.map((re) => re.at(-1)))
    };
  }
  function De(D, V) {
    const O = [], Z = Math.ceil(-D.end / 12) * 12;
    for (let te = Z; D.start + te <= V; te += 12) {
      const ie = D.strings.map((ve) => ve.map((ge) => ge + te).filter((ge) => ge >= 0 && ge <= V)), re = ie.flat();
      O.push({
        strings: ie,
        start: Math.min(...re),
        end: Math.max(...re),
        partial: D.start + te < 0 || D.end + te > V
      });
    }
    const ce = O.filter((te) => !te.partial);
    return ce.length ? ce : O;
  }
  function Re(D) {
    return Ne(D).length === k;
  }
  function Be(D, V, O) {
    const Z = Re(V);
    D.querySelector('[value="3nps"]').disabled = !Z, D.value = Z ? O ?? "3nps" : "pentatonic";
  }
  function Ke(D, V, O, Z, ce) {
    const te = Ne(V).map(([ie]) => ie);
    return Z.map((ie) => {
      const re = ie - 1, ve = O === "3nps" ? We(D, re, te) : xe(D, re, V.base === E), ge = ce === void 0 ? [ve] : De(ve, ce);
      return { number: ie, positions: ge };
    });
  }
  function Pe(D, V) {
    const O = D.getBoundingClientRect(), Z = D.querySelectorAll(V);
    let ce = 1 / 0;
    Z.forEach((te) => {
      const ie = te.getBoundingClientRect();
      let re = 0;
      ie.left < O.left ? re = ie.left - O.left - 8 : ie.right > O.right && (re = ie.right - O.right + 8), Math.abs(re) < Math.abs(ce) && (ce = re);
    }), Number.isFinite(ce) && (D.scrollLeft += ce);
  }
  function Ee(D, V = !1) {
    const O = D === "3nps" ? k : g.length;
    return Array.from({ length: O }, (Z, ce) => {
      const te = ce + 1;
      return '<label class="box-toggle" data-box="' + te + '"><input type="checkbox" value="' + te + '"' + (V && ce === 0 ? " checked" : "") + "> Boksi " + te + "</label>";
    }).join("");
  }
  function $(D, V) {
    const O = Ne(V), Z = new Map(O.map(([te, ie]) => [te, he(D, te, ie)])), ce = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return O.flatMap(([te, ie]) => ce.flatMap(({ suffix: re, base: ve }) => {
      const ge = ve.map(([Te]) => Z.get((te + Te) % 12));
      return ge.every(Boolean) ? {
        root: (D + te) % 12,
        degree: Number(String(ie).replace(/\D/g, "")),
        name: ge[0] + re,
        notes: ge,
        base: ve,
        add: []
      } : [];
    }));
  }
  function ee(D, V) {
    const O = D.base.map(([te]) => (D.root + te) % 12), Z = u.map((te) => {
      const ie = [];
      for (let re = 0; re <= V; re++) {
        const ve = (te + re) % 12;
        O.includes(ve) && ie.push({ fret: re, pitch: ve });
      }
      return ie;
    }), ce = [];
    for (let te = 0; te <= Z.length - 3; te++)
      for (const ie of Z[te])
        for (const re of Z[te + 1])
          if (ie.pitch !== re.pitch)
            for (const ve of Z[te + 2]) {
              if (ve.pitch === ie.pitch || ve.pitch === re.pitch) continue;
              const ge = [ie.fret, re.fret, ve.fret], Te = Math.min(...ge), Qe = Math.max(...ge);
              if (Qe - Te > 3) continue;
              const Ie = Array(u.length).fill(null);
              Ie.splice(te, 3, ...ge), ce.push({ strings: Ie, low: Te, high: Qe });
            }
    return ce.sort((te, ie) => te.high - ie.high || te.low - ie.low);
  }
  const H = {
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
    const O = H[D + ":" + V];
    if (O) return { frets: O, barre: null };
    let Z = null;
    return y.forEach(({ string: ce, openPC: te, shapes: ie }) => {
      const re = ie[V];
      if (!re) return;
      let ve = (D - te + 12) % 12;
      if (ve + Math.min(...re.filter((Qe) => Qe !== null)) < 0 && (ve += 12), Z && Z.fret <= ve) return;
      const ge = re.map((Qe) => Qe === null ? null : ve + Qe), Te = ve > 0 && re.at(-1) === 0 ? { fret: ve, from: ce, to: re.length - 1 } : null;
      Z = { fret: ve, frets: ge, barre: Te };
    }), Z && { frets: Z.frets, barre: Z.barre };
  }
  function ue(D, { frets: V, barre: O }, Z) {
    const ge = [...u].reverse(), Te = V.filter((je) => je > 0), Ie = !Te.length || Math.max(...Te) <= 4 && (V.includes(0) || Math.min(...Te) === 1) ? 1 : Math.min(...Te), $e = (je) => 24 + je * 14, Xe = (je) => 30 + (je - Ie) * 18 + 18 / 2, jt = 102;
    let Ve = '<svg class="chord-svg" viewBox="0 0 108 ' + (jt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + Z + "-ote paksusta kielestä ohueen: " + V.map((je) => je ?? "x").join(" ") + '">';
    for (let je = 0; je <= 4; je++)
      Ve += '<line class="' + (je === 0 && Ie === 1 ? "nut" : "fret") + '" x1="' + $e(0) + '" y1="' + (30 + je * 18) + '" x2="' + $e(5) + '" y2="' + (30 + je * 18) + '"/>';
    return V.forEach((je, Je) => {
      Ve += '<line class="string" x1="' + $e(Je) + '" y1="30" x2="' + $e(Je) + '" y2="' + jt + '"/>';
    }), Ie > 1 && (Ve += '<text class="fret-label" x="15" y="' + (Xe(Ie) + 4) + '">' + Ie + "</text>"), O && (Ve += '<rect class="barre" x="' + ($e(O.from) - 6.5) + '" y="' + (Xe(O.fret) - 6.5) + '" width="' + ((O.to - O.from) * 14 + 13) + '" height="13" rx="6.5"/>'), V.forEach((je, Je) => {
      if (je === null) {
        Ve += '<text class="marker" x="' + $e(Je) + '" y="22">×</text>';
        return;
      }
      const Vt = (ge[Je] + je) % 12 === D;
      if (je === 0) {
        Ve += '<circle class="open' + (Vt ? " root-open" : "") + '" cx="' + $e(Je) + '" cy="18" r="4.5"/>';
        return;
      }
      O && je === O.fret && Je >= O.from && Je <= O.to && !Vt || (Ve += '<circle class="' + (Vt ? "root" : "tone") + '" cx="' + $e(Je) + '" cy="' + Xe(je) + '" r="6.5"/>');
    }), Ve + "</svg>";
  }
  function de(D, V) {
    const O = new URLSearchParams(location.search), Z = c.indexOf(O.get("toonikka")), ce = O.get("asteikko");
    return {
      rootPC: Z === -1 ? D : Z,
      scaleId: Object.hasOwn(P, ce) ? ce : V
    };
  }
  function pe(D, V, O) {
    return D + "?" + new URLSearchParams({ toonikka: c[V], asteikko: O });
  }
  function me(D, V, O, {
    boxes: Z = [],
    onlyBoxNotes: ce = !1,
    automatic: te = !0,
    focusDegree: ie = "",
    grip: re = null,
    barre: ve = null,
    label: ge = c[D] + " " + V.name,
    notes: Te = null,
    targets: Qe = !1,
    muteFret: Ie = null
  } = {}) {
    const $e = K(O), Xe = $e + 48, jt = Xe + 28, Ve = N - 14, je = ne(u.length - 1) + 14, Je = je - Ve, Vt = te ? 680 : Math.ceil(jt * 0.64), Cn = Z.flatMap((ae) => ae.positions), At = {};
    V.base.forEach(([ae, ye]) => At[(D + ae) % 12] = { deg: ye, added: !1 }), V.add.forEach(([ae, ye]) => At[(D + ae) % 12] = { deg: ye, added: !0 });
    const Xt = u.map((ae, ye) => !!re && re[ye] === null), Ut = !!re && Ie !== null, Ht = T.filter((ae, ye) => Xt[ye]).reverse(), kr = ge + ". " + O + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Ht.length ? " Soittamatta jäävät kielet: " + Ht.join(", ") + "." : "");
    let oe = '<svg viewBox="0 0 ' + jt + " " + J + '" style="min-width:' + Vt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Qe ? "group" : "img") + '" aria-label="' + kr + '">';
    oe += '<rect x="' + z + '" y="' + Ve + '" width="' + (L - z) + '" height="' + Je + '" rx="6" fill="#2a2338"/>', oe += '<rect x="' + L + '" y="' + Ve + '" width="' + ($e - L) + '" height="' + Je + '" fill="#231a12"/>', oe += '<rect x="' + $e + '" y="' + Ve + '" width="' + (jt - $e - 4) + '" height="' + Je + '" rx="8" fill="#32251e"/>';
    for (let ae = 1; ae <= O; ae++)
      oe += '<line x1="' + K(ae) + '" y1="' + Ve + '" x2="' + K(ae) + '" y2="' + je + '" stroke="#6f5b47" stroke-width="2"/>';
    oe += '<rect x="' + (L - 3) + '" y="' + Ve + '" width="6" height="' + Je + '" rx="2" fill="#d8cbb6"/>', oe += '<rect x="' + (Xe - 11) + '" y="' + (Ve + 3) + '" width="22" height="' + (Je - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', oe += '<rect x="' + (Xe - 4) + '" y="' + (Ve + 7) + '" width="3" height="' + (Je - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const Jt = (Ve + je) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((ae) => ae <= O).forEach((ae) => oe += '<circle cx="' + U(ae) + '" cy="' + Jt + '" r="5.5" fill="#7a6550"/>');
    for (let ae = 12; ae <= O; ae += 12)
      oe += '<circle cx="' + U(ae) + '" cy="' + (Jt - q) + '" r="5.5" fill="#7a6550"/>', oe += '<circle cx="' + U(ae) + '" cy="' + (Jt + q) + '" r="5.5" fill="#7a6550"/>';
    oe += '<text x="' + W + '" y="' + (J - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', oe += '<text x="' + L + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', oe += '<text x="' + Xe + '" y="' + (J - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let ae = 1; ae <= O; ae++)
      oe += '<text x="' + U(ae) + '" y="' + (J - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + ae + "</text>";
    if (Z.forEach(({ number: ae, positions: ye }) => {
      ye.forEach((ke) => {
        const Ae = ke.partial ? "box-highlight box-partial" : "box-highlight";
        oe += '<g class="' + Ae + '" data-box="' + ae + '" aria-hidden="true">';
        const et = ke.strings.find((ht) => ht.length), Zt = (U(et[0]) + U(et.at(-1))) / 2;
        oe += '<text class="box-number" x="' + Zt + '" y="12">' + ae + "</text>", ke.strings.forEach((ht, Wt) => {
          if (!ht.length) return;
          const Kn = U(ht[0]) - 16, Qn = U(ht.at(-1)) - U(ht[0]) + 32;
          oe += '<rect class="box-band" x="' + Kn + '" y="' + (ne(Wt) - 14) + '" width="' + Qn + '" height="28" rx="14"/>';
        }), oe += "</g>";
      });
    }), u.forEach((ae, ye) => {
      const ke = 1 + ye * 0.45, Ae = ne(ye), et = Xt[ye] && !Ut;
      et ? oe += '<text class="muted-mark" x="' + W + '" y="' + (Ae + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Xt[ye] && Ie === 0 || (oe += '<line x1="' + (z + 4) + '" y1="' + Ae + '" x2="' + (L - 4) + '" y2="' + Ae + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), oe += "<g" + (et ? ' opacity=".35"' : "") + ">", oe += '<line x1="' + L + '" y1="' + Ae + '" x2="' + (Xe + 5) + '" y2="' + Ae + '" stroke="#b9b9c4" stroke-width="' + ke.toFixed(2) + '"/>', oe += '<circle cx="' + (Xe + 5) + '" cy="' + Ae + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', oe += "</g>", oe += '<text x="13" y="' + (Ae + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + _[ye] + "</text>";
    }), re && ve && ve.fret >= 1 && ve.fret <= O) {
      const ae = ne(ve.from), ye = ne(ve.to), ke = Math.min(ae, ye) - 6, Ae = Math.max(ae, ye) + 6;
      oe += '<rect class="barre-indicator" x="' + (U(ve.fret) - 7) + '" y="' + ke + '" width="14" height="' + (Ae - ke) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Qe && (oe += '<g class="fret-targets">', u.forEach((ae, ye) => {
      for (let ke = 0; ke <= O; ke++) {
        const Ae = ke ? T[ye] + "-kieli, " + ke + ". nauha" : "vapaa " + T[ye] + "-kieli", et = ke ? A : L - z - 6;
        oe += '<rect class="fret-target" role="button" tabindex="0" data-string="' + ye + '" data-fret="' + ke + '" data-midi="' + (ae + ke) + '" aria-label="' + Ae + '" x="' + (U(ke) - et / 2) + '" y="' + (ne(ye) - q / 2) + '" width="' + et + '" height="' + q + '" fill="transparent"/>';
      }
    }), oe += "</g>"), (Te ?? []).forEach(({ string: ae, fret: ye, label: ke, kind: Ae }) => {
      oe += '<g class="octave-note octave-' + Ae + '">', oe += '<circle cx="' + U(ye) + '" cy="' + ne(ae) + '" r="' + I + '"/>', oe += '<text x="' + U(ye) + '" y="' + (ne(ae) + 3.5) + '" font-size="' + (ke.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + ke + "</text>", oe += "</g>";
    }), re && (oe += '<g class="grip-notes">'), (Te ? [] : u).forEach((ae, ye) => {
      for (let ke = 0; ke <= O; ke++) {
        const Ae = (ae + ke) % 12;
        if (!(Ae in At) || re && re[ye] !== ke || ce && !Cn.some(({ strings: Qn }) => {
          const Gn = Qn[ye];
          return Gn.length > 0 && ke >= Gn[0] && ke <= Gn.at(-1);
        })) continue;
        const et = At[Ae], Zt = et.deg === "1", ht = et.added ? "#f0a13c" : Zt ? "#4b2fd6" : "#6d4aff", Wt = et.added ? "#1a1430" : "#fff";
        et.deg === ie && (oe += '<circle class="focus-note" cx="' + U(ke) + '" cy="' + ne(ye) + '" r="14.5"/>');
        const Kn = re ? ' data-string="' + (ye + 1) + '" data-fret="' + ke + '" data-degree="' + et.deg + '"' : "";
        oe += "<circle" + Kn + ' cx="' + U(ke) + '" cy="' + ne(ye) + '" r="' + I + '" fill="' + ht + '" stroke="' + (Zt ? "#fff" : "#1a1430") + '" stroke-width="' + (Zt ? 2.5 : 1) + '"/>', oe += '<text x="' + U(ke) + '" y="' + (ne(ye) + 3.5) + '" font-size="' + (et.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Wt + '" text-anchor="middle">' + et.deg + "</text>";
      }
    }), re && (oe += "</g>"), Ut && Xt.forEach((ae, ye) => {
      if (!ae) return;
      const ke = U(Ie), Ae = ne(ye);
      oe += '<g class="muted-mark grip-mute" data-string="' + (ye + 1) + '" data-fret="' + Ie + '">', oe += '<circle cx="' + ke + '" cy="' + Ae + '" r="9" fill="' + (Ie === 0 ? "#2a2338" : "#231a12") + '"/>', oe += '<text x="' + ke + '" y="' + (Ae + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', oe += "</g>";
    }), oe += "</svg>", oe;
  }
  return {
    CHROM: c,
    OPEN_PITCHES: u,
    PENT_MAJ: E,
    SCALES: P,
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
globalThis.MusicMapFretboard = Qd;
function ho(c) {
  return 440 * Math.pow(2, (c - 69) / 12);
}
function Gd(c) {
  return 69 + 12 * Math.log2(c / 440);
}
function qd(c) {
  const s = Gd(c), o = Math.round(s), u = (s - o) * 100;
  return { midi: o, cents: u };
}
const Nc = globalThis.MusicMapFretboard, Yd = (c) => (c % 12 + 12) % 12, Xd = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Jd = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Zd = (c, s = !1, o = !1) => (s ? Jd : Xd)[Yd(c)] + (o ? Math.floor(c / 12) - 1 : ""), wo = ["ohut E", "B", "G", "D", "A", "paksu E"], bd = (c) => c === 0 ? "vapaa kieli" : `${c}. nauha`, eh = (c, s) => ({ string: c, fret: s, midi: Nc.OPEN_PITCHES[c] + s });
function th(c, s, o) {
  return [...c].sort((u, f) => u - f).flatMap((u) => Array.from({ length: Math.max(0, o - s + 1) }, (f, d) => eh(u, s + d)));
}
const ri = (c) => `${c.string}:${c.fret}`, nh = 4e3;
class mc extends Error {
  name = "MicSetupError";
}
async function rh(c, s) {
  if (!navigator.mediaDevices?.getUserMedia) throw new mc("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const o = {
    audio: {
      deviceId: c ? { exact: c } : void 0,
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
    if (f = s ? s() : new AudioContext(), f.state !== "running") {
      let T;
      await Promise.race([
        f.resume(),
        new Promise((j, E) => {
          T = setTimeout(() => E(new mc("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), nh);
        })
      ]).finally(() => clearTimeout(T));
    }
    const d = f.createMediaStreamSource(u), k = f, g = u.getAudioTracks?.()[0] ?? u.getTracks()[0], _ = g?.getSettings?.() ?? {};
    return {
      context: f,
      source: d,
      stream: u,
      label: g?.label ?? "",
      deviceId: _.deviceId ?? "",
      channelCount: _.channelCount ?? 1,
      stop: () => {
        u.getTracks().forEach((T) => T.stop()), d.disconnect(), s || k.close().catch(() => {
        });
      }
    };
  } catch (d) {
    throw u.getTracks().forEach((k) => k.stop()), s || await f?.close().catch(() => {
    }), d;
  }
}
async function ih() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((s) => s.kind === "audioinput" && s.deviceId) : [];
}
var po, vc;
function sh() {
  if (vc) return po;
  vc = 1;
  function c(s) {
    if (this.size = s | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = s << 1;
    for (var o = new Array(this.size * 2), u = 0; u < o.length; u += 2) {
      const T = Math.PI * u / this.size;
      o[u] = Math.cos(T), o[u + 1] = -Math.sin(T);
    }
    this.table = o;
    for (var f = 0, d = 1; this.size > d; d <<= 1)
      f++;
    this._width = f % 2 === 0 ? f - 1 : f, this._bitrev = new Array(1 << this._width);
    for (var k = 0; k < this._bitrev.length; k++) {
      this._bitrev[k] = 0;
      for (var g = 0; g < this._width; g += 2) {
        var _ = this._width - g - 2;
        this._bitrev[k] |= (k >>> g & 3) << _;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return po = c, c.prototype.fromComplexArray = function(o, u) {
    for (var f = u || new Array(o.length >>> 1), d = 0; d < o.length; d += 2)
      f[d >>> 1] = o[d];
    return f;
  }, c.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var u = 0; u < o.length; u++)
      o[u] = 0;
    return o;
  }, c.prototype.toComplexArray = function(o, u) {
    for (var f = u || this.createComplexArray(), d = 0; d < f.length; d += 2)
      f[d] = o[d >>> 1], f[d + 1] = 0;
    return f;
  }, c.prototype.completeSpectrum = function(o) {
    for (var u = this._csize, f = u >>> 1, d = 2; d < f; d += 2)
      o[u - d] = o[d], o[u - d + 1] = -o[d + 1];
  }, c.prototype.transform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, c.prototype.realTransform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, c.prototype.inverseTransform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 1, this._transform4();
    for (var f = 0; f < o.length; f++)
      o[f] /= this.size;
    this._out = null, this._data = null;
  }, c.prototype._transform4 = function() {
    var o = this._out, u = this._csize, f = this._width, d = 1 << f, k = u / d << 1, g, _, T = this._bitrev;
    if (k === 4)
      for (g = 0, _ = 0; g < u; g += k, _++) {
        const A = T[_];
        this._singleTransform2(g, A, d);
      }
    else
      for (g = 0, _ = 0; g < u; g += k, _++) {
        const A = T[_];
        this._singleTransform4(g, A, d);
      }
    var j = this._inv ? -1 : 1, E = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      k = u / d << 1;
      var P = k >>> 2;
      for (g = 0; g < u; g += k)
        for (var z = g + P, L = g, N = 0; L < z; L += 2, N += d) {
          const A = L, q = A + P, I = q + P, W = I + P, J = o[A], K = o[A + 1], U = o[q], ne = o[q + 1], he = o[I], Ne = o[I + 1], xe = o[W], We = o[W + 1], De = J, Re = K, Be = E[N], Ke = j * E[N + 1], Pe = U * Be - ne * Ke, Ee = U * Ke + ne * Be, $ = E[2 * N], ee = j * E[2 * N + 1], H = he * $ - Ne * ee, y = he * ee + Ne * $, C = E[3 * N], ue = j * E[3 * N + 1], de = xe * C - We * ue, pe = xe * ue + We * C, me = De + H, D = Re + y, V = De - H, O = Re - y, Z = Pe + de, ce = Ee + pe, te = j * (Pe - de), ie = j * (Ee - pe), re = me + Z, ve = D + ce, ge = me - Z, Te = D - ce, Qe = V + ie, Ie = O - te, $e = V - ie, Xe = O + te;
          o[A] = re, o[A + 1] = ve, o[q] = Qe, o[q + 1] = Ie, o[I] = ge, o[I + 1] = Te, o[W] = $e, o[W + 1] = Xe;
        }
    }
  }, c.prototype._singleTransform2 = function(o, u, f) {
    const d = this._out, k = this._data, g = k[u], _ = k[u + 1], T = k[u + f], j = k[u + f + 1], E = g + T, P = _ + j, z = g - T, L = _ - j;
    d[o] = E, d[o + 1] = P, d[o + 2] = z, d[o + 3] = L;
  }, c.prototype._singleTransform4 = function(o, u, f) {
    const d = this._out, k = this._data, g = this._inv ? -1 : 1, _ = f * 2, T = f * 3, j = k[u], E = k[u + 1], P = k[u + f], z = k[u + f + 1], L = k[u + _], N = k[u + _ + 1], A = k[u + T], q = k[u + T + 1], I = j + L, W = E + N, J = j - L, K = E - N, U = P + A, ne = z + q, he = g * (P - A), Ne = g * (z - q), xe = I + U, We = W + ne, De = J + Ne, Re = K - he, Be = I - U, Ke = W - ne, Pe = J - Ne, Ee = K + he;
    d[o] = xe, d[o + 1] = We, d[o + 2] = De, d[o + 3] = Re, d[o + 4] = Be, d[o + 5] = Ke, d[o + 6] = Pe, d[o + 7] = Ee;
  }, c.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, f = this._width, d = 1 << f, k = u / d << 1, g, _, T = this._bitrev;
    if (k === 4)
      for (g = 0, _ = 0; g < u; g += k, _++) {
        const ae = T[_];
        this._singleRealTransform2(g, ae >>> 1, d >>> 1);
      }
    else
      for (g = 0, _ = 0; g < u; g += k, _++) {
        const ae = T[_];
        this._singleRealTransform4(g, ae >>> 1, d >>> 1);
      }
    var j = this._inv ? -1 : 1, E = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      k = u / d << 1;
      var P = k >>> 1, z = P >>> 1, L = z >>> 1;
      for (g = 0; g < u; g += k)
        for (var N = 0, A = 0; N <= L; N += 2, A += d) {
          var q = g + N, I = q + z, W = I + z, J = W + z, K = o[q], U = o[q + 1], ne = o[I], he = o[I + 1], Ne = o[W], xe = o[W + 1], We = o[J], De = o[J + 1], Re = K, Be = U, Ke = E[A], Pe = j * E[A + 1], Ee = ne * Ke - he * Pe, $ = ne * Pe + he * Ke, ee = E[2 * A], H = j * E[2 * A + 1], y = Ne * ee - xe * H, C = Ne * H + xe * ee, ue = E[3 * A], de = j * E[3 * A + 1], pe = We * ue - De * de, me = We * de + De * ue, D = Re + y, V = Be + C, O = Re - y, Z = Be - C, ce = Ee + pe, te = $ + me, ie = j * (Ee - pe), re = j * ($ - me), ve = D + ce, ge = V + te, Te = O + re, Qe = Z - ie;
          if (o[q] = ve, o[q + 1] = ge, o[I] = Te, o[I + 1] = Qe, N === 0) {
            var Ie = D - ce, $e = V - te;
            o[W] = Ie, o[W + 1] = $e;
            continue;
          }
          if (N !== L) {
            var Xe = O, jt = -Z, Ve = D, je = -V, Je = -j * re, Vt = -j * ie, Cn = -j * te, At = -j * ce, Xt = Xe + Je, Ut = jt + Vt, Ht = Ve + At, kr = je - Cn, oe = g + z - N, Jt = g + P - N;
            o[oe] = Xt, o[oe + 1] = Ut, o[Jt] = Ht, o[Jt + 1] = kr;
          }
        }
    }
  }, c.prototype._singleRealTransform2 = function(o, u, f) {
    const d = this._out, k = this._data, g = k[u], _ = k[u + f], T = g + _, j = g - _;
    d[o] = T, d[o + 1] = 0, d[o + 2] = j, d[o + 3] = 0;
  }, c.prototype._singleRealTransform4 = function(o, u, f) {
    const d = this._out, k = this._data, g = this._inv ? -1 : 1, _ = f * 2, T = f * 3, j = k[u], E = k[u + f], P = k[u + _], z = k[u + T], L = j + P, N = j - P, A = E + z, q = g * (E - z), I = L + A, W = N, J = -q, K = L - A, U = N, ne = q;
    d[o] = I, d[o + 1] = 0, d[o + 2] = W, d[o + 3] = J, d[o + 4] = K, d[o + 5] = 0, d[o + 6] = U, d[o + 7] = ne;
  }, po;
}
var lh = sh();
const oh = /* @__PURE__ */ Id(lh);
class ai {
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
    return new ai(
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
    return new ai(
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
    return new ai(s, (o) => Array(o));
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
    this._inputLength = s, this._fft = new oh(ch(2 * s)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
    for (let f = 0; f < s.length; f++)
      this._paddedInputBuffer[f] = s[f];
    for (let f = s.length; f < this._paddedInputBuffer.length; f++)
      this._paddedInputBuffer[f] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const u = this._transformBuffer;
    for (let f = 0; f < u.length; f += 2)
      u[f] = u[f] * u[f] + u[f + 1] * u[f + 1], u[f + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let f = 0; f < s.length; f++)
      o[f] = this._inverseBuffer[2 * f];
    return o;
  }
}
function ah(c) {
  const s = [];
  let o = !1, u = -1 / 0, f = -1;
  for (let d = 1; d < c.length - 1; d++)
    c[d - 1] <= 0 && c[d] > 0 ? (o = !0, f = d, u = c[d]) : c[d - 1] > 0 && c[d] <= 0 ? (o = !1, f !== -1 && s.push(f)) : o && c[d] > u && (u = c[d], f = d);
  return s;
}
function uh(c, s) {
  const [o, u, f] = [c - 1, c, c + 1], [d, k, g] = [s[o], s[u], s[f]], _ = d / 2 - k + g / 2, T = -(d / 2) * (u + f) + k * (o + f) - g / 2 * (o + u), j = d * u * f / 2 - k * o * f + g * o * u / 2, E = -T / (2 * _), P = _ * E * E + T * E + j;
  return [E, P];
}
class ui {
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
    return new ui(s, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(s) {
    return new ui(s, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(s) {
    return new ui(s, (o) => Array(o));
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
    this._autocorrelator = new ai(s, o), this._nsdfBuffer = o(s);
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
    const u = ah(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const f = Math.max(...u.map((_) => this._nsdfBuffer[_])), d = u.find(
      (_) => this._nsdfBuffer[_] >= this._clarityThreshold * f
    ), [k, g] = uh(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
      this._nsdfBuffer
    );
    return [o / k, Math.min(g, 1)];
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
    for (let u = 0; u < s.length; u++)
      o += s[u] ** 2;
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
    let o = 2 * this._nsdfBuffer[0], u;
    for (u = 0; u < this._nsdfBuffer.length && o > 0; u++)
      this._nsdfBuffer[u] = 2 * this._nsdfBuffer[u] / o, o -= s[u] ** 2 + s[s.length - u - 1] ** 2;
    for (; u < this._nsdfBuffer.length; u++)
      this._nsdfBuffer[u] = 0;
  }
}
function ch(c) {
  return c--, c |= c >> 1, c |= c >> 2, c |= c >> 4, c |= c >> 8, c |= c >> 16, c++, c;
}
function fh(c) {
  const s = c * 0.17;
  let o = 2048;
  for (; o < s && o < 32768; ) o *= 2;
  return o;
}
const dh = 0.05, hh = 1.5;
class ph {
  constructor(s, o = {}) {
    this.mic = s, this.opts = o;
    const u = s.context, f = fh(u.sampleRate), d = Math.max(1, Math.min(2, s.channelCount ?? 1));
    d > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(d), s.source.connect(this.splitter));
    for (let k = 0; k < (this.splitter ? d : 1); k++) {
      const g = u.createAnalyser();
      g.fftSize = f, g.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(g, k) : s.source.connect(g), this.analysers.push(g), this.buffers.push(new Float32Array(new ArrayBuffer(f * 4)));
    }
    this.shortLength = Math.min(f, Math.max(256, Math.round(u.sampleRate * dh))), this.detector = ui.forFloat32Array(f), this.detector.minVolumeDecibels = -60;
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
  gate = new mh();
  onset = new Mc();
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
      minRms: u = 0.01,
      stabilityMs: f = 240,
      centsTolerance: d = 35,
      minFreq: k = 70,
      maxFreq: g = 1450,
      onFrame: _,
      onStableNote: T
    } = this.opts, j = this.analysers.map((ne, he) => (ne.getFloatTimeDomainData(this.buffers[he]), yc(this.buffers[he], this.buffers[he].length - this.shortLength))), E = j.indexOf(Math.max(...j));
    E !== this.channel && j[E] > (j[this.channel] ?? 0) * hh && (this.channel = E);
    const P = this.buffers[this.channel], z = j[this.channel], L = vh(P, P.length - this.shortLength), N = { rms: z, peak: L, channel: this.channel, levels: j }, A = z < u, q = this.onset.feed(z, s, u);
    if (A && yc(P, 0) < u) {
      this.gate.feed(null, s, f, !0, !1), _?.({ ...N, status: "silent" });
      return;
    }
    const [I, W] = this.detector.findPitch(P, this.mic.context.sampleRate);
    if (!isFinite(I) || W < o) {
      this.gate.feed(null, s, f, A, q), _?.({ ...N, status: A ? "silent" : "unclear", clarity: isFinite(W) ? W : 0 });
      return;
    }
    if (I < k || I > g) {
      this.gate.feed(null, s, f, A, q), _?.({ ...N, status: "out-of-range", frequency: I, clarity: W });
      return;
    }
    const { midi: J, cents: K } = qd(I);
    if (Math.abs(K) > d) {
      this.gate.feed(null, s, f, A, q), _?.({ ...N, status: "off-pitch", frequency: I, clarity: W, midi: J, cents: K });
      return;
    }
    _?.({ ...N, status: "pitch", frequency: I, clarity: W, midi: J, cents: K });
    const U = this.gate.feed(J, s, f, A, q);
    U !== null && T?.({ midi: J, frequency: I, cents: K, clarity: W, timestamp: s, heldMs: U.heldMs });
  }
}
class mh {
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
  feed(s, o, u, f, d) {
    if (f ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, d && (this.armed = !0, this.current = null)), s === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== s) && (this.current = { midi: s, since: o, seen: o }), this.current.seen = o;
    const k = o - this.current.since;
    return k < u ? null : (this.armed = !1, this.current = null, { midi: s, heldMs: k });
  }
}
class Mc {
  constructor(s = 2, o = 300, u = 150) {
    this.ratio = s, this.windowMs = o, this.refractoryMs = u;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(s, o, u) {
    if (o - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: o, rms: s }], !1;
    for (; this.history.length && o - this.history[0].time > this.windowMs; ) this.history.shift();
    const f = this.history.length ? Math.min(...this.history.map((d) => d.rms)) : s;
    return this.history.push({ time: o, rms: s }), s < u * 1.5 || s < f * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: s }], !0);
  }
}
function yc(c, s = 0) {
  const o = Math.max(0, s);
  let u = 0;
  for (let f = o; f < c.length; f++) u += c[f] * c[f];
  return Math.sqrt(u / Math.max(1, c.length - o));
}
function vh(c, s = 0) {
  let o = 0;
  for (let u = Math.max(0, s); u < c.length; u++) {
    const f = Math.abs(c[u]);
    f > o && (o = f);
  }
  return o;
}
const ws = (c) => c > 0 ? Math.max(-90, 20 * Math.log10(c)) : -90;
let yr;
function Rc() {
  return (!yr || yr.state === "closed") && (yr = new AudioContext()), yr;
}
function yh() {
  const c = yr;
  yr = void 0, c?.close().catch(() => {
  });
}
const Pc = (c) => c instanceof Error ? c.name : "";
function gh(c) {
  const s = Pc(c);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(s) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : s === "NotFoundError" || s === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : s === "NotReadableError" || s === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : s === "MicSetupError" ? c.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class kh {
  constructor(s = (o) => rh(o, Rc)) {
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
  async start(s, o, u) {
    this.stop();
    const f = this.generation;
    let d, k = !1;
    try {
      d = await this.opener(s || void 0);
    } catch (g) {
      if (!s || f !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Pc(g))) throw g;
      d = await this.opener(void 0), k = !0;
    }
    if (f !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new ph(d, { ...o });
      const g = () => {
        this.mic === d && (this.stop(), u());
      }, _ = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((T) => T.addEventListener("ended", g, { once: !0, signal: _.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && g();
      }, { signal: _.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: k };
    } catch (g) {
      throw this.stop(), g;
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
function wh(c) {
  const s = [...c].sort((u, f) => u - f), o = s[Math.min(s.length - 1, Math.floor(s.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function mo(c) {
  const s = () => c.state === "running";
  if (s()) return;
  let o;
  try {
    await Promise.race([
      c.resume(),
      new Promise((u, f) => {
        o = setTimeout(() => f(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!s()) throw new Error("reference-audio-not-running");
}
function xh(c) {
  const s = c instanceof Error ? c.message : "";
  return s === "reference-audio-resume-timeout" || s === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : c instanceof Error && c.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class gc {
  constructor(s = Rc) {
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
    const u = this.token, f = this.provide();
    if (await mo(f), u !== this.token) return !1;
    const d = f.createGain();
    d.connect(f.destination), this.master = d;
    const k = Array.from({ length: 12 }, (T, j) => 1 / (j + 1) ** 1.3), g = f.createPeriodicWave?.(new Float32Array([0, ...k.map(() => 0)]), new Float32Array([0, ...k]));
    return s.forEach((T, j) => {
      const E = f.createOscillator(), P = f.createGain(), z = f.currentTime + 0.05 + j * 0.8;
      g ? E.setPeriodicWave(g) : E.type = "triangle", E.frequency.value = ho(T), P.gain.setValueAtTime(0, z), P.gain.linearRampToValueAtTime(0.22, z + 0.012), P.gain.exponentialRampToValueAtTime(1e-3, z + 0.7), E.connect(P), P.connect(d), E.start(z), E.stop(z + 0.72), o && this.noteTimers.push(setTimeout(() => {
        u === this.token && o(j);
      }, 50 + j * 800));
    }), !await new Promise((T) => {
      this.settle = T, this.timer = setTimeout(() => T(!0), s.length * 800 + 350);
    }) || u !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], d.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(s, o, u, f) {
    if (this.stop(), !s.length) return !1;
    const d = this.token, k = this.provide();
    if (await mo(k), d !== this.token) return !1;
    const g = 60 / Math.max(40, Math.min(140, o)), _ = k.createGain();
    _.connect(k.destination), this.master = _;
    const T = Array.from({ length: 12 }, (L, N) => 1 / (N + 1) ** 1.3), j = k.createPeriodicWave?.(
      new Float32Array([0, ...T.map(() => 0)]),
      new Float32Array([0, ...T])
    ), E = k.currentTime + 0.05;
    let P = 0;
    return s.forEach((L, N) => {
      if (!Number.isFinite(L.beat) || L.beat < 0 || !Number.isFinite(L.duration) || L.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const A = E + L.beat * g, q = L.duration * g, I = A + Math.max(0.08, q * 0.94), W = k.createOscillator(), J = k.createGain();
      j ? W.setPeriodicWave(j) : W.type = "triangle", W.frequency.value = ho(L.midi), J.gain.setValueAtTime(0, A), J.gain.linearRampToValueAtTime(0.22, A + 0.012), J.gain.exponentialRampToValueAtTime(1e-3, I - 0.01), W.connect(J), J.connect(_), W.start(A), W.stop(I), u && this.noteTimers.push(setTimeout(() => {
        d === this.token && u(N);
      }, 50 + L.beat * g * 1e3));
      const K = s[N + 1]?.beat ?? 1 / 0;
      f && K > L.beat + L.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && f();
      }, 50 + L.beat * g * 1e3 + q * 1e3)), P = Math.max(P, L.beat + L.duration);
    }), !await new Promise((L) => {
      this.settle = L, this.timer = setTimeout(() => L(!0), 50 + P * g * 1e3 + 150);
    }) || d !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], _.disconnect(), this.master = void 0, !0);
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
  async loop(s, o, u = 75) {
    if (this.stop(), !s.length) return !1;
    const f = this.token, d = this.provide();
    if (await mo(d), f !== this.token) return !1;
    const k = d.createGain();
    k.connect(d.destination), this.master = k;
    const g = Array.from({ length: 12 }, (N, A) => 1 / (A + 1) ** 1.3), _ = d.createPeriodicWave?.(new Float32Array([0, ...g.map(() => 0)]), new Float32Array([0, ...g]));
    let T = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (N) => {
      f === this.token && Number.isFinite(N) && (T = 60 / Math.max(40, Math.min(140, N)));
    };
    const j = 1.6;
    let E = d.currentTime + 0.05, P = 0;
    const z = [], L = () => {
      if (f === this.token) {
        if (E < d.currentTime - 0.02) {
          const N = Math.ceil((d.currentTime - E) / T);
          E += N * T, P = (P + N) % s.length, z.length = 0;
        }
        for (; E < d.currentTime + j; ) {
          const N = s[P], A = P, q = E, I = d.createOscillator(), W = d.createGain();
          _ ? I.setPeriodicWave(_) : I.type = "triangle", I.frequency.value = ho(N), W.gain.setValueAtTime(0, q), W.gain.linearRampToValueAtTime(0.22, q + 0.012), W.gain.exponentialRampToValueAtTime(1e-3, q + T * 0.975), I.connect(W), W.connect(k), I.start(q), I.stop(q + T * 0.985), z.push({ at: q, index: A }), E += T, P = (P + 1) % s.length;
        }
        for (; z.length && z[0].at <= d.currentTime + 0.01; ) {
          const N = z.shift();
          o?.(N.index);
        }
      }
    };
    return L(), this.loopTick = setInterval(L, 25), new Promise((N) => {
      this.settle = N;
    });
  }
}
const Sh = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), Eh = 0.25;
class kc {
  constructor(s) {
    this.opts = s;
  }
  opts;
  onset = new Mc();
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
  setMinRms(s) {
    this.opts = { ...this.opts, minRms: s };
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
  feed(s, o) {
    const { minRms: u, stabilityMs: f, releaseMs: d = 120, gapMs: k = 80 } = this.opts, g = s.rms < u, _ = this.onset.feed(s.rms, o, u);
    if (g ? (this.quietSince ??= o, o - this.quietSince >= d && this.arm("quiet")) : (this.quietSince = null, _ && this.arm("onset")), this.notePeak = Math.max(this.notePeak, s.rms), s.status !== "pitch" || s.midi === void 0)
      return this.current && o - this.current.seen > k && (this.current = null), this.reason = s.status === "pitch" ? "unclear" : s.status, null;
    const T = s.midi;
    let j = this.armedBy;
    if (!this.armed) {
      const z = this.previous;
      if (!z || T === z.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (Sh.has(Math.abs(T - z.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (s.rms < z.peak * Eh)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      j = "pitch-change";
    }
    (!this.current || this.current.midi !== T) && (this.current = { midi: T, since: o, seen: o, armedBy: j }, j === "pitch-change" && (this.notePeak = s.rms)), this.current.seen = o;
    const E = o - this.current.since;
    if (E < f)
      return this.reason = "stabilizing", null;
    const P = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: T, peak: this.notePeak }, this.last = { midi: T, at: o, armedBy: P }, this.count++, this.reason = null, { midi: T, frequency: s.frequency ?? 0, cents: s.cents ?? 0, clarity: s.clarity ?? 0, timestamp: o, heldMs: E, armedBy: P };
  }
  arm(s) {
    this.armed = !0, this.armedBy = s, this.current = null, this.notePeak = 0;
  }
}
const Wn = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function _h(c, s, o) {
  return (u) => {
    const f = s.feed(u, o());
    c.onFrame(u, s.state()), f && c.onStable(f);
  };
}
class Th {
  mic = new kh();
  player = new gc();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new gc();
  minRms = Wn.minRms;
  detector = new kc({ minRms: Wn.minRms, stabilityMs: Wn.stabilityMs });
  async openMic(s, o) {
    this.detector = new kc({ minRms: this.minRms, stabilityMs: Wn.stabilityMs });
    const u = _h(s, this.detector, () => performance.now());
    return this.mic.start(o, { ...Wn, minRms: this.minRms, onFrame: u }, s.onEnded);
  }
  async listDevices() {
    return (await ih()).filter((o) => o.deviceId !== "default" && o.deviceId !== "communications").map((o, u) => ({ id: o.deviceId, label: o.label || `Äänitulo ${u + 1}` }));
  }
  setMinRms(s) {
    this.minRms = s, this.mic.setOptions({ minRms: s }), this.detector.setMinRms(s);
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
  playModel(s, o) {
    return this.player.play(s, o);
  }
  stopModel() {
    this.player.stop(), this.strings.stop();
  }
  // Uusi painallus katkaisee edellisen sävelen: sama sävel kahdesti kuuluu kahtena näppäyksenä.
  pluck(s) {
    this.strings.play([s]).catch(() => {
    });
  }
}
const jh = [64, 59, 55, 50, 45, 40], xo = [0, 1, 2, 3, 4, 5], Ch = 0, Nh = 5, Un = (c, s, o, u) => ({
  id: c,
  title: s,
  tip: u,
  spots: o.map(([f, d]) => ({ string: f, fret: d })),
  midi: o.map(([f, d]) => jh[f] + d)
}), Hn = (c, s) => s.map((o) => [c, o]), ii = 1, ks = 2, si = 59, li = Un("opastus", "Opastus: kaksi säveltä", Hn(ii, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), qe = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [ii], instruction: "Soita riffi B-kieleltä.", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    Un("b-kaari", "Ensimmäinen kaiku", Hn(ii, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    Un("b-vaihto", "Edestakaisin", Hn(ii, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    Un("b-takaisin", "Kaari takaisin", Hn(ii, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [ks], instruction: "Soita riffi G-kieleltä.", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    Un("g-nousu", "G-kielen kaari", Hn(ks, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    Un("g-toisto", "Kaksi samaa", Hn(ks, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    Un("g-hyppy", "Hyppy alas", Hn(ks, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
];
qe.flatMap((c) => c.riffs);
const Mh = (c) => qe.find((s) => s.riffs.some((o) => o.id === c));
class Rh {
  constructor(s, o, u) {
    if (this.round = o, this.input = u, !s.length || s.some((f) => !Number.isInteger(f))) throw new Error("Säveljonossa pitää olla vähintään yksi kokonaislukuinen MIDI-sävel.");
    this.expected = [...s], this.slots = this.expected.map(() => "pending");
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
    return this.complete && this.slots.every((s) => s === "green");
  }
  useHint() {
    this.hint = !0;
  }
  feed(s) {
    if (s.round !== this.round) return { type: "ignored", reason: "stale-round" };
    if (s.input !== this.input) return { type: "ignored", reason: "wrong-input" };
    if (this.complete) return { type: "ignored", reason: "complete" };
    const o = this.position, u = this.expected[o], f = s.midi;
    if (f === u) {
      const k = this.slots[o] === "red" ? "yellow" : "green";
      return this.slots[o] = k, this.position++, { type: "accepted", index: o, midi: f, complete: this.complete, mark: k };
    }
    const d = ((f - u) % 12 + 12) % 12 === 0;
    return this.wrongs++, d && this.octaves++, this.slots[o] = "red", { type: "wrong", index: o, expected: u, played: f, octave: d };
  }
}
const Ph = 3;
class Lh {
  constructor(s, o) {
    this.input = o, this.expected = [...s], this.known = this.expected.map(() => !1);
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
    return this.failed >= Ph;
  }
  /** Paikkakohtaiset muistivihjeet: MIDI-korkeus näytettäväksi tai null. Tyhjä ennen kolmatta epäonnistumista. */
  get memory() {
    return this.expected.map((s, o) => this.memoryActive && this.known[o] ? s : null);
  }
  get attempt() {
    return this.current;
  }
  /** Uusi yritys: edellisen yrityksen vihreät paikat muistetaan (myös kesken jääneestä). */
  start(s) {
    return this.absorb(), this.current = new Rh(this.expected, s, this.input), this.current;
  }
  /** Loppuun soitettu yritys: palauttaa läpäisyn. Epäonnistunut kasvattaa laskuria kerran. */
  finish() {
    const s = this.current;
    return s?.complete ? (this.absorb(), this.current = null, s.flawless || this.failed++, s.flawless) : !1;
  }
  absorb() {
    this.current?.marks.forEach((s, o) => {
      s === "green" && (this.known[o] = !0);
    });
  }
}
class Ah {
  constructor(s = 250, o = 150, u = 1500) {
    this.minMs = s, this.quietMs = o, this.maxMs = u;
  }
  minMs;
  quietMs;
  maxMs;
  startedAt = null;
  quietSince = null;
  start(s) {
    this.startedAt = s, this.quietSince = null;
  }
  get active() {
    return this.startedAt !== null;
  }
  /** Palauttaa 'ready', kun kuuntelun saa aloittaa, ja syyn: hiljaisuus tai aikaraja. */
  feed(s, o) {
    if (this.startedAt === null) return "settling";
    s ? this.quietSince ??= o : this.quietSince = null;
    const u = o - this.startedAt;
    return u >= this.minMs && this.quietSince !== null && o - this.quietSince >= this.quietMs ? (this.startedAt = null, "ready-quiet") : u >= this.maxMs ? (this.startedAt = null, "ready-timeout") : "settling";
  }
  cancel() {
    this.startedAt = null, this.quietSince = null;
  }
}
const Lc = 440, So = (c) => Lc * 2 ** ((c - 69) / 12), Ss = (c, s) => 1200 * Math.log2(c / s), xs = 5, Fh = 100, Es = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], zh = (c) => {
  const s = [...c].sort((u, f) => u - f), o = s.length >> 1;
  return s.length % 2 ? s[o] : (s[o - 1] + s[o]) / 2;
}, Ih = (c) => Es.reduce((s, o) => Math.abs(Ss(c, So(o.midi))) < Math.abs(Ss(c, So(s.midi))) ? o : s);
class Oh {
  constructor(s = 160, o = 5, u = 25, f = 0.35) {
    this.windowMs = s, this.minSamples = o, this.maxSpreadCents = u, this.smoothing = f;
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
  setTarget(s) {
    this.target = s === null ? null : Es.find((o) => o.midi === s) ?? null, this.smoothed = null;
  }
  get selected() {
    return this.target;
  }
  reset() {
    this.samples = [], this.smoothed = null;
  }
  feed(s, o) {
    const u = (s.status === "pitch" || s.status === "off-pitch") && s.frequency !== void 0 && s.frequency > 0;
    u && (this.samples.push({ at: o, frequency: s.frequency }), this.lastAt = o), this.samples = this.samples.filter((z) => o - z.at <= this.windowMs), !u && o - this.lastAt > this.windowMs && (this.smoothed = null);
    const f = this.target ?? Es[0];
    if (!this.samples.length)
      return { status: s.status === "silent" ? "no-signal" : "unreliable", target: f, auto: !this.target };
    const d = zh(this.samples.map((z) => z.frequency)), k = Ss(Math.max(...this.samples.map((z) => z.frequency)), Math.min(...this.samples.map((z) => z.frequency))), g = this.samples[this.samples.length - 1].at - this.samples[0].at, _ = this.target ?? Ih(d), T = Math.round(69 + 12 * Math.log2(d / Lc));
    if (this.samples.length < this.minSamples || g < 100 || k > this.maxSpreadCents)
      return { status: "unreliable", target: _, auto: !this.target, frequency: d, heardMidi: T };
    const j = Ss(d, So(_.midi));
    if (Math.abs(j) > Fh)
      return this.smoothed = null, { status: "far", target: _, auto: !this.target, frequency: d, cents: j, heardMidi: T };
    this.smoothed = this.smoothed === null ? j : this.smoothed + this.smoothing * (j - this.smoothed);
    const E = this.smoothed;
    return { status: Math.abs(E) <= xs ? "in-tune" : E < 0 ? "flat" : "sharp", target: _, auto: !this.target, frequency: d, cents: E, heardMidi: T };
  }
}
const vo = ["mic-check", "tools", "ready", "model-playing", "output-settling", "listening", "success", "retry", "level-complete"], Dh = ["ready", "listening", "success", "retry", "level-complete"], wc = ["ready", "success", "retry"], Bh = 1e3, $h = 80, Ye = (c) => Zd(c, !1, !0), xc = (c) => c.midi.map(() => "pending");
class Vh {
  constructor(s, o, u = () => performance.now()) {
    this.audio = s, this.store = o, this.clock = u;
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
  settler = new Ah();
  settleTimer;
  roundStart = null;
  replays = 0;
  pausedFrom = null;
  /** Mikrofonitestin tai työkalujen jälkeen jatkettava riffi (laitteen vaihto kesken riffin). */
  afterCheck = null;
  toolsReturn = "idle";
  calibration = null;
  tunerEngine = new Oh();
  lastView = -1 / 0;
  routed = { count: 0, last: null };
  /** Vastaustavan tallennettu kohta: opastus, tason seuraava riffi tai läpäisty taso. */
  position(s) {
    const o = this.store.level(s);
    if (!this.store.data.tutorialDone) return { riff: li, tutorial: !0, level: qe[0], riffNumber: 1, marks: xc(li) };
    const u = this.store.currentRiff(s) ?? o.riffs[o.riffs.length - 1];
    return { riff: u, tutorial: !1, level: o, riffNumber: o.riffs.indexOf(u) + 1, marks: xc(u) };
  }
  // ---- tilaus (React: useSyncExternalStore) ----
  subscribe = (s) => (this.listeners.add(s), () => {
    this.listeners.delete(s);
  });
  getState = () => this.state;
  /** Aloitusnäkymän yhteenveto vastaustavoittain. */
  progress = (s) => ({ level: this.store.run(s).level, completed: this.store.completedLevels(s) });
  set(s) {
    this.state = { ...this.state, ...s }, this.listeners.forEach((o) => o());
  }
  selectInput(s) {
    this.store.setInput(s), this.set({
      input: s,
      error: "",
      completedLevels: this.store.completedLevels(s),
      unlockedLevels: this.store.unlockedLevels(s),
      ...s === "board" ? { heard: null, lastStable: null } : {}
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
  switchInput(s) {
    s === this.state.input && this.state.phase !== "error" || (s === "board" ? this.startBoard() : this.startMic());
  }
  async openMicThen(s) {
    const o = ++this.op;
    this.cancelTimers(), this.audio.stopModel(), this.closeMic(), this.set({ phase: "permission", feedback: null, error: "", playing: null, heard: null });
    const u = ++this.micSession, f = {
      onFrame: (d, k) => {
        u === this.micSession && this.onFrame(d, k);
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
      this.micOpen = !0, this.set({ micInfo: d }), this.refreshDevices(), s();
    } catch (d) {
      if (o !== this.op) return;
      this.micOpen = !1, this.set({ phase: "error", error: gh(d), micInfo: null });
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
  setDevice(s) {
    if (this.store.setDevice(s), this.set({ device: s }), this.state.input !== "mic" || !["permission", "error", ...vo, "paused"].includes(this.state.phase)) return;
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
  finishCalibration(s) {
    this.calibration = null;
    const o = wh(s), u = o.loud ? Wn.minRms : o.threshold;
    this.audio.setMinRms(u), this.audio.rearm();
    const f = this.state.phase === "mic-check";
    this.set({ calibrating: !1, minRms: u, noise: o, feedback: o.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : f ? { tone: "info", text: `Soita vapaa B-kieli (${Ye(si)}) ja anna sen soida hetki.` } : null });
  }
  /** Mikrofonitestin jälkeen: opastus tai tason seuraava riffi (tai laitteen vaihdossa kesken jäänyt riffi). */
  continueAfterCheck() {
    if (this.state.phase !== "mic-check" || this.state.check === "waiting") return;
    this.micChecked = !0;
    const s = this.afterCheck ?? void 0;
    this.afterCheck = null, this.beginRound(s);
  }
  // ---- työkalut: viritin ja diagnostiikka ----
  /** Avaa työkalun. Aloitusnäkymästä mikrofoni avataan ensin. Työkalut eivät koskaan anna pelivastauksia. */
  openTools(s) {
    const o = this.state.phase;
    if (o === "tools") {
      this.set({ tool: s });
      return;
    }
    if (o === "mic-check" && this.micOpen) {
      this.toolsReturn = "mic-check", this.enterTools(s);
      return;
    }
    o === "idle" && (this.toolsReturn = "idle", this.selectInput("mic"), this.openMicThen(() => this.enterTools(s, !0)));
  }
  enterTools(s, o = !1) {
    this.audio.resumeAnalysis(), this.tunerEngine.reset(), this.tunerEngine.setTarget(this.state.tunerTarget), o && this.startCalibration(), this.set({ phase: "tools", tool: s, tuner: null });
  }
  setTool(s) {
    this.state.phase === "tools" && this.set({ tool: s });
  }
  setTunerTarget(s) {
    this.tunerEngine.setTarget(s), this.set({ tunerTarget: s });
  }
  /** Takaisin: mikrofonitestiin tai aloitusnäkymään (mikrofoni suljetaan). */
  closeTools() {
    this.state.phase === "tools" && (this.toolsReturn === "mic-check" ? (this.audio.rearm(), this.set({ phase: "mic-check", feedback: this.state.check === "waiting" ? { tone: "info", text: `Soita vapaa B-kieli (${Ye(si)}) ja anna sen soida hetki.` } : this.state.feedback })) : this.stop());
  }
  /** Virittimestä suoraan harjoitukseen: virittimen lukema osoittaa mikrofonin toimivan. */
  startFromTools() {
    if (this.state.phase !== "tools") return;
    this.micChecked = !0, this.calibration = null, this.set({ calibrating: !1 });
    const s = this.afterCheck ?? void 0;
    this.afterCheck = null, this.beginRound(s);
  }
  /** Diagnostiikkapaneeli pelin aikana (vain luku, ei vaikuta peliin). */
  setDiagnosticsOpen(s) {
    this.set({ diagOpen: s, ...s ? {} : { diag: null } });
  }
  // ---- tasovalikko ----
  openLevels() {
    ["idle", "level-complete", "success", "retry", "ready", "listening", "output-settling", "model-playing", "paused"].includes(this.state.phase) && (++this.op, this.cancelTimers(), this.audio.stopModel(), this.micOpen && this.audio.pauseAnalysis(), this.set({ modelPlaying: !1, playing: null, phase: "levels", unlockedLevels: this.store.unlockedLevels(this.state.input), completedLevels: this.store.completedLevels(this.state.input), feedback: null, hint: !1 }));
  }
  /**
   * Valitse taso: läpäisty, nykyinen tai seuraava avattu. Nykyinen taso jatkuu siitä, mihin jäätiin;
   * muu taso (tai restart) alkaa ensimmäisestä riffistä. Läpäistyt tasot säilyvät aina.
   */
  chooseLevel(s, o = !1) {
    this.state.phase !== "levels" || !this.store.unlockedLevels(this.state.input).includes(s) || ((o || s !== this.store.run(this.state.input).level) && this.store.startLevel(this.state.input, s), this.store.finishTutorial(), this.beginRound());
  }
  // ---- kierros ----
  /**
   * Uusi riffi (tai uusi yritys samalla riffillä: riff annettu).
   * start: 'ready' = pelaaja aloittaa kuuntelun itse (uusi riffi), 'model' = malli soi heti
   * (Soita uudelleen, automaattinen uusinta), 'listen' = suoraan vuoroon ilman mallia.
   */
  beginRound(s, o = "ready") {
    if (this.state.input === "mic" && !this.micOpen) {
      this.openMicThen(() => this.beginRound(s, o));
      return;
    }
    ++this.op, this.cancelTimers(), this.audio.stopModel(), this.set({ modelPlaying: !1, playing: null });
    const u = this.position(this.state.input);
    if (!u.tutorial && !s && this.store.currentRiff(this.state.input) === null) {
      this.showLevelComplete();
      return;
    }
    const f = u.tutorial ? li : s ?? u.riff, d = !!this.practice && this.practiceRiff === f.id && this.practice.input === this.state.input;
    d || (this.practice = new Lh(f.midi, this.state.input), this.practiceRiff = f.id), this.replays = 0, this.roundStart = null, this.set({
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
    const s = this.practice.start(++this.round);
    return this.state.hint && s.useHint(), this.set({ index: 0, marks: s.marks, memory: this.practice.memory, failedAttempts: this.practice.failedAttempts, lastStable: null }), s;
  }
  get checker() {
    return this.practice?.attempt ?? null;
  }
  async playModel(s) {
    const o = ++this.op;
    this.cancelTimers(), this.micOpen && this.audio.pauseAnalysis();
    const u = s ? "model-playing" : this.state.phase;
    this.set({ phase: u, playing: null, modelPlaying: !0 });
    let f;
    try {
      f = await this.audio.playModel(this.state.riff.midi, (d) => {
        o === this.op && this.set({ playing: d });
      });
    } catch (d) {
      if (o !== this.op) return;
      this.set({ feedback: { tone: "bad", text: xh(d) + " Voit silti soittaa riffin sävelvihjeen avulla." } }), f = !0;
    }
    o !== this.op || !f || (this.set({ playing: null, modelPlaying: !1 }), s ? this.afterModel(o) : this.enterFreeTry(this.state.phase));
  }
  afterModel(s) {
    this.state.input === "mic" && this.micOpen ? (this.audio.resumeAnalysis(), this.settler.start(this.clock()), this.set({ phase: "output-settling" }), this.settleTimer = setTimeout(() => {
      s === this.op && this.state.phase === "output-settling" && this.startListening();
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
  enterFreeTry(s) {
    this.micOpen && this.audio.resumeAnalysis(), this.set({ phase: s });
  }
  // ---- mikrofonin tapahtumat ----
  onFrame(s, o) {
    const u = this.clock(), f = { status: s.status, midi: s.status === "pitch" || s.status === "off-pitch" ? s.midi : void 0 }, d = this.state.heard;
    (!d || d.status !== f.status || d.midi !== f.midi) && this.set({ heard: f });
    const k = this.state.phase;
    this.calibration && (k === "mic-check" || k === "tools") && (this.calibration.samples.push(s.rms), u - this.calibration.start >= Bh && this.finishCalibration(this.calibration.samples)), k === "output-settling" && this.settler.feed(s.status === "silent", u) !== "settling" && this.startListening();
    const g = k === "tools" ? this.tunerEngine.feed(s, u) : null, _ = this.state.diagOpen || k === "tools" || k === "mic-check";
    (g || _) && u - this.lastView >= $h && (this.lastView = u, this.set({ ...g ? { tuner: g } : {}, ..._ ? { diag: { frame: s, pluck: o, minRms: this.state.minRms, routed: this.routed } } : {} }));
  }
  route(s, o) {
    this.routed = { count: this.routed.count + 1, last: { midi: s.midi, at: s.timestamp, route: o, phase: this.state.phase } }, this.state.diag && this.set({ diag: { ...this.state.diag, routed: this.routed } });
  }
  onStable(s) {
    const o = this.state.phase;
    if (o === "mic-check" && !this.state.calibrating) {
      this.route(s, "mic-check");
      const u = s.midi === si;
      this.set({ lastStable: s.midi, check: u ? "ok" : "other", feedback: u ? { tone: "good", text: `Kuulin ${Ye(s.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${Ye(s.midi)}. Mikrofoni toimii, mutta testisävel on ${Ye(si)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
      return;
    }
    if (o !== "listening" || this.state.input !== "mic") {
      this.route(s, "not-routed");
      return;
    }
    this.route(s, "game"), this.set({ lastStable: s.midi }), this.answer(s.midi, "mic");
  }
  /**
   * Virtuaalikitaran painallus. Jokainen painallus soi ja on täsmälleen yksi syötetapahtuma, joten
   * sama sävel kahdesti (A–A) on kaksi painallusta. Vastaukseksi lasketaan vain vastausvuorossa;
   * riffin jälkeen otelaudalla voi soitella vapaasti. Mallisoiton aikana otelauta on lukittu.
   */
  tap(s) {
    const o = this.state.phase;
    return this.state.input !== "board" || !Dh.includes(o) ? !1 : (this.audio.pluck(s), o === "listening" && this.answer(s, "board"), !0);
  }
  answer(s, o) {
    const u = this.checker;
    if (!u) return;
    const f = u.feed({ midi: s, round: this.round, input: o }), d = u.expected.length;
    f.type === "accepted" ? (this.set({ index: f.index + 1, marks: u.marks, feedback: { tone: "good", text: f.mark === "yellow" ? `${Ye(s)} löytyi (${f.index + 1}/${d}). Kohta korjattiin, joten pallukka on keltainen.` : `${Ye(s)} oikein (${f.index + 1}/${d}).` } }), f.complete && this.finish(u)) : f.type === "wrong" && this.set({ marks: u.marks, feedback: { tone: "bad", text: o === "mic" ? `Väärä sävel (kuulin ${Ye(f.played)}). Kokeile uudelleen.` : "Väärä sävel. Kokeile uudelleen." } });
  }
  /**
   * Riffi soitettu loppuun. Kirjataan kerran.
   * - Virheetön → success: pelaaja valitsee itse Soita uudelleen tai Seuraava riffi.
   * - Keltaisia → retry: vihreät ja keltaiset jäävät näkyviin. Ei automaattista mallia eikä uutta
   *   yritystä; pelaaja voi kuunnella ja kokeilla vapaasti ja valitsee itse Yritä uudelleen.
   * Molemmissa vapaa kokeilu: mikrofoni kuulee, mutta mitään ei arvioida.
   */
  finish(s) {
    const o = this.state.riff, u = this.practice.finish(), f = this.practice.failedAttempts, d = this.round;
    this.store.record({
      riff: o.id,
      input: s.input,
      hint: s.hintUsed,
      passed: u,
      wrong: s.wrongCount,
      octave: s.octaveCount,
      replays: this.replays,
      ms: Math.max(0, Math.round(this.clock() - (this.roundStart ?? this.clock()))),
      at: Date.now()
    }, () => {
      this.round === d && this.state.phase === "listening" && this.showResult(o, s, u, f);
    });
  }
  showResult(s, o, u, f) {
    this.set({ completedLevels: this.store.completedLevels(o.input), unlockedLevels: this.store.unlockedLevels(o.input), failedAttempts: f }), s.id === li.id ? (this.practice = null, this.set({ feedback: { tone: "good", text: u ? `Hienoa! Opastus on tehty. Seuraavaksi ${qe[0].name}: kolme riffiä ${qe[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Opastus on tehty. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä." } }), this.enterFreeTry("success")) : u ? (this.practice = null, this.set({ feedback: { tone: "good", text: o.hintUsed ? "Virheetön, vihjeen kanssa! Riffi läpäisty." : "Virheetön! Kaikki pallukat vihreinä – riffi läpäisty." } }), this.enterFreeTry("success")) : (this.set({ feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä. Voit kuunnella ja kokeilla säveliä vapaasti – niitä ei arvioida ennen kuin valitset Yritä uudelleen." + (this.practice.memoryActive ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa yrityksessä." : "") } }), this.enterFreeTry("retry"));
  }
  showLevelComplete() {
    this.micOpen && this.audio.pauseAnalysis();
    const s = this.store.level(this.state.input);
    this.set({
      phase: "level-complete",
      level: s,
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
    const s = this.state.phase;
    if (s === "success" || s === "retry") {
      this.playModel(!1);
      return;
    }
    ["ready", "listening", "output-settling"].includes(s) && (s !== "ready" && this.replays++, this.playModel(!0));
  }
  /** Pysäytä kuuntelu: malli katkeaa, eteneminen säilyy; vuoro jatkuu suojavaiheen kautta. */
  stopListening() {
    if (!this.state.modelPlaying) return;
    const s = ++this.op;
    this.audio.stopModel(), this.set({ modelPlaying: !1, playing: null }), this.state.phase === "model-playing" ? this.afterModel(s) : wc.includes(this.state.phase) && this.enterFreeTry(this.state.phase);
  }
  /** Aloita uusi yritys samalla riffillä ilman mallia. Kesken jäänyt yritys ei ole epäonnistunut kokonaisyritys. */
  restart() {
    const s = this.state.phase;
    if (s === "retry") {
      this.beginRound(this.state.riff, "listen");
      return;
    }
    ["ready", "listening", "output-settling", "model-playing"].includes(s) && (this.state.modelPlaying && this.stopListening(), this.startAttempt(), this.set({ feedback: { tone: "info", text: "Uusi yritys: aloita riffi alusta." } }), this.micOpen && this.audio.resumeAnalysis(), this.startListening());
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
    const s = !this.state.hint;
    s && this.checker?.useHint(), this.set({ hint: s });
  }
  /** Seuraava riffi; kotitreenin kolmannen jälkeen onnittelunäkymä. */
  next() {
    this.state.phase === "success" && this.beginRound();
  }
  /** Onnittelunäkymästä: seuraava taso. Ei koskaan automaattisesti. */
  continueLevel() {
    if (this.state.phase !== "level-complete") return;
    const s = this.state.level.number + 1;
    qe.some((o) => o.number === s) && (this.store.startLevel(this.state.input, s), this.beginRound());
  }
  /** Onnittelunäkymästä: sama taso alusta (tai annettu taso, esim. viimeisen jälkeen taso 1). */
  repeatLevel(s = this.state.level.number) {
    this.state.phase === "level-complete" && (this.store.startLevel(this.state.input, s), this.beginRound());
  }
  /** Tauko: soitto pysähtyy ja mikrofoni vapautetaan. Jatko vaatii painalluksen. */
  pause(s) {
    vo.includes(this.state.phase) && (this.pausedFrom = this.state.phase, ++this.op, this.cancelTimers(), this.calibration = null, this.audio.stopModel(), this.closeMic(), this.set({ phase: "paused", pausedReason: s, playing: null, modelPlaying: !1, heard: null, calibrating: !1 }));
  }
  resume() {
    if (this.state.phase !== "paused") return;
    const s = this.pausedFrom ?? "listening";
    if (this.pausedFrom = null, this.set({ pausedReason: null }), s === "level-complete") {
      this.set({ phase: s });
      return;
    }
    const o = this.state.feedback, u = () => {
      s === "mic-check" ? this.enterMicCheck() : s === "tools" ? this.enterTools(this.state.tool) : wc.includes(s) ? (this.set({ feedback: o }), this.enterFreeTry(s)) : this.startListening();
    };
    this.state.input === "mic" ? this.openMicThen(u) : u();
  }
  micLost() {
    const s = this.state.phase;
    this.closeMic(), this.calibration = null, vo.includes(s) && (this.pausedFrom = s, ++this.op, this.cancelTimers(), this.audio.stopModel(), this.set({ phase: "paused", pausedReason: "mic-lost", playing: null, modelPlaying: !1, heard: null, micInfo: null, calibrating: !1 }));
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
const ci = "writes", Ac = "writeRevision", Fc = 2e3, zc = 2e3, Uh = 5e3;
let Vn;
class Ic extends Error {
}
function Hh() {
  if (Vn) return Vn;
  const c = new Promise((o, u) => {
    let f = !0;
    const d = () => {
      f = !1, clearTimeout(k);
    }, k = setTimeout(() => {
      d(), u(new Ic("Selaintietokanta ei vastannut."));
    }, zc), g = () => {
      d(), o(null);
    };
    try {
      const _ = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      _.onupgradeneeded = () => {
        f ? _.result.createObjectStore(ci) : _.transaction?.abort();
      }, _.onsuccess = () => {
        const T = _.result;
        if (!f) {
          T.close();
          return;
        }
        d(), T.onversionchange = T.onclose = () => {
          T.close(), Vn === c && (Vn = void 0);
        }, o(T);
      }, _.onerror = _.onblocked = g;
    } catch {
      g();
    }
  });
  Vn = c;
  const s = () => {
    Vn === c && (Vn = void 0);
  };
  return c.then((o) => {
    o || s();
  }, s), c;
}
function Eo(c) {
  try {
    const s = JSON.parse(c ?? "null"), o = s?.[Ac];
    return { version: s?.version, revision: Number.isSafeInteger(o) && o > 0 ? o : void 0 };
  } catch {
    return {};
  }
}
function Wh(c, s) {
  return s === void 0 ? c : { ...c, [Ac]: s };
}
function Kh(c, s, o) {
  setTimeout(() => {
    try {
      const f = c.transaction(ci, "readwrite").objectStore(ci), d = f.get(s);
      d.onsuccess = () => {
        d.result?.revision === o && f.delete(s);
      };
    } catch {
    }
  }, Fc);
}
function Qh(c, s, o, u) {
  return new Promise((f, d) => {
    let k;
    try {
      k = c.transaction(ci, "readwrite");
    } catch {
      f(!1);
      return;
    }
    let g = !0, _ = !1, T;
    const j = () => {
      g = !1, clearTimeout(P);
    }, E = () => {
      try {
        k.abort();
      } catch {
      }
    }, P = setTimeout(() => {
      j(), E(), d(new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa."));
    }, zc);
    k.oncomplete = () => {
      g && (j(), T !== void 0 && Kh(c, s, T), f(_));
    }, k.onabort = () => {
      g && (j(), _ ? d(k.error ?? new Error("Kirjoituksen vahvistus keskeytyi.")) : f(!1));
    };
    try {
      const z = k.objectStore(ci), L = z.get(s);
      L.onsuccess = () => {
        if (g)
          try {
            const N = L.result, A = o(), { revision: q, version: I } = Eo(A), W = Date.now(), J = N && W >= N.writtenAt && W - N.writtenAt <= Fc, K = J && A !== null && (q === void 0 ? A === N.predecessor : q < N.revision && I === Eo(N.raw).version), U = Math.max(N?.revision ?? 0, q ?? 0) + 1;
            _ = !0;
            const ne = u(K ? N.raw : A, U);
            if (ne !== void 0) {
              const he = K ? N.predecessor : q === void 0 ? A ?? void 0 : void 0;
              z.put({ revision: U, raw: ne, predecessor: he, writtenAt: W }, s), T = U;
            } else N && (!J || A === null) && z.delete(s);
          } catch (N) {
            j(), E(), d(N);
          }
      };
    } catch {
      j(), E(), f(!1);
    }
  });
}
async function Gh(c, s, o, u) {
  async function f(_) {
    const T = await Hh().catch((E) => {
      if (_ && E instanceof Ic) return null;
      throw E;
    });
    if (T && await Qh(T, c, s, o)) return;
    const j = s();
    o(j, (Eo(j).revision ?? 0) + 1);
  }
  if (!u) return f(!1);
  const d = new AbortController();
  let k = !1, g;
  try {
    await new Promise((_, T) => {
      g = setTimeout(() => {
        T(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), d.abort();
      }, Uh), u.request(c, { signal: d.signal }, () => {
        if (!d.signal.aborted)
          return k = !0, clearTimeout(g), f(!0).then(_, T);
      }).catch(T);
    });
  } catch (_) {
    if (clearTimeout(g), k || d.signal.aborted) throw _;
    await f(!1);
  }
}
const qh = 4e3, Sc = 12, Yh = 1500;
function Xh(c, s) {
  const o = c.left + c.stickyLeft, u = c.right;
  let f = 0;
  if (s.left < o ? f = s.left - o - Sc : s.right > u && (f = s.right - u + Sc), f === 0) return null;
  const d = Math.max(0, Math.min(c.maxScroll, c.scrollLeft + f));
  return Math.abs(d - c.scrollLeft) < 1 ? null : d;
}
function Jh(c, s) {
  return s.right <= c.left + c.stickyLeft || s.left >= c.right;
}
function Zh(c, s, o, { stickySelector: u, enabled: f = !0, playback: d } = {}) {
  const k = Me.useRef(0), g = Me.useRef(!1), _ = Me.useRef(""), T = Me.useRef(0), j = Me.useRef(d);
  Me.useEffect(() => {
    const E = c.current;
    if (!E || !f) return;
    const P = () => {
      k.current = Date.now() + qh;
    }, z = () => {
      g.current = !0, P();
    }, L = () => {
      g.current && (g.current = !1, P());
    }, N = (A) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(A.key) && P();
    };
    return E.addEventListener("pointerdown", z, { passive: !0 }), E.addEventListener("touchstart", z, { passive: !0 }), E.addEventListener("wheel", P, { passive: !0 }), E.addEventListener("keydown", N), window.addEventListener("pointerup", L, { passive: !0 }), window.addEventListener("pointercancel", L, { passive: !0 }), window.addEventListener("touchend", L, { passive: !0 }), window.addEventListener("touchcancel", L, { passive: !0 }), () => {
      E.removeEventListener("pointerdown", z), E.removeEventListener("touchstart", z), E.removeEventListener("wheel", P), E.removeEventListener("keydown", N), window.removeEventListener("pointerup", L), window.removeEventListener("pointercancel", L), window.removeEventListener("touchend", L), window.removeEventListener("touchcancel", L);
    };
  }, [c, f]), Me.useLayoutEffect(() => {
    const E = d !== void 0 && !!d && d !== j.current;
    j.current = d, E && !g.current && (k.current = 0);
  }, [d]), Me.useLayoutEffect(() => {
    d === void 0 && _.current === "" && o !== "" && Date.now() - T.current > Yh && !g.current && (k.current = 0), _.current !== "" && o === "" && (T.current = Date.now()), _.current = o;
    const E = c.current;
    if (!E || !f || !o || g.current || Date.now() < k.current) return;
    const P = E.querySelector(s);
    if (!P) return;
    const z = E.getBoundingClientRect(), L = P.getBoundingClientRect(), N = u ? E.querySelector(u) : null, A = N && getComputedStyle(N).position === "sticky" ? N.getBoundingClientRect().width : 0, q = {
      left: z.left,
      right: z.left + E.clientWidth,
      scrollLeft: E.scrollLeft,
      maxScroll: E.scrollWidth - E.clientWidth,
      stickyLeft: A
    }, I = Xh(q, L);
    if (I === null) return;
    const J = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Jh(q, L);
    typeof E.scrollTo == "function" ? E.scrollTo({ left: I, behavior: J ? "auto" : "smooth" }) : E.scrollLeft = I;
  }, [c, s, o, u, f, d]);
}
const bh = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), ep = ["e", "B", "G", "D", "A", "E"];
function tp({ string: c }) {
  return /* @__PURE__ */ p.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ p.jsxs("span", { children: [
      c + 1,
      " · ",
      /* @__PURE__ */ p.jsx("strong", { children: ep[c] })
    ] }),
    c === 0 ? /* @__PURE__ */ p.jsx("small", { children: "ohuin" }) : c === 5 ? /* @__PURE__ */ p.jsx("small", { children: "paksuin" }) : null
  ] });
}
const np = (c) => ({ "--string-thickness": 1.25 + c * 0.45 + "px" }), rp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function ip({ min: c, max: s }) {
  return /* @__PURE__ */ p.jsx("thead", { children: /* @__PURE__ */ p.jsxs("tr", { children: [
    /* @__PURE__ */ p.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: s - c + 1 }, (o, u) => {
      const f = c + u;
      return /* @__PURE__ */ p.jsxs("th", { scope: "col", className: f === 0 ? "open-fret" : "", children: [
        f,
        f > 0 && f % 12 === 0 ? /* @__PURE__ */ p.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : bh.has(f) ? /* @__PURE__ */ p.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, f);
    })
  ] }) });
}
function sp({ area: c, marks: s = [], mutedStrings: o = [], disabled: u = !1, onAnswer: f, caption: d = "Otelauta", follow: k = "hints", playback: g }) {
  const _ = { "--cols": c.max - c.min + 1 }, { strings: T, min: j, max: E } = c, [P, z] = Me.useState({ string: Math.min(...T), fret: j }), L = Me.useRef(null), N = new Map(s.map((K) => [ri(K), K])), A = s.map((K) => `${ri(K)}${K.kind}`).join(",");
  Me.useEffect(() => {
    if (k !== "hints") return;
    const K = L.current, U = K?.querySelector(".target, .anchor");
    K && U && (K.scrollLeft += U.getBoundingClientRect().left - K.getBoundingClientRect().left - K.clientWidth / 2 + U.clientWidth / 2);
  }, [A, k]), Me.useEffect(() => {
    k === "playing" && L.current && (L.current.scrollLeft = 0);
  }, [k, j, E]);
  const q = s.find((K) => K.kind === "playing");
  Zh(L, ".playing", q ? ri(q) : "", { stickySelector: "tbody th", enabled: k === "playing", playback: g });
  const [I, W] = Me.useState({ left: !1, right: !1 });
  Me.useEffect(() => {
    const K = L.current;
    if (!K) return;
    const U = () => {
      const he = K.scrollLeft > 2, Ne = K.scrollLeft + K.clientWidth < K.scrollWidth - 2;
      W((xe) => xe.left === he && xe.right === Ne ? xe : { left: he, right: Ne });
    };
    U(), K.addEventListener("scroll", U, { passive: !0 });
    const ne = typeof ResizeObserver > "u" ? null : new ResizeObserver(U);
    return ne?.observe(K), () => {
      K.removeEventListener("scroll", U), ne?.disconnect();
    };
  }, [A, j, E]);
  const J = T.includes(P.string) && P.fret >= j && P.fret <= E ? P : { string: Math.min(...T), fret: j };
  return /* @__PURE__ */ p.jsxs("div", { className: "fret-wrap" + (I.left ? " more-left" : "") + (I.right ? " more-right" : ""), children: [
    (I.left || I.right) && /* @__PURE__ */ p.jsxs("p", { className: "fret-scroll-hint", children: [
      I.left && /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      I.left && I.right ? "molemmilla puolilla" : I.right ? "oikealla" : "vasemmalla",
      I.right && /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ p.jsx("div", { ref: L, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ p.jsxs("table", { className: "practice-board", style: _, children: [
      /* @__PURE__ */ p.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ p.jsx(ip, { min: j, max: E }),
      /* @__PURE__ */ p.jsx("tbody", { children: Nc.OPEN_PITCHES.map((K, U) => /* @__PURE__ */ p.jsxs("tr", { className: T.includes(U) ? "" : "unused", style: np(U), children: [
        /* @__PURE__ */ p.jsxs("th", { scope: "row", "aria-label": `${U + 1}. kieli: ${wo[U]}${o.includes(U) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ p.jsx(tp, { string: U }),
          o.includes(U) && /* @__PURE__ */ p.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        th([U], j, E).map((ne) => {
          const he = N.get(ri(ne)), Ne = `${wo[U]}-kieli, ${bd(ne.fret)}`;
          return /* @__PURE__ */ p.jsx("td", { className: `${ne.fret === 0 ? "open-fret " : ""}${he ? he.kind === "answer" ? "target" : he.kind : ""}`, children: /* @__PURE__ */ p.jsx(
            "button",
            {
              type: "button",
              "data-string": U,
              "data-fret": ne.fret,
              tabIndex: J.string === U && J.fret === ne.fret ? 0 : -1,
              onFocus: () => z(ne),
              onKeyDown: (xe) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(xe.key)) return;
                xe.preventDefault();
                const We = [...T].sort((Ke, Pe) => Ke - Pe), De = We.indexOf(U), Re = xe.key === "ArrowUp" ? We[Math.max(0, De - 1)] : xe.key === "ArrowDown" ? We[Math.min(We.length - 1, De + 1)] : U, Be = xe.key === "Home" ? j : xe.key === "End" ? E : Math.max(j, Math.min(E, ne.fret + (xe.key === "ArrowRight" ? 1 : xe.key === "ArrowLeft" ? -1 : 0)));
                xe.currentTarget.closest("table")?.querySelector(`button[data-string="${Re}"][data-fret="${Be}"]`)?.focus();
              },
              disabled: u || !T.includes(U),
              "aria-label": Ne + (he ? `, ${rp[he.kind]}${he.label ? " " + he.label : ""}` : ""),
              onClick: () => f?.(ne),
              children: he ? /* @__PURE__ */ p.jsx("span", { className: "dot", children: he.label || "●" }) : null
            }
          ) }, ne.fret);
        })
      ] }, U)) })
    ] }) })
  ] });
}
const gr = (c, s = 1) => c.toFixed(s).replace(".", ","), vr = (c) => {
  const s = Math.round(ws(c));
  return `${s < 0 ? "−" : ""}${Math.abs(s)} dB`;
}, Oc = (c) => (c > 0 ? "+" : c < 0 ? "−" : "±") + gr(Math.abs(c), 0);
function yo({ s: c, game: s }) {
  const o = c.devices.some((u) => u.id === c.device);
  return /* @__PURE__ */ p.jsxs("div", { className: "riff-device", children: [
    /* @__PURE__ */ p.jsx("label", { htmlFor: "riff-device", children: "Äänitulo" }),
    /* @__PURE__ */ p.jsxs("select", { id: "riff-device", value: o || !c.device ? c.device : "", onChange: (u) => s.setDevice(u.target.value), children: [
      /* @__PURE__ */ p.jsx("option", { value: "", children: "Järjestelmän oletus" }),
      c.devices.map((u) => /* @__PURE__ */ p.jsx("option", { value: u.id, children: u.label }, u.id))
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "riff-help", "data-testid": "mic-device", children: [
      c.micInfo ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        "Käytössä: ",
        /* @__PURE__ */ p.jsx("strong", { children: c.micInfo.label || "nimetön äänitulo" }),
        " · ",
        c.micInfo.channels,
        " ",
        c.micInfo.channels === 1 ? "kanava" : "kanavaa",
        " · ",
        gr(c.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      c.micInfo?.fallback && /* @__PURE__ */ p.jsx(p.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !c.devices.length && c.micInfo && /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const lp = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, Ec = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, _c = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, op = { game: "riffiyritykseen", "mic-check": "mikrofonitestiin", "not-routed": "ei välitetty (ei vastausvuoroa)" };
function ap({ s: c }) {
  const s = c.diag;
  if (!s) return /* @__PURE__ */ p.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const o = s.frame, u = s.pluck, f = o.rms >= s.minRms, d = Math.max(0, Math.min(100, (ws(o.rms) + 60) / 60 * 100)), k = Math.max(0, Math.min(100, (ws(s.minRms) + 60) / 60 * 100)), g = (_, T, j, E) => /* @__PURE__ */ p.jsxs("li", { className: _ ? "ok" : "no", "data-testid": `diag-${E}`, children: [
    /* @__PURE__ */ p.jsxs("strong", { children: [
      /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: _ ? "●" : "○" }),
      " ",
      T
    ] }),
    /* @__PURE__ */ p.jsx("span", { children: j })
  ] });
  return /* @__PURE__ */ p.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ p.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(ws(o.rms)), children: [
      /* @__PURE__ */ p.jsx("span", { className: "fill", style: { width: d + "%" } }),
      /* @__PURE__ */ p.jsx("span", { className: "threshold", style: { left: k + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ p.jsxs("ol", { className: "riff-stages", children: [
      g(f, "1. Ääntä mikrofonista", /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        vr(o.rms),
        " (kynnys ",
        vr(s.minRms),
        ")",
        o.levels.length > 1 ? ` · kanavat ${o.levels.map(vr).join(" / ")}, analysoidaan kanavaa ${o.channel + 1}` : "",
        o.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      g(o.status === "pitch" || o.status === "off-pitch", "2. Sävelkorkeus", o.frequency ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        gr(o.frequency),
        " Hz · ",
        o.midi !== void 0 ? `${Ye(o.midi)} (MIDI ${o.midi})` : "–",
        " · ",
        o.cents !== void 0 ? `${Oc(o.cents)} snt` : "",
        " · selkeys ",
        Math.round((o.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        lp[o.status],
        o.clarity ? ` Selkeys ${Math.round(o.clarity * 100)} %.` : ""
      ] }), "pitch"),
      g(
        !!u.candidate && u.reason === "stabilizing" || !!u.last && u.reason === null,
        "3. Vakaa sävel",
        u.candidate ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          Ye(u.candidate.midi),
          ": ",
          Math.round(u.candidate.heldMs),
          " / 240 ms"
        ] }) : u.reason ? Ec[u.reason] : "–",
        "stable"
      ),
      g(u.armed, "4. Uusi näppäily", /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        u.armed ? `Valmis hyväksymään (${_c[u.armedBy]}).` : u.reason ? Ec[u.reason] : "Odotetaan uutta näppäystä.",
        u.last && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ p.jsx("strong", { children: Ye(u.last.midi) }),
          " (",
          _c[u.last.armedBy],
          "), näppäilyjä ",
          u.count,
          "."
        ] })
      ] }), "pluck"),
      g(s.routed.last?.route === "game", "5. Välitetty pelille", s.routed.last ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        Ye(s.routed.last.midi),
        " → ",
        op[s.routed.last.route],
        " · yhteensä ",
        s.routed.count
      ] }) : "Ei vielä näppäilyjä.", "routed")
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "riff-help", children: [
      "Taustakohina ",
      c.noise ? `${vr(c.noise.noise)} → äänikynnys ${vr(c.minRms)}` : `ei mitattu, oletuskynnys ${vr(c.minRms)}`,
      ". Diagnostiikka ei lähetä mitään peliin."
    ] })
  ] });
}
const up = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function cp({ s: c, game: s }) {
  const o = c.tuner, u = o?.cents ?? 0, f = o && ["flat", "in-tune", "sharp"].includes(o.status), d = 50 + Math.max(-50, Math.min(50, u));
  return /* @__PURE__ */ p.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ p.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ p.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": c.tunerTarget === null, onClick: () => s.setTunerTarget(null), children: "Auto" }),
      Es.map((k) => /* @__PURE__ */ p.jsxs("button", { type: "button", "aria-pressed": c.tunerTarget === k.midi, onClick: () => s.setTunerTarget(k.midi), children: [
        /* @__PURE__ */ p.jsx("strong", { children: k.name }),
        /* @__PURE__ */ p.jsxs("small", { children: [
          k.number,
          ". kieli"
        ] })
      ] }, k.midi))
    ] }),
    /* @__PURE__ */ p.jsxs("div", { className: `riff-tuner-readout ${o?.status ?? "no-signal"}`, role: "status", "data-testid": "tuner-status", "data-status": o?.status ?? "no-signal", children: [
      /* @__PURE__ */ p.jsx("p", { className: "target", children: o ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        "Tavoite ",
        /* @__PURE__ */ p.jsx("strong", { children: o.target.name }),
        " (",
        gr(440 * 2 ** ((o.target.midi - 69) / 12), 2),
        " Hz)",
        o.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ p.jsx("p", { className: "value", "data-testid": "tuner-cents", children: f ? `${Oc(u)} senttiä` : "–" }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ p.jsx("span", { className: "zone", style: { left: `${50 - xs}%`, width: `${xs * 2}%` } }),
        f && /* @__PURE__ */ p.jsx("span", { className: "needle", style: { left: d + "%" } }),
        /* @__PURE__ */ p.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ p.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ p.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ p.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: o?.status === "far" && o.heardMidi !== void 0 ? `Kuulen ${Ye(o.heardMidi)} (${gr(o.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${o.target.name}. Tarkista, että soitat oikeaa kieltä.` : up[o?.status ?? "no-signal"] }),
      o?.frequency && o.status !== "far" && /* @__PURE__ */ p.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        gr(o.frequency, 2),
        " Hz",
        o.heardMidi !== void 0 ? ` · lähin sävel ${Ye(o.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      xs,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin peli, mutta sen lukemat eivät koskaan mene peliin."
    ] })
  ] });
}
const fp = { strings: xo, min: Ch, max: Nh, fixed: "" }, dp = (c) => c.level.strings, hp = {
  manual: "Peli on tauolla.",
  background: "Peli pysähtyi, koska välilehti siirtyi taustalle. Mikrofoni ja äänet on suljettu.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite ja jatka."
}, pp = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, Tc = { pending: "", red: "✗", green: "✓", yellow: "↻" };
function jc(c) {
  const s = c.heard;
  return s ? s.status === "silent" ? "alle äänikynnyksen" : s.status === "pitch" && s.midi !== void 0 ? Ye(s.midi) : s.status === "off-pitch" && s.midi !== void 0 ? `${Ye(s.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function mp(c) {
  const s = /* @__PURE__ */ new Map();
  return c.riff.spots.forEach((o, u) => {
    const f = { ...o, midi: c.riff.midi[u] }, d = ri(f), k = s.get(d);
    s.set(d, { ...f, kind: c.playing === u ? "playing" : k?.kind ?? "answer", label: k ? `${k.label}·${u + 1}` : String(u + 1) });
  }), [...s.values()];
}
const go = (c) => `${qe[c - 1]?.name ?? `Kotitreeni ${c}`} – ${qe[c - 1]?.title ?? ""}`;
function vp({ s: c }) {
  const s = c.riff.midi.length;
  return /* @__PURE__ */ p.jsx("ol", { className: "riff-slots", "aria-label": `Ratkaistu ${c.index} / ${s} säveltä`, "data-testid": "slots", children: c.riff.midi.map((o, u) => {
    const f = c.marks[u] ?? "pending", d = c.modelPlaying && c.playing === u, k = (f === "pending" || f === "red") && u === c.index && c.phase === "listening", g = f === "pending" && c.memory[u] != null, _ = f === "green" || f === "yellow" ? Ye(o) : d ? "♪" : g ? Ye(c.memory[u]) : Tc[f] || (k ? "?" : "");
    return /* @__PURE__ */ p.jsxs(
      "li",
      {
        className: `${f}${k ? " current" : ""}${d ? " model" : ""}${g ? " memory" : ""}`,
        "data-mark": f,
        "aria-label": `${u + 1}. sävel: ${pp[f]}${g ? `, muistivihje ${Ye(c.memory[u])}` : ""}${k ? ", vuorossa" : ""}`,
        children: [
          /* @__PURE__ */ p.jsx("span", { className: "slot-note", "aria-hidden": "true", children: _ }),
          (f === "green" || f === "yellow") && /* @__PURE__ */ p.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: Tc[f] })
        ]
      },
      u
    );
  }) });
}
function yp({ game: c }) {
  const s = Me.useSyncExternalStore(c.subscribe, c.getState), [o, u] = Me.useState(null), f = Me.useRef(), d = ["ready", "model-playing", "output-settling", "listening", "success", "retry", "paused"].includes(s.phase), k = d ? "play" : s.phase, g = Me.useRef(null), _ = Me.useRef(null), T = Me.useRef(k);
  Me.useEffect(() => {
    T.current !== k && (k === "level-complete" ? _.current?.focus() : g.current?.focus()), T.current = k;
  }, [k]), Me.useEffect(() => {
    const I = () => {
      document.visibilityState === "hidden" && c.pause("background");
    }, W = () => c.stop(), J = () => {
      c.refreshDevices();
    };
    return document.addEventListener("visibilitychange", I), window.addEventListener("pagehide", W), navigator.mediaDevices?.addEventListener?.("devicechange", J), () => {
      document.removeEventListener("visibilitychange", I), window.removeEventListener("pagehide", W), navigator.mediaDevices?.removeEventListener?.("devicechange", J), clearTimeout(f.current);
    };
  }, [c]);
  const j = s.riff.midi.length, E = s.input === "board", P = E && ["ready", "listening", "success", "retry"].includes(s.phase), z = dp(s);
  function L() {
    clearTimeout(f.current), u(null), c.stop();
  }
  function N(I) {
    c.tap(I.midi) && (clearTimeout(f.current), u((W) => ({ p: I, n: (W?.n ?? 0) + 1 })), f.current = setTimeout(() => u(null), 450));
  }
  const A = [
    ...s.hint ? mp(s) : [],
    ...o && E ? [{ ...o.p, kind: "playing", label: Ye(o.p.midi) }] : []
  ];
  if (s.phase === "idle") {
    const I = (K) => c.progress(K), W = I(s.input).level, J = (K) => `${qe[I(K).level - 1].name}, suoritettu ${I(K).completed.length}/${qe.length}`;
    return /* @__PURE__ */ p.jsxs("section", { className: "riff-game", "data-phase": "idle", "aria-labelledby": "riff-title", children: [
      /* @__PURE__ */ p.jsxs("a", { className: "back-link riff-back", href: "kitaraharjoittelija.html?polku=otelauta", children: [
        /* @__PURE__ */ p.jsx("span", { "aria-hidden": "true", children: "←" }),
        " Takaisin harjoitusvalikkoon"
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "intro riff-intro", children: [
        /* @__PURE__ */ p.jsx("h1", { id: "riff-title", ref: g, tabIndex: -1, children: "Riffikaiku (beta)" }),
        /* @__PURE__ */ p.jsx("p", { children: "Kuuntele lyhyt riffi ja soita se takaisin samassa järjestyksessä. Harjoittele omaan tahtiisi." })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-next", "data-testid": "next-training", children: [
        /* @__PURE__ */ p.jsx("p", { className: "eyebrow", children: I("mic").completed.length || I("board").completed.length ? "JATKA" : "ALOITA TÄSTÄ" }),
        /* @__PURE__ */ p.jsx("h2", { children: go(W) }),
        /* @__PURE__ */ p.jsx("p", { children: "Kolme lyhyttä riffiä. Harjoituskieli näkyy korostettuna otelaudalla." })
      ] }),
      /* @__PURE__ */ p.jsx("h2", { children: "Millä soitat?" }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-choices", children: [
        /* @__PURE__ */ p.jsxs("button", { type: "button", className: "riff-choice", onClick: () => c.startMic(), children: [
          /* @__PURE__ */ p.jsx("strong", { children: "Oikea kitara" }),
          /* @__PURE__ */ p.jsx("span", { children: "Soita omalla kitaralla. Valitse äänitulo, testaa mikrofoni ja viritä halutessasi. Ääni käsitellään vain tässä selaimessa eikä sitä tallenneta." })
        ] }),
        /* @__PURE__ */ p.jsxs("button", { type: "button", className: "riff-choice", onClick: () => c.startBoard(), children: [
          /* @__PURE__ */ p.jsx("strong", { children: "Virtuaalikitara" }),
          /* @__PURE__ */ p.jsx("span", { children: "Soita otelaudalla hiirellä, kosketuksella tai näppäimistöllä. Ei mikrofonia." })
        ] })
      ] }),
      /* @__PURE__ */ p.jsxs("p", { className: "riff-tally", "data-testid": "tally", children: [
        "Oikea kitara: ",
        J("mic"),
        " · Virtuaalikitara: ",
        J("board")
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-tools-links", role: "group", "aria-label": "Oikean kitaran työkalut", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "link", onClick: () => c.openTools("tuner"), children: "Viritin" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "link", onClick: () => c.openTools("diagnostics"), children: "Mikrofonin diagnostiikka" })
      ] })
    ] });
  }
  const q = s.phase === "ready" ? "Kuuntele riffi aloittaaksesi." : s.phase === "model-playing" ? "Kuuntele riffi…" : s.phase === "output-settling" ? "Valmistaudu…" : s.phase === "listening" ? s.modelPlaying ? "Kuuntele riffi…" : "Sinun vuorosi!" : s.phase === "success" ? "Riffi läpäisty!" : s.phase === "retry" ? "Riffi soitettu loppuun" : s.phase === "paused" ? hp[s.pausedReason ?? "manual"] : "";
  return /* @__PURE__ */ p.jsxs("section", { className: "riff-game", "data-phase": s.phase, "data-input": s.input, "aria-labelledby": "riff-title", children: [
    !d && /* @__PURE__ */ p.jsxs("div", { className: "riff-top", children: [
      /* @__PURE__ */ p.jsx("h1", { id: "riff-title", ref: g, tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ p.jsxs("span", { children: [
        s.input === "mic" ? "Oikea kitara" : "Virtuaalikitara",
        s.micInfo && s.input === "mic" ? ` · ${s.micInfo.label}` : ""
      ] })
    ] }),
    s.phase === "permission" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", children: [
      /* @__PURE__ */ p.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa…" }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Salli mikrofoni selaimen kysymyksestä. Voit myös pelata virtuaalikitaralla." }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.startBoard(), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: L, children: "Takaisin aloitukseen" })
      ] })
    ] }),
    s.phase === "error" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", children: [
      /* @__PURE__ */ p.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: s.error }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => c.startBoard(), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.startMic(), children: "Yritä mikrofonia uudelleen" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: L, children: "Takaisin aloitukseen" })
      ] }),
      s.devices.length > 0 && /* @__PURE__ */ p.jsx(yo, { s, game: c })
    ] }),
    s.phase === "mic-check" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", "data-testid": "mic-setup", children: [
      /* @__PURE__ */ p.jsx("h2", { children: "Oikea kitara: valmistelu" }),
      /* @__PURE__ */ p.jsx(yo, { s, game: c }),
      /* @__PURE__ */ p.jsx("h3", { children: "Mikrofonin testi" }),
      s.calibrating ? /* @__PURE__ */ p.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }) : /* @__PURE__ */ p.jsxs("p", { children: [
        "Soita ",
        /* @__PURE__ */ p.jsxs("strong", { children: [
          "vapaa B-kieli (",
          Ye(si),
          ")"
        ] }),
        ", toiseksi ohuin kieli, ja anna sen soida hetki."
      ] }),
      /* @__PURE__ */ p.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ p.jsx("strong", { "data-testid": "heard", children: jc(s) })
      ] }),
      s.feedback && /* @__PURE__ */ p.jsx("p", { className: `riff-feedback ${s.feedback.tone}`, role: "status", "data-testid": "feedback", children: s.feedback.text }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", disabled: s.check === "waiting", onClick: () => c.continueAfterCheck(), children: s.check === "other" ? "Aloita silti harjoitus" : "Aloita harjoitus" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.openTools("tuner"), children: "Viritä kitara (valinnainen)" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.openTools("diagnostics"), children: "Mikrofonin diagnostiikka" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.switchInput("board"), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: L, children: "Takaisin aloitukseen" })
      ] }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Jos sävel ei tunnistu, avaa diagnostiikka: se näyttää, tuleeko ääntä, tunnistuuko sävelkorkeus ja hyväksytäänkö näppäily." })
    ] }),
    s.phase === "tools" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", "data-testid": "tools", children: [
      /* @__PURE__ */ p.jsxs("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": s.tool === "tuner", onClick: () => c.setTool("tuner"), children: "Viritin" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": s.tool === "diagnostics", onClick: () => c.setTool("diagnostics"), children: "Diagnostiikka" })
      ] }),
      /* @__PURE__ */ p.jsx(yo, { s, game: c }),
      s.calibrating && /* @__PURE__ */ p.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
      s.feedback && !s.calibrating && /* @__PURE__ */ p.jsx("p", { className: `riff-feedback ${s.feedback.tone}`, role: "status", children: s.feedback.text }),
      s.tool === "tuner" ? /* @__PURE__ */ p.jsx(cp, { s, game: c }) : /* @__PURE__ */ p.jsx(ap, { s }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => c.startFromTools(), children: "Aloita harjoitus" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.closeTools(), children: "Takaisin" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.calibrate(), disabled: s.calibrating, children: "Mittaa taustakohina uudelleen" })
      ] })
    ] }),
    s.phase === "levels" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel", "data-testid": "levels", children: [
      /* @__PURE__ */ p.jsx("h2", { children: "Kotitreenit" }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Jokainen kotitreeni harjoittaa yhtä kieltä kolmella riffillä. Seuraava avautuu edellisen suorittamisesta." }),
      /* @__PURE__ */ p.jsx("ol", { className: "riff-levels", children: qe.map((I) => {
        const W = s.completedLevels.includes(I.number), J = s.unlockedLevels.includes(I.number), K = c.progress(s.input).level === I.number;
        return /* @__PURE__ */ p.jsxs("li", { className: W ? "done" : J ? "open" : "locked", children: [
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsxs("strong", { children: [
              I.name,
              " – ",
              I.title
            ] }),
            /* @__PURE__ */ p.jsx("span", { children: W ? "suoritettu" : K ? "kesken" : J ? "avattu" : "lukittu" })
          ] }),
          J && /* @__PURE__ */ p.jsx("button", { type: "button", className: K ? "primary" : "", onClick: () => c.chooseLevel(I.number, W && !K), children: K ? "Jatka" : W ? "Harjoittele uudelleen" : "Aloita" })
        ] }, I.number);
      }) }),
      /* @__PURE__ */ p.jsx("p", { className: "riff-help", children: "Muiden kielten kotitreenit tulevat myöhemmin." }),
      /* @__PURE__ */ p.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ p.jsx("button", { type: "button", onClick: L, children: "Takaisin aloitukseen" }) })
    ] }),
    s.phase === "level-complete" && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel riff-cleared", "data-testid": "level-complete", children: [
      /* @__PURE__ */ p.jsx("h2", { tabIndex: -1, ref: _, children: "Onneksi olkoon!" }),
      /* @__PURE__ */ p.jsxs("p", { className: "riff-cleared-big", children: [
        go(s.level.number),
        " suoritettu!"
      ] }),
      s.level.number < qe.length ? /* @__PURE__ */ p.jsxs("p", { children: [
        "Soitit kaikki kolme riffiä oikein. Olet valmis seuraavaan kotitreeniin: ",
        go(s.level.number + 1),
        "."
      ] }) : /* @__PURE__ */ p.jsx("p", { children: "Olet suorittanut kaikki nykyiset kotitreenit. Muiden kielten kotitreenit ovat tulossa." }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions", children: [
        s.level.number < qe.length && /* @__PURE__ */ p.jsxs("button", { type: "button", className: "primary", onClick: () => c.continueLevel(), children: [
          "Jatka: ",
          qe[s.level.number].name
        ] }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.repeatLevel(), children: "Harjoittele uudelleen" }),
        /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.openLevels(), children: "Kotitreenit" })
      ] }),
      /* @__PURE__ */ p.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ p.jsx("button", { type: "button", onClick: L, children: "Takaisin aloitukseen" }) })
    ] }),
    d && /* @__PURE__ */ p.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ p.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ p.jsx("p", { className: "riff-brand", children: "Riffikaiku (beta)" }),
        /* @__PURE__ */ p.jsx("h1", { id: "riff-title", ref: g, tabIndex: -1, "data-testid": "level-heading", children: s.tutorial ? `${qe[0].name} · Opastus` : `${s.level.name} · Riffi ${s.riffNumber}/${s.level.riffs.length}` }),
        /* @__PURE__ */ p.jsx("p", { className: "riff-name", children: s.tutorial ? "Kaksi säveltä" : s.riff.title })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-turn", children: [
        /* @__PURE__ */ p.jsx("p", { className: `riff-status ${s.phase === "listening" && !s.modelPlaying ? "turn" : s.phase === "success" ? "good" : ""}`, role: "status", "data-testid": "riff-status", children: q }),
        /* @__PURE__ */ p.jsx("p", { className: "riff-instruction", "data-testid": "instruction", children: s.level.instruction })
      ] }),
      /* @__PURE__ */ p.jsx(vp, { s }),
      /* @__PURE__ */ p.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
        "Ratkaistu ",
        s.index,
        "/",
        j,
        s.memory.some((I) => I !== null) ? " · muistivihjeet käytössä" : ""
      ] }),
      s.feedback && /* @__PURE__ */ p.jsx("p", { className: `riff-feedback ${s.feedback.tone}`, role: "status", "data-testid": "feedback", children: s.feedback.text }),
      s.input === "mic" && s.phase !== "paused" && /* @__PURE__ */ p.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee",
        ["ready", "success", "retry"].includes(s.phase) && !s.modelPlaying ? " (vapaa kokeilu, ei arvioida)" : "",
        ": ",
        /* @__PURE__ */ p.jsx("strong", { "data-testid": "heard", children: s.modelPlaying ? "tauolla mallin ajan" : jc(s) })
      ] }),
      s.hint && /* @__PURE__ */ p.jsxs("div", { className: "riff-hint", "data-testid": "hint", children: [
        /* @__PURE__ */ p.jsxs("p", { children: [
          /* @__PURE__ */ p.jsx("strong", { children: "Sävelet:" }),
          " ",
          s.riff.midi.map(Ye).join(" – ")
        ] }),
        /* @__PURE__ */ p.jsx("p", { children: s.riff.tip })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: `riff-board ${z.length < xo.length ? "has-focus" : ""} ${z.map((I) => `focus-s${I}`).join(" ")}`, "data-testid": "board", children: [
        z.length < xo.length && /* @__PURE__ */ p.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
          /* @__PURE__ */ p.jsx("span", { className: "swatch", "aria-hidden": "true" }),
          " Harjoituskieli: ",
          z.map((I) => `${wo[I]}-kieli`).join(" ja "),
          z.length === 1 ? ` (${gp(z[0])})` : ""
        ] }),
        /* @__PURE__ */ p.jsx(
          sp,
          {
            area: fp,
            marks: A,
            disabled: !P,
            onAnswer: N,
            caption: E ? P ? "Virtuaalikitara: kaikki kuusi kieltä, nauhat 0–5" : "Virtuaalikitara: odota mallin loppuun" : "Otelauta: soita oikealla kitaralla (mikrofoni kuulee vain sävelkorkeuden)"
          }
        )
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        s.phase === "paused" && /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => c.resume(), children: "Jatka" }),
        s.phase === "success" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => c.next(), children: s.tutorial ? `Aloita ${qe[0].name}` : "Seuraava riffi" }),
          !s.tutorial && /* @__PURE__ */ p.jsx("button", { type: "button", onClick: () => c.playAgain(), children: "Soita uudelleen" })
        ] }),
        s.phase === "retry" && /* @__PURE__ */ p.jsx("button", { type: "button", className: "primary", onClick: () => c.retry(), children: "Yritä uudelleen" }),
        s.phase !== "paused" && /* @__PURE__ */ p.jsx(
          "button",
          {
            type: "button",
            className: ["ready", "listening", "output-settling", "model-playing"].includes(s.phase) ? "primary" : "",
            onClick: () => c.listen(),
            "aria-pressed": s.modelPlaying,
            "data-testid": "listen",
            children: s.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi"
          }
        ),
        s.phase !== "paused" && /* @__PURE__ */ p.jsx("button", { type: "button", "aria-pressed": s.hint, onClick: () => c.toggleHint(), children: s.hint ? "Piilota vihje" : "Vihje" })
      ] }),
      /* @__PURE__ */ p.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ p.jsx("button", { type: "button", onClick: L, children: "Lopeta harjoitus" }) })
    ] })
  ] });
}
function gp(c) {
  return ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"][c];
}
const ko = "musiikin-kartta:riffikaiku:v1", kp = ["mic", "board"], Dc = "kotitreenit", Bc = () => ({
  version: 1,
  structure: Dc,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] }
}), oi = (c) => typeof c == "number" && Number.isFinite(c) && c >= 0, $c = (c) => c === "mic" || c === "board", _o = (c) => Number.isInteger(c) && qe.some((s) => s.number === c), wp = (c) => {
  const s = c;
  return !!s && typeof s == "object" && oi(s.done) && oi(s.solo) && oi(s.lastAt) && s.solo <= s.done && (s.passed === void 0 || oi(s.passed) && s.passed <= s.done && s.solo <= s.passed);
}, xp = (c) => {
  const s = c;
  return !!s && typeof s == "object" && typeof s.riff == "string" && $c(s.input) && typeof s.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((o) => oi(s[o])) && (s.passed === void 0 || typeof s.passed == "boolean") && (s.level === void 0 || Number.isInteger(s.level) && s.level > 0);
};
function Sp(c) {
  const s = Bc();
  if (!c) return s;
  let o;
  try {
    o = JSON.parse(c);
  } catch {
    return s;
  }
  const u = o;
  if (!u || u.version !== 1) return s;
  s.tutorialDone = u.tutorialDone === !0, s.fullBoard = u.fullBoard === !0, typeof u.device == "string" && (s.device = u.device.slice(0, 256)), $c(u.input) && (s.input = u.input);
  const f = u.structure !== Dc;
  for (const d of kp) {
    const k = u.stats?.[d];
    if (k && typeof k == "object")
      for (const [T, j] of Object.entries(k)) wp(j) && (s.stats[d][T] = { ...j });
    const g = u.run?.[d];
    if (f) {
      g && g.level === 1 && Array.isArray(g.passed) && (s.run[d] = { level: 1, passed: qe[0].riffs.map((T) => T.id).filter((T) => g.passed.includes(T)) });
      continue;
    }
    if (g && _o(g.level) && Array.isArray(g.passed)) {
      const T = qe.find((j) => j.number === g.level).riffs.map((j) => j.id);
      s.run[d] = { level: g.level, passed: T.filter((j) => g.passed.includes(j)) };
    }
    const _ = u.levels?.[d];
    Array.isArray(_) && (s.levels[d] = [...new Set(_.filter(_o))].sort((T, j) => T - j));
  }
  return Array.isArray(u.results) && (s.results = u.results.filter(xp).slice(-300).map((d) => f && !d.legacy ? { ...d, legacy: !0 } : d)), s;
}
class Ep {
  constructor(s, o) {
    this.storage = s, this.locks = o, this.data = Bc(), this.data = this.read().data;
  }
  storage;
  locks;
  data;
  warning = "";
  listeners = /* @__PURE__ */ new Set();
  getWarning = () => this.warning;
  subscribe = (s) => (this.listeners.add(s), () => {
    this.listeners.delete(s);
  });
  pendingWrites = 0;
  memoryOnly = !1;
  current() {
    if (!this.storage || this.memoryOnly) return null;
    try {
      return this.storage.getItem(ko);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(s = this.current()) {
    if (!this.storage || this.memoryOnly) return { data: this.data, fields: null };
    try {
      const o = s === null ? {} : JSON.parse(s);
      if (o && typeof o == "object" && (s === null || o.version === 1))
        return { data: Sp(s), fields: o };
    } catch {
    }
    return { data: this.data, fields: null };
  }
  change(s, o) {
    const u = this.pendingWrites ? null : this.read();
    u && (this.data = u.data);
    const f = s(this.data);
    if (f === void 0) return;
    if (!this.ordered || !this.storage || this.memoryOnly)
      return this.save(u?.fields ?? null, this.data), o?.(f), f;
    this.pendingWrites++;
    let d = f, k;
    return Gh(ko, () => this.current(), (j, E) => {
      const P = this.read(j), z = P.fields ? s(P.data) : void 0;
      if (z === void 0) {
        P.fields ? k = P.data : this.warnGame();
        return;
      }
      d = z;
      const L = this.save(P.fields, P.data, E);
      return L !== void 0 && (k = P.data), L;
    }, this.locks).catch(() => this.warnGame()).then(() => {
      this.pendingWrites--, !this.pendingWrites && !this.memoryOnly && k && (this.data = k), o?.(d);
    }), f;
  }
  get ordered() {
    return !!this.locks || typeof window < "u";
  }
  warnGame() {
    this.memoryOnly = !0, this.warning = "Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tulokset voivat kadota, kun suljet sivun.", this.listeners.forEach((s) => s());
  }
  save(s, o, u) {
    if (!s || !this.storage) {
      this.warnGame();
      return;
    }
    try {
      const f = JSON.stringify(Wh({ ...s, ...o }, u));
      return this.storage.setItem(ko, f), f;
    } catch {
      this.warnGame();
    }
  }
  changeSetting(s, o) {
    this.change((u) => {
      if (u[s] !== o)
        return u[s] = o, !0;
    });
  }
  setInput(s) {
    this.changeSetting("input", s);
  }
  setFullBoard(s) {
    this.changeSetting("fullBoard", s);
  }
  setDevice(s) {
    this.changeSetting("device", s);
  }
  /** Tasot, jotka voi valita tasovalikosta: läpäistyt, nykyinen ja seuraava läpäisemätön. */
  unlockedLevels(s) {
    const o = Math.max(this.data.run[s].level, ...this.data.levels[s].map((u) => u + 1));
    return qe.map((u) => u.number).filter((u) => u <= o);
  }
  finishTutorial() {
    this.change((s) => {
      if (!s.tutorialDone)
        return s.tutorialDone = !0, !0;
    });
  }
  run(s) {
    return this.data.run[s];
  }
  completedLevels(s) {
    return this.data.levels[s];
  }
  level(s) {
    return qe.find((o) => o.number === this.data.run[s].level);
  }
  /** Tasokierroksen seuraava läpäisemätön riffi, tai null kun kaikki kolme on läpäisty. */
  currentRiff(s) {
    const o = this.data.run[s];
    return this.level(s).riffs.find((u) => !o.passed.includes(u.id)) ?? null;
  }
  /** Aloittaa tason alusta (uusi kierros). Läpäistyt tasot säilyvät. */
  startLevel(s, o) {
    _o(o) && this.change((u) => (u.run[s] = { level: o, passed: [] }, !0));
  }
  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(s, o) {
    return this.change((u) => {
      if (s.riff === li.id)
        return u.tutorialDone = !0, { levelComplete: !1, firstPass: !1, firstStar: !1, newBest: !1 };
      const { input: f } = s, d = s.passed === !0, k = u.stats[f], g = k[s.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, _ = d && !s.hint, T = d && (g.passed ?? 0) === 0, j = _ && g.solo === 0, E = g.best !== void 0 && s.wrong < g.best, P = g.best === void 0 ? s.wrong : Math.min(g.best, s.wrong);
      k[s.riff] = {
        ...g,
        done: g.done + 1,
        passed: (g.passed ?? 0) + (d ? 1 : 0),
        solo: g.solo + (_ ? 1 : 0),
        lastAt: s.at,
        best: P
      }, u.results = [...u.results, { ...s, level: s.level ?? Mh(s.riff)?.number }].slice(-300);
      let z = !1;
      const L = u.run[f], N = qe.find((A) => A.number === L.level);
      return d && N.riffs.some((A) => A.id === s.riff) && !L.passed.includes(s.riff) && (L.passed = N.riffs.map((A) => A.id).filter((A) => A === s.riff || L.passed.includes(A)), L.passed.length === N.riffs.length && (z = !0, u.levels[f].includes(N.number) || (u.levels[f] = [...u.levels[f], N.number].sort((A, q) => A - q)))), { levelComplete: z, firstPass: T, firstStar: j, newBest: E };
    }, o);
  }
}
function _p() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
function Tp() {
  const [c] = Me.useState(() => new Ep(_p(), navigator.locks)), [s] = Me.useState(() => new Vh(new Th(), c)), o = Me.useSyncExternalStore(c.subscribe, c.getWarning);
  return Me.useEffect(() => () => {
    s.stop();
  }, [s]), /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    o && /* @__PURE__ */ p.jsx("p", { role: "status", className: "riff-help", children: o }),
    /* @__PURE__ */ p.jsx(yp, { game: s })
  ] });
}
window.addEventListener("pagehide", () => yh());
const Cc = document.getElementById("riffikaiku");
Cc && Kd.createRoot(Cc).render(/* @__PURE__ */ p.jsx(Me.StrictMode, { children: /* @__PURE__ */ p.jsx(Tp, {}) }));
//# sourceMappingURL=app.js.map
