function ch(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var xa = { exports: {} }, ci = {}, wa = { exports: {} }, Ee = {};
var wc;
function fh() {
  if (wc) return Ee;
  wc = 1;
  var o = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), l = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), m = /* @__PURE__ */ Symbol.for("react.context"), v = /* @__PURE__ */ Symbol.for("react.forward_ref"), x = /* @__PURE__ */ Symbol.for("react.suspense"), E = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), S = Symbol.iterator;
  function M(k) {
    return k === null || typeof k != "object" ? null : (k = S && k[S] || k["@@iterator"], typeof k == "function" ? k : null);
  }
  var L = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, O = Object.assign, T = {};
  function C(k, P, ue) {
    this.props = k, this.context = P, this.refs = T, this.updater = ue || L;
  }
  C.prototype.isReactComponent = {}, C.prototype.setState = function(k, P) {
    if (typeof k != "object" && typeof k != "function" && k != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, k, P, "setState");
  }, C.prototype.forceUpdate = function(k) {
    this.updater.enqueueForceUpdate(this, k, "forceUpdate");
  };
  function H() {
  }
  H.prototype = C.prototype;
  function G(k, P, ue) {
    this.props = k, this.context = P, this.refs = T, this.updater = ue || L;
  }
  var b = G.prototype = new H();
  b.constructor = G, O(b, C.prototype), b.isPureReactComponent = !0;
  var te = Array.isArray, ae = Object.prototype.hasOwnProperty, xe = { current: null }, oe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function V(k, P, ue) {
    var de, ge = {}, ye = null, Ne = null;
    if (P != null) for (de in P.ref !== void 0 && (Ne = P.ref), P.key !== void 0 && (ye = "" + P.key), P) ae.call(P, de) && !oe.hasOwnProperty(de) && (ge[de] = P[de]);
    var Se = arguments.length - 2;
    if (Se === 1) ge.children = ue;
    else if (1 < Se) {
      for (var Pe = Array(Se), z = 0; z < Se; z++) Pe[z] = arguments[z + 2];
      ge.children = Pe;
    }
    if (k && k.defaultProps) for (de in Se = k.defaultProps, Se) ge[de] === void 0 && (ge[de] = Se[de]);
    return { $$typeof: o, type: k, key: ye, ref: Ne, props: ge, _owner: xe.current };
  }
  function le(k, P) {
    return { $$typeof: o, type: k.type, key: P, ref: k.ref, props: k.props, _owner: k._owner };
  }
  function we(k) {
    return typeof k == "object" && k !== null && k.$$typeof === o;
  }
  function Me(k) {
    var P = { "=": "=0", ":": "=2" };
    return "$" + k.replace(/[=:]/g, function(ue) {
      return P[ue];
    });
  }
  var Be = /\/+/g;
  function $e(k, P) {
    return typeof k == "object" && k !== null && k.key != null ? Me("" + k.key) : P.toString(36);
  }
  function Ae(k, P, ue, de, ge) {
    var ye = typeof k;
    (ye === "undefined" || ye === "boolean") && (k = null);
    var Ne = !1;
    if (k === null) Ne = !0;
    else switch (ye) {
      case "string":
      case "number":
        Ne = !0;
        break;
      case "object":
        switch (k.$$typeof) {
          case o:
          case i:
            Ne = !0;
        }
    }
    if (Ne) return Ne = k, ge = ge(Ne), k = de === "" ? "." + $e(Ne, 0) : de, te(ge) ? (ue = "", k != null && (ue = k.replace(Be, "$&/") + "/"), Ae(ge, P, ue, "", function(z) {
      return z;
    })) : ge != null && (we(ge) && (ge = le(ge, ue + (!ge.key || Ne && Ne.key === ge.key ? "" : ("" + ge.key).replace(Be, "$&/") + "/") + k)), P.push(ge)), 1;
    if (Ne = 0, de = de === "" ? "." : de + ":", te(k)) for (var Se = 0; Se < k.length; Se++) {
      ye = k[Se];
      var Pe = de + $e(ye, Se);
      Ne += Ae(ye, P, ue, Pe, ge);
    }
    else if (Pe = M(k), typeof Pe == "function") for (k = Pe.call(k), Se = 0; !(ye = k.next()).done; ) ye = ye.value, Pe = de + $e(ye, Se++), Ne += Ae(ye, P, ue, Pe, ge);
    else if (ye === "object") throw P = String(k), Error("Objects are not valid as a React child (found: " + (P === "[object Object]" ? "object with keys {" + Object.keys(k).join(", ") + "}" : P) + "). If you meant to render a collection of children, use an array instead.");
    return Ne;
  }
  function We(k, P, ue) {
    if (k == null) return k;
    var de = [], ge = 0;
    return Ae(k, de, "", "", function(ye) {
      return P.call(ue, ye, ge++);
    }), de;
  }
  function Ve(k) {
    if (k._status === -1) {
      var P = k._result;
      P = P(), P.then(function(ue) {
        (k._status === 0 || k._status === -1) && (k._status = 1, k._result = ue);
      }, function(ue) {
        (k._status === 0 || k._status === -1) && (k._status = 2, k._result = ue);
      }), k._status === -1 && (k._status = 0, k._result = P);
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var Te = { current: null }, $ = { transition: null }, J = { ReactCurrentDispatcher: Te, ReactCurrentBatchConfig: $, ReactCurrentOwner: xe };
  function D() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ee.Children = { map: We, forEach: function(k, P, ue) {
    We(k, function() {
      P.apply(this, arguments);
    }, ue);
  }, count: function(k) {
    var P = 0;
    return We(k, function() {
      P++;
    }), P;
  }, toArray: function(k) {
    return We(k, function(P) {
      return P;
    }) || [];
  }, only: function(k) {
    if (!we(k)) throw Error("React.Children.only expected to receive a single React element child.");
    return k;
  } }, Ee.Component = C, Ee.Fragment = l, Ee.Profiler = d, Ee.PureComponent = G, Ee.StrictMode = u, Ee.Suspense = x, Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = J, Ee.act = D, Ee.cloneElement = function(k, P, ue) {
    if (k == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + k + ".");
    var de = O({}, k.props), ge = k.key, ye = k.ref, Ne = k._owner;
    if (P != null) {
      if (P.ref !== void 0 && (ye = P.ref, Ne = xe.current), P.key !== void 0 && (ge = "" + P.key), k.type && k.type.defaultProps) var Se = k.type.defaultProps;
      for (Pe in P) ae.call(P, Pe) && !oe.hasOwnProperty(Pe) && (de[Pe] = P[Pe] === void 0 && Se !== void 0 ? Se[Pe] : P[Pe]);
    }
    var Pe = arguments.length - 2;
    if (Pe === 1) de.children = ue;
    else if (1 < Pe) {
      Se = Array(Pe);
      for (var z = 0; z < Pe; z++) Se[z] = arguments[z + 2];
      de.children = Se;
    }
    return { $$typeof: o, type: k.type, key: ge, ref: ye, props: de, _owner: Ne };
  }, Ee.createContext = function(k) {
    return k = { $$typeof: m, _currentValue: k, _currentValue2: k, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, k.Provider = { $$typeof: h, _context: k }, k.Consumer = k;
  }, Ee.createElement = V, Ee.createFactory = function(k) {
    var P = V.bind(null, k);
    return P.type = k, P;
  }, Ee.createRef = function() {
    return { current: null };
  }, Ee.forwardRef = function(k) {
    return { $$typeof: v, render: k };
  }, Ee.isValidElement = we, Ee.lazy = function(k) {
    return { $$typeof: _, _payload: { _status: -1, _result: k }, _init: Ve };
  }, Ee.memo = function(k, P) {
    return { $$typeof: E, type: k, compare: P === void 0 ? null : P };
  }, Ee.startTransition = function(k) {
    var P = $.transition;
    $.transition = {};
    try {
      k();
    } finally {
      $.transition = P;
    }
  }, Ee.unstable_act = D, Ee.useCallback = function(k, P) {
    return Te.current.useCallback(k, P);
  }, Ee.useContext = function(k) {
    return Te.current.useContext(k);
  }, Ee.useDebugValue = function() {
  }, Ee.useDeferredValue = function(k) {
    return Te.current.useDeferredValue(k);
  }, Ee.useEffect = function(k, P) {
    return Te.current.useEffect(k, P);
  }, Ee.useId = function() {
    return Te.current.useId();
  }, Ee.useImperativeHandle = function(k, P, ue) {
    return Te.current.useImperativeHandle(k, P, ue);
  }, Ee.useInsertionEffect = function(k, P) {
    return Te.current.useInsertionEffect(k, P);
  }, Ee.useLayoutEffect = function(k, P) {
    return Te.current.useLayoutEffect(k, P);
  }, Ee.useMemo = function(k, P) {
    return Te.current.useMemo(k, P);
  }, Ee.useReducer = function(k, P, ue) {
    return Te.current.useReducer(k, P, ue);
  }, Ee.useRef = function(k) {
    return Te.current.useRef(k);
  }, Ee.useState = function(k) {
    return Te.current.useState(k);
  }, Ee.useSyncExternalStore = function(k, P, ue) {
    return Te.current.useSyncExternalStore(k, P, ue);
  }, Ee.useTransition = function() {
    return Te.current.useTransition();
  }, Ee.version = "18.3.1", Ee;
}
var Sc;
function Fa() {
  return Sc || (Sc = 1, wa.exports = fh()), wa.exports;
}
var jc;
function dh() {
  if (jc) return ci;
  jc = 1;
  var o = Fa(), i = /* @__PURE__ */ Symbol.for("react.element"), l = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, d = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function m(v, x, E) {
    var _, S = {}, M = null, L = null;
    E !== void 0 && (M = "" + E), x.key !== void 0 && (M = "" + x.key), x.ref !== void 0 && (L = x.ref);
    for (_ in x) u.call(x, _) && !h.hasOwnProperty(_) && (S[_] = x[_]);
    if (v && v.defaultProps) for (_ in x = v.defaultProps, x) S[_] === void 0 && (S[_] = x[_]);
    return { $$typeof: i, type: v, key: M, ref: L, props: S, _owner: d.current };
  }
  return ci.Fragment = l, ci.jsx = m, ci.jsxs = m, ci;
}
var Ec;
function hh() {
  return Ec || (Ec = 1, xa.exports = dh()), xa.exports;
}
var c = hh(), ie = Fa(), Ts = {}, Sa = { exports: {} }, Et = {}, ja = { exports: {} }, Ea = {};
var Nc;
function ph() {
  return Nc || (Nc = 1, (function(o) {
    function i($, J) {
      var D = $.length;
      $.push(J);
      e: for (; 0 < D; ) {
        var k = D - 1 >>> 1, P = $[k];
        if (0 < d(P, J)) $[k] = J, $[D] = P, D = k;
        else break e;
      }
    }
    function l($) {
      return $.length === 0 ? null : $[0];
    }
    function u($) {
      if ($.length === 0) return null;
      var J = $[0], D = $.pop();
      if (D !== J) {
        $[0] = D;
        e: for (var k = 0, P = $.length, ue = P >>> 1; k < ue; ) {
          var de = 2 * (k + 1) - 1, ge = $[de], ye = de + 1, Ne = $[ye];
          if (0 > d(ge, D)) ye < P && 0 > d(Ne, ge) ? ($[k] = Ne, $[ye] = D, k = ye) : ($[k] = ge, $[de] = D, k = de);
          else if (ye < P && 0 > d(Ne, D)) $[k] = Ne, $[ye] = D, k = ye;
          else break e;
        }
      }
      return J;
    }
    function d($, J) {
      var D = $.sortIndex - J.sortIndex;
      return D !== 0 ? D : $.id - J.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      o.unstable_now = function() {
        return h.now();
      };
    } else {
      var m = Date, v = m.now();
      o.unstable_now = function() {
        return m.now() - v;
      };
    }
    var x = [], E = [], _ = 1, S = null, M = 3, L = !1, O = !1, T = !1, C = typeof setTimeout == "function" ? setTimeout : null, H = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function b($) {
      for (var J = l(E); J !== null; ) {
        if (J.callback === null) u(E);
        else if (J.startTime <= $) u(E), J.sortIndex = J.expirationTime, i(x, J);
        else break;
        J = l(E);
      }
    }
    function te($) {
      if (T = !1, b($), !O) if (l(x) !== null) O = !0, Ve(ae);
      else {
        var J = l(E);
        J !== null && Te(te, J.startTime - $);
      }
    }
    function ae($, J) {
      O = !1, T && (T = !1, H(V), V = -1), L = !0;
      var D = M;
      try {
        for (b(J), S = l(x); S !== null && (!(S.expirationTime > J) || $ && !Me()); ) {
          var k = S.callback;
          if (typeof k == "function") {
            S.callback = null, M = S.priorityLevel;
            var P = k(S.expirationTime <= J);
            J = o.unstable_now(), typeof P == "function" ? S.callback = P : S === l(x) && u(x), b(J);
          } else u(x);
          S = l(x);
        }
        if (S !== null) var ue = !0;
        else {
          var de = l(E);
          de !== null && Te(te, de.startTime - J), ue = !1;
        }
        return ue;
      } finally {
        S = null, M = D, L = !1;
      }
    }
    var xe = !1, oe = null, V = -1, le = 5, we = -1;
    function Me() {
      return !(o.unstable_now() - we < le);
    }
    function Be() {
      if (oe !== null) {
        var $ = o.unstable_now();
        we = $;
        var J = !0;
        try {
          J = oe(!0, $);
        } finally {
          J ? $e() : (xe = !1, oe = null);
        }
      } else xe = !1;
    }
    var $e;
    if (typeof G == "function") $e = function() {
      G(Be);
    };
    else if (typeof MessageChannel < "u") {
      var Ae = new MessageChannel(), We = Ae.port2;
      Ae.port1.onmessage = Be, $e = function() {
        We.postMessage(null);
      };
    } else $e = function() {
      C(Be, 0);
    };
    function Ve($) {
      oe = $, xe || (xe = !0, $e());
    }
    function Te($, J) {
      V = C(function() {
        $(o.unstable_now());
      }, J);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function($) {
      $.callback = null;
    }, o.unstable_continueExecution = function() {
      O || L || (O = !0, Ve(ae));
    }, o.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : le = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return M;
    }, o.unstable_getFirstCallbackNode = function() {
      return l(x);
    }, o.unstable_next = function($) {
      switch (M) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = M;
      }
      var D = M;
      M = J;
      try {
        return $();
      } finally {
        M = D;
      }
    }, o.unstable_pauseExecution = function() {
    }, o.unstable_requestPaint = function() {
    }, o.unstable_runWithPriority = function($, J) {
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
      var D = M;
      M = $;
      try {
        return J();
      } finally {
        M = D;
      }
    }, o.unstable_scheduleCallback = function($, J, D) {
      var k = o.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? k + D : k) : D = k, $) {
        case 1:
          var P = -1;
          break;
        case 2:
          P = 250;
          break;
        case 5:
          P = 1073741823;
          break;
        case 4:
          P = 1e4;
          break;
        default:
          P = 5e3;
      }
      return P = D + P, $ = { id: _++, callback: J, priorityLevel: $, startTime: D, expirationTime: P, sortIndex: -1 }, D > k ? ($.sortIndex = D, i(E, $), l(x) === null && $ === l(E) && (T ? (H(V), V = -1) : T = !0, Te(te, D - k))) : ($.sortIndex = P, i(x, $), O || L || (O = !0, Ve(ae))), $;
    }, o.unstable_shouldYield = Me, o.unstable_wrapCallback = function($) {
      var J = M;
      return function() {
        var D = M;
        M = J;
        try {
          return $.apply(this, arguments);
        } finally {
          M = D;
        }
      };
    };
  })(Ea)), Ea;
}
var _c;
function mh() {
  return _c || (_c = 1, ja.exports = ph()), ja.exports;
}
var Tc;
function vh() {
  if (Tc) return Et;
  Tc = 1;
  var o = Fa(), i = mh();
  function l(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), d = {};
  function h(e, t) {
    m(e, t), m(e + "Capture", t);
  }
  function m(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var v = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), x = Object.prototype.hasOwnProperty, E = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, _ = {}, S = {};
  function M(e) {
    return x.call(S, e) ? !0 : x.call(_, e) ? !1 : E.test(e) ? S[e] = !0 : (_[e] = !0, !1);
  }
  function L(e, t, n, r) {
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
  function O(e, t, n, r) {
    if (t === null || typeof t > "u" || L(e, t, n, r)) return !0;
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
  function T(e, t, n, r, s, a, f) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = s, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = a, this.removeEmptyString = f;
  }
  var C = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    C[e] = new T(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    C[t] = new T(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    C[e] = new T(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    C[e] = new T(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    C[e] = new T(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    C[e] = new T(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    C[e] = new T(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    C[e] = new T(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    C[e] = new T(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var H = /[\-:]([a-z])/g;
  function G(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      H,
      G
    );
    C[t] = new T(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(H, G);
    C[t] = new T(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(H, G);
    C[t] = new T(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    C[e] = new T(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), C.xlinkHref = new T("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    C[e] = new T(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function b(e, t, n, r) {
    var s = C.hasOwnProperty(t) ? C[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (O(t, n, s, r) && (n = null), r || s === null ? M(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName, r = s.attributeNamespace, n === null ? e.removeAttribute(t) : (s = s.type, n = s === 3 || s === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var te = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ae = /* @__PURE__ */ Symbol.for("react.element"), xe = /* @__PURE__ */ Symbol.for("react.portal"), oe = /* @__PURE__ */ Symbol.for("react.fragment"), V = /* @__PURE__ */ Symbol.for("react.strict_mode"), le = /* @__PURE__ */ Symbol.for("react.profiler"), we = /* @__PURE__ */ Symbol.for("react.provider"), Me = /* @__PURE__ */ Symbol.for("react.context"), Be = /* @__PURE__ */ Symbol.for("react.forward_ref"), $e = /* @__PURE__ */ Symbol.for("react.suspense"), Ae = /* @__PURE__ */ Symbol.for("react.suspense_list"), We = /* @__PURE__ */ Symbol.for("react.memo"), Ve = /* @__PURE__ */ Symbol.for("react.lazy"), Te = /* @__PURE__ */ Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function J(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var D = Object.assign, k;
  function P(e) {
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
        } catch (N) {
          var r = N;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (N) {
          r = N;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (N) {
          r = N;
        }
        e();
      }
    } catch (N) {
      if (N && r && typeof N.stack == "string") {
        for (var s = N.stack.split(`
`), a = r.stack.split(`
`), f = s.length - 1, p = a.length - 1; 1 <= f && 0 <= p && s[f] !== a[p]; ) p--;
        for (; 1 <= f && 0 <= p; f--, p--) if (s[f] !== a[p]) {
          if (f !== 1 || p !== 1)
            do
              if (f--, p--, 0 > p || s[f] !== a[p]) {
                var g = `
` + s[f].replace(" at new ", " at ");
                return e.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", e.displayName)), g;
              }
            while (1 <= f && 0 <= p);
          break;
        }
      }
    } finally {
      ue = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? P(e) : "";
  }
  function ge(e) {
    switch (e.tag) {
      case 5:
        return P(e.type);
      case 16:
        return P("Lazy");
      case 13:
        return P("Suspense");
      case 19:
        return P("SuspenseList");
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
  function ye(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case oe:
        return "Fragment";
      case xe:
        return "Portal";
      case le:
        return "Profiler";
      case V:
        return "StrictMode";
      case $e:
        return "Suspense";
      case Ae:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Me:
        return (e.displayName || "Context") + ".Consumer";
      case we:
        return (e._context.displayName || "Context") + ".Provider";
      case Be:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case We:
        return t = e.displayName || null, t !== null ? t : ye(e.type) || "Memo";
      case Ve:
        t = e._payload, e = e._init;
        try {
          return ye(e(t));
        } catch {
        }
    }
    return null;
  }
  function Ne(e) {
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
        return ye(t);
      case 8:
        return t === V ? "StrictMode" : "Mode";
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
  function Se(e) {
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
  function Pe(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function z(e) {
    var t = Pe(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var s = n.get, a = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return s.call(this);
      }, set: function(f) {
        r = "" + f, a.call(this, f);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(f) {
        r = "" + f;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Z(e) {
    e._valueTracker || (e._valueTracker = z(e));
  }
  function B(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = Pe(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ee(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function fe(e, t) {
    var n = t.checked;
    return D({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function q(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = Se(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function se(e, t) {
    t = t.checked, t != null && b(e, "checked", t, !1);
  }
  function Y(e, t) {
    se(e, t);
    var n = Se(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? pe(e, t.type, n) : t.hasOwnProperty("defaultValue") && pe(e, t.type, Se(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function he(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function pe(e, t, n) {
    (t !== "number" || ee(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var je = Array.isArray;
  function Re(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < n.length; s++) t["$" + n[s]] = !0;
      for (n = 0; n < e.length; n++) s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Se(n), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === n) {
          e[s].selected = !0, r && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function _e(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(l(91));
    return D({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ue(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(l(92));
        if (je(n)) {
          if (1 < n.length) throw Error(l(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: Se(n) };
  }
  function rt(e, t) {
    var n = Se(t.value), r = Se(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Zt(e) {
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
  function Ie(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? vt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Ye, Ct = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, s) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, s);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Ye = Ye || document.createElement("div"), Ye.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Ye.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Kt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var en = {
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
  }, Oe = ["Webkit", "ms", "Moz", "O"];
  Object.keys(en).forEach(function(e) {
    Oe.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), en[t] = en[e];
    });
  });
  function Fe(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || en.hasOwnProperty(e) && en[e] ? ("" + t).trim() : t + "px";
  }
  function ve(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, s = Fe(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, s) : e[n] = s;
    }
  }
  var me = D({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function it(e, t) {
    if (t) {
      if (me[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(l(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(l(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(l(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(l(62));
    }
  }
  function ot(e, t) {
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
  var tn = null;
  function Pt(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ln = null, Gt = null, Qt = null;
  function Yn(e) {
    if (e = qr(e)) {
      if (typeof Ln != "function") throw Error(l(280));
      var t = e.stateNode;
      t && (t = Ui(t), Ln(e.stateNode, e.type, t));
    }
  }
  function za(e) {
    Gt ? Qt ? Qt.push(e) : Qt = [e] : Gt = e;
  }
  function Da() {
    if (Gt) {
      var e = Gt, t = Qt;
      if (Qt = Gt = null, Yn(e), t) for (e = 0; e < t.length; e++) Yn(t[e]);
    }
  }
  function Ba(e, t) {
    return e(t);
  }
  function Va() {
  }
  var $s = !1;
  function Ua(e, t, n) {
    if ($s) return e(t, n);
    $s = !0;
    try {
      return Ba(e, t, n);
    } finally {
      $s = !1, (Gt !== null || Qt !== null) && (Va(), Da());
    }
  }
  function Mr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Ui(n);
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
    if (n && typeof n != "function") throw Error(l(231, t, typeof n));
    return n;
  }
  var zs = !1;
  if (v) try {
    var Cr = {};
    Object.defineProperty(Cr, "passive", { get: function() {
      zs = !0;
    } }), window.addEventListener("test", Cr, Cr), window.removeEventListener("test", Cr, Cr);
  } catch {
    zs = !1;
  }
  function vf(e, t, n, r, s, a, f, p, g) {
    var N = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, N);
    } catch (A) {
      this.onError(A);
    }
  }
  var Pr = !1, xi = null, wi = !1, Ds = null, gf = { onError: function(e) {
    Pr = !0, xi = e;
  } };
  function yf(e, t, n, r, s, a, f, p, g) {
    Pr = !1, xi = null, vf.apply(gf, arguments);
  }
  function kf(e, t, n, r, s, a, f, p, g) {
    if (yf.apply(this, arguments), Pr) {
      if (Pr) {
        var N = xi;
        Pr = !1, xi = null;
      } else throw Error(l(198));
      wi || (wi = !0, Ds = N);
    }
  }
  function An(e) {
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
  function Ha(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Wa(e) {
    if (An(e) !== e) throw Error(l(188));
  }
  function xf(e) {
    var t = e.alternate;
    if (!t) {
      if (t = An(e), t === null) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var s = n.return;
      if (s === null) break;
      var a = s.alternate;
      if (a === null) {
        if (r = s.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (s.child === a.child) {
        for (a = s.child; a; ) {
          if (a === n) return Wa(s), e;
          if (a === r) return Wa(s), t;
          a = a.sibling;
        }
        throw Error(l(188));
      }
      if (n.return !== r.return) n = s, r = a;
      else {
        for (var f = !1, p = s.child; p; ) {
          if (p === n) {
            f = !0, n = s, r = a;
            break;
          }
          if (p === r) {
            f = !0, r = s, n = a;
            break;
          }
          p = p.sibling;
        }
        if (!f) {
          for (p = a.child; p; ) {
            if (p === n) {
              f = !0, n = a, r = s;
              break;
            }
            if (p === r) {
              f = !0, r = a, n = s;
              break;
            }
            p = p.sibling;
          }
          if (!f) throw Error(l(189));
        }
      }
      if (n.alternate !== r) throw Error(l(190));
    }
    if (n.tag !== 3) throw Error(l(188));
    return n.stateNode.current === n ? e : t;
  }
  function Ka(e) {
    return e = xf(e), e !== null ? Ga(e) : null;
  }
  function Ga(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ga(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Qa = i.unstable_scheduleCallback, ba = i.unstable_cancelCallback, wf = i.unstable_shouldYield, Sf = i.unstable_requestPaint, Je = i.unstable_now, jf = i.unstable_getCurrentPriorityLevel, Bs = i.unstable_ImmediatePriority, qa = i.unstable_UserBlockingPriority, Si = i.unstable_NormalPriority, Ef = i.unstable_LowPriority, Ya = i.unstable_IdlePriority, ji = null, bt = null;
  function Nf(e) {
    if (bt && typeof bt.onCommitFiberRoot == "function") try {
      bt.onCommitFiberRoot(ji, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var $t = Math.clz32 ? Math.clz32 : Mf, _f = Math.log, Tf = Math.LN2;
  function Mf(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (_f(e) / Tf | 0) | 0;
  }
  var Ei = 64, Ni = 4194304;
  function Rr(e) {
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
  function _i(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, s = e.suspendedLanes, a = e.pingedLanes, f = n & 268435455;
    if (f !== 0) {
      var p = f & ~s;
      p !== 0 ? r = Rr(p) : (a &= f, a !== 0 && (r = Rr(a)));
    } else f = n & ~s, f !== 0 ? r = Rr(f) : a !== 0 && (r = Rr(a));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & s) === 0 && (s = r & -r, a = t & -t, s >= a || s === 16 && (a & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - $t(t), s = 1 << n, r |= e[n], t &= ~s;
    return r;
  }
  function Cf(e, t) {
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
  function Pf(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, a = e.pendingLanes; 0 < a; ) {
      var f = 31 - $t(a), p = 1 << f, g = s[f];
      g === -1 ? ((p & n) === 0 || (p & r) !== 0) && (s[f] = Cf(p, t)) : g <= t && (e.expiredLanes |= p), a &= ~p;
    }
  }
  function Vs(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Xa() {
    var e = Ei;
    return Ei <<= 1, (Ei & 4194240) === 0 && (Ei = 64), e;
  }
  function Us(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Lr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - $t(t), e[t] = n;
  }
  function Rf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var s = 31 - $t(n), a = 1 << s;
      t[s] = 0, r[s] = -1, e[s] = -1, n &= ~a;
    }
  }
  function Hs(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - $t(n), s = 1 << r;
      s & t | e[r] & t && (e[r] |= t), n &= ~s;
    }
  }
  var ze = 0;
  function Ja(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Za, Ws, eo, to, no, Ks = !1, Ti = [], dn = null, hn = null, pn = null, Ar = /* @__PURE__ */ new Map(), Ir = /* @__PURE__ */ new Map(), mn = [], Lf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ro(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        dn = null;
        break;
      case "dragenter":
      case "dragleave":
        hn = null;
        break;
      case "mouseover":
      case "mouseout":
        pn = null;
        break;
      case "pointerover":
      case "pointerout":
        Ar.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ir.delete(t.pointerId);
    }
  }
  function Or(e, t, n, r, s, a) {
    return e === null || e.nativeEvent !== a ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: a, targetContainers: [s] }, t !== null && (t = qr(t), t !== null && Ws(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Af(e, t, n, r, s) {
    switch (t) {
      case "focusin":
        return dn = Or(dn, e, t, n, r, s), !0;
      case "dragenter":
        return hn = Or(hn, e, t, n, r, s), !0;
      case "mouseover":
        return pn = Or(pn, e, t, n, r, s), !0;
      case "pointerover":
        var a = s.pointerId;
        return Ar.set(a, Or(Ar.get(a) || null, e, t, n, r, s)), !0;
      case "gotpointercapture":
        return a = s.pointerId, Ir.set(a, Or(Ir.get(a) || null, e, t, n, r, s)), !0;
    }
    return !1;
  }
  function io(e) {
    var t = In(e.target);
    if (t !== null) {
      var n = An(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Ha(n), t !== null) {
            e.blockedOn = t, no(e.priority, function() {
              eo(n);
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
  function Mi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Qs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        tn = r, n.target.dispatchEvent(r), tn = null;
      } else return t = qr(n), t !== null && Ws(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function so(e, t, n) {
    Mi(e) && n.delete(t);
  }
  function If() {
    Ks = !1, dn !== null && Mi(dn) && (dn = null), hn !== null && Mi(hn) && (hn = null), pn !== null && Mi(pn) && (pn = null), Ar.forEach(so), Ir.forEach(so);
  }
  function Fr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ks || (Ks = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, If)));
  }
  function $r(e) {
    function t(s) {
      return Fr(s, e);
    }
    if (0 < Ti.length) {
      Fr(Ti[0], e);
      for (var n = 1; n < Ti.length; n++) {
        var r = Ti[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (dn !== null && Fr(dn, e), hn !== null && Fr(hn, e), pn !== null && Fr(pn, e), Ar.forEach(t), Ir.forEach(t), n = 0; n < mn.length; n++) r = mn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < mn.length && (n = mn[0], n.blockedOn === null); ) io(n), n.blockedOn === null && mn.shift();
  }
  var Xn = te.ReactCurrentBatchConfig, Ci = !0;
  function Of(e, t, n, r) {
    var s = ze, a = Xn.transition;
    Xn.transition = null;
    try {
      ze = 1, Gs(e, t, n, r);
    } finally {
      ze = s, Xn.transition = a;
    }
  }
  function Ff(e, t, n, r) {
    var s = ze, a = Xn.transition;
    Xn.transition = null;
    try {
      ze = 4, Gs(e, t, n, r);
    } finally {
      ze = s, Xn.transition = a;
    }
  }
  function Gs(e, t, n, r) {
    if (Ci) {
      var s = Qs(e, t, n, r);
      if (s === null) cl(e, t, r, Pi, n), ro(e, r);
      else if (Af(s, e, t, n, r)) r.stopPropagation();
      else if (ro(e, r), t & 4 && -1 < Lf.indexOf(e)) {
        for (; s !== null; ) {
          var a = qr(s);
          if (a !== null && Za(a), a = Qs(e, t, n, r), a === null && cl(e, t, r, Pi, n), a === s) break;
          s = a;
        }
        s !== null && r.stopPropagation();
      } else cl(e, t, r, null, n);
    }
  }
  var Pi = null;
  function Qs(e, t, n, r) {
    if (Pi = null, e = Pt(r), e = In(e), e !== null) if (t = An(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Ha(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Pi = e, null;
  }
  function lo(e) {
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
        switch (jf()) {
          case Bs:
            return 1;
          case qa:
            return 4;
          case Si:
          case Ef:
            return 16;
          case Ya:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var vn = null, bs = null, Ri = null;
  function ao() {
    if (Ri) return Ri;
    var e, t = bs, n = t.length, r, s = "value" in vn ? vn.value : vn.textContent, a = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++) ;
    var f = n - e;
    for (r = 1; r <= f && t[n - r] === s[a - r]; r++) ;
    return Ri = s.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Li(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ai() {
    return !0;
  }
  function oo() {
    return !1;
  }
  function Nt(e) {
    function t(n, r, s, a, f) {
      this._reactName = n, this._targetInst = s, this.type = r, this.nativeEvent = a, this.target = f, this.currentTarget = null;
      for (var p in e) e.hasOwnProperty(p) && (n = e[p], this[p] = n ? n(a) : a[p]);
      return this.isDefaultPrevented = (a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1) ? Ai : oo, this.isPropagationStopped = oo, this;
    }
    return D(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ai);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ai);
    }, persist: function() {
    }, isPersistent: Ai }), t;
  }
  var Jn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, qs = Nt(Jn), zr = D({}, Jn, { view: 0, detail: 0 }), $f = Nt(zr), Ys, Xs, Dr, Ii = D({}, zr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Zs, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Dr && (Dr && e.type === "mousemove" ? (Ys = e.screenX - Dr.screenX, Xs = e.screenY - Dr.screenY) : Xs = Ys = 0, Dr = e), Ys);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Xs;
  } }), uo = Nt(Ii), zf = D({}, Ii, { dataTransfer: 0 }), Df = Nt(zf), Bf = D({}, zr, { relatedTarget: 0 }), Js = Nt(Bf), Vf = D({}, Jn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Uf = Nt(Vf), Hf = D({}, Jn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Wf = Nt(Hf), Kf = D({}, Jn, { data: 0 }), co = Nt(Kf), Gf = {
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
  }, Qf = {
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
  }, bf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function qf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = bf[e]) ? !!t[e] : !1;
  }
  function Zs() {
    return qf;
  }
  var Yf = D({}, zr, { key: function(e) {
    if (e.key) {
      var t = Gf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Li(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Qf[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Zs, charCode: function(e) {
    return e.type === "keypress" ? Li(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Li(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Xf = Nt(Yf), Jf = D({}, Ii, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), fo = Nt(Jf), Zf = D({}, zr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Zs }), ed = Nt(Zf), td = D({}, Jn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), nd = Nt(td), rd = D({}, Ii, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), id = Nt(rd), sd = [9, 13, 27, 32], el = v && "CompositionEvent" in window, Br = null;
  v && "documentMode" in document && (Br = document.documentMode);
  var ld = v && "TextEvent" in window && !Br, ho = v && (!el || Br && 8 < Br && 11 >= Br), po = " ", mo = !1;
  function vo(e, t) {
    switch (e) {
      case "keyup":
        return sd.indexOf(t.keyCode) !== -1;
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
  function go(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Zn = !1;
  function ad(e, t) {
    switch (e) {
      case "compositionend":
        return go(t);
      case "keypress":
        return t.which !== 32 ? null : (mo = !0, po);
      case "textInput":
        return e = t.data, e === po && mo ? null : e;
      default:
        return null;
    }
  }
  function od(e, t) {
    if (Zn) return e === "compositionend" || !el && vo(e, t) ? (e = ao(), Ri = bs = vn = null, Zn = !1, e) : null;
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
        return ho && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ud = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function yo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ud[e.type] : t === "textarea";
  }
  function ko(e, t, n, r) {
    za(r), t = Di(t, "onChange"), 0 < t.length && (n = new qs("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Vr = null, Ur = null;
  function cd(e) {
    $o(e, 0);
  }
  function Oi(e) {
    var t = ir(e);
    if (B(t)) return e;
  }
  function fd(e, t) {
    if (e === "change") return t;
  }
  var xo = !1;
  if (v) {
    var tl;
    if (v) {
      var nl = "oninput" in document;
      if (!nl) {
        var wo = document.createElement("div");
        wo.setAttribute("oninput", "return;"), nl = typeof wo.oninput == "function";
      }
      tl = nl;
    } else tl = !1;
    xo = tl && (!document.documentMode || 9 < document.documentMode);
  }
  function So() {
    Vr && (Vr.detachEvent("onpropertychange", jo), Ur = Vr = null);
  }
  function jo(e) {
    if (e.propertyName === "value" && Oi(Ur)) {
      var t = [];
      ko(t, Ur, e, Pt(e)), Ua(cd, t);
    }
  }
  function dd(e, t, n) {
    e === "focusin" ? (So(), Vr = t, Ur = n, Vr.attachEvent("onpropertychange", jo)) : e === "focusout" && So();
  }
  function hd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Oi(Ur);
  }
  function pd(e, t) {
    if (e === "click") return Oi(t);
  }
  function md(e, t) {
    if (e === "input" || e === "change") return Oi(t);
  }
  function vd(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zt = typeof Object.is == "function" ? Object.is : vd;
  function Hr(e, t) {
    if (zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var s = n[r];
      if (!x.call(t, s) || !zt(e[s], t[s])) return !1;
    }
    return !0;
  }
  function Eo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function No(e, t) {
    var n = Eo(e);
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
      n = Eo(n);
    }
  }
  function _o(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _o(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function To() {
    for (var e = window, t = ee(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ee(e.document);
    }
    return t;
  }
  function rl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function gd(e) {
    var t = To(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && _o(n.ownerDocument.documentElement, n)) {
      if (r !== null && rl(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var s = n.textContent.length, a = Math.min(r.start, s);
          r = r.end === void 0 ? a : Math.min(r.end, s), !e.extend && a > r && (s = r, r = a, a = s), s = No(n, a);
          var f = No(
            n,
            r
          );
          s && f && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== f.node || e.focusOffset !== f.offset) && (t = t.createRange(), t.setStart(s.node, s.offset), e.removeAllRanges(), a > r ? (e.addRange(t), e.extend(f.node, f.offset)) : (t.setEnd(f.node, f.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var yd = v && "documentMode" in document && 11 >= document.documentMode, er = null, il = null, Wr = null, sl = !1;
  function Mo(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    sl || er == null || er !== ee(r) || (r = er, "selectionStart" in r && rl(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Wr && Hr(Wr, r) || (Wr = r, r = Di(il, "onSelect"), 0 < r.length && (t = new qs("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = er)));
  }
  function Fi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var tr = { animationend: Fi("Animation", "AnimationEnd"), animationiteration: Fi("Animation", "AnimationIteration"), animationstart: Fi("Animation", "AnimationStart"), transitionend: Fi("Transition", "TransitionEnd") }, ll = {}, Co = {};
  v && (Co = document.createElement("div").style, "AnimationEvent" in window || (delete tr.animationend.animation, delete tr.animationiteration.animation, delete tr.animationstart.animation), "TransitionEvent" in window || delete tr.transitionend.transition);
  function $i(e) {
    if (ll[e]) return ll[e];
    if (!tr[e]) return e;
    var t = tr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Co) return ll[e] = t[n];
    return e;
  }
  var Po = $i("animationend"), Ro = $i("animationiteration"), Lo = $i("animationstart"), Ao = $i("transitionend"), Io = /* @__PURE__ */ new Map(), Oo = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function gn(e, t) {
    Io.set(e, t), h(t, [e]);
  }
  for (var al = 0; al < Oo.length; al++) {
    var ol = Oo[al], kd = ol.toLowerCase(), xd = ol[0].toUpperCase() + ol.slice(1);
    gn(kd, "on" + xd);
  }
  gn(Po, "onAnimationEnd"), gn(Ro, "onAnimationIteration"), gn(Lo, "onAnimationStart"), gn("dblclick", "onDoubleClick"), gn("focusin", "onFocus"), gn("focusout", "onBlur"), gn(Ao, "onTransitionEnd"), m("onMouseEnter", ["mouseout", "mouseover"]), m("onMouseLeave", ["mouseout", "mouseover"]), m("onPointerEnter", ["pointerout", "pointerover"]), m("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Kr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), wd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Kr));
  function Fo(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, kf(r, t, void 0, e), e.currentTarget = null;
  }
  function $o(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], s = r.event;
      r = r.listeners;
      e: {
        var a = void 0;
        if (t) for (var f = r.length - 1; 0 <= f; f--) {
          var p = r[f], g = p.instance, N = p.currentTarget;
          if (p = p.listener, g !== a && s.isPropagationStopped()) break e;
          Fo(s, p, N), a = g;
        }
        else for (f = 0; f < r.length; f++) {
          if (p = r[f], g = p.instance, N = p.currentTarget, p = p.listener, g !== a && s.isPropagationStopped()) break e;
          Fo(s, p, N), a = g;
        }
      }
    }
    if (wi) throw e = Ds, wi = !1, Ds = null, e;
  }
  function Ke(e, t) {
    var n = t[vl];
    n === void 0 && (n = t[vl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (zo(t, e, 2, !1), n.add(r));
  }
  function ul(e, t, n) {
    var r = 0;
    t && (r |= 4), zo(n, e, r, t);
  }
  var zi = "_reactListening" + Math.random().toString(36).slice(2);
  function Gr(e) {
    if (!e[zi]) {
      e[zi] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (wd.has(n) || ul(n, !1, e), ul(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[zi] || (t[zi] = !0, ul("selectionchange", !1, t));
    }
  }
  function zo(e, t, n, r) {
    switch (lo(t)) {
      case 1:
        var s = Of;
        break;
      case 4:
        s = Ff;
        break;
      default:
        s = Gs;
    }
    n = s.bind(null, t, n, e), s = void 0, !zs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), r ? s !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: s }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, { passive: s }) : e.addEventListener(t, n, !1);
  }
  function cl(e, t, n, r, s) {
    var a = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var f = r.tag;
      if (f === 3 || f === 4) {
        var p = r.stateNode.containerInfo;
        if (p === s || p.nodeType === 8 && p.parentNode === s) break;
        if (f === 4) for (f = r.return; f !== null; ) {
          var g = f.tag;
          if ((g === 3 || g === 4) && (g = f.stateNode.containerInfo, g === s || g.nodeType === 8 && g.parentNode === s)) return;
          f = f.return;
        }
        for (; p !== null; ) {
          if (f = In(p), f === null) return;
          if (g = f.tag, g === 5 || g === 6) {
            r = a = f;
            continue e;
          }
          p = p.parentNode;
        }
      }
      r = r.return;
    }
    Ua(function() {
      var N = a, A = Pt(n), I = [];
      e: {
        var R = Io.get(e);
        if (R !== void 0) {
          var U = qs, K = e;
          switch (e) {
            case "keypress":
              if (Li(n) === 0) break e;
            case "keydown":
            case "keyup":
              U = Xf;
              break;
            case "focusin":
              K = "focus", U = Js;
              break;
            case "focusout":
              K = "blur", U = Js;
              break;
            case "beforeblur":
            case "afterblur":
              U = Js;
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
              U = uo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = Df;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = ed;
              break;
            case Po:
            case Ro:
            case Lo:
              U = Uf;
              break;
            case Ao:
              U = nd;
              break;
            case "scroll":
              U = $f;
              break;
            case "wheel":
              U = id;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = Wf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = fo;
          }
          var Q = (t & 4) !== 0, Ze = !Q && e === "scroll", w = Q ? R !== null ? R + "Capture" : null : R;
          Q = [];
          for (var y = N, j; y !== null; ) {
            j = y;
            var F = j.stateNode;
            if (j.tag === 5 && F !== null && (j = F, w !== null && (F = Mr(y, w), F != null && Q.push(Qr(y, F, j)))), Ze) break;
            y = y.return;
          }
          0 < Q.length && (R = new U(R, K, null, n, A), I.push({ event: R, listeners: Q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (R = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", R && n !== tn && (K = n.relatedTarget || n.fromElement) && (In(K) || K[nn])) break e;
          if ((U || R) && (R = A.window === A ? A : (R = A.ownerDocument) ? R.defaultView || R.parentWindow : window, U ? (K = n.relatedTarget || n.toElement, U = N, K = K ? In(K) : null, K !== null && (Ze = An(K), K !== Ze || K.tag !== 5 && K.tag !== 6) && (K = null)) : (U = null, K = N), U !== K)) {
            if (Q = uo, F = "onMouseLeave", w = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (Q = fo, F = "onPointerLeave", w = "onPointerEnter", y = "pointer"), Ze = U == null ? R : ir(U), j = K == null ? R : ir(K), R = new Q(F, y + "leave", U, n, A), R.target = Ze, R.relatedTarget = j, F = null, In(A) === N && (Q = new Q(w, y + "enter", K, n, A), Q.target = j, Q.relatedTarget = Ze, F = Q), Ze = F, U && K) t: {
              for (Q = U, w = K, y = 0, j = Q; j; j = nr(j)) y++;
              for (j = 0, F = w; F; F = nr(F)) j++;
              for (; 0 < y - j; ) Q = nr(Q), y--;
              for (; 0 < j - y; ) w = nr(w), j--;
              for (; y--; ) {
                if (Q === w || w !== null && Q === w.alternate) break t;
                Q = nr(Q), w = nr(w);
              }
              Q = null;
            }
            else Q = null;
            U !== null && Do(I, R, U, Q, !1), K !== null && Ze !== null && Do(I, Ze, K, Q, !0);
          }
        }
        e: {
          if (R = N ? ir(N) : window, U = R.nodeName && R.nodeName.toLowerCase(), U === "select" || U === "input" && R.type === "file") var X = fd;
          else if (yo(R)) if (xo) X = md;
          else {
            X = hd;
            var ne = dd;
          }
          else (U = R.nodeName) && U.toLowerCase() === "input" && (R.type === "checkbox" || R.type === "radio") && (X = pd);
          if (X && (X = X(e, N))) {
            ko(I, X, n, A);
            break e;
          }
          ne && ne(e, R, N), e === "focusout" && (ne = R._wrapperState) && ne.controlled && R.type === "number" && pe(R, "number", R.value);
        }
        switch (ne = N ? ir(N) : window, e) {
          case "focusin":
            (yo(ne) || ne.contentEditable === "true") && (er = ne, il = N, Wr = null);
            break;
          case "focusout":
            Wr = il = er = null;
            break;
          case "mousedown":
            sl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            sl = !1, Mo(I, n, A);
            break;
          case "selectionchange":
            if (yd) break;
          case "keydown":
          case "keyup":
            Mo(I, n, A);
        }
        var re;
        if (el) e: {
          switch (e) {
            case "compositionstart":
              var ce = "onCompositionStart";
              break e;
            case "compositionend":
              ce = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ce = "onCompositionUpdate";
              break e;
          }
          ce = void 0;
        }
        else Zn ? vo(e, n) && (ce = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ce = "onCompositionStart");
        ce && (ho && n.locale !== "ko" && (Zn || ce !== "onCompositionStart" ? ce === "onCompositionEnd" && Zn && (re = ao()) : (vn = A, bs = "value" in vn ? vn.value : vn.textContent, Zn = !0)), ne = Di(N, ce), 0 < ne.length && (ce = new co(ce, e, null, n, A), I.push({ event: ce, listeners: ne }), re ? ce.data = re : (re = go(n), re !== null && (ce.data = re)))), (re = ld ? ad(e, n) : od(e, n)) && (N = Di(N, "onBeforeInput"), 0 < N.length && (A = new co("onBeforeInput", "beforeinput", null, n, A), I.push({ event: A, listeners: N }), A.data = re));
      }
      $o(I, t);
    });
  }
  function Qr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Di(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var s = e, a = s.stateNode;
      s.tag === 5 && a !== null && (s = a, a = Mr(e, n), a != null && r.unshift(Qr(e, a, s)), a = Mr(e, t), a != null && r.push(Qr(e, a, s))), e = e.return;
    }
    return r;
  }
  function nr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Do(e, t, n, r, s) {
    for (var a = t._reactName, f = []; n !== null && n !== r; ) {
      var p = n, g = p.alternate, N = p.stateNode;
      if (g !== null && g === r) break;
      p.tag === 5 && N !== null && (p = N, s ? (g = Mr(n, a), g != null && f.unshift(Qr(n, g, p))) : s || (g = Mr(n, a), g != null && f.push(Qr(n, g, p)))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var Sd = /\r\n?/g, jd = /\u0000|\uFFFD/g;
  function Bo(e) {
    return (typeof e == "string" ? e : "" + e).replace(Sd, `
`).replace(jd, "");
  }
  function Bi(e, t, n) {
    if (t = Bo(t), Bo(e) !== t && n) throw Error(l(425));
  }
  function Vi() {
  }
  var fl = null, dl = null;
  function hl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var pl = typeof setTimeout == "function" ? setTimeout : void 0, Ed = typeof clearTimeout == "function" ? clearTimeout : void 0, Vo = typeof Promise == "function" ? Promise : void 0, Nd = typeof queueMicrotask == "function" ? queueMicrotask : typeof Vo < "u" ? function(e) {
    return Vo.resolve(null).then(e).catch(_d);
  } : pl;
  function _d(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ml(e, t) {
    var n = t, r = 0;
    do {
      var s = n.nextSibling;
      if (e.removeChild(n), s && s.nodeType === 8) if (n = s.data, n === "/$") {
        if (r === 0) {
          e.removeChild(s), $r(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = s;
    } while (n);
    $r(t);
  }
  function yn(e) {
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
  function Uo(e) {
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
  var rr = Math.random().toString(36).slice(2), qt = "__reactFiber$" + rr, br = "__reactProps$" + rr, nn = "__reactContainer$" + rr, vl = "__reactEvents$" + rr, Td = "__reactListeners$" + rr, Md = "__reactHandles$" + rr;
  function In(e) {
    var t = e[qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[nn] || n[qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Uo(e); e !== null; ) {
          if (n = e[qt]) return n;
          e = Uo(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function qr(e) {
    return e = e[qt] || e[nn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function ir(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(l(33));
  }
  function Ui(e) {
    return e[br] || null;
  }
  var gl = [], sr = -1;
  function kn(e) {
    return { current: e };
  }
  function Ge(e) {
    0 > sr || (e.current = gl[sr], gl[sr] = null, sr--);
  }
  function He(e, t) {
    sr++, gl[sr] = e.current, e.current = t;
  }
  var xn = {}, dt = kn(xn), kt = kn(!1), On = xn;
  function lr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return xn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var s = {}, a;
    for (a in n) s[a] = t[a];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = s), s;
  }
  function xt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Hi() {
    Ge(kt), Ge(dt);
  }
  function Ho(e, t, n) {
    if (dt.current !== xn) throw Error(l(168));
    He(dt, t), He(kt, n);
  }
  function Wo(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var s in r) if (!(s in t)) throw Error(l(108, Ne(e) || "Unknown", s));
    return D({}, n, r);
  }
  function Wi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || xn, On = dt.current, He(dt, e), He(kt, kt.current), !0;
  }
  function Ko(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(l(169));
    n ? (e = Wo(e, t, On), r.__reactInternalMemoizedMergedChildContext = e, Ge(kt), Ge(dt), He(dt, e)) : Ge(kt), He(kt, n);
  }
  var rn = null, Ki = !1, yl = !1;
  function Go(e) {
    rn === null ? rn = [e] : rn.push(e);
  }
  function Cd(e) {
    Ki = !0, Go(e);
  }
  function wn() {
    if (!yl && rn !== null) {
      yl = !0;
      var e = 0, t = ze;
      try {
        var n = rn;
        for (ze = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        rn = null, Ki = !1;
      } catch (s) {
        throw rn !== null && (rn = rn.slice(e + 1)), Qa(Bs, wn), s;
      } finally {
        ze = t, yl = !1;
      }
    }
    return null;
  }
  var ar = [], or = 0, Gi = null, Qi = 0, Rt = [], Lt = 0, Fn = null, sn = 1, ln = "";
  function $n(e, t) {
    ar[or++] = Qi, ar[or++] = Gi, Gi = e, Qi = t;
  }
  function Qo(e, t, n) {
    Rt[Lt++] = sn, Rt[Lt++] = ln, Rt[Lt++] = Fn, Fn = e;
    var r = sn;
    e = ln;
    var s = 32 - $t(r) - 1;
    r &= ~(1 << s), n += 1;
    var a = 32 - $t(t) + s;
    if (30 < a) {
      var f = s - s % 5;
      a = (r & (1 << f) - 1).toString(32), r >>= f, s -= f, sn = 1 << 32 - $t(t) + s | n << s | r, ln = a + e;
    } else sn = 1 << a | n << s | r, ln = e;
  }
  function kl(e) {
    e.return !== null && ($n(e, 1), Qo(e, 1, 0));
  }
  function xl(e) {
    for (; e === Gi; ) Gi = ar[--or], ar[or] = null, Qi = ar[--or], ar[or] = null;
    for (; e === Fn; ) Fn = Rt[--Lt], Rt[Lt] = null, ln = Rt[--Lt], Rt[Lt] = null, sn = Rt[--Lt], Rt[Lt] = null;
  }
  var _t = null, Tt = null, Qe = !1, Dt = null;
  function bo(e, t) {
    var n = Ft(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function qo(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, _t = e, Tt = yn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, _t = e, Tt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Fn !== null ? { id: sn, overflow: ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ft(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, _t = e, Tt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function wl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Sl(e) {
    if (Qe) {
      var t = Tt;
      if (t) {
        var n = t;
        if (!qo(e, t)) {
          if (wl(e)) throw Error(l(418));
          t = yn(n.nextSibling);
          var r = _t;
          t && qo(e, t) ? bo(r, n) : (e.flags = e.flags & -4097 | 2, Qe = !1, _t = e);
        }
      } else {
        if (wl(e)) throw Error(l(418));
        e.flags = e.flags & -4097 | 2, Qe = !1, _t = e;
      }
    }
  }
  function Yo(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    _t = e;
  }
  function bi(e) {
    if (e !== _t) return !1;
    if (!Qe) return Yo(e), Qe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !hl(e.type, e.memoizedProps)), t && (t = Tt)) {
      if (wl(e)) throw Xo(), Error(l(418));
      for (; t; ) bo(e, t), t = yn(t.nextSibling);
    }
    if (Yo(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Tt = yn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Tt = null;
      }
    } else Tt = _t ? yn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Xo() {
    for (var e = Tt; e; ) e = yn(e.nextSibling);
  }
  function ur() {
    Tt = _t = null, Qe = !1;
  }
  function jl(e) {
    Dt === null ? Dt = [e] : Dt.push(e);
  }
  var Pd = te.ReactCurrentBatchConfig;
  function Yr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(l(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(l(147, e));
        var s = r, a = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === a ? t.ref : (t = function(f) {
          var p = s.refs;
          f === null ? delete p[a] : p[a] = f;
        }, t._stringRef = a, t);
      }
      if (typeof e != "string") throw Error(l(284));
      if (!n._owner) throw Error(l(290, e));
    }
    return e;
  }
  function qi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(l(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Jo(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Zo(e) {
    function t(w, y) {
      if (e) {
        var j = w.deletions;
        j === null ? (w.deletions = [y], w.flags |= 16) : j.push(y);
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
      return w = Cn(w, y), w.index = 0, w.sibling = null, w;
    }
    function a(w, y, j) {
      return w.index = j, e ? (j = w.alternate, j !== null ? (j = j.index, j < y ? (w.flags |= 2, y) : j) : (w.flags |= 2, y)) : (w.flags |= 1048576, y);
    }
    function f(w) {
      return e && w.alternate === null && (w.flags |= 2), w;
    }
    function p(w, y, j, F) {
      return y === null || y.tag !== 6 ? (y = pa(j, w.mode, F), y.return = w, y) : (y = s(y, j), y.return = w, y);
    }
    function g(w, y, j, F) {
      var X = j.type;
      return X === oe ? A(w, y, j.props.children, F, j.key) : y !== null && (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Ve && Jo(X) === y.type) ? (F = s(y, j.props), F.ref = Yr(w, y, j), F.return = w, F) : (F = ks(j.type, j.key, j.props, null, w.mode, F), F.ref = Yr(w, y, j), F.return = w, F);
    }
    function N(w, y, j, F) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== j.containerInfo || y.stateNode.implementation !== j.implementation ? (y = ma(j, w.mode, F), y.return = w, y) : (y = s(y, j.children || []), y.return = w, y);
    }
    function A(w, y, j, F, X) {
      return y === null || y.tag !== 7 ? (y = Kn(j, w.mode, F, X), y.return = w, y) : (y = s(y, j), y.return = w, y);
    }
    function I(w, y, j) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return y = pa("" + y, w.mode, j), y.return = w, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case ae:
            return j = ks(y.type, y.key, y.props, null, w.mode, j), j.ref = Yr(w, null, y), j.return = w, j;
          case xe:
            return y = ma(y, w.mode, j), y.return = w, y;
          case Ve:
            var F = y._init;
            return I(w, F(y._payload), j);
        }
        if (je(y) || J(y)) return y = Kn(y, w.mode, j, null), y.return = w, y;
        qi(w, y);
      }
      return null;
    }
    function R(w, y, j, F) {
      var X = y !== null ? y.key : null;
      if (typeof j == "string" && j !== "" || typeof j == "number") return X !== null ? null : p(w, y, "" + j, F);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case ae:
            return j.key === X ? g(w, y, j, F) : null;
          case xe:
            return j.key === X ? N(w, y, j, F) : null;
          case Ve:
            return X = j._init, R(
              w,
              y,
              X(j._payload),
              F
            );
        }
        if (je(j) || J(j)) return X !== null ? null : A(w, y, j, F, null);
        qi(w, j);
      }
      return null;
    }
    function U(w, y, j, F, X) {
      if (typeof F == "string" && F !== "" || typeof F == "number") return w = w.get(j) || null, p(y, w, "" + F, X);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case ae:
            return w = w.get(F.key === null ? j : F.key) || null, g(y, w, F, X);
          case xe:
            return w = w.get(F.key === null ? j : F.key) || null, N(y, w, F, X);
          case Ve:
            var ne = F._init;
            return U(w, y, j, ne(F._payload), X);
        }
        if (je(F) || J(F)) return w = w.get(j) || null, A(y, w, F, X, null);
        qi(y, F);
      }
      return null;
    }
    function K(w, y, j, F) {
      for (var X = null, ne = null, re = y, ce = y = 0, at = null; re !== null && ce < j.length; ce++) {
        re.index > ce ? (at = re, re = null) : at = re.sibling;
        var Le = R(w, re, j[ce], F);
        if (Le === null) {
          re === null && (re = at);
          break;
        }
        e && re && Le.alternate === null && t(w, re), y = a(Le, y, ce), ne === null ? X = Le : ne.sibling = Le, ne = Le, re = at;
      }
      if (ce === j.length) return n(w, re), Qe && $n(w, ce), X;
      if (re === null) {
        for (; ce < j.length; ce++) re = I(w, j[ce], F), re !== null && (y = a(re, y, ce), ne === null ? X = re : ne.sibling = re, ne = re);
        return Qe && $n(w, ce), X;
      }
      for (re = r(w, re); ce < j.length; ce++) at = U(re, w, ce, j[ce], F), at !== null && (e && at.alternate !== null && re.delete(at.key === null ? ce : at.key), y = a(at, y, ce), ne === null ? X = at : ne.sibling = at, ne = at);
      return e && re.forEach(function(Pn) {
        return t(w, Pn);
      }), Qe && $n(w, ce), X;
    }
    function Q(w, y, j, F) {
      var X = J(j);
      if (typeof X != "function") throw Error(l(150));
      if (j = X.call(j), j == null) throw Error(l(151));
      for (var ne = X = null, re = y, ce = y = 0, at = null, Le = j.next(); re !== null && !Le.done; ce++, Le = j.next()) {
        re.index > ce ? (at = re, re = null) : at = re.sibling;
        var Pn = R(w, re, Le.value, F);
        if (Pn === null) {
          re === null && (re = at);
          break;
        }
        e && re && Pn.alternate === null && t(w, re), y = a(Pn, y, ce), ne === null ? X = Pn : ne.sibling = Pn, ne = Pn, re = at;
      }
      if (Le.done) return n(
        w,
        re
      ), Qe && $n(w, ce), X;
      if (re === null) {
        for (; !Le.done; ce++, Le = j.next()) Le = I(w, Le.value, F), Le !== null && (y = a(Le, y, ce), ne === null ? X = Le : ne.sibling = Le, ne = Le);
        return Qe && $n(w, ce), X;
      }
      for (re = r(w, re); !Le.done; ce++, Le = j.next()) Le = U(re, w, ce, Le.value, F), Le !== null && (e && Le.alternate !== null && re.delete(Le.key === null ? ce : Le.key), y = a(Le, y, ce), ne === null ? X = Le : ne.sibling = Le, ne = Le);
      return e && re.forEach(function(uh) {
        return t(w, uh);
      }), Qe && $n(w, ce), X;
    }
    function Ze(w, y, j, F) {
      if (typeof j == "object" && j !== null && j.type === oe && j.key === null && (j = j.props.children), typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case ae:
            e: {
              for (var X = j.key, ne = y; ne !== null; ) {
                if (ne.key === X) {
                  if (X = j.type, X === oe) {
                    if (ne.tag === 7) {
                      n(w, ne.sibling), y = s(ne, j.props.children), y.return = w, w = y;
                      break e;
                    }
                  } else if (ne.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Ve && Jo(X) === ne.type) {
                    n(w, ne.sibling), y = s(ne, j.props), y.ref = Yr(w, ne, j), y.return = w, w = y;
                    break e;
                  }
                  n(w, ne);
                  break;
                } else t(w, ne);
                ne = ne.sibling;
              }
              j.type === oe ? (y = Kn(j.props.children, w.mode, F, j.key), y.return = w, w = y) : (F = ks(j.type, j.key, j.props, null, w.mode, F), F.ref = Yr(w, y, j), F.return = w, w = F);
            }
            return f(w);
          case xe:
            e: {
              for (ne = j.key; y !== null; ) {
                if (y.key === ne) if (y.tag === 4 && y.stateNode.containerInfo === j.containerInfo && y.stateNode.implementation === j.implementation) {
                  n(w, y.sibling), y = s(y, j.children || []), y.return = w, w = y;
                  break e;
                } else {
                  n(w, y);
                  break;
                }
                else t(w, y);
                y = y.sibling;
              }
              y = ma(j, w.mode, F), y.return = w, w = y;
            }
            return f(w);
          case Ve:
            return ne = j._init, Ze(w, y, ne(j._payload), F);
        }
        if (je(j)) return K(w, y, j, F);
        if (J(j)) return Q(w, y, j, F);
        qi(w, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" ? (j = "" + j, y !== null && y.tag === 6 ? (n(w, y.sibling), y = s(y, j), y.return = w, w = y) : (n(w, y), y = pa(j, w.mode, F), y.return = w, w = y), f(w)) : n(w, y);
    }
    return Ze;
  }
  var cr = Zo(!0), eu = Zo(!1), Yi = kn(null), Xi = null, fr = null, El = null;
  function Nl() {
    El = fr = Xi = null;
  }
  function _l(e) {
    var t = Yi.current;
    Ge(Yi), e._currentValue = t;
  }
  function Tl(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function dr(e, t) {
    Xi = e, El = fr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (wt = !0), e.firstContext = null);
  }
  function At(e) {
    var t = e._currentValue;
    if (El !== e) if (e = { context: e, memoizedValue: t, next: null }, fr === null) {
      if (Xi === null) throw Error(l(308));
      fr = e, Xi.dependencies = { lanes: 0, firstContext: e };
    } else fr = fr.next = e;
    return t;
  }
  var zn = null;
  function Ml(e) {
    zn === null ? zn = [e] : zn.push(e);
  }
  function tu(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n, Ml(t)) : (n.next = s.next, s.next = n), t.interleaved = n, an(e, r);
  }
  function an(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Sn = !1;
  function Cl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function nu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function on(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function jn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Ce & 2) !== 0) {
      var s = r.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), r.pending = t, an(e, n);
    }
    return s = r.interleaved, s === null ? (t.next = t, Ml(r)) : (t.next = s.next, s.next = t), r.interleaved = t, an(e, n);
  }
  function Ji(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Hs(e, n);
    }
  }
  function ru(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var s = null, a = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          a === null ? s = a = f : a = a.next = f, n = n.next;
        } while (n !== null);
        a === null ? s = a = t : a = a.next = t;
      } else s = a = t;
      n = { baseState: r.baseState, firstBaseUpdate: s, lastBaseUpdate: a, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Zi(e, t, n, r) {
    var s = e.updateQueue;
    Sn = !1;
    var a = s.firstBaseUpdate, f = s.lastBaseUpdate, p = s.shared.pending;
    if (p !== null) {
      s.shared.pending = null;
      var g = p, N = g.next;
      g.next = null, f === null ? a = N : f.next = N, f = g;
      var A = e.alternate;
      A !== null && (A = A.updateQueue, p = A.lastBaseUpdate, p !== f && (p === null ? A.firstBaseUpdate = N : p.next = N, A.lastBaseUpdate = g));
    }
    if (a !== null) {
      var I = s.baseState;
      f = 0, A = N = g = null, p = a;
      do {
        var R = p.lane, U = p.eventTime;
        if ((r & R) === R) {
          A !== null && (A = A.next = {
            eventTime: U,
            lane: 0,
            tag: p.tag,
            payload: p.payload,
            callback: p.callback,
            next: null
          });
          e: {
            var K = e, Q = p;
            switch (R = t, U = n, Q.tag) {
              case 1:
                if (K = Q.payload, typeof K == "function") {
                  I = K.call(U, I, R);
                  break e;
                }
                I = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = Q.payload, R = typeof K == "function" ? K.call(U, I, R) : K, R == null) break e;
                I = D({}, I, R);
                break e;
              case 2:
                Sn = !0;
            }
          }
          p.callback !== null && p.lane !== 0 && (e.flags |= 64, R = s.effects, R === null ? s.effects = [p] : R.push(p));
        } else U = { eventTime: U, lane: R, tag: p.tag, payload: p.payload, callback: p.callback, next: null }, A === null ? (N = A = U, g = I) : A = A.next = U, f |= R;
        if (p = p.next, p === null) {
          if (p = s.shared.pending, p === null) break;
          R = p, p = R.next, R.next = null, s.lastBaseUpdate = R, s.shared.pending = null;
        }
      } while (!0);
      if (A === null && (g = I), s.baseState = g, s.firstBaseUpdate = N, s.lastBaseUpdate = A, t = s.shared.interleaved, t !== null) {
        s = t;
        do
          f |= s.lane, s = s.next;
        while (s !== t);
      } else a === null && (s.shared.lanes = 0);
      Vn |= f, e.lanes = f, e.memoizedState = I;
    }
  }
  function iu(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], s = r.callback;
      if (s !== null) {
        if (r.callback = null, r = n, typeof s != "function") throw Error(l(191, s));
        s.call(r);
      }
    }
  }
  var Xr = {}, Yt = kn(Xr), Jr = kn(Xr), Zr = kn(Xr);
  function Dn(e) {
    if (e === Xr) throw Error(l(174));
    return e;
  }
  function Pl(e, t) {
    switch (He(Zr, t), He(Jr, e), He(Yt, Xr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ie(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ie(t, e);
    }
    Ge(Yt), He(Yt, t);
  }
  function hr() {
    Ge(Yt), Ge(Jr), Ge(Zr);
  }
  function su(e) {
    Dn(Zr.current);
    var t = Dn(Yt.current), n = Ie(t, e.type);
    t !== n && (He(Jr, e), He(Yt, n));
  }
  function Rl(e) {
    Jr.current === e && (Ge(Yt), Ge(Jr));
  }
  var be = kn(0);
  function es(e) {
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
  var Ll = [];
  function Al() {
    for (var e = 0; e < Ll.length; e++) Ll[e]._workInProgressVersionPrimary = null;
    Ll.length = 0;
  }
  var ts = te.ReactCurrentDispatcher, Il = te.ReactCurrentBatchConfig, Bn = 0, qe = null, tt = null, st = null, ns = !1, ei = !1, ti = 0, Rd = 0;
  function ht() {
    throw Error(l(321));
  }
  function Ol(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!zt(e[n], t[n])) return !1;
    return !0;
  }
  function Fl(e, t, n, r, s, a) {
    if (Bn = a, qe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ts.current = e === null || e.memoizedState === null ? Od : Fd, e = n(r, s), ei) {
      a = 0;
      do {
        if (ei = !1, ti = 0, 25 <= a) throw Error(l(301));
        a += 1, st = tt = null, t.updateQueue = null, ts.current = $d, e = n(r, s);
      } while (ei);
    }
    if (ts.current = ss, t = tt !== null && tt.next !== null, Bn = 0, st = tt = qe = null, ns = !1, t) throw Error(l(300));
    return e;
  }
  function $l() {
    var e = ti !== 0;
    return ti = 0, e;
  }
  function Xt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return st === null ? qe.memoizedState = st = e : st = st.next = e, st;
  }
  function It() {
    if (tt === null) {
      var e = qe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = tt.next;
    var t = st === null ? qe.memoizedState : st.next;
    if (t !== null) st = t, tt = e;
    else {
      if (e === null) throw Error(l(310));
      tt = e, e = { memoizedState: tt.memoizedState, baseState: tt.baseState, baseQueue: tt.baseQueue, queue: tt.queue, next: null }, st === null ? qe.memoizedState = st = e : st = st.next = e;
    }
    return st;
  }
  function ni(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function zl(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = tt, s = r.baseQueue, a = n.pending;
    if (a !== null) {
      if (s !== null) {
        var f = s.next;
        s.next = a.next, a.next = f;
      }
      r.baseQueue = s = a, n.pending = null;
    }
    if (s !== null) {
      a = s.next, r = r.baseState;
      var p = f = null, g = null, N = a;
      do {
        var A = N.lane;
        if ((Bn & A) === A) g !== null && (g = g.next = { lane: 0, action: N.action, hasEagerState: N.hasEagerState, eagerState: N.eagerState, next: null }), r = N.hasEagerState ? N.eagerState : e(r, N.action);
        else {
          var I = {
            lane: A,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          };
          g === null ? (p = g = I, f = r) : g = g.next = I, qe.lanes |= A, Vn |= A;
        }
        N = N.next;
      } while (N !== null && N !== a);
      g === null ? f = r : g.next = p, zt(r, t.memoizedState) || (wt = !0), t.memoizedState = r, t.baseState = f, t.baseQueue = g, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      s = e;
      do
        a = s.lane, qe.lanes |= a, Vn |= a, s = s.next;
      while (s !== e);
    } else s === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Dl(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, s = n.pending, a = t.memoizedState;
    if (s !== null) {
      n.pending = null;
      var f = s = s.next;
      do
        a = e(a, f.action), f = f.next;
      while (f !== s);
      zt(a, t.memoizedState) || (wt = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
    }
    return [a, r];
  }
  function lu() {
  }
  function au(e, t) {
    var n = qe, r = It(), s = t(), a = !zt(r.memoizedState, s);
    if (a && (r.memoizedState = s, wt = !0), r = r.queue, Bl(cu.bind(null, n, r, e), [e]), r.getSnapshot !== t || a || st !== null && st.memoizedState.tag & 1) {
      if (n.flags |= 2048, ri(9, uu.bind(null, n, r, s, t), void 0, null), lt === null) throw Error(l(349));
      (Bn & 30) !== 0 || ou(n, t, s);
    }
    return s;
  }
  function ou(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function uu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, fu(t) && du(e);
  }
  function cu(e, t, n) {
    return n(function() {
      fu(t) && du(e);
    });
  }
  function fu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !zt(e, n);
    } catch {
      return !0;
    }
  }
  function du(e) {
    var t = an(e, 1);
    t !== null && Ht(t, e, 1, -1);
  }
  function hu(e) {
    var t = Xt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ni, lastRenderedState: e }, t.queue = e, e = e.dispatch = Id.bind(null, qe, e), [t.memoizedState, e];
  }
  function ri(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function pu() {
    return It().memoizedState;
  }
  function rs(e, t, n, r) {
    var s = Xt();
    qe.flags |= e, s.memoizedState = ri(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function is(e, t, n, r) {
    var s = It();
    r = r === void 0 ? null : r;
    var a = void 0;
    if (tt !== null) {
      var f = tt.memoizedState;
      if (a = f.destroy, r !== null && Ol(r, f.deps)) {
        s.memoizedState = ri(t, n, a, r);
        return;
      }
    }
    qe.flags |= e, s.memoizedState = ri(1 | t, n, a, r);
  }
  function mu(e, t) {
    return rs(8390656, 8, e, t);
  }
  function Bl(e, t) {
    return is(2048, 8, e, t);
  }
  function vu(e, t) {
    return is(4, 2, e, t);
  }
  function gu(e, t) {
    return is(4, 4, e, t);
  }
  function yu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function ku(e, t, n) {
    return n = n != null ? n.concat([e]) : null, is(4, 4, yu.bind(null, t, e), n);
  }
  function Vl() {
  }
  function xu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ol(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function wu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ol(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Su(e, t, n) {
    return (Bn & 21) === 0 ? (e.baseState && (e.baseState = !1, wt = !0), e.memoizedState = n) : (zt(n, t) || (n = Xa(), qe.lanes |= n, Vn |= n, e.baseState = !0), t);
  }
  function Ld(e, t) {
    var n = ze;
    ze = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Il.transition;
    Il.transition = {};
    try {
      e(!1), t();
    } finally {
      ze = n, Il.transition = r;
    }
  }
  function ju() {
    return It().memoizedState;
  }
  function Ad(e, t, n) {
    var r = Tn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Eu(e)) Nu(t, n);
    else if (n = tu(e, t, n, r), n !== null) {
      var s = yt();
      Ht(n, e, r, s), _u(n, t, r);
    }
  }
  function Id(e, t, n) {
    var r = Tn(e), s = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Eu(e)) Nu(t, s);
    else {
      var a = e.alternate;
      if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
        var f = t.lastRenderedState, p = a(f, n);
        if (s.hasEagerState = !0, s.eagerState = p, zt(p, f)) {
          var g = t.interleaved;
          g === null ? (s.next = s, Ml(t)) : (s.next = g.next, g.next = s), t.interleaved = s;
          return;
        }
      } catch {
      }
      n = tu(e, t, s, r), n !== null && (s = yt(), Ht(n, e, r, s), _u(n, t, r));
    }
  }
  function Eu(e) {
    var t = e.alternate;
    return e === qe || t !== null && t === qe;
  }
  function Nu(e, t) {
    ei = ns = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function _u(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Hs(e, n);
    }
  }
  var ss = { readContext: At, useCallback: ht, useContext: ht, useEffect: ht, useImperativeHandle: ht, useInsertionEffect: ht, useLayoutEffect: ht, useMemo: ht, useReducer: ht, useRef: ht, useState: ht, useDebugValue: ht, useDeferredValue: ht, useTransition: ht, useMutableSource: ht, useSyncExternalStore: ht, useId: ht, unstable_isNewReconciler: !1 }, Od = { readContext: At, useCallback: function(e, t) {
    return Xt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: At, useEffect: mu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, rs(
      4194308,
      4,
      yu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return rs(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return rs(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Xt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Xt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Ad.bind(null, qe, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Xt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: hu, useDebugValue: Vl, useDeferredValue: function(e) {
    return Xt().memoizedState = e;
  }, useTransition: function() {
    var e = hu(!1), t = e[0];
    return e = Ld.bind(null, e[1]), Xt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = qe, s = Xt();
    if (Qe) {
      if (n === void 0) throw Error(l(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(l(349));
      (Bn & 30) !== 0 || ou(r, t, n);
    }
    s.memoizedState = n;
    var a = { value: n, getSnapshot: t };
    return s.queue = a, mu(cu.bind(
      null,
      r,
      a,
      e
    ), [e]), r.flags |= 2048, ri(9, uu.bind(null, r, a, n, t), void 0, null), n;
  }, useId: function() {
    var e = Xt(), t = lt.identifierPrefix;
    if (Qe) {
      var n = ln, r = sn;
      n = (r & ~(1 << 32 - $t(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = ti++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Rd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Fd = {
    readContext: At,
    useCallback: xu,
    useContext: At,
    useEffect: Bl,
    useImperativeHandle: ku,
    useInsertionEffect: vu,
    useLayoutEffect: gu,
    useMemo: wu,
    useReducer: zl,
    useRef: pu,
    useState: function() {
      return zl(ni);
    },
    useDebugValue: Vl,
    useDeferredValue: function(e) {
      var t = It();
      return Su(t, tt.memoizedState, e);
    },
    useTransition: function() {
      var e = zl(ni)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: lu,
    useSyncExternalStore: au,
    useId: ju,
    unstable_isNewReconciler: !1
  }, $d = { readContext: At, useCallback: xu, useContext: At, useEffect: Bl, useImperativeHandle: ku, useInsertionEffect: vu, useLayoutEffect: gu, useMemo: wu, useReducer: Dl, useRef: pu, useState: function() {
    return Dl(ni);
  }, useDebugValue: Vl, useDeferredValue: function(e) {
    var t = It();
    return tt === null ? t.memoizedState = e : Su(t, tt.memoizedState, e);
  }, useTransition: function() {
    var e = Dl(ni)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: lu, useSyncExternalStore: au, useId: ju, unstable_isNewReconciler: !1 };
  function Bt(e, t) {
    if (e && e.defaultProps) {
      t = D({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ul(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ls = { isMounted: function(e) {
    return (e = e._reactInternals) ? An(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = yt(), s = Tn(e), a = on(r, s);
    a.payload = t, n != null && (a.callback = n), t = jn(e, a, s), t !== null && (Ht(t, e, s, r), Ji(t, e, s));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = yt(), s = Tn(e), a = on(r, s);
    a.tag = 1, a.payload = t, n != null && (a.callback = n), t = jn(e, a, s), t !== null && (Ht(t, e, s, r), Ji(t, e, s));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = yt(), r = Tn(e), s = on(n, r);
    s.tag = 2, t != null && (s.callback = t), t = jn(e, s, r), t !== null && (Ht(t, e, r, n), Ji(t, e, r));
  } };
  function Tu(e, t, n, r, s, a, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, f) : t.prototype && t.prototype.isPureReactComponent ? !Hr(n, r) || !Hr(s, a) : !0;
  }
  function Mu(e, t, n) {
    var r = !1, s = xn, a = t.contextType;
    return typeof a == "object" && a !== null ? a = At(a) : (s = xt(t) ? On : dt.current, r = t.contextTypes, a = (r = r != null) ? lr(e, s) : xn), t = new t(n, a), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ls, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = s, e.__reactInternalMemoizedMaskedChildContext = a), t;
  }
  function Cu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ls.enqueueReplaceState(t, t.state, null);
  }
  function Hl(e, t, n, r) {
    var s = e.stateNode;
    s.props = n, s.state = e.memoizedState, s.refs = {}, Cl(e);
    var a = t.contextType;
    typeof a == "object" && a !== null ? s.context = At(a) : (a = xt(t) ? On : dt.current, s.context = lr(e, a)), s.state = e.memoizedState, a = t.getDerivedStateFromProps, typeof a == "function" && (Ul(e, t, a, n), s.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), t !== s.state && ls.enqueueReplaceState(s, s.state, null), Zi(e, n, s, r), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function pr(e, t) {
    try {
      var n = "", r = t;
      do
        n += ge(r), r = r.return;
      while (r);
      var s = n;
    } catch (a) {
      s = `
Error generating stack: ` + a.message + `
` + a.stack;
    }
    return { value: e, source: t, stack: s, digest: null };
  }
  function Wl(e, t, n) {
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
  var zd = typeof WeakMap == "function" ? WeakMap : Map;
  function Pu(e, t, n) {
    n = on(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      hs || (hs = !0, la = r), Kl(e, t);
    }, n;
  }
  function Ru(e, t, n) {
    n = on(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var s = t.value;
      n.payload = function() {
        return r(s);
      }, n.callback = function() {
        Kl(e, t);
      };
    }
    var a = e.stateNode;
    return a !== null && typeof a.componentDidCatch == "function" && (n.callback = function() {
      Kl(e, t), typeof r != "function" && (Nn === null ? Nn = /* @__PURE__ */ new Set([this]) : Nn.add(this));
      var f = t.stack;
      this.componentDidCatch(t.value, { componentStack: f !== null ? f : "" });
    }), n;
  }
  function Lu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new zd();
      var s = /* @__PURE__ */ new Set();
      r.set(t, s);
    } else s = r.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), r.set(t, s));
    s.has(n) || (s.add(n), e = Jd.bind(null, e, t, n), t.then(e, e));
  }
  function Au(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Iu(e, t, n, r, s) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = on(-1, 1), t.tag = 2, jn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = s, e);
  }
  var Dd = te.ReactCurrentOwner, wt = !1;
  function gt(e, t, n, r) {
    t.child = e === null ? eu(t, null, n, r) : cr(t, e.child, n, r);
  }
  function Ou(e, t, n, r, s) {
    n = n.render;
    var a = t.ref;
    return dr(t, s), r = Fl(e, t, n, r, a, s), n = $l(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, un(e, t, s)) : (Qe && n && kl(t), t.flags |= 1, gt(e, t, r, s), t.child);
  }
  function Fu(e, t, n, r, s) {
    if (e === null) {
      var a = n.type;
      return typeof a == "function" && !ha(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = a, $u(e, t, a, r, s)) : (e = ks(n.type, null, r, t, t.mode, s), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (a = e.child, (e.lanes & s) === 0) {
      var f = a.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Hr, n(f, r) && e.ref === t.ref) return un(e, t, s);
    }
    return t.flags |= 1, e = Cn(a, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function $u(e, t, n, r, s) {
    if (e !== null) {
      var a = e.memoizedProps;
      if (Hr(a, r) && e.ref === t.ref) if (wt = !1, t.pendingProps = r = a, (e.lanes & s) !== 0) (e.flags & 131072) !== 0 && (wt = !0);
      else return t.lanes = e.lanes, un(e, t, s);
    }
    return Gl(e, t, n, r, s);
  }
  function zu(e, t, n) {
    var r = t.pendingProps, s = r.children, a = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, He(vr, Mt), Mt |= n;
    else {
      if ((n & 1073741824) === 0) return e = a !== null ? a.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, He(vr, Mt), Mt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = a !== null ? a.baseLanes : n, He(vr, Mt), Mt |= r;
    }
    else a !== null ? (r = a.baseLanes | n, t.memoizedState = null) : r = n, He(vr, Mt), Mt |= r;
    return gt(e, t, s, n), t.child;
  }
  function Du(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Gl(e, t, n, r, s) {
    var a = xt(n) ? On : dt.current;
    return a = lr(t, a), dr(t, s), n = Fl(e, t, n, r, a, s), r = $l(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, un(e, t, s)) : (Qe && r && kl(t), t.flags |= 1, gt(e, t, n, s), t.child);
  }
  function Bu(e, t, n, r, s) {
    if (xt(n)) {
      var a = !0;
      Wi(t);
    } else a = !1;
    if (dr(t, s), t.stateNode === null) os(e, t), Mu(t, n, r), Hl(t, n, r, s), r = !0;
    else if (e === null) {
      var f = t.stateNode, p = t.memoizedProps;
      f.props = p;
      var g = f.context, N = n.contextType;
      typeof N == "object" && N !== null ? N = At(N) : (N = xt(n) ? On : dt.current, N = lr(t, N));
      var A = n.getDerivedStateFromProps, I = typeof A == "function" || typeof f.getSnapshotBeforeUpdate == "function";
      I || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (p !== r || g !== N) && Cu(t, f, r, N), Sn = !1;
      var R = t.memoizedState;
      f.state = R, Zi(t, r, f, s), g = t.memoizedState, p !== r || R !== g || kt.current || Sn ? (typeof A == "function" && (Ul(t, n, A, r), g = t.memoizedState), (p = Sn || Tu(t, n, p, r, R, g, N)) ? (I || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = g), f.props = r, f.state = g, f.context = N, r = p) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      f = t.stateNode, nu(e, t), p = t.memoizedProps, N = t.type === t.elementType ? p : Bt(t.type, p), f.props = N, I = t.pendingProps, R = f.context, g = n.contextType, typeof g == "object" && g !== null ? g = At(g) : (g = xt(n) ? On : dt.current, g = lr(t, g));
      var U = n.getDerivedStateFromProps;
      (A = typeof U == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (p !== I || R !== g) && Cu(t, f, r, g), Sn = !1, R = t.memoizedState, f.state = R, Zi(t, r, f, s);
      var K = t.memoizedState;
      p !== I || R !== K || kt.current || Sn ? (typeof U == "function" && (Ul(t, n, U, r), K = t.memoizedState), (N = Sn || Tu(t, n, N, r, R, K, g) || !1) ? (A || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(r, K, g), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(r, K, g)), typeof f.componentDidUpdate == "function" && (t.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || p === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = K), f.props = r, f.state = K, f.context = g, r = N) : (typeof f.componentDidUpdate != "function" || p === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Ql(e, t, n, r, a, s);
  }
  function Ql(e, t, n, r, s, a) {
    Du(e, t);
    var f = (t.flags & 128) !== 0;
    if (!r && !f) return s && Ko(t, n, !1), un(e, t, a);
    r = t.stateNode, Dd.current = t;
    var p = f && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && f ? (t.child = cr(t, e.child, null, a), t.child = cr(t, null, p, a)) : gt(e, t, p, a), t.memoizedState = r.state, s && Ko(t, n, !0), t.child;
  }
  function Vu(e) {
    var t = e.stateNode;
    t.pendingContext ? Ho(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ho(e, t.context, !1), Pl(e, t.containerInfo);
  }
  function Uu(e, t, n, r, s) {
    return ur(), jl(s), t.flags |= 256, gt(e, t, n, r), t.child;
  }
  var bl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ql(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Hu(e, t, n) {
    var r = t.pendingProps, s = be.current, a = !1, f = (t.flags & 128) !== 0, p;
    if ((p = f) || (p = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0), p ? (a = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1), He(be, s & 1), e === null)
      return Sl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (f = r.children, e = r.fallback, a ? (r = t.mode, a = t.child, f = { mode: "hidden", children: f }, (r & 1) === 0 && a !== null ? (a.childLanes = 0, a.pendingProps = f) : a = xs(f, r, 0, null), e = Kn(e, r, n, null), a.return = t, e.return = t, a.sibling = e, t.child = a, t.child.memoizedState = ql(n), t.memoizedState = bl, e) : Yl(t, f));
    if (s = e.memoizedState, s !== null && (p = s.dehydrated, p !== null)) return Bd(e, t, f, r, p, s, n);
    if (a) {
      a = r.fallback, f = t.mode, s = e.child, p = s.sibling;
      var g = { mode: "hidden", children: r.children };
      return (f & 1) === 0 && t.child !== s ? (r = t.child, r.childLanes = 0, r.pendingProps = g, t.deletions = null) : (r = Cn(s, g), r.subtreeFlags = s.subtreeFlags & 14680064), p !== null ? a = Cn(p, a) : (a = Kn(a, f, n, null), a.flags |= 2), a.return = t, r.return = t, r.sibling = a, t.child = r, r = a, a = t.child, f = e.child.memoizedState, f = f === null ? ql(n) : { baseLanes: f.baseLanes | n, cachePool: null, transitions: f.transitions }, a.memoizedState = f, a.childLanes = e.childLanes & ~n, t.memoizedState = bl, r;
    }
    return a = e.child, e = a.sibling, r = Cn(a, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Yl(e, t) {
    return t = xs({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function as(e, t, n, r) {
    return r !== null && jl(r), cr(t, e.child, null, n), e = Yl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Bd(e, t, n, r, s, a, f) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Wl(Error(l(422))), as(e, t, f, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (a = r.fallback, s = t.mode, r = xs({ mode: "visible", children: r.children }, s, 0, null), a = Kn(a, s, f, null), a.flags |= 2, r.return = t, a.return = t, r.sibling = a, t.child = r, (t.mode & 1) !== 0 && cr(t, e.child, null, f), t.child.memoizedState = ql(f), t.memoizedState = bl, a);
    if ((t.mode & 1) === 0) return as(e, t, f, null);
    if (s.data === "$!") {
      if (r = s.nextSibling && s.nextSibling.dataset, r) var p = r.dgst;
      return r = p, a = Error(l(419)), r = Wl(a, r, void 0), as(e, t, f, r);
    }
    if (p = (f & e.childLanes) !== 0, wt || p) {
      if (r = lt, r !== null) {
        switch (f & -f) {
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
        s = (s & (r.suspendedLanes | f)) !== 0 ? 0 : s, s !== 0 && s !== a.retryLane && (a.retryLane = s, an(e, s), Ht(r, e, s, -1));
      }
      return da(), r = Wl(Error(l(421))), as(e, t, f, r);
    }
    return s.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Zd.bind(null, e), s._reactRetry = t, null) : (e = a.treeContext, Tt = yn(s.nextSibling), _t = t, Qe = !0, Dt = null, e !== null && (Rt[Lt++] = sn, Rt[Lt++] = ln, Rt[Lt++] = Fn, sn = e.id, ln = e.overflow, Fn = t), t = Yl(t, r.children), t.flags |= 4096, t);
  }
  function Wu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Tl(e.return, t, n);
  }
  function Xl(e, t, n, r, s) {
    var a = e.memoizedState;
    a === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: s } : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = n, a.tailMode = s);
  }
  function Ku(e, t, n) {
    var r = t.pendingProps, s = r.revealOrder, a = r.tail;
    if (gt(e, t, r.children, n), r = be.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Wu(e, n, t);
        else if (e.tag === 19) Wu(e, n, t);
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
    if (He(be, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (s) {
      case "forwards":
        for (n = t.child, s = null; n !== null; ) e = n.alternate, e !== null && es(e) === null && (s = n), n = n.sibling;
        n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), Xl(t, !1, s, n, a);
        break;
      case "backwards":
        for (n = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && es(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = n, n = s, s = e;
        }
        Xl(t, !0, n, null, a);
        break;
      case "together":
        Xl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function os(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function un(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Vn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(l(153));
    if (t.child !== null) {
      for (e = t.child, n = Cn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Cn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Vd(e, t, n) {
    switch (t.tag) {
      case 3:
        Vu(t), ur();
        break;
      case 5:
        su(t);
        break;
      case 1:
        xt(t.type) && Wi(t);
        break;
      case 4:
        Pl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, s = t.memoizedProps.value;
        He(Yi, r._currentValue), r._currentValue = s;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (He(be, be.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Hu(e, t, n) : (He(be, be.current & 1), e = un(e, t, n), e !== null ? e.sibling : null);
        He(be, be.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Ku(e, t, n);
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), He(be, be.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, zu(e, t, n);
    }
    return un(e, t, n);
  }
  var Gu, Jl, Qu, bu;
  Gu = function(e, t) {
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
  }, Qu = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
      e = t.stateNode, Dn(Yt.current);
      var a = null;
      switch (n) {
        case "input":
          s = fe(e, s), r = fe(e, r), a = [];
          break;
        case "select":
          s = D({}, s, { value: void 0 }), r = D({}, r, { value: void 0 }), a = [];
          break;
        case "textarea":
          s = _e(e, s), r = _e(e, r), a = [];
          break;
        default:
          typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Vi);
      }
      it(n, r);
      var f;
      n = null;
      for (N in s) if (!r.hasOwnProperty(N) && s.hasOwnProperty(N) && s[N] != null) if (N === "style") {
        var p = s[N];
        for (f in p) p.hasOwnProperty(f) && (n || (n = {}), n[f] = "");
      } else N !== "dangerouslySetInnerHTML" && N !== "children" && N !== "suppressContentEditableWarning" && N !== "suppressHydrationWarning" && N !== "autoFocus" && (d.hasOwnProperty(N) ? a || (a = []) : (a = a || []).push(N, null));
      for (N in r) {
        var g = r[N];
        if (p = s?.[N], r.hasOwnProperty(N) && g !== p && (g != null || p != null)) if (N === "style") if (p) {
          for (f in p) !p.hasOwnProperty(f) || g && g.hasOwnProperty(f) || (n || (n = {}), n[f] = "");
          for (f in g) g.hasOwnProperty(f) && p[f] !== g[f] && (n || (n = {}), n[f] = g[f]);
        } else n || (a || (a = []), a.push(
          N,
          n
        )), n = g;
        else N === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, p = p ? p.__html : void 0, g != null && p !== g && (a = a || []).push(N, g)) : N === "children" ? typeof g != "string" && typeof g != "number" || (a = a || []).push(N, "" + g) : N !== "suppressContentEditableWarning" && N !== "suppressHydrationWarning" && (d.hasOwnProperty(N) ? (g != null && N === "onScroll" && Ke("scroll", e), a || p === g || (a = [])) : (a = a || []).push(N, g));
      }
      n && (a = a || []).push("style", n);
      var N = a;
      (t.updateQueue = N) && (t.flags |= 4);
    }
  }, bu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function ii(e, t) {
    if (!Qe) switch (e.tailMode) {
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
  function pt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var s = e.child; s !== null; ) n |= s.lanes | s.childLanes, r |= s.subtreeFlags & 14680064, r |= s.flags & 14680064, s.return = e, s = s.sibling;
    else for (s = e.child; s !== null; ) n |= s.lanes | s.childLanes, r |= s.subtreeFlags, r |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Ud(e, t, n) {
    var r = t.pendingProps;
    switch (xl(t), t.tag) {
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
        return pt(t), null;
      case 1:
        return xt(t.type) && Hi(), pt(t), null;
      case 3:
        return r = t.stateNode, hr(), Ge(kt), Ge(dt), Al(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (bi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Dt !== null && (ua(Dt), Dt = null))), Jl(e, t), pt(t), null;
      case 5:
        Rl(t);
        var s = Dn(Zr.current);
        if (n = t.type, e !== null && t.stateNode != null) Qu(e, t, n, r, s), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(l(166));
            return pt(t), null;
          }
          if (e = Dn(Yt.current), bi(t)) {
            r = t.stateNode, n = t.type;
            var a = t.memoizedProps;
            switch (r[qt] = t, r[br] = a, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Ke("cancel", r), Ke("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ke("load", r);
                break;
              case "video":
              case "audio":
                for (s = 0; s < Kr.length; s++) Ke(Kr[s], r);
                break;
              case "source":
                Ke("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Ke(
                  "error",
                  r
                ), Ke("load", r);
                break;
              case "details":
                Ke("toggle", r);
                break;
              case "input":
                q(r, a), Ke("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!a.multiple }, Ke("invalid", r);
                break;
              case "textarea":
                Ue(r, a), Ke("invalid", r);
            }
            it(n, a), s = null;
            for (var f in a) if (a.hasOwnProperty(f)) {
              var p = a[f];
              f === "children" ? typeof p == "string" ? r.textContent !== p && (a.suppressHydrationWarning !== !0 && Bi(r.textContent, p, e), s = ["children", p]) : typeof p == "number" && r.textContent !== "" + p && (a.suppressHydrationWarning !== !0 && Bi(
                r.textContent,
                p,
                e
              ), s = ["children", "" + p]) : d.hasOwnProperty(f) && p != null && f === "onScroll" && Ke("scroll", r);
            }
            switch (n) {
              case "input":
                Z(r), he(r, a, !0);
                break;
              case "textarea":
                Z(r), Zt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof a.onClick == "function" && (r.onclick = Vi);
            }
            r = s, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            f = s.nodeType === 9 ? s : s.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = vt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = f.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = f.createElement(n, { is: r.is }) : (e = f.createElement(n), n === "select" && (f = e, r.multiple ? f.multiple = !0 : r.size && (f.size = r.size))) : e = f.createElementNS(e, n), e[qt] = t, e[br] = r, Gu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (f = ot(n, r), n) {
                case "dialog":
                  Ke("cancel", e), Ke("close", e), s = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ke("load", e), s = r;
                  break;
                case "video":
                case "audio":
                  for (s = 0; s < Kr.length; s++) Ke(Kr[s], e);
                  s = r;
                  break;
                case "source":
                  Ke("error", e), s = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Ke(
                    "error",
                    e
                  ), Ke("load", e), s = r;
                  break;
                case "details":
                  Ke("toggle", e), s = r;
                  break;
                case "input":
                  q(e, r), s = fe(e, r), Ke("invalid", e);
                  break;
                case "option":
                  s = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, s = D({}, r, { value: void 0 }), Ke("invalid", e);
                  break;
                case "textarea":
                  Ue(e, r), s = _e(e, r), Ke("invalid", e);
                  break;
                default:
                  s = r;
              }
              it(n, s), p = s;
              for (a in p) if (p.hasOwnProperty(a)) {
                var g = p[a];
                a === "style" ? ve(e, g) : a === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, g != null && Ct(e, g)) : a === "children" ? typeof g == "string" ? (n !== "textarea" || g !== "") && Kt(e, g) : typeof g == "number" && Kt(e, "" + g) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (d.hasOwnProperty(a) ? g != null && a === "onScroll" && Ke("scroll", e) : g != null && b(e, a, g, f));
              }
              switch (n) {
                case "input":
                  Z(e), he(e, r, !1);
                  break;
                case "textarea":
                  Z(e), Zt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + Se(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, a = r.value, a != null ? Re(e, !!r.multiple, a, !1) : r.defaultValue != null && Re(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof s.onClick == "function" && (e.onclick = Vi);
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
        return pt(t), null;
      case 6:
        if (e && t.stateNode != null) bu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(l(166));
          if (n = Dn(Zr.current), Dn(Yt.current), bi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[qt] = t, (a = r.nodeValue !== n) && (e = _t, e !== null)) switch (e.tag) {
              case 3:
                Bi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Bi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            a && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[qt] = t, t.stateNode = r;
        }
        return pt(t), null;
      case 13:
        if (Ge(be), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Qe && Tt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Xo(), ur(), t.flags |= 98560, a = !1;
          else if (a = bi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!a) throw Error(l(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(l(317));
              a[qt] = t;
            } else ur(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            pt(t), a = !1;
          } else Dt !== null && (ua(Dt), Dt = null), a = !0;
          if (!a) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (be.current & 1) !== 0 ? nt === 0 && (nt = 3) : da())), t.updateQueue !== null && (t.flags |= 4), pt(t), null);
      case 4:
        return hr(), Jl(e, t), e === null && Gr(t.stateNode.containerInfo), pt(t), null;
      case 10:
        return _l(t.type._context), pt(t), null;
      case 17:
        return xt(t.type) && Hi(), pt(t), null;
      case 19:
        if (Ge(be), a = t.memoizedState, a === null) return pt(t), null;
        if (r = (t.flags & 128) !== 0, f = a.rendering, f === null) if (r) ii(a, !1);
        else {
          if (nt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (f = es(e), f !== null) {
              for (t.flags |= 128, ii(a, !1), r = f.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) a = n, e = r, a.flags &= 14680066, f = a.alternate, f === null ? (a.childLanes = 0, a.lanes = e, a.child = null, a.subtreeFlags = 0, a.memoizedProps = null, a.memoizedState = null, a.updateQueue = null, a.dependencies = null, a.stateNode = null) : (a.childLanes = f.childLanes, a.lanes = f.lanes, a.child = f.child, a.subtreeFlags = 0, a.deletions = null, a.memoizedProps = f.memoizedProps, a.memoizedState = f.memoizedState, a.updateQueue = f.updateQueue, a.type = f.type, e = f.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return He(be, be.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          a.tail !== null && Je() > gr && (t.flags |= 128, r = !0, ii(a, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = es(f), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ii(a, !0), a.tail === null && a.tailMode === "hidden" && !f.alternate && !Qe) return pt(t), null;
          } else 2 * Je() - a.renderingStartTime > gr && n !== 1073741824 && (t.flags |= 128, r = !0, ii(a, !1), t.lanes = 4194304);
          a.isBackwards ? (f.sibling = t.child, t.child = f) : (n = a.last, n !== null ? n.sibling = f : t.child = f, a.last = f);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Je(), t.sibling = null, n = be.current, He(be, r ? n & 1 | 2 : n & 1), t) : (pt(t), null);
      case 22:
      case 23:
        return fa(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Mt & 1073741824) !== 0 && (pt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function Hd(e, t) {
    switch (xl(t), t.tag) {
      case 1:
        return xt(t.type) && Hi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return hr(), Ge(kt), Ge(dt), Al(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Rl(t), null;
      case 13:
        if (Ge(be), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(l(340));
          ur();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ge(be), null;
      case 4:
        return hr(), null;
      case 10:
        return _l(t.type._context), null;
      case 22:
      case 23:
        return fa(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var us = !1, mt = !1, Wd = typeof WeakSet == "function" ? WeakSet : Set, W = null;
  function mr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Xe(e, t, r);
    }
    else n.current = null;
  }
  function Zl(e, t, n) {
    try {
      n();
    } catch (r) {
      Xe(e, t, r);
    }
  }
  var qu = !1;
  function Kd(e, t) {
    if (fl = Ci, e = To(), rl(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var s = r.anchorOffset, a = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, a.nodeType;
          } catch {
            n = null;
            break e;
          }
          var f = 0, p = -1, g = -1, N = 0, A = 0, I = e, R = null;
          t: for (; ; ) {
            for (var U; I !== n || s !== 0 && I.nodeType !== 3 || (p = f + s), I !== a || r !== 0 && I.nodeType !== 3 || (g = f + r), I.nodeType === 3 && (f += I.nodeValue.length), (U = I.firstChild) !== null; )
              R = I, I = U;
            for (; ; ) {
              if (I === e) break t;
              if (R === n && ++N === s && (p = f), R === a && ++A === r && (g = f), (U = I.nextSibling) !== null) break;
              I = R, R = I.parentNode;
            }
            I = U;
          }
          n = p === -1 || g === -1 ? null : { start: p, end: g };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (dl = { focusedElem: e, selectionRange: n }, Ci = !1, W = t; W !== null; ) if (t = W, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, W = e;
    else for (; W !== null; ) {
      t = W;
      try {
        var K = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (K !== null) {
              var Q = K.memoizedProps, Ze = K.memoizedState, w = t.stateNode, y = w.getSnapshotBeforeUpdate(t.elementType === t.type ? Q : Bt(t.type, Q), Ze);
              w.__reactInternalSnapshotBeforeUpdate = y;
            }
            break;
          case 3:
            var j = t.stateNode.containerInfo;
            j.nodeType === 1 ? j.textContent = "" : j.nodeType === 9 && j.documentElement && j.removeChild(j.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(l(163));
        }
      } catch (F) {
        Xe(t, t.return, F);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, W = e;
        break;
      }
      W = t.return;
    }
    return K = qu, qu = !1, K;
  }
  function si(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var s = r = r.next;
      do {
        if ((s.tag & e) === e) {
          var a = s.destroy;
          s.destroy = void 0, a !== void 0 && Zl(t, n, a);
        }
        s = s.next;
      } while (s !== r);
    }
  }
  function cs(e, t) {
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
  function ea(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Yu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Yu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[qt], delete t[br], delete t[vl], delete t[Td], delete t[Md])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Xu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ju(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Xu(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ta(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Vi));
    else if (r !== 4 && (e = e.child, e !== null)) for (ta(e, t, n), e = e.sibling; e !== null; ) ta(e, t, n), e = e.sibling;
  }
  function na(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (na(e, t, n), e = e.sibling; e !== null; ) na(e, t, n), e = e.sibling;
  }
  var ut = null, Vt = !1;
  function En(e, t, n) {
    for (n = n.child; n !== null; ) Zu(e, t, n), n = n.sibling;
  }
  function Zu(e, t, n) {
    if (bt && typeof bt.onCommitFiberUnmount == "function") try {
      bt.onCommitFiberUnmount(ji, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        mt || mr(n, t);
      case 6:
        var r = ut, s = Vt;
        ut = null, En(e, t, n), ut = r, Vt = s, ut !== null && (Vt ? (e = ut, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ut.removeChild(n.stateNode));
        break;
      case 18:
        ut !== null && (Vt ? (e = ut, n = n.stateNode, e.nodeType === 8 ? ml(e.parentNode, n) : e.nodeType === 1 && ml(e, n), $r(e)) : ml(ut, n.stateNode));
        break;
      case 4:
        r = ut, s = Vt, ut = n.stateNode.containerInfo, Vt = !0, En(e, t, n), ut = r, Vt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!mt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          s = r = r.next;
          do {
            var a = s, f = a.destroy;
            a = a.tag, f !== void 0 && ((a & 2) !== 0 || (a & 4) !== 0) && Zl(n, t, f), s = s.next;
          } while (s !== r);
        }
        En(e, t, n);
        break;
      case 1:
        if (!mt && (mr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (p) {
          Xe(n, t, p);
        }
        En(e, t, n);
        break;
      case 21:
        En(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (mt = (r = mt) || n.memoizedState !== null, En(e, t, n), mt = r) : En(e, t, n);
        break;
      default:
        En(e, t, n);
    }
  }
  function ec(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Wd()), t.forEach(function(r) {
        var s = eh.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(s, s));
      });
    }
  }
  function Ut(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var s = n[r];
      try {
        var a = e, f = t, p = f;
        e: for (; p !== null; ) {
          switch (p.tag) {
            case 5:
              ut = p.stateNode, Vt = !1;
              break e;
            case 3:
              ut = p.stateNode.containerInfo, Vt = !0;
              break e;
            case 4:
              ut = p.stateNode.containerInfo, Vt = !0;
              break e;
          }
          p = p.return;
        }
        if (ut === null) throw Error(l(160));
        Zu(a, f, s), ut = null, Vt = !1;
        var g = s.alternate;
        g !== null && (g.return = null), s.return = null;
      } catch (N) {
        Xe(s, t, N);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) tc(t, e), t = t.sibling;
  }
  function tc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Ut(t, e), Jt(e), r & 4) {
          try {
            si(3, e, e.return), cs(3, e);
          } catch (Q) {
            Xe(e, e.return, Q);
          }
          try {
            si(5, e, e.return);
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        break;
      case 1:
        Ut(t, e), Jt(e), r & 512 && n !== null && mr(n, n.return);
        break;
      case 5:
        if (Ut(t, e), Jt(e), r & 512 && n !== null && mr(n, n.return), e.flags & 32) {
          var s = e.stateNode;
          try {
            Kt(s, "");
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        if (r & 4 && (s = e.stateNode, s != null)) {
          var a = e.memoizedProps, f = n !== null ? n.memoizedProps : a, p = e.type, g = e.updateQueue;
          if (e.updateQueue = null, g !== null) try {
            p === "input" && a.type === "radio" && a.name != null && se(s, a), ot(p, f);
            var N = ot(p, a);
            for (f = 0; f < g.length; f += 2) {
              var A = g[f], I = g[f + 1];
              A === "style" ? ve(s, I) : A === "dangerouslySetInnerHTML" ? Ct(s, I) : A === "children" ? Kt(s, I) : b(s, A, I, N);
            }
            switch (p) {
              case "input":
                Y(s, a);
                break;
              case "textarea":
                rt(s, a);
                break;
              case "select":
                var R = s._wrapperState.wasMultiple;
                s._wrapperState.wasMultiple = !!a.multiple;
                var U = a.value;
                U != null ? Re(s, !!a.multiple, U, !1) : R !== !!a.multiple && (a.defaultValue != null ? Re(
                  s,
                  !!a.multiple,
                  a.defaultValue,
                  !0
                ) : Re(s, !!a.multiple, a.multiple ? [] : "", !1));
            }
            s[br] = a;
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        break;
      case 6:
        if (Ut(t, e), Jt(e), r & 4) {
          if (e.stateNode === null) throw Error(l(162));
          s = e.stateNode, a = e.memoizedProps;
          try {
            s.nodeValue = a;
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (Ut(t, e), Jt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          $r(t.containerInfo);
        } catch (Q) {
          Xe(e, e.return, Q);
        }
        break;
      case 4:
        Ut(t, e), Jt(e);
        break;
      case 13:
        Ut(t, e), Jt(e), s = e.child, s.flags & 8192 && (a = s.memoizedState !== null, s.stateNode.isHidden = a, !a || s.alternate !== null && s.alternate.memoizedState !== null || (sa = Je())), r & 4 && ec(e);
        break;
      case 22:
        if (A = n !== null && n.memoizedState !== null, e.mode & 1 ? (mt = (N = mt) || A, Ut(t, e), mt = N) : Ut(t, e), Jt(e), r & 8192) {
          if (N = e.memoizedState !== null, (e.stateNode.isHidden = N) && !A && (e.mode & 1) !== 0) for (W = e, A = e.child; A !== null; ) {
            for (I = W = A; W !== null; ) {
              switch (R = W, U = R.child, R.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  si(4, R, R.return);
                  break;
                case 1:
                  mr(R, R.return);
                  var K = R.stateNode;
                  if (typeof K.componentWillUnmount == "function") {
                    r = R, n = R.return;
                    try {
                      t = r, K.props = t.memoizedProps, K.state = t.memoizedState, K.componentWillUnmount();
                    } catch (Q) {
                      Xe(r, n, Q);
                    }
                  }
                  break;
                case 5:
                  mr(R, R.return);
                  break;
                case 22:
                  if (R.memoizedState !== null) {
                    ic(I);
                    continue;
                  }
              }
              U !== null ? (U.return = R, W = U) : ic(I);
            }
            A = A.sibling;
          }
          e: for (A = null, I = e; ; ) {
            if (I.tag === 5) {
              if (A === null) {
                A = I;
                try {
                  s = I.stateNode, N ? (a = s.style, typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none") : (p = I.stateNode, g = I.memoizedProps.style, f = g != null && g.hasOwnProperty("display") ? g.display : null, p.style.display = Fe("display", f));
                } catch (Q) {
                  Xe(e, e.return, Q);
                }
              }
            } else if (I.tag === 6) {
              if (A === null) try {
                I.stateNode.nodeValue = N ? "" : I.memoizedProps;
              } catch (Q) {
                Xe(e, e.return, Q);
              }
            } else if ((I.tag !== 22 && I.tag !== 23 || I.memoizedState === null || I === e) && I.child !== null) {
              I.child.return = I, I = I.child;
              continue;
            }
            if (I === e) break e;
            for (; I.sibling === null; ) {
              if (I.return === null || I.return === e) break e;
              A === I && (A = null), I = I.return;
            }
            A === I && (A = null), I.sibling.return = I.return, I = I.sibling;
          }
        }
        break;
      case 19:
        Ut(t, e), Jt(e), r & 4 && ec(e);
        break;
      case 21:
        break;
      default:
        Ut(
          t,
          e
        ), Jt(e);
    }
  }
  function Jt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Xu(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(l(160));
        }
        switch (r.tag) {
          case 5:
            var s = r.stateNode;
            r.flags & 32 && (Kt(s, ""), r.flags &= -33);
            var a = Ju(e);
            na(e, a, s);
            break;
          case 3:
          case 4:
            var f = r.stateNode.containerInfo, p = Ju(e);
            ta(e, p, f);
            break;
          default:
            throw Error(l(161));
        }
      } catch (g) {
        Xe(e, e.return, g);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Gd(e, t, n) {
    W = e, nc(e);
  }
  function nc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; W !== null; ) {
      var s = W, a = s.child;
      if (s.tag === 22 && r) {
        var f = s.memoizedState !== null || us;
        if (!f) {
          var p = s.alternate, g = p !== null && p.memoizedState !== null || mt;
          p = us;
          var N = mt;
          if (us = f, (mt = g) && !N) for (W = s; W !== null; ) f = W, g = f.child, f.tag === 22 && f.memoizedState !== null ? sc(s) : g !== null ? (g.return = f, W = g) : sc(s);
          for (; a !== null; ) W = a, nc(a), a = a.sibling;
          W = s, us = p, mt = N;
        }
        rc(e);
      } else (s.subtreeFlags & 8772) !== 0 && a !== null ? (a.return = s, W = a) : rc(e);
    }
  }
  function rc(e) {
    for (; W !== null; ) {
      var t = W;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              mt || cs(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !mt) if (n === null) r.componentDidMount();
              else {
                var s = t.elementType === t.type ? n.memoizedProps : Bt(t.type, n.memoizedProps);
                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var a = t.updateQueue;
              a !== null && iu(t, a, r);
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
                iu(t, f, n);
              }
              break;
            case 5:
              var p = t.stateNode;
              if (n === null && t.flags & 4) {
                n = p;
                var g = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    g.autoFocus && n.focus();
                    break;
                  case "img":
                    g.src && (n.src = g.src);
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
                var N = t.alternate;
                if (N !== null) {
                  var A = N.memoizedState;
                  if (A !== null) {
                    var I = A.dehydrated;
                    I !== null && $r(I);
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
          mt || t.flags & 512 && ea(t);
        } catch (R) {
          Xe(t, t.return, R);
        }
      }
      if (t === e) {
        W = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, W = n;
        break;
      }
      W = t.return;
    }
  }
  function ic(e) {
    for (; W !== null; ) {
      var t = W;
      if (t === e) {
        W = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, W = n;
        break;
      }
      W = t.return;
    }
  }
  function sc(e) {
    for (; W !== null; ) {
      var t = W;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              cs(4, t);
            } catch (g) {
              Xe(t, n, g);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var s = t.return;
              try {
                r.componentDidMount();
              } catch (g) {
                Xe(t, s, g);
              }
            }
            var a = t.return;
            try {
              ea(t);
            } catch (g) {
              Xe(t, a, g);
            }
            break;
          case 5:
            var f = t.return;
            try {
              ea(t);
            } catch (g) {
              Xe(t, f, g);
            }
        }
      } catch (g) {
        Xe(t, t.return, g);
      }
      if (t === e) {
        W = null;
        break;
      }
      var p = t.sibling;
      if (p !== null) {
        p.return = t.return, W = p;
        break;
      }
      W = t.return;
    }
  }
  var Qd = Math.ceil, fs = te.ReactCurrentDispatcher, ra = te.ReactCurrentOwner, Ot = te.ReactCurrentBatchConfig, Ce = 0, lt = null, et = null, ct = 0, Mt = 0, vr = kn(0), nt = 0, li = null, Vn = 0, ds = 0, ia = 0, ai = null, St = null, sa = 0, gr = 1 / 0, cn = null, hs = !1, la = null, Nn = null, ps = !1, _n = null, ms = 0, oi = 0, aa = null, vs = -1, gs = 0;
  function yt() {
    return (Ce & 6) !== 0 ? Je() : vs !== -1 ? vs : vs = Je();
  }
  function Tn(e) {
    return (e.mode & 1) === 0 ? 1 : (Ce & 2) !== 0 && ct !== 0 ? ct & -ct : Pd.transition !== null ? (gs === 0 && (gs = Xa()), gs) : (e = ze, e !== 0 || (e = window.event, e = e === void 0 ? 16 : lo(e.type)), e);
  }
  function Ht(e, t, n, r) {
    if (50 < oi) throw oi = 0, aa = null, Error(l(185));
    Lr(e, n, r), ((Ce & 2) === 0 || e !== lt) && (e === lt && ((Ce & 2) === 0 && (ds |= n), nt === 4 && Mn(e, ct)), jt(e, r), n === 1 && Ce === 0 && (t.mode & 1) === 0 && (gr = Je() + 500, Ki && wn()));
  }
  function jt(e, t) {
    var n = e.callbackNode;
    Pf(e, t);
    var r = _i(e, e === lt ? ct : 0);
    if (r === 0) n !== null && ba(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && ba(n), t === 1) e.tag === 0 ? Cd(ac.bind(null, e)) : Go(ac.bind(null, e)), Nd(function() {
        (Ce & 6) === 0 && wn();
      }), n = null;
      else {
        switch (Ja(r)) {
          case 1:
            n = Bs;
            break;
          case 4:
            n = qa;
            break;
          case 16:
            n = Si;
            break;
          case 536870912:
            n = Ya;
            break;
          default:
            n = Si;
        }
        n = mc(n, lc.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function lc(e, t) {
    if (vs = -1, gs = 0, (Ce & 6) !== 0) throw Error(l(327));
    var n = e.callbackNode;
    if (yr() && e.callbackNode !== n) return null;
    var r = _i(e, e === lt ? ct : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ys(e, r);
    else {
      t = r;
      var s = Ce;
      Ce |= 2;
      var a = uc();
      (lt !== e || ct !== t) && (cn = null, gr = Je() + 500, Hn(e, t));
      do
        try {
          Yd();
          break;
        } catch (p) {
          oc(e, p);
        }
      while (!0);
      Nl(), fs.current = a, Ce = s, et !== null ? t = 0 : (lt = null, ct = 0, t = nt);
    }
    if (t !== 0) {
      if (t === 2 && (s = Vs(e), s !== 0 && (r = s, t = oa(e, s))), t === 1) throw n = li, Hn(e, 0), Mn(e, r), jt(e, Je()), n;
      if (t === 6) Mn(e, r);
      else {
        if (s = e.current.alternate, (r & 30) === 0 && !bd(s) && (t = ys(e, r), t === 2 && (a = Vs(e), a !== 0 && (r = a, t = oa(e, a))), t === 1)) throw n = li, Hn(e, 0), Mn(e, r), jt(e, Je()), n;
        switch (e.finishedWork = s, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(l(345));
          case 2:
            Wn(e, St, cn);
            break;
          case 3:
            if (Mn(e, r), (r & 130023424) === r && (t = sa + 500 - Je(), 10 < t)) {
              if (_i(e, 0) !== 0) break;
              if (s = e.suspendedLanes, (s & r) !== r) {
                yt(), e.pingedLanes |= e.suspendedLanes & s;
                break;
              }
              e.timeoutHandle = pl(Wn.bind(null, e, St, cn), t);
              break;
            }
            Wn(e, St, cn);
            break;
          case 4:
            if (Mn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, s = -1; 0 < r; ) {
              var f = 31 - $t(r);
              a = 1 << f, f = t[f], f > s && (s = f), r &= ~a;
            }
            if (r = s, r = Je() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Qd(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = pl(Wn.bind(null, e, St, cn), r);
              break;
            }
            Wn(e, St, cn);
            break;
          case 5:
            Wn(e, St, cn);
            break;
          default:
            throw Error(l(329));
        }
      }
    }
    return jt(e, Je()), e.callbackNode === n ? lc.bind(null, e) : null;
  }
  function oa(e, t) {
    var n = ai;
    return e.current.memoizedState.isDehydrated && (Hn(e, t).flags |= 256), e = ys(e, t), e !== 2 && (t = St, St = n, t !== null && ua(t)), e;
  }
  function ua(e) {
    St === null ? St = e : St.push.apply(St, e);
  }
  function bd(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var s = n[r], a = s.getSnapshot;
          s = s.value;
          try {
            if (!zt(a(), s)) return !1;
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
  function Mn(e, t) {
    for (t &= ~ia, t &= ~ds, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - $t(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function ac(e) {
    if ((Ce & 6) !== 0) throw Error(l(327));
    yr();
    var t = _i(e, 0);
    if ((t & 1) === 0) return jt(e, Je()), null;
    var n = ys(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Vs(e);
      r !== 0 && (t = r, n = oa(e, r));
    }
    if (n === 1) throw n = li, Hn(e, 0), Mn(e, t), jt(e, Je()), n;
    if (n === 6) throw Error(l(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Wn(e, St, cn), jt(e, Je()), null;
  }
  function ca(e, t) {
    var n = Ce;
    Ce |= 1;
    try {
      return e(t);
    } finally {
      Ce = n, Ce === 0 && (gr = Je() + 500, Ki && wn());
    }
  }
  function Un(e) {
    _n !== null && _n.tag === 0 && (Ce & 6) === 0 && yr();
    var t = Ce;
    Ce |= 1;
    var n = Ot.transition, r = ze;
    try {
      if (Ot.transition = null, ze = 1, e) return e();
    } finally {
      ze = r, Ot.transition = n, Ce = t, (Ce & 6) === 0 && wn();
    }
  }
  function fa() {
    Mt = vr.current, Ge(vr);
  }
  function Hn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Ed(n)), et !== null) for (n = et.return; n !== null; ) {
      var r = n;
      switch (xl(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Hi();
          break;
        case 3:
          hr(), Ge(kt), Ge(dt), Al();
          break;
        case 5:
          Rl(r);
          break;
        case 4:
          hr();
          break;
        case 13:
          Ge(be);
          break;
        case 19:
          Ge(be);
          break;
        case 10:
          _l(r.type._context);
          break;
        case 22:
        case 23:
          fa();
      }
      n = n.return;
    }
    if (lt = e, et = e = Cn(e.current, null), ct = Mt = t, nt = 0, li = null, ia = ds = Vn = 0, St = ai = null, zn !== null) {
      for (t = 0; t < zn.length; t++) if (n = zn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var s = r.next, a = n.pending;
        if (a !== null) {
          var f = a.next;
          a.next = s, r.next = f;
        }
        n.pending = r;
      }
      zn = null;
    }
    return e;
  }
  function oc(e, t) {
    do {
      var n = et;
      try {
        if (Nl(), ts.current = ss, ns) {
          for (var r = qe.memoizedState; r !== null; ) {
            var s = r.queue;
            s !== null && (s.pending = null), r = r.next;
          }
          ns = !1;
        }
        if (Bn = 0, st = tt = qe = null, ei = !1, ti = 0, ra.current = null, n === null || n.return === null) {
          nt = 1, li = t, et = null;
          break;
        }
        e: {
          var a = e, f = n.return, p = n, g = t;
          if (t = ct, p.flags |= 32768, g !== null && typeof g == "object" && typeof g.then == "function") {
            var N = g, A = p, I = A.tag;
            if ((A.mode & 1) === 0 && (I === 0 || I === 11 || I === 15)) {
              var R = A.alternate;
              R ? (A.updateQueue = R.updateQueue, A.memoizedState = R.memoizedState, A.lanes = R.lanes) : (A.updateQueue = null, A.memoizedState = null);
            }
            var U = Au(f);
            if (U !== null) {
              U.flags &= -257, Iu(U, f, p, a, t), U.mode & 1 && Lu(a, N, t), t = U, g = N;
              var K = t.updateQueue;
              if (K === null) {
                var Q = /* @__PURE__ */ new Set();
                Q.add(g), t.updateQueue = Q;
              } else K.add(g);
              break e;
            } else {
              if ((t & 1) === 0) {
                Lu(a, N, t), da();
                break e;
              }
              g = Error(l(426));
            }
          } else if (Qe && p.mode & 1) {
            var Ze = Au(f);
            if (Ze !== null) {
              (Ze.flags & 65536) === 0 && (Ze.flags |= 256), Iu(Ze, f, p, a, t), jl(pr(g, p));
              break e;
            }
          }
          a = g = pr(g, p), nt !== 4 && (nt = 2), ai === null ? ai = [a] : ai.push(a), a = f;
          do {
            switch (a.tag) {
              case 3:
                a.flags |= 65536, t &= -t, a.lanes |= t;
                var w = Pu(a, g, t);
                ru(a, w);
                break e;
              case 1:
                p = g;
                var y = a.type, j = a.stateNode;
                if ((a.flags & 128) === 0 && (typeof y.getDerivedStateFromError == "function" || j !== null && typeof j.componentDidCatch == "function" && (Nn === null || !Nn.has(j)))) {
                  a.flags |= 65536, t &= -t, a.lanes |= t;
                  var F = Ru(a, p, t);
                  ru(a, F);
                  break e;
                }
            }
            a = a.return;
          } while (a !== null);
        }
        fc(n);
      } catch (X) {
        t = X, et === n && n !== null && (et = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function uc() {
    var e = fs.current;
    return fs.current = ss, e === null ? ss : e;
  }
  function da() {
    (nt === 0 || nt === 3 || nt === 2) && (nt = 4), lt === null || (Vn & 268435455) === 0 && (ds & 268435455) === 0 || Mn(lt, ct);
  }
  function ys(e, t) {
    var n = Ce;
    Ce |= 2;
    var r = uc();
    (lt !== e || ct !== t) && (cn = null, Hn(e, t));
    do
      try {
        qd();
        break;
      } catch (s) {
        oc(e, s);
      }
    while (!0);
    if (Nl(), Ce = n, fs.current = r, et !== null) throw Error(l(261));
    return lt = null, ct = 0, nt;
  }
  function qd() {
    for (; et !== null; ) cc(et);
  }
  function Yd() {
    for (; et !== null && !wf(); ) cc(et);
  }
  function cc(e) {
    var t = pc(e.alternate, e, Mt);
    e.memoizedProps = e.pendingProps, t === null ? fc(e) : et = t, ra.current = null;
  }
  function fc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Ud(n, t, Mt), n !== null) {
          et = n;
          return;
        }
      } else {
        if (n = Hd(n, t), n !== null) {
          n.flags &= 32767, et = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          nt = 6, et = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        et = t;
        return;
      }
      et = t = e;
    } while (t !== null);
    nt === 0 && (nt = 5);
  }
  function Wn(e, t, n) {
    var r = ze, s = Ot.transition;
    try {
      Ot.transition = null, ze = 1, Xd(e, t, n, r);
    } finally {
      Ot.transition = s, ze = r;
    }
    return null;
  }
  function Xd(e, t, n, r) {
    do
      yr();
    while (_n !== null);
    if ((Ce & 6) !== 0) throw Error(l(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(l(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var a = n.lanes | n.childLanes;
    if (Rf(e, a), e === lt && (et = lt = null, ct = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ps || (ps = !0, mc(Si, function() {
      return yr(), null;
    })), a = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || a) {
      a = Ot.transition, Ot.transition = null;
      var f = ze;
      ze = 1;
      var p = Ce;
      Ce |= 4, ra.current = null, Kd(e, n), tc(n, e), gd(dl), Ci = !!fl, dl = fl = null, e.current = n, Gd(n), Sf(), Ce = p, ze = f, Ot.transition = a;
    } else e.current = n;
    if (ps && (ps = !1, _n = e, ms = s), a = e.pendingLanes, a === 0 && (Nn = null), Nf(n.stateNode), jt(e, Je()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) s = t[n], r(s.value, { componentStack: s.stack, digest: s.digest });
    if (hs) throw hs = !1, e = la, la = null, e;
    return (ms & 1) !== 0 && e.tag !== 0 && yr(), a = e.pendingLanes, (a & 1) !== 0 ? e === aa ? oi++ : (oi = 0, aa = e) : oi = 0, wn(), null;
  }
  function yr() {
    if (_n !== null) {
      var e = Ja(ms), t = Ot.transition, n = ze;
      try {
        if (Ot.transition = null, ze = 16 > e ? 16 : e, _n === null) var r = !1;
        else {
          if (e = _n, _n = null, ms = 0, (Ce & 6) !== 0) throw Error(l(331));
          var s = Ce;
          for (Ce |= 4, W = e.current; W !== null; ) {
            var a = W, f = a.child;
            if ((W.flags & 16) !== 0) {
              var p = a.deletions;
              if (p !== null) {
                for (var g = 0; g < p.length; g++) {
                  var N = p[g];
                  for (W = N; W !== null; ) {
                    var A = W;
                    switch (A.tag) {
                      case 0:
                      case 11:
                      case 15:
                        si(8, A, a);
                    }
                    var I = A.child;
                    if (I !== null) I.return = A, W = I;
                    else for (; W !== null; ) {
                      A = W;
                      var R = A.sibling, U = A.return;
                      if (Yu(A), A === N) {
                        W = null;
                        break;
                      }
                      if (R !== null) {
                        R.return = U, W = R;
                        break;
                      }
                      W = U;
                    }
                  }
                }
                var K = a.alternate;
                if (K !== null) {
                  var Q = K.child;
                  if (Q !== null) {
                    K.child = null;
                    do {
                      var Ze = Q.sibling;
                      Q.sibling = null, Q = Ze;
                    } while (Q !== null);
                  }
                }
                W = a;
              }
            }
            if ((a.subtreeFlags & 2064) !== 0 && f !== null) f.return = a, W = f;
            else e: for (; W !== null; ) {
              if (a = W, (a.flags & 2048) !== 0) switch (a.tag) {
                case 0:
                case 11:
                case 15:
                  si(9, a, a.return);
              }
              var w = a.sibling;
              if (w !== null) {
                w.return = a.return, W = w;
                break e;
              }
              W = a.return;
            }
          }
          var y = e.current;
          for (W = y; W !== null; ) {
            f = W;
            var j = f.child;
            if ((f.subtreeFlags & 2064) !== 0 && j !== null) j.return = f, W = j;
            else e: for (f = y; W !== null; ) {
              if (p = W, (p.flags & 2048) !== 0) try {
                switch (p.tag) {
                  case 0:
                  case 11:
                  case 15:
                    cs(9, p);
                }
              } catch (X) {
                Xe(p, p.return, X);
              }
              if (p === f) {
                W = null;
                break e;
              }
              var F = p.sibling;
              if (F !== null) {
                F.return = p.return, W = F;
                break e;
              }
              W = p.return;
            }
          }
          if (Ce = s, wn(), bt && typeof bt.onPostCommitFiberRoot == "function") try {
            bt.onPostCommitFiberRoot(ji, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        ze = n, Ot.transition = t;
      }
    }
    return !1;
  }
  function dc(e, t, n) {
    t = pr(n, t), t = Pu(e, t, 1), e = jn(e, t, 1), t = yt(), e !== null && (Lr(e, 1, t), jt(e, t));
  }
  function Xe(e, t, n) {
    if (e.tag === 3) dc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        dc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Nn === null || !Nn.has(r))) {
          e = pr(n, e), e = Ru(t, e, 1), t = jn(t, e, 1), e = yt(), t !== null && (Lr(t, 1, e), jt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Jd(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = yt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ct & n) === n && (nt === 4 || nt === 3 && (ct & 130023424) === ct && 500 > Je() - sa ? Hn(e, 0) : ia |= n), jt(e, t);
  }
  function hc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ni, Ni <<= 1, (Ni & 130023424) === 0 && (Ni = 4194304)));
    var n = yt();
    e = an(e, t), e !== null && (Lr(e, t, n), jt(e, n));
  }
  function Zd(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), hc(e, n);
  }
  function eh(e, t) {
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
        throw Error(l(314));
    }
    r !== null && r.delete(t), hc(e, n);
  }
  var pc;
  pc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || kt.current) wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return wt = !1, Vd(e, t, n);
      wt = (e.flags & 131072) !== 0;
    }
    else wt = !1, Qe && (t.flags & 1048576) !== 0 && Qo(t, Qi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        os(e, t), e = t.pendingProps;
        var s = lr(t, dt.current);
        dr(t, n), s = Fl(null, t, r, e, s, n);
        var a = $l();
        return t.flags |= 1, typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, xt(r) ? (a = !0, Wi(t)) : a = !1, t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, Cl(t), s.updater = ls, t.stateNode = s, s._reactInternals = t, Hl(t, r, e, n), t = Ql(null, t, r, !0, a, n)) : (t.tag = 0, Qe && a && kl(t), gt(null, t, s, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (os(e, t), e = t.pendingProps, s = r._init, r = s(r._payload), t.type = r, s = t.tag = nh(r), e = Bt(r, e), s) {
            case 0:
              t = Gl(null, t, r, e, n);
              break e;
            case 1:
              t = Bu(null, t, r, e, n);
              break e;
            case 11:
              t = Ou(null, t, r, e, n);
              break e;
            case 14:
              t = Fu(null, t, r, Bt(r.type, e), n);
              break e;
          }
          throw Error(l(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Bt(r, s), Gl(e, t, r, s, n);
      case 1:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Bt(r, s), Bu(e, t, r, s, n);
      case 3:
        e: {
          if (Vu(t), e === null) throw Error(l(387));
          r = t.pendingProps, a = t.memoizedState, s = a.element, nu(e, t), Zi(t, r, null, n);
          var f = t.memoizedState;
          if (r = f.element, a.isDehydrated) if (a = { element: r, isDehydrated: !1, cache: f.cache, pendingSuspenseBoundaries: f.pendingSuspenseBoundaries, transitions: f.transitions }, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
            s = pr(Error(l(423)), t), t = Uu(e, t, r, n, s);
            break e;
          } else if (r !== s) {
            s = pr(Error(l(424)), t), t = Uu(e, t, r, n, s);
            break e;
          } else for (Tt = yn(t.stateNode.containerInfo.firstChild), _t = t, Qe = !0, Dt = null, n = eu(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (ur(), r === s) {
              t = un(e, t, n);
              break e;
            }
            gt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return su(t), e === null && Sl(t), r = t.type, s = t.pendingProps, a = e !== null ? e.memoizedProps : null, f = s.children, hl(r, s) ? f = null : a !== null && hl(r, a) && (t.flags |= 32), Du(e, t), gt(e, t, f, n), t.child;
      case 6:
        return e === null && Sl(t), null;
      case 13:
        return Hu(e, t, n);
      case 4:
        return Pl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = cr(t, null, r, n) : gt(e, t, r, n), t.child;
      case 11:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Bt(r, s), Ou(e, t, r, s, n);
      case 7:
        return gt(e, t, t.pendingProps, n), t.child;
      case 8:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, s = t.pendingProps, a = t.memoizedProps, f = s.value, He(Yi, r._currentValue), r._currentValue = f, a !== null) if (zt(a.value, f)) {
            if (a.children === s.children && !kt.current) {
              t = un(e, t, n);
              break e;
            }
          } else for (a = t.child, a !== null && (a.return = t); a !== null; ) {
            var p = a.dependencies;
            if (p !== null) {
              f = a.child;
              for (var g = p.firstContext; g !== null; ) {
                if (g.context === r) {
                  if (a.tag === 1) {
                    g = on(-1, n & -n), g.tag = 2;
                    var N = a.updateQueue;
                    if (N !== null) {
                      N = N.shared;
                      var A = N.pending;
                      A === null ? g.next = g : (g.next = A.next, A.next = g), N.pending = g;
                    }
                  }
                  a.lanes |= n, g = a.alternate, g !== null && (g.lanes |= n), Tl(
                    a.return,
                    n,
                    t
                  ), p.lanes |= n;
                  break;
                }
                g = g.next;
              }
            } else if (a.tag === 10) f = a.type === t.type ? null : a.child;
            else if (a.tag === 18) {
              if (f = a.return, f === null) throw Error(l(341));
              f.lanes |= n, p = f.alternate, p !== null && (p.lanes |= n), Tl(f, n, t), f = a.sibling;
            } else f = a.child;
            if (f !== null) f.return = a;
            else for (f = a; f !== null; ) {
              if (f === t) {
                f = null;
                break;
              }
              if (a = f.sibling, a !== null) {
                a.return = f.return, f = a;
                break;
              }
              f = f.return;
            }
            a = f;
          }
          gt(e, t, s.children, n), t = t.child;
        }
        return t;
      case 9:
        return s = t.type, r = t.pendingProps.children, dr(t, n), s = At(s), r = r(s), t.flags |= 1, gt(e, t, r, n), t.child;
      case 14:
        return r = t.type, s = Bt(r, t.pendingProps), s = Bt(r.type, s), Fu(e, t, r, s, n);
      case 15:
        return $u(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Bt(r, s), os(e, t), t.tag = 1, xt(r) ? (e = !0, Wi(t)) : e = !1, dr(t, n), Mu(t, r, s), Hl(t, r, s, n), Ql(null, t, r, !0, e, n);
      case 19:
        return Ku(e, t, n);
      case 22:
        return zu(e, t, n);
    }
    throw Error(l(156, t.tag));
  };
  function mc(e, t) {
    return Qa(e, t);
  }
  function th(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ft(e, t, n, r) {
    return new th(e, t, n, r);
  }
  function ha(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function nh(e) {
    if (typeof e == "function") return ha(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Be) return 11;
      if (e === We) return 14;
    }
    return 2;
  }
  function Cn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ft(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ks(e, t, n, r, s, a) {
    var f = 2;
    if (r = e, typeof e == "function") ha(e) && (f = 1);
    else if (typeof e == "string") f = 5;
    else e: switch (e) {
      case oe:
        return Kn(n.children, s, a, t);
      case V:
        f = 8, s |= 8;
        break;
      case le:
        return e = Ft(12, n, t, s | 2), e.elementType = le, e.lanes = a, e;
      case $e:
        return e = Ft(13, n, t, s), e.elementType = $e, e.lanes = a, e;
      case Ae:
        return e = Ft(19, n, t, s), e.elementType = Ae, e.lanes = a, e;
      case Te:
        return xs(n, s, a, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case we:
            f = 10;
            break e;
          case Me:
            f = 9;
            break e;
          case Be:
            f = 11;
            break e;
          case We:
            f = 14;
            break e;
          case Ve:
            f = 16, r = null;
            break e;
        }
        throw Error(l(130, e == null ? e : typeof e, ""));
    }
    return t = Ft(f, n, t, s), t.elementType = e, t.type = r, t.lanes = a, t;
  }
  function Kn(e, t, n, r) {
    return e = Ft(7, e, r, t), e.lanes = n, e;
  }
  function xs(e, t, n, r) {
    return e = Ft(22, e, r, t), e.elementType = Te, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function pa(e, t, n) {
    return e = Ft(6, e, null, t), e.lanes = n, e;
  }
  function ma(e, t, n) {
    return t = Ft(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function rh(e, t, n, r, s) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Us(0), this.expirationTimes = Us(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Us(0), this.identifierPrefix = r, this.onRecoverableError = s, this.mutableSourceEagerHydrationData = null;
  }
  function va(e, t, n, r, s, a, f, p, g) {
    return e = new rh(e, t, n, p, g), t === 1 ? (t = 1, a === !0 && (t |= 8)) : t = 0, a = Ft(3, null, null, t), e.current = a, a.stateNode = e, a.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Cl(a), e;
  }
  function ih(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: xe, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function vc(e) {
    if (!e) return xn;
    e = e._reactInternals;
    e: {
      if (An(e) !== e || e.tag !== 1) throw Error(l(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (xt(t.type)) {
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
      if (xt(n)) return Wo(e, n, t);
    }
    return t;
  }
  function gc(e, t, n, r, s, a, f, p, g) {
    return e = va(n, r, !0, e, s, a, f, p, g), e.context = vc(null), n = e.current, r = yt(), s = Tn(n), a = on(r, s), a.callback = t ?? null, jn(n, a, s), e.current.lanes = s, Lr(e, s, r), jt(e, r), e;
  }
  function ws(e, t, n, r) {
    var s = t.current, a = yt(), f = Tn(s);
    return n = vc(n), t.context === null ? t.context = n : t.pendingContext = n, t = on(a, f), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = jn(s, t, f), e !== null && (Ht(e, s, f, a), Ji(e, s, f)), f;
  }
  function Ss(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function yc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ga(e, t) {
    yc(e, t), (e = e.alternate) && yc(e, t);
  }
  function sh() {
    return null;
  }
  var kc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ya(e) {
    this._internalRoot = e;
  }
  js.prototype.render = ya.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    ws(e, t, null, null);
  }, js.prototype.unmount = ya.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Un(function() {
        ws(null, e, null, null);
      }), t[nn] = null;
    }
  };
  function js(e) {
    this._internalRoot = e;
  }
  js.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = to();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < mn.length && t !== 0 && t < mn[n].priority; n++) ;
      mn.splice(n, 0, e), n === 0 && io(e);
    }
  };
  function ka(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Es(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function xc() {
  }
  function lh(e, t, n, r, s) {
    if (s) {
      if (typeof r == "function") {
        var a = r;
        r = function() {
          var N = Ss(f);
          a.call(N);
        };
      }
      var f = gc(t, r, e, 0, null, !1, !1, "", xc);
      return e._reactRootContainer = f, e[nn] = f.current, Gr(e.nodeType === 8 ? e.parentNode : e), Un(), f;
    }
    for (; s = e.lastChild; ) e.removeChild(s);
    if (typeof r == "function") {
      var p = r;
      r = function() {
        var N = Ss(g);
        p.call(N);
      };
    }
    var g = va(e, 0, !1, null, null, !1, !1, "", xc);
    return e._reactRootContainer = g, e[nn] = g.current, Gr(e.nodeType === 8 ? e.parentNode : e), Un(function() {
      ws(t, g, n, r);
    }), g;
  }
  function Ns(e, t, n, r, s) {
    var a = n._reactRootContainer;
    if (a) {
      var f = a;
      if (typeof s == "function") {
        var p = s;
        s = function() {
          var g = Ss(f);
          p.call(g);
        };
      }
      ws(t, f, e, s);
    } else f = lh(n, t, e, s, r);
    return Ss(f);
  }
  Za = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Rr(t.pendingLanes);
          n !== 0 && (Hs(t, n | 1), jt(t, Je()), (Ce & 6) === 0 && (gr = Je() + 500, wn()));
        }
        break;
      case 13:
        Un(function() {
          var r = an(e, 1);
          if (r !== null) {
            var s = yt();
            Ht(r, e, 1, s);
          }
        }), ga(e, 1);
    }
  }, Ws = function(e) {
    if (e.tag === 13) {
      var t = an(e, 134217728);
      if (t !== null) {
        var n = yt();
        Ht(t, e, 134217728, n);
      }
      ga(e, 134217728);
    }
  }, eo = function(e) {
    if (e.tag === 13) {
      var t = Tn(e), n = an(e, t);
      if (n !== null) {
        var r = yt();
        Ht(n, e, t, r);
      }
      ga(e, t);
    }
  }, to = function() {
    return ze;
  }, no = function(e, t) {
    var n = ze;
    try {
      return ze = e, t();
    } finally {
      ze = n;
    }
  }, Ln = function(e, t, n) {
    switch (t) {
      case "input":
        if (Y(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var s = Ui(r);
              if (!s) throw Error(l(90));
              B(r), Y(r, s);
            }
          }
        }
        break;
      case "textarea":
        rt(e, n);
        break;
      case "select":
        t = n.value, t != null && Re(e, !!n.multiple, t, !1);
    }
  }, Ba = ca, Va = Un;
  var ah = { usingClientEntryPoint: !1, Events: [qr, ir, Ui, za, Da, ca] }, ui = { findFiberByHostInstance: In, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, oh = { bundleType: ui.bundleType, version: ui.version, rendererPackageName: ui.rendererPackageName, rendererConfig: ui.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: te.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ka(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ui.findFiberByHostInstance || sh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var _s = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!_s.isDisabled && _s.supportsFiber) try {
      ji = _s.inject(oh), bt = _s;
    } catch {
    }
  }
  return Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ah, Et.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ka(t)) throw Error(l(200));
    return ih(e, t, null, n);
  }, Et.createRoot = function(e, t) {
    if (!ka(e)) throw Error(l(299));
    var n = !1, r = "", s = kc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = va(e, 1, !1, null, null, n, !1, r, s), e[nn] = t.current, Gr(e.nodeType === 8 ? e.parentNode : e), new ya(t);
  }, Et.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = Ka(t), e = e === null ? null : e.stateNode, e;
  }, Et.flushSync = function(e) {
    return Un(e);
  }, Et.hydrate = function(e, t, n) {
    if (!Es(t)) throw Error(l(200));
    return Ns(null, e, t, !0, n);
  }, Et.hydrateRoot = function(e, t, n) {
    if (!ka(e)) throw Error(l(405));
    var r = n != null && n.hydratedSources || null, s = !1, a = "", f = kc;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onRecoverableError !== void 0 && (f = n.onRecoverableError)), t = gc(t, null, e, 1, n ?? null, s, !1, a, f), e[nn] = t.current, Gr(e), r) for (e = 0; e < r.length; e++) n = r[e], s = n._getVersion, s = s(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(
      n,
      s
    );
    return new js(t);
  }, Et.render = function(e, t, n) {
    if (!Es(t)) throw Error(l(200));
    return Ns(null, e, t, !1, n);
  }, Et.unmountComponentAtNode = function(e) {
    if (!Es(e)) throw Error(l(40));
    return e._reactRootContainer ? (Un(function() {
      Ns(null, null, e, !1, function() {
        e._reactRootContainer = null, e[nn] = null;
      });
    }), !0) : !1;
  }, Et.unstable_batchedUpdates = ca, Et.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Es(n)) throw Error(l(200));
    if (e == null || e._reactInternals === void 0) throw Error(l(38));
    return Ns(e, t, n, !1, r);
  }, Et.version = "18.3.1-next-f1338f8080-20240426", Et;
}
var Mc;
function gh() {
  if (Mc) return Sa.exports;
  Mc = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (i) {
        console.error(i);
      }
  }
  return o(), Sa.exports = vh(), Sa.exports;
}
var Cc;
function yh() {
  if (Cc) return Ts;
  Cc = 1;
  var o = gh();
  return Ts.createRoot = o.createRoot, Ts.hydrateRoot = o.hydrateRoot, Ts;
}
var kh = yh();
const xh = (() => {
  const o = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", l = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], d = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, m = 7, v = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], x = ["e", "B", "G", "D", "A", "E"], E = ["ohut e", "B", "G", "D", "A", "paksu E"], _ = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], S = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], M = {
    mp: {
      name: "mollipentatoninen",
      base: _,
      add: [],
      hint: "Kokeile samaa boksia doorisessa, fryygisessä tai aiolisessa moodissa."
    },
    dorian: {
      name: "doorinen",
      base: _,
      add: [[2, "2"], [9, "6"]],
      hint: "Lisäsävelet: 2. aste ja luonnollinen 6. aste – jazzia ja funkia."
    },
    phrygian: {
      name: "fryyginen",
      base: _,
      add: [[1, "♭2"], [8, "♭6"]],
      hint: "Alennettu 2. ja 6. aste antavat moodille tumman sävyn."
    },
    aeolian: {
      name: "aiolinen",
      base: _,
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
      base: S,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: S,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: S,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: S,
      add: [[5, "4"], [10, "♭7"]],
      hint: "Alennettu 7. aste on tuttu bluesista ja rockista."
    }
  }, L = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, O = 0, T = L.rail, C = 42, H = 54, G = 34, b = 11, te = (O + T) / 2, ae = C + (u.length - 1) * G + 30, xe = (z) => T + z * H, oe = (z) => z === 0 ? te : xe(z) - H / 2, V = (z) => C + z * G;
  let le = 0;
  function we({ count: z, cell: Z, row: B, firstY: ee, dimmed: fe = [] }) {
    const q = L.rail, se = q + z * Z, Y = ee - B * 0.46, he = ee + B * 5.46, pe = (_e) => q + (_e - 0.5) * Z, je = "neck-" + ++le;
    let Re = `<defs><linearGradient id="${je}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${L.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${je}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${L.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${q}" y="${Y}" width="${z * Z}" height="${he - Y}" rx="3" fill="url(#${je}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let _e = 1; _e <= z; _e++) {
      const Ue = q + _e * Z, rt = _e % 12 === 0;
      Re += `<text x="${pe(_e)}" y="${Y - 10}" fill="${rt ? "#e7c78e" : "#afc1c9"}" font-size="${rt ? 13 : 12}" font-weight="${rt ? 750 : 550}" text-anchor="middle">${_e}</text>
        <line x1="${Ue}" y1="${Y}" x2="${Ue}" y2="${he}" stroke="${L.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Re += `<rect x="${q}" y="${Y}" width="4" height="${he - Y}" rx="1.5" fill="url(#${je}-nut)"/>`;
    for (const _e of L.markers.filter((Ue) => Ue <= z))
      for (const Ue of _e % 12 ? [2.5] : [1.5, 3.5])
        Re += `<circle cx="${pe(_e)}" cy="${ee + Ue * B}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return x.forEach((_e, Ue) => {
      const rt = ee + Ue * B;
      Re += `<line x1="${q}" x2="${se}" y1="${rt}" y2="${rt}" stroke="${L.string}" stroke-width="${1 + Ue * 0.32}" opacity="${fe[Ue] ? ".35" : 0.49 + Ue * 0.06}"/>`;
    }), Re;
  }
  function Me(z, Z, B) {
    const ee = i.indexOf(o[z][0]) + Number(B.slice(-1)) - 1, fe = ee % i.length, q = l[fe] + 12 * Math.floor(ee / i.length), se = z + Z - q;
    return i[fe] + (se < 0 ? "♭" : "♯").repeat(Math.abs(se));
  }
  function Be(z) {
    return [...z.base, ...z.add].sort((Z, B) => Z[0] - B[0]);
  }
  function $e(z, Z, B) {
    const ee = Z + (B ? 1 : 0), fe = v[ee % v.length], q = Math.min(...fe.map(([je]) => je)), se = Math.max(...fe.map(([, je]) => je));
    let pe = (z - d % 12 + 12) % 12 - (B ? 8 : 5) + 12 * Math.floor(ee / v.length);
    return q + pe < 0 && (pe += 12), se + pe > h.pentatonic && (pe -= 12), {
      strings: fe.map((je) => je.map((Re) => Re + pe)),
      start: q + pe,
      end: se + pe
    };
  }
  function Ae(z, Z, B) {
    const ee = B[Z], fe = (z + ee - d % 12 + 12) % 12, q = d + fe - ee, se = u.map((Y, he) => {
      const pe = Z + (u.length - 1 - he) * 3;
      return [pe, pe + 1, pe + 2].map((je) => {
        const Re = Math.floor(je / B.length), _e = B[je % B.length];
        return q + _e + 12 * Re - Y;
      });
    });
    return {
      strings: se,
      start: Math.min(...se.map((Y) => Y[0])),
      end: Math.max(...se.map((Y) => Y.at(-1)))
    };
  }
  function We(z, Z) {
    const B = [], ee = Math.ceil(-z.end / 12) * 12;
    for (let q = ee; z.start + q <= Z; q += 12) {
      const se = z.strings.map((he) => he.map((pe) => pe + q).filter((pe) => pe >= 0 && pe <= Z)), Y = se.flat();
      B.push({
        strings: se,
        start: Math.min(...Y),
        end: Math.max(...Y),
        partial: z.start + q < 0 || z.end + q > Z
      });
    }
    const fe = B.filter((q) => !q.partial);
    return fe.length ? fe : B;
  }
  function Ve(z) {
    return Be(z).length === m;
  }
  function Te(z, Z, B) {
    const ee = Ve(Z);
    z.querySelector('[value="3nps"]').disabled = !ee, z.value = ee ? B ?? "3nps" : "pentatonic";
  }
  function $(z, Z, B, ee, fe) {
    const q = Be(Z).map(([se]) => se);
    return ee.map((se) => {
      const Y = se - 1, he = B === "3nps" ? Ae(z, Y, q) : $e(z, Y, Z.base === S), pe = fe === void 0 ? [he] : We(he, fe);
      return { number: se, positions: pe };
    });
  }
  function J(z, Z) {
    const B = z.getBoundingClientRect(), ee = z.querySelectorAll(Z);
    let fe = 1 / 0;
    ee.forEach((q) => {
      const se = q.getBoundingClientRect();
      let Y = 0;
      se.left < B.left ? Y = se.left - B.left - 8 : se.right > B.right && (Y = se.right - B.right + 8), Math.abs(Y) < Math.abs(fe) && (fe = Y);
    }), Number.isFinite(fe) && (z.scrollLeft += fe);
  }
  function D(z, Z = !1) {
    const B = z === "3nps" ? m : v.length;
    return Array.from({ length: B }, (ee, fe) => {
      const q = fe + 1;
      return '<label class="box-toggle" data-box="' + q + '"><input type="checkbox" value="' + q + '"' + (Z && fe === 0 ? " checked" : "") + "> Boksi " + q + "</label>";
    }).join("");
  }
  function k(z, Z) {
    const B = Be(Z), ee = new Map(B.map(([q, se]) => [q, Me(z, q, se)])), fe = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return B.flatMap(([q, se]) => fe.flatMap(({ suffix: Y, base: he }) => {
      const pe = he.map(([je]) => ee.get((q + je) % 12));
      return pe.every(Boolean) ? {
        root: (z + q) % 12,
        degree: Number(String(se).replace(/\D/g, "")),
        name: pe[0] + Y,
        notes: pe,
        base: he,
        add: []
      } : [];
    }));
  }
  function P(z, Z) {
    const B = z.base.map(([q]) => (z.root + q) % 12), ee = u.map((q) => {
      const se = [];
      for (let Y = 0; Y <= Z; Y++) {
        const he = (q + Y) % 12;
        B.includes(he) && se.push({ fret: Y, pitch: he });
      }
      return se;
    }), fe = [];
    for (let q = 0; q <= ee.length - 3; q++)
      for (const se of ee[q])
        for (const Y of ee[q + 1])
          if (se.pitch !== Y.pitch)
            for (const he of ee[q + 2]) {
              if (he.pitch === se.pitch || he.pitch === Y.pitch) continue;
              const pe = [se.fret, Y.fret, he.fret], je = Math.min(...pe), Re = Math.max(...pe);
              if (Re - je > 3) continue;
              const _e = Array(u.length).fill(null);
              _e.splice(q, 3, ...pe), fe.push({ strings: _e, low: je, high: Re });
            }
    return fe.sort((q, se) => q.high - se.high || q.low - se.low);
  }
  const ue = {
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
  }, de = [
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
  function ge(z, Z) {
    const B = ue[z + ":" + Z];
    if (B) return { frets: B, barre: null };
    let ee = null;
    return de.forEach(({ string: fe, openPC: q, shapes: se }) => {
      const Y = se[Z];
      if (!Y) return;
      let he = (z - q + 12) % 12;
      if (he + Math.min(...Y.filter((Re) => Re !== null)) < 0 && (he += 12), ee && ee.fret <= he) return;
      const pe = Y.map((Re) => Re === null ? null : he + Re), je = he > 0 && Y.at(-1) === 0 ? { fret: he, from: fe, to: Y.length - 1 } : null;
      ee = { fret: he, frets: pe, barre: je };
    }), ee && { frets: ee.frets, barre: ee.barre };
  }
  function ye(z, { frets: Z, barre: B }, ee) {
    const pe = [...u].reverse(), je = Z.filter((Ie) => Ie > 0), _e = !je.length || Math.max(...je) <= 4 && (Z.includes(0) || Math.min(...je) === 1) ? 1 : Math.min(...je), Ue = (Ie) => 24 + Ie * 14, rt = (Ie) => 30 + (Ie - _e) * 18 + 18 / 2, Zt = 102;
    let vt = '<svg class="chord-svg" viewBox="0 0 108 ' + (Zt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ee + "-ote paksusta kielestä ohueen: " + Z.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      vt += '<line class="' + (Ie === 0 && _e === 1 ? "nut" : "fret") + '" x1="' + Ue(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + Ue(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return Z.forEach((Ie, Ye) => {
      vt += '<line class="string" x1="' + Ue(Ye) + '" y1="30" x2="' + Ue(Ye) + '" y2="' + Zt + '"/>';
    }), _e > 1 && (vt += '<text class="fret-label" x="15" y="' + (rt(_e) + 4) + '">' + _e + "</text>"), B && (vt += '<rect class="barre" x="' + (Ue(B.from) - 6.5) + '" y="' + (rt(B.fret) - 6.5) + '" width="' + ((B.to - B.from) * 14 + 13) + '" height="13" rx="6.5"/>'), Z.forEach((Ie, Ye) => {
      if (Ie === null) {
        vt += '<text class="marker" x="' + Ue(Ye) + '" y="22">×</text>';
        return;
      }
      const Ct = (pe[Ye] + Ie) % 12 === z;
      if (Ie === 0) {
        vt += '<circle class="open' + (Ct ? " root-open" : "") + '" cx="' + Ue(Ye) + '" cy="18" r="4.5"/>';
        return;
      }
      B && Ie === B.fret && Ye >= B.from && Ye <= B.to && !Ct || (vt += '<circle class="' + (Ct ? "root" : "tone") + '" cx="' + Ue(Ye) + '" cy="' + rt(Ie) + '" r="6.5"/>');
    }), vt + "</svg>";
  }
  function Ne(z, Z) {
    const B = new URLSearchParams(location.search), ee = o.indexOf(B.get("toonikka")), fe = B.get("asteikko");
    return {
      rootPC: ee === -1 ? z : ee,
      scaleId: Object.hasOwn(M, fe) ? fe : Z
    };
  }
  function Se(z, Z, B) {
    return z + "?" + new URLSearchParams({ toonikka: o[Z], asteikko: B });
  }
  function Pe(z, Z, B, {
    boxes: ee = [],
    onlyBoxNotes: fe = !1,
    automatic: q = !0,
    focusDegree: se = "",
    grip: Y = null,
    barre: he = null,
    label: pe = o[z] + " " + Z.name,
    notes: je = null,
    targets: Re = !1,
    muteFret: _e = null
  } = {}) {
    const rt = xe(B) + 2, Zt = q ? 680 : Math.ceil(rt * 0.64), vt = ee.flatMap((Fe) => Fe.positions), Ie = {};
    Z.base.forEach(([Fe, ve]) => Ie[(z + Fe) % 12] = { deg: ve, added: !1 }), Z.add.forEach(([Fe, ve]) => Ie[(z + Fe) % 12] = { deg: ve, added: !0 });
    const Ye = u.map((Fe, ve) => !!Y && Y[ve] === null), Ct = !!Y && _e !== null, Kt = E.filter((Fe, ve) => Ye[ve]).reverse(), en = pe + ". " + B + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Kt.length ? " Soittamatta jäävät kielet: " + Kt.join(", ") + "." : "");
    let Oe = '<svg viewBox="0 0 ' + rt + " " + ae + '" style="min-width:' + Zt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Re ? "group" : "img") + '" aria-label="' + en + '">';
    if (Oe += we({
      count: B,
      cell: H,
      row: G,
      firstY: C,
      dimmed: Ye.map((Fe) => Fe && !Ct)
    }), ee.forEach(({ number: Fe, positions: ve }) => {
      ve.forEach((me) => {
        const it = me.partial ? "box-highlight box-partial" : "box-highlight";
        Oe += '<g class="' + it + '" data-box="' + Fe + '" aria-hidden="true">';
        const ot = me.strings.find((Pt) => Pt.length), tn = (oe(ot[0]) + oe(ot.at(-1))) / 2;
        Oe += '<text class="box-number" x="' + tn + '" y="' + (ae - 2) + '">' + Fe + "</text>", me.strings.forEach((Pt, Ln) => {
          if (!Pt.length) return;
          const Gt = oe(Pt[0]) - 16, Qt = oe(Pt.at(-1)) - oe(Pt[0]) + 32;
          Oe += '<rect class="box-band" x="' + Gt + '" y="' + (V(Ln) - 14) + '" width="' + Qt + '" height="28" rx="14"/>';
        }), Oe += "</g>";
      });
    }), u.forEach((Fe, ve) => {
      const me = V(ve);
      Ye[ve] && !Ct ? Oe += '<text class="muted-mark" x="' + te + '" y="' + (me + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Ye[ve] && _e === 0 || (Oe += '<line x1="' + (O + 4) + '" y1="' + me + '" x2="' + (T - 4) + '" y2="' + me + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Oe += '<text x="7" y="' + (me + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + x[ve] + "</text>";
    }), Y && he && he.fret >= 1 && he.fret <= B) {
      const Fe = V(he.from), ve = V(he.to), me = Math.min(Fe, ve) - 6, it = Math.max(Fe, ve) + 6;
      Oe += '<rect class="barre-indicator" x="' + (oe(he.fret) - 7) + '" y="' + me + '" width="14" height="' + (it - me) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Re && (Oe += '<g class="fret-targets">', u.forEach((Fe, ve) => {
      for (let me = 0; me <= B; me++) {
        const it = me ? E[ve] + "-kieli, " + me + ". nauha" : "vapaa " + E[ve] + "-kieli", ot = me ? H : T;
        Oe += '<rect class="fret-target" role="button" tabindex="0" data-string="' + ve + '" data-fret="' + me + '" data-midi="' + (Fe + me) + '" aria-label="' + it + '" x="' + (oe(me) - ot / 2) + '" y="' + (V(ve) - G / 2) + '" width="' + ot + '" height="' + G + '" fill="transparent"/>';
      }
    }), Oe += "</g>"), (je ?? []).forEach(({ string: Fe, fret: ve, label: me, kind: it }) => {
      Oe += '<g class="octave-note octave-' + it + '">', Oe += '<circle cx="' + oe(ve) + '" cy="' + V(Fe) + '" r="' + b + '"/>', Oe += '<text x="' + oe(ve) + '" y="' + (V(Fe) + 3.5) + '" font-size="' + (me.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + me + "</text>", Oe += "</g>";
    }), Y && (Oe += '<g class="grip-notes">'), (je ? [] : u).forEach((Fe, ve) => {
      for (let me = 0; me <= B; me++) {
        const it = (Fe + me) % 12;
        if (!(it in Ie) || Y && Y[ve] !== me || fe && !vt.some(({ strings: Qt }) => {
          const Yn = Qt[ve];
          return Yn.length > 0 && me >= Yn[0] && me <= Yn.at(-1);
        })) continue;
        const ot = Ie[it], tn = ot.deg === "1", Pt = ot.added ? "#f0a13c" : tn ? "#4b2fd6" : "#6d4aff", Ln = ot.added ? "#1a1430" : "#fff";
        ot.deg === se && (Oe += '<circle class="focus-note" cx="' + oe(me) + '" cy="' + V(ve) + '" r="14.5"/>');
        const Gt = Y ? ' data-string="' + (ve + 1) + '" data-fret="' + me + '" data-degree="' + ot.deg + '"' : "";
        Oe += "<circle" + Gt + ' cx="' + oe(me) + '" cy="' + V(ve) + '" r="' + b + '" fill="' + Pt + '" stroke="' + (tn ? "#fff" : "#1a1430") + '" stroke-width="' + (tn ? 2.5 : 1) + '"/>', Oe += '<text x="' + oe(me) + '" y="' + (V(ve) + 3.5) + '" font-size="' + (ot.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Ln + '" text-anchor="middle">' + ot.deg + "</text>";
      }
    }), Y && (Oe += "</g>"), Ct && Ye.forEach((Fe, ve) => {
      if (!Fe) return;
      const me = oe(_e), it = V(ve);
      Oe += '<g class="muted-mark grip-mute" data-string="' + (ve + 1) + '" data-fret="' + _e + '">', Oe += '<circle cx="' + me + '" cy="' + it + '" r="9" fill="' + (_e === 0 ? "#2a2338" : "#231a12") + '"/>', Oe += '<text x="' + me + '" y="' + (it + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Oe += "</g>";
    }), Oe += "</svg>", Oe;
  }
  return {
    neckStyle: L,
    neckSurface: we,
    STRING_NAMES: x,
    CHROM: o,
    OPEN_PITCHES: u,
    PENT_MAJ: S,
    SCALES: M,
    noteName: Me,
    scaleNotes: Be,
    scaleTriads: k,
    triadGrips: P,
    chordGrip: ge,
    renderChordDiagram: ye,
    selectionFromURL: Ne,
    selectionHref: Se,
    renderBoard: Pe,
    BOX_FRETS: h,
    supportsThreeNoteBoxes: Ve,
    syncBoxSystem: Te,
    fingeringBoxes: $,
    boxOptions: D,
    revealPositions: J
  };
})();
globalThis.MusicMapFretboard = xh;
function Na(o) {
  return 440 * Math.pow(2, (o - 69) / 12);
}
function wh(o) {
  return 69 + 12 * Math.log2(o / 440);
}
function Sh(o) {
  const i = wh(o), l = Math.round(i), u = (i - l) * 100;
  return { midi: l, cents: u };
}
const Er = globalThis.MusicMapFretboard, jh = (o) => (o % 12 + 12) % 12, Eh = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Nh = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], _h = (o, i = !1, l = !1) => (i ? Nh : Eh)[jh(o)] + (l ? Math.floor(o / 12) - 1 : ""), Ls = ["ohut E", "B", "G", "D", "A", "paksu E"], Th = (o) => o === 0 ? "vapaa kieli" : `${o}. nauha`, Mh = (o, i) => ({ string: o, fret: i, midi: Er.OPEN_PITCHES[o] + i });
function Ch(o, i, l) {
  return [...o].sort((u, d) => u - d).flatMap((u) => Array.from({ length: Math.max(0, l - i + 1) }, (d, h) => Mh(u, i + h)));
}
const fi = (o) => `${o.string}:${o.fret}`, Ph = 4e3;
class Pc extends Error {
  name = "MicSetupError";
}
async function Rh(o, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Pc("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const l = {
    audio: {
      deviceId: o ? { exact: o } : void 0,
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
      let E;
      await Promise.race([
        d.resume(),
        new Promise((_, S) => {
          E = setTimeout(() => S(new Pc("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Ph);
        })
      ]).finally(() => clearTimeout(E));
    }
    const h = d.createMediaStreamSource(u), m = d, v = u.getAudioTracks?.()[0] ?? u.getTracks()[0], x = v?.getSettings?.() ?? {};
    return {
      context: d,
      source: h,
      stream: u,
      label: v?.label ?? "",
      deviceId: x.deviceId ?? "",
      channelCount: x.channelCount ?? 1,
      stop: () => {
        u.getTracks().forEach((E) => E.stop()), h.disconnect(), i || m.close().catch(() => {
        });
      }
    };
  } catch (h) {
    throw u.getTracks().forEach((m) => m.stop()), i || await d?.close().catch(() => {
    }), h;
  }
}
async function Lh() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var _a, Rc;
function Ah() {
  if (Rc) return _a;
  Rc = 1;
  function o(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var l = new Array(this.size * 2), u = 0; u < l.length; u += 2) {
      const E = Math.PI * u / this.size;
      l[u] = Math.cos(E), l[u + 1] = -Math.sin(E);
    }
    this.table = l;
    for (var d = 0, h = 1; this.size > h; h <<= 1)
      d++;
    this._width = d % 2 === 0 ? d - 1 : d, this._bitrev = new Array(1 << this._width);
    for (var m = 0; m < this._bitrev.length; m++) {
      this._bitrev[m] = 0;
      for (var v = 0; v < this._width; v += 2) {
        var x = this._width - v - 2;
        this._bitrev[m] |= (m >>> v & 3) << x;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return _a = o, o.prototype.fromComplexArray = function(l, u) {
    for (var d = u || new Array(l.length >>> 1), h = 0; h < l.length; h += 2)
      d[h >>> 1] = l[h];
    return d;
  }, o.prototype.createComplexArray = function() {
    const l = new Array(this._csize);
    for (var u = 0; u < l.length; u++)
      l[u] = 0;
    return l;
  }, o.prototype.toComplexArray = function(l, u) {
    for (var d = u || this.createComplexArray(), h = 0; h < d.length; h += 2)
      d[h] = l[h >>> 1], d[h + 1] = 0;
    return d;
  }, o.prototype.completeSpectrum = function(l) {
    for (var u = this._csize, d = u >>> 1, h = 2; h < d; h += 2)
      l[u - h] = l[h], l[u - h + 1] = -l[h + 1];
  }, o.prototype.transform = function(l, u) {
    if (l === u)
      throw new Error("Input and output buffers must be different");
    this._out = l, this._data = u, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, o.prototype.realTransform = function(l, u) {
    if (l === u)
      throw new Error("Input and output buffers must be different");
    this._out = l, this._data = u, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, o.prototype.inverseTransform = function(l, u) {
    if (l === u)
      throw new Error("Input and output buffers must be different");
    this._out = l, this._data = u, this._inv = 1, this._transform4();
    for (var d = 0; d < l.length; d++)
      l[d] /= this.size;
    this._out = null, this._data = null;
  }, o.prototype._transform4 = function() {
    var l = this._out, u = this._csize, d = this._width, h = 1 << d, m = u / h << 1, v, x, E = this._bitrev;
    if (m === 4)
      for (v = 0, x = 0; v < u; v += m, x++) {
        const C = E[x];
        this._singleTransform2(v, C, h);
      }
    else
      for (v = 0, x = 0; v < u; v += m, x++) {
        const C = E[x];
        this._singleTransform4(v, C, h);
      }
    var _ = this._inv ? -1 : 1, S = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      m = u / h << 1;
      var M = m >>> 2;
      for (v = 0; v < u; v += m)
        for (var L = v + M, O = v, T = 0; O < L; O += 2, T += h) {
          const C = O, H = C + M, G = H + M, b = G + M, te = l[C], ae = l[C + 1], xe = l[H], oe = l[H + 1], V = l[G], le = l[G + 1], we = l[b], Me = l[b + 1], Be = te, $e = ae, Ae = S[T], We = _ * S[T + 1], Ve = xe * Ae - oe * We, Te = xe * We + oe * Ae, $ = S[2 * T], J = _ * S[2 * T + 1], D = V * $ - le * J, k = V * J + le * $, P = S[3 * T], ue = _ * S[3 * T + 1], de = we * P - Me * ue, ge = we * ue + Me * P, ye = Be + D, Ne = $e + k, Se = Be - D, Pe = $e - k, z = Ve + de, Z = Te + ge, B = _ * (Ve - de), ee = _ * (Te - ge), fe = ye + z, q = Ne + Z, se = ye - z, Y = Ne - Z, he = Se + ee, pe = Pe - B, je = Se - ee, Re = Pe + B;
          l[C] = fe, l[C + 1] = q, l[H] = he, l[H + 1] = pe, l[G] = se, l[G + 1] = Y, l[b] = je, l[b + 1] = Re;
        }
    }
  }, o.prototype._singleTransform2 = function(l, u, d) {
    const h = this._out, m = this._data, v = m[u], x = m[u + 1], E = m[u + d], _ = m[u + d + 1], S = v + E, M = x + _, L = v - E, O = x - _;
    h[l] = S, h[l + 1] = M, h[l + 2] = L, h[l + 3] = O;
  }, o.prototype._singleTransform4 = function(l, u, d) {
    const h = this._out, m = this._data, v = this._inv ? -1 : 1, x = d * 2, E = d * 3, _ = m[u], S = m[u + 1], M = m[u + d], L = m[u + d + 1], O = m[u + x], T = m[u + x + 1], C = m[u + E], H = m[u + E + 1], G = _ + O, b = S + T, te = _ - O, ae = S - T, xe = M + C, oe = L + H, V = v * (M - C), le = v * (L - H), we = G + xe, Me = b + oe, Be = te + le, $e = ae - V, Ae = G - xe, We = b - oe, Ve = te - le, Te = ae + V;
    h[l] = we, h[l + 1] = Me, h[l + 2] = Be, h[l + 3] = $e, h[l + 4] = Ae, h[l + 5] = We, h[l + 6] = Ve, h[l + 7] = Te;
  }, o.prototype._realTransform4 = function() {
    var l = this._out, u = this._csize, d = this._width, h = 1 << d, m = u / h << 1, v, x, E = this._bitrev;
    if (m === 4)
      for (v = 0, x = 0; v < u; v += m, x++) {
        const me = E[x];
        this._singleRealTransform2(v, me >>> 1, h >>> 1);
      }
    else
      for (v = 0, x = 0; v < u; v += m, x++) {
        const me = E[x];
        this._singleRealTransform4(v, me >>> 1, h >>> 1);
      }
    var _ = this._inv ? -1 : 1, S = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      m = u / h << 1;
      var M = m >>> 1, L = M >>> 1, O = L >>> 1;
      for (v = 0; v < u; v += m)
        for (var T = 0, C = 0; T <= O; T += 2, C += h) {
          var H = v + T, G = H + L, b = G + L, te = b + L, ae = l[H], xe = l[H + 1], oe = l[G], V = l[G + 1], le = l[b], we = l[b + 1], Me = l[te], Be = l[te + 1], $e = ae, Ae = xe, We = S[C], Ve = _ * S[C + 1], Te = oe * We - V * Ve, $ = oe * Ve + V * We, J = S[2 * C], D = _ * S[2 * C + 1], k = le * J - we * D, P = le * D + we * J, ue = S[3 * C], de = _ * S[3 * C + 1], ge = Me * ue - Be * de, ye = Me * de + Be * ue, Ne = $e + k, Se = Ae + P, Pe = $e - k, z = Ae - P, Z = Te + ge, B = $ + ye, ee = _ * (Te - ge), fe = _ * ($ - ye), q = Ne + Z, se = Se + B, Y = Pe + fe, he = z - ee;
          if (l[H] = q, l[H + 1] = se, l[G] = Y, l[G + 1] = he, T === 0) {
            var pe = Ne - Z, je = Se - B;
            l[b] = pe, l[b + 1] = je;
            continue;
          }
          if (T !== O) {
            var Re = Pe, _e = -z, Ue = Ne, rt = -Se, Zt = -_ * fe, vt = -_ * ee, Ie = -_ * B, Ye = -_ * Z, Ct = Re + Zt, Kt = _e + vt, en = Ue + Ye, Oe = rt - Ie, Fe = v + L - T, ve = v + M - T;
            l[Fe] = Ct, l[Fe + 1] = Kt, l[ve] = en, l[ve + 1] = Oe;
          }
        }
    }
  }, o.prototype._singleRealTransform2 = function(l, u, d) {
    const h = this._out, m = this._data, v = m[u], x = m[u + d], E = v + x, _ = v - x;
    h[l] = E, h[l + 1] = 0, h[l + 2] = _, h[l + 3] = 0;
  }, o.prototype._singleRealTransform4 = function(l, u, d) {
    const h = this._out, m = this._data, v = this._inv ? -1 : 1, x = d * 2, E = d * 3, _ = m[u], S = m[u + d], M = m[u + x], L = m[u + E], O = _ + M, T = _ - M, C = S + L, H = v * (S - L), G = O + C, b = T, te = -H, ae = O - C, xe = T, oe = H;
    h[l] = G, h[l + 1] = 0, h[l + 2] = b, h[l + 3] = te, h[l + 4] = ae, h[l + 5] = 0, h[l + 6] = xe, h[l + 7] = oe;
  }, _a;
}
var Ih = Ah();
const Oh = /* @__PURE__ */ ch(Ih);
class mi {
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
    return new mi(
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
    return new mi(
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
    return new mi(i, (l) => Array(l));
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
    this._inputLength = i, this._fft = new Oh(zh(2 * i)), this._bufferSupplier = l, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function Fh(o) {
  const i = [];
  let l = !1, u = -1 / 0, d = -1;
  for (let h = 1; h < o.length - 1; h++)
    o[h - 1] <= 0 && o[h] > 0 ? (l = !0, d = h, u = o[h]) : o[h - 1] > 0 && o[h] <= 0 ? (l = !1, d !== -1 && i.push(d)) : l && o[h] > u && (u = o[h], d = h);
  return i;
}
function $h(o, i) {
  const [l, u, d] = [o - 1, o, o + 1], [h, m, v] = [i[l], i[u], i[d]], x = h / 2 - m + v / 2, E = -(h / 2) * (u + d) + m * (l + d) - v / 2 * (l + u), _ = h * u * d / 2 - m * l * d + v * l * u / 2, S = -E / (2 * x), M = x * S * S + E * S + _;
  return [S, M];
}
class vi {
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
    return new vi(i, (l) => new Float32Array(l));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new vi(i, (l) => new Float64Array(l));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new vi(i, (l) => Array(l));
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
    this._autocorrelator = new mi(i, l), this._nsdfBuffer = l(i);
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
    const u = Fh(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const d = Math.max(...u.map((x) => this._nsdfBuffer[x])), h = u.find(
      (x) => this._nsdfBuffer[x] >= this._clarityThreshold * d
    ), [m, v] = $h(
      // @ts-expect-error resultIndex is guaranteed to be defined
      h,
      this._nsdfBuffer
    );
    return [l / m, Math.min(v, 1)];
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
function zh(o) {
  return o--, o |= o >> 1, o |= o >> 2, o |= o >> 4, o |= o >> 8, o |= o >> 16, o++, o;
}
function Dh(o) {
  const i = o * 0.17;
  let l = 2048;
  for (; l < i && l < 32768; ) l *= 2;
  return l;
}
const Bh = 0.05, Vh = 1.5;
class Uh {
  constructor(i, l = {}) {
    this.mic = i, this.opts = l;
    const u = i.context, d = Dh(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let m = 0; m < (this.splitter ? h : 1); m++) {
      const v = u.createAnalyser();
      v.fftSize = d, v.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(v, m) : i.source.connect(v), this.analysers.push(v), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(u.sampleRate * Bh))), this.detector = vi.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new Hh();
  onset = new Kc();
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
      minFreq: m = 70,
      maxFreq: v = 1450,
      onFrame: x,
      onStableNote: E
    } = this.opts, _ = this.analysers.map((oe, V) => (oe.getFloatTimeDomainData(this.buffers[V]), Lc(this.buffers[V], this.buffers[V].length - this.shortLength))), S = _.indexOf(Math.max(..._));
    S !== this.channel && _[S] > (_[this.channel] ?? 0) * Vh && (this.channel = S);
    const M = this.buffers[this.channel], L = _[this.channel], O = Wh(M, M.length - this.shortLength), T = { rms: L, peak: O, channel: this.channel, levels: _ }, C = L < u, H = this.onset.feed(L, i, u);
    if (C && Lc(M, 0) < u) {
      this.gate.feed(null, i, d, !0, !1), x?.({ ...T, status: "silent" });
      return;
    }
    const [G, b] = this.detector.findPitch(M, this.mic.context.sampleRate);
    if (!isFinite(G) || b < l) {
      this.gate.feed(null, i, d, C, H), x?.({ ...T, status: C ? "silent" : "unclear", clarity: isFinite(b) ? b : 0 });
      return;
    }
    if (G < m || G > v) {
      this.gate.feed(null, i, d, C, H), x?.({ ...T, status: "out-of-range", frequency: G, clarity: b });
      return;
    }
    const { midi: te, cents: ae } = Sh(G);
    if (Math.abs(ae) > h) {
      this.gate.feed(null, i, d, C, H), x?.({ ...T, status: "off-pitch", frequency: G, clarity: b, midi: te, cents: ae });
      return;
    }
    x?.({ ...T, status: "pitch", frequency: G, clarity: b, midi: te, cents: ae });
    const xe = this.gate.feed(te, i, d, C, H);
    xe !== null && E?.({ midi: te, frequency: G, cents: ae, clarity: b, timestamp: i, heldMs: xe.heldMs });
  }
}
class Hh {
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
    const m = l - this.current.since;
    return m < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: m });
  }
}
class Kc {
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
function Lc(o, i = 0) {
  const l = Math.max(0, i);
  let u = 0;
  for (let d = l; d < o.length; d++) u += o[d] * o[d];
  return Math.sqrt(u / Math.max(1, o.length - l));
}
function Wh(o, i = 0) {
  let l = 0;
  for (let u = Math.max(0, i); u < o.length; u++) {
    const d = Math.abs(o[u]);
    d > l && (l = d);
  }
  return l;
}
const Ps = (o) => o > 0 ? Math.max(-90, 20 * Math.log10(o)) : -90;
let jr;
function Gc() {
  return (!jr || jr.state === "closed") && (jr = new AudioContext()), jr;
}
function Kh() {
  const o = jr;
  jr = void 0, o?.close().catch(() => {
  });
}
const Qc = (o) => o instanceof Error ? o.name : "";
function Gh(o) {
  const i = Qc(o);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? o.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Qh {
  constructor(i = (l) => Rh(l, Gc)) {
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
    let h, m = !1;
    try {
      h = await this.opener(i || void 0);
    } catch (v) {
      if (!i || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Qc(v))) throw v;
      h = await this.opener(void 0), m = !0;
    }
    if (d !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new Uh(h, { ...l });
      const v = () => {
        this.mic === h && (this.stop(), u());
      }, x = this.listeners = new AbortController();
      return h.stream.getTracks().forEach((E) => E.addEventListener("ended", v, { once: !0, signal: x.signal })), h.context.addEventListener?.("statechange", () => {
        h.context.state !== "running" && v();
      }, { signal: x.signal }), this.loop.start(), { label: h.label, deviceId: h.deviceId, channels: h.channelCount, sampleRate: h.context.sampleRate, fallback: m };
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
function bh(o) {
  const i = [...o].sort((u, d) => u - d), l = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, l * 3)), noise: l, loud: l > 0.04 };
}
async function Ta(o) {
  const i = () => o.state === "running";
  if (i()) return;
  let l;
  try {
    await Promise.race([
      o.resume(),
      new Promise((u, d) => {
        l = setTimeout(() => d(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    l !== void 0 && clearTimeout(l);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function bc(o) {
  const i = o instanceof Error ? o.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : o instanceof Error && o.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Ac {
  constructor(i = Gc) {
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
    if (await Ta(d), u !== this.token) return !1;
    const h = d.createGain();
    h.connect(d.destination), this.master = h;
    const m = Array.from({ length: 12 }, (E, _) => 1 / (_ + 1) ** 1.3), v = d.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    return i.forEach((E, _) => {
      const S = d.createOscillator(), M = d.createGain(), L = d.currentTime + 0.05 + _ * 0.8;
      v ? S.setPeriodicWave(v) : S.type = "triangle", S.frequency.value = Na(E), M.gain.setValueAtTime(0, L), M.gain.linearRampToValueAtTime(0.22, L + 0.012), M.gain.exponentialRampToValueAtTime(1e-3, L + 0.7), S.connect(M), M.connect(h), S.start(L), S.stop(L + 0.72), l && this.noteTimers.push(setTimeout(() => {
        u === this.token && l(_);
      }, 50 + _ * 800));
    }), !await new Promise((E) => {
      this.settle = E, this.timer = setTimeout(() => E(!0), i.length * 800 + 350);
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
    const h = this.token, m = this.provide();
    if (await Ta(m), h !== this.token) return !1;
    const v = 60 / Math.max(40, Math.min(140, l)), x = m.createGain();
    x.connect(m.destination), this.master = x;
    const E = Array.from({ length: 12 }, (O, T) => 1 / (T + 1) ** 1.3), _ = m.createPeriodicWave?.(
      new Float32Array([0, ...E.map(() => 0)]),
      new Float32Array([0, ...E])
    ), S = m.currentTime + 0.05;
    let M = 0;
    return i.forEach((O, T) => {
      if (!Number.isFinite(O.beat) || O.beat < 0 || !Number.isFinite(O.duration) || O.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const C = S + O.beat * v, H = O.duration * v, G = C + Math.max(0.08, H * 0.94), b = m.createOscillator(), te = m.createGain();
      _ ? b.setPeriodicWave(_) : b.type = "triangle", b.frequency.value = Na(O.midi), te.gain.setValueAtTime(0, C), te.gain.linearRampToValueAtTime(0.22, C + 0.012), te.gain.exponentialRampToValueAtTime(1e-3, G - 0.01), b.connect(te), te.connect(x), b.start(C), b.stop(G), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(T);
      }, 50 + O.beat * v * 1e3));
      const ae = i[T + 1]?.beat ?? 1 / 0;
      d && ae > O.beat + O.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && d();
      }, 50 + O.beat * v * 1e3 + H * 1e3)), M = Math.max(M, O.beat + O.duration);
    }), !await new Promise((O) => {
      this.settle = O, this.timer = setTimeout(() => O(!0), 50 + M * v * 1e3 + 150);
    }) || h !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], x.disconnect(), this.master = void 0, !0);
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
    if (await Ta(h), d !== this.token) return !1;
    const m = h.createGain();
    m.connect(h.destination), this.master = m;
    const v = Array.from({ length: 12 }, (T, C) => 1 / (C + 1) ** 1.3), x = h.createPeriodicWave?.(new Float32Array([0, ...v.map(() => 0)]), new Float32Array([0, ...v]));
    let E = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (T) => {
      d === this.token && Number.isFinite(T) && (E = 60 / Math.max(40, Math.min(140, T)));
    };
    const _ = 1.6;
    let S = h.currentTime + 0.05, M = 0;
    const L = [], O = () => {
      if (d === this.token) {
        if (S < h.currentTime - 0.02) {
          const T = Math.ceil((h.currentTime - S) / E);
          S += T * E, M = (M + T) % i.length, L.length = 0;
        }
        for (; S < h.currentTime + _; ) {
          const T = i[M], C = M, H = S, G = h.createOscillator(), b = h.createGain();
          x ? G.setPeriodicWave(x) : G.type = "triangle", G.frequency.value = Na(T), b.gain.setValueAtTime(0, H), b.gain.linearRampToValueAtTime(0.22, H + 0.012), b.gain.exponentialRampToValueAtTime(1e-3, H + E * 0.975), G.connect(b), b.connect(m), G.start(H), G.stop(H + E * 0.985), L.push({ at: H, index: C }), S += E, M = (M + 1) % i.length;
        }
        for (; L.length && L[0].at <= h.currentTime + 0.01; ) {
          const T = L.shift();
          l?.(T.index);
        }
      }
    };
    return O(), this.loopTick = setInterval(O, 25), new Promise((T) => {
      this.settle = T;
    });
  }
}
const qh = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), Yh = 0.25;
class Ic {
  constructor(i) {
    this.opts = i;
  }
  opts;
  onset = new Kc();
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
  feed(i, l) {
    const { minRms: u, stabilityMs: d, releaseMs: h = 120, gapMs: m = 80 } = this.opts, v = i.rms < u, x = this.onset.feed(i.rms, l, u);
    if (v ? (this.quietSince ??= l, l - this.quietSince >= h && this.arm("quiet")) : (this.quietSince = null, x && this.arm("onset")), this.notePeak = Math.max(this.notePeak, i.rms), i.status !== "pitch" || i.midi === void 0)
      return this.current && l - this.current.seen > m && (this.current = null), this.reason = i.status === "pitch" ? "unclear" : i.status, null;
    const E = i.midi;
    let _ = this.armedBy;
    if (!this.armed) {
      const L = this.previous;
      if (!L || E === L.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (qh.has(Math.abs(E - L.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (i.rms < L.peak * Yh)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      _ = "pitch-change";
    }
    (!this.current || this.current.midi !== E) && (this.current = { midi: E, since: l, seen: l, armedBy: _ }, _ === "pitch-change" && (this.notePeak = i.rms)), this.current.seen = l;
    const S = l - this.current.since;
    if (S < d)
      return this.reason = "stabilizing", null;
    const M = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: E, peak: this.notePeak }, this.last = { midi: E, at: l, armedBy: M }, this.count++, this.reason = null, { midi: E, frequency: i.frequency ?? 0, cents: i.cents ?? 0, clarity: i.clarity ?? 0, timestamp: l, heldMs: S, armedBy: M };
  }
  arm(i) {
    this.armed = !0, this.armedBy = i, this.current = null, this.notePeak = 0;
  }
}
const qn = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function Xh(o, i, l) {
  return (u) => {
    const d = i.feed(u, l());
    o.onFrame(u, i.state()), d && o.onStable(d);
  };
}
class qc {
  mic = new Qh();
  player = new Ac();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new Ac();
  minRms = qn.minRms;
  detector = new Ic({ minRms: qn.minRms, stabilityMs: qn.stabilityMs });
  async openMic(i, l) {
    this.detector = new Ic({ minRms: this.minRms, stabilityMs: qn.stabilityMs });
    const u = Xh(i, this.detector, () => performance.now());
    return this.mic.start(l, { ...qn, minRms: this.minRms, onFrame: u }, i.onEnded);
  }
  async listDevices() {
    return (await Lh()).filter((l) => l.deviceId !== "default" && l.deviceId !== "communications").map((l, u) => ({ id: l.deviceId, label: l.label || `Äänitulo ${u + 1}` }));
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
  playModel(i, l) {
    return this.player.play(i, l);
  }
  stopModel() {
    this.player.stop(), this.strings.stop();
  }
  stopReference() {
    this.player.stop();
  }
  // Uusi painallus katkaisee edellisen sävelen: sama sävel kahdesti kuuluu kahtena näppäyksenä.
  pluck(i) {
    this.strings.play([i]).catch(() => {
    });
  }
}
const ke = (o) => _h(o, !1, !0), Jh = [64, 59, 55, 50, 45, 40], Yc = [0, 1, 2, 3, 4, 5], Zh = 0, ep = 5, Sr = {
  guided: { autoplay: !0, showNotes: !0, memoryHints: !0, label: "Opastettu" },
  memory: { autoplay: !0, showNotes: !1, memoryHints: !0, label: "Muistista" },
  challenge: { autoplay: !0, showNotes: !1, memoryHints: !1, label: "Haaste" }
}, Gn = (o, i, l, u) => ({
  id: o,
  title: i,
  tip: u,
  spots: l.map(([d, h]) => ({ string: d, fret: h })),
  midi: l.map(([d, h]) => Jh[d] + h)
}), Qn = (o, i) => i.map((l) => [o, l]), di = 1, Ms = 2, As = 59, hi = Gn("opastus", "Opastus: kaksi säveltä", Qn(di, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), De = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [di], instruction: "Soita riffi B-kieleltä.", guidance: "guided", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    Gn("b-kaari", "Ensimmäinen kaiku", Qn(di, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    Gn("b-vaihto", "Edestakaisin", Qn(di, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    Gn("b-takaisin", "Kaari takaisin", Qn(di, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [Ms], instruction: "Soita riffi G-kieleltä.", guidance: "guided", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    Gn("g-nousu", "G-kielen kaari", Qn(Ms, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    Gn("g-toisto", "Kaksi samaa", Qn(Ms, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    Gn("g-hyppy", "Hyppy alas", Qn(Ms, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
], Wt = De.flatMap((o) => o.riffs), Xc = (o) => De.find((i) => i.riffs.some((l) => l.id === o));
function Jc(o) {
  const i = Xc(o), l = i?.riffs.find((u) => u.id === o);
  return i && l ? { level: i, riff: l, number: i.riffs.indexOf(l) + 1 } : void 0;
}
const $a = (o) => `${Ls[o.string]}-kieli, ${o.fret === 0 ? "vapaa kieli" : `${o.fret}. nauha`}`;
class La {
  constructor(i, l, u) {
    if (this.round = l, this.input = u, !i.length || i.some((d) => !Number.isInteger(d))) throw new Error("Säveljonossa pitää olla vähintään yksi kokonaislukuinen MIDI-sävel.");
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
    const l = this.position, u = this.expected[l], d = i.midi;
    if (d === u) {
      const m = this.slots[l] === "red" ? "yellow" : "green";
      return this.slots[l] = m, this.position++, { type: "accepted", index: l, midi: d, complete: this.complete, mark: m };
    }
    const h = ((d - u) % 12 + 12) % 12 === 0;
    return this.wrongs++, h && this.octaves++, this.slots[l] = "red", { type: "wrong", index: l, expected: u, played: d, octave: h };
  }
}
const tp = 3;
class np {
  constructor(i, l) {
    this.input = l, this.expected = [...i], this.known = this.expected.map(() => !1);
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
    return this.failed >= tp;
  }
  /** Paikkakohtaiset muistivihjeet: MIDI-korkeus näytettäväksi tai null. Tyhjä ennen kolmatta epäonnistumista. */
  get memory() {
    return this.expected.map((i, l) => this.memoryActive && this.known[l] ? i : null);
  }
  get attempt() {
    return this.current;
  }
  /** Uusi yritys: edellisen yrityksen vihreät paikat muistetaan (myös kesken jääneestä). */
  start(i) {
    return this.absorb(), this.current = new La(this.expected, i, this.input), this.current;
  }
  /** Loppuun soitettu yritys: palauttaa läpäisyn. Epäonnistunut kasvattaa laskuria kerran. */
  finish() {
    const i = this.current;
    return i?.complete ? (this.absorb(), this.current = null, i.flawless || this.failed++, i.flawless) : !1;
  }
  absorb() {
    this.current?.marks.forEach((i, l) => {
      i === "green" && (this.known[l] = !0);
    });
  }
}
class rp {
  constructor(i = 250, l = 150, u = 1500) {
    this.minMs = i, this.quietMs = l, this.maxMs = u;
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
  feed(i, l) {
    if (this.startedAt === null) return "settling";
    i ? this.quietSince ??= l : this.quietSince = null;
    const u = l - this.startedAt;
    return u >= this.minMs && this.quietSince !== null && l - this.quietSince >= this.quietMs ? (this.startedAt = null, "ready-quiet") : u >= this.maxMs ? (this.startedAt = null, "ready-timeout") : "settling";
  }
  cancel() {
    this.startedAt = null, this.quietSince = null;
  }
}
const Ma = ["practice", "success", "retry"], Cs = (o) => o.midi.map(() => "pending"), ft = "board";
class ip {
  constructor(i, l, u = () => performance.now()) {
    this.audio = i, this.store = l, this.clock = u;
    const d = this.position();
    this.state = {
      phase: "home",
      ...d,
      guidance: d.level.guidance,
      index: 0,
      memory: [],
      failedAttempts: 0,
      playing: null,
      modelPlaying: !1,
      notesShown: !1,
      hint: !1,
      feedback: null,
      audioError: "",
      achievement: null,
      ...this.progressPatch()
    };
  }
  audio;
  store;
  clock;
  state;
  listeners = /* @__PURE__ */ new Set();
  modelOp = 0;
  round = 0;
  series = null;
  seriesRiff = null;
  takeStart = null;
  /** Mallin kuuntelut pelaajan pyynnöstä edellisen oton jälkeen (kirjataan seuraavan oton tulokseen). */
  listens = 0;
  takeListens = 0;
  /** Tallennettu kohta: opastus, kotitreenin seuraava riffi tai läpäisty kotitreeni. */
  position() {
    const i = this.store.level(ft);
    if (!this.store.data.tutorialDone) return { riff: hi, tutorial: !0, level: De[0], riffNumber: 1, marks: Cs(hi) };
    const l = this.store.currentRiff(ft) ?? i.riffs[i.riffs.length - 1];
    return { riff: l, tutorial: !1, level: i, riffNumber: i.riffs.indexOf(l) + 1, marks: Cs(l) };
  }
  progressPatch() {
    return { completedLevels: this.store.completedLevels(ft), unlockedLevels: this.store.unlockedLevels(ft), passedInRun: [...this.store.run(ft).passed] };
  }
  // ---- tilaus (React: useSyncExternalStore) ----
  subscribe = (i) => (this.listeners.add(i), () => {
    this.listeners.delete(i);
  });
  getState = () => this.state;
  set(i) {
    this.state = { ...this.state, ...i }, this.listeners.forEach((l) => l());
  }
  /** Yhden riffin saavutukset virtuaalikitaralla. */
  record(i) {
    return Zc(this.store, i);
  }
  // ---- aloitus ja kotitreenit ----
  /** Pelaa: opastus, kesken oleva kotitreeni tai sen onnittelunäkymä. Malli soi heti. */
  play() {
    this.beginRiff();
  }
  /** Pelin aloitusnäkymä: kotitreenit ja eteneminen. Kaikki pysähtyy; edistyminen on jo tallennettu. */
  home() {
    this.silence(), this.series = null;
    const i = this.position();
    this.set({
      phase: "home",
      ...i,
      guidance: i.level.guidance,
      feedback: null,
      audioError: "",
      achievement: null,
      index: 0,
      hint: !1,
      notesShown: !1,
      memory: [],
      failedAttempts: 0,
      ...this.progressPatch()
    });
  }
  /**
   * Valitse kotitreeni: läpäisty, nykyinen tai seuraava avattu. Nykyinen jatkuu siitä, mihin jäätiin;
   * muu kotitreeni (tai restart) alkaa ensimmäisestä riffistä. Läpäistyt kotitreenit säilyvät aina.
   */
  chooseLevel(i, l = !1) {
    !["home", "level-complete"].includes(this.state.phase) || !this.store.unlockedLevels(ft).includes(i) || ((l || i !== this.store.run(ft).level) && this.store.startLevel(ft, i), this.store.finishTutorial(), this.beginRiff());
  }
  // ---- riffi: harjoittelu ----
  /** Kaikki ääni pois (riffin vaihto, valikko, sivulta poistuminen). Myöhässä palaava malli ohitetaan. */
  silence() {
    ++this.modelOp, this.audio.stopModel(), (this.state.modelPlaying || this.state.playing !== null) && this.set({ modelPlaying: !1, playing: null });
  }
  /** Avaa tallennetun kohdan riffin harjoitteluun ja soittaa mallin heti (opastustason mukaan). */
  beginRiff() {
    this.silence();
    const i = this.position();
    if (!i.tutorial && this.store.currentRiff(ft) === null) {
      this.showLevelComplete();
      return;
    }
    const l = i.tutorial ? hi : i.riff;
    (this.seriesRiff !== l.id || !this.series) && this.newSeries(l), this.listens = 0;
    const u = i.level.guidance;
    this.set({
      ...i,
      riff: l,
      guidance: u,
      riffNumber: i.tutorial ? 1 : i.level.riffs.indexOf(l) + 1,
      index: 0,
      marks: Cs(l),
      memory: this.memory(u, l),
      failedAttempts: this.series.failedAttempts,
      hint: !1,
      notesShown: Sr[u].showNotes,
      feedback: null,
      audioError: "",
      achievement: null,
      ...this.progressPatch()
    }), this.enterPractice(Sr[u].autoplay);
  }
  newSeries(i) {
    this.series = new np(i.midi, ft), this.seriesRiff = i.id;
  }
  /** Muistivihjeet vain, jos opastustaso sallii automaattiset muistivihjeet. */
  memory(i = this.state.guidance, l = this.state.riff) {
    return Sr[i].memoryHints && this.series ? this.series.memory : l.midi.map(() => null);
  }
  enterPractice(i) {
    this.set({ phase: "practice", hint: !1 }), i && this.playModel(!0);
  }
  /**
   * Harjoittele vielä / Harjoittele lisää: takaisin vapaaseen harjoitteluun.
   * Kesken olevaa ottoa ei kirjata (ei tulosta, ei epäonnistunutta yritystä). Tuloksen jälkeen malli
   * soi heti uudelleen; kesken oton palatessa ei, koska pelaaja haluaa yleensä kokeilla säveliä.
   */
  practiceMore() {
    const i = this.state.phase;
    ["take", "success", "retry"].includes(i) && (this.set({ index: 0, marks: Cs(this.state.riff), feedback: null, achievement: null, notesShown: Sr[this.state.guidance].showNotes }), this.enterPractice(i !== "take"));
  }
  /** Näytä / piilota harjoittelun sävelet ja otelautapaikat. Ei vaikuta tähtiin. */
  toggleNotes() {
    this.state.phase === "practice" && this.set({ notesShown: !this.state.notesShown });
  }
  // ---- mallisoitto ----
  /**
   * Kuuntele riffi / Pysäytä (sama painike) harjoittelussa ja tuloksen jälkeen. Ei koskaan aloita ottoa.
   * Kesken arvioitavan oton mallia ei soiteta: otto soitetaan muistista.
   */
  listen() {
    if (this.state.modelPlaying) {
      this.stopListening();
      return;
    }
    Ma.includes(this.state.phase) && this.playModel(!1);
  }
  stopListening() {
    this.state.modelPlaying && (++this.modelOp, this.audio.stopReference(), this.set({ modelPlaying: !1, playing: null }));
  }
  async playModel(i) {
    const l = ++this.modelOp;
    !i && this.state.phase === "practice" && this.listens++, this.audio.stopReference(), this.set({ modelPlaying: !0, playing: null, audioError: "" });
    let u;
    try {
      u = await this.audio.playModel(this.state.riff.midi, (d) => {
        l === this.modelOp && this.set({ playing: d });
      });
    } catch (d) {
      if (l !== this.modelOp) return;
      this.set({ modelPlaying: !1, playing: null, audioError: bc(d) + (i ? " Selain ei ehkä salli automaattista toistoa: paina Kuuntele riffi." : "") + " Voit harjoitella myös sävelvihjeiden avulla." });
      return;
    }
    l !== this.modelOp || !u || this.set({ playing: null, modelPlaying: !1 });
  }
  // ---- arvioitava otto ----
  /**
   * Nyt riffataan! Pysäyttää mallin, piilottaa vastaukset, aloittaa uuden arvioitavan oton ensimmäisestä
   * sävelestä. Malli ei soi; pelaaja aloittaa itse. Harjoittelun painallukset eivät koskaan kuulu ottoon.
   */
  startTake() {
    if (!Ma.includes(this.state.phase)) return;
    this.state.modelPlaying && (++this.modelOp, this.audio.stopReference()), this.series || this.newSeries(this.state.riff);
    const i = this.series.start(++this.round);
    this.takeListens = this.listens, this.listens = 0, this.takeStart = this.clock(), this.set({
      phase: "take",
      modelPlaying: !1,
      playing: null,
      notesShown: !1,
      hint: !1,
      feedback: null,
      achievement: null,
      audioError: "",
      index: 0,
      marks: i.marks,
      memory: this.memory(),
      failedAttempts: this.series.failedAttempts
    });
  }
  /** Yritä uudelleen tuloksen jälkeen: uusi otto heti, ilman mallia. */
  retry() {
    (this.state.phase === "retry" || this.state.phase === "success" && !this.state.tutorial) && this.startTake();
  }
  get checker() {
    return this.series?.attempt ?? null;
  }
  /**
   * Virtuaalikitaran painallus. Jokainen painallus soi ja on täsmälleen yksi syötetapahtuma, joten
   * sama sävel kahdesti (A–A) on kaksi painallusta. Vain arvioitavassa otossa painallus tarkistetaan;
   * harjoittelussa ja tuloksen jälkeen se soi (myös mallin aikana) eikä muuta mitään.
   */
  tap(i) {
    const l = this.state.phase;
    return l !== "take" && !Ma.includes(l) ? null : (this.audio.pluck(i), l === "take" ? this.answer(i) : "free");
  }
  answer(i) {
    const l = this.checker;
    if (!l) return "free";
    const u = l.feed({ midi: i, round: this.round, input: ft }), d = l.expected.length;
    return u.type === "accepted" ? (this.set({ index: u.index + 1, marks: l.marks, feedback: { tone: "good", text: u.mark === "yellow" ? `${ke(i)} löytyi (${u.index + 1}/${d}). Kohta korjattiin, joten pallukka on keltainen.` : `${ke(i)} oikein (${u.index + 1}/${d}).` } }), u.complete && this.finish(l), "right") : u.type === "wrong" ? (this.set({ marks: l.marks, feedback: { tone: "bad", text: "Väärä sävel. Kokeile uudelleen." } }), "wrong") : "free";
  }
  /** Otto soitettu loppuun. Kirjataan kerran. */
  finish(i) {
    const l = this.state.riff, u = this.series.finish(), d = this.series.failedAttempts, h = this.round;
    this.store.record({
      riff: l.id,
      input: ft,
      hint: i.hintUsed,
      passed: u,
      wrong: i.wrongCount,
      octave: i.octaveCount,
      replays: this.takeListens,
      ms: Math.max(0, Math.round(this.clock() - (this.takeStart ?? this.clock()))),
      at: Date.now()
    }, (m) => {
      this.round === h && this.state.phase === "take" && this.showResult(l, i, u, d, m);
    });
  }
  showResult(i, l, u, d, h) {
    if (this.set({ ...this.progressPatch(), failedAttempts: d }), i.id === hi.id) {
      u && (this.series = null), this.set({ phase: u ? "success" : "retry", feedback: { tone: u ? "good" : "info", text: u ? `Hienoa! Opastus on tehty. Seuraavaksi ${De[0].name}: kolme riffiä ${De[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Soitit opastuksen loppuun. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä – yritä uudelleen tai harjoittele lisää." } });
      return;
    }
    const m = { flawless: u, wrong: l.wrongCount, firstPass: h.firstPass, firstStar: h.firstStar, newBest: h.newBest };
    if (!u) {
      const x = Sr[this.state.guidance].memoryHints && this.series.memoryActive;
      this.set({ phase: "retry", achievement: m, feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä – suoraan uudella otolla tai harjoittelemalla ensin lisää." + (h.newBest ? ` Uusi ennätys: ${lp(l.wrongCount)}.` : "") + (x ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa otossa." : "") } });
      return;
    }
    this.newSeries(i);
    const v = this.record(i.id);
    this.set({ phase: "success", achievement: m, feedback: { tone: "good", text: l.hintUsed ? `Virheetön, vihjeen kanssa! Riffi läpäisty.${v.star ? "" : " Soita uudelleen ilman otossa pyydettyä vihjettä, niin saat tähden."}` : `Virheetön! Kaikki pallukat vihreinä – riffi läpäisty.${h.firstStar ? " Sait tähden." : ""}` } });
  }
  showLevelComplete() {
    const i = this.store.level(ft);
    this.set({ phase: "level-complete", level: i, guidance: i.guidance, ...this.progressPatch(), feedback: null, hint: !1, achievement: null, audioError: "" });
  }
  // ---- sivutoiminnot ----
  /** Arvioitavan oton Vihje: sävelet ja paikat näkyviin. Kirjataan tulokseen (ei tähteä). */
  toggleHint() {
    if (this.state.phase !== "take") return;
    const i = !this.state.hint;
    i && this.checker?.useHint(), this.set({ hint: i });
  }
  /** Välilehti taustalle: malli pysähtyy; harjoittelu tai otto säilyy. */
  hidden() {
    this.stopListening();
  }
  /** Seuraava riffi (läpäisyn jälkeen); kotitreenin kolmannen jälkeen onnittelunäkymä. */
  next() {
    this.state.phase === "success" && this.beginRiff();
  }
  /** Onnittelunäkymästä: seuraava kotitreeni. Ei koskaan automaattisesti. */
  continueLevel() {
    if (this.state.phase !== "level-complete") return;
    const i = this.state.level.number + 1;
    De.some((l) => l.number === i) && (this.store.startLevel(ft, i), this.beginRiff());
  }
  /** Onnittelunäkymästä: sama kotitreeni alusta. */
  repeatLevel(i = this.state.level.number) {
    this.state.phase === "level-complete" && (this.store.startLevel(ft, i), this.beginRiff());
  }
  /** Sivulta poistuttaessa: kaikki ääni pysähtyy, myöhässä palaavat tapahtumat ohitetaan. */
  dispose() {
    this.silence();
  }
}
function Zc(o, i) {
  const l = o.data.stats.board[i];
  return { passed: (l?.passed ?? 0) > 0, star: (l?.solo ?? 0) > 0, best: l?.best ?? null, done: l?.done ?? 0 };
}
function sp(o) {
  const i = De.flatMap((l) => l.riffs).map((l) => Zc(o, l.id));
  return {
    level: o.run(ft).level,
    completed: o.completedLevels(ft),
    passed: i.filter((l) => l.passed).length,
    stars: i.filter((l) => l.star).length,
    total: i.length,
    started: o.data.tutorialDone || i.some((l) => l.done > 0)
  };
}
const lp = (o) => o === 1 ? "vain yksi väärä sävel" : `vain ${o} väärää säveltä`, yi = "writes", ef = "writeRevision", tf = 2e3;
let kr;
function ap() {
  if (kr) return kr;
  const o = new Promise((i) => {
    try {
      const l = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      let u = !1;
      l.onupgradeneeded = () => l.result.createObjectStore(yi), l.onsuccess = () => {
        const d = l.result;
        if (u) {
          d.close();
          return;
        }
        d.onversionchange = d.onclose = () => {
          d.close(), kr = void 0;
        }, i(d);
      }, l.onerror = () => i(null), l.onblocked = () => {
        u = !0, i(null);
      };
    } catch {
      i(null);
    }
  });
  return kr = o, o.then((i) => {
    !i && kr === o && (kr = void 0);
  }), o;
}
function Ca(o) {
  try {
    const i = JSON.parse(o ?? "null"), l = i?.[ef];
    return { version: i?.version, revision: Number.isSafeInteger(l) && l > 0 ? l : void 0 };
  } catch {
    return {};
  }
}
function Pa(o, i) {
  return i === void 0 ? o : { ...o, [ef]: i };
}
function op(o, i, l) {
  setTimeout(() => {
    try {
      const d = o.transaction(yi, "readwrite").objectStore(yi), h = d.get(i);
      h.onsuccess = () => {
        h.result?.revision === l && d.delete(i);
      };
    } catch {
    }
  }, tf);
}
async function Ra(o, i, l, u) {
  let d = !1, h = !1;
  function m(x, E) {
    return h = !0, l(x, E);
  }
  async function v() {
    d = !0;
    const x = await ap();
    if (x && await new Promise((E, _) => {
      try {
        const S = x.transaction(yi, "readwrite");
        let M;
        S.oncomplete = () => {
          M !== void 0 && op(x, o, M), E();
        }, S.onabort = () => E();
        const L = S.objectStore(yi), O = L.get(o);
        O.onsuccess = () => {
          try {
            const T = O.result, C = i(), { revision: H, version: G } = Ca(C), b = Date.now(), te = T && b >= T.writtenAt && b - T.writtenAt <= tf, ae = te && C !== null && (H === void 0 ? C === T.predecessor : H < T.revision && G === Ca(T.raw).version), xe = Math.max(T?.revision ?? 0, H ?? 0) + 1, oe = m(ae ? T.raw : C, xe);
            if (oe !== void 0) {
              const V = ae ? T.predecessor : H === void 0 ? C ?? void 0 : void 0;
              L.put({ revision: xe, raw: oe, predecessor: V, writtenAt: b }, o), M = xe;
            } else T && (!te || C === null) && L.delete(o);
          } catch (T) {
            _(T), S.abort();
          }
        };
      } catch {
        E();
      }
    }), !h) {
      const E = i();
      m(E, (Ca(E).revision ?? 0) + 1);
    }
  }
  if (!u) return v();
  try {
    await u.request(o, v);
  } catch (x) {
    if (d) throw x;
    await v();
  }
}
const up = 4e3, Oc = 12, cp = 1500;
function fp(o, i) {
  const l = o.left + o.stickyLeft, u = o.right;
  let d = 0;
  if (i.left < l ? d = i.left - l - Oc : i.right > u && (d = i.right - u + Oc), d === 0) return null;
  const h = Math.max(0, Math.min(o.maxScroll, o.scrollLeft + d));
  return Math.abs(h - o.scrollLeft) < 1 ? null : h;
}
function dp(o, i) {
  return i.right <= o.left + o.stickyLeft || i.left >= o.right;
}
function hp(o, i, l, { stickySelector: u, enabled: d = !0, playback: h } = {}) {
  const m = ie.useRef(0), v = ie.useRef(!1), x = ie.useRef(""), E = ie.useRef(0), _ = ie.useRef(h);
  ie.useEffect(() => {
    const S = o.current;
    if (!S || !d) return;
    const M = () => {
      m.current = Date.now() + up;
    }, L = () => {
      v.current = !0, M();
    }, O = () => {
      v.current && (v.current = !1, M());
    }, T = (C) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(C.key) && M();
    };
    return S.addEventListener("pointerdown", L, { passive: !0 }), S.addEventListener("touchstart", L, { passive: !0 }), S.addEventListener("wheel", M, { passive: !0 }), S.addEventListener("keydown", T), window.addEventListener("pointerup", O, { passive: !0 }), window.addEventListener("pointercancel", O, { passive: !0 }), window.addEventListener("touchend", O, { passive: !0 }), window.addEventListener("touchcancel", O, { passive: !0 }), () => {
      S.removeEventListener("pointerdown", L), S.removeEventListener("touchstart", L), S.removeEventListener("wheel", M), S.removeEventListener("keydown", T), window.removeEventListener("pointerup", O), window.removeEventListener("pointercancel", O), window.removeEventListener("touchend", O), window.removeEventListener("touchcancel", O);
    };
  }, [o, d]), ie.useLayoutEffect(() => {
    const S = h !== void 0 && !!h && h !== _.current;
    _.current = h, S && !v.current && (m.current = 0);
  }, [h]), ie.useLayoutEffect(() => {
    h === void 0 && x.current === "" && l !== "" && Date.now() - E.current > cp && !v.current && (m.current = 0), x.current !== "" && l === "" && (E.current = Date.now()), x.current = l;
    const S = o.current;
    if (!S || !d || !l || v.current || Date.now() < m.current) return;
    const M = S.querySelector(i);
    if (!M || u && M.closest(u)) return;
    const L = S.getBoundingClientRect(), O = M.getBoundingClientRect(), T = u ? S.querySelector(u) : null, C = T && getComputedStyle(T).position === "sticky" ? T.getBoundingClientRect().width : 0, H = {
      left: L.left,
      right: L.left + S.clientWidth,
      scrollLeft: S.scrollLeft,
      maxScroll: S.scrollWidth - S.clientWidth,
      stickyLeft: C
    }, G = fp(H, O);
    if (G === null) return;
    const te = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || dp(H, O);
    typeof S.scrollTo == "function" ? S.scrollTo({ left: G, behavior: te ? "auto" : "smooth" }) : S.scrollLeft = G;
  }, [o, i, l, u, d, h]);
}
const pp = new Set(Er.neckStyle.markers), mp = Er.STRING_NAMES;
function Fc({ string: o }) {
  return /* @__PURE__ */ c.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ c.jsxs("span", { children: [
      o + 1,
      " · ",
      /* @__PURE__ */ c.jsx("strong", { children: mp[o] })
    ] }),
    o === 0 ? /* @__PURE__ */ c.jsx("small", { children: "ohuin" }) : o === 5 ? /* @__PURE__ */ c.jsx("small", { children: "paksuin" }) : null
  ] });
}
const vp = (o) => ({ "--string-thickness": 1.25 + o * 0.45 + "px" }), gp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function yp({ min: o, max: i }) {
  return /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
    /* @__PURE__ */ c.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - o + 1 }, (l, u) => {
      const d = o + u;
      return /* @__PURE__ */ c.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ c.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : pp.has(d) ? /* @__PURE__ */ c.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function kp({ area: o, marks: i = [], mutedStrings: l = [], disabled: u = !1, onAnswer: d, caption: h = "Otelauta", follow: m = "hints", playback: v }) {
  const { strings: x, min: E, max: _ } = o, S = Math.max(1, E), M = Math.max(0, _ - S + 1), L = ie.useMemo(() => {
    if (!M) return "";
    const V = 46, le = Er.neckStyle.rail + (S - 1) * V, we = Er.neckSurface({ count: _, cell: V, row: V, firstY: V / 2 }), Me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${le} 0 ${M * V} ${6 * V}" preserveAspectRatio="none">${we}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(Me)}")`;
  }, [S, M, _]), O = { "--cols": M, "--neck-surface": L }, [T, C] = ie.useState({ string: Math.min(...x), fret: E }), H = ie.useRef(null), G = new Map(i.map((V) => [fi(V), V])), b = i.map((V) => `${fi(V)}${V.kind}`).join(",");
  ie.useEffect(() => {
    if (m !== "hints") return;
    const V = H.current, le = V?.querySelector(".target, .anchor");
    V && le && !le.matches("th.open-fret") && (V.scrollLeft += le.getBoundingClientRect().left - V.getBoundingClientRect().left - V.clientWidth / 2 + le.clientWidth / 2);
  }, [b, m]), ie.useEffect(() => {
    m === "playing" && H.current && (H.current.scrollLeft = 0);
  }, [m, E, _]);
  const te = i.find((V) => V.kind === "playing");
  hp(H, ".playing", te ? fi(te) : "", { stickySelector: "tbody th", enabled: m === "playing", playback: v });
  const [ae, xe] = ie.useState({ left: !1, right: !1 });
  ie.useEffect(() => {
    const V = H.current;
    if (!V) return;
    const le = () => {
      const Me = V.scrollLeft > 2, Be = V.scrollLeft + V.clientWidth < V.scrollWidth - 2;
      xe(($e) => $e.left === Me && $e.right === Be ? $e : { left: Me, right: Be });
    };
    le(), V.addEventListener("scroll", le, { passive: !0 });
    const we = typeof ResizeObserver > "u" ? null : new ResizeObserver(le);
    return we?.observe(V), () => {
      V.removeEventListener("scroll", le), we?.disconnect();
    };
  }, [b, E, _]);
  const oe = x.includes(T.string) && T.fret >= E && T.fret <= _ ? T : { string: Math.min(...x), fret: E };
  return /* @__PURE__ */ c.jsxs("div", { className: "fret-wrap" + (ae.left ? " more-left" : "") + (ae.right ? " more-right" : ""), children: [
    (ae.left || ae.right) && /* @__PURE__ */ c.jsxs("p", { className: "fret-scroll-hint", children: [
      ae.left && /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      ae.left && ae.right ? "molemmilla puolilla" : ae.right ? "oikealla" : "vasemmalla",
      ae.right && /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: H, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ c.jsxs("table", { className: "practice-board note-board", style: O, children: [
      /* @__PURE__ */ c.jsxs("caption", { children: [
        h,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ c.jsx(yp, { min: S, max: _ }),
      /* @__PURE__ */ c.jsx("tbody", { children: Er.OPEN_PITCHES.map((V, le) => /* @__PURE__ */ c.jsxs("tr", { className: x.includes(le) ? "" : "unused", style: vp(le), children: [
        E > 0 && /* @__PURE__ */ c.jsxs("th", { scope: "row", "aria-label": `${le + 1}. kieli: ${Ls[le]}${l.includes(le) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ c.jsx(Fc, { string: le }),
          l.includes(le) && /* @__PURE__ */ c.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        Ch([le], E, _).map((we) => {
          const Me = G.get(fi(we)), Be = `${Ls[le]}-kieli, ${Th(we.fret)}`, $e = we.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ c.jsx($e, { scope: we.fret === 0 ? "row" : void 0, className: `${we.fret === 0 ? "open-fret " : ""}${Me ? Me.kind === "answer" ? "target" : Me.kind : ""}`, children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              type: "button",
              "data-string": le,
              "data-fret": we.fret,
              tabIndex: oe.string === le && oe.fret === we.fret ? 0 : -1,
              onFocus: () => C(we),
              onKeyDown: (Ae) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(Ae.key)) return;
                Ae.preventDefault();
                const We = [...x].sort((J, D) => J - D), Ve = We.indexOf(le), Te = Ae.key === "ArrowUp" ? We[Math.max(0, Ve - 1)] : Ae.key === "ArrowDown" ? We[Math.min(We.length - 1, Ve + 1)] : le, $ = Ae.key === "Home" ? E : Ae.key === "End" ? _ : Math.max(E, Math.min(_, we.fret + (Ae.key === "ArrowRight" ? 1 : Ae.key === "ArrowLeft" ? -1 : 0)));
                Ae.currentTarget.closest("table")?.querySelector(`button[data-string="${Te}"][data-fret="${$}"]`)?.focus();
              },
              disabled: u || !x.includes(le),
              "aria-label": Be + (Me ? `, ${gp[Me.kind]}${Me.label ? " " + Me.label : ""}` : ""),
              onClick: () => d?.(we),
              children: [
                we.fret === 0 && /* @__PURE__ */ c.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ c.jsx(Fc, { string: le }),
                  l.includes(le) && " ×"
                ] }),
                Me ? /* @__PURE__ */ c.jsx("span", { className: "dot", children: Me.label || "●" }) : null
              ]
            }
          ) }, we.fret);
        })
      ] }, le)) })
    ] }) })
  ] });
}
const Nr = {
  harjoitus: {
    title: "Riffiharjoitus – oikea kitara",
    tag: "Oikea kitara · Harjoittele",
    card: "Oikea kitara · Harjoittele",
    description: "Kuuntele riffejä, opettele sävelet ja harjoittele soittamista omalla kitarallasi.",
    action: "Avaa harjoitus"
  },
  peli: {
    title: "Riffikaiku-peli – virtuaalikitara",
    tag: "Virtuaalikitara · Pelaa",
    card: "Virtuaalikitara · Pelaa",
    description: "Kuuntele riffi ja toista se virtuaalikitaralla. Läpäise haasteita ja etene uusiin riffeihin.",
    action: "Avaa peli"
  }
}, xp = "kitaraharjoittelija.html?polku=otelauta";
function wp(o) {
  const i = new URLSearchParams(o).get("tila");
  return i === "harjoitus" || i === "peli" ? i : null;
}
function Fs(o) {
  const i = typeof location > "u" ? void 0 : location, l = new URLSearchParams(), u = new URLSearchParams(i?.search).get("aihe");
  o && l.set("tila", o), u && l.set("aihe", u);
  const d = l.toString(), h = i?.pathname.split("/").pop() || "riffikaiku.html", m = o ? "" : "./" + h;
  return d ? m + "?" + d : m;
}
const Sp = (o) => `${o ? Nr[o].title + " · " : ""}Riffikaiku (beta) – Musiikin kartta`, jp = { strings: Yc, min: Zh, max: ep, fixed: "" };
function ki({ mode: o }) {
  return /* @__PURE__ */ c.jsxs("nav", { className: "riff-crumbs", "aria-label": "Sijainti", children: [
    /* @__PURE__ */ c.jsxs("a", { className: "riff-back", href: xp, children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "←" }),
      " Takaisin harjoitusvalikkoon"
    ] }),
    o && /* @__PURE__ */ c.jsxs("ol", { children: [
      /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsx("a", { href: Fs(null), children: "Riffikaiku" }) }),
      /* @__PURE__ */ c.jsx("li", { "aria-current": "page", children: Nr[o].tag })
    ] })
  ] });
}
function Tr({ mode: o }) {
  return /* @__PURE__ */ c.jsx("p", { className: `riff-mode-tag ${o}`, "data-testid": "mode-tag", children: Nr[o].title });
}
function nf({ slots: o, label: i }) {
  return /* @__PURE__ */ c.jsx("ol", { className: "riff-slots", "aria-label": i, "data-testid": "slots", children: o.map((l, u) => /* @__PURE__ */ c.jsxs("li", { className: l.cls, "data-mark": l.mark, "aria-label": l.label, children: [
    /* @__PURE__ */ c.jsx("span", { className: "slot-note", "aria-hidden": "true", children: l.content }),
    l.symbol && /* @__PURE__ */ c.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: l.symbol })
  ] }, u)) });
}
function Aa(o, i, l = () => !0, u = (d) => String(d + 1)) {
  const d = /* @__PURE__ */ new Map();
  return o.spots.forEach((h, m) => {
    if (!l(m)) return;
    const v = { ...h, midi: o.midi[m] }, x = fi(v), E = d.get(x);
    d.set(x, { ...v, kind: i === m ? "playing" : E?.kind ?? "answer", label: E ? `${E.label}·${u(m)}` : u(m) });
  }), [...d.values()];
}
const Ep = ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"];
function rf({ focus: o, marks: i, disabled: l, onAnswer: u, caption: d }) {
  const h = o.length < Yc.length;
  return /* @__PURE__ */ c.jsxs("div", { className: `riff-board ${h ? "has-focus" : ""} ${o.map((m) => `focus-s${m}`).join(" ")}`, "data-testid": "board", children: [
    h && /* @__PURE__ */ c.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
      /* @__PURE__ */ c.jsx("span", { className: "swatch", "aria-hidden": "true" }),
      " Harjoituskieli: ",
      o.map((m) => `${Ls[m]}-kieli`).join(" ja "),
      o.length === 1 ? ` (${Ep[o[0]]})` : ""
    ] }),
    /* @__PURE__ */ c.jsx(kp, { area: jp, marks: i, disabled: l, onAnswer: u, caption: d })
  ] });
}
const Np = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, $c = { pending: "", red: "✗", green: "✓", yellow: "↻" }, _p = {
  practice: { title: "Harjoittele", text: "Kuuntele riffi ja etsi sen sävelet otelaudalta omaan tahtiin. Mitään ei vielä arvioida." },
  take: { title: "Sinun vuorosi!", text: "Soita riffi muistista. Painalluksesi tarkistetaan." },
  success: { title: "Riffi läpäisty!", text: "" },
  retry: { title: "Riffi soitettu loppuun", text: "" }
};
function Tp(o) {
  return o.riff.midi.map((i, l) => {
    const u = o.modelPlaying && o.playing === l;
    if (o.phase === "practice") {
      const x = o.notesShown;
      return {
        cls: `${x ? "shown" : "pending"}${u ? " model" : ""}`,
        mark: "pending",
        content: u ? "♪" : x ? ke(i) : "",
        label: `${l + 1}. sävel${x ? `: ${ke(i)}` : ""}${u ? ", soi nyt" : ""}`
      };
    }
    const d = o.marks[l] ?? "pending", h = (d === "pending" || d === "red") && l === o.index && o.phase === "take", m = d === "pending" && o.memory[l] != null, v = d === "green" || d === "yellow";
    return {
      cls: `${d}${h ? " current" : ""}${u ? " model" : ""}${m ? " memory" : ""}`,
      mark: d,
      content: v ? ke(i) : u ? "♪" : m ? ke(o.memory[l]) : $c[d] || (h ? "?" : ""),
      symbol: v ? $c[d] : void 0,
      label: `${l + 1}. sävel: ${Np[d]}${m ? `, muistivihje ${ke(o.memory[l])}` : ""}${h ? ", vuorossa" : ""}`
    };
  });
}
function Mp({ game: o, s: i }) {
  return i.tutorial ? null : /* @__PURE__ */ c.jsx("ol", { className: "riff-run", "aria-label": `${i.level.name}: läpäisty ${i.passedInRun.length}/${i.level.riffs.length} riffiä`, "data-testid": "run-progress", children: i.level.riffs.map((l, u) => {
    const d = i.passedInRun.includes(l.id), h = o.record(l.id).star, m = l.id === i.riff.id;
    return /* @__PURE__ */ c.jsx(
      "li",
      {
        className: `${d ? "passed" : ""}${m ? " current" : ""}`,
        "aria-label": `Riffi ${u + 1}: ${l.title}${d ? ", läpäisty" : ""}${h ? ", tähti" : ""}${m ? ", nyt" : ""}`,
        children: /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: d ? h ? "★" : "✓" : u + 1 })
      },
      l.id
    );
  }) });
}
function Cp({ s: o }) {
  const i = o.achievement;
  return !i || !(i.firstStar || i.newBest || i.flawless && i.firstPass) ? null : /* @__PURE__ */ c.jsxs("p", { className: "riff-achievement", "data-testid": "achievement", children: [
    i.firstStar ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "★ " }),
      "Tähti! Virheetön ilman vihjettä."
    ] }) : i.flawless && i.firstPass ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "✓ " }),
      "Ensimmäinen läpäisy!"
    ] }) : null,
    i.newBest && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      " Uusi ennätys: ",
      i.wrong === 0 ? "ei yhtään väärää säveltä" : i.wrong === 1 ? "vain yksi väärä sävel" : `vain ${i.wrong} väärää säveltä`,
      "."
    ] })
  ] });
}
function Pp({ game: o, s: i, titleRef: l, onHome: u }) {
  const [d, h] = ie.useState(null), m = ie.useRef(), v = ie.useRef(null), x = ie.useRef(i.phase);
  ie.useEffect(() => () => clearTimeout(m.current), []), ie.useEffect(() => {
    x.current !== i.phase && v.current?.focus(), x.current = i.phase, h(null);
  }, [i.phase, i.riff.id]);
  function E(te) {
    const ae = o.tap(te.midi);
    ae && (clearTimeout(m.current), h((xe) => ({ p: te, result: ae, n: (xe?.n ?? 0) + 1 })), m.current = setTimeout(() => h(null), 600));
  }
  const _ = i.riff.midi.length, S = _p[i.phase] ?? { title: "", text: "" }, M = i.phase === "practice", L = i.phase === "take", O = i.phase === "success" || i.phase === "retry", T = M && i.notesShown || L && i.hint, C = d ? [{
    ...d.p,
    kind: d.result === "right" ? "answer" : d.result === "wrong" ? "wrong" : "playing",
    label: d.result === "wrong" ? "✗" : ke(d.p.midi)
  }] : [], H = [...T ? Aa(i.riff, i.playing) : [], ...C], G = (te = !1) => /* @__PURE__ */ c.jsx("button", { type: "button", className: te ? "primary" : "", onClick: () => o.listen(), "aria-pressed": i.modelPlaying, "data-testid": "listen", children: i.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi" }), b = Sr[i.guidance];
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(ki, { mode: "peli" }),
    /* @__PURE__ */ c.jsxs("div", { className: `riff-panel riff-play stage-${i.phase}`, children: [
      /* @__PURE__ */ c.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ c.jsx(Tr, { mode: "peli" }),
        /* @__PURE__ */ c.jsx("h1", { id: "riff-title", ref: l, tabIndex: -1, "data-testid": "level-heading", children: i.tutorial ? `${De[0].name} · Opastus` : `${i.level.name} · Riffi ${i.riffNumber}/${i.level.riffs.length}` }),
        /* @__PURE__ */ c.jsx("p", { className: "riff-name", children: i.tutorial ? "Kaksi säveltä" : i.riff.title }),
        /* @__PURE__ */ c.jsx(Mp, { game: o, s: i })
      ] }),
      /* @__PURE__ */ c.jsxs("ol", { className: "riff-flow", "aria-label": "Riffin vaiheet", children: [
        /* @__PURE__ */ c.jsx("li", { "aria-current": M ? "step" : void 0, children: "Kuuntele ja harjoittele" }),
        /* @__PURE__ */ c.jsx("li", { "aria-current": L ? "step" : void 0, children: "Soita muistista" }),
        /* @__PURE__ */ c.jsx("li", { "aria-current": O ? "step" : void 0, children: "Tulos" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-turn", children: [
        /* @__PURE__ */ c.jsx("h2", { className: `riff-status ${L ? "turn" : i.phase === "success" ? "good" : ""}`, tabIndex: -1, ref: v, "data-testid": "riff-status", children: S.title }),
        S.text && /* @__PURE__ */ c.jsx("p", { className: "riff-stage-text", "data-testid": "stage-text", children: S.text }),
        !O && /* @__PURE__ */ c.jsx("p", { className: "riff-instruction", "data-testid": "instruction", children: i.level.instruction })
      ] }),
      /* @__PURE__ */ c.jsx(nf, { slots: Tp(i), label: M ? `Riffissä on ${_} säveltä` : `Ratkaistu ${i.index} / ${_} säveltä` }),
      !M && /* @__PURE__ */ c.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
        "Ratkaistu ",
        i.index,
        "/",
        _,
        L && i.memory.some((te) => te !== null) ? " · muistivihjeet käytössä" : ""
      ] }),
      O && /* @__PURE__ */ c.jsx(Cp, { s: i }),
      i.feedback && !M && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", "data-testid": "feedback", children: i.feedback.text }),
      i.audioError && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "alert", "data-testid": "audio-error", children: i.audioError }),
      M && /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-practice-actions", children: [
        G(),
        /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": i.notesShown, onClick: () => o.toggleNotes(), "data-testid": "toggle-notes", children: i.notesShown ? "Piilota sävelet" : "Näytä sävelet" })
      ] }),
      T && /* @__PURE__ */ c.jsxs("div", { className: "riff-hint", "data-testid": "hint", children: [
        /* @__PURE__ */ c.jsxs("p", { children: [
          /* @__PURE__ */ c.jsx("strong", { children: "Sävelet:" }),
          " ",
          i.riff.midi.map(ke).join(" – ")
        ] }),
        /* @__PURE__ */ c.jsx("p", { children: i.riff.tip }),
        L && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Otossa pyydetty vihje kirjataan: riffi voi silti mennä läpi, mutta tähteä ei tule." })
      ] }),
      /* @__PURE__ */ c.jsx(
        rf,
        {
          focus: i.level.strings,
          marks: H,
          disabled: !1,
          onAnswer: E,
          caption: L ? "Virtuaalikitara: soita riffi muistista – painallukset tarkistetaan" : "Virtuaalikitara: kokeile säveliä vapaasti (ei arvioida)"
        }
      ),
      M && /* @__PURE__ */ c.jsxs("div", { className: "riff-go", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary riff-go-button", onClick: () => o.startTake(), "aria-describedby": "riff-go-text", children: "Nyt riffataan!" }),
        /* @__PURE__ */ c.jsx("p", { id: "riff-go-text", className: "riff-help", children: "Nyt soitat riffin muistista. Painalluksesi tarkistetaan." }),
        b.showNotes === !1 && !i.notesShown && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Tällä tasolla sävelet ovat piilossa, kunnes avaat ne. Harjoittelun apu ei vaikuta tähtiin." })
      ] }),
      L && /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": i.hint, onClick: () => o.toggleHint(), children: i.hint ? "Piilota vihje" : "Vihje" }),
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => o.practiceMore(), children: "Harjoittele vielä" })
      ] }),
      O && /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        i.phase === "success" && /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary", onClick: () => o.next(), children: i.tutorial ? `Aloita ${De[0].name}` : "Seuraava riffi" }),
        !(i.phase === "success" && i.tutorial) && /* @__PURE__ */ c.jsx("button", { type: "button", className: i.phase === "retry" ? "primary" : "", onClick: () => o.retry(), children: "Yritä uudelleen" }),
        !(i.phase === "success" && i.tutorial) && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => o.practiceMore(), children: "Harjoittele lisää" }),
        G()
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", onClick: u, children: "Lopeta peli" }) })
    ] })
  ] });
}
const Rp = ["practice", "take", "success", "retry"], zc = (o) => `${De[o - 1]?.name ?? `Kotitreeni ${o}`} – ${De[o - 1]?.title ?? ""}`;
function Lp({ game: o, s: i, titleRef: l }) {
  const u = De.flatMap((S) => S.riffs).map((S) => o.record(S.id)), d = u.filter((S) => S.passed).length, h = u.filter((S) => S.star).length, m = De.find((S) => S.number === i.level.number) ?? De[0], v = !i.tutorial && i.passedInRun.length >= m.riffs.length, x = v ? De.find((S) => S.number === m.number + 1 && i.unlockedLevels.includes(S.number)) : void 0, E = i.tutorial ? "Aloita peli: lyhyt opastus" : x ? `Aloita: ${x.name} – ${x.title}` : v ? "Kaikki kotitreenit suoritettu – valitse uusinta" : `${d > 0 || i.passedInRun.length > 0 ? "Jatka" : "Aloita"}: ${m.name} · Riffi ${i.passedInRun.length + 1}/${m.riffs.length}`, _ = () => x ? o.chooseLevel(x.number) : o.play();
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": "home", "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(ki, { mode: "peli" }),
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx(Tr, { mode: "peli" }),
      /* @__PURE__ */ c.jsx("h1", { id: "riff-title", ref: l, tabIndex: -1, children: "Kuuntele ja toista" }),
      /* @__PURE__ */ c.jsx("p", { children: "Kuuntele riffi, harjoittele sen sävelet otelaudalla ja soita se sitten muistista. Riffi läpäistään, kun kaikki pallukat ovat vihreitä. Ei aikarajaa eikä elämiä – harjoitteluun pääsee aina takaisin." })
    ] }),
    /* @__PURE__ */ c.jsxs("dl", { className: "riff-score", "data-testid": "game-score", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("dt", { children: "Läpäistyt riffit" }),
        /* @__PURE__ */ c.jsxs("dd", { children: [
          d,
          "/",
          u.length
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          "Tähdet ",
          /* @__PURE__ */ c.jsx("small", { children: "(ilman vihjettä)" })
        ] }),
        /* @__PURE__ */ c.jsxs("dd", { children: [
          /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "★ " }),
          h,
          "/",
          u.length
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("dt", { children: "Kotitreenit" }),
        /* @__PURE__ */ c.jsxs("dd", { children: [
          i.completedLevels.length,
          "/",
          De.length
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary riff-play-button", onClick: _, children: E }) }),
    /* @__PURE__ */ c.jsx("h2", { children: "Kotitreenit" }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Jokainen kotitreeni harjoittaa yhtä kieltä kolmella riffillä. Seuraava avautuu, kun edellisen kaikki kolme riffiä on läpäisty." }),
    /* @__PURE__ */ c.jsx("ol", { className: "riff-levels", "data-testid": "levels", children: De.map((S) => {
      const M = i.completedLevels.includes(S.number), L = i.unlockedLevels.includes(S.number), O = i.level.number === S.number && !i.tutorial && !v;
      return /* @__PURE__ */ c.jsxs("li", { className: M ? "done" : L ? "open" : "locked", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsxs("strong", { children: [
            S.name,
            " – ",
            S.title
          ] }),
          /* @__PURE__ */ c.jsx("span", { children: M ? "suoritettu" : O ? "kesken" : L ? "avattu" : "lukittu – läpäise ensin edellinen kotitreeni" }),
          /* @__PURE__ */ c.jsx("span", { className: "riff-level-riffs", children: S.riffs.map((T) => {
            const C = o.record(T.id);
            return /* @__PURE__ */ c.jsxs("span", { className: C.star ? "star" : C.passed ? "passed" : "", children: [
              /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: C.star ? "★" : C.passed ? "✓" : "○" }),
              " ",
              T.title,
              /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: C.star ? ", läpäisty ilman vihjettä" : C.passed ? ", läpäisty" : ", ei vielä läpäisty" })
            ] }, T.id);
          }) })
        ] }),
        L && /* @__PURE__ */ c.jsx("button", { type: "button", className: O ? "primary" : "", onClick: () => o.chooseLevel(S.number, M && !O), children: O ? "Jatka" : M ? "Pelaa uudelleen" : "Aloita" })
      ] }, S.number);
    }) }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "Muiden kielten kotitreenit tulevat myöhemmin. Haluatko soittaa oikealla kitaralla? ",
      /* @__PURE__ */ c.jsx("a", { href: Fs("harjoitus"), children: "Riffiharjoitus – oikea kitara" }),
      "."
    ] })
  ] });
}
function Ap({ game: o }) {
  const i = ie.useSyncExternalStore(o.subscribe, o.getState), l = Rp.includes(i.phase) ? "play" : i.phase, u = ie.useRef(null), d = ie.useRef(null), h = ie.useRef(l);
  ie.useEffect(() => {
    h.current !== l && (l === "level-complete" ? d.current?.focus() : u.current?.focus()), h.current = l;
  }, [l]);
  const m = ie.useRef(i.riff.id);
  if (ie.useEffect(() => {
    m.current !== i.riff.id && l === "play" && u.current?.focus(), m.current = i.riff.id;
  }, [i.riff.id, l]), ie.useEffect(() => {
    const x = () => {
      document.visibilityState === "hidden" && o.hidden();
    }, E = () => o.dispose();
    return document.addEventListener("visibilitychange", x), window.addEventListener("pagehide", E), () => {
      document.removeEventListener("visibilitychange", x), window.removeEventListener("pagehide", E);
    };
  }, [o]), i.phase === "home") return /* @__PURE__ */ c.jsx(Lp, { game: o, s: i, titleRef: u });
  const v = () => o.home();
  if (i.phase === "level-complete") {
    const x = i.level.riffs.filter((E) => o.record(E.id).star).length;
    return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-mode": "peli", "aria-labelledby": "riff-cleared-title", children: [
      /* @__PURE__ */ c.jsx(ki, { mode: "peli" }),
      /* @__PURE__ */ c.jsx(Tr, { mode: "peli" }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-panel riff-cleared", "data-testid": "level-complete", children: [
        /* @__PURE__ */ c.jsx("p", { className: "riff-cleared-badge", "aria-hidden": "true", children: "★".repeat(x) + "☆".repeat(i.level.riffs.length - x) }),
        /* @__PURE__ */ c.jsx("h2", { id: "riff-cleared-title", tabIndex: -1, ref: d, children: "Onneksi olkoon!" }),
        /* @__PURE__ */ c.jsxs("p", { className: "riff-cleared-big", children: [
          zc(i.level.number),
          " suoritettu!"
        ] }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          "Läpäisit kaikki kolme riffiä virheettömästi. Tähtiä ",
          x,
          "/",
          i.level.riffs.length,
          x < i.level.riffs.length ? " – tähden saa, kun riffi menee virheettä ilman otossa pyydettyä vihjettä." : " – kaikki ilman vihjettä!"
        ] }),
        i.level.number < De.length ? /* @__PURE__ */ c.jsxs("p", { children: [
          "Seuraava kotitreeni on auki: ",
          zc(i.level.number + 1),
          "."
        ] }) : /* @__PURE__ */ c.jsx("p", { children: "Olet suorittanut kaikki nykyiset kotitreenit. Muiden kielten kotitreenit ovat tulossa." }),
        /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
          i.level.number < De.length && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "primary", onClick: () => o.continueLevel(), children: [
            "Jatka: ",
            De[i.level.number].name
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => o.repeatLevel(), children: "Pelaa uudelleen" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: v, children: "Pelin valikko" })
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ c.jsx(Pp, { game: o, s: i, titleRef: u, onHome: v });
}
const sf = 440, Ia = (o) => sf * 2 ** ((o - 69) / 12), Is = (o, i) => 1200 * Math.log2(o / i), Rs = 5, Ip = 100, Os = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], Op = (o) => {
  const i = [...o].sort((u, d) => u - d), l = i.length >> 1;
  return i.length % 2 ? i[l] : (i[l - 1] + i[l]) / 2;
}, Fp = (o) => Os.reduce((i, l) => Math.abs(Is(o, Ia(l.midi))) < Math.abs(Is(o, Ia(i.midi))) ? l : i);
class $p {
  constructor(i = 160, l = 5, u = 25, d = 0.35) {
    this.windowMs = i, this.minSamples = l, this.maxSpreadCents = u, this.smoothing = d;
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
    this.target = i === null ? null : Os.find((l) => l.midi === i) ?? null, this.smoothed = null;
  }
  get selected() {
    return this.target;
  }
  reset() {
    this.samples = [], this.smoothed = null;
  }
  feed(i, l) {
    const u = (i.status === "pitch" || i.status === "off-pitch") && i.frequency !== void 0 && i.frequency > 0;
    u && (this.samples.push({ at: l, frequency: i.frequency }), this.lastAt = l), this.samples = this.samples.filter((L) => l - L.at <= this.windowMs), !u && l - this.lastAt > this.windowMs && (this.smoothed = null);
    const d = this.target ?? Os[0];
    if (!this.samples.length)
      return { status: i.status === "silent" ? "no-signal" : "unreliable", target: d, auto: !this.target };
    const h = Op(this.samples.map((L) => L.frequency)), m = Is(Math.max(...this.samples.map((L) => L.frequency)), Math.min(...this.samples.map((L) => L.frequency))), v = this.samples[this.samples.length - 1].at - this.samples[0].at, x = this.target ?? Fp(h), E = Math.round(69 + 12 * Math.log2(h / sf));
    if (this.samples.length < this.minSamples || v < 100 || m > this.maxSpreadCents)
      return { status: "unreliable", target: x, auto: !this.target, frequency: h, heardMidi: E };
    const _ = Is(h, Ia(x.midi));
    if (Math.abs(_) > Ip)
      return this.smoothed = null, { status: "far", target: x, auto: !this.target, frequency: h, cents: _, heardMidi: E };
    this.smoothed = this.smoothed === null ? _ : this.smoothed + this.smoothing * (_ - this.smoothed);
    const S = this.smoothed;
    return { status: Math.abs(S) <= Rs ? "in-tune" : S < 0 ? "flat" : "sharp", target: x, auto: !this.target, frequency: h, cents: S, heardMidi: E };
  }
}
const zp = 1e3, Dp = 80;
class Bp {
  constructor(i, l, u = () => performance.now()) {
    this.audio = i, this.store = l, this.clock = u, this.state = {
      status: "off",
      error: "",
      closed: null,
      device: l.data.device,
      devices: [],
      micInfo: null,
      minRms: qn.minRms,
      noise: null,
      calibrating: !1,
      muted: null,
      heard: null,
      view: "practice",
      check: "waiting",
      notice: null,
      tuner: null,
      tunerTarget: null,
      diag: null
    };
  }
  audio;
  store;
  clock;
  state;
  listeners = /* @__PURE__ */ new Set();
  session = 0;
  open = !1;
  calibration = null;
  settler = new rp();
  settleTimer;
  tunerEngine = new $p();
  lastView = -1 / 0;
  routed = { count: 0, last: null };
  /** Harjoitus asettaa: käyttikö se näppäilyn. */
  onPluck = () => !1;
  /** Harjoitus asettaa: jokainen analyysikehys (epävarman tunnistuksen ja toistuvan sävelen ohjeet). */
  onFrame = () => {
  };
  subscribe = (i) => (this.listeners.add(i), () => {
    this.listeners.delete(i);
  });
  getState = () => this.state;
  get isOn() {
    return this.open && this.state.status === "on";
  }
  /** Voiko harjoitus juuri nyt arvioida näppäilyjä. */
  get listening() {
    return this.isOn && !this.state.calibrating && this.state.muted === null;
  }
  set(i) {
    this.state = { ...this.state, ...i }, this.listeners.forEach((l) => l());
  }
  /**
   * Avaa mikrofonin (lupa pyydetään tästä kutsusta, eli vain käyttäjän valinnasta) ja mittaa taustakohinan.
   * Palauttaa true, kun mikrofoni on auki.
   */
  async start() {
    this.closeStream(), this.cancelSettle();
    const i = ++this.session;
    this.set({ status: "permission", error: "", closed: null, heard: null, muted: null, notice: null });
    const l = {
      onFrame: (u, d) => {
        i === this.session && this.frame(u, d);
      },
      onStable: (u) => {
        i === this.session && this.stable(u);
      },
      onEnded: () => {
        i === this.session && this.stop("mic-lost");
      }
    };
    try {
      const u = await this.audio.openMic(l, this.state.device);
      return i !== this.session || !u ? !1 : (this.open = !0, this.set({ status: "on", micInfo: u, check: "waiting", tuner: null }), this.tunerEngine.reset(), this.startCalibration(), this.refreshDevices(), !0);
    } catch (u) {
      return i !== this.session || (this.open = !1, this.set({ status: "error", error: Gh(u), micInfo: null })), !1;
    }
  }
  /** Sulkee mikrofonin. Syy näytetään käyttäjälle (taustavälilehti, irrotettu laite). */
  stop(i = "user") {
    const l = this.open || this.state.status === "permission";
    this.session++, this.closeStream(), this.cancelSettle(), this.calibration = null, this.set({
      status: "off",
      error: "",
      closed: l ? i : this.state.closed,
      micInfo: null,
      heard: null,
      muted: null,
      calibrating: !1,
      diag: null,
      tuner: null,
      notice: null
    });
  }
  closeStream() {
    this.open && this.audio.closeMic(), this.open = !1;
  }
  /** Päivittää laitelistan (nimet näkyvät vasta luvan jälkeen). Kutsutaan myös devicechange-tapahtumasta. */
  async refreshDevices() {
    try {
      this.set({ devices: await this.audio.listDevices() });
    } catch {
    }
  }
  /** Äänitulon vaihto: vanha virta suljetaan ja uusi avataan; kohina mitataan uudelleen. */
  setDevice(i) {
    this.store.setDevice(i), this.set({ device: i }), (this.open || this.state.status === "permission") && this.start();
  }
  /** Mihin näkymään mikrofoni on kytketty. Viritin ja diagnostiikka eivät koskaan anna vastauksia. */
  setView(i) {
    i !== this.state.view && (i === "tuner" && (this.tunerEngine.reset(), this.tunerEngine.setTarget(this.state.tunerTarget)), this.open && this.audio.rearm(), this.set({ view: i, tuner: null, ...i === "check" && this.state.check === "waiting" && !this.state.calibrating ? { notice: Dc() } : {} }));
  }
  setTunerTarget(i) {
    this.tunerEngine.setTarget(i), this.set({ tunerTarget: i });
  }
  /** Taustakohinan mittaus: äänikynnys mitatun kohinan mukaan (sama menetelmä kuin Kitaraharjoittelijassa). */
  calibrate() {
    this.isOn && this.startCalibration();
  }
  startCalibration() {
    this.calibration = { start: this.clock(), samples: [] }, this.set({ calibrating: !0, notice: { tone: "info", text: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" } });
  }
  finishCalibration(i) {
    this.calibration = null;
    const l = bh(i), u = l.loud ? qn.minRms : l.threshold;
    this.audio.setMinRms(u), this.audio.rearm(), this.set({ calibrating: !1, minRms: u, noise: l, notice: l.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : this.state.view === "check" && this.state.check === "waiting" ? Dc() : null });
  }
  // ---- mallisoiton suojaus ----
  /** Malli alkaa soida: analyysi tauolle, jotta kaiuttimen ääni ei vastaa käyttäjän puolesta. */
  muteForOutput() {
    this.open && (this.cancelSettle(), this.audio.pauseAnalysis(), this.set({ muted: "model" }));
  }
  /**
   * Malli loppui: analyysi jatkuu, mutta näppäilyt välitetään vasta, kun kaiuttimen häntä on vaimentunut
   * (OutputSettler) tai viimeistään aikarajan jälkeen. Näppäilytunnistin nollataan.
   */
  unmuteAfterOutput() {
    if (!this.open || this.state.muted === null) {
      this.state.muted !== null && this.set({ muted: null });
      return;
    }
    this.audio.resumeAnalysis(), this.settler.start(this.clock()), this.set({ muted: "settling" });
    const i = this.session;
    this.settleTimer = setTimeout(() => {
      i === this.session && this.state.muted === "settling" && this.endSettle();
    }, this.settler.maxMs + 200);
  }
  endSettle() {
    this.cancelSettle(), this.open && this.audio.rearm(), this.set({ muted: null });
  }
  cancelSettle() {
    clearTimeout(this.settleTimer), this.settleTimer = void 0, this.settler.cancel();
  }
  /** Soimaan jäänyt ääni ei vastaa: seuraava näppäily vaatii uuden alukkeen tai vaimennuksen. */
  rearm() {
    this.open && this.audio.rearm();
  }
  // ---- mikrofonin tapahtumat ----
  frame(i, l) {
    const u = this.clock(), d = { status: i.status, midi: i.status === "pitch" || i.status === "off-pitch" ? i.midi : void 0 }, h = this.state.heard;
    (!h || h.status !== d.status || h.midi !== d.midi) && this.set({ heard: d }), this.calibration && (this.calibration.samples.push(i.rms), u - this.calibration.start >= zp && this.finishCalibration(this.calibration.samples)), this.state.muted === "settling" && this.settler.feed(i.status === "silent", u) !== "settling" && this.endSettle();
    const m = this.state.view, v = m === "tuner" ? this.tunerEngine.feed(i, u) : null, x = m === "diagnostics" || m === "check";
    (v || x) && u - this.lastView >= Dp && (this.lastView = u, this.set({ ...v ? { tuner: v } : {}, ...x ? { diag: { frame: i, pluck: l, minRms: this.state.minRms, routed: this.routed } } : {} })), m === "practice" && this.listening && this.onFrame(i, l, u);
  }
  route(i, l) {
    this.routed = { count: this.routed.count + 1, last: { midi: i.midi, at: i.timestamp, route: l } }, this.state.diag && this.set({ diag: { ...this.state.diag, routed: this.routed } });
  }
  stable(i) {
    if (this.state.calibrating || this.state.muted !== null) {
      this.route(i, "not-routed");
      return;
    }
    if (this.state.view === "check") {
      this.route(i, "check");
      const l = i.midi === As;
      this.set({ check: l ? "ok" : "other", notice: l ? { tone: "good", text: `Kuulin ${ke(i.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${ke(i.midi)}. Mikrofoni toimii, mutta testisävel on ${ke(As)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
      return;
    }
    if (this.state.view !== "practice") {
      this.route(i, "not-routed");
      return;
    }
    this.route(i, this.onPluck(i) ? "practice" : "not-routed");
  }
}
const Dc = () => ({ tone: "info", text: `Soita vapaa B-kieli (${ke(As)}) ja anna sen soida hetki.` }), Vp = 450, Up = 700;
class Hp {
  constructor(i, l, u) {
    this.audio = i, this.mic = l, this.store = u;
    const d = De[0].riffs[0];
    this.checker = new La(d.midi, this.round, "mic"), this.state = {
      view: "home",
      level: De[0],
      riff: d,
      riffNumber: 1,
      step: "listen",
      panel: null,
      modelPlaying: !1,
      playing: null,
      modelError: "",
      ...this.freshAttempt(d),
      progress: this.progressCopy()
    }, l.onPluck = (h) => this.pluck(h), l.onFrame = (h, m, v) => this.frame(h, m, v);
  }
  audio;
  mic;
  store;
  state;
  listeners = /* @__PURE__ */ new Set();
  op = 0;
  round = 0;
  checker;
  unsure = null;
  repeatSince = null;
  repeatShown = -1;
  subscribe = (i) => (this.listeners.add(i), () => {
    this.listeners.delete(i);
  });
  getState = () => this.state;
  refreshProgress = () => {
    this.set({ progress: this.progressCopy() });
  };
  set(i) {
    this.state = { ...this.state, ...i }, this.listeners.forEach((l) => l());
  }
  progressCopy() {
    const i = this.store.data.practice;
    return { marked: { ...i.marked }, heard: { ...i.heard }, last: i.last && { ...i.last } };
  }
  /** Vanhan mikrofonipelin läpäistyt riffit: näytetään erikseen, ei harjoituskuittauksina. */
  legacyMicPasses() {
    return Object.values(this.store.data.stats.mic).filter((i) => (i.passed ?? 0) > 0).length;
  }
  // ---- navigointi ----
  /** Harjoitusten valikko. Malli pysähtyy; mikrofoni saa jäädä auki. */
  home() {
    this.stopModel(), this.mic.setView("practice"), this.set({ view: "home", panel: null, progress: this.progressCopy() });
  }
  /** Avaa riffin. Uusi riffi aloittaa uuden muistista-kierroksen; saman riffin avaus säilyttää sen. */
  openRiff(i, l = "listen") {
    const u = Jc(i);
    if (!u) return;
    this.stopModel();
    const d = u.riff.id === this.state.riff.id;
    d || this.newAttempt(u.riff), this.store.setPracticeLast(u.riff.id, l), this.mic.setView("practice"), this.mic.rearm(), this.set({
      view: "riff",
      level: u.level,
      riff: u.riff,
      riffNumber: u.number,
      step: l,
      panel: null,
      modelError: "",
      ...d ? {} : this.freshAttempt(u.riff),
      progress: this.progressCopy()
    });
  }
  /** Jatka viimeksi harjoiteltua, tai aloita ensimmäisestä. */
  continueLast() {
    const i = this.store.data.practice.last;
    this.openRiff(i?.riff ?? Wt[0].id, i?.step ?? "listen");
  }
  /** Siirry riffijärjestyksessä eteen- tai taaksepäin (kotitreenien yli). Ei vaadi läpäisyä. */
  moveRiff(i) {
    const l = Wt.findIndex((u) => u.id === this.state.riff.id) + i;
    l >= 0 && l < Wt.length && this.openRiff(Wt[l].id, "listen");
  }
  /** Vaihe vaihtuu vapaasti. Muistista-kierroksen eteneminen ja kuitattu tila säilyvät. */
  setStep(i) {
    i !== this.state.step && (this.mic.rearm(), this.store.setPracticeLast(this.state.riff.id, i), this.unsure = null, this.set({ step: i, last: null, feedback: i === "recall" ? this.state.feedback : null }));
  }
  // ---- mikrofoni ja työkalut ----
  /** Avaa paneelin. Mikrofonin lupa pyydetään vasta tästä valinnasta. */
  openPanel(i) {
    this.stopModel(), this.set({ panel: i }), this.mic.setView(i === "mic" ? "check" : i), !this.mic.isOn && this.mic.getState().status !== "permission" && this.mic.start();
  }
  closePanel() {
    this.mic.setView("practice"), this.set({ panel: null });
  }
  /** Sulje mikrofoni: harjoittelu jatkuu ilman automaattista arviointia. */
  closeMic() {
    this.mic.stop("user"), this.state.panel && this.closePanel();
  }
  // ---- kuuntelu ----
  /** Kuuntele malli / Pysäytä (sama painike). Ei nollaa mitään. */
  listen() {
    if (this.state.modelPlaying) {
      this.stopModel();
      return;
    }
    this.playModel();
  }
  async playModel() {
    const i = ++this.op;
    this.audio.stopModel(), this.mic.muteForOutput(), this.set({ modelPlaying: !0, playing: null, modelError: "" });
    try {
      const l = await this.audio.playModel(this.state.riff.midi, (u) => {
        i === this.op && this.set({ playing: u });
      });
      if (i !== this.op || !l) return;
    } catch (l) {
      if (i !== this.op) return;
      this.set({ modelError: bc(l) });
    }
    this.set({ modelPlaying: !1, playing: null }), this.mic.unmuteAfterOutput();
  }
  stopModel() {
    this.state.modelPlaying && (++this.op, this.audio.stopModel(), this.set({ modelPlaying: !1, playing: null }), this.mic.unmuteAfterOutput());
  }
  /** Otelaudan painallus Kuuntele- ja Opettele-vaiheissa: soittaa sävelen. Ei koskaan arvioida. */
  tap(i) {
    return this.state.view !== "riff" || this.state.step === "recall" || this.state.modelPlaying ? !1 : (this.audio.pluck(i), !0);
  }
  // ---- Kokeile muistista ----
  /** Aloita alusta: uusi kierros samalla riffillä. */
  restartRecall() {
    this.newAttempt(this.state.riff), this.mic.rearm(), this.set({ ...this.freshAttempt(this.state.riff), feedback: { tone: "info", text: "Uusi kierros: soita riffi alusta." } });
  }
  /** Vihje pyynnöstä: seuraava odotettu sävel ja sen ehdotettu paikka. Ei rangaistusta. */
  showNextHint() {
    const i = this.state.index;
    if (this.state.step !== "recall" || this.state.complete) return;
    const l = this.state.riff.spots[i];
    this.set({ nextHint: !0, feedback: { tone: "hint", text: `Seuraava sävel (${i + 1}/${this.state.riff.midi.length}): ${ke(this.state.riff.midi[i])} – ${$a(l)}.` } });
  }
  /** Ilman mikrofonia: näytä tai piilota riffin sävelet oman soiton tarkistamiseksi. */
  toggleReveal() {
    this.state.step === "recall" && this.set({ revealed: !this.state.revealed });
  }
  newAttempt(i) {
    this.checker = new La(i.midi, ++this.round, "mic"), this.unsure = null, this.repeatSince = null, this.repeatShown = -1;
  }
  freshAttempt(i) {
    return { found: i.midi.map(() => !1), index: 0, complete: !1, nextHint: !1, revealed: !1, last: null, feedback: null };
  }
  /** Itse kuittaus: riffi on harjoiteltu. Ei vaadi mikrofonia eikä virheetöntä soittoa. Voi perua. */
  toggleMarked() {
    const i = this.state.riff.id;
    this.store.setMarked(i, !(i in this.store.data.practice.marked)), this.set({ progress: this.progressCopy() });
  }
  /** Välilehti taustalle: malli pysähtyy ja mikrofoni suljetaan. Harjoituksen tila säilyy. */
  hidden() {
    (this.mic.isOn || this.mic.getState().status === "permission") && this.mic.stop("background"), this.stopModel();
  }
  dispose() {
    ++this.op, this.audio.stopModel(), this.mic.stop("user");
  }
  // ---- mikrofonin tapahtumat ----
  pluck(i) {
    const l = this.state;
    if (l.view !== "riff" || l.panel !== null || l.modelPlaying) return !1;
    if (this.unsure = null, l.step !== "recall" || l.complete)
      return this.set({ last: { midi: i.midi, verdict: "free" } }), !0;
    const u = this.checker.feed({ midi: i.midi, round: this.checker.round, input: "mic" }), d = l.riff.midi.length;
    if (u.type === "accepted") {
      const h = l.found.map((m, v) => m || v === u.index);
      return u.complete ? (this.store.addHeard(l.riff.id), this.set({
        found: h,
        index: u.index + 1,
        complete: !0,
        nextHint: !1,
        last: { midi: i.midi, verdict: "right" },
        progress: this.progressCopy(),
        feedback: { tone: "done", text: `Mikrofoni kuuli koko riffin oikeassa järjestyksessä: ${l.riff.midi.map(ke).join(" – ")}. Voit soittaa uudelleen, kuitata riffin harjoitelluksi tai siirtyä seuraavaan.` }
      })) : this.set({
        found: h,
        index: u.index + 1,
        nextHint: !1,
        last: { midi: i.midi, verdict: "right" },
        feedback: { tone: "good", text: `${ke(i.midi)} – oikea sävel oikeassa kohdassa (${u.index + 1}/${d}).` }
      }), !0;
    }
    return u.type === "wrong" ? (this.set({ last: { midi: i.midi, verdict: u.octave ? "octave" : "wrong" }, feedback: u.octave ? { tone: "near", text: `Kuulin ${ke(i.midi)}: sävelnimi on oikea, mutta korkeus on eri oktaavissa. Kokeile toista nauhaa tai kieltä. Mikrofoni voi myös kuulla ylä-äänen – jos soitit mielestäsi oikein, näppää uudelleen.` } : { tone: "info", text: `Kuulin ${ke(i.midi)}. Tähän kohtaan (${u.index + 1}/${d}) kuuluu toinen sävel. Kokeile uudelleen, kuuntele malli tai pyydä vihje.` } }), !0) : !1;
  }
  /**
   * Analyysikehykset: epävarma tunnistus ja toistuva sama sävel. Kumpikaan ei ole virhe; ne kertovat,
   * miksi soitto ei (vielä) tunnistunut.
   */
  frame(i, l, u) {
    const d = this.state;
    if (d.view !== "riff" || d.panel !== null || d.modelPlaying || d.step === "listen") return;
    const h = i.rms >= this.mic.getState().minRms;
    h && (i.status === "unclear" || i.status === "off-pitch") ? (this.unsure ??= { since: u, shown: !1 }, !this.unsure.shown && u - this.unsure.since >= Vp && (this.unsure.shown = !0, this.set({ feedback: { tone: "uncertain", text: i.status === "off-pitch" && i.midi !== void 0 ? `Epävarma tunnistus: lähin sävel on ${ke(i.midi)}, mutta vire on yli 35 senttiä sivussa. Tätä ei arvioida – tarkista viritys virittimellä.` : "Epävarma tunnistus: kuulen ääntä, mutta selvää säveltä ei löydy. Syynä voi olla useampi soiva kieli, taustamelu tai hiljainen soitto. Tätä ei lasketa virheeksi – soita yksi kieli kerrallaan ja anna sen soida hetki." } }))) : (!h || i.status === "pitch") && (this.unsure = null);
    const m = this.checker.next;
    if (!(d.step === "recall" && !d.complete && m !== null && l.reason === "waiting-new-pluck" && l.last?.midi === m && d.index > 0 && d.riff.midi[d.index - 1] === m)) {
      this.repeatSince = null;
      return;
    }
    this.repeatSince ??= u, this.repeatShown !== d.index && u - this.repeatSince >= Up && (this.repeatShown = d.index, this.set({ feedback: { tone: "hint", text: "Sama sävel soi yhä. Toistuvaa säveltä varten vaimenna kieli hetkeksi kämmenellä tai sormella ja näppää sitten uudelleen." } }));
  }
}
const _r = (o, i = 1) => o.toFixed(i).replace(".", ","), xr = (o) => {
  const i = Math.round(Ps(o));
  return `${i < 0 ? "−" : ""}${Math.abs(i)} dB`;
}, lf = (o) => (o > 0 ? "+" : o < 0 ? "−" : "±") + _r(Math.abs(o), 0);
function Wp({ s: o, mic: i }) {
  const l = o.devices.some((u) => u.id === o.device);
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-device", children: [
    /* @__PURE__ */ c.jsx("label", { htmlFor: "riff-device", children: "Äänitulo" }),
    /* @__PURE__ */ c.jsxs("select", { id: "riff-device", value: l || !o.device ? o.device : "", onChange: (u) => i.setDevice(u.target.value), children: [
      /* @__PURE__ */ c.jsx("option", { value: "", children: "Järjestelmän oletus" }),
      o.devices.map((u) => /* @__PURE__ */ c.jsx("option", { value: u.id, children: u.label }, u.id))
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "mic-device", children: [
      o.micInfo ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        "Käytössä: ",
        /* @__PURE__ */ c.jsx("strong", { children: o.micInfo.label || "nimetön äänitulo" }),
        " · ",
        o.micInfo.channels,
        " ",
        o.micInfo.channels === 1 ? "kanava" : "kanavaa",
        " · ",
        _r(o.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      o.micInfo?.fallback && /* @__PURE__ */ c.jsx(c.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !o.devices.length && o.micInfo && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const Kp = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, Bc = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, Vc = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, Gp = { practice: "harjoitukseen", check: "mikrofonitestiin", "not-routed": "ei välitetty (ei kuunteluvuoroa)" };
function Qp({ s: o }) {
  const i = o.diag;
  if (!i) return /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const l = i.frame, u = i.pluck, d = l.rms >= i.minRms, h = Math.max(0, Math.min(100, (Ps(l.rms) + 60) / 60 * 100)), m = Math.max(0, Math.min(100, (Ps(i.minRms) + 60) / 60 * 100)), v = (x, E, _, S) => /* @__PURE__ */ c.jsxs("li", { className: x ? "ok" : "no", "data-testid": `diag-${S}`, children: [
    /* @__PURE__ */ c.jsxs("strong", { children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: x ? "●" : "○" }),
      " ",
      E
    ] }),
    /* @__PURE__ */ c.jsx("span", { children: _ })
  ] });
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(Ps(l.rms)), children: [
      /* @__PURE__ */ c.jsx("span", { className: "fill", style: { width: h + "%" } }),
      /* @__PURE__ */ c.jsx("span", { className: "threshold", style: { left: m + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ c.jsxs("ol", { className: "riff-stages", children: [
      v(d, "1. Ääntä mikrofonista", /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        xr(l.rms),
        " (kynnys ",
        xr(i.minRms),
        ")",
        l.levels.length > 1 ? ` · kanavat ${l.levels.map(xr).join(" / ")}, analysoidaan kanavaa ${l.channel + 1}` : "",
        l.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      v(l.status === "pitch" || l.status === "off-pitch", "2. Sävelkorkeus", l.frequency ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        _r(l.frequency),
        " Hz · ",
        l.midi !== void 0 ? `${ke(l.midi)} (MIDI ${l.midi})` : "–",
        " · ",
        l.cents !== void 0 ? `${lf(l.cents)} snt` : "",
        " · selkeys ",
        Math.round((l.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        Kp[l.status],
        l.clarity ? ` Selkeys ${Math.round(l.clarity * 100)} %.` : ""
      ] }), "pitch"),
      v(
        !!u.candidate && u.reason === "stabilizing" || !!u.last && u.reason === null,
        "3. Vakaa sävel",
        u.candidate ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          ke(u.candidate.midi),
          ": ",
          Math.round(u.candidate.heldMs),
          " / 240 ms"
        ] }) : u.reason ? Bc[u.reason] : "–",
        "stable"
      ),
      v(u.armed, "4. Uusi näppäily", /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        u.armed ? `Valmis hyväksymään (${Vc[u.armedBy]}).` : u.reason ? Bc[u.reason] : "Odotetaan uutta näppäystä.",
        u.last && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ c.jsx("strong", { children: ke(u.last.midi) }),
          " (",
          Vc[u.last.armedBy],
          "), näppäilyjä ",
          u.count,
          "."
        ] })
      ] }), "pluck"),
      v(i.routed.last?.route === "practice" || i.routed.last?.route === "check", "5. Välitetty harjoitukselle", i.routed.last ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        ke(i.routed.last.midi),
        " → ",
        Gp[i.routed.last.route],
        " · yhteensä ",
        i.routed.count
      ] }) : "Ei vielä näppäilyjä.", "routed")
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "Taustakohina ",
      o.noise ? `${xr(o.noise.noise)} → äänikynnys ${xr(o.minRms)}` : `ei mitattu, oletuskynnys ${xr(o.minRms)}`,
      ". Diagnostiikka ei lähetä mitään harjoitukseen."
    ] })
  ] });
}
const bp = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function qp({ s: o, mic: i }) {
  const l = o.tuner, u = l?.cents ?? 0, d = l && ["flat", "in-tune", "sharp"].includes(l.status), h = 50 + Math.max(-50, Math.min(50, u));
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ c.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ c.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": o.tunerTarget === null, onClick: () => i.setTunerTarget(null), children: "Auto" }),
      Os.map((m) => /* @__PURE__ */ c.jsxs("button", { type: "button", "aria-pressed": o.tunerTarget === m.midi, onClick: () => i.setTunerTarget(m.midi), children: [
        /* @__PURE__ */ c.jsx("strong", { children: m.name }),
        /* @__PURE__ */ c.jsxs("small", { children: [
          m.number,
          ". kieli"
        ] })
      ] }, m.midi))
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: `riff-tuner-readout ${l?.status ?? "no-signal"}`, role: "status", "data-testid": "tuner-status", "data-status": l?.status ?? "no-signal", children: [
      /* @__PURE__ */ c.jsx("p", { className: "target", children: l ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        "Tavoite ",
        /* @__PURE__ */ c.jsx("strong", { children: l.target.name }),
        " (",
        _r(440 * 2 ** ((l.target.midi - 69) / 12), 2),
        " Hz)",
        l.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ c.jsx("p", { className: "value", "data-testid": "tuner-cents", children: d ? `${lf(u)} senttiä` : "–" }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ c.jsx("span", { className: "zone", style: { left: `${50 - Rs}%`, width: `${Rs * 2}%` } }),
        d && /* @__PURE__ */ c.jsx("span", { className: "needle", style: { left: h + "%" } }),
        /* @__PURE__ */ c.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ c.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ c.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: l?.status === "far" && l.heardMidi !== void 0 ? `Kuulen ${ke(l.heardMidi)} (${_r(l.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${l.target.name}. Tarkista, että soitat oikeaa kieltä.` : bp[l?.status ?? "no-signal"] }),
      l?.frequency && l.status !== "far" && /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        _r(l.frequency, 2),
        " Hz",
        l.heardMidi !== void 0 ? ` · lähin sävel ${ke(l.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      Rs,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin harjoitus, mutta sen lukemat eivät koskaan mene harjoitukseen."
    ] })
  ] });
}
const af = {
  user: "",
  background: "Mikrofoni suljettiin, koska välilehti siirtyi taustalle.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite."
};
function of(o) {
  if (o.calibrating) return "mittaa taustakohinaa";
  if (o.muted === "model") return "tauolla mallin ajan";
  if (o.muted === "settling") return "odottaa, että malli hiljenee";
  const i = o.heard;
  return i ? i.status === "silent" ? "alle äänikynnyksen" : i.status === "pitch" && i.midi !== void 0 ? ke(i.midi) : i.status === "off-pitch" && i.midi !== void 0 ? `${ke(i.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function uf({ m: o, practice: i }) {
  const l = o.closed ? af[o.closed] : "";
  return /* @__PURE__ */ c.jsxs("div", { className: `riff-micbar ${o.status}`, "data-testid": "mic-bar", children: [
    o.status === "on" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("p", { className: "riff-mic-line", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Mikrofoni käytössä" }),
        " · ",
        o.micInfo?.label || "äänitulo"
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ c.jsx("strong", { "data-testid": "heard", children: of(o) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions compact", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.openPanel("mic"), children: "Mikrofoni ja viritys" }),
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.closeMic(), children: "Sulje mikrofoni" })
      ] })
    ] }),
    o.status === "permission" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa…" }),
      /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Salli mikrofoni selaimen kysymyksestä. Voit myös harjoitella ilman mikrofonia." }),
      /* @__PURE__ */ c.jsx("div", { className: "riff-actions compact", children: /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.closeMic(), children: "Jatka ilman mikrofonia" }) })
    ] }),
    o.status === "error" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: o.error }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions compact", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.openPanel("mic"), children: "Yritä mikrofonia uudelleen" }),
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.closeMic(), children: "Jatka ilman mikrofonia" })
      ] })
    ] }),
    o.status === "off" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      l && /* @__PURE__ */ c.jsx("p", { className: "riff-status bad", role: "status", "data-testid": "mic-closed", children: l }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-mic-line", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Mikrofoni ei ole käytössä." }),
        " Voit harjoitella ilman sitä: kuuntele, opettele ja tarkista soittosi korvalla."
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions compact", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.openPanel("mic"), children: o.closed ? "Ota mikrofoni uudelleen käyttöön" : "Ota mikrofoni käyttöön" }),
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.openPanel("tuner"), children: "Viritin" })
      ] })
    ] })
  ] });
}
const Yp = { mic: "Mikrofonin valmistelu", tuner: "Viritin", diagnostics: "Mikrofonin diagnostiikka" };
function Xp({ m: o, mic: i, practice: l, panel: u, headingRef: d }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-panel", "data-testid": u === "mic" ? "mic-setup" : "tools", children: [
    /* @__PURE__ */ c.jsx("h2", { tabIndex: -1, ref: d, children: Yp[u] }),
    /* @__PURE__ */ c.jsx("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: ["mic", "tuner", "diagnostics"].map((h) => /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": u === h, onClick: () => l.openPanel(h), children: h === "mic" ? "Valmistelu" : h === "tuner" ? "Viritin" : "Diagnostiikka" }, h)) }),
    o.status === "permission" && /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa… Salli mikrofoni selaimen kysymyksestä." }),
    o.status === "error" && /* @__PURE__ */ c.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: o.error }),
    o.status === "off" && /* @__PURE__ */ c.jsxs("p", { className: "riff-status", role: "status", children: [
      o.closed && o.closed !== "user" ? af[o.closed] + " " : "",
      "Mikrofoni ei ole auki."
    ] }),
    (o.status === "error" || o.status === "off") && /* @__PURE__ */ c.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary", onClick: () => {
      i.start();
    }, children: "Avaa mikrofoni" }) }),
    /* @__PURE__ */ c.jsx(Wp, { s: o, mic: i }),
    o.calibrating && /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
    u === "mic" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("h3", { children: "Mikrofonin testi" }),
      !o.calibrating && /* @__PURE__ */ c.jsxs("p", { children: [
        "Soita ",
        /* @__PURE__ */ c.jsxs("strong", { children: [
          "vapaa B-kieli (",
          ke(As),
          ")"
        ] }),
        ", toiseksi ohuin kieli, ja anna sen soida hetki. Testi on vapaaehtoinen."
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ c.jsx("strong", { "data-testid": "heard", children: o.status === "on" ? of(o) : "mikrofoni ei ole auki" })
      ] }),
      o.notice && !o.calibrating && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${o.notice.tone}`, role: "status", "data-testid": "feedback", children: o.notice.text })
    ] }),
    u !== "mic" && o.notice && !o.calibrating && o.notice.tone === "bad" && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "status", children: o.notice.text }),
    u === "tuner" && /* @__PURE__ */ c.jsx(qp, { s: o, mic: i }),
    u === "diagnostics" && /* @__PURE__ */ c.jsx(Qp, { s: o }),
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary", onClick: () => l.closePanel(), children: o.status === "on" ? "Valmis – takaisin harjoitukseen" : "Takaisin harjoitukseen" }),
      o.status === "on" && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.calibrate(), disabled: o.calibrating, children: "Mittaa taustakohina uudelleen" }),
      o.status === "on" && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => l.closeMic(), children: "Sulje mikrofoni" })
    ] }),
    /* @__PURE__ */ c.jsxs("details", { className: "riff-limits", children: [
      /* @__PURE__ */ c.jsx("summary", { children: "Mitä mikrofoni tunnistaa – ja mitä ei" }),
      /* @__PURE__ */ c.jsxs("ul", { children: [
        /* @__PURE__ */ c.jsxs("li", { children: [
          "Mikrofoni kuulee vain ",
          /* @__PURE__ */ c.jsx("strong", { children: "sävelkorkeuden" }),
          ". Se ei tunnista, miltä kieleltä tai millä sormella soitat."
        ] }),
        /* @__PURE__ */ c.jsx("li", { children: "Soita yksi kieli kerrallaan. Yhtä aikaa soivat kielet ja pitkään soimaan jäävät kielet sotkevat tunnistusta – vaimenna tarvittaessa." }),
        /* @__PURE__ */ c.jsx("li", { children: "Sama sävel kahdesti: vaimenna kieli hetkeksi välissä, jotta toinen näppäys erottuu." }),
        /* @__PURE__ */ c.jsx("li", { children: "Matalat kielet ja ylä-äänet voivat näkyä oktaavin eri sävelenä. Siitä kerrotaan erikseen, eikä sitä lasketa virheeksi." }),
        /* @__PURE__ */ c.jsx("li", { children: "Hiljainen soitto, taustamelu, kannettavan sisäinen mikrofoni ja vahvistamaton sähkökitara heikentävät tunnistusta. Äänikortin soitintulo tai lähellä oleva mikrofoni toimii parhaiten." }),
        /* @__PURE__ */ c.jsx("li", { children: "Mallin ääni kaiuttimesta ei vastaa puolestasi: kuuntelu on tauolla mallin ajan. Kuulokkeet auttavat silti." }),
        /* @__PURE__ */ c.jsx("li", { children: "Ääntä ei tallenneta eikä lähetetä mihinkään. Analyysi tehdään vain tässä selaimessa." })
      ] })
    ] })
  ] });
}
const cf = { listen: "Kuuntele", learn: "Opettele", recall: "Kokeile muistista" };
function Jp({ s: o, practice: i }) {
  return /* @__PURE__ */ c.jsx("nav", { className: "riff-steps", "aria-label": "Harjoittelun vaiheet", children: /* @__PURE__ */ c.jsx("ol", { children: ["listen", "learn", "recall"].map((l, u) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs("button", { type: "button", "aria-current": o.step === l ? "step" : void 0, onClick: () => i.setStep(l), children: [
    /* @__PURE__ */ c.jsx("span", { className: "riff-step-number", "aria-hidden": "true", children: u + 1 }),
    " ",
    cf[l],
    l === "recall" && o.index > 0 && /* @__PURE__ */ c.jsxs("span", { className: "riff-step-progress", children: [
      " · ",
      o.index,
      "/",
      o.riff.midi.length
    ] })
  ] }) }, l)) }) });
}
function Zp(o, i) {
  return o.riff.midi.map((l, u) => {
    const d = o.modelPlaying && o.playing === u;
    if (o.step === "listen") return { cls: `pending${d ? " model" : ""}`, content: d ? "♪" : "", label: `${u + 1}. sävel${d ? ", soi nyt" : ""}` };
    if (!i && o.step === "recall") return {
      cls: `${o.revealed ? "shown" : "pending"}${d ? " model" : ""}`,
      content: o.revealed ? ke(l) : d ? "♪" : "",
      label: `${u + 1}. sävel${o.revealed ? `: ${ke(l)}` : ""}`
    };
    if (o.step === "learn") return { cls: `shown${d ? " model" : ""}`, content: ke(l), label: `${u + 1}. sävel: ${ke(l)}, ${$a(o.riff.spots[u])}` };
    const h = o.found[u], m = !o.complete && u === o.index, v = m && o.nextHint;
    return {
      cls: `${h ? "found" : "pending"}${m ? " current" : ""}${d ? " model" : ""}${v ? " memory" : ""}`,
      mark: h ? "found" : "pending",
      content: h ? ke(l) : d ? "♪" : v ? ke(l) : m ? "?" : "",
      symbol: h ? "✓" : void 0,
      label: `${u + 1}. sävel: ${h ? `${ke(l)}, tunnistettu oikeassa kohdassa` : v ? `vihje ${ke(l)}` : "ei vielä soitettu"}${m ? ", vuorossa" : ""}`
    };
  });
}
const em = (o) => o.modelPlaying ? "Pysäytä malli" : "Kuuntele malli";
function tm({ s: o, m: i, practice: l, headingRef: u }) {
  const d = o.riff.midi.length, h = i.status === "on", m = /* @__PURE__ */ c.jsx(nf, { slots: Zp(o, h), label: o.step === "recall" && h ? `Kokeile muistista: tunnistettu ${o.index}/${d} säveltä` : `Riffissä on ${d} säveltä` }), v = (E) => /* @__PURE__ */ c.jsx("button", { type: "button", className: E ? "primary" : "", onClick: () => l.listen(), "aria-pressed": o.modelPlaying, "data-testid": "listen", children: em(o) }), x = o.modelError && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "status", children: o.modelError });
  return o.step === "listen" ? /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-listen", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "1. Kuuntele" }),
    /* @__PURE__ */ c.jsx("p", { children: "Kuuntele malliriffi rauhassa niin monta kertaa kuin haluat. Montako säveltä siinä on? Nouseeko vai laskeeko melodia? Toistuuko jokin sävel?" }),
    m,
    x,
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!0),
      /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => l.setStep("learn"), children: [
        "Seuraavaksi: Opettele ",
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : o.step === "learn" ? /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-learn", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "2. Opettele" }),
    /* @__PURE__ */ c.jsx("p", { children: "Näin riffin voi soittaa. Soita sitä omaan tahtiin – tässä vaiheessa mitään ei arvioida." }),
    m,
    /* @__PURE__ */ c.jsx("ol", { className: "riff-notes", "data-testid": "learn-notes", children: o.riff.midi.map((E, _) => /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("strong", { children: ke(E) }),
      " – ",
      $a(o.riff.spots[_])
    ] }, _)) }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-tip", children: o.riff.tip }),
    h && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Mikrofoni näyttää kuulemansa sävelen ja sen paikan otelaudalla, jos sävel kuuluu riffiin. Se ei tunnista kieltä – sama sävel löytyy usein muualtakin." }),
    x,
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!1),
      /* @__PURE__ */ c.jsxs("button", { type: "button", className: "primary", onClick: () => l.setStep("recall"), children: [
        "Seuraavaksi: Kokeile muistista ",
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-recall", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "3. Kokeile muistista" }),
    /* @__PURE__ */ c.jsx("p", { children: "Sävelet ja otelautapaikat ovat piilossa. Soita riffi kuulemasi perusteella. Ei aikarajaa eikä virhepisteitä." }),
    m,
    h && /* @__PURE__ */ c.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
      "Tunnistettu ",
      o.index,
      "/",
      d
    ] }),
    h ? /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni kertoo, mitkä sävelet se tunnisti oikeassa järjestyksessä. Väärä sävel ei ole virhe: kohta vain odottaa oikeaa säveltä." }) : /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni ei ole käytössä, joten soittoa ei arvioida automaattisesti. Soita riffi ja vertaa sitä malliin kuuntelemalla – tai ota mikrofoni käyttöön yläpuolelta." }),
    o.feedback && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${o.feedback.tone}`, role: "status", "data-testid": "feedback", children: o.feedback.text }),
    x,
    h ? /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!1),
      !o.complete && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => l.showNextHint(), disabled: o.nextHint, children: "Näytä seuraava sävel" }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => l.restartRecall(), className: o.complete ? "primary" : "", children: o.complete ? "Soita uudelleen" : "Aloita alusta" })
    ] }) : /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!1),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": o.revealed, onClick: () => l.toggleReveal(), children: o.revealed ? "Piilota sävelet" : "Näytä sävelet tarkistukseen" })
    ] })
  ] });
}
function Uc(o, i) {
  const l = ie.useRef(o);
  ie.useEffect(() => {
    l.current !== o && i.current?.focus(), l.current = o;
  }, [o, i]);
}
function ff(o, i) {
  const l = i in o.progress.marked, u = o.progress.heard[i] ?? 0;
  return { marked: l, heard: u, text: [l ? "harjoiteltu (itse kuitattu)" : "", u ? `mikrofoni kuuli kokonaan ${u} ${u === 1 ? "kerran" : "kertaa"}` : ""].filter(Boolean).join(" · ") };
}
function nm({ s: o, m: i, practice: l, titleRef: u }) {
  const d = o.progress.last && Jc(o.progress.last.riff), h = Wt.filter((v) => v.id in o.progress.marked).length, m = l.legacyMicPasses();
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx(Tr, { mode: "harjoitus" }),
      /* @__PURE__ */ c.jsx("h1", { id: "riff-title", ref: u, tabIndex: -1, children: "Opettele riffit omaan tahtiin" }),
      /* @__PURE__ */ c.jsx("p", { children: "Harjoittele lyhyitä riffejä omalla kitaralla. Mikrofoni voi kertoa, mitkä sävelet se tunnisti, mutta harjoitella voi myös ilman sitä. Ei aikarajoja eikä virhepisteitä – siirry seuraavaan, kun olet valmis." })
    ] }),
    /* @__PURE__ */ c.jsxs("ol", { className: "riff-process", "aria-label": "Näin harjoittelet", children: [
      /* @__PURE__ */ c.jsxs("li", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Valitse riffi" }),
        " alta."
      ] }),
      /* @__PURE__ */ c.jsxs("li", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Valmistele mikrofoni" }),
        " ja tarkista viritys, jos haluat palautetta (vapaaehtoinen)."
      ] }),
      /* @__PURE__ */ c.jsxs("li", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Kuuntele" }),
        " malli, ",
        /* @__PURE__ */ c.jsx("strong", { children: "opettele" }),
        " sävelet ja otelautapaikat ja ",
        /* @__PURE__ */ c.jsx("strong", { children: "kokeile muistista" }),
        "."
      ] }),
      /* @__PURE__ */ c.jsxs("li", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Kuittaa riffi harjoitelluksi" }),
        ", kun se tuntuu sujuvan. Saman riffin voi harjoitella uudelleen milloin vain."
      ] })
    ] }),
    d && /* @__PURE__ */ c.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: "primary", onClick: () => l.continueLast(), "data-testid": "continue-practice", children: [
      "Jatka: ",
      d.level.name,
      " · ",
      d.riff.title,
      " (",
      cf[o.progress.last.step],
      ")"
    ] }) }),
    /* @__PURE__ */ c.jsx(uf, { m: i, practice: l }),
    /* @__PURE__ */ c.jsx("h2", { children: "Harjoitukset" }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "practice-summary", children: [
      "Harjoiteltu ",
      h,
      "/",
      Wt.length,
      " riffiä. Kaikki harjoitukset ovat auki: järjestystä ei tarvitse noudattaa."
    ] }),
    De.map((v) => {
      const x = v.riffs.filter((E) => E.id in o.progress.marked).length;
      return /* @__PURE__ */ c.jsxs("section", { className: "riff-set", "aria-labelledby": `riff-set-${v.number}`, children: [
        /* @__PURE__ */ c.jsxs("h3", { id: `riff-set-${v.number}`, children: [
          v.name,
          " – ",
          v.title,
          " ",
          /* @__PURE__ */ c.jsxs("span", { className: "riff-set-count", children: [
            "Harjoiteltu ",
            x,
            "/",
            v.riffs.length
          ] })
        ] }),
        /* @__PURE__ */ c.jsx("ol", { className: "riff-set-list", children: v.riffs.map((E, _) => {
          const S = ff(o, E.id);
          return /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: `riff-set-item${S.marked ? " marked" : ""}`, onClick: () => l.openRiff(E.id), children: [
            /* @__PURE__ */ c.jsx("span", { className: "riff-set-mark", "aria-hidden": "true", children: S.marked ? "✓" : _ + 1 }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { children: E.title }),
              S.text && /* @__PURE__ */ c.jsx("small", { children: S.text })
            ] })
          ] }) }, E.id);
        }) })
      ] }, v.number);
    }),
    m > 0 && /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "legacy-mic", children: [
      "Aiemman version mikrofonipelin tulokset ovat tallessa (",
      m,
      " läpäistyä riffiä). Niitä ei lasketa tämän harjoituksen kuittauksiksi."
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "Haluatko pelata ilman kitaraa? ",
      /* @__PURE__ */ c.jsx("a", { href: Fs("peli"), children: "Riffikaiku-peli – virtuaalikitara" }),
      "."
    ] })
  ] });
}
function rm({ s: o, m: i, practice: l, titleRef: u, stepRef: d }) {
  const [h, m] = ie.useState(null), v = ie.useRef();
  ie.useEffect(() => () => clearTimeout(v.current), []), ie.useEffect(() => {
    m(null);
  }, [o.step, o.riff.id]);
  const x = Wt.findIndex((C) => C.id === o.riff.id), E = ff(o, o.riff.id), _ = i.status === "on" && i.muted === null && !i.calibrating && i.heard?.status === "pitch" ? i.heard.midi : void 0, S = o.step !== "recall";
  function M(C) {
    l.tap(C.midi) && (clearTimeout(v.current), m((H) => ({ p: C, n: (H?.n ?? 0) + 1 })), v.current = setTimeout(() => m(null), 600));
  }
  const L = i.status === "on", O = o.step === "learn" || o.step === "recall" && !L && o.revealed ? Aa(o.riff, o.playing) : o.step === "recall" && L ? Aa(o.riff, o.playing, (C) => o.complete || o.found[C] || o.nextHint && C === o.index, (C) => o.found[C] || o.complete ? String(C + 1) : "?") : [], T = _ !== void 0 && o.step === "learn" ? o.riff.spots[o.riff.midi.indexOf(_)] : void 0;
  return T && O.push({ ...T, midi: _, kind: "playing", label: ke(_) }), h && S && O.push({ ...h.p, kind: "playing", label: ke(h.p.midi) }), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("header", { className: "riff-round-heading", children: [
      /* @__PURE__ */ c.jsx(Tr, { mode: "harjoitus" }),
      /* @__PURE__ */ c.jsxs("h1", { id: "riff-title", ref: u, tabIndex: -1, "data-testid": "level-heading", children: [
        o.level.name,
        " · Riffi ",
        o.riffNumber,
        "/",
        o.level.riffs.length
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-name", children: [
        o.riff.title,
        E.marked && /* @__PURE__ */ c.jsx("span", { className: "riff-marked-badge", children: " · ✓ harjoiteltu" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(Jp, { s: o, practice: l }),
    /* @__PURE__ */ c.jsx(uf, { m: i, practice: l }),
    /* @__PURE__ */ c.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ c.jsx(tm, { s: o, m: i, practice: l, headingRef: d }),
      o.step === "learn" && i.status === "on" && /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", "data-testid": "learn-heard", children: [
        "Kuulen nyt: ",
        /* @__PURE__ */ c.jsx("strong", { children: _ !== void 0 ? ke(_) : "–" }),
        _ !== void 0 && !o.riff.midi.includes(_) ? " (ei kuulu tähän riffiin)" : ""
      ] }),
      /* @__PURE__ */ c.jsx(
        rf,
        {
          focus: o.level.strings,
          marks: O,
          disabled: !S || o.modelPlaying,
          onAnswer: M,
          caption: S ? "Otelauta: painamalla kuulet sävelen (ei arvioida)" : "Otelauta: soita oikealla kitaralla – mikrofoni kuulee vain sävelkorkeuden, ei kieltä"
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-practice-footer", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": E.marked, onClick: () => l.toggleMarked(), "data-testid": "mark-practiced", className: E.marked ? "marked" : "", children: E.marked ? "✓ Harjoiteltu – poista kuittaus" : "Kuittaa harjoitelluksi" }),
        x > 0 && /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => l.moveRiff(-1), children: [
          /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "←" }),
          " Edellinen riffi"
        ] }),
        x < Wt.length - 1 && /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => l.moveRiff(1), children: [
          "Seuraava riffi ",
          /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => l.home(), children: "Kaikki harjoitukset" }) })
    ] })
  ] });
}
function im({ practice: o }) {
  const i = ie.useSyncExternalStore(o.subscribe, o.getState), l = ie.useSyncExternalStore(o.mic.subscribe, o.mic.getState), u = ie.useRef(null), d = ie.useRef(null), h = ie.useRef(null);
  return Uc(i.panel ? "panel" : `${i.view}:${i.riff.id}`, i.panel ? h : u), Uc(i.step, d), ie.useEffect(() => {
    const m = () => {
      document.visibilityState === "hidden" && o.hidden();
    }, v = () => o.dispose(), x = () => {
      o.mic.refreshDevices();
    };
    return document.addEventListener("visibilitychange", m), window.addEventListener("pagehide", v), navigator.mediaDevices?.addEventListener?.("devicechange", x), () => {
      document.removeEventListener("visibilitychange", m), window.removeEventListener("pagehide", v), navigator.mediaDevices?.removeEventListener?.("devicechange", x);
    };
  }, [o]), /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-mode": "harjoitus", "data-view": i.panel ? "panel" : i.view, "aria-labelledby": i.panel ? void 0 : "riff-title", "aria-label": i.panel ? "Riffiharjoitus – oikea kitara" : void 0, children: [
    /* @__PURE__ */ c.jsx(ki, { mode: "harjoitus" }),
    i.panel ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(Tr, { mode: "harjoitus" }),
      /* @__PURE__ */ c.jsx(Xp, { m: l, mic: o.mic, practice: o, panel: i.panel, headingRef: h })
    ] }) : i.view === "home" ? /* @__PURE__ */ c.jsx(nm, { s: i, m: l, practice: o, titleRef: u }) : /* @__PURE__ */ c.jsx(rm, { s: i, m: l, practice: o, titleRef: u, stepRef: d })
  ] });
}
function sm({ store: o }) {
  const i = sp(o), l = ie.useSyncExternalStore(o.subscribePractice, o.getPractice), u = Wt.filter((h) => h.id in l.marked).length, d = {
    harjoitus: u ? `Harjoiteltu ${u}/${Wt.length} riffiä (itse kuitattu)` : "Mikrofoni on vapaaehtoinen: harjoitella voi myös ilman sitä.",
    peli: i.started ? `Läpäisty ${i.passed}/${i.total} riffiä · tähdet ${i.stars}/${i.total}` : "Aloita lyhyellä kahden sävelen opastuksella."
  };
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-view": "start", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(ki, { mode: null }),
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx("h1", { id: "riff-title", tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ c.jsx("p", { children: "Lyhyitä, neljän sävelen kitarariffejä kuunneltavaksi ja soitettavaksi. Valitse, harjoitteletko omalla kitaralla vai pelaatko virtuaalikitaralla." })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "learning-grid riff-modes", children: ["harjoitus", "peli"].map((h, m) => /* @__PURE__ */ c.jsxs("a", { className: `learning-card riff-mode-card ${h}`, href: Fs(h), "data-testid": `mode-${h}`, children: [
      /* @__PURE__ */ c.jsx("span", { className: "learning-number", "aria-hidden": "true", children: String(m + 1).padStart(2, "0") }),
      /* @__PURE__ */ c.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ c.jsx("strong", { children: Nr[h].card }),
        /* @__PURE__ */ c.jsx("span", { children: Nr[h].description }),
        /* @__PURE__ */ c.jsx("span", { className: "riff-card-progress", children: d[h] }),
        /* @__PURE__ */ c.jsx("small", { children: Nr[h].action })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, h)) }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Mikrofonin lupaa kysytään vasta, kun otat sen käyttöön harjoituksessa. Ääntä ei tallenneta eikä lähetetä mihinkään. Edistyminen tallentuu vain tähän selaimeen, ja harjoituksen ja pelin tulokset pidetään erillään." })
  ] });
}
const bn = "musiikin-kartta:riffikaiku:v1", Rn = "musiikin-kartta:riffikaiku:harjoitus:v1", lm = ["mic", "board"], am = ["listen", "learn", "recall"], df = "kotitreenit", hf = () => ({
  version: 1,
  structure: df,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] },
  practice: { marked: {}, heard: {}, last: null }
}), fn = (o) => typeof o == "number" && Number.isFinite(o) && o >= 0, pf = (o) => o === "mic" || o === "board", Oa = (o) => Number.isInteger(o) && De.some((i) => i.number === o), om = (o) => {
  const i = o;
  return !!i && typeof i == "object" && fn(i.done) && fn(i.solo) && fn(i.lastAt) && i.solo <= i.done && (i.passed === void 0 || fn(i.passed) && i.passed <= i.done && i.solo <= i.passed) && (i.best === void 0 || fn(i.best));
}, gi = (o) => Wt.some((i) => i.id === o), pi = (o) => o && typeof o == "object" && !Array.isArray(o) ? o : null;
function wr(o) {
  try {
    return pi(JSON.parse(o ?? "null"));
  } catch {
    return null;
  }
}
function mf(o) {
  const i = { marked: {}, heard: {}, last: null }, l = o;
  if (!l || typeof l != "object") return i;
  for (const d of ["marked", "heard"]) {
    const h = l[d];
    if (h && typeof h == "object")
      for (const [m, v] of Object.entries(h)) gi(m) && fn(v) && (i[d][m] = v);
  }
  const u = l.last;
  return u && typeof u == "object" && typeof u.riff == "string" && gi(u.riff) && am.includes(u.step) && (i.last = { riff: u.riff, step: u.step }), i;
}
const um = (o) => {
  const i = o;
  return !!i && typeof i == "object" && typeof i.riff == "string" && pf(i.input) && typeof i.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((l) => fn(i[l])) && (i.passed === void 0 || typeof i.passed == "boolean") && (i.level === void 0 || Number.isInteger(i.level) && i.level > 0);
};
function cm(o) {
  const i = hf();
  if (!o) return i;
  let l;
  try {
    l = JSON.parse(o);
  } catch {
    return i;
  }
  const u = l;
  if (!u || u.version !== 1) return i;
  i.tutorialDone = u.tutorialDone === !0, i.fullBoard = u.fullBoard === !0, typeof u.device == "string" && (i.device = u.device.slice(0, 256)), pf(u.input) && (i.input = u.input);
  const d = u.structure !== df;
  for (const h of lm) {
    const m = u.stats?.[h];
    if (m && typeof m == "object")
      for (const [E, _] of Object.entries(m)) om(_) && (i.stats[h][E] = { ..._ });
    const v = u.run?.[h];
    if (d) {
      v && v.level === 1 && Array.isArray(v.passed) && (i.run[h] = { level: 1, passed: De[0].riffs.map((E) => E.id).filter((E) => v.passed.includes(E)) });
      continue;
    }
    if (v && Oa(v.level) && Array.isArray(v.passed)) {
      const E = De.find((_) => _.number === v.level).riffs.map((_) => _.id);
      i.run[h] = { level: v.level, passed: E.filter((_) => v.passed.includes(_)) };
    }
    const x = u.levels?.[h];
    Array.isArray(x) && (i.levels[h] = [...new Set(x.filter(Oa))].sort((E, _) => E - _));
  }
  return i.practice = mf(u.practice), Array.isArray(u.results) && (i.results = u.results.filter(um).slice(-300).map((h) => d && !h.legacy ? { ...h, legacy: !0 } : h)), i;
}
class fm {
  /** storage puuttuu tai heittää (yksityinen ikkuna, estetty tallennus): peli toimii ilman tallennusta. */
  constructor(i, l) {
    this.storage = i, this.locks = l, this.data = hf(), this.data = this.read().data;
    const u = this.practiceSnapshot();
    if (this.showPractice(u.value), !u.writable && this.storage && this.warnPractice(), u.migrate) {
      const d = this.changePractice(() => !1, !0);
      d && (this.migration = d);
    } else u.writable && this.removeEmbeddedPractice();
  }
  storage;
  locks;
  data;
  pendingWrites = 0;
  memoryOnly = !1;
  practiceFields = {};
  practiceListeners = /* @__PURE__ */ new Set();
  practiceInMemory = !1;
  practiceWarning = "";
  gameWarning = "";
  migration;
  getWarning = () => this.practiceWarning || this.gameWarning;
  current() {
    if (!this.storage || this.memoryOnly) return null;
    try {
      return this.storage.getItem(bn);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(i = this.current()) {
    if (!this.storage || this.memoryOnly) return { data: this.data, fields: null };
    try {
      const l = i === null ? {} : JSON.parse(i);
      if (l && typeof l == "object" && (i === null || l.version === 1))
        return { data: { ...cm(i), practice: this.data.practice }, fields: l };
    } catch {
    }
    return { data: this.data, fields: null };
  }
  change(i, l) {
    const u = this.pendingWrites ? null : this.read();
    u && (this.data = u.data);
    const d = i(this.data);
    if (d === void 0) return;
    if (!this.ordered || !this.storage || this.memoryOnly)
      return this.save(u?.fields ?? null, this.data), l?.(d), d;
    this.pendingWrites++;
    let h = d, m;
    const v = (_, S) => {
      const M = this.read(_), L = M.fields ? i(M.data) : void 0;
      if (L === void 0) {
        M.fields ? m = M.data : this.warnGame();
        return;
      }
      h = L;
      const O = this.save(M.fields, M.data, S);
      return O !== void 0 && (m = M.data), O;
    }, x = () => Ra(bn, () => this.current(), v, this.locks);
    return (this.migration ? this.migration.then(x) : x()).catch(() => this.warnGame()).then(() => {
      this.pendingWrites--, !this.pendingWrites && !this.memoryOnly && m && (this.data = { ...m, practice: this.data.practice }), l?.(h);
    }), d;
  }
  get ordered() {
    return !!this.locks || typeof window < "u";
  }
  warnGame() {
    this.memoryOnly = !0, this.gameWarning = "Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tulokset voivat kadota, kun suljet sivun.", this.practiceListeners.forEach((i) => i());
  }
  save(i, l, u) {
    if (!i || !this.storage) {
      this.warnGame();
      return;
    }
    try {
      const d = { ...l };
      delete d.practice;
      const h = { ...i, ...d };
      if (Object.hasOwn(h, "practice")) {
        if (wr(this.storage.getItem(Rn))?.version !== 1) {
          this.warnGame();
          return;
        }
        delete h.practice;
      }
      const m = JSON.stringify(Pa(h, u));
      return this.storage.setItem(bn, m), m;
    } catch {
      this.warnGame();
    }
  }
  removeEmbeddedPractice() {
    const i = this.current(), l = wr(i);
    if (l?.version !== 1 || !Object.hasOwn(l, "practice") || !this.storage) return;
    const u = (d, h) => {
      const m = wr(d);
      if (!(m?.version !== 1 || !Object.hasOwn(m, "practice") || !this.storage))
        try {
          if (wr(this.storage.getItem(Rn))?.version !== 1) return;
          delete m.practice;
          const v = JSON.stringify(Pa(m, h));
          return this.storage.setItem(bn, v), v;
        } catch {
          this.warnGame();
        }
    };
    if (!this.ordered) {
      u(i);
      return;
    }
    return Ra(bn, () => this.current(), u, this.locks).catch(() => this.warnGame());
  }
  changeSetting(i, l) {
    this.change((u) => {
      if (u[i] !== l)
        return u[i] = l, !0;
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
    const l = Math.max(this.data.run[i].level, ...this.data.levels[i].map((u) => u + 1));
    return De.map((u) => u.number).filter((u) => u <= l);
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
    return De.find((l) => l.number === this.data.run[i].level);
  }
  /** Tasokierroksen seuraava läpäisemätön riffi, tai null kun kaikki kolme on läpäisty. */
  currentRiff(i) {
    const l = this.data.run[i];
    return this.level(i).riffs.find((u) => !l.passed.includes(u.id)) ?? null;
  }
  /** Aloittaa tason alusta (uusi kierros). Läpäistyt tasot säilyvät. */
  startLevel(i, l) {
    Oa(l) && this.change((u) => (u.run[i] = { level: l, passed: [] }, !0));
  }
  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(i, l) {
    return this.change((u) => {
      if (i.riff === hi.id)
        return u.tutorialDone = !0, { levelComplete: !1, firstPass: !1, firstStar: !1, newBest: !1 };
      const { input: d } = i, h = i.passed === !0, m = u.stats[d], v = m[i.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, x = h && !i.hint, E = h && (v.passed ?? 0) === 0, _ = x && v.solo === 0, S = v.best !== void 0 && i.wrong < v.best, M = v.best === void 0 ? i.wrong : Math.min(v.best, i.wrong);
      m[i.riff] = {
        ...v,
        done: v.done + 1,
        passed: (v.passed ?? 0) + (h ? 1 : 0),
        solo: v.solo + (x ? 1 : 0),
        lastAt: i.at,
        best: M
      }, u.results = [...u.results, { ...i, level: i.level ?? Xc(i.riff)?.number }].slice(-300);
      let L = !1;
      const O = u.run[d], T = De.find((C) => C.number === O.level);
      return h && T.riffs.some((C) => C.id === i.riff) && !O.passed.includes(i.riff) && (O.passed = T.riffs.map((C) => C.id).filter((C) => C === i.riff || O.passed.includes(C)), O.passed.length === T.riffs.length && (L = !0, u.levels[d].includes(T.number) || (u.levels[d] = [...u.levels[d], T.number].sort((C, H) => C - H)))), { levelComplete: L, firstPass: E, firstStar: _, newBest: S };
    }, l);
  }
  practiceSnapshot(i = this.currentPractice()) {
    if (!this.storage || this.practiceInMemory) return { value: this.practiceFields, migrate: !1, writable: !1 };
    try {
      if (i !== null) {
        const d = wr(i);
        return d?.version !== 1 ? { value: {}, migrate: !1, writable: !1 } : { value: d, migrate: !1, writable: !0 };
      }
      const l = wr(this.storage.getItem(bn)), u = l?.version === 1 ? pi(l.practice) : null;
      return { value: u ?? {}, migrate: u !== null, writable: !0 };
    } catch {
      return { value: this.practiceFields, migrate: !1, writable: !1 };
    }
  }
  currentPractice() {
    if (!this.storage || this.practiceInMemory) return null;
    try {
      return this.storage.getItem(Rn);
    } catch {
      return this.warnPractice(), null;
    }
  }
  warnPractice() {
    this.practiceInMemory = !0, this.practiceWarning = "Selain ei voinut tallentaa riffiharjoitusta. Tämän sivun muutokset voivat kadota, kun suljet sivun.", this.practiceListeners.forEach((i) => i());
  }
  showPractice(i) {
    this.practiceFields = i, this.data.practice = mf(i), this.practiceListeners.forEach((l) => l());
  }
  getPractice = () => this.data.practice;
  subscribePractice = (i) => (this.practiceListeners.add(i), () => {
    this.practiceListeners.delete(i);
  });
  refreshPractice(i = !1) {
    if (i && this.storage) {
      try {
        if (this.storage.getItem(Rn) !== null) return;
      } catch {
        this.warnPractice();
        return;
      }
      this.practiceWarning = "", this.practiceInMemory = !1, this.showPractice({});
      return;
    }
    this.showPractice(this.practiceSnapshot().value);
  }
  changePractice(i, l = !1) {
    let u = !1;
    const d = (h, m) => {
      const v = this.practiceSnapshot(h), x = { ...v.value }, E = i(x);
      if (!v.migrate && (l || !E)) {
        this.showPractice(x);
        return;
      }
      let _;
      if (v.writable && this.storage)
        try {
          _ = JSON.stringify(Pa({ marked: {}, heard: {}, last: null, ...x, version: 1 }, m)), this.storage.setItem(Rn, _), u = v.migrate;
        } catch {
          _ = void 0, this.warnPractice();
        }
      else
        this.warnPractice();
      return this.showPractice(x), _;
    };
    if (!this.ordered || !this.storage || this.practiceInMemory) {
      d(this.currentPractice()), u && this.removeEmbeddedPractice();
      return;
    }
    return Ra(Rn, () => this.currentPractice(), d, this.locks).then(() => {
      if (u) return this.removeEmbeddedPractice();
    }).catch(() => this.warnPractice());
  }
  // ---- oikean kitaran riffiharjoitus ----
  /** Itse kuitattu (true) tai kuittaus poistettu (false). */
  setMarked(i, l, u = Date.now()) {
    gi(i) && this.changePractice((d) => {
      const h = { ...pi(d.marked) };
      return (l ? fn(h[i]) : !Object.hasOwn(h, i)) ? !1 : (l ? h[i] = u : delete h[i], d.marked = h, !0);
    });
  }
  /** Mikrofoni kuuli koko riffin oikeassa järjestyksessä. */
  addHeard(i) {
    gi(i) && this.changePractice((l) => {
      const u = pi(l.heard), d = u?.[i];
      return l.heard = { ...u, [i]: (fn(d) ? d : 0) + 1 }, !0;
    });
  }
  setPracticeLast(i, l) {
    gi(i) && this.changePractice((u) => {
      const d = pi(u.last);
      return d?.riff === i && d.step === l ? !1 : (u.last = { ...d, riff: i, step: l }, !0);
    });
  }
}
function Hc() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
function dm({ store: o }) {
  const [i] = ie.useState(() => new ip(new qc(), o));
  return ie.useEffect(() => () => {
    i.dispose();
  }, [i]), /* @__PURE__ */ c.jsx(Ap, { game: i });
}
function hm({ store: o }) {
  const [i] = ie.useState(() => {
    const l = new qc();
    return new Hp(l, new Bp(l, o), o);
  });
  return ie.useEffect(() => (i.refreshProgress(), o.subscribePractice(i.refreshProgress)), [i, o]), ie.useEffect(() => () => {
    i.dispose();
  }, [i]), /* @__PURE__ */ c.jsx(im, { practice: i });
}
function pm({ mode: o }) {
  const [i] = ie.useState(() => new fm(Hc(), navigator.locks));
  ie.useEffect(() => {
    document.title = Sp(o);
  }, [o]), ie.useEffect(() => {
    const u = Hc();
    if (!u) return;
    const d = (m) => {
      m.storageArea !== u || ![Rn, bn, null].includes(m.key) || i.refreshPractice(m.key === null || m.key === Rn && m.newValue === null);
    }, h = (m) => {
      m.persisted && i.refreshPractice();
    };
    return window.addEventListener("storage", d), window.addEventListener("pageshow", h), () => {
      window.removeEventListener("storage", d), window.removeEventListener("pageshow", h);
    };
  }, [i]);
  const l = ie.useSyncExternalStore(i.subscribePractice, i.getWarning);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    l && /* @__PURE__ */ c.jsx("p", { role: "status", className: "riff-help", children: l }),
    o === "harjoitus" ? /* @__PURE__ */ c.jsx(hm, { store: i }) : o === "peli" ? /* @__PURE__ */ c.jsx(dm, { store: i }) : /* @__PURE__ */ c.jsx(sm, { store: i })
  ] });
}
window.addEventListener("pagehide", () => Kh());
const Wc = document.getElementById("riffikaiku");
Wc && kh.createRoot(Wc).render(/* @__PURE__ */ c.jsx(ie.StrictMode, { children: /* @__PURE__ */ c.jsx(pm, { mode: wp(location.search) }) }));
//# sourceMappingURL=app.js.map
