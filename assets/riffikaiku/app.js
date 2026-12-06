function yh(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var wa = { exports: {} }, ci = {}, Sa = { exports: {} }, Ee = {};
var Ec;
function kh() {
  if (Ec) return Ee;
  Ec = 1;
  var o = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), v = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), E = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), S = Symbol.iterator;
  function M(x) {
    return x === null || typeof x != "object" ? null : (x = S && x[S] || x["@@iterator"], typeof x == "function" ? x : null);
  }
  var L = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, O = Object.assign, T = {};
  function C(x, P, ue) {
    this.props = x, this.context = P, this.refs = T, this.updater = ue || L;
  }
  C.prototype.isReactComponent = {}, C.prototype.setState = function(x, P) {
    if (typeof x != "object" && typeof x != "function" && x != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, x, P, "setState");
  }, C.prototype.forceUpdate = function(x) {
    this.updater.enqueueForceUpdate(this, x, "forceUpdate");
  };
  function H() {
  }
  H.prototype = C.prototype;
  function G(x, P, ue) {
    this.props = x, this.context = P, this.refs = T, this.updater = ue || L;
  }
  var b = G.prototype = new H();
  b.constructor = G, O(b, C.prototype), b.isPureReactComponent = !0;
  var te = Array.isArray, ae = Object.prototype.hasOwnProperty, xe = { current: null }, oe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function V(x, P, ue) {
    var de, ge = {}, ye = null, _e = null;
    if (P != null) for (de in P.ref !== void 0 && (_e = P.ref), P.key !== void 0 && (ye = "" + P.key), P) ae.call(P, de) && !oe.hasOwnProperty(de) && (ge[de] = P[de]);
    var Se = arguments.length - 2;
    if (Se === 1) ge.children = ue;
    else if (1 < Se) {
      for (var Pe = Array(Se), z = 0; z < Se; z++) Pe[z] = arguments[z + 2];
      ge.children = Pe;
    }
    if (x && x.defaultProps) for (de in Se = x.defaultProps, Se) ge[de] === void 0 && (ge[de] = Se[de]);
    return { $$typeof: o, type: x, key: ye, ref: _e, props: ge, _owner: xe.current };
  }
  function le(x, P) {
    return { $$typeof: o, type: x.type, key: P, ref: x.ref, props: x.props, _owner: x._owner };
  }
  function we(x) {
    return typeof x == "object" && x !== null && x.$$typeof === o;
  }
  function Me(x) {
    var P = { "=": "=0", ":": "=2" };
    return "$" + x.replace(/[=:]/g, function(ue) {
      return P[ue];
    });
  }
  var Be = /\/+/g;
  function $e(x, P) {
    return typeof x == "object" && x !== null && x.key != null ? Me("" + x.key) : P.toString(36);
  }
  function Ae(x, P, ue, de, ge) {
    var ye = typeof x;
    (ye === "undefined" || ye === "boolean") && (x = null);
    var _e = !1;
    if (x === null) _e = !0;
    else switch (ye) {
      case "string":
      case "number":
        _e = !0;
        break;
      case "object":
        switch (x.$$typeof) {
          case o:
          case i:
            _e = !0;
        }
    }
    if (_e) return _e = x, ge = ge(_e), x = de === "" ? "." + $e(_e, 0) : de, te(ge) ? (ue = "", x != null && (ue = x.replace(Be, "$&/") + "/"), Ae(ge, P, ue, "", function(z) {
      return z;
    })) : ge != null && (we(ge) && (ge = le(ge, ue + (!ge.key || _e && _e.key === ge.key ? "" : ("" + ge.key).replace(Be, "$&/") + "/") + x)), P.push(ge)), 1;
    if (_e = 0, de = de === "" ? "." : de + ":", te(x)) for (var Se = 0; Se < x.length; Se++) {
      ye = x[Se];
      var Pe = de + $e(ye, Se);
      _e += Ae(ye, P, ue, Pe, ge);
    }
    else if (Pe = M(x), typeof Pe == "function") for (x = Pe.call(x), Se = 0; !(ye = x.next()).done; ) ye = ye.value, Pe = de + $e(ye, Se++), _e += Ae(ye, P, ue, Pe, ge);
    else if (ye === "object") throw P = String(x), Error("Objects are not valid as a React child (found: " + (P === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : P) + "). If you meant to render a collection of children, use an array instead.");
    return _e;
  }
  function We(x, P, ue) {
    if (x == null) return x;
    var de = [], ge = 0;
    return Ae(x, de, "", "", function(ye) {
      return P.call(ue, ye, ge++);
    }), de;
  }
  function Ve(x) {
    if (x._status === -1) {
      var P = x._result;
      P = P(), P.then(function(ue) {
        (x._status === 0 || x._status === -1) && (x._status = 1, x._result = ue);
      }, function(ue) {
        (x._status === 0 || x._status === -1) && (x._status = 2, x._result = ue);
      }), x._status === -1 && (x._status = 0, x._result = P);
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var Te = { current: null }, $ = { transition: null }, J = { ReactCurrentDispatcher: Te, ReactCurrentBatchConfig: $, ReactCurrentOwner: xe };
  function D() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ee.Children = { map: We, forEach: function(x, P, ue) {
    We(x, function() {
      P.apply(this, arguments);
    }, ue);
  }, count: function(x) {
    var P = 0;
    return We(x, function() {
      P++;
    }), P;
  }, toArray: function(x) {
    return We(x, function(P) {
      return P;
    }) || [];
  }, only: function(x) {
    if (!we(x)) throw Error("React.Children.only expected to receive a single React element child.");
    return x;
  } }, Ee.Component = C, Ee.Fragment = s, Ee.Profiler = d, Ee.PureComponent = G, Ee.StrictMode = u, Ee.Suspense = k, Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = J, Ee.act = D, Ee.cloneElement = function(x, P, ue) {
    if (x == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + x + ".");
    var de = O({}, x.props), ge = x.key, ye = x.ref, _e = x._owner;
    if (P != null) {
      if (P.ref !== void 0 && (ye = P.ref, _e = xe.current), P.key !== void 0 && (ge = "" + P.key), x.type && x.type.defaultProps) var Se = x.type.defaultProps;
      for (Pe in P) ae.call(P, Pe) && !oe.hasOwnProperty(Pe) && (de[Pe] = P[Pe] === void 0 && Se !== void 0 ? Se[Pe] : P[Pe]);
    }
    var Pe = arguments.length - 2;
    if (Pe === 1) de.children = ue;
    else if (1 < Pe) {
      Se = Array(Pe);
      for (var z = 0; z < Pe; z++) Se[z] = arguments[z + 2];
      de.children = Se;
    }
    return { $$typeof: o, type: x.type, key: ge, ref: ye, props: de, _owner: _e };
  }, Ee.createContext = function(x) {
    return x = { $$typeof: p, _currentValue: x, _currentValue2: x, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, x.Provider = { $$typeof: h, _context: x }, x.Consumer = x;
  }, Ee.createElement = V, Ee.createFactory = function(x) {
    var P = V.bind(null, x);
    return P.type = x, P;
  }, Ee.createRef = function() {
    return { current: null };
  }, Ee.forwardRef = function(x) {
    return { $$typeof: v, render: x };
  }, Ee.isValidElement = we, Ee.lazy = function(x) {
    return { $$typeof: _, _payload: { _status: -1, _result: x }, _init: Ve };
  }, Ee.memo = function(x, P) {
    return { $$typeof: E, type: x, compare: P === void 0 ? null : P };
  }, Ee.startTransition = function(x) {
    var P = $.transition;
    $.transition = {};
    try {
      x();
    } finally {
      $.transition = P;
    }
  }, Ee.unstable_act = D, Ee.useCallback = function(x, P) {
    return Te.current.useCallback(x, P);
  }, Ee.useContext = function(x) {
    return Te.current.useContext(x);
  }, Ee.useDebugValue = function() {
  }, Ee.useDeferredValue = function(x) {
    return Te.current.useDeferredValue(x);
  }, Ee.useEffect = function(x, P) {
    return Te.current.useEffect(x, P);
  }, Ee.useId = function() {
    return Te.current.useId();
  }, Ee.useImperativeHandle = function(x, P, ue) {
    return Te.current.useImperativeHandle(x, P, ue);
  }, Ee.useInsertionEffect = function(x, P) {
    return Te.current.useInsertionEffect(x, P);
  }, Ee.useLayoutEffect = function(x, P) {
    return Te.current.useLayoutEffect(x, P);
  }, Ee.useMemo = function(x, P) {
    return Te.current.useMemo(x, P);
  }, Ee.useReducer = function(x, P, ue) {
    return Te.current.useReducer(x, P, ue);
  }, Ee.useRef = function(x) {
    return Te.current.useRef(x);
  }, Ee.useState = function(x) {
    return Te.current.useState(x);
  }, Ee.useSyncExternalStore = function(x, P, ue) {
    return Te.current.useSyncExternalStore(x, P, ue);
  }, Ee.useTransition = function() {
    return Te.current.useTransition();
  }, Ee.version = "18.3.1", Ee;
}
var _c;
function Da() {
  return _c || (_c = 1, Sa.exports = kh()), Sa.exports;
}
var Nc;
function xh() {
  if (Nc) return ci;
  Nc = 1;
  var o = Da(), i = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, d = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(v, k, E) {
    var _, S = {}, M = null, L = null;
    E !== void 0 && (M = "" + E), k.key !== void 0 && (M = "" + k.key), k.ref !== void 0 && (L = k.ref);
    for (_ in k) u.call(k, _) && !h.hasOwnProperty(_) && (S[_] = k[_]);
    if (v && v.defaultProps) for (_ in k = v.defaultProps, k) S[_] === void 0 && (S[_] = k[_]);
    return { $$typeof: i, type: v, key: M, ref: L, props: S, _owner: d.current };
  }
  return ci.Fragment = s, ci.jsx = p, ci.jsxs = p, ci;
}
var Tc;
function wh() {
  return Tc || (Tc = 1, wa.exports = xh()), wa.exports;
}
var c = wh(), ie = Da(), Ts = {}, ja = { exports: {} }, Et = {}, Ea = { exports: {} }, _a = {};
var Mc;
function Sh() {
  return Mc || (Mc = 1, (function(o) {
    function i($, J) {
      var D = $.length;
      $.push(J);
      e: for (; 0 < D; ) {
        var x = D - 1 >>> 1, P = $[x];
        if (0 < d(P, J)) $[x] = J, $[D] = P, D = x;
        else break e;
      }
    }
    function s($) {
      return $.length === 0 ? null : $[0];
    }
    function u($) {
      if ($.length === 0) return null;
      var J = $[0], D = $.pop();
      if (D !== J) {
        $[0] = D;
        e: for (var x = 0, P = $.length, ue = P >>> 1; x < ue; ) {
          var de = 2 * (x + 1) - 1, ge = $[de], ye = de + 1, _e = $[ye];
          if (0 > d(ge, D)) ye < P && 0 > d(_e, ge) ? ($[x] = _e, $[ye] = D, x = ye) : ($[x] = ge, $[de] = D, x = de);
          else if (ye < P && 0 > d(_e, D)) $[x] = _e, $[ye] = D, x = ye;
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
      var p = Date, v = p.now();
      o.unstable_now = function() {
        return p.now() - v;
      };
    }
    var k = [], E = [], _ = 1, S = null, M = 3, L = !1, O = !1, T = !1, C = typeof setTimeout == "function" ? setTimeout : null, H = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function b($) {
      for (var J = s(E); J !== null; ) {
        if (J.callback === null) u(E);
        else if (J.startTime <= $) u(E), J.sortIndex = J.expirationTime, i(k, J);
        else break;
        J = s(E);
      }
    }
    function te($) {
      if (T = !1, b($), !O) if (s(k) !== null) O = !0, Ve(ae);
      else {
        var J = s(E);
        J !== null && Te(te, J.startTime - $);
      }
    }
    function ae($, J) {
      O = !1, T && (T = !1, H(V), V = -1), L = !0;
      var D = M;
      try {
        for (b(J), S = s(k); S !== null && (!(S.expirationTime > J) || $ && !Me()); ) {
          var x = S.callback;
          if (typeof x == "function") {
            S.callback = null, M = S.priorityLevel;
            var P = x(S.expirationTime <= J);
            J = o.unstable_now(), typeof P == "function" ? S.callback = P : S === s(k) && u(k), b(J);
          } else u(k);
          S = s(k);
        }
        if (S !== null) var ue = !0;
        else {
          var de = s(E);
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
      return s(k);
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
      var x = o.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? x + D : x) : D = x, $) {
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
      return P = D + P, $ = { id: _++, callback: J, priorityLevel: $, startTime: D, expirationTime: P, sortIndex: -1 }, D > x ? ($.sortIndex = D, i(E, $), s(k) === null && $ === s(E) && (T ? (H(V), V = -1) : T = !0, Te(te, D - x))) : ($.sortIndex = P, i(k, $), O || L || (O = !0, Ve(ae))), $;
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
  })(_a)), _a;
}
var Cc;
function jh() {
  return Cc || (Cc = 1, Ea.exports = Sh()), Ea.exports;
}
var Pc;
function Eh() {
  if (Pc) return Et;
  Pc = 1;
  var o = Da(), i = jh();
  function s(e) {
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
  var v = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, E = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, _ = {}, S = {};
  function M(e) {
    return k.call(S, e) ? !0 : k.call(_, e) ? !1 : E.test(e) ? S[e] = !0 : (_[e] = !0, !1);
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
  function T(e, t, n, r, l, a, f) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = a, this.removeEmptyString = f;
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
    var l = C.hasOwnProperty(t) ? C[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (O(t, n, l, r) && (n = null), r || l === null ? M(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var te = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ae = /* @__PURE__ */ Symbol.for("react.element"), xe = /* @__PURE__ */ Symbol.for("react.portal"), oe = /* @__PURE__ */ Symbol.for("react.fragment"), V = /* @__PURE__ */ Symbol.for("react.strict_mode"), le = /* @__PURE__ */ Symbol.for("react.profiler"), we = /* @__PURE__ */ Symbol.for("react.provider"), Me = /* @__PURE__ */ Symbol.for("react.context"), Be = /* @__PURE__ */ Symbol.for("react.forward_ref"), $e = /* @__PURE__ */ Symbol.for("react.suspense"), Ae = /* @__PURE__ */ Symbol.for("react.suspense_list"), We = /* @__PURE__ */ Symbol.for("react.memo"), Ve = /* @__PURE__ */ Symbol.for("react.lazy"), Te = /* @__PURE__ */ Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function J(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var D = Object.assign, x;
  function P(e) {
    if (x === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      x = t && t[1] || "";
    }
    return `
` + x + e;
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
        for (var l = N.stack.split(`
`), a = r.stack.split(`
`), f = l.length - 1, m = a.length - 1; 1 <= f && 0 <= m && l[f] !== a[m]; ) m--;
        for (; 1 <= f && 0 <= m; f--, m--) if (l[f] !== a[m]) {
          if (f !== 1 || m !== 1)
            do
              if (f--, m--, 0 > m || l[f] !== a[m]) {
                var g = `
` + l[f].replace(" at new ", " at ");
                return e.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", e.displayName)), g;
              }
            while (1 <= f && 0 <= m);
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
  function _e(e) {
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
      var l = n.get, a = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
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
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Se(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ne(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return D({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ue(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if (je(n)) {
          if (1 < n.length) throw Error(s(93));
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
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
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
      var r = n.indexOf("--") === 0, l = Fe(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var me = D({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function it(e, t) {
    if (t) {
      if (me[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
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
  function Xn(e) {
    if (e = qr(e)) {
      if (typeof Ln != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = Ui(t), Ln(e.stateNode, e.type, t));
    }
  }
  function Va(e) {
    Gt ? Qt ? Qt.push(e) : Qt = [e] : Gt = e;
  }
  function Ua() {
    if (Gt) {
      var e = Gt, t = Qt;
      if (Qt = Gt = null, Xn(e), t) for (e = 0; e < t.length; e++) Xn(t[e]);
    }
  }
  function Ha(e, t) {
    return e(t);
  }
  function Wa() {
  }
  var zs = !1;
  function Ka(e, t, n) {
    if (zs) return e(t, n);
    zs = !0;
    try {
      return Ha(e, t, n);
    } finally {
      zs = !1, (Gt !== null || Qt !== null) && (Wa(), Ua());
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
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var Ds = !1;
  if (v) try {
    var Cr = {};
    Object.defineProperty(Cr, "passive", { get: function() {
      Ds = !0;
    } }), window.addEventListener("test", Cr, Cr), window.removeEventListener("test", Cr, Cr);
  } catch {
    Ds = !1;
  }
  function Ef(e, t, n, r, l, a, f, m, g) {
    var N = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, N);
    } catch (A) {
      this.onError(A);
    }
  }
  var Pr = !1, xi = null, wi = !1, Bs = null, _f = { onError: function(e) {
    Pr = !0, xi = e;
  } };
  function Nf(e, t, n, r, l, a, f, m, g) {
    Pr = !1, xi = null, Ef.apply(_f, arguments);
  }
  function Tf(e, t, n, r, l, a, f, m, g) {
    if (Nf.apply(this, arguments), Pr) {
      if (Pr) {
        var N = xi;
        Pr = !1, xi = null;
      } else throw Error(s(198));
      wi || (wi = !0, Bs = N);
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
  function Ga(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Qa(e) {
    if (An(e) !== e) throw Error(s(188));
  }
  function Mf(e) {
    var t = e.alternate;
    if (!t) {
      if (t = An(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var a = l.alternate;
      if (a === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === a.child) {
        for (a = l.child; a; ) {
          if (a === n) return Qa(l), e;
          if (a === r) return Qa(l), t;
          a = a.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = l, r = a;
      else {
        for (var f = !1, m = l.child; m; ) {
          if (m === n) {
            f = !0, n = l, r = a;
            break;
          }
          if (m === r) {
            f = !0, r = l, n = a;
            break;
          }
          m = m.sibling;
        }
        if (!f) {
          for (m = a.child; m; ) {
            if (m === n) {
              f = !0, n = a, r = l;
              break;
            }
            if (m === r) {
              f = !0, r = a, n = l;
              break;
            }
            m = m.sibling;
          }
          if (!f) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function ba(e) {
    return e = Mf(e), e !== null ? qa(e) : null;
  }
  function qa(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = qa(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ya = i.unstable_scheduleCallback, Xa = i.unstable_cancelCallback, Cf = i.unstable_shouldYield, Pf = i.unstable_requestPaint, Je = i.unstable_now, Rf = i.unstable_getCurrentPriorityLevel, Vs = i.unstable_ImmediatePriority, Ja = i.unstable_UserBlockingPriority, Si = i.unstable_NormalPriority, Lf = i.unstable_LowPriority, Za = i.unstable_IdlePriority, ji = null, bt = null;
  function Af(e) {
    if (bt && typeof bt.onCommitFiberRoot == "function") try {
      bt.onCommitFiberRoot(ji, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var $t = Math.clz32 ? Math.clz32 : Ff, If = Math.log, Of = Math.LN2;
  function Ff(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (If(e) / Of | 0) | 0;
  }
  var Ei = 64, _i = 4194304;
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
  function Ni(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, a = e.pingedLanes, f = n & 268435455;
    if (f !== 0) {
      var m = f & ~l;
      m !== 0 ? r = Rr(m) : (a &= f, a !== 0 && (r = Rr(a)));
    } else f = n & ~l, f !== 0 ? r = Rr(f) : a !== 0 && (r = Rr(a));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, a = t & -t, l >= a || l === 16 && (a & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - $t(t), l = 1 << n, r |= e[n], t &= ~l;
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
  function zf(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, a = e.pendingLanes; 0 < a; ) {
      var f = 31 - $t(a), m = 1 << f, g = l[f];
      g === -1 ? ((m & n) === 0 || (m & r) !== 0) && (l[f] = $f(m, t)) : g <= t && (e.expiredLanes |= m), a &= ~m;
    }
  }
  function Us(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function eo() {
    var e = Ei;
    return Ei <<= 1, (Ei & 4194240) === 0 && (Ei = 64), e;
  }
  function Hs(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Lr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - $t(t), e[t] = n;
  }
  function Df(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - $t(n), a = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~a;
    }
  }
  function Ws(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - $t(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var ze = 0;
  function to(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var no, Ks, ro, io, so, Gs = !1, Ti = [], dn = null, hn = null, pn = null, Ar = /* @__PURE__ */ new Map(), Ir = /* @__PURE__ */ new Map(), mn = [], Bf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function lo(e, t) {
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
  function Or(e, t, n, r, l, a) {
    return e === null || e.nativeEvent !== a ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: a, targetContainers: [l] }, t !== null && (t = qr(t), t !== null && Ks(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Vf(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return dn = Or(dn, e, t, n, r, l), !0;
      case "dragenter":
        return hn = Or(hn, e, t, n, r, l), !0;
      case "mouseover":
        return pn = Or(pn, e, t, n, r, l), !0;
      case "pointerover":
        var a = l.pointerId;
        return Ar.set(a, Or(Ar.get(a) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return a = l.pointerId, Ir.set(a, Or(Ir.get(a) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function ao(e) {
    var t = In(e.target);
    if (t !== null) {
      var n = An(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Ga(n), t !== null) {
            e.blockedOn = t, so(e.priority, function() {
              ro(n);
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
      var n = bs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        tn = r, n.target.dispatchEvent(r), tn = null;
      } else return t = qr(n), t !== null && Ks(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function oo(e, t, n) {
    Mi(e) && n.delete(t);
  }
  function Uf() {
    Gs = !1, dn !== null && Mi(dn) && (dn = null), hn !== null && Mi(hn) && (hn = null), pn !== null && Mi(pn) && (pn = null), Ar.forEach(oo), Ir.forEach(oo);
  }
  function Fr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Gs || (Gs = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Uf)));
  }
  function $r(e) {
    function t(l) {
      return Fr(l, e);
    }
    if (0 < Ti.length) {
      Fr(Ti[0], e);
      for (var n = 1; n < Ti.length; n++) {
        var r = Ti[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (dn !== null && Fr(dn, e), hn !== null && Fr(hn, e), pn !== null && Fr(pn, e), Ar.forEach(t), Ir.forEach(t), n = 0; n < mn.length; n++) r = mn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < mn.length && (n = mn[0], n.blockedOn === null); ) ao(n), n.blockedOn === null && mn.shift();
  }
  var Jn = te.ReactCurrentBatchConfig, Ci = !0;
  function Hf(e, t, n, r) {
    var l = ze, a = Jn.transition;
    Jn.transition = null;
    try {
      ze = 1, Qs(e, t, n, r);
    } finally {
      ze = l, Jn.transition = a;
    }
  }
  function Wf(e, t, n, r) {
    var l = ze, a = Jn.transition;
    Jn.transition = null;
    try {
      ze = 4, Qs(e, t, n, r);
    } finally {
      ze = l, Jn.transition = a;
    }
  }
  function Qs(e, t, n, r) {
    if (Ci) {
      var l = bs(e, t, n, r);
      if (l === null) fl(e, t, r, Pi, n), lo(e, r);
      else if (Vf(l, e, t, n, r)) r.stopPropagation();
      else if (lo(e, r), t & 4 && -1 < Bf.indexOf(e)) {
        for (; l !== null; ) {
          var a = qr(l);
          if (a !== null && no(a), a = bs(e, t, n, r), a === null && fl(e, t, r, Pi, n), a === l) break;
          l = a;
        }
        l !== null && r.stopPropagation();
      } else fl(e, t, r, null, n);
    }
  }
  var Pi = null;
  function bs(e, t, n, r) {
    if (Pi = null, e = Pt(r), e = In(e), e !== null) if (t = An(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Ga(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Pi = e, null;
  }
  function uo(e) {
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
        switch (Rf()) {
          case Vs:
            return 1;
          case Ja:
            return 4;
          case Si:
          case Lf:
            return 16;
          case Za:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var vn = null, qs = null, Ri = null;
  function co() {
    if (Ri) return Ri;
    var e, t = qs, n = t.length, r, l = "value" in vn ? vn.value : vn.textContent, a = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var f = n - e;
    for (r = 1; r <= f && t[n - r] === l[a - r]; r++) ;
    return Ri = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Li(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ai() {
    return !0;
  }
  function fo() {
    return !1;
  }
  function _t(e) {
    function t(n, r, l, a, f) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = a, this.target = f, this.currentTarget = null;
      for (var m in e) e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(a) : a[m]);
      return this.isDefaultPrevented = (a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1) ? Ai : fo, this.isPropagationStopped = fo, this;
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
  var Zn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ys = _t(Zn), zr = D({}, Zn, { view: 0, detail: 0 }), Kf = _t(zr), Xs, Js, Dr, Ii = D({}, zr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: el, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Dr && (Dr && e.type === "mousemove" ? (Xs = e.screenX - Dr.screenX, Js = e.screenY - Dr.screenY) : Js = Xs = 0, Dr = e), Xs);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Js;
  } }), ho = _t(Ii), Gf = D({}, Ii, { dataTransfer: 0 }), Qf = _t(Gf), bf = D({}, zr, { relatedTarget: 0 }), Zs = _t(bf), qf = D({}, Zn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Yf = _t(qf), Xf = D({}, Zn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Jf = _t(Xf), Zf = D({}, Zn, { data: 0 }), po = _t(Zf), ed = {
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
  }, td = {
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
  }, nd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function rd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = nd[e]) ? !!t[e] : !1;
  }
  function el() {
    return rd;
  }
  var id = D({}, zr, { key: function(e) {
    if (e.key) {
      var t = ed[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Li(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? td[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: el, charCode: function(e) {
    return e.type === "keypress" ? Li(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Li(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), sd = _t(id), ld = D({}, Ii, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), mo = _t(ld), ad = D({}, zr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: el }), od = _t(ad), ud = D({}, Zn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), cd = _t(ud), fd = D({}, Ii, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), dd = _t(fd), hd = [9, 13, 27, 32], tl = v && "CompositionEvent" in window, Br = null;
  v && "documentMode" in document && (Br = document.documentMode);
  var pd = v && "TextEvent" in window && !Br, vo = v && (!tl || Br && 8 < Br && 11 >= Br), go = " ", yo = !1;
  function ko(e, t) {
    switch (e) {
      case "keyup":
        return hd.indexOf(t.keyCode) !== -1;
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
  function xo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var er = !1;
  function md(e, t) {
    switch (e) {
      case "compositionend":
        return xo(t);
      case "keypress":
        return t.which !== 32 ? null : (yo = !0, go);
      case "textInput":
        return e = t.data, e === go && yo ? null : e;
      default:
        return null;
    }
  }
  function vd(e, t) {
    if (er) return e === "compositionend" || !tl && ko(e, t) ? (e = co(), Ri = qs = vn = null, er = !1, e) : null;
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
        return vo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var gd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function wo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!gd[e.type] : t === "textarea";
  }
  function So(e, t, n, r) {
    Va(r), t = Di(t, "onChange"), 0 < t.length && (n = new Ys("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Vr = null, Ur = null;
  function yd(e) {
    Bo(e, 0);
  }
  function Oi(e) {
    var t = sr(e);
    if (B(t)) return e;
  }
  function kd(e, t) {
    if (e === "change") return t;
  }
  var jo = !1;
  if (v) {
    var nl;
    if (v) {
      var rl = "oninput" in document;
      if (!rl) {
        var Eo = document.createElement("div");
        Eo.setAttribute("oninput", "return;"), rl = typeof Eo.oninput == "function";
      }
      nl = rl;
    } else nl = !1;
    jo = nl && (!document.documentMode || 9 < document.documentMode);
  }
  function _o() {
    Vr && (Vr.detachEvent("onpropertychange", No), Ur = Vr = null);
  }
  function No(e) {
    if (e.propertyName === "value" && Oi(Ur)) {
      var t = [];
      So(t, Ur, e, Pt(e)), Ka(yd, t);
    }
  }
  function xd(e, t, n) {
    e === "focusin" ? (_o(), Vr = t, Ur = n, Vr.attachEvent("onpropertychange", No)) : e === "focusout" && _o();
  }
  function wd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Oi(Ur);
  }
  function Sd(e, t) {
    if (e === "click") return Oi(t);
  }
  function jd(e, t) {
    if (e === "input" || e === "change") return Oi(t);
  }
  function Ed(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zt = typeof Object.is == "function" ? Object.is : Ed;
  function Hr(e, t) {
    if (zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!k.call(t, l) || !zt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function To(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Mo(e, t) {
    var n = To(e);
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
      n = To(n);
    }
  }
  function Co(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Co(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Po() {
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
  function il(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function _d(e) {
    var t = Po(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Co(n.ownerDocument.documentElement, n)) {
      if (r !== null && il(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, a = Math.min(r.start, l);
          r = r.end === void 0 ? a : Math.min(r.end, l), !e.extend && a > r && (l = r, r = a, a = l), l = Mo(n, a);
          var f = Mo(
            n,
            r
          );
          l && f && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== f.node || e.focusOffset !== f.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), a > r ? (e.addRange(t), e.extend(f.node, f.offset)) : (t.setEnd(f.node, f.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Nd = v && "documentMode" in document && 11 >= document.documentMode, tr = null, sl = null, Wr = null, ll = !1;
  function Ro(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ll || tr == null || tr !== ee(r) || (r = tr, "selectionStart" in r && il(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Wr && Hr(Wr, r) || (Wr = r, r = Di(sl, "onSelect"), 0 < r.length && (t = new Ys("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = tr)));
  }
  function Fi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var nr = { animationend: Fi("Animation", "AnimationEnd"), animationiteration: Fi("Animation", "AnimationIteration"), animationstart: Fi("Animation", "AnimationStart"), transitionend: Fi("Transition", "TransitionEnd") }, al = {}, Lo = {};
  v && (Lo = document.createElement("div").style, "AnimationEvent" in window || (delete nr.animationend.animation, delete nr.animationiteration.animation, delete nr.animationstart.animation), "TransitionEvent" in window || delete nr.transitionend.transition);
  function $i(e) {
    if (al[e]) return al[e];
    if (!nr[e]) return e;
    var t = nr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Lo) return al[e] = t[n];
    return e;
  }
  var Ao = $i("animationend"), Io = $i("animationiteration"), Oo = $i("animationstart"), Fo = $i("transitionend"), $o = /* @__PURE__ */ new Map(), zo = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function gn(e, t) {
    $o.set(e, t), h(t, [e]);
  }
  for (var ol = 0; ol < zo.length; ol++) {
    var ul = zo[ol], Td = ul.toLowerCase(), Md = ul[0].toUpperCase() + ul.slice(1);
    gn(Td, "on" + Md);
  }
  gn(Ao, "onAnimationEnd"), gn(Io, "onAnimationIteration"), gn(Oo, "onAnimationStart"), gn("dblclick", "onDoubleClick"), gn("focusin", "onFocus"), gn("focusout", "onBlur"), gn(Fo, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Kr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Cd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Kr));
  function Do(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Tf(r, t, void 0, e), e.currentTarget = null;
  }
  function Bo(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var a = void 0;
        if (t) for (var f = r.length - 1; 0 <= f; f--) {
          var m = r[f], g = m.instance, N = m.currentTarget;
          if (m = m.listener, g !== a && l.isPropagationStopped()) break e;
          Do(l, m, N), a = g;
        }
        else for (f = 0; f < r.length; f++) {
          if (m = r[f], g = m.instance, N = m.currentTarget, m = m.listener, g !== a && l.isPropagationStopped()) break e;
          Do(l, m, N), a = g;
        }
      }
    }
    if (wi) throw e = Bs, wi = !1, Bs = null, e;
  }
  function Ke(e, t) {
    var n = t[gl];
    n === void 0 && (n = t[gl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Vo(t, e, 2, !1), n.add(r));
  }
  function cl(e, t, n) {
    var r = 0;
    t && (r |= 4), Vo(n, e, r, t);
  }
  var zi = "_reactListening" + Math.random().toString(36).slice(2);
  function Gr(e) {
    if (!e[zi]) {
      e[zi] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Cd.has(n) || cl(n, !1, e), cl(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[zi] || (t[zi] = !0, cl("selectionchange", !1, t));
    }
  }
  function Vo(e, t, n, r) {
    switch (uo(t)) {
      case 1:
        var l = Hf;
        break;
      case 4:
        l = Wf;
        break;
      default:
        l = Qs;
    }
    n = l.bind(null, t, n, e), l = void 0, !Ds || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function fl(e, t, n, r, l) {
    var a = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var f = r.tag;
      if (f === 3 || f === 4) {
        var m = r.stateNode.containerInfo;
        if (m === l || m.nodeType === 8 && m.parentNode === l) break;
        if (f === 4) for (f = r.return; f !== null; ) {
          var g = f.tag;
          if ((g === 3 || g === 4) && (g = f.stateNode.containerInfo, g === l || g.nodeType === 8 && g.parentNode === l)) return;
          f = f.return;
        }
        for (; m !== null; ) {
          if (f = In(m), f === null) return;
          if (g = f.tag, g === 5 || g === 6) {
            r = a = f;
            continue e;
          }
          m = m.parentNode;
        }
      }
      r = r.return;
    }
    Ka(function() {
      var N = a, A = Pt(n), I = [];
      e: {
        var R = $o.get(e);
        if (R !== void 0) {
          var U = Ys, K = e;
          switch (e) {
            case "keypress":
              if (Li(n) === 0) break e;
            case "keydown":
            case "keyup":
              U = sd;
              break;
            case "focusin":
              K = "focus", U = Zs;
              break;
            case "focusout":
              K = "blur", U = Zs;
              break;
            case "beforeblur":
            case "afterblur":
              U = Zs;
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
              U = ho;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = Qf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = od;
              break;
            case Ao:
            case Io:
            case Oo:
              U = Yf;
              break;
            case Fo:
              U = cd;
              break;
            case "scroll":
              U = Kf;
              break;
            case "wheel":
              U = dd;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = Jf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = mo;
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
            if (Q = ho, F = "onMouseLeave", w = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (Q = mo, F = "onPointerLeave", w = "onPointerEnter", y = "pointer"), Ze = U == null ? R : sr(U), j = K == null ? R : sr(K), R = new Q(F, y + "leave", U, n, A), R.target = Ze, R.relatedTarget = j, F = null, In(A) === N && (Q = new Q(w, y + "enter", K, n, A), Q.target = j, Q.relatedTarget = Ze, F = Q), Ze = F, U && K) t: {
              for (Q = U, w = K, y = 0, j = Q; j; j = rr(j)) y++;
              for (j = 0, F = w; F; F = rr(F)) j++;
              for (; 0 < y - j; ) Q = rr(Q), y--;
              for (; 0 < j - y; ) w = rr(w), j--;
              for (; y--; ) {
                if (Q === w || w !== null && Q === w.alternate) break t;
                Q = rr(Q), w = rr(w);
              }
              Q = null;
            }
            else Q = null;
            U !== null && Uo(I, R, U, Q, !1), K !== null && Ze !== null && Uo(I, Ze, K, Q, !0);
          }
        }
        e: {
          if (R = N ? sr(N) : window, U = R.nodeName && R.nodeName.toLowerCase(), U === "select" || U === "input" && R.type === "file") var X = kd;
          else if (wo(R)) if (jo) X = jd;
          else {
            X = wd;
            var ne = xd;
          }
          else (U = R.nodeName) && U.toLowerCase() === "input" && (R.type === "checkbox" || R.type === "radio") && (X = Sd);
          if (X && (X = X(e, N))) {
            So(I, X, n, A);
            break e;
          }
          ne && ne(e, R, N), e === "focusout" && (ne = R._wrapperState) && ne.controlled && R.type === "number" && pe(R, "number", R.value);
        }
        switch (ne = N ? sr(N) : window, e) {
          case "focusin":
            (wo(ne) || ne.contentEditable === "true") && (tr = ne, sl = N, Wr = null);
            break;
          case "focusout":
            Wr = sl = tr = null;
            break;
          case "mousedown":
            ll = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ll = !1, Ro(I, n, A);
            break;
          case "selectionchange":
            if (Nd) break;
          case "keydown":
          case "keyup":
            Ro(I, n, A);
        }
        var re;
        if (tl) e: {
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
        else er ? ko(e, n) && (ce = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ce = "onCompositionStart");
        ce && (vo && n.locale !== "ko" && (er || ce !== "onCompositionStart" ? ce === "onCompositionEnd" && er && (re = co()) : (vn = A, qs = "value" in vn ? vn.value : vn.textContent, er = !0)), ne = Di(N, ce), 0 < ne.length && (ce = new po(ce, e, null, n, A), I.push({ event: ce, listeners: ne }), re ? ce.data = re : (re = xo(n), re !== null && (ce.data = re)))), (re = pd ? md(e, n) : vd(e, n)) && (N = Di(N, "onBeforeInput"), 0 < N.length && (A = new po("onBeforeInput", "beforeinput", null, n, A), I.push({ event: A, listeners: N }), A.data = re));
      }
      Bo(I, t);
    });
  }
  function Qr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Di(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, a = l.stateNode;
      l.tag === 5 && a !== null && (l = a, a = Mr(e, n), a != null && r.unshift(Qr(e, a, l)), a = Mr(e, t), a != null && r.push(Qr(e, a, l))), e = e.return;
    }
    return r;
  }
  function rr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Uo(e, t, n, r, l) {
    for (var a = t._reactName, f = []; n !== null && n !== r; ) {
      var m = n, g = m.alternate, N = m.stateNode;
      if (g !== null && g === r) break;
      m.tag === 5 && N !== null && (m = N, l ? (g = Mr(n, a), g != null && f.unshift(Qr(n, g, m))) : l || (g = Mr(n, a), g != null && f.push(Qr(n, g, m)))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var Pd = /\r\n?/g, Rd = /\u0000|\uFFFD/g;
  function Ho(e) {
    return (typeof e == "string" ? e : "" + e).replace(Pd, `
`).replace(Rd, "");
  }
  function Bi(e, t, n) {
    if (t = Ho(t), Ho(e) !== t && n) throw Error(s(425));
  }
  function Vi() {
  }
  var dl = null, hl = null;
  function pl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ml = typeof setTimeout == "function" ? setTimeout : void 0, Ld = typeof clearTimeout == "function" ? clearTimeout : void 0, Wo = typeof Promise == "function" ? Promise : void 0, Ad = typeof queueMicrotask == "function" ? queueMicrotask : typeof Wo < "u" ? function(e) {
    return Wo.resolve(null).then(e).catch(Id);
  } : ml;
  function Id(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function vl(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), $r(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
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
  function Ko(e) {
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
  var ir = Math.random().toString(36).slice(2), qt = "__reactFiber$" + ir, br = "__reactProps$" + ir, nn = "__reactContainer$" + ir, gl = "__reactEvents$" + ir, Od = "__reactListeners$" + ir, Fd = "__reactHandles$" + ir;
  function In(e) {
    var t = e[qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[nn] || n[qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ko(e); e !== null; ) {
          if (n = e[qt]) return n;
          e = Ko(e);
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
  function sr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Ui(e) {
    return e[br] || null;
  }
  var yl = [], lr = -1;
  function kn(e) {
    return { current: e };
  }
  function Ge(e) {
    0 > lr || (e.current = yl[lr], yl[lr] = null, lr--);
  }
  function He(e, t) {
    lr++, yl[lr] = e.current, e.current = t;
  }
  var xn = {}, dt = kn(xn), kt = kn(!1), On = xn;
  function ar(e, t) {
    var n = e.type.contextTypes;
    if (!n) return xn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, a;
    for (a in n) l[a] = t[a];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function xt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Hi() {
    Ge(kt), Ge(dt);
  }
  function Go(e, t, n) {
    if (dt.current !== xn) throw Error(s(168));
    He(dt, t), He(kt, n);
  }
  function Qo(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, _e(e) || "Unknown", l));
    return D({}, n, r);
  }
  function Wi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || xn, On = dt.current, He(dt, e), He(kt, kt.current), !0;
  }
  function bo(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Qo(e, t, On), r.__reactInternalMemoizedMergedChildContext = e, Ge(kt), Ge(dt), He(dt, e)) : Ge(kt), He(kt, n);
  }
  var rn = null, Ki = !1, kl = !1;
  function qo(e) {
    rn === null ? rn = [e] : rn.push(e);
  }
  function $d(e) {
    Ki = !0, qo(e);
  }
  function wn() {
    if (!kl && rn !== null) {
      kl = !0;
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
      } catch (l) {
        throw rn !== null && (rn = rn.slice(e + 1)), Ya(Vs, wn), l;
      } finally {
        ze = t, kl = !1;
      }
    }
    return null;
  }
  var or = [], ur = 0, Gi = null, Qi = 0, Rt = [], Lt = 0, Fn = null, sn = 1, ln = "";
  function $n(e, t) {
    or[ur++] = Qi, or[ur++] = Gi, Gi = e, Qi = t;
  }
  function Yo(e, t, n) {
    Rt[Lt++] = sn, Rt[Lt++] = ln, Rt[Lt++] = Fn, Fn = e;
    var r = sn;
    e = ln;
    var l = 32 - $t(r) - 1;
    r &= ~(1 << l), n += 1;
    var a = 32 - $t(t) + l;
    if (30 < a) {
      var f = l - l % 5;
      a = (r & (1 << f) - 1).toString(32), r >>= f, l -= f, sn = 1 << 32 - $t(t) + l | n << l | r, ln = a + e;
    } else sn = 1 << a | n << l | r, ln = e;
  }
  function xl(e) {
    e.return !== null && ($n(e, 1), Yo(e, 1, 0));
  }
  function wl(e) {
    for (; e === Gi; ) Gi = or[--ur], or[ur] = null, Qi = or[--ur], or[ur] = null;
    for (; e === Fn; ) Fn = Rt[--Lt], Rt[Lt] = null, ln = Rt[--Lt], Rt[Lt] = null, sn = Rt[--Lt], Rt[Lt] = null;
  }
  var Nt = null, Tt = null, Qe = !1, Dt = null;
  function Xo(e, t) {
    var n = Ft(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Jo(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Nt = e, Tt = yn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Nt = e, Tt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Fn !== null ? { id: sn, overflow: ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ft(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Nt = e, Tt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Sl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function jl(e) {
    if (Qe) {
      var t = Tt;
      if (t) {
        var n = t;
        if (!Jo(e, t)) {
          if (Sl(e)) throw Error(s(418));
          t = yn(n.nextSibling);
          var r = Nt;
          t && Jo(e, t) ? Xo(r, n) : (e.flags = e.flags & -4097 | 2, Qe = !1, Nt = e);
        }
      } else {
        if (Sl(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Qe = !1, Nt = e;
      }
    }
  }
  function Zo(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Nt = e;
  }
  function bi(e) {
    if (e !== Nt) return !1;
    if (!Qe) return Zo(e), Qe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !pl(e.type, e.memoizedProps)), t && (t = Tt)) {
      if (Sl(e)) throw eu(), Error(s(418));
      for (; t; ) Xo(e, t), t = yn(t.nextSibling);
    }
    if (Zo(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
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
    } else Tt = Nt ? yn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function eu() {
    for (var e = Tt; e; ) e = yn(e.nextSibling);
  }
  function cr() {
    Tt = Nt = null, Qe = !1;
  }
  function El(e) {
    Dt === null ? Dt = [e] : Dt.push(e);
  }
  var zd = te.ReactCurrentBatchConfig;
  function Yr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var l = r, a = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === a ? t.ref : (t = function(f) {
          var m = l.refs;
          f === null ? delete m[a] : m[a] = f;
        }, t._stringRef = a, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function qi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function tu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function nu(e) {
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
    function l(w, y) {
      return w = Cn(w, y), w.index = 0, w.sibling = null, w;
    }
    function a(w, y, j) {
      return w.index = j, e ? (j = w.alternate, j !== null ? (j = j.index, j < y ? (w.flags |= 2, y) : j) : (w.flags |= 2, y)) : (w.flags |= 1048576, y);
    }
    function f(w) {
      return e && w.alternate === null && (w.flags |= 2), w;
    }
    function m(w, y, j, F) {
      return y === null || y.tag !== 6 ? (y = ma(j, w.mode, F), y.return = w, y) : (y = l(y, j), y.return = w, y);
    }
    function g(w, y, j, F) {
      var X = j.type;
      return X === oe ? A(w, y, j.props.children, F, j.key) : y !== null && (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Ve && tu(X) === y.type) ? (F = l(y, j.props), F.ref = Yr(w, y, j), F.return = w, F) : (F = ks(j.type, j.key, j.props, null, w.mode, F), F.ref = Yr(w, y, j), F.return = w, F);
    }
    function N(w, y, j, F) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== j.containerInfo || y.stateNode.implementation !== j.implementation ? (y = va(j, w.mode, F), y.return = w, y) : (y = l(y, j.children || []), y.return = w, y);
    }
    function A(w, y, j, F, X) {
      return y === null || y.tag !== 7 ? (y = Kn(j, w.mode, F, X), y.return = w, y) : (y = l(y, j), y.return = w, y);
    }
    function I(w, y, j) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return y = ma("" + y, w.mode, j), y.return = w, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case ae:
            return j = ks(y.type, y.key, y.props, null, w.mode, j), j.ref = Yr(w, null, y), j.return = w, j;
          case xe:
            return y = va(y, w.mode, j), y.return = w, y;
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
      if (typeof j == "string" && j !== "" || typeof j == "number") return X !== null ? null : m(w, y, "" + j, F);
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
      if (typeof F == "string" && F !== "" || typeof F == "number") return w = w.get(j) || null, m(y, w, "" + F, X);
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
      if (typeof X != "function") throw Error(s(150));
      if (j = X.call(j), j == null) throw Error(s(151));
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
      return e && re.forEach(function(gh) {
        return t(w, gh);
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
                      n(w, ne.sibling), y = l(ne, j.props.children), y.return = w, w = y;
                      break e;
                    }
                  } else if (ne.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Ve && tu(X) === ne.type) {
                    n(w, ne.sibling), y = l(ne, j.props), y.ref = Yr(w, ne, j), y.return = w, w = y;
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
                  n(w, y.sibling), y = l(y, j.children || []), y.return = w, w = y;
                  break e;
                } else {
                  n(w, y);
                  break;
                }
                else t(w, y);
                y = y.sibling;
              }
              y = va(j, w.mode, F), y.return = w, w = y;
            }
            return f(w);
          case Ve:
            return ne = j._init, Ze(w, y, ne(j._payload), F);
        }
        if (je(j)) return K(w, y, j, F);
        if (J(j)) return Q(w, y, j, F);
        qi(w, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" ? (j = "" + j, y !== null && y.tag === 6 ? (n(w, y.sibling), y = l(y, j), y.return = w, w = y) : (n(w, y), y = ma(j, w.mode, F), y.return = w, w = y), f(w)) : n(w, y);
    }
    return Ze;
  }
  var fr = nu(!0), ru = nu(!1), Yi = kn(null), Xi = null, dr = null, _l = null;
  function Nl() {
    _l = dr = Xi = null;
  }
  function Tl(e) {
    var t = Yi.current;
    Ge(Yi), e._currentValue = t;
  }
  function Ml(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function hr(e, t) {
    Xi = e, _l = dr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (wt = !0), e.firstContext = null);
  }
  function At(e) {
    var t = e._currentValue;
    if (_l !== e) if (e = { context: e, memoizedValue: t, next: null }, dr === null) {
      if (Xi === null) throw Error(s(308));
      dr = e, Xi.dependencies = { lanes: 0, firstContext: e };
    } else dr = dr.next = e;
    return t;
  }
  var zn = null;
  function Cl(e) {
    zn === null ? zn = [e] : zn.push(e);
  }
  function iu(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Cl(t)) : (n.next = l.next, l.next = n), t.interleaved = n, an(e, r);
  }
  function an(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Sn = !1;
  function Pl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function su(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function on(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function jn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Ce & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, an(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Cl(r)) : (t.next = l.next, l.next = t), r.interleaved = t, an(e, n);
  }
  function Ji(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ws(e, n);
    }
  }
  function lu(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, a = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          a === null ? l = a = f : a = a.next = f, n = n.next;
        } while (n !== null);
        a === null ? l = a = t : a = a.next = t;
      } else l = a = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: a, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Zi(e, t, n, r) {
    var l = e.updateQueue;
    Sn = !1;
    var a = l.firstBaseUpdate, f = l.lastBaseUpdate, m = l.shared.pending;
    if (m !== null) {
      l.shared.pending = null;
      var g = m, N = g.next;
      g.next = null, f === null ? a = N : f.next = N, f = g;
      var A = e.alternate;
      A !== null && (A = A.updateQueue, m = A.lastBaseUpdate, m !== f && (m === null ? A.firstBaseUpdate = N : m.next = N, A.lastBaseUpdate = g));
    }
    if (a !== null) {
      var I = l.baseState;
      f = 0, A = N = g = null, m = a;
      do {
        var R = m.lane, U = m.eventTime;
        if ((r & R) === R) {
          A !== null && (A = A.next = {
            eventTime: U,
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          });
          e: {
            var K = e, Q = m;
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
          m.callback !== null && m.lane !== 0 && (e.flags |= 64, R = l.effects, R === null ? l.effects = [m] : R.push(m));
        } else U = { eventTime: U, lane: R, tag: m.tag, payload: m.payload, callback: m.callback, next: null }, A === null ? (N = A = U, g = I) : A = A.next = U, f |= R;
        if (m = m.next, m === null) {
          if (m = l.shared.pending, m === null) break;
          R = m, m = R.next, R.next = null, l.lastBaseUpdate = R, l.shared.pending = null;
        }
      } while (!0);
      if (A === null && (g = I), l.baseState = g, l.firstBaseUpdate = N, l.lastBaseUpdate = A, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          f |= l.lane, l = l.next;
        while (l !== t);
      } else a === null && (l.shared.lanes = 0);
      Vn |= f, e.lanes = f, e.memoizedState = I;
    }
  }
  function au(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(s(191, l));
        l.call(r);
      }
    }
  }
  var Xr = {}, Yt = kn(Xr), Jr = kn(Xr), Zr = kn(Xr);
  function Dn(e) {
    if (e === Xr) throw Error(s(174));
    return e;
  }
  function Rl(e, t) {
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
  function pr() {
    Ge(Yt), Ge(Jr), Ge(Zr);
  }
  function ou(e) {
    Dn(Zr.current);
    var t = Dn(Yt.current), n = Ie(t, e.type);
    t !== n && (He(Jr, e), He(Yt, n));
  }
  function Ll(e) {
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
  var Al = [];
  function Il() {
    for (var e = 0; e < Al.length; e++) Al[e]._workInProgressVersionPrimary = null;
    Al.length = 0;
  }
  var ts = te.ReactCurrentDispatcher, Ol = te.ReactCurrentBatchConfig, Bn = 0, qe = null, tt = null, st = null, ns = !1, ei = !1, ti = 0, Dd = 0;
  function ht() {
    throw Error(s(321));
  }
  function Fl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!zt(e[n], t[n])) return !1;
    return !0;
  }
  function $l(e, t, n, r, l, a) {
    if (Bn = a, qe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ts.current = e === null || e.memoizedState === null ? Hd : Wd, e = n(r, l), ei) {
      a = 0;
      do {
        if (ei = !1, ti = 0, 25 <= a) throw Error(s(301));
        a += 1, st = tt = null, t.updateQueue = null, ts.current = Kd, e = n(r, l);
      } while (ei);
    }
    if (ts.current = ss, t = tt !== null && tt.next !== null, Bn = 0, st = tt = qe = null, ns = !1, t) throw Error(s(300));
    return e;
  }
  function zl() {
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
      if (e === null) throw Error(s(310));
      tt = e, e = { memoizedState: tt.memoizedState, baseState: tt.baseState, baseQueue: tt.baseQueue, queue: tt.queue, next: null }, st === null ? qe.memoizedState = st = e : st = st.next = e;
    }
    return st;
  }
  function ni(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Dl(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = tt, l = r.baseQueue, a = n.pending;
    if (a !== null) {
      if (l !== null) {
        var f = l.next;
        l.next = a.next, a.next = f;
      }
      r.baseQueue = l = a, n.pending = null;
    }
    if (l !== null) {
      a = l.next, r = r.baseState;
      var m = f = null, g = null, N = a;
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
          g === null ? (m = g = I, f = r) : g = g.next = I, qe.lanes |= A, Vn |= A;
        }
        N = N.next;
      } while (N !== null && N !== a);
      g === null ? f = r : g.next = m, zt(r, t.memoizedState) || (wt = !0), t.memoizedState = r, t.baseState = f, t.baseQueue = g, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        a = l.lane, qe.lanes |= a, Vn |= a, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Bl(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, a = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var f = l = l.next;
      do
        a = e(a, f.action), f = f.next;
      while (f !== l);
      zt(a, t.memoizedState) || (wt = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
    }
    return [a, r];
  }
  function uu() {
  }
  function cu(e, t) {
    var n = qe, r = It(), l = t(), a = !zt(r.memoizedState, l);
    if (a && (r.memoizedState = l, wt = !0), r = r.queue, Vl(hu.bind(null, n, r, e), [e]), r.getSnapshot !== t || a || st !== null && st.memoizedState.tag & 1) {
      if (n.flags |= 2048, ri(9, du.bind(null, n, r, l, t), void 0, null), lt === null) throw Error(s(349));
      (Bn & 30) !== 0 || fu(n, t, l);
    }
    return l;
  }
  function fu(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function du(e, t, n, r) {
    t.value = n, t.getSnapshot = r, pu(t) && mu(e);
  }
  function hu(e, t, n) {
    return n(function() {
      pu(t) && mu(e);
    });
  }
  function pu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !zt(e, n);
    } catch {
      return !0;
    }
  }
  function mu(e) {
    var t = an(e, 1);
    t !== null && Ht(t, e, 1, -1);
  }
  function vu(e) {
    var t = Xt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ni, lastRenderedState: e }, t.queue = e, e = e.dispatch = Ud.bind(null, qe, e), [t.memoizedState, e];
  }
  function ri(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function gu() {
    return It().memoizedState;
  }
  function rs(e, t, n, r) {
    var l = Xt();
    qe.flags |= e, l.memoizedState = ri(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function is(e, t, n, r) {
    var l = It();
    r = r === void 0 ? null : r;
    var a = void 0;
    if (tt !== null) {
      var f = tt.memoizedState;
      if (a = f.destroy, r !== null && Fl(r, f.deps)) {
        l.memoizedState = ri(t, n, a, r);
        return;
      }
    }
    qe.flags |= e, l.memoizedState = ri(1 | t, n, a, r);
  }
  function yu(e, t) {
    return rs(8390656, 8, e, t);
  }
  function Vl(e, t) {
    return is(2048, 8, e, t);
  }
  function ku(e, t) {
    return is(4, 2, e, t);
  }
  function xu(e, t) {
    return is(4, 4, e, t);
  }
  function wu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Su(e, t, n) {
    return n = n != null ? n.concat([e]) : null, is(4, 4, wu.bind(null, t, e), n);
  }
  function Ul() {
  }
  function ju(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Fl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Eu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Fl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function _u(e, t, n) {
    return (Bn & 21) === 0 ? (e.baseState && (e.baseState = !1, wt = !0), e.memoizedState = n) : (zt(n, t) || (n = eo(), qe.lanes |= n, Vn |= n, e.baseState = !0), t);
  }
  function Bd(e, t) {
    var n = ze;
    ze = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Ol.transition;
    Ol.transition = {};
    try {
      e(!1), t();
    } finally {
      ze = n, Ol.transition = r;
    }
  }
  function Nu() {
    return It().memoizedState;
  }
  function Vd(e, t, n) {
    var r = Tn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Tu(e)) Mu(t, n);
    else if (n = iu(e, t, n, r), n !== null) {
      var l = yt();
      Ht(n, e, r, l), Cu(n, t, r);
    }
  }
  function Ud(e, t, n) {
    var r = Tn(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Tu(e)) Mu(t, l);
    else {
      var a = e.alternate;
      if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
        var f = t.lastRenderedState, m = a(f, n);
        if (l.hasEagerState = !0, l.eagerState = m, zt(m, f)) {
          var g = t.interleaved;
          g === null ? (l.next = l, Cl(t)) : (l.next = g.next, g.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = iu(e, t, l, r), n !== null && (l = yt(), Ht(n, e, r, l), Cu(n, t, r));
    }
  }
  function Tu(e) {
    var t = e.alternate;
    return e === qe || t !== null && t === qe;
  }
  function Mu(e, t) {
    ei = ns = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Cu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ws(e, n);
    }
  }
  var ss = { readContext: At, useCallback: ht, useContext: ht, useEffect: ht, useImperativeHandle: ht, useInsertionEffect: ht, useLayoutEffect: ht, useMemo: ht, useReducer: ht, useRef: ht, useState: ht, useDebugValue: ht, useDeferredValue: ht, useTransition: ht, useMutableSource: ht, useSyncExternalStore: ht, useId: ht, unstable_isNewReconciler: !1 }, Hd = { readContext: At, useCallback: function(e, t) {
    return Xt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: At, useEffect: yu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, rs(
      4194308,
      4,
      wu.bind(null, t, e),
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
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Vd.bind(null, qe, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Xt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: vu, useDebugValue: Ul, useDeferredValue: function(e) {
    return Xt().memoizedState = e;
  }, useTransition: function() {
    var e = vu(!1), t = e[0];
    return e = Bd.bind(null, e[1]), Xt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = qe, l = Xt();
    if (Qe) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(s(349));
      (Bn & 30) !== 0 || fu(r, t, n);
    }
    l.memoizedState = n;
    var a = { value: n, getSnapshot: t };
    return l.queue = a, yu(hu.bind(
      null,
      r,
      a,
      e
    ), [e]), r.flags |= 2048, ri(9, du.bind(null, r, a, n, t), void 0, null), n;
  }, useId: function() {
    var e = Xt(), t = lt.identifierPrefix;
    if (Qe) {
      var n = ln, r = sn;
      n = (r & ~(1 << 32 - $t(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = ti++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Dd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Wd = {
    readContext: At,
    useCallback: ju,
    useContext: At,
    useEffect: Vl,
    useImperativeHandle: Su,
    useInsertionEffect: ku,
    useLayoutEffect: xu,
    useMemo: Eu,
    useReducer: Dl,
    useRef: gu,
    useState: function() {
      return Dl(ni);
    },
    useDebugValue: Ul,
    useDeferredValue: function(e) {
      var t = It();
      return _u(t, tt.memoizedState, e);
    },
    useTransition: function() {
      var e = Dl(ni)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: uu,
    useSyncExternalStore: cu,
    useId: Nu,
    unstable_isNewReconciler: !1
  }, Kd = { readContext: At, useCallback: ju, useContext: At, useEffect: Vl, useImperativeHandle: Su, useInsertionEffect: ku, useLayoutEffect: xu, useMemo: Eu, useReducer: Bl, useRef: gu, useState: function() {
    return Bl(ni);
  }, useDebugValue: Ul, useDeferredValue: function(e) {
    var t = It();
    return tt === null ? t.memoizedState = e : _u(t, tt.memoizedState, e);
  }, useTransition: function() {
    var e = Bl(ni)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: uu, useSyncExternalStore: cu, useId: Nu, unstable_isNewReconciler: !1 };
  function Bt(e, t) {
    if (e && e.defaultProps) {
      t = D({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Hl(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ls = { isMounted: function(e) {
    return (e = e._reactInternals) ? An(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = yt(), l = Tn(e), a = on(r, l);
    a.payload = t, n != null && (a.callback = n), t = jn(e, a, l), t !== null && (Ht(t, e, l, r), Ji(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = yt(), l = Tn(e), a = on(r, l);
    a.tag = 1, a.payload = t, n != null && (a.callback = n), t = jn(e, a, l), t !== null && (Ht(t, e, l, r), Ji(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = yt(), r = Tn(e), l = on(n, r);
    l.tag = 2, t != null && (l.callback = t), t = jn(e, l, r), t !== null && (Ht(t, e, r, n), Ji(t, e, r));
  } };
  function Pu(e, t, n, r, l, a, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, f) : t.prototype && t.prototype.isPureReactComponent ? !Hr(n, r) || !Hr(l, a) : !0;
  }
  function Ru(e, t, n) {
    var r = !1, l = xn, a = t.contextType;
    return typeof a == "object" && a !== null ? a = At(a) : (l = xt(t) ? On : dt.current, r = t.contextTypes, a = (r = r != null) ? ar(e, l) : xn), t = new t(n, a), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ls, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = a), t;
  }
  function Lu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ls.enqueueReplaceState(t, t.state, null);
  }
  function Wl(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Pl(e);
    var a = t.contextType;
    typeof a == "object" && a !== null ? l.context = At(a) : (a = xt(t) ? On : dt.current, l.context = ar(e, a)), l.state = e.memoizedState, a = t.getDerivedStateFromProps, typeof a == "function" && (Hl(e, t, a, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ls.enqueueReplaceState(l, l.state, null), Zi(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function mr(e, t) {
    try {
      var n = "", r = t;
      do
        n += ge(r), r = r.return;
      while (r);
      var l = n;
    } catch (a) {
      l = `
Error generating stack: ` + a.message + `
` + a.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Kl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Gl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Gd = typeof WeakMap == "function" ? WeakMap : Map;
  function Au(e, t, n) {
    n = on(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      hs || (hs = !0, aa = r), Gl(e, t);
    }, n;
  }
  function Iu(e, t, n) {
    n = on(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Gl(e, t);
      };
    }
    var a = e.stateNode;
    return a !== null && typeof a.componentDidCatch == "function" && (n.callback = function() {
      Gl(e, t), typeof r != "function" && (_n === null ? _n = /* @__PURE__ */ new Set([this]) : _n.add(this));
      var f = t.stack;
      this.componentDidCatch(t.value, { componentStack: f !== null ? f : "" });
    }), n;
  }
  function Ou(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Gd();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = lh.bind(null, e, t, n), t.then(e, e));
  }
  function Fu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function $u(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = on(-1, 1), t.tag = 2, jn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Qd = te.ReactCurrentOwner, wt = !1;
  function gt(e, t, n, r) {
    t.child = e === null ? ru(t, null, n, r) : fr(t, e.child, n, r);
  }
  function zu(e, t, n, r, l) {
    n = n.render;
    var a = t.ref;
    return hr(t, l), r = $l(e, t, n, r, a, l), n = zl(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, un(e, t, l)) : (Qe && n && xl(t), t.flags |= 1, gt(e, t, r, l), t.child);
  }
  function Du(e, t, n, r, l) {
    if (e === null) {
      var a = n.type;
      return typeof a == "function" && !pa(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = a, Bu(e, t, a, r, l)) : (e = ks(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (a = e.child, (e.lanes & l) === 0) {
      var f = a.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Hr, n(f, r) && e.ref === t.ref) return un(e, t, l);
    }
    return t.flags |= 1, e = Cn(a, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Bu(e, t, n, r, l) {
    if (e !== null) {
      var a = e.memoizedProps;
      if (Hr(a, r) && e.ref === t.ref) if (wt = !1, t.pendingProps = r = a, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (wt = !0);
      else return t.lanes = e.lanes, un(e, t, l);
    }
    return Ql(e, t, n, r, l);
  }
  function Vu(e, t, n) {
    var r = t.pendingProps, l = r.children, a = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, He(gr, Mt), Mt |= n;
    else {
      if ((n & 1073741824) === 0) return e = a !== null ? a.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, He(gr, Mt), Mt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = a !== null ? a.baseLanes : n, He(gr, Mt), Mt |= r;
    }
    else a !== null ? (r = a.baseLanes | n, t.memoizedState = null) : r = n, He(gr, Mt), Mt |= r;
    return gt(e, t, l, n), t.child;
  }
  function Uu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ql(e, t, n, r, l) {
    var a = xt(n) ? On : dt.current;
    return a = ar(t, a), hr(t, l), n = $l(e, t, n, r, a, l), r = zl(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, un(e, t, l)) : (Qe && r && xl(t), t.flags |= 1, gt(e, t, n, l), t.child);
  }
  function Hu(e, t, n, r, l) {
    if (xt(n)) {
      var a = !0;
      Wi(t);
    } else a = !1;
    if (hr(t, l), t.stateNode === null) os(e, t), Ru(t, n, r), Wl(t, n, r, l), r = !0;
    else if (e === null) {
      var f = t.stateNode, m = t.memoizedProps;
      f.props = m;
      var g = f.context, N = n.contextType;
      typeof N == "object" && N !== null ? N = At(N) : (N = xt(n) ? On : dt.current, N = ar(t, N));
      var A = n.getDerivedStateFromProps, I = typeof A == "function" || typeof f.getSnapshotBeforeUpdate == "function";
      I || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (m !== r || g !== N) && Lu(t, f, r, N), Sn = !1;
      var R = t.memoizedState;
      f.state = R, Zi(t, r, f, l), g = t.memoizedState, m !== r || R !== g || kt.current || Sn ? (typeof A == "function" && (Hl(t, n, A, r), g = t.memoizedState), (m = Sn || Pu(t, n, m, r, R, g, N)) ? (I || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = g), f.props = r, f.state = g, f.context = N, r = m) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      f = t.stateNode, su(e, t), m = t.memoizedProps, N = t.type === t.elementType ? m : Bt(t.type, m), f.props = N, I = t.pendingProps, R = f.context, g = n.contextType, typeof g == "object" && g !== null ? g = At(g) : (g = xt(n) ? On : dt.current, g = ar(t, g));
      var U = n.getDerivedStateFromProps;
      (A = typeof U == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (m !== I || R !== g) && Lu(t, f, r, g), Sn = !1, R = t.memoizedState, f.state = R, Zi(t, r, f, l);
      var K = t.memoizedState;
      m !== I || R !== K || kt.current || Sn ? (typeof U == "function" && (Hl(t, n, U, r), K = t.memoizedState), (N = Sn || Pu(t, n, N, r, R, K, g) || !1) ? (A || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(r, K, g), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(r, K, g)), typeof f.componentDidUpdate == "function" && (t.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || m === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = K), f.props = r, f.state = K, f.context = g, r = N) : (typeof f.componentDidUpdate != "function" || m === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return bl(e, t, n, r, a, l);
  }
  function bl(e, t, n, r, l, a) {
    Uu(e, t);
    var f = (t.flags & 128) !== 0;
    if (!r && !f) return l && bo(t, n, !1), un(e, t, a);
    r = t.stateNode, Qd.current = t;
    var m = f && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && f ? (t.child = fr(t, e.child, null, a), t.child = fr(t, null, m, a)) : gt(e, t, m, a), t.memoizedState = r.state, l && bo(t, n, !0), t.child;
  }
  function Wu(e) {
    var t = e.stateNode;
    t.pendingContext ? Go(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Go(e, t.context, !1), Rl(e, t.containerInfo);
  }
  function Ku(e, t, n, r, l) {
    return cr(), El(l), t.flags |= 256, gt(e, t, n, r), t.child;
  }
  var ql = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Yl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Gu(e, t, n) {
    var r = t.pendingProps, l = be.current, a = !1, f = (t.flags & 128) !== 0, m;
    if ((m = f) || (m = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), m ? (a = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), He(be, l & 1), e === null)
      return jl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (f = r.children, e = r.fallback, a ? (r = t.mode, a = t.child, f = { mode: "hidden", children: f }, (r & 1) === 0 && a !== null ? (a.childLanes = 0, a.pendingProps = f) : a = xs(f, r, 0, null), e = Kn(e, r, n, null), a.return = t, e.return = t, a.sibling = e, t.child = a, t.child.memoizedState = Yl(n), t.memoizedState = ql, e) : Xl(t, f));
    if (l = e.memoizedState, l !== null && (m = l.dehydrated, m !== null)) return bd(e, t, f, r, m, l, n);
    if (a) {
      a = r.fallback, f = t.mode, l = e.child, m = l.sibling;
      var g = { mode: "hidden", children: r.children };
      return (f & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = g, t.deletions = null) : (r = Cn(l, g), r.subtreeFlags = l.subtreeFlags & 14680064), m !== null ? a = Cn(m, a) : (a = Kn(a, f, n, null), a.flags |= 2), a.return = t, r.return = t, r.sibling = a, t.child = r, r = a, a = t.child, f = e.child.memoizedState, f = f === null ? Yl(n) : { baseLanes: f.baseLanes | n, cachePool: null, transitions: f.transitions }, a.memoizedState = f, a.childLanes = e.childLanes & ~n, t.memoizedState = ql, r;
    }
    return a = e.child, e = a.sibling, r = Cn(a, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Xl(e, t) {
    return t = xs({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function as(e, t, n, r) {
    return r !== null && El(r), fr(t, e.child, null, n), e = Xl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function bd(e, t, n, r, l, a, f) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Kl(Error(s(422))), as(e, t, f, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (a = r.fallback, l = t.mode, r = xs({ mode: "visible", children: r.children }, l, 0, null), a = Kn(a, l, f, null), a.flags |= 2, r.return = t, a.return = t, r.sibling = a, t.child = r, (t.mode & 1) !== 0 && fr(t, e.child, null, f), t.child.memoizedState = Yl(f), t.memoizedState = ql, a);
    if ((t.mode & 1) === 0) return as(e, t, f, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var m = r.dgst;
      return r = m, a = Error(s(419)), r = Kl(a, r, void 0), as(e, t, f, r);
    }
    if (m = (f & e.childLanes) !== 0, wt || m) {
      if (r = lt, r !== null) {
        switch (f & -f) {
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
        l = (l & (r.suspendedLanes | f)) !== 0 ? 0 : l, l !== 0 && l !== a.retryLane && (a.retryLane = l, an(e, l), Ht(r, e, l, -1));
      }
      return ha(), r = Kl(Error(s(421))), as(e, t, f, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = ah.bind(null, e), l._reactRetry = t, null) : (e = a.treeContext, Tt = yn(l.nextSibling), Nt = t, Qe = !0, Dt = null, e !== null && (Rt[Lt++] = sn, Rt[Lt++] = ln, Rt[Lt++] = Fn, sn = e.id, ln = e.overflow, Fn = t), t = Xl(t, r.children), t.flags |= 4096, t);
  }
  function Qu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ml(e.return, t, n);
  }
  function Jl(e, t, n, r, l) {
    var a = e.memoizedState;
    a === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = n, a.tailMode = l);
  }
  function bu(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, a = r.tail;
    if (gt(e, t, r.children, n), r = be.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Qu(e, n, t);
        else if (e.tag === 19) Qu(e, n, t);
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
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && es(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Jl(t, !1, l, n, a);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && es(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Jl(t, !0, n, null, a);
        break;
      case "together":
        Jl(t, !1, null, null, void 0);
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
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = Cn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Cn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function qd(e, t, n) {
    switch (t.tag) {
      case 3:
        Wu(t), cr();
        break;
      case 5:
        ou(t);
        break;
      case 1:
        xt(t.type) && Wi(t);
        break;
      case 4:
        Rl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        He(Yi, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (He(be, be.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Gu(e, t, n) : (He(be, be.current & 1), e = un(e, t, n), e !== null ? e.sibling : null);
        He(be, be.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return bu(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), He(be, be.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Vu(e, t, n);
    }
    return un(e, t, n);
  }
  var qu, Zl, Yu, Xu;
  qu = function(e, t) {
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
  }, Zl = function() {
  }, Yu = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Dn(Yt.current);
      var a = null;
      switch (n) {
        case "input":
          l = fe(e, l), r = fe(e, r), a = [];
          break;
        case "select":
          l = D({}, l, { value: void 0 }), r = D({}, r, { value: void 0 }), a = [];
          break;
        case "textarea":
          l = Ne(e, l), r = Ne(e, r), a = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Vi);
      }
      it(n, r);
      var f;
      n = null;
      for (N in l) if (!r.hasOwnProperty(N) && l.hasOwnProperty(N) && l[N] != null) if (N === "style") {
        var m = l[N];
        for (f in m) m.hasOwnProperty(f) && (n || (n = {}), n[f] = "");
      } else N !== "dangerouslySetInnerHTML" && N !== "children" && N !== "suppressContentEditableWarning" && N !== "suppressHydrationWarning" && N !== "autoFocus" && (d.hasOwnProperty(N) ? a || (a = []) : (a = a || []).push(N, null));
      for (N in r) {
        var g = r[N];
        if (m = l?.[N], r.hasOwnProperty(N) && g !== m && (g != null || m != null)) if (N === "style") if (m) {
          for (f in m) !m.hasOwnProperty(f) || g && g.hasOwnProperty(f) || (n || (n = {}), n[f] = "");
          for (f in g) g.hasOwnProperty(f) && m[f] !== g[f] && (n || (n = {}), n[f] = g[f]);
        } else n || (a || (a = []), a.push(
          N,
          n
        )), n = g;
        else N === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, m = m ? m.__html : void 0, g != null && m !== g && (a = a || []).push(N, g)) : N === "children" ? typeof g != "string" && typeof g != "number" || (a = a || []).push(N, "" + g) : N !== "suppressContentEditableWarning" && N !== "suppressHydrationWarning" && (d.hasOwnProperty(N) ? (g != null && N === "onScroll" && Ke("scroll", e), a || m === g || (a = [])) : (a = a || []).push(N, g));
      }
      n && (a = a || []).push("style", n);
      var N = a;
      (t.updateQueue = N) && (t.flags |= 4);
    }
  }, Xu = function(e, t, n, r) {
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
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Yd(e, t, n) {
    var r = t.pendingProps;
    switch (wl(t), t.tag) {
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
        return r = t.stateNode, pr(), Ge(kt), Ge(dt), Il(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (bi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Dt !== null && (ca(Dt), Dt = null))), Zl(e, t), pt(t), null;
      case 5:
        Ll(t);
        var l = Dn(Zr.current);
        if (n = t.type, e !== null && t.stateNode != null) Yu(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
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
                for (l = 0; l < Kr.length; l++) Ke(Kr[l], r);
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
            it(n, a), l = null;
            for (var f in a) if (a.hasOwnProperty(f)) {
              var m = a[f];
              f === "children" ? typeof m == "string" ? r.textContent !== m && (a.suppressHydrationWarning !== !0 && Bi(r.textContent, m, e), l = ["children", m]) : typeof m == "number" && r.textContent !== "" + m && (a.suppressHydrationWarning !== !0 && Bi(
                r.textContent,
                m,
                e
              ), l = ["children", "" + m]) : d.hasOwnProperty(f) && m != null && f === "onScroll" && Ke("scroll", r);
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
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            f = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = vt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = f.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = f.createElement(n, { is: r.is }) : (e = f.createElement(n), n === "select" && (f = e, r.multiple ? f.multiple = !0 : r.size && (f.size = r.size))) : e = f.createElementNS(e, n), e[qt] = t, e[br] = r, qu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (f = ot(n, r), n) {
                case "dialog":
                  Ke("cancel", e), Ke("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ke("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Kr.length; l++) Ke(Kr[l], e);
                  l = r;
                  break;
                case "source":
                  Ke("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Ke(
                    "error",
                    e
                  ), Ke("load", e), l = r;
                  break;
                case "details":
                  Ke("toggle", e), l = r;
                  break;
                case "input":
                  q(e, r), l = fe(e, r), Ke("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = D({}, r, { value: void 0 }), Ke("invalid", e);
                  break;
                case "textarea":
                  Ue(e, r), l = Ne(e, r), Ke("invalid", e);
                  break;
                default:
                  l = r;
              }
              it(n, l), m = l;
              for (a in m) if (m.hasOwnProperty(a)) {
                var g = m[a];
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
                  typeof l.onClick == "function" && (e.onclick = Vi);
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
        if (e && t.stateNode != null) Xu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = Dn(Zr.current), Dn(Yt.current), bi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[qt] = t, (a = r.nodeValue !== n) && (e = Nt, e !== null)) switch (e.tag) {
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
          if (Qe && Tt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) eu(), cr(), t.flags |= 98560, a = !1;
          else if (a = bi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!a) throw Error(s(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(s(317));
              a[qt] = t;
            } else cr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            pt(t), a = !1;
          } else Dt !== null && (ca(Dt), Dt = null), a = !0;
          if (!a) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (be.current & 1) !== 0 ? nt === 0 && (nt = 3) : ha())), t.updateQueue !== null && (t.flags |= 4), pt(t), null);
      case 4:
        return pr(), Zl(e, t), e === null && Gr(t.stateNode.containerInfo), pt(t), null;
      case 10:
        return Tl(t.type._context), pt(t), null;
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
          a.tail !== null && Je() > yr && (t.flags |= 128, r = !0, ii(a, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = es(f), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ii(a, !0), a.tail === null && a.tailMode === "hidden" && !f.alternate && !Qe) return pt(t), null;
          } else 2 * Je() - a.renderingStartTime > yr && n !== 1073741824 && (t.flags |= 128, r = !0, ii(a, !1), t.lanes = 4194304);
          a.isBackwards ? (f.sibling = t.child, t.child = f) : (n = a.last, n !== null ? n.sibling = f : t.child = f, a.last = f);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Je(), t.sibling = null, n = be.current, He(be, r ? n & 1 | 2 : n & 1), t) : (pt(t), null);
      case 22:
      case 23:
        return da(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Mt & 1073741824) !== 0 && (pt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function Xd(e, t) {
    switch (wl(t), t.tag) {
      case 1:
        return xt(t.type) && Hi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return pr(), Ge(kt), Ge(dt), Il(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Ll(t), null;
      case 13:
        if (Ge(be), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          cr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ge(be), null;
      case 4:
        return pr(), null;
      case 10:
        return Tl(t.type._context), null;
      case 22:
      case 23:
        return da(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var us = !1, mt = !1, Jd = typeof WeakSet == "function" ? WeakSet : Set, W = null;
  function vr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Xe(e, t, r);
    }
    else n.current = null;
  }
  function ea(e, t, n) {
    try {
      n();
    } catch (r) {
      Xe(e, t, r);
    }
  }
  var Ju = !1;
  function Zd(e, t) {
    if (dl = Ci, e = Po(), il(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, a = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, a.nodeType;
          } catch {
            n = null;
            break e;
          }
          var f = 0, m = -1, g = -1, N = 0, A = 0, I = e, R = null;
          t: for (; ; ) {
            for (var U; I !== n || l !== 0 && I.nodeType !== 3 || (m = f + l), I !== a || r !== 0 && I.nodeType !== 3 || (g = f + r), I.nodeType === 3 && (f += I.nodeValue.length), (U = I.firstChild) !== null; )
              R = I, I = U;
            for (; ; ) {
              if (I === e) break t;
              if (R === n && ++N === l && (m = f), R === a && ++A === r && (g = f), (U = I.nextSibling) !== null) break;
              I = R, R = I.parentNode;
            }
            I = U;
          }
          n = m === -1 || g === -1 ? null : { start: m, end: g };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (hl = { focusedElem: e, selectionRange: n }, Ci = !1, W = t; W !== null; ) if (t = W, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, W = e;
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
            throw Error(s(163));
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
    return K = Ju, Ju = !1, K;
  }
  function si(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var a = l.destroy;
          l.destroy = void 0, a !== void 0 && ea(t, n, a);
        }
        l = l.next;
      } while (l !== r);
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
  function ta(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Zu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Zu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[qt], delete t[br], delete t[gl], delete t[Od], delete t[Fd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function ec(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function tc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ec(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function na(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Vi));
    else if (r !== 4 && (e = e.child, e !== null)) for (na(e, t, n), e = e.sibling; e !== null; ) na(e, t, n), e = e.sibling;
  }
  function ra(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (ra(e, t, n), e = e.sibling; e !== null; ) ra(e, t, n), e = e.sibling;
  }
  var ut = null, Vt = !1;
  function En(e, t, n) {
    for (n = n.child; n !== null; ) nc(e, t, n), n = n.sibling;
  }
  function nc(e, t, n) {
    if (bt && typeof bt.onCommitFiberUnmount == "function") try {
      bt.onCommitFiberUnmount(ji, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        mt || vr(n, t);
      case 6:
        var r = ut, l = Vt;
        ut = null, En(e, t, n), ut = r, Vt = l, ut !== null && (Vt ? (e = ut, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ut.removeChild(n.stateNode));
        break;
      case 18:
        ut !== null && (Vt ? (e = ut, n = n.stateNode, e.nodeType === 8 ? vl(e.parentNode, n) : e.nodeType === 1 && vl(e, n), $r(e)) : vl(ut, n.stateNode));
        break;
      case 4:
        r = ut, l = Vt, ut = n.stateNode.containerInfo, Vt = !0, En(e, t, n), ut = r, Vt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!mt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var a = l, f = a.destroy;
            a = a.tag, f !== void 0 && ((a & 2) !== 0 || (a & 4) !== 0) && ea(n, t, f), l = l.next;
          } while (l !== r);
        }
        En(e, t, n);
        break;
      case 1:
        if (!mt && (vr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (m) {
          Xe(n, t, m);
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
  function rc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Jd()), t.forEach(function(r) {
        var l = oh.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function Ut(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var a = e, f = t, m = f;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 5:
              ut = m.stateNode, Vt = !1;
              break e;
            case 3:
              ut = m.stateNode.containerInfo, Vt = !0;
              break e;
            case 4:
              ut = m.stateNode.containerInfo, Vt = !0;
              break e;
          }
          m = m.return;
        }
        if (ut === null) throw Error(s(160));
        nc(a, f, l), ut = null, Vt = !1;
        var g = l.alternate;
        g !== null && (g.return = null), l.return = null;
      } catch (N) {
        Xe(l, t, N);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) ic(t, e), t = t.sibling;
  }
  function ic(e, t) {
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
        Ut(t, e), Jt(e), r & 512 && n !== null && vr(n, n.return);
        break;
      case 5:
        if (Ut(t, e), Jt(e), r & 512 && n !== null && vr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Kt(l, "");
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var a = e.memoizedProps, f = n !== null ? n.memoizedProps : a, m = e.type, g = e.updateQueue;
          if (e.updateQueue = null, g !== null) try {
            m === "input" && a.type === "radio" && a.name != null && se(l, a), ot(m, f);
            var N = ot(m, a);
            for (f = 0; f < g.length; f += 2) {
              var A = g[f], I = g[f + 1];
              A === "style" ? ve(l, I) : A === "dangerouslySetInnerHTML" ? Ct(l, I) : A === "children" ? Kt(l, I) : b(l, A, I, N);
            }
            switch (m) {
              case "input":
                Y(l, a);
                break;
              case "textarea":
                rt(l, a);
                break;
              case "select":
                var R = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!a.multiple;
                var U = a.value;
                U != null ? Re(l, !!a.multiple, U, !1) : R !== !!a.multiple && (a.defaultValue != null ? Re(
                  l,
                  !!a.multiple,
                  a.defaultValue,
                  !0
                ) : Re(l, !!a.multiple, a.multiple ? [] : "", !1));
            }
            l[br] = a;
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        break;
      case 6:
        if (Ut(t, e), Jt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, a = e.memoizedProps;
          try {
            l.nodeValue = a;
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
        Ut(t, e), Jt(e), l = e.child, l.flags & 8192 && (a = l.memoizedState !== null, l.stateNode.isHidden = a, !a || l.alternate !== null && l.alternate.memoizedState !== null || (la = Je())), r & 4 && rc(e);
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
                  vr(R, R.return);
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
                  vr(R, R.return);
                  break;
                case 22:
                  if (R.memoizedState !== null) {
                    ac(I);
                    continue;
                  }
              }
              U !== null ? (U.return = R, W = U) : ac(I);
            }
            A = A.sibling;
          }
          e: for (A = null, I = e; ; ) {
            if (I.tag === 5) {
              if (A === null) {
                A = I;
                try {
                  l = I.stateNode, N ? (a = l.style, typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none") : (m = I.stateNode, g = I.memoizedProps.style, f = g != null && g.hasOwnProperty("display") ? g.display : null, m.style.display = Fe("display", f));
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
        Ut(t, e), Jt(e), r & 4 && rc(e);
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
            if (ec(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(s(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Kt(l, ""), r.flags &= -33);
            var a = tc(e);
            ra(e, a, l);
            break;
          case 3:
          case 4:
            var f = r.stateNode.containerInfo, m = tc(e);
            na(e, m, f);
            break;
          default:
            throw Error(s(161));
        }
      } catch (g) {
        Xe(e, e.return, g);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function eh(e, t, n) {
    W = e, sc(e);
  }
  function sc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; W !== null; ) {
      var l = W, a = l.child;
      if (l.tag === 22 && r) {
        var f = l.memoizedState !== null || us;
        if (!f) {
          var m = l.alternate, g = m !== null && m.memoizedState !== null || mt;
          m = us;
          var N = mt;
          if (us = f, (mt = g) && !N) for (W = l; W !== null; ) f = W, g = f.child, f.tag === 22 && f.memoizedState !== null ? oc(l) : g !== null ? (g.return = f, W = g) : oc(l);
          for (; a !== null; ) W = a, sc(a), a = a.sibling;
          W = l, us = m, mt = N;
        }
        lc(e);
      } else (l.subtreeFlags & 8772) !== 0 && a !== null ? (a.return = l, W = a) : lc(e);
    }
  }
  function lc(e) {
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
                var l = t.elementType === t.type ? n.memoizedProps : Bt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var a = t.updateQueue;
              a !== null && au(t, a, r);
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
                au(t, f, n);
              }
              break;
            case 5:
              var m = t.stateNode;
              if (n === null && t.flags & 4) {
                n = m;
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
              throw Error(s(163));
          }
          mt || t.flags & 512 && ta(t);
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
  function ac(e) {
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
  function oc(e) {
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
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (g) {
                Xe(t, l, g);
              }
            }
            var a = t.return;
            try {
              ta(t);
            } catch (g) {
              Xe(t, a, g);
            }
            break;
          case 5:
            var f = t.return;
            try {
              ta(t);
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
      var m = t.sibling;
      if (m !== null) {
        m.return = t.return, W = m;
        break;
      }
      W = t.return;
    }
  }
  var th = Math.ceil, fs = te.ReactCurrentDispatcher, ia = te.ReactCurrentOwner, Ot = te.ReactCurrentBatchConfig, Ce = 0, lt = null, et = null, ct = 0, Mt = 0, gr = kn(0), nt = 0, li = null, Vn = 0, ds = 0, sa = 0, ai = null, St = null, la = 0, yr = 1 / 0, cn = null, hs = !1, aa = null, _n = null, ps = !1, Nn = null, ms = 0, oi = 0, oa = null, vs = -1, gs = 0;
  function yt() {
    return (Ce & 6) !== 0 ? Je() : vs !== -1 ? vs : vs = Je();
  }
  function Tn(e) {
    return (e.mode & 1) === 0 ? 1 : (Ce & 2) !== 0 && ct !== 0 ? ct & -ct : zd.transition !== null ? (gs === 0 && (gs = eo()), gs) : (e = ze, e !== 0 || (e = window.event, e = e === void 0 ? 16 : uo(e.type)), e);
  }
  function Ht(e, t, n, r) {
    if (50 < oi) throw oi = 0, oa = null, Error(s(185));
    Lr(e, n, r), ((Ce & 2) === 0 || e !== lt) && (e === lt && ((Ce & 2) === 0 && (ds |= n), nt === 4 && Mn(e, ct)), jt(e, r), n === 1 && Ce === 0 && (t.mode & 1) === 0 && (yr = Je() + 500, Ki && wn()));
  }
  function jt(e, t) {
    var n = e.callbackNode;
    zf(e, t);
    var r = Ni(e, e === lt ? ct : 0);
    if (r === 0) n !== null && Xa(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Xa(n), t === 1) e.tag === 0 ? $d(cc.bind(null, e)) : qo(cc.bind(null, e)), Ad(function() {
        (Ce & 6) === 0 && wn();
      }), n = null;
      else {
        switch (to(r)) {
          case 1:
            n = Vs;
            break;
          case 4:
            n = Ja;
            break;
          case 16:
            n = Si;
            break;
          case 536870912:
            n = Za;
            break;
          default:
            n = Si;
        }
        n = yc(n, uc.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function uc(e, t) {
    if (vs = -1, gs = 0, (Ce & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (kr() && e.callbackNode !== n) return null;
    var r = Ni(e, e === lt ? ct : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ys(e, r);
    else {
      t = r;
      var l = Ce;
      Ce |= 2;
      var a = dc();
      (lt !== e || ct !== t) && (cn = null, yr = Je() + 500, Hn(e, t));
      do
        try {
          ih();
          break;
        } catch (m) {
          fc(e, m);
        }
      while (!0);
      Nl(), fs.current = a, Ce = l, et !== null ? t = 0 : (lt = null, ct = 0, t = nt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Us(e), l !== 0 && (r = l, t = ua(e, l))), t === 1) throw n = li, Hn(e, 0), Mn(e, r), jt(e, Je()), n;
      if (t === 6) Mn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !nh(l) && (t = ys(e, r), t === 2 && (a = Us(e), a !== 0 && (r = a, t = ua(e, a))), t === 1)) throw n = li, Hn(e, 0), Mn(e, r), jt(e, Je()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            Wn(e, St, cn);
            break;
          case 3:
            if (Mn(e, r), (r & 130023424) === r && (t = la + 500 - Je(), 10 < t)) {
              if (Ni(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                yt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = ml(Wn.bind(null, e, St, cn), t);
              break;
            }
            Wn(e, St, cn);
            break;
          case 4:
            if (Mn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var f = 31 - $t(r);
              a = 1 << f, f = t[f], f > l && (l = f), r &= ~a;
            }
            if (r = l, r = Je() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * th(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = ml(Wn.bind(null, e, St, cn), r);
              break;
            }
            Wn(e, St, cn);
            break;
          case 5:
            Wn(e, St, cn);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return jt(e, Je()), e.callbackNode === n ? uc.bind(null, e) : null;
  }
  function ua(e, t) {
    var n = ai;
    return e.current.memoizedState.isDehydrated && (Hn(e, t).flags |= 256), e = ys(e, t), e !== 2 && (t = St, St = n, t !== null && ca(t)), e;
  }
  function ca(e) {
    St === null ? St = e : St.push.apply(St, e);
  }
  function nh(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], a = l.getSnapshot;
          l = l.value;
          try {
            if (!zt(a(), l)) return !1;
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
    for (t &= ~sa, t &= ~ds, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - $t(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function cc(e) {
    if ((Ce & 6) !== 0) throw Error(s(327));
    kr();
    var t = Ni(e, 0);
    if ((t & 1) === 0) return jt(e, Je()), null;
    var n = ys(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Us(e);
      r !== 0 && (t = r, n = ua(e, r));
    }
    if (n === 1) throw n = li, Hn(e, 0), Mn(e, t), jt(e, Je()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Wn(e, St, cn), jt(e, Je()), null;
  }
  function fa(e, t) {
    var n = Ce;
    Ce |= 1;
    try {
      return e(t);
    } finally {
      Ce = n, Ce === 0 && (yr = Je() + 500, Ki && wn());
    }
  }
  function Un(e) {
    Nn !== null && Nn.tag === 0 && (Ce & 6) === 0 && kr();
    var t = Ce;
    Ce |= 1;
    var n = Ot.transition, r = ze;
    try {
      if (Ot.transition = null, ze = 1, e) return e();
    } finally {
      ze = r, Ot.transition = n, Ce = t, (Ce & 6) === 0 && wn();
    }
  }
  function da() {
    Mt = gr.current, Ge(gr);
  }
  function Hn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Ld(n)), et !== null) for (n = et.return; n !== null; ) {
      var r = n;
      switch (wl(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Hi();
          break;
        case 3:
          pr(), Ge(kt), Ge(dt), Il();
          break;
        case 5:
          Ll(r);
          break;
        case 4:
          pr();
          break;
        case 13:
          Ge(be);
          break;
        case 19:
          Ge(be);
          break;
        case 10:
          Tl(r.type._context);
          break;
        case 22:
        case 23:
          da();
      }
      n = n.return;
    }
    if (lt = e, et = e = Cn(e.current, null), ct = Mt = t, nt = 0, li = null, sa = ds = Vn = 0, St = ai = null, zn !== null) {
      for (t = 0; t < zn.length; t++) if (n = zn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, a = n.pending;
        if (a !== null) {
          var f = a.next;
          a.next = l, r.next = f;
        }
        n.pending = r;
      }
      zn = null;
    }
    return e;
  }
  function fc(e, t) {
    do {
      var n = et;
      try {
        if (Nl(), ts.current = ss, ns) {
          for (var r = qe.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          ns = !1;
        }
        if (Bn = 0, st = tt = qe = null, ei = !1, ti = 0, ia.current = null, n === null || n.return === null) {
          nt = 1, li = t, et = null;
          break;
        }
        e: {
          var a = e, f = n.return, m = n, g = t;
          if (t = ct, m.flags |= 32768, g !== null && typeof g == "object" && typeof g.then == "function") {
            var N = g, A = m, I = A.tag;
            if ((A.mode & 1) === 0 && (I === 0 || I === 11 || I === 15)) {
              var R = A.alternate;
              R ? (A.updateQueue = R.updateQueue, A.memoizedState = R.memoizedState, A.lanes = R.lanes) : (A.updateQueue = null, A.memoizedState = null);
            }
            var U = Fu(f);
            if (U !== null) {
              U.flags &= -257, $u(U, f, m, a, t), U.mode & 1 && Ou(a, N, t), t = U, g = N;
              var K = t.updateQueue;
              if (K === null) {
                var Q = /* @__PURE__ */ new Set();
                Q.add(g), t.updateQueue = Q;
              } else K.add(g);
              break e;
            } else {
              if ((t & 1) === 0) {
                Ou(a, N, t), ha();
                break e;
              }
              g = Error(s(426));
            }
          } else if (Qe && m.mode & 1) {
            var Ze = Fu(f);
            if (Ze !== null) {
              (Ze.flags & 65536) === 0 && (Ze.flags |= 256), $u(Ze, f, m, a, t), El(mr(g, m));
              break e;
            }
          }
          a = g = mr(g, m), nt !== 4 && (nt = 2), ai === null ? ai = [a] : ai.push(a), a = f;
          do {
            switch (a.tag) {
              case 3:
                a.flags |= 65536, t &= -t, a.lanes |= t;
                var w = Au(a, g, t);
                lu(a, w);
                break e;
              case 1:
                m = g;
                var y = a.type, j = a.stateNode;
                if ((a.flags & 128) === 0 && (typeof y.getDerivedStateFromError == "function" || j !== null && typeof j.componentDidCatch == "function" && (_n === null || !_n.has(j)))) {
                  a.flags |= 65536, t &= -t, a.lanes |= t;
                  var F = Iu(a, m, t);
                  lu(a, F);
                  break e;
                }
            }
            a = a.return;
          } while (a !== null);
        }
        pc(n);
      } catch (X) {
        t = X, et === n && n !== null && (et = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function dc() {
    var e = fs.current;
    return fs.current = ss, e === null ? ss : e;
  }
  function ha() {
    (nt === 0 || nt === 3 || nt === 2) && (nt = 4), lt === null || (Vn & 268435455) === 0 && (ds & 268435455) === 0 || Mn(lt, ct);
  }
  function ys(e, t) {
    var n = Ce;
    Ce |= 2;
    var r = dc();
    (lt !== e || ct !== t) && (cn = null, Hn(e, t));
    do
      try {
        rh();
        break;
      } catch (l) {
        fc(e, l);
      }
    while (!0);
    if (Nl(), Ce = n, fs.current = r, et !== null) throw Error(s(261));
    return lt = null, ct = 0, nt;
  }
  function rh() {
    for (; et !== null; ) hc(et);
  }
  function ih() {
    for (; et !== null && !Cf(); ) hc(et);
  }
  function hc(e) {
    var t = gc(e.alternate, e, Mt);
    e.memoizedProps = e.pendingProps, t === null ? pc(e) : et = t, ia.current = null;
  }
  function pc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Yd(n, t, Mt), n !== null) {
          et = n;
          return;
        }
      } else {
        if (n = Xd(n, t), n !== null) {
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
    var r = ze, l = Ot.transition;
    try {
      Ot.transition = null, ze = 1, sh(e, t, n, r);
    } finally {
      Ot.transition = l, ze = r;
    }
    return null;
  }
  function sh(e, t, n, r) {
    do
      kr();
    while (Nn !== null);
    if ((Ce & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var a = n.lanes | n.childLanes;
    if (Df(e, a), e === lt && (et = lt = null, ct = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ps || (ps = !0, yc(Si, function() {
      return kr(), null;
    })), a = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || a) {
      a = Ot.transition, Ot.transition = null;
      var f = ze;
      ze = 1;
      var m = Ce;
      Ce |= 4, ia.current = null, Zd(e, n), ic(n, e), _d(hl), Ci = !!dl, hl = dl = null, e.current = n, eh(n), Pf(), Ce = m, ze = f, Ot.transition = a;
    } else e.current = n;
    if (ps && (ps = !1, Nn = e, ms = l), a = e.pendingLanes, a === 0 && (_n = null), Af(n.stateNode), jt(e, Je()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (hs) throw hs = !1, e = aa, aa = null, e;
    return (ms & 1) !== 0 && e.tag !== 0 && kr(), a = e.pendingLanes, (a & 1) !== 0 ? e === oa ? oi++ : (oi = 0, oa = e) : oi = 0, wn(), null;
  }
  function kr() {
    if (Nn !== null) {
      var e = to(ms), t = Ot.transition, n = ze;
      try {
        if (Ot.transition = null, ze = 16 > e ? 16 : e, Nn === null) var r = !1;
        else {
          if (e = Nn, Nn = null, ms = 0, (Ce & 6) !== 0) throw Error(s(331));
          var l = Ce;
          for (Ce |= 4, W = e.current; W !== null; ) {
            var a = W, f = a.child;
            if ((W.flags & 16) !== 0) {
              var m = a.deletions;
              if (m !== null) {
                for (var g = 0; g < m.length; g++) {
                  var N = m[g];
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
                      if (Zu(A), A === N) {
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
              if (m = W, (m.flags & 2048) !== 0) try {
                switch (m.tag) {
                  case 0:
                  case 11:
                  case 15:
                    cs(9, m);
                }
              } catch (X) {
                Xe(m, m.return, X);
              }
              if (m === f) {
                W = null;
                break e;
              }
              var F = m.sibling;
              if (F !== null) {
                F.return = m.return, W = F;
                break e;
              }
              W = m.return;
            }
          }
          if (Ce = l, wn(), bt && typeof bt.onPostCommitFiberRoot == "function") try {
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
  function mc(e, t, n) {
    t = mr(n, t), t = Au(e, t, 1), e = jn(e, t, 1), t = yt(), e !== null && (Lr(e, 1, t), jt(e, t));
  }
  function Xe(e, t, n) {
    if (e.tag === 3) mc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        mc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (_n === null || !_n.has(r))) {
          e = mr(n, e), e = Iu(t, e, 1), t = jn(t, e, 1), e = yt(), t !== null && (Lr(t, 1, e), jt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function lh(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = yt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ct & n) === n && (nt === 4 || nt === 3 && (ct & 130023424) === ct && 500 > Je() - la ? Hn(e, 0) : sa |= n), jt(e, t);
  }
  function vc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = _i, _i <<= 1, (_i & 130023424) === 0 && (_i = 4194304)));
    var n = yt();
    e = an(e, t), e !== null && (Lr(e, t, n), jt(e, n));
  }
  function ah(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), vc(e, n);
  }
  function oh(e, t) {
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
        throw Error(s(314));
    }
    r !== null && r.delete(t), vc(e, n);
  }
  var gc;
  gc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || kt.current) wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return wt = !1, qd(e, t, n);
      wt = (e.flags & 131072) !== 0;
    }
    else wt = !1, Qe && (t.flags & 1048576) !== 0 && Yo(t, Qi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        os(e, t), e = t.pendingProps;
        var l = ar(t, dt.current);
        hr(t, n), l = $l(null, t, r, e, l, n);
        var a = zl();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, xt(r) ? (a = !0, Wi(t)) : a = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Pl(t), l.updater = ls, t.stateNode = l, l._reactInternals = t, Wl(t, r, e, n), t = bl(null, t, r, !0, a, n)) : (t.tag = 0, Qe && a && xl(t), gt(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (os(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = ch(r), e = Bt(r, e), l) {
            case 0:
              t = Ql(null, t, r, e, n);
              break e;
            case 1:
              t = Hu(null, t, r, e, n);
              break e;
            case 11:
              t = zu(null, t, r, e, n);
              break e;
            case 14:
              t = Du(null, t, r, Bt(r.type, e), n);
              break e;
          }
          throw Error(s(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Ql(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Hu(e, t, r, l, n);
      case 3:
        e: {
          if (Wu(t), e === null) throw Error(s(387));
          r = t.pendingProps, a = t.memoizedState, l = a.element, su(e, t), Zi(t, r, null, n);
          var f = t.memoizedState;
          if (r = f.element, a.isDehydrated) if (a = { element: r, isDehydrated: !1, cache: f.cache, pendingSuspenseBoundaries: f.pendingSuspenseBoundaries, transitions: f.transitions }, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
            l = mr(Error(s(423)), t), t = Ku(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = mr(Error(s(424)), t), t = Ku(e, t, r, n, l);
            break e;
          } else for (Tt = yn(t.stateNode.containerInfo.firstChild), Nt = t, Qe = !0, Dt = null, n = ru(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (cr(), r === l) {
              t = un(e, t, n);
              break e;
            }
            gt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return ou(t), e === null && jl(t), r = t.type, l = t.pendingProps, a = e !== null ? e.memoizedProps : null, f = l.children, pl(r, l) ? f = null : a !== null && pl(r, a) && (t.flags |= 32), Uu(e, t), gt(e, t, f, n), t.child;
      case 6:
        return e === null && jl(t), null;
      case 13:
        return Gu(e, t, n);
      case 4:
        return Rl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = fr(t, null, r, n) : gt(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), zu(e, t, r, l, n);
      case 7:
        return gt(e, t, t.pendingProps, n), t.child;
      case 8:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, a = t.memoizedProps, f = l.value, He(Yi, r._currentValue), r._currentValue = f, a !== null) if (zt(a.value, f)) {
            if (a.children === l.children && !kt.current) {
              t = un(e, t, n);
              break e;
            }
          } else for (a = t.child, a !== null && (a.return = t); a !== null; ) {
            var m = a.dependencies;
            if (m !== null) {
              f = a.child;
              for (var g = m.firstContext; g !== null; ) {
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
                  a.lanes |= n, g = a.alternate, g !== null && (g.lanes |= n), Ml(
                    a.return,
                    n,
                    t
                  ), m.lanes |= n;
                  break;
                }
                g = g.next;
              }
            } else if (a.tag === 10) f = a.type === t.type ? null : a.child;
            else if (a.tag === 18) {
              if (f = a.return, f === null) throw Error(s(341));
              f.lanes |= n, m = f.alternate, m !== null && (m.lanes |= n), Ml(f, n, t), f = a.sibling;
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
          gt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, hr(t, n), l = At(l), r = r(l), t.flags |= 1, gt(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Bt(r, t.pendingProps), l = Bt(r.type, l), Du(e, t, r, l, n);
      case 15:
        return Bu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), os(e, t), t.tag = 1, xt(r) ? (e = !0, Wi(t)) : e = !1, hr(t, n), Ru(t, r, l), Wl(t, r, l, n), bl(null, t, r, !0, e, n);
      case 19:
        return bu(e, t, n);
      case 22:
        return Vu(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function yc(e, t) {
    return Ya(e, t);
  }
  function uh(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ft(e, t, n, r) {
    return new uh(e, t, n, r);
  }
  function pa(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ch(e) {
    if (typeof e == "function") return pa(e) ? 1 : 0;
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
  function ks(e, t, n, r, l, a) {
    var f = 2;
    if (r = e, typeof e == "function") pa(e) && (f = 1);
    else if (typeof e == "string") f = 5;
    else e: switch (e) {
      case oe:
        return Kn(n.children, l, a, t);
      case V:
        f = 8, l |= 8;
        break;
      case le:
        return e = Ft(12, n, t, l | 2), e.elementType = le, e.lanes = a, e;
      case $e:
        return e = Ft(13, n, t, l), e.elementType = $e, e.lanes = a, e;
      case Ae:
        return e = Ft(19, n, t, l), e.elementType = Ae, e.lanes = a, e;
      case Te:
        return xs(n, l, a, t);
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
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = Ft(f, n, t, l), t.elementType = e, t.type = r, t.lanes = a, t;
  }
  function Kn(e, t, n, r) {
    return e = Ft(7, e, r, t), e.lanes = n, e;
  }
  function xs(e, t, n, r) {
    return e = Ft(22, e, r, t), e.elementType = Te, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ma(e, t, n) {
    return e = Ft(6, e, null, t), e.lanes = n, e;
  }
  function va(e, t, n) {
    return t = Ft(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function fh(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Hs(0), this.expirationTimes = Hs(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Hs(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function ga(e, t, n, r, l, a, f, m, g) {
    return e = new fh(e, t, n, m, g), t === 1 ? (t = 1, a === !0 && (t |= 8)) : t = 0, a = Ft(3, null, null, t), e.current = a, a.stateNode = e, a.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Pl(a), e;
  }
  function dh(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: xe, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function kc(e) {
    if (!e) return xn;
    e = e._reactInternals;
    e: {
      if (An(e) !== e || e.tag !== 1) throw Error(s(170));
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
      throw Error(s(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (xt(n)) return Qo(e, n, t);
    }
    return t;
  }
  function xc(e, t, n, r, l, a, f, m, g) {
    return e = ga(n, r, !0, e, l, a, f, m, g), e.context = kc(null), n = e.current, r = yt(), l = Tn(n), a = on(r, l), a.callback = t ?? null, jn(n, a, l), e.current.lanes = l, Lr(e, l, r), jt(e, r), e;
  }
  function ws(e, t, n, r) {
    var l = t.current, a = yt(), f = Tn(l);
    return n = kc(n), t.context === null ? t.context = n : t.pendingContext = n, t = on(a, f), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = jn(l, t, f), e !== null && (Ht(e, l, f, a), Ji(e, l, f)), f;
  }
  function Ss(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function wc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ya(e, t) {
    wc(e, t), (e = e.alternate) && wc(e, t);
  }
  function hh() {
    return null;
  }
  var Sc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ka(e) {
    this._internalRoot = e;
  }
  js.prototype.render = ka.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    ws(e, t, null, null);
  }, js.prototype.unmount = ka.prototype.unmount = function() {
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
      var t = io();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < mn.length && t !== 0 && t < mn[n].priority; n++) ;
      mn.splice(n, 0, e), n === 0 && ao(e);
    }
  };
  function xa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Es(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function jc() {
  }
  function ph(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var a = r;
        r = function() {
          var N = Ss(f);
          a.call(N);
        };
      }
      var f = xc(t, r, e, 0, null, !1, !1, "", jc);
      return e._reactRootContainer = f, e[nn] = f.current, Gr(e.nodeType === 8 ? e.parentNode : e), Un(), f;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var m = r;
      r = function() {
        var N = Ss(g);
        m.call(N);
      };
    }
    var g = ga(e, 0, !1, null, null, !1, !1, "", jc);
    return e._reactRootContainer = g, e[nn] = g.current, Gr(e.nodeType === 8 ? e.parentNode : e), Un(function() {
      ws(t, g, n, r);
    }), g;
  }
  function _s(e, t, n, r, l) {
    var a = n._reactRootContainer;
    if (a) {
      var f = a;
      if (typeof l == "function") {
        var m = l;
        l = function() {
          var g = Ss(f);
          m.call(g);
        };
      }
      ws(t, f, e, l);
    } else f = ph(n, t, e, l, r);
    return Ss(f);
  }
  no = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Rr(t.pendingLanes);
          n !== 0 && (Ws(t, n | 1), jt(t, Je()), (Ce & 6) === 0 && (yr = Je() + 500, wn()));
        }
        break;
      case 13:
        Un(function() {
          var r = an(e, 1);
          if (r !== null) {
            var l = yt();
            Ht(r, e, 1, l);
          }
        }), ya(e, 1);
    }
  }, Ks = function(e) {
    if (e.tag === 13) {
      var t = an(e, 134217728);
      if (t !== null) {
        var n = yt();
        Ht(t, e, 134217728, n);
      }
      ya(e, 134217728);
    }
  }, ro = function(e) {
    if (e.tag === 13) {
      var t = Tn(e), n = an(e, t);
      if (n !== null) {
        var r = yt();
        Ht(n, e, t, r);
      }
      ya(e, t);
    }
  }, io = function() {
    return ze;
  }, so = function(e, t) {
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
              var l = Ui(r);
              if (!l) throw Error(s(90));
              B(r), Y(r, l);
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
  }, Ha = fa, Wa = Un;
  var mh = { usingClientEntryPoint: !1, Events: [qr, sr, Ui, Va, Ua, fa] }, ui = { findFiberByHostInstance: In, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, vh = { bundleType: ui.bundleType, version: ui.version, rendererPackageName: ui.rendererPackageName, rendererConfig: ui.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: te.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ba(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ui.findFiberByHostInstance || hh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ns = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ns.isDisabled && Ns.supportsFiber) try {
      ji = Ns.inject(vh), bt = Ns;
    } catch {
    }
  }
  return Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = mh, Et.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!xa(t)) throw Error(s(200));
    return dh(e, t, null, n);
  }, Et.createRoot = function(e, t) {
    if (!xa(e)) throw Error(s(299));
    var n = !1, r = "", l = Sc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ga(e, 1, !1, null, null, n, !1, r, l), e[nn] = t.current, Gr(e.nodeType === 8 ? e.parentNode : e), new ka(t);
  }, Et.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = ba(t), e = e === null ? null : e.stateNode, e;
  }, Et.flushSync = function(e) {
    return Un(e);
  }, Et.hydrate = function(e, t, n) {
    if (!Es(t)) throw Error(s(200));
    return _s(null, e, t, !0, n);
  }, Et.hydrateRoot = function(e, t, n) {
    if (!xa(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, a = "", f = Sc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onRecoverableError !== void 0 && (f = n.onRecoverableError)), t = xc(t, null, e, 1, n ?? null, l, !1, a, f), e[nn] = t.current, Gr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new js(t);
  }, Et.render = function(e, t, n) {
    if (!Es(t)) throw Error(s(200));
    return _s(null, e, t, !1, n);
  }, Et.unmountComponentAtNode = function(e) {
    if (!Es(e)) throw Error(s(40));
    return e._reactRootContainer ? (Un(function() {
      _s(null, null, e, !1, function() {
        e._reactRootContainer = null, e[nn] = null;
      });
    }), !0) : !1;
  }, Et.unstable_batchedUpdates = fa, Et.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Es(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return _s(e, t, n, !1, r);
  }, Et.version = "18.3.1-next-f1338f8080-20240426", Et;
}
var Rc;
function _h() {
  if (Rc) return ja.exports;
  Rc = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (i) {
        console.error(i);
      }
  }
  return o(), ja.exports = Eh(), ja.exports;
}
var Lc;
function Nh() {
  if (Lc) return Ts;
  Lc = 1;
  var o = _h();
  return Ts.createRoot = o.createRoot, Ts.hydrateRoot = o.hydrateRoot, Ts;
}
var Th = Nh();
const Mh = /audio\s*session|category/i, Ch = /fully active|not active|inactive|focus|detached/i;
function bc(o, i = globalThis.navigator) {
  const s = o;
  if (s?.name !== "InvalidStateError" || !qc(i)) return !1;
  const u = typeof s.message == "string" ? s.message : "";
  return Mh.test(u) ? !0 : !Ch.test(u);
}
function qc(o) {
  return o?.audioSession;
}
function Aa(o, i) {
  try {
    return o.type = i, !0;
  } catch {
    return !1;
  }
}
function Yc(o) {
  try {
    return o.type;
  } catch {
    return "";
  }
}
let Ls = null;
function Ac(o) {
  o.ended || (o.ended = !0, Ls === o && (Ls = null), o.page?.removeEventListener?.("pagehide", o.leave), Yc(o.session) === o.expected && Aa(o.session, !o.previous || o.previous === "play-and-record" ? "auto" : o.previous));
}
function Ph(o = globalThis.navigator, i = globalThis) {
  const s = qc(o);
  if (!s) {
    let p = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      p = !0;
    }, get released() {
      return p;
    } };
  }
  let u = Ls;
  if (!u || u.ended || u.session !== s) {
    const p = { session: s, page: i, previous: Yc(s), expected: "", holders: 0, ended: !1, leave: () => Ac(p) };
    i?.addEventListener?.("pagehide", p.leave), u = Ls = p;
  }
  const d = u;
  d.holders++, Aa(s, "auto") && (d.expected = "auto");
  let h = !1;
  return {
    retryWithPlayAndRecord: () => h || d.ended || !Aa(s, "play-and-record") ? !1 : (d.expected = "play-and-record", !0),
    release: () => {
      h || (h = !0, !d.ended && --d.holders <= 0 && Ac(d));
    },
    get released() {
      return h || d.ended;
    }
  };
}
const Rh = (() => {
  const o = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", s = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], d = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, p = 7, v = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], E = ["ohut e", "B", "G", "D", "A", "paksu E"], _ = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], S = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], M = {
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
    const q = L.rail, se = q + z * Z, Y = ee - B * 0.46, he = ee + B * 5.46, pe = (Ne) => q + (Ne - 0.5) * Z, je = "neck-" + ++le;
    let Re = `<defs><linearGradient id="${je}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${L.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${je}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${L.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${q}" y="${Y}" width="${z * Z}" height="${he - Y}" rx="3" fill="url(#${je}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Ne = 1; Ne <= z; Ne++) {
      const Ue = q + Ne * Z, rt = Ne % 12 === 0;
      Re += `<text x="${pe(Ne)}" y="${Y - 10}" fill="${rt ? "#e7c78e" : "#afc1c9"}" font-size="${rt ? 13 : 12}" font-weight="${rt ? 750 : 550}" text-anchor="middle">${Ne}</text>
        <line x1="${Ue}" y1="${Y}" x2="${Ue}" y2="${he}" stroke="${L.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Re += `<rect x="${q}" y="${Y}" width="4" height="${he - Y}" rx="1.5" fill="url(#${je}-nut)"/>`;
    for (const Ne of L.markers.filter((Ue) => Ue <= z))
      for (const Ue of Ne % 12 ? [2.5] : [1.5, 3.5])
        Re += `<circle cx="${pe(Ne)}" cy="${ee + Ue * B}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Ne, Ue) => {
      const rt = ee + Ue * B;
      Re += `<line x1="${q}" x2="${se}" y1="${rt}" y2="${rt}" stroke="${L.string}" stroke-width="${1 + Ue * 0.32}" opacity="${fe[Ue] ? ".35" : 0.49 + Ue * 0.06}"/>`;
    }), Re;
  }
  function Me(z, Z, B) {
    const ee = i.indexOf(o[z][0]) + Number(B.slice(-1)) - 1, fe = ee % i.length, q = s[fe] + 12 * Math.floor(ee / i.length), se = z + Z - q;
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
        const Re = Math.floor(je / B.length), Ne = B[je % B.length];
        return q + Ne + 12 * Re - Y;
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
    return Be(z).length === p;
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
    const B = z === "3nps" ? p : v.length;
    return Array.from({ length: B }, (ee, fe) => {
      const q = fe + 1;
      return '<label class="box-toggle" data-box="' + q + '"><input type="checkbox" value="' + q + '"' + (Z && fe === 0 ? " checked" : "") + "> Boksi " + q + "</label>";
    }).join("");
  }
  function x(z, Z) {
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
              const Ne = Array(u.length).fill(null);
              Ne.splice(q, 3, ...pe), fe.push({ strings: Ne, low: je, high: Re });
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
    const pe = [...u].reverse(), je = Z.filter((Ie) => Ie > 0), Ne = !je.length || Math.max(...je) <= 4 && (Z.includes(0) || Math.min(...je) === 1) ? 1 : Math.min(...je), Ue = (Ie) => 24 + Ie * 14, rt = (Ie) => 30 + (Ie - Ne) * 18 + 18 / 2, Zt = 102;
    let vt = '<svg class="chord-svg" viewBox="0 0 108 ' + (Zt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ee + "-ote paksusta kielestä ohueen: " + Z.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      vt += '<line class="' + (Ie === 0 && Ne === 1 ? "nut" : "fret") + '" x1="' + Ue(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + Ue(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return Z.forEach((Ie, Ye) => {
      vt += '<line class="string" x1="' + Ue(Ye) + '" y1="30" x2="' + Ue(Ye) + '" y2="' + Zt + '"/>';
    }), Ne > 1 && (vt += '<text class="fret-label" x="15" y="' + (rt(Ne) + 4) + '">' + Ne + "</text>"), B && (vt += '<rect class="barre" x="' + (Ue(B.from) - 6.5) + '" y="' + (rt(B.fret) - 6.5) + '" width="' + ((B.to - B.from) * 14 + 13) + '" height="13" rx="6.5"/>'), Z.forEach((Ie, Ye) => {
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
  function _e(z, Z) {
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
    muteFret: Ne = null
  } = {}) {
    const rt = xe(B) + 2, Zt = q ? 680 : Math.ceil(rt * 0.64), vt = ee.flatMap((Fe) => Fe.positions), Ie = {};
    Z.base.forEach(([Fe, ve]) => Ie[(z + Fe) % 12] = { deg: ve, added: !1 }), Z.add.forEach(([Fe, ve]) => Ie[(z + Fe) % 12] = { deg: ve, added: !0 });
    const Ye = u.map((Fe, ve) => !!Y && Y[ve] === null), Ct = !!Y && Ne !== null, Kt = E.filter((Fe, ve) => Ye[ve]).reverse(), en = pe + ". " + B + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Kt.length ? " Soittamatta jäävät kielet: " + Kt.join(", ") + "." : "");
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
      Ye[ve] && !Ct ? Oe += '<text class="muted-mark" x="' + te + '" y="' + (me + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Ye[ve] && Ne === 0 || (Oe += '<line x1="' + (O + 4) + '" y1="' + me + '" x2="' + (T - 4) + '" y2="' + me + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Oe += '<text x="7" y="' + (me + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[ve] + "</text>";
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
          const Xn = Qt[ve];
          return Xn.length > 0 && me >= Xn[0] && me <= Xn.at(-1);
        })) continue;
        const ot = Ie[it], tn = ot.deg === "1", Pt = ot.added ? "#f0a13c" : tn ? "#4b2fd6" : "#6d4aff", Ln = ot.added ? "#1a1430" : "#fff";
        ot.deg === se && (Oe += '<circle class="focus-note" cx="' + oe(me) + '" cy="' + V(ve) + '" r="14.5"/>');
        const Gt = Y ? ' data-string="' + (ve + 1) + '" data-fret="' + me + '" data-degree="' + ot.deg + '"' : "";
        Oe += "<circle" + Gt + ' cx="' + oe(me) + '" cy="' + V(ve) + '" r="' + b + '" fill="' + Pt + '" stroke="' + (tn ? "#fff" : "#1a1430") + '" stroke-width="' + (tn ? 2.5 : 1) + '"/>', Oe += '<text x="' + oe(me) + '" y="' + (V(ve) + 3.5) + '" font-size="' + (ot.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Ln + '" text-anchor="middle">' + ot.deg + "</text>";
      }
    }), Y && (Oe += "</g>"), Ct && Ye.forEach((Fe, ve) => {
      if (!Fe) return;
      const me = oe(Ne), it = V(ve);
      Oe += '<g class="muted-mark grip-mute" data-string="' + (ve + 1) + '" data-fret="' + Ne + '">', Oe += '<circle cx="' + me + '" cy="' + it + '" r="9" fill="' + (Ne === 0 ? "#2a2338" : "#231a12") + '"/>', Oe += '<text x="' + me + '" y="' + (it + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Oe += "</g>";
    }), Oe += "</svg>", Oe;
  }
  return {
    neckStyle: L,
    neckSurface: we,
    STRING_NAMES: k,
    CHROM: o,
    OPEN_PITCHES: u,
    PENT_MAJ: S,
    SCALES: M,
    noteName: Me,
    scaleNotes: Be,
    scaleTriads: x,
    triadGrips: P,
    chordGrip: ge,
    renderChordDiagram: ye,
    selectionFromURL: _e,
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
globalThis.MusicMapFretboard = Rh;
function Na(o) {
  return 440 * Math.pow(2, (o - 69) / 12);
}
function Lh(o) {
  return 69 + 12 * Math.log2(o / 440);
}
function Ah(o) {
  const i = Lh(o), s = Math.round(i), u = (i - s) * 100;
  return { midi: s, cents: u };
}
const Er = globalThis.MusicMapFretboard, Ih = (o) => (o % 12 + 12) % 12, Oh = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Fh = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], $h = (o, i = !1, s = !1) => (i ? Fh : Oh)[Ih(o)] + (s ? Math.floor(o / 12) - 1 : ""), As = ["ohut E", "B", "G", "D", "A", "paksu E"], zh = (o) => o === 0 ? "vapaa kieli" : `${o}. nauha`, Dh = (o, i) => ({ string: o, fret: i, midi: Er.OPEN_PITCHES[o] + i });
function Bh(o, i, s) {
  return [...o].sort((u, d) => u - d).flatMap((u) => Array.from({ length: Math.max(0, s - i + 1) }, (d, h) => Dh(u, i + h)));
}
const fi = (o) => `${o.string}:${o.fret}`, Vh = 4e3;
class Ta extends Error {
  name = "MicSetupError";
}
async function Uh(o, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Ta("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const s = {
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
  }, u = Ph();
  let d;
  try {
    d = await Hh(s, u);
  } catch (p) {
    throw u.release(), p;
  }
  if (u.released)
    throw d.getTracks().forEach((p) => p.stop()), new Ta("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let h;
  try {
    if (h = i ? i() : new AudioContext(), h.state !== "running") {
      let _;
      await Promise.race([
        h.resume(),
        new Promise((S, M) => {
          _ = setTimeout(() => M(new Ta("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Vh);
        })
      ]).finally(() => clearTimeout(_));
    }
    const p = h.createMediaStreamSource(d), v = h, k = d.getAudioTracks?.()[0] ?? d.getTracks()[0], E = k?.getSettings?.() ?? {};
    return {
      context: h,
      source: p,
      stream: d,
      label: k?.label ?? "",
      deviceId: E.deviceId ?? "",
      channelCount: E.channelCount ?? 1,
      stop: () => {
        d.getTracks().forEach((_) => _.stop()), p.disconnect(), i || v.close().catch(() => {
        }), u.release();
      }
    };
  } catch (p) {
    throw d.getTracks().forEach((v) => v.stop()), i || await h?.close().catch(() => {
    }), u.release(), p;
  }
}
async function Hh(o, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(o);
  } catch (s) {
    if (!bc(s) || !i.retryWithPlayAndRecord()) throw s;
    return navigator.mediaDevices.getUserMedia(o);
  }
}
async function Wh() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Ma, Ic;
function Kh() {
  if (Ic) return Ma;
  Ic = 1;
  function o(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var s = new Array(this.size * 2), u = 0; u < s.length; u += 2) {
      const E = Math.PI * u / this.size;
      s[u] = Math.cos(E), s[u + 1] = -Math.sin(E);
    }
    this.table = s;
    for (var d = 0, h = 1; this.size > h; h <<= 1)
      d++;
    this._width = d % 2 === 0 ? d - 1 : d, this._bitrev = new Array(1 << this._width);
    for (var p = 0; p < this._bitrev.length; p++) {
      this._bitrev[p] = 0;
      for (var v = 0; v < this._width; v += 2) {
        var k = this._width - v - 2;
        this._bitrev[p] |= (p >>> v & 3) << k;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Ma = o, o.prototype.fromComplexArray = function(s, u) {
    for (var d = u || new Array(s.length >>> 1), h = 0; h < s.length; h += 2)
      d[h >>> 1] = s[h];
    return d;
  }, o.prototype.createComplexArray = function() {
    const s = new Array(this._csize);
    for (var u = 0; u < s.length; u++)
      s[u] = 0;
    return s;
  }, o.prototype.toComplexArray = function(s, u) {
    for (var d = u || this.createComplexArray(), h = 0; h < d.length; h += 2)
      d[h] = s[h >>> 1], d[h + 1] = 0;
    return d;
  }, o.prototype.completeSpectrum = function(s) {
    for (var u = this._csize, d = u >>> 1, h = 2; h < d; h += 2)
      s[u - h] = s[h], s[u - h + 1] = -s[h + 1];
  }, o.prototype.transform = function(s, u) {
    if (s === u)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = u, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, o.prototype.realTransform = function(s, u) {
    if (s === u)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = u, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, o.prototype.inverseTransform = function(s, u) {
    if (s === u)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = u, this._inv = 1, this._transform4();
    for (var d = 0; d < s.length; d++)
      s[d] /= this.size;
    this._out = null, this._data = null;
  }, o.prototype._transform4 = function() {
    var s = this._out, u = this._csize, d = this._width, h = 1 << d, p = u / h << 1, v, k, E = this._bitrev;
    if (p === 4)
      for (v = 0, k = 0; v < u; v += p, k++) {
        const C = E[k];
        this._singleTransform2(v, C, h);
      }
    else
      for (v = 0, k = 0; v < u; v += p, k++) {
        const C = E[k];
        this._singleTransform4(v, C, h);
      }
    var _ = this._inv ? -1 : 1, S = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      p = u / h << 1;
      var M = p >>> 2;
      for (v = 0; v < u; v += p)
        for (var L = v + M, O = v, T = 0; O < L; O += 2, T += h) {
          const C = O, H = C + M, G = H + M, b = G + M, te = s[C], ae = s[C + 1], xe = s[H], oe = s[H + 1], V = s[G], le = s[G + 1], we = s[b], Me = s[b + 1], Be = te, $e = ae, Ae = S[T], We = _ * S[T + 1], Ve = xe * Ae - oe * We, Te = xe * We + oe * Ae, $ = S[2 * T], J = _ * S[2 * T + 1], D = V * $ - le * J, x = V * J + le * $, P = S[3 * T], ue = _ * S[3 * T + 1], de = we * P - Me * ue, ge = we * ue + Me * P, ye = Be + D, _e = $e + x, Se = Be - D, Pe = $e - x, z = Ve + de, Z = Te + ge, B = _ * (Ve - de), ee = _ * (Te - ge), fe = ye + z, q = _e + Z, se = ye - z, Y = _e - Z, he = Se + ee, pe = Pe - B, je = Se - ee, Re = Pe + B;
          s[C] = fe, s[C + 1] = q, s[H] = he, s[H + 1] = pe, s[G] = se, s[G + 1] = Y, s[b] = je, s[b + 1] = Re;
        }
    }
  }, o.prototype._singleTransform2 = function(s, u, d) {
    const h = this._out, p = this._data, v = p[u], k = p[u + 1], E = p[u + d], _ = p[u + d + 1], S = v + E, M = k + _, L = v - E, O = k - _;
    h[s] = S, h[s + 1] = M, h[s + 2] = L, h[s + 3] = O;
  }, o.prototype._singleTransform4 = function(s, u, d) {
    const h = this._out, p = this._data, v = this._inv ? -1 : 1, k = d * 2, E = d * 3, _ = p[u], S = p[u + 1], M = p[u + d], L = p[u + d + 1], O = p[u + k], T = p[u + k + 1], C = p[u + E], H = p[u + E + 1], G = _ + O, b = S + T, te = _ - O, ae = S - T, xe = M + C, oe = L + H, V = v * (M - C), le = v * (L - H), we = G + xe, Me = b + oe, Be = te + le, $e = ae - V, Ae = G - xe, We = b - oe, Ve = te - le, Te = ae + V;
    h[s] = we, h[s + 1] = Me, h[s + 2] = Be, h[s + 3] = $e, h[s + 4] = Ae, h[s + 5] = We, h[s + 6] = Ve, h[s + 7] = Te;
  }, o.prototype._realTransform4 = function() {
    var s = this._out, u = this._csize, d = this._width, h = 1 << d, p = u / h << 1, v, k, E = this._bitrev;
    if (p === 4)
      for (v = 0, k = 0; v < u; v += p, k++) {
        const me = E[k];
        this._singleRealTransform2(v, me >>> 1, h >>> 1);
      }
    else
      for (v = 0, k = 0; v < u; v += p, k++) {
        const me = E[k];
        this._singleRealTransform4(v, me >>> 1, h >>> 1);
      }
    var _ = this._inv ? -1 : 1, S = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      p = u / h << 1;
      var M = p >>> 1, L = M >>> 1, O = L >>> 1;
      for (v = 0; v < u; v += p)
        for (var T = 0, C = 0; T <= O; T += 2, C += h) {
          var H = v + T, G = H + L, b = G + L, te = b + L, ae = s[H], xe = s[H + 1], oe = s[G], V = s[G + 1], le = s[b], we = s[b + 1], Me = s[te], Be = s[te + 1], $e = ae, Ae = xe, We = S[C], Ve = _ * S[C + 1], Te = oe * We - V * Ve, $ = oe * Ve + V * We, J = S[2 * C], D = _ * S[2 * C + 1], x = le * J - we * D, P = le * D + we * J, ue = S[3 * C], de = _ * S[3 * C + 1], ge = Me * ue - Be * de, ye = Me * de + Be * ue, _e = $e + x, Se = Ae + P, Pe = $e - x, z = Ae - P, Z = Te + ge, B = $ + ye, ee = _ * (Te - ge), fe = _ * ($ - ye), q = _e + Z, se = Se + B, Y = Pe + fe, he = z - ee;
          if (s[H] = q, s[H + 1] = se, s[G] = Y, s[G + 1] = he, T === 0) {
            var pe = _e - Z, je = Se - B;
            s[b] = pe, s[b + 1] = je;
            continue;
          }
          if (T !== O) {
            var Re = Pe, Ne = -z, Ue = _e, rt = -Se, Zt = -_ * fe, vt = -_ * ee, Ie = -_ * B, Ye = -_ * Z, Ct = Re + Zt, Kt = Ne + vt, en = Ue + Ye, Oe = rt - Ie, Fe = v + L - T, ve = v + M - T;
            s[Fe] = Ct, s[Fe + 1] = Kt, s[ve] = en, s[ve + 1] = Oe;
          }
        }
    }
  }, o.prototype._singleRealTransform2 = function(s, u, d) {
    const h = this._out, p = this._data, v = p[u], k = p[u + d], E = v + k, _ = v - k;
    h[s] = E, h[s + 1] = 0, h[s + 2] = _, h[s + 3] = 0;
  }, o.prototype._singleRealTransform4 = function(s, u, d) {
    const h = this._out, p = this._data, v = this._inv ? -1 : 1, k = d * 2, E = d * 3, _ = p[u], S = p[u + d], M = p[u + k], L = p[u + E], O = _ + M, T = _ - M, C = S + L, H = v * (S - L), G = O + C, b = T, te = -H, ae = O - C, xe = T, oe = H;
    h[s] = G, h[s + 1] = 0, h[s + 2] = b, h[s + 3] = te, h[s + 4] = ae, h[s + 5] = 0, h[s + 6] = xe, h[s + 7] = oe;
  }, Ma;
}
var Gh = Kh();
const Qh = /* @__PURE__ */ yh(Gh);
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
      (s) => new Float32Array(s)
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
      (s) => new Float64Array(s)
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
    return new mi(i, (s) => Array(s));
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
  constructor(i, s) {
    if (i < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = i, this._fft = new Qh(Yh(2 * i)), this._bufferSupplier = s, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
  autocorrelate(i, s = this._bufferSupplier(i.length)) {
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
      s[d] = this._inverseBuffer[2 * d];
    return s;
  }
}
function bh(o) {
  const i = [];
  let s = !1, u = -1 / 0, d = -1;
  for (let h = 1; h < o.length - 1; h++)
    o[h - 1] <= 0 && o[h] > 0 ? (s = !0, d = h, u = o[h]) : o[h - 1] > 0 && o[h] <= 0 ? (s = !1, d !== -1 && i.push(d)) : s && o[h] > u && (u = o[h], d = h);
  return i;
}
function qh(o, i) {
  const [s, u, d] = [o - 1, o, o + 1], [h, p, v] = [i[s], i[u], i[d]], k = h / 2 - p + v / 2, E = -(h / 2) * (u + d) + p * (s + d) - v / 2 * (s + u), _ = h * u * d / 2 - p * s * d + v * s * u / 2, S = -E / (2 * k), M = k * S * S + E * S + _;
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
    return new vi(i, (s) => new Float32Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new vi(i, (s) => new Float64Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new vi(i, (s) => Array(s));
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
  constructor(i, s) {
    this._autocorrelator = new mi(i, s), this._nsdfBuffer = s(i);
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
  findPitch(i, s) {
    if (this._belowMinimumVolume(i)) return [0, 0];
    this._nsdf(i);
    const u = bh(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const d = Math.max(...u.map((k) => this._nsdfBuffer[k])), h = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * d
    ), [p, v] = qh(
      // @ts-expect-error resultIndex is guaranteed to be defined
      h,
      this._nsdfBuffer
    );
    return [s / p, Math.min(v, 1)];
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
    let s = 0;
    for (let u = 0; u < i.length; u++)
      s += i[u] ** 2;
    return Math.sqrt(s / i.length) < this._minVolumeAbsolute;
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
    let s = 2 * this._nsdfBuffer[0], u;
    for (u = 0; u < this._nsdfBuffer.length && s > 0; u++)
      this._nsdfBuffer[u] = 2 * this._nsdfBuffer[u] / s, s -= i[u] ** 2 + i[i.length - u - 1] ** 2;
    for (; u < this._nsdfBuffer.length; u++)
      this._nsdfBuffer[u] = 0;
  }
}
function Yh(o) {
  return o--, o |= o >> 1, o |= o >> 2, o |= o >> 4, o |= o >> 8, o |= o >> 16, o++, o;
}
function Xh(o) {
  const i = o * 0.17;
  let s = 2048;
  for (; s < i && s < 32768; ) s *= 2;
  return s;
}
const Jh = 0.05, Zh = 1.5;
class ep {
  constructor(i, s = {}) {
    this.mic = i, this.opts = s;
    const u = i.context, d = Xh(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? h : 1); p++) {
      const v = u.createAnalyser();
      v.fftSize = d, v.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(v, p) : i.source.connect(v), this.analysers.push(v), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(u.sampleRate * Jh))), this.detector = vi.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new tp();
  onset = new Xc();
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
      minClarity: s = 0.9,
      minRms: u = 0.01,
      stabilityMs: d = 240,
      centsTolerance: h = 35,
      minFreq: p = 70,
      maxFreq: v = 1450,
      onFrame: k,
      onStableNote: E
    } = this.opts, _ = this.analysers.map((oe, V) => (oe.getFloatTimeDomainData(this.buffers[V]), Oc(this.buffers[V], this.buffers[V].length - this.shortLength))), S = _.indexOf(Math.max(..._));
    S !== this.channel && _[S] > (_[this.channel] ?? 0) * Zh && (this.channel = S);
    const M = this.buffers[this.channel], L = _[this.channel], O = np(M, M.length - this.shortLength), T = { rms: L, peak: O, channel: this.channel, levels: _ }, C = L < u, H = this.onset.feed(L, i, u);
    if (C && Oc(M, 0) < u) {
      this.gate.feed(null, i, d, !0, !1), k?.({ ...T, status: "silent" });
      return;
    }
    const [G, b] = this.detector.findPitch(M, this.mic.context.sampleRate);
    if (!isFinite(G) || b < s) {
      this.gate.feed(null, i, d, C, H), k?.({ ...T, status: C ? "silent" : "unclear", clarity: isFinite(b) ? b : 0 });
      return;
    }
    if (G < p || G > v) {
      this.gate.feed(null, i, d, C, H), k?.({ ...T, status: "out-of-range", frequency: G, clarity: b });
      return;
    }
    const { midi: te, cents: ae } = Ah(G);
    if (Math.abs(ae) > h) {
      this.gate.feed(null, i, d, C, H), k?.({ ...T, status: "off-pitch", frequency: G, clarity: b, midi: te, cents: ae });
      return;
    }
    k?.({ ...T, status: "pitch", frequency: G, clarity: b, midi: te, cents: ae });
    const xe = this.gate.feed(te, i, d, C, H);
    xe !== null && E?.({ midi: te, frequency: G, cents: ae, clarity: b, timestamp: i, heldMs: xe.heldMs });
  }
}
class tp {
  constructor(i = 120, s = 80) {
    this.releaseMs = i, this.gapMs = s;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(i, s, u, d, h) {
    if (d ? (this.quietSince ??= s, s - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, h && (this.armed = !0, this.current = null)), i === null)
      return this.current && s - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: s, seen: s }), this.current.seen = s;
    const p = s - this.current.since;
    return p < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: p });
  }
}
class Xc {
  constructor(i = 2, s = 300, u = 150) {
    this.ratio = i, this.windowMs = s, this.refractoryMs = u;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(i, s, u) {
    if (s - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: s, rms: i }], !1;
    for (; this.history.length && s - this.history[0].time > this.windowMs; ) this.history.shift();
    const d = this.history.length ? Math.min(...this.history.map((h) => h.rms)) : i;
    return this.history.push({ time: s, rms: i }), i < u * 1.5 || i < d * this.ratio ? !1 : (this.lastOnset = s, this.history = [{ time: s, rms: i }], !0);
  }
}
function Oc(o, i = 0) {
  const s = Math.max(0, i);
  let u = 0;
  for (let d = s; d < o.length; d++) u += o[d] * o[d];
  return Math.sqrt(u / Math.max(1, o.length - s));
}
function np(o, i = 0) {
  let s = 0;
  for (let u = Math.max(0, i); u < o.length; u++) {
    const d = Math.abs(o[u]);
    d > s && (s = d);
  }
  return s;
}
const Ps = (o) => o > 0 ? Math.max(-90, 20 * Math.log10(o)) : -90;
let jr;
function Jc() {
  return (!jr || jr.state === "closed") && (jr = new AudioContext()), jr;
}
function rp() {
  const o = jr;
  jr = void 0, o?.close().catch(() => {
  });
}
const Zc = (o) => o instanceof Error ? o.name : "";
function ip(o) {
  const i = Zc(o);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? o.message : bc(o) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class sp {
  constructor(i = (s) => Uh(s, Jc)) {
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
  async start(i, s, u) {
    this.stop();
    const d = this.generation;
    let h, p = !1;
    try {
      h = await this.opener(i || void 0);
    } catch (v) {
      if (!i || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Zc(v))) throw v;
      h = await this.opener(void 0), p = !0;
    }
    if (d !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new ep(h, { ...s });
      const v = () => {
        this.mic === h && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return h.stream.getTracks().forEach((E) => E.addEventListener("ended", v, { once: !0, signal: k.signal })), h.context.addEventListener?.("statechange", () => {
        h.context.state !== "running" && v();
      }, { signal: k.signal }), this.loop.start(), { label: h.label, deviceId: h.deviceId, channels: h.channelCount, sampleRate: h.context.sampleRate, fallback: p };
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
function lp(o) {
  const i = [...o].sort((u, d) => u - d), s = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, s * 3)), noise: s, loud: s > 0.04 };
}
async function Ca(o) {
  const i = () => o.state === "running";
  if (i()) return;
  let s;
  try {
    await Promise.race([
      o.resume(),
      new Promise((u, d) => {
        s = setTimeout(() => d(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    s !== void 0 && clearTimeout(s);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function ef(o) {
  const i = o instanceof Error ? o.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : o instanceof Error && o.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Fc {
  constructor(i = Jc) {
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
  async play(i, s) {
    this.stop();
    const u = this.token, d = this.provide();
    if (await Ca(d), u !== this.token) return !1;
    const h = d.createGain();
    h.connect(d.destination), this.master = h;
    const p = Array.from({ length: 12 }, (E, _) => 1 / (_ + 1) ** 1.3), v = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return i.forEach((E, _) => {
      const S = d.createOscillator(), M = d.createGain(), L = d.currentTime + 0.05 + _ * 0.8;
      v ? S.setPeriodicWave(v) : S.type = "triangle", S.frequency.value = Na(E), M.gain.setValueAtTime(0, L), M.gain.linearRampToValueAtTime(0.22, L + 0.012), M.gain.exponentialRampToValueAtTime(1e-3, L + 0.7), S.connect(M), M.connect(h), S.start(L), S.stop(L + 0.72), s && this.noteTimers.push(setTimeout(() => {
        u === this.token && s(_);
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
  async playTimed(i, s, u, d) {
    if (this.stop(), !i.length) return !1;
    const h = this.token, p = this.provide();
    if (await Ca(p), h !== this.token) return !1;
    const v = 60 / Math.max(40, Math.min(140, s)), k = p.createGain();
    k.connect(p.destination), this.master = k;
    const E = Array.from({ length: 12 }, (O, T) => 1 / (T + 1) ** 1.3), _ = p.createPeriodicWave?.(
      new Float32Array([0, ...E.map(() => 0)]),
      new Float32Array([0, ...E])
    ), S = p.currentTime + 0.05;
    let M = 0;
    return i.forEach((O, T) => {
      if (!Number.isFinite(O.beat) || O.beat < 0 || !Number.isFinite(O.duration) || O.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const C = S + O.beat * v, H = O.duration * v, G = C + Math.max(0.08, H * 0.94), b = p.createOscillator(), te = p.createGain();
      _ ? b.setPeriodicWave(_) : b.type = "triangle", b.frequency.value = Na(O.midi), te.gain.setValueAtTime(0, C), te.gain.linearRampToValueAtTime(0.22, C + 0.012), te.gain.exponentialRampToValueAtTime(1e-3, G - 0.01), b.connect(te), te.connect(k), b.start(C), b.stop(G), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(T);
      }, 50 + O.beat * v * 1e3));
      const ae = i[T + 1]?.beat ?? 1 / 0;
      d && ae > O.beat + O.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && d();
      }, 50 + O.beat * v * 1e3 + H * 1e3)), M = Math.max(M, O.beat + O.duration);
    }), !await new Promise((O) => {
      this.settle = O, this.timer = setTimeout(() => O(!0), 50 + M * v * 1e3 + 150);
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
  async loop(i, s, u = 75) {
    if (this.stop(), !i.length) return !1;
    const d = this.token, h = this.provide();
    if (await Ca(h), d !== this.token) return !1;
    const p = h.createGain();
    p.connect(h.destination), this.master = p;
    const v = Array.from({ length: 12 }, (T, C) => 1 / (C + 1) ** 1.3), k = h.createPeriodicWave?.(new Float32Array([0, ...v.map(() => 0)]), new Float32Array([0, ...v]));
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
          k ? G.setPeriodicWave(k) : G.type = "triangle", G.frequency.value = Na(T), b.gain.setValueAtTime(0, H), b.gain.linearRampToValueAtTime(0.22, H + 0.012), b.gain.exponentialRampToValueAtTime(1e-3, H + E * 0.975), G.connect(b), b.connect(p), G.start(H), G.stop(H + E * 0.985), L.push({ at: H, index: C }), S += E, M = (M + 1) % i.length;
        }
        for (; L.length && L[0].at <= h.currentTime + 0.01; ) {
          const T = L.shift();
          s?.(T.index);
        }
      }
    };
    return O(), this.loopTick = setInterval(O, 25), new Promise((T) => {
      this.settle = T;
    });
  }
}
const ap = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), op = 0.25;
class $c {
  constructor(i) {
    this.opts = i;
  }
  opts;
  onset = new Xc();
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
  feed(i, s) {
    const { minRms: u, stabilityMs: d, releaseMs: h = 120, gapMs: p = 80 } = this.opts, v = i.rms < u, k = this.onset.feed(i.rms, s, u);
    if (v ? (this.quietSince ??= s, s - this.quietSince >= h && this.arm("quiet")) : (this.quietSince = null, k && this.arm("onset")), this.notePeak = Math.max(this.notePeak, i.rms), i.status !== "pitch" || i.midi === void 0)
      return this.current && s - this.current.seen > p && (this.current = null), this.reason = i.status === "pitch" ? "unclear" : i.status, null;
    const E = i.midi;
    let _ = this.armedBy;
    if (!this.armed) {
      const L = this.previous;
      if (!L || E === L.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (ap.has(Math.abs(E - L.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (i.rms < L.peak * op)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      _ = "pitch-change";
    }
    (!this.current || this.current.midi !== E) && (this.current = { midi: E, since: s, seen: s, armedBy: _ }, _ === "pitch-change" && (this.notePeak = i.rms)), this.current.seen = s;
    const S = s - this.current.since;
    if (S < d)
      return this.reason = "stabilizing", null;
    const M = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: E, peak: this.notePeak }, this.last = { midi: E, at: s, armedBy: M }, this.count++, this.reason = null, { midi: E, frequency: i.frequency ?? 0, cents: i.cents ?? 0, clarity: i.clarity ?? 0, timestamp: s, heldMs: S, armedBy: M };
  }
  arm(i) {
    this.armed = !0, this.armedBy = i, this.current = null, this.notePeak = 0;
  }
}
const Yn = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function up(o, i, s) {
  return (u) => {
    const d = i.feed(u, s());
    o.onFrame(u, i.state()), d && o.onStable(d);
  };
}
class tf {
  mic = new sp();
  player = new Fc();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new Fc();
  minRms = Yn.minRms;
  detector = new $c({ minRms: Yn.minRms, stabilityMs: Yn.stabilityMs });
  async openMic(i, s) {
    this.detector = new $c({ minRms: this.minRms, stabilityMs: Yn.stabilityMs });
    const u = up(i, this.detector, () => performance.now());
    return this.mic.start(s, { ...Yn, minRms: this.minRms, onFrame: u }, i.onEnded);
  }
  async listDevices() {
    return (await Wh()).filter((s) => s.deviceId !== "default" && s.deviceId !== "communications").map((s, u) => ({ id: s.deviceId, label: s.label || `Äänitulo ${u + 1}` }));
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
  playModel(i, s) {
    return this.player.play(i, s);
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
const ke = (o) => $h(o, !1, !0), cp = [64, 59, 55, 50, 45, 40], nf = [0, 1, 2, 3, 4, 5], fp = 0, dp = 5, Sr = {
  guided: { autoplay: !0, showNotes: !0, memoryHints: !0, label: "Opastettu" },
  memory: { autoplay: !0, showNotes: !1, memoryHints: !0, label: "Muistista" },
  challenge: { autoplay: !0, showNotes: !1, memoryHints: !1, label: "Haaste" }
}, Qn = (o, i, s, u) => ({
  id: o,
  title: i,
  tip: u,
  spots: s.map(([d, h]) => ({ string: d, fret: h })),
  midi: s.map(([d, h]) => cp[d] + h)
}), bn = (o, i) => i.map((s) => [o, s]), di = 1, Ms = 2, Is = 59, hi = Qn("opastus", "Opastus: kaksi säveltä", bn(di, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), De = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [di], instruction: "Soita riffi B-kieleltä.", guidance: "guided", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    Qn("b-kaari", "Ensimmäinen kaiku", bn(di, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    Qn("b-vaihto", "Edestakaisin", bn(di, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    Qn("b-takaisin", "Kaari takaisin", bn(di, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [Ms], instruction: "Soita riffi G-kieleltä.", guidance: "guided", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    Qn("g-nousu", "G-kielen kaari", bn(Ms, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    Qn("g-toisto", "Kaksi samaa", bn(Ms, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    Qn("g-hyppy", "Hyppy alas", bn(Ms, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
], Wt = De.flatMap((o) => o.riffs), rf = (o) => De.find((i) => i.riffs.some((s) => s.id === o));
function sf(o) {
  const i = rf(o), s = i?.riffs.find((u) => u.id === o);
  return i && s ? { level: i, riff: s, number: i.riffs.indexOf(s) + 1 } : void 0;
}
const Ba = (o) => `${As[o.string]}-kieli, ${o.fret === 0 ? "vapaa kieli" : `${o.fret}. nauha`}`;
class Ia {
  constructor(i, s, u) {
    if (this.round = s, this.input = u, !i.length || i.some((d) => !Number.isInteger(d))) throw new Error("Säveljonossa pitää olla vähintään yksi kokonaislukuinen MIDI-sävel.");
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
    const s = this.position, u = this.expected[s], d = i.midi;
    if (d === u) {
      const p = this.slots[s] === "red" ? "yellow" : "green";
      return this.slots[s] = p, this.position++, { type: "accepted", index: s, midi: d, complete: this.complete, mark: p };
    }
    const h = ((d - u) % 12 + 12) % 12 === 0;
    return this.wrongs++, h && this.octaves++, this.slots[s] = "red", { type: "wrong", index: s, expected: u, played: d, octave: h };
  }
}
const hp = 3;
class pp {
  constructor(i, s) {
    this.input = s, this.expected = [...i], this.known = this.expected.map(() => !1);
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
    return this.failed >= hp;
  }
  /** Paikkakohtaiset muistivihjeet: MIDI-korkeus näytettäväksi tai null. Tyhjä ennen kolmatta epäonnistumista. */
  get memory() {
    return this.expected.map((i, s) => this.memoryActive && this.known[s] ? i : null);
  }
  get attempt() {
    return this.current;
  }
  /** Uusi yritys: edellisen yrityksen vihreät paikat muistetaan (myös kesken jääneestä). */
  start(i) {
    return this.absorb(), this.current = new Ia(this.expected, i, this.input), this.current;
  }
  /** Loppuun soitettu yritys: palauttaa läpäisyn. Epäonnistunut kasvattaa laskuria kerran. */
  finish() {
    const i = this.current;
    return i?.complete ? (this.absorb(), this.current = null, i.flawless || this.failed++, i.flawless) : !1;
  }
  absorb() {
    this.current?.marks.forEach((i, s) => {
      i === "green" && (this.known[s] = !0);
    });
  }
}
class mp {
  constructor(i = 250, s = 150, u = 1500) {
    this.minMs = i, this.quietMs = s, this.maxMs = u;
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
  feed(i, s) {
    if (this.startedAt === null) return "settling";
    i ? this.quietSince ??= s : this.quietSince = null;
    const u = s - this.startedAt;
    return u >= this.minMs && this.quietSince !== null && s - this.quietSince >= this.quietMs ? (this.startedAt = null, "ready-quiet") : u >= this.maxMs ? (this.startedAt = null, "ready-timeout") : "settling";
  }
  cancel() {
    this.startedAt = null, this.quietSince = null;
  }
}
const Pa = ["practice", "success", "retry"], Cs = (o) => o.midi.map(() => "pending"), ft = "board";
class vp {
  constructor(i, s, u = () => performance.now()) {
    this.audio = i, this.store = s, this.clock = u;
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
    const s = this.store.currentRiff(ft) ?? i.riffs[i.riffs.length - 1];
    return { riff: s, tutorial: !1, level: i, riffNumber: i.riffs.indexOf(s) + 1, marks: Cs(s) };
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
    this.state = { ...this.state, ...i }, this.listeners.forEach((s) => s());
  }
  /** Yhden riffin saavutukset virtuaalikitaralla. */
  record(i) {
    return lf(this.store, i);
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
  chooseLevel(i, s = !1) {
    !["home", "level-complete"].includes(this.state.phase) || !this.store.unlockedLevels(ft).includes(i) || ((s || i !== this.store.run(ft).level) && this.store.startLevel(ft, i), this.store.finishTutorial(), this.beginRiff());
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
    const s = i.tutorial ? hi : i.riff;
    (this.seriesRiff !== s.id || !this.series) && this.newSeries(s), this.listens = 0;
    const u = i.level.guidance;
    this.set({
      ...i,
      riff: s,
      guidance: u,
      riffNumber: i.tutorial ? 1 : i.level.riffs.indexOf(s) + 1,
      index: 0,
      marks: Cs(s),
      memory: this.memory(u, s),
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
    this.series = new pp(i.midi, ft), this.seriesRiff = i.id;
  }
  /** Muistivihjeet vain, jos opastustaso sallii automaattiset muistivihjeet. */
  memory(i = this.state.guidance, s = this.state.riff) {
    return Sr[i].memoryHints && this.series ? this.series.memory : s.midi.map(() => null);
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
    Pa.includes(this.state.phase) && this.playModel(!1);
  }
  stopListening() {
    this.state.modelPlaying && (++this.modelOp, this.audio.stopReference(), this.set({ modelPlaying: !1, playing: null }));
  }
  async playModel(i) {
    const s = ++this.modelOp;
    !i && this.state.phase === "practice" && this.listens++, this.audio.stopReference(), this.set({ modelPlaying: !0, playing: null, audioError: "" });
    let u;
    try {
      u = await this.audio.playModel(this.state.riff.midi, (d) => {
        s === this.modelOp && this.set({ playing: d });
      });
    } catch (d) {
      if (s !== this.modelOp) return;
      this.set({ modelPlaying: !1, playing: null, audioError: ef(d) + (i ? " Selain ei ehkä salli automaattista toistoa: paina Kuuntele riffi." : "") + " Voit harjoitella myös sävelvihjeiden avulla." });
      return;
    }
    s !== this.modelOp || !u || this.set({ playing: null, modelPlaying: !1 });
  }
  // ---- arvioitava otto ----
  /**
   * Nyt riffataan! Pysäyttää mallin, piilottaa vastaukset, aloittaa uuden arvioitavan oton ensimmäisestä
   * sävelestä. Malli ei soi; pelaaja aloittaa itse. Harjoittelun painallukset eivät koskaan kuulu ottoon.
   */
  startTake() {
    if (!Pa.includes(this.state.phase)) return;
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
    const s = this.state.phase;
    return s !== "take" && !Pa.includes(s) ? null : (this.audio.pluck(i), s === "take" ? this.answer(i) : "free");
  }
  answer(i) {
    const s = this.checker;
    if (!s) return "free";
    const u = s.feed({ midi: i, round: this.round, input: ft }), d = s.expected.length;
    return u.type === "accepted" ? (this.set({ index: u.index + 1, marks: s.marks, feedback: { tone: "good", text: u.mark === "yellow" ? `${ke(i)} löytyi (${u.index + 1}/${d}). Kohta korjattiin, joten pallukka on keltainen.` : `${ke(i)} oikein (${u.index + 1}/${d}).` } }), u.complete && this.finish(s), "right") : u.type === "wrong" ? (this.set({ marks: s.marks, feedback: { tone: "bad", text: "Väärä sävel. Kokeile uudelleen." } }), "wrong") : "free";
  }
  /** Otto soitettu loppuun. Kirjataan kerran. */
  finish(i) {
    const s = this.state.riff, u = this.series.finish(), d = this.series.failedAttempts, h = this.round;
    this.store.record({
      riff: s.id,
      input: ft,
      hint: i.hintUsed,
      passed: u,
      wrong: i.wrongCount,
      octave: i.octaveCount,
      replays: this.takeListens,
      ms: Math.max(0, Math.round(this.clock() - (this.takeStart ?? this.clock()))),
      at: Date.now()
    }, (p) => {
      this.round === h && this.state.phase === "take" && this.showResult(s, i, u, d, p);
    });
  }
  showResult(i, s, u, d, h) {
    if (this.set({ ...this.progressPatch(), failedAttempts: d }), i.id === hi.id) {
      u && (this.series = null), this.set({ phase: u ? "success" : "retry", feedback: { tone: u ? "good" : "info", text: u ? `Hienoa! Opastus on tehty. Seuraavaksi ${De[0].name}: kolme riffiä ${De[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Soitit opastuksen loppuun. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä – yritä uudelleen tai harjoittele lisää." } });
      return;
    }
    const p = { flawless: u, wrong: s.wrongCount, firstPass: h.firstPass, firstStar: h.firstStar, newBest: h.newBest };
    if (!u) {
      const k = Sr[this.state.guidance].memoryHints && this.series.memoryActive;
      this.set({ phase: "retry", achievement: p, feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä – suoraan uudella otolla tai harjoittelemalla ensin lisää." + (h.newBest ? ` Uusi ennätys: ${yp(s.wrongCount)}.` : "") + (k ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa otossa." : "") } });
      return;
    }
    this.newSeries(i);
    const v = this.record(i.id);
    this.set({ phase: "success", achievement: p, feedback: { tone: "good", text: s.hintUsed ? `Virheetön, vihjeen kanssa! Riffi läpäisty.${v.star ? "" : " Soita uudelleen ilman otossa pyydettyä vihjettä, niin saat tähden."}` : `Virheetön! Kaikki pallukat vihreinä – riffi läpäisty.${h.firstStar ? " Sait tähden." : ""}` } });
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
    De.some((s) => s.number === i) && (this.store.startLevel(ft, i), this.beginRiff());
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
function lf(o, i) {
  const s = o.data.stats.board[i];
  return { passed: (s?.passed ?? 0) > 0, star: (s?.solo ?? 0) > 0, best: s?.best ?? null, done: s?.done ?? 0 };
}
function gp(o) {
  const i = De.flatMap((s) => s.riffs).map((s) => lf(o, s.id));
  return {
    level: o.run(ft).level,
    completed: o.completedLevels(ft),
    passed: i.filter((s) => s.passed).length,
    stars: i.filter((s) => s.star).length,
    total: i.length,
    started: o.data.tutorialDone || i.some((s) => s.done > 0)
  };
}
const yp = (o) => o === 1 ? "vain yksi väärä sävel" : `vain ${o} väärää säveltä`, yi = "writes", af = "writeRevision", of = 2e3, uf = 2e3, kp = 5e3;
let Gn;
class cf extends Error {
}
function xp() {
  if (Gn) return Gn;
  const o = new Promise((s, u) => {
    let d = !0;
    const h = () => {
      d = !1, clearTimeout(p);
    }, p = setTimeout(() => {
      h(), u(new cf("Selaintietokanta ei vastannut."));
    }, uf), v = () => {
      h(), s(null);
    };
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      k.onupgradeneeded = () => {
        d ? k.result.createObjectStore(yi) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const E = k.result;
        if (!d) {
          E.close();
          return;
        }
        h(), E.onversionchange = E.onclose = () => {
          E.close(), Gn === o && (Gn = void 0);
        }, s(E);
      }, k.onerror = k.onblocked = v;
    } catch {
      v();
    }
  });
  Gn = o;
  const i = () => {
    Gn === o && (Gn = void 0);
  };
  return o.then((s) => {
    s || i();
  }, i), o;
}
function Oa(o) {
  try {
    const i = JSON.parse(o ?? "null"), s = i?.[af];
    return { version: i?.version, revision: Number.isSafeInteger(s) && s > 0 ? s : void 0 };
  } catch {
    return {};
  }
}
function Ra(o, i) {
  return i === void 0 ? o : { ...o, [af]: i };
}
function wp(o, i, s) {
  setTimeout(() => {
    try {
      const d = o.transaction(yi, "readwrite").objectStore(yi), h = d.get(i);
      h.onsuccess = () => {
        h.result?.revision === s && d.delete(i);
      };
    } catch {
    }
  }, of);
}
function Sp(o, i, s, u) {
  return new Promise((d, h) => {
    let p;
    try {
      p = o.transaction(yi, "readwrite");
    } catch {
      d(!1);
      return;
    }
    let v = !0, k = !1, E;
    const _ = () => {
      v = !1, clearTimeout(M);
    }, S = () => {
      try {
        p.abort();
      } catch {
      }
    }, M = setTimeout(() => {
      _(), S(), h(new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa."));
    }, uf);
    p.oncomplete = () => {
      v && (_(), E !== void 0 && wp(o, i, E), d(k));
    }, p.onabort = () => {
      v && (_(), k ? h(p.error ?? new Error("Kirjoituksen vahvistus keskeytyi.")) : d(!1));
    };
    try {
      const L = p.objectStore(yi), O = L.get(i);
      O.onsuccess = () => {
        if (v)
          try {
            const T = O.result, C = s(), { revision: H, version: G } = Oa(C), b = Date.now(), te = T && b >= T.writtenAt && b - T.writtenAt <= of, ae = te && C !== null && (H === void 0 ? C === T.predecessor : H < T.revision && G === Oa(T.raw).version), xe = Math.max(T?.revision ?? 0, H ?? 0) + 1;
            k = !0;
            const oe = u(ae ? T.raw : C, xe);
            if (oe !== void 0) {
              const V = ae ? T.predecessor : H === void 0 ? C ?? void 0 : void 0;
              L.put({ revision: xe, raw: oe, predecessor: V, writtenAt: b }, i), E = xe;
            } else T && (!te || C === null) && L.delete(i);
          } catch (T) {
            _(), S(), h(T);
          }
      };
    } catch {
      _(), S(), d(!1);
    }
  });
}
async function La(o, i, s, u) {
  async function d(k) {
    const E = await xp().catch((S) => {
      if (k && S instanceof cf) return null;
      throw S;
    });
    if (E && await Sp(E, o, i, s)) return;
    const _ = i();
    s(_, (Oa(_).revision ?? 0) + 1);
  }
  if (!u) return d(!1);
  const h = new AbortController();
  let p = !1, v;
  try {
    await new Promise((k, E) => {
      v = setTimeout(() => {
        E(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), h.abort();
      }, kp), u.request(o, { signal: h.signal }, () => {
        if (!h.signal.aborted)
          return p = !0, clearTimeout(v), d(!0).then(k, E);
      }).catch(E);
    });
  } catch (k) {
    if (clearTimeout(v), p || h.signal.aborted) throw k;
    await d(!1);
  }
}
const jp = 4e3, zc = 12, Ep = 1500;
function _p(o, i) {
  const s = o.left + o.stickyLeft, u = o.right;
  let d = 0;
  if (i.left < s ? d = i.left - s - zc : i.right > u && (d = i.right - u + zc), d === 0) return null;
  const h = Math.max(0, Math.min(o.maxScroll, o.scrollLeft + d));
  return Math.abs(h - o.scrollLeft) < 1 ? null : h;
}
function Np(o, i) {
  return i.right <= o.left + o.stickyLeft || i.left >= o.right;
}
function Tp(o, i, s, { stickySelector: u, enabled: d = !0, playback: h } = {}) {
  const p = ie.useRef(0), v = ie.useRef(!1), k = ie.useRef(""), E = ie.useRef(0), _ = ie.useRef(h);
  ie.useEffect(() => {
    const S = o.current;
    if (!S || !d) return;
    const M = () => {
      p.current = Date.now() + jp;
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
    _.current = h, S && !v.current && (p.current = 0);
  }, [h]), ie.useLayoutEffect(() => {
    h === void 0 && k.current === "" && s !== "" && Date.now() - E.current > Ep && !v.current && (p.current = 0), k.current !== "" && s === "" && (E.current = Date.now()), k.current = s;
    const S = o.current;
    if (!S || !d || !s || v.current || Date.now() < p.current) return;
    const M = S.querySelector(i);
    if (!M || u && M.closest(u)) return;
    const L = S.getBoundingClientRect(), O = M.getBoundingClientRect(), T = u ? S.querySelector(u) : null, C = T && getComputedStyle(T).position === "sticky" ? T.getBoundingClientRect().width : 0, H = {
      left: L.left,
      right: L.left + S.clientWidth,
      scrollLeft: S.scrollLeft,
      maxScroll: S.scrollWidth - S.clientWidth,
      stickyLeft: C
    }, G = _p(H, O);
    if (G === null) return;
    const te = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Np(H, O);
    typeof S.scrollTo == "function" ? S.scrollTo({ left: G, behavior: te ? "auto" : "smooth" }) : S.scrollLeft = G;
  }, [o, i, s, u, d, h]);
}
const Mp = new Set(Er.neckStyle.markers), Cp = Er.STRING_NAMES;
function Dc({ string: o }) {
  return /* @__PURE__ */ c.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ c.jsxs("span", { children: [
      o + 1,
      " · ",
      /* @__PURE__ */ c.jsx("strong", { children: Cp[o] })
    ] }),
    o === 0 ? /* @__PURE__ */ c.jsx("small", { children: "ohuin" }) : o === 5 ? /* @__PURE__ */ c.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Pp = (o) => ({ "--string-thickness": 1.25 + o * 0.45 + "px" }), Rp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Lp({ min: o, max: i }) {
  return /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
    /* @__PURE__ */ c.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - o + 1 }, (s, u) => {
      const d = o + u;
      return /* @__PURE__ */ c.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ c.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Mp.has(d) ? /* @__PURE__ */ c.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function Ap({ area: o, marks: i = [], mutedStrings: s = [], disabled: u = !1, onAnswer: d, caption: h = "Otelauta", follow: p = "hints", playback: v }) {
  const { strings: k, min: E, max: _ } = o, S = Math.max(1, E), M = Math.max(0, _ - S + 1), L = ie.useMemo(() => {
    if (!M) return "";
    const V = 46, le = Er.neckStyle.rail + (S - 1) * V, we = Er.neckSurface({ count: _, cell: V, row: V, firstY: V / 2 }), Me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${le} 0 ${M * V} ${6 * V}" preserveAspectRatio="none">${we}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(Me)}")`;
  }, [S, M, _]), O = { "--cols": M, "--neck-surface": L }, [T, C] = ie.useState({ string: Math.min(...k), fret: E }), H = ie.useRef(null), G = new Map(i.map((V) => [fi(V), V])), b = i.map((V) => `${fi(V)}${V.kind}`).join(",");
  ie.useEffect(() => {
    if (p !== "hints") return;
    const V = H.current, le = V?.querySelector(".target, .anchor");
    V && le && !le.matches("th.open-fret") && (V.scrollLeft += le.getBoundingClientRect().left - V.getBoundingClientRect().left - V.clientWidth / 2 + le.clientWidth / 2);
  }, [b, p]), ie.useEffect(() => {
    p === "playing" && H.current && (H.current.scrollLeft = 0);
  }, [p, E, _]);
  const te = i.find((V) => V.kind === "playing");
  Tp(H, ".playing", te ? fi(te) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: v });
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
  const oe = k.includes(T.string) && T.fret >= E && T.fret <= _ ? T : { string: Math.min(...k), fret: E };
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
      /* @__PURE__ */ c.jsx(Lp, { min: S, max: _ }),
      /* @__PURE__ */ c.jsx("tbody", { children: Er.OPEN_PITCHES.map((V, le) => /* @__PURE__ */ c.jsxs("tr", { className: k.includes(le) ? "" : "unused", style: Pp(le), children: [
        E > 0 && /* @__PURE__ */ c.jsxs("th", { scope: "row", "aria-label": `${le + 1}. kieli: ${As[le]}${s.includes(le) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ c.jsx(Dc, { string: le }),
          s.includes(le) && /* @__PURE__ */ c.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        Bh([le], E, _).map((we) => {
          const Me = G.get(fi(we)), Be = `${As[le]}-kieli, ${zh(we.fret)}`, $e = we.fret === 0 ? "th" : "td";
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
                const We = [...k].sort((J, D) => J - D), Ve = We.indexOf(le), Te = Ae.key === "ArrowUp" ? We[Math.max(0, Ve - 1)] : Ae.key === "ArrowDown" ? We[Math.min(We.length - 1, Ve + 1)] : le, $ = Ae.key === "Home" ? E : Ae.key === "End" ? _ : Math.max(E, Math.min(_, we.fret + (Ae.key === "ArrowRight" ? 1 : Ae.key === "ArrowLeft" ? -1 : 0)));
                Ae.currentTarget.closest("table")?.querySelector(`button[data-string="${Te}"][data-fret="${$}"]`)?.focus();
              },
              disabled: u || !k.includes(le),
              "aria-label": Be + (Me ? `, ${Rp[Me.kind]}${Me.label ? " " + Me.label : ""}` : ""),
              onClick: () => d?.(we),
              children: [
                we.fret === 0 && /* @__PURE__ */ c.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ c.jsx(Dc, { string: le }),
                  s.includes(le) && " ×"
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
const _r = {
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
}, Ip = "kitaraharjoittelija.html?polku=otelauta";
function Op(o) {
  const i = new URLSearchParams(o).get("tila");
  return i === "harjoitus" || i === "peli" ? i : null;
}
function $s(o) {
  const i = typeof location > "u" ? void 0 : location, s = new URLSearchParams(), u = new URLSearchParams(i?.search).get("aihe");
  o && s.set("tila", o), u && s.set("aihe", u);
  const d = s.toString(), h = i?.pathname.split("/").pop() || "riffikaiku.html", p = o ? "" : "./" + h;
  return d ? p + "?" + d : p;
}
const Fp = (o) => `${o ? _r[o].title + " · " : ""}Riffikaiku (beta) – Musiikin kartta`, $p = { strings: nf, min: fp, max: dp, fixed: "" };
function ki({ mode: o }) {
  return /* @__PURE__ */ c.jsxs("nav", { className: "riff-crumbs", "aria-label": "Sijainti", children: [
    /* @__PURE__ */ c.jsxs("a", { className: "riff-back", href: Ip, children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "←" }),
      " Takaisin harjoitusvalikkoon"
    ] }),
    o && /* @__PURE__ */ c.jsxs("ol", { children: [
      /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsx("a", { href: $s(null), children: "Riffikaiku" }) }),
      /* @__PURE__ */ c.jsx("li", { "aria-current": "page", children: _r[o].tag })
    ] })
  ] });
}
function Tr({ mode: o }) {
  return /* @__PURE__ */ c.jsx("p", { className: `riff-mode-tag ${o}`, "data-testid": "mode-tag", children: _r[o].title });
}
function ff({ slots: o, label: i }) {
  return /* @__PURE__ */ c.jsx("ol", { className: "riff-slots", "aria-label": i, "data-testid": "slots", children: o.map((s, u) => /* @__PURE__ */ c.jsxs("li", { className: s.cls, "data-mark": s.mark, "aria-label": s.label, children: [
    /* @__PURE__ */ c.jsx("span", { className: "slot-note", "aria-hidden": "true", children: s.content }),
    s.symbol && /* @__PURE__ */ c.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: s.symbol })
  ] }, u)) });
}
function Fa(o, i, s = () => !0, u = (d) => String(d + 1)) {
  const d = /* @__PURE__ */ new Map();
  return o.spots.forEach((h, p) => {
    if (!s(p)) return;
    const v = { ...h, midi: o.midi[p] }, k = fi(v), E = d.get(k);
    d.set(k, { ...v, kind: i === p ? "playing" : E?.kind ?? "answer", label: E ? `${E.label}·${u(p)}` : u(p) });
  }), [...d.values()];
}
const zp = ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"];
function df({ focus: o, marks: i, disabled: s, onAnswer: u, caption: d }) {
  const h = o.length < nf.length;
  return /* @__PURE__ */ c.jsxs("div", { className: `riff-board ${h ? "has-focus" : ""} ${o.map((p) => `focus-s${p}`).join(" ")}`, "data-testid": "board", children: [
    h && /* @__PURE__ */ c.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
      /* @__PURE__ */ c.jsx("span", { className: "swatch", "aria-hidden": "true" }),
      " Harjoituskieli: ",
      o.map((p) => `${As[p]}-kieli`).join(" ja "),
      o.length === 1 ? ` (${zp[o[0]]})` : ""
    ] }),
    /* @__PURE__ */ c.jsx(Ap, { area: $p, marks: i, disabled: s, onAnswer: u, caption: d })
  ] });
}
const Dp = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, Bc = { pending: "", red: "✗", green: "✓", yellow: "↻" }, Bp = {
  practice: { title: "Harjoittele", text: "Kuuntele riffi ja etsi sen sävelet otelaudalta omaan tahtiin. Mitään ei vielä arvioida." },
  take: { title: "Sinun vuorosi!", text: "Soita riffi muistista. Painalluksesi tarkistetaan." },
  success: { title: "Riffi läpäisty!", text: "" },
  retry: { title: "Riffi soitettu loppuun", text: "" }
};
function Vp(o) {
  return o.riff.midi.map((i, s) => {
    const u = o.modelPlaying && o.playing === s;
    if (o.phase === "practice") {
      const k = o.notesShown;
      return {
        cls: `${k ? "shown" : "pending"}${u ? " model" : ""}`,
        mark: "pending",
        content: u ? "♪" : k ? ke(i) : "",
        label: `${s + 1}. sävel${k ? `: ${ke(i)}` : ""}${u ? ", soi nyt" : ""}`
      };
    }
    const d = o.marks[s] ?? "pending", h = (d === "pending" || d === "red") && s === o.index && o.phase === "take", p = d === "pending" && o.memory[s] != null, v = d === "green" || d === "yellow";
    return {
      cls: `${d}${h ? " current" : ""}${u ? " model" : ""}${p ? " memory" : ""}`,
      mark: d,
      content: v ? ke(i) : u ? "♪" : p ? ke(o.memory[s]) : Bc[d] || (h ? "?" : ""),
      symbol: v ? Bc[d] : void 0,
      label: `${s + 1}. sävel: ${Dp[d]}${p ? `, muistivihje ${ke(o.memory[s])}` : ""}${h ? ", vuorossa" : ""}`
    };
  });
}
function Up({ game: o, s: i }) {
  return i.tutorial ? null : /* @__PURE__ */ c.jsx("ol", { className: "riff-run", "aria-label": `${i.level.name}: läpäisty ${i.passedInRun.length}/${i.level.riffs.length} riffiä`, "data-testid": "run-progress", children: i.level.riffs.map((s, u) => {
    const d = i.passedInRun.includes(s.id), h = o.record(s.id).star, p = s.id === i.riff.id;
    return /* @__PURE__ */ c.jsx(
      "li",
      {
        className: `${d ? "passed" : ""}${p ? " current" : ""}`,
        "aria-label": `Riffi ${u + 1}: ${s.title}${d ? ", läpäisty" : ""}${h ? ", tähti" : ""}${p ? ", nyt" : ""}`,
        children: /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: d ? h ? "★" : "✓" : u + 1 })
      },
      s.id
    );
  }) });
}
function Hp({ s: o }) {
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
function Wp({ game: o, s: i, titleRef: s, onHome: u }) {
  const [d, h] = ie.useState(null), p = ie.useRef(), v = ie.useRef(null), k = ie.useRef(i.phase);
  ie.useEffect(() => () => clearTimeout(p.current), []), ie.useEffect(() => {
    k.current !== i.phase && v.current?.focus(), k.current = i.phase, h(null);
  }, [i.phase, i.riff.id]);
  function E(te) {
    const ae = o.tap(te.midi);
    ae && (clearTimeout(p.current), h((xe) => ({ p: te, result: ae, n: (xe?.n ?? 0) + 1 })), p.current = setTimeout(() => h(null), 600));
  }
  const _ = i.riff.midi.length, S = Bp[i.phase] ?? { title: "", text: "" }, M = i.phase === "practice", L = i.phase === "take", O = i.phase === "success" || i.phase === "retry", T = M && i.notesShown || L && i.hint, C = d ? [{
    ...d.p,
    kind: d.result === "right" ? "answer" : d.result === "wrong" ? "wrong" : "playing",
    label: d.result === "wrong" ? "✗" : ke(d.p.midi)
  }] : [], H = [...T ? Fa(i.riff, i.playing) : [], ...C], G = (te = !1) => /* @__PURE__ */ c.jsx("button", { type: "button", className: te ? "primary" : "", onClick: () => o.listen(), "aria-pressed": i.modelPlaying, "data-testid": "listen", children: i.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi" }), b = Sr[i.guidance];
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(ki, { mode: "peli" }),
    /* @__PURE__ */ c.jsxs("div", { className: `riff-panel riff-play stage-${i.phase}`, children: [
      /* @__PURE__ */ c.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ c.jsx(Tr, { mode: "peli" }),
        /* @__PURE__ */ c.jsx("h1", { id: "riff-title", ref: s, tabIndex: -1, "data-testid": "level-heading", children: i.tutorial ? `${De[0].name} · Opastus` : `${i.level.name} · Riffi ${i.riffNumber}/${i.level.riffs.length}` }),
        /* @__PURE__ */ c.jsx("p", { className: "riff-name", children: i.tutorial ? "Kaksi säveltä" : i.riff.title }),
        /* @__PURE__ */ c.jsx(Up, { game: o, s: i })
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
      /* @__PURE__ */ c.jsx(ff, { slots: Vp(i), label: M ? `Riffissä on ${_} säveltä` : `Ratkaistu ${i.index} / ${_} säveltä` }),
      !M && /* @__PURE__ */ c.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
        "Ratkaistu ",
        i.index,
        "/",
        _,
        L && i.memory.some((te) => te !== null) ? " · muistivihjeet käytössä" : ""
      ] }),
      O && /* @__PURE__ */ c.jsx(Hp, { s: i }),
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
        df,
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
const Kp = ["practice", "take", "success", "retry"], Vc = (o) => `${De[o - 1]?.name ?? `Kotitreeni ${o}`} – ${De[o - 1]?.title ?? ""}`;
function Gp({ game: o, s: i, titleRef: s }) {
  const u = De.flatMap((S) => S.riffs).map((S) => o.record(S.id)), d = u.filter((S) => S.passed).length, h = u.filter((S) => S.star).length, p = De.find((S) => S.number === i.level.number) ?? De[0], v = !i.tutorial && i.passedInRun.length >= p.riffs.length, k = v ? De.find((S) => S.number === p.number + 1 && i.unlockedLevels.includes(S.number)) : void 0, E = i.tutorial ? "Aloita peli: lyhyt opastus" : k ? `Aloita: ${k.name} – ${k.title}` : v ? "Kaikki kotitreenit suoritettu – valitse uusinta" : `${d > 0 || i.passedInRun.length > 0 ? "Jatka" : "Aloita"}: ${p.name} · Riffi ${i.passedInRun.length + 1}/${p.riffs.length}`, _ = () => k ? o.chooseLevel(k.number) : o.play();
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": "home", "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(ki, { mode: "peli" }),
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx(Tr, { mode: "peli" }),
      /* @__PURE__ */ c.jsx("h1", { id: "riff-title", ref: s, tabIndex: -1, children: "Kuuntele ja toista" }),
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
      /* @__PURE__ */ c.jsx("a", { href: $s("harjoitus"), children: "Riffiharjoitus – oikea kitara" }),
      "."
    ] })
  ] });
}
function Qp({ game: o }) {
  const i = ie.useSyncExternalStore(o.subscribe, o.getState), s = Kp.includes(i.phase) ? "play" : i.phase, u = ie.useRef(null), d = ie.useRef(null), h = ie.useRef(s);
  ie.useEffect(() => {
    h.current !== s && (s === "level-complete" ? d.current?.focus() : u.current?.focus()), h.current = s;
  }, [s]);
  const p = ie.useRef(i.riff.id);
  if (ie.useEffect(() => {
    p.current !== i.riff.id && s === "play" && u.current?.focus(), p.current = i.riff.id;
  }, [i.riff.id, s]), ie.useEffect(() => {
    const k = () => {
      document.visibilityState === "hidden" && o.hidden();
    }, E = () => o.dispose();
    return document.addEventListener("visibilitychange", k), window.addEventListener("pagehide", E), () => {
      document.removeEventListener("visibilitychange", k), window.removeEventListener("pagehide", E);
    };
  }, [o]), i.phase === "home") return /* @__PURE__ */ c.jsx(Gp, { game: o, s: i, titleRef: u });
  const v = () => o.home();
  if (i.phase === "level-complete") {
    const k = i.level.riffs.filter((E) => o.record(E.id).star).length;
    return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-mode": "peli", "aria-labelledby": "riff-cleared-title", children: [
      /* @__PURE__ */ c.jsx(ki, { mode: "peli" }),
      /* @__PURE__ */ c.jsx(Tr, { mode: "peli" }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-panel riff-cleared", "data-testid": "level-complete", children: [
        /* @__PURE__ */ c.jsx("p", { className: "riff-cleared-badge", "aria-hidden": "true", children: "★".repeat(k) + "☆".repeat(i.level.riffs.length - k) }),
        /* @__PURE__ */ c.jsx("h2", { id: "riff-cleared-title", tabIndex: -1, ref: d, children: "Onneksi olkoon!" }),
        /* @__PURE__ */ c.jsxs("p", { className: "riff-cleared-big", children: [
          Vc(i.level.number),
          " suoritettu!"
        ] }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          "Läpäisit kaikki kolme riffiä virheettömästi. Tähtiä ",
          k,
          "/",
          i.level.riffs.length,
          k < i.level.riffs.length ? " – tähden saa, kun riffi menee virheettä ilman otossa pyydettyä vihjettä." : " – kaikki ilman vihjettä!"
        ] }),
        i.level.number < De.length ? /* @__PURE__ */ c.jsxs("p", { children: [
          "Seuraava kotitreeni on auki: ",
          Vc(i.level.number + 1),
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
  return /* @__PURE__ */ c.jsx(Wp, { game: o, s: i, titleRef: u, onHome: v });
}
const hf = 440, $a = (o) => hf * 2 ** ((o - 69) / 12), Os = (o, i) => 1200 * Math.log2(o / i), Rs = 5, bp = 100, Fs = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], qp = (o) => {
  const i = [...o].sort((u, d) => u - d), s = i.length >> 1;
  return i.length % 2 ? i[s] : (i[s - 1] + i[s]) / 2;
}, Yp = (o) => Fs.reduce((i, s) => Math.abs(Os(o, $a(s.midi))) < Math.abs(Os(o, $a(i.midi))) ? s : i);
class Xp {
  constructor(i = 160, s = 5, u = 25, d = 0.35) {
    this.windowMs = i, this.minSamples = s, this.maxSpreadCents = u, this.smoothing = d;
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
    this.target = i === null ? null : Fs.find((s) => s.midi === i) ?? null, this.smoothed = null;
  }
  get selected() {
    return this.target;
  }
  reset() {
    this.samples = [], this.smoothed = null;
  }
  feed(i, s) {
    const u = (i.status === "pitch" || i.status === "off-pitch") && i.frequency !== void 0 && i.frequency > 0;
    u && (this.samples.push({ at: s, frequency: i.frequency }), this.lastAt = s), this.samples = this.samples.filter((L) => s - L.at <= this.windowMs), !u && s - this.lastAt > this.windowMs && (this.smoothed = null);
    const d = this.target ?? Fs[0];
    if (!this.samples.length)
      return { status: i.status === "silent" ? "no-signal" : "unreliable", target: d, auto: !this.target };
    const h = qp(this.samples.map((L) => L.frequency)), p = Os(Math.max(...this.samples.map((L) => L.frequency)), Math.min(...this.samples.map((L) => L.frequency))), v = this.samples[this.samples.length - 1].at - this.samples[0].at, k = this.target ?? Yp(h), E = Math.round(69 + 12 * Math.log2(h / hf));
    if (this.samples.length < this.minSamples || v < 100 || p > this.maxSpreadCents)
      return { status: "unreliable", target: k, auto: !this.target, frequency: h, heardMidi: E };
    const _ = Os(h, $a(k.midi));
    if (Math.abs(_) > bp)
      return this.smoothed = null, { status: "far", target: k, auto: !this.target, frequency: h, cents: _, heardMidi: E };
    this.smoothed = this.smoothed === null ? _ : this.smoothed + this.smoothing * (_ - this.smoothed);
    const S = this.smoothed;
    return { status: Math.abs(S) <= Rs ? "in-tune" : S < 0 ? "flat" : "sharp", target: k, auto: !this.target, frequency: h, cents: S, heardMidi: E };
  }
}
const Jp = 1e3, Zp = 80;
class em {
  constructor(i, s, u = () => performance.now()) {
    this.audio = i, this.store = s, this.clock = u, this.state = {
      status: "off",
      error: "",
      closed: null,
      device: s.data.device,
      devices: [],
      micInfo: null,
      minRms: Yn.minRms,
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
  settler = new mp();
  settleTimer;
  tunerEngine = new Xp();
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
    this.state = { ...this.state, ...i }, this.listeners.forEach((s) => s());
  }
  /**
   * Avaa mikrofonin (lupa pyydetään tästä kutsusta, eli vain käyttäjän valinnasta) ja mittaa taustakohinan.
   * Palauttaa true, kun mikrofoni on auki.
   */
  async start() {
    this.closeStream(), this.cancelSettle();
    const i = ++this.session;
    this.set({ status: "permission", error: "", closed: null, heard: null, muted: null, notice: null });
    const s = {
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
      const u = await this.audio.openMic(s, this.state.device);
      return i !== this.session || !u ? !1 : (this.open = !0, this.set({ status: "on", micInfo: u, check: "waiting", tuner: null }), this.tunerEngine.reset(), this.startCalibration(), this.refreshDevices(), !0);
    } catch (u) {
      return i !== this.session || (this.open = !1, this.set({ status: "error", error: ip(u), micInfo: null })), !1;
    }
  }
  /** Sulkee mikrofonin. Syy näytetään käyttäjälle (taustavälilehti, irrotettu laite). */
  stop(i = "user") {
    const s = this.open || this.state.status === "permission";
    this.session++, this.closeStream(), this.cancelSettle(), this.calibration = null, this.set({
      status: "off",
      error: "",
      closed: s ? i : this.state.closed,
      micInfo: null,
      heard: null,
      muted: null,
      calibrating: !1,
      diag: null,
      tuner: null,
      notice: null
    });
  }
  /**
   * Sulkee myös lupaa odottavan avauksen: muuten myöhemmin myönnetty lupa avaisi mikrofonin ilman
   * käyttöliittymää (esim. sovellusvaihto kesken lupakyselyn, #225 V4).
   */
  closeStream() {
    (this.open || this.state.status === "permission") && this.audio.closeMic(), this.open = !1;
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
    i !== this.state.view && (i === "tuner" && (this.tunerEngine.reset(), this.tunerEngine.setTarget(this.state.tunerTarget)), this.open && this.audio.rearm(), this.set({ view: i, tuner: null, ...i === "check" && this.state.check === "waiting" && !this.state.calibrating ? { notice: Uc() } : {} }));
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
    const s = lp(i), u = s.loud ? Yn.minRms : s.threshold;
    this.audio.setMinRms(u), this.audio.rearm(), this.set({ calibrating: !1, minRms: u, noise: s, notice: s.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : this.state.view === "check" && this.state.check === "waiting" ? Uc() : null });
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
  frame(i, s) {
    const u = this.clock(), d = { status: i.status, midi: i.status === "pitch" || i.status === "off-pitch" ? i.midi : void 0 }, h = this.state.heard;
    (!h || h.status !== d.status || h.midi !== d.midi) && this.set({ heard: d }), this.calibration && (this.calibration.samples.push(i.rms), u - this.calibration.start >= Jp && this.finishCalibration(this.calibration.samples)), this.state.muted === "settling" && this.settler.feed(i.status === "silent", u) !== "settling" && this.endSettle();
    const p = this.state.view, v = p === "tuner" ? this.tunerEngine.feed(i, u) : null, k = p === "diagnostics" || p === "check";
    (v || k) && u - this.lastView >= Zp && (this.lastView = u, this.set({ ...v ? { tuner: v } : {}, ...k ? { diag: { frame: i, pluck: s, minRms: this.state.minRms, routed: this.routed } } : {} })), p === "practice" && this.listening && this.onFrame(i, s, u);
  }
  route(i, s) {
    this.routed = { count: this.routed.count + 1, last: { midi: i.midi, at: i.timestamp, route: s } }, this.state.diag && this.set({ diag: { ...this.state.diag, routed: this.routed } });
  }
  stable(i) {
    if (this.state.calibrating || this.state.muted !== null) {
      this.route(i, "not-routed");
      return;
    }
    if (this.state.view === "check") {
      this.route(i, "check");
      const s = i.midi === Is;
      this.set({ check: s ? "ok" : "other", notice: s ? { tone: "good", text: `Kuulin ${ke(i.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${ke(i.midi)}. Mikrofoni toimii, mutta testisävel on ${ke(Is)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
      return;
    }
    if (this.state.view !== "practice") {
      this.route(i, "not-routed");
      return;
    }
    this.route(i, this.onPluck(i) ? "practice" : "not-routed");
  }
}
const Uc = () => ({ tone: "info", text: `Soita vapaa B-kieli (${ke(Is)}) ja anna sen soida hetki.` }), tm = 450, nm = 700;
class rm {
  constructor(i, s, u) {
    this.audio = i, this.mic = s, this.store = u;
    const d = De[0].riffs[0];
    this.checker = new Ia(d.midi, this.round, "mic"), this.state = {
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
    }, s.onPluck = (h) => this.pluck(h), s.onFrame = (h, p, v) => this.frame(h, p, v);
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
    this.state = { ...this.state, ...i }, this.listeners.forEach((s) => s());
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
  openRiff(i, s = "listen") {
    const u = sf(i);
    if (!u) return;
    this.stopModel();
    const d = u.riff.id === this.state.riff.id;
    d || this.newAttempt(u.riff), this.store.setPracticeLast(u.riff.id, s), this.mic.setView("practice"), this.mic.rearm(), this.set({
      view: "riff",
      level: u.level,
      riff: u.riff,
      riffNumber: u.number,
      step: s,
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
    const s = Wt.findIndex((u) => u.id === this.state.riff.id) + i;
    s >= 0 && s < Wt.length && this.openRiff(Wt[s].id, "listen");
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
      const s = await this.audio.playModel(this.state.riff.midi, (u) => {
        i === this.op && this.set({ playing: u });
      });
      if (i !== this.op || !s) return;
    } catch (s) {
      if (i !== this.op) return;
      this.set({ modelError: ef(s) });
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
    const s = this.state.riff.spots[i];
    this.set({ nextHint: !0, feedback: { tone: "hint", text: `Seuraava sävel (${i + 1}/${this.state.riff.midi.length}): ${ke(this.state.riff.midi[i])} – ${Ba(s)}.` } });
  }
  /** Ilman mikrofonia: näytä tai piilota riffin sävelet oman soiton tarkistamiseksi. */
  toggleReveal() {
    this.state.step === "recall" && this.set({ revealed: !this.state.revealed });
  }
  newAttempt(i) {
    this.checker = new Ia(i.midi, ++this.round, "mic"), this.unsure = null, this.repeatSince = null, this.repeatShown = -1;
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
    const s = this.state;
    if (s.view !== "riff" || s.panel !== null || s.modelPlaying) return !1;
    if (this.unsure = null, s.step !== "recall" || s.complete)
      return this.set({ last: { midi: i.midi, verdict: "free" } }), !0;
    const u = this.checker.feed({ midi: i.midi, round: this.checker.round, input: "mic" }), d = s.riff.midi.length;
    if (u.type === "accepted") {
      const h = s.found.map((p, v) => p || v === u.index);
      return u.complete ? (this.store.addHeard(s.riff.id), this.set({
        found: h,
        index: u.index + 1,
        complete: !0,
        nextHint: !1,
        last: { midi: i.midi, verdict: "right" },
        progress: this.progressCopy(),
        feedback: { tone: "done", text: `Mikrofoni kuuli koko riffin oikeassa järjestyksessä: ${s.riff.midi.map(ke).join(" – ")}. Voit soittaa uudelleen, kuitata riffin harjoitelluksi tai siirtyä seuraavaan.` }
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
  frame(i, s, u) {
    const d = this.state;
    if (d.view !== "riff" || d.panel !== null || d.modelPlaying || d.step === "listen") return;
    const h = i.rms >= this.mic.getState().minRms;
    h && (i.status === "unclear" || i.status === "off-pitch") ? (this.unsure ??= { since: u, shown: !1 }, !this.unsure.shown && u - this.unsure.since >= tm && (this.unsure.shown = !0, this.set({ feedback: { tone: "uncertain", text: i.status === "off-pitch" && i.midi !== void 0 ? `Epävarma tunnistus: lähin sävel on ${ke(i.midi)}, mutta vire on yli 35 senttiä sivussa. Tätä ei arvioida – tarkista viritys virittimellä.` : "Epävarma tunnistus: kuulen ääntä, mutta selvää säveltä ei löydy. Syynä voi olla useampi soiva kieli, taustamelu tai hiljainen soitto. Tätä ei lasketa virheeksi – soita yksi kieli kerrallaan ja anna sen soida hetki." } }))) : (!h || i.status === "pitch") && (this.unsure = null);
    const p = this.checker.next;
    if (!(d.step === "recall" && !d.complete && p !== null && s.reason === "waiting-new-pluck" && s.last?.midi === p && d.index > 0 && d.riff.midi[d.index - 1] === p)) {
      this.repeatSince = null;
      return;
    }
    this.repeatSince ??= u, this.repeatShown !== d.index && u - this.repeatSince >= nm && (this.repeatShown = d.index, this.set({ feedback: { tone: "hint", text: "Sama sävel soi yhä. Toistuvaa säveltä varten vaimenna kieli hetkeksi kämmenellä tai sormella ja näppää sitten uudelleen." } }));
  }
}
const Nr = (o, i = 1) => o.toFixed(i).replace(".", ","), xr = (o) => {
  const i = Math.round(Ps(o));
  return `${i < 0 ? "−" : ""}${Math.abs(i)} dB`;
}, pf = (o) => (o > 0 ? "+" : o < 0 ? "−" : "±") + Nr(Math.abs(o), 0);
function im({ s: o, mic: i }) {
  const s = o.devices.some((u) => u.id === o.device);
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-device", children: [
    /* @__PURE__ */ c.jsx("label", { htmlFor: "riff-device", children: "Äänitulo" }),
    /* @__PURE__ */ c.jsxs("select", { id: "riff-device", value: s || !o.device ? o.device : "", onChange: (u) => i.setDevice(u.target.value), children: [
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
        Nr(o.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      o.micInfo?.fallback && /* @__PURE__ */ c.jsx(c.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !o.devices.length && o.micInfo && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const sm = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, Hc = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, Wc = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, lm = { practice: "harjoitukseen", check: "mikrofonitestiin", "not-routed": "ei välitetty (ei kuunteluvuoroa)" };
function am({ s: o }) {
  const i = o.diag;
  if (!i) return /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const s = i.frame, u = i.pluck, d = s.rms >= i.minRms, h = Math.max(0, Math.min(100, (Ps(s.rms) + 60) / 60 * 100)), p = Math.max(0, Math.min(100, (Ps(i.minRms) + 60) / 60 * 100)), v = (k, E, _, S) => /* @__PURE__ */ c.jsxs("li", { className: k ? "ok" : "no", "data-testid": `diag-${S}`, children: [
    /* @__PURE__ */ c.jsxs("strong", { children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: k ? "●" : "○" }),
      " ",
      E
    ] }),
    /* @__PURE__ */ c.jsx("span", { children: _ })
  ] });
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(Ps(s.rms)), children: [
      /* @__PURE__ */ c.jsx("span", { className: "fill", style: { width: h + "%" } }),
      /* @__PURE__ */ c.jsx("span", { className: "threshold", style: { left: p + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ c.jsxs("ol", { className: "riff-stages", children: [
      v(d, "1. Ääntä mikrofonista", /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        xr(s.rms),
        " (kynnys ",
        xr(i.minRms),
        ")",
        s.levels.length > 1 ? ` · kanavat ${s.levels.map(xr).join(" / ")}, analysoidaan kanavaa ${s.channel + 1}` : "",
        s.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      v(s.status === "pitch" || s.status === "off-pitch", "2. Sävelkorkeus", s.frequency ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        Nr(s.frequency),
        " Hz · ",
        s.midi !== void 0 ? `${ke(s.midi)} (MIDI ${s.midi})` : "–",
        " · ",
        s.cents !== void 0 ? `${pf(s.cents)} snt` : "",
        " · selkeys ",
        Math.round((s.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        sm[s.status],
        s.clarity ? ` Selkeys ${Math.round(s.clarity * 100)} %.` : ""
      ] }), "pitch"),
      v(
        !!u.candidate && u.reason === "stabilizing" || !!u.last && u.reason === null,
        "3. Vakaa sävel",
        u.candidate ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          ke(u.candidate.midi),
          ": ",
          Math.round(u.candidate.heldMs),
          " / 240 ms"
        ] }) : u.reason ? Hc[u.reason] : "–",
        "stable"
      ),
      v(u.armed, "4. Uusi näppäily", /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        u.armed ? `Valmis hyväksymään (${Wc[u.armedBy]}).` : u.reason ? Hc[u.reason] : "Odotetaan uutta näppäystä.",
        u.last && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ c.jsx("strong", { children: ke(u.last.midi) }),
          " (",
          Wc[u.last.armedBy],
          "), näppäilyjä ",
          u.count,
          "."
        ] })
      ] }), "pluck"),
      v(i.routed.last?.route === "practice" || i.routed.last?.route === "check", "5. Välitetty harjoitukselle", i.routed.last ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        ke(i.routed.last.midi),
        " → ",
        lm[i.routed.last.route],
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
const om = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function um({ s: o, mic: i }) {
  const s = o.tuner, u = s?.cents ?? 0, d = s && ["flat", "in-tune", "sharp"].includes(s.status), h = 50 + Math.max(-50, Math.min(50, u));
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ c.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ c.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": o.tunerTarget === null, onClick: () => i.setTunerTarget(null), children: "Auto" }),
      Fs.map((p) => /* @__PURE__ */ c.jsxs("button", { type: "button", "aria-pressed": o.tunerTarget === p.midi, onClick: () => i.setTunerTarget(p.midi), children: [
        /* @__PURE__ */ c.jsx("strong", { children: p.name }),
        /* @__PURE__ */ c.jsxs("small", { children: [
          p.number,
          ". kieli"
        ] })
      ] }, p.midi))
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: `riff-tuner-readout ${s?.status ?? "no-signal"}`, role: "status", "data-testid": "tuner-status", "data-status": s?.status ?? "no-signal", children: [
      /* @__PURE__ */ c.jsx("p", { className: "target", children: s ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        "Tavoite ",
        /* @__PURE__ */ c.jsx("strong", { children: s.target.name }),
        " (",
        Nr(440 * 2 ** ((s.target.midi - 69) / 12), 2),
        " Hz)",
        s.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ c.jsx("p", { className: "value", "data-testid": "tuner-cents", children: d ? `${pf(u)} senttiä` : "–" }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ c.jsx("span", { className: "zone", style: { left: `${50 - Rs}%`, width: `${Rs * 2}%` } }),
        d && /* @__PURE__ */ c.jsx("span", { className: "needle", style: { left: h + "%" } }),
        /* @__PURE__ */ c.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ c.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ c.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: s?.status === "far" && s.heardMidi !== void 0 ? `Kuulen ${ke(s.heardMidi)} (${Nr(s.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${s.target.name}. Tarkista, että soitat oikeaa kieltä.` : om[s?.status ?? "no-signal"] }),
      s?.frequency && s.status !== "far" && /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        Nr(s.frequency, 2),
        " Hz",
        s.heardMidi !== void 0 ? ` · lähin sävel ${ke(s.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      Rs,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin harjoitus, mutta sen lukemat eivät koskaan mene harjoitukseen."
    ] })
  ] });
}
const mf = {
  user: "",
  background: "Mikrofoni suljettiin, koska välilehti siirtyi taustalle.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite."
};
function vf(o) {
  if (o.calibrating) return "mittaa taustakohinaa";
  if (o.muted === "model") return "tauolla mallin ajan";
  if (o.muted === "settling") return "odottaa, että malli hiljenee";
  const i = o.heard;
  return i ? i.status === "silent" ? "alle äänikynnyksen" : i.status === "pitch" && i.midi !== void 0 ? ke(i.midi) : i.status === "off-pitch" && i.midi !== void 0 ? `${ke(i.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function gf({ m: o, practice: i }) {
  const s = o.closed ? mf[o.closed] : "";
  return /* @__PURE__ */ c.jsxs("div", { className: `riff-micbar ${o.status}`, "data-testid": "mic-bar", children: [
    o.status === "on" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("p", { className: "riff-mic-line", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Mikrofoni käytössä" }),
        " · ",
        o.micInfo?.label || "äänitulo"
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ c.jsx("strong", { "data-testid": "heard", children: vf(o) })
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
      s && /* @__PURE__ */ c.jsx("p", { className: "riff-status bad", role: "status", "data-testid": "mic-closed", children: s }),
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
const cm = { mic: "Mikrofonin valmistelu", tuner: "Viritin", diagnostics: "Mikrofonin diagnostiikka" };
function fm({ m: o, mic: i, practice: s, panel: u, headingRef: d }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-panel", "data-testid": u === "mic" ? "mic-setup" : "tools", children: [
    /* @__PURE__ */ c.jsx("h2", { tabIndex: -1, ref: d, children: cm[u] }),
    /* @__PURE__ */ c.jsx("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: ["mic", "tuner", "diagnostics"].map((h) => /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": u === h, onClick: () => s.openPanel(h), children: h === "mic" ? "Valmistelu" : h === "tuner" ? "Viritin" : "Diagnostiikka" }, h)) }),
    o.status === "permission" && /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa… Salli mikrofoni selaimen kysymyksestä." }),
    o.status === "error" && /* @__PURE__ */ c.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: o.error }),
    o.status === "off" && /* @__PURE__ */ c.jsxs("p", { className: "riff-status", role: "status", children: [
      o.closed && o.closed !== "user" ? mf[o.closed] + " " : "",
      "Mikrofoni ei ole auki."
    ] }),
    (o.status === "error" || o.status === "off") && /* @__PURE__ */ c.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary", onClick: () => {
      i.start();
    }, children: "Avaa mikrofoni" }) }),
    /* @__PURE__ */ c.jsx(im, { s: o, mic: i }),
    o.calibrating && /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
    u === "mic" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("h3", { children: "Mikrofonin testi" }),
      !o.calibrating && /* @__PURE__ */ c.jsxs("p", { children: [
        "Soita ",
        /* @__PURE__ */ c.jsxs("strong", { children: [
          "vapaa B-kieli (",
          ke(Is),
          ")"
        ] }),
        ", toiseksi ohuin kieli, ja anna sen soida hetki. Testi on vapaaehtoinen."
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ c.jsx("strong", { "data-testid": "heard", children: o.status === "on" ? vf(o) : "mikrofoni ei ole auki" })
      ] }),
      o.notice && !o.calibrating && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${o.notice.tone}`, role: "status", "data-testid": "feedback", children: o.notice.text })
    ] }),
    u !== "mic" && o.notice && !o.calibrating && o.notice.tone === "bad" && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "status", children: o.notice.text }),
    u === "tuner" && /* @__PURE__ */ c.jsx(um, { s: o, mic: i }),
    u === "diagnostics" && /* @__PURE__ */ c.jsx(am, { s: o }),
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary", onClick: () => s.closePanel(), children: o.status === "on" ? "Valmis – takaisin harjoitukseen" : "Takaisin harjoitukseen" }),
      o.status === "on" && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.calibrate(), disabled: o.calibrating, children: "Mittaa taustakohina uudelleen" }),
      o.status === "on" && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.closeMic(), children: "Sulje mikrofoni" })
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
const yf = { listen: "Kuuntele", learn: "Opettele", recall: "Kokeile muistista" };
function dm({ s: o, practice: i }) {
  return /* @__PURE__ */ c.jsx("nav", { className: "riff-steps", "aria-label": "Harjoittelun vaiheet", children: /* @__PURE__ */ c.jsx("ol", { children: ["listen", "learn", "recall"].map((s, u) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs("button", { type: "button", "aria-current": o.step === s ? "step" : void 0, onClick: () => i.setStep(s), children: [
    /* @__PURE__ */ c.jsx("span", { className: "riff-step-number", "aria-hidden": "true", children: u + 1 }),
    " ",
    yf[s],
    s === "recall" && o.index > 0 && /* @__PURE__ */ c.jsxs("span", { className: "riff-step-progress", children: [
      " · ",
      o.index,
      "/",
      o.riff.midi.length
    ] })
  ] }) }, s)) }) });
}
function hm(o, i) {
  return o.riff.midi.map((s, u) => {
    const d = o.modelPlaying && o.playing === u;
    if (o.step === "listen") return { cls: `pending${d ? " model" : ""}`, content: d ? "♪" : "", label: `${u + 1}. sävel${d ? ", soi nyt" : ""}` };
    if (!i && o.step === "recall") return {
      cls: `${o.revealed ? "shown" : "pending"}${d ? " model" : ""}`,
      content: o.revealed ? ke(s) : d ? "♪" : "",
      label: `${u + 1}. sävel${o.revealed ? `: ${ke(s)}` : ""}`
    };
    if (o.step === "learn") return { cls: `shown${d ? " model" : ""}`, content: ke(s), label: `${u + 1}. sävel: ${ke(s)}, ${Ba(o.riff.spots[u])}` };
    const h = o.found[u], p = !o.complete && u === o.index, v = p && o.nextHint;
    return {
      cls: `${h ? "found" : "pending"}${p ? " current" : ""}${d ? " model" : ""}${v ? " memory" : ""}`,
      mark: h ? "found" : "pending",
      content: h ? ke(s) : d ? "♪" : v ? ke(s) : p ? "?" : "",
      symbol: h ? "✓" : void 0,
      label: `${u + 1}. sävel: ${h ? `${ke(s)}, tunnistettu oikeassa kohdassa` : v ? `vihje ${ke(s)}` : "ei vielä soitettu"}${p ? ", vuorossa" : ""}`
    };
  });
}
const pm = (o) => o.modelPlaying ? "Pysäytä malli" : "Kuuntele malli";
function mm({ s: o, m: i, practice: s, headingRef: u }) {
  const d = o.riff.midi.length, h = i.status === "on", p = /* @__PURE__ */ c.jsx(ff, { slots: hm(o, h), label: o.step === "recall" && h ? `Kokeile muistista: tunnistettu ${o.index}/${d} säveltä` : `Riffissä on ${d} säveltä` }), v = (E) => /* @__PURE__ */ c.jsx("button", { type: "button", className: E ? "primary" : "", onClick: () => s.listen(), "aria-pressed": o.modelPlaying, "data-testid": "listen", children: pm(o) }), k = o.modelError && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "status", children: o.modelError });
  return o.step === "listen" ? /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-listen", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "1. Kuuntele" }),
    /* @__PURE__ */ c.jsx("p", { children: "Kuuntele malliriffi rauhassa niin monta kertaa kuin haluat. Montako säveltä siinä on? Nouseeko vai laskeeko melodia? Toistuuko jokin sävel?" }),
    p,
    k,
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!0),
      /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => s.setStep("learn"), children: [
        "Seuraavaksi: Opettele ",
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : o.step === "learn" ? /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-learn", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "2. Opettele" }),
    /* @__PURE__ */ c.jsx("p", { children: "Näin riffin voi soittaa. Soita sitä omaan tahtiin – tässä vaiheessa mitään ei arvioida." }),
    p,
    /* @__PURE__ */ c.jsx("ol", { className: "riff-notes", "data-testid": "learn-notes", children: o.riff.midi.map((E, _) => /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("strong", { children: ke(E) }),
      " – ",
      Ba(o.riff.spots[_])
    ] }, _)) }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-tip", children: o.riff.tip }),
    h && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Mikrofoni näyttää kuulemansa sävelen ja sen paikan otelaudalla, jos sävel kuuluu riffiin. Se ei tunnista kieltä – sama sävel löytyy usein muualtakin." }),
    k,
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!1),
      /* @__PURE__ */ c.jsxs("button", { type: "button", className: "primary", onClick: () => s.setStep("recall"), children: [
        "Seuraavaksi: Kokeile muistista ",
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-recall", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "3. Kokeile muistista" }),
    /* @__PURE__ */ c.jsx("p", { children: "Sävelet ja otelautapaikat ovat piilossa. Soita riffi kuulemasi perusteella. Ei aikarajaa eikä virhepisteitä." }),
    p,
    h && /* @__PURE__ */ c.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
      "Tunnistettu ",
      o.index,
      "/",
      d
    ] }),
    h ? /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni kertoo, mitkä sävelet se tunnisti oikeassa järjestyksessä. Väärä sävel ei ole virhe: kohta vain odottaa oikeaa säveltä." }) : /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni ei ole käytössä, joten soittoa ei arvioida automaattisesti. Soita riffi ja vertaa sitä malliin kuuntelemalla – tai ota mikrofoni käyttöön yläpuolelta." }),
    o.feedback && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${o.feedback.tone}`, role: "status", "data-testid": "feedback", children: o.feedback.text }),
    k,
    h ? /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!1),
      !o.complete && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.showNextHint(), disabled: o.nextHint, children: "Näytä seuraava sävel" }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.restartRecall(), className: o.complete ? "primary" : "", children: o.complete ? "Soita uudelleen" : "Aloita alusta" })
    ] }) : /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!1),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": o.revealed, onClick: () => s.toggleReveal(), children: o.revealed ? "Piilota sävelet" : "Näytä sävelet tarkistukseen" })
    ] })
  ] });
}
function Kc(o, i) {
  const s = ie.useRef(o);
  ie.useEffect(() => {
    s.current !== o && i.current?.focus(), s.current = o;
  }, [o, i]);
}
function kf(o, i) {
  const s = i in o.progress.marked, u = o.progress.heard[i] ?? 0;
  return { marked: s, heard: u, text: [s ? "harjoiteltu (itse kuitattu)" : "", u ? `mikrofoni kuuli kokonaan ${u} ${u === 1 ? "kerran" : "kertaa"}` : ""].filter(Boolean).join(" · ") };
}
function vm({ s: o, m: i, practice: s, titleRef: u }) {
  const d = o.progress.last && sf(o.progress.last.riff), h = Wt.filter((v) => v.id in o.progress.marked).length, p = s.legacyMicPasses();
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
    d && /* @__PURE__ */ c.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: "primary", onClick: () => s.continueLast(), "data-testid": "continue-practice", children: [
      "Jatka: ",
      d.level.name,
      " · ",
      d.riff.title,
      " (",
      yf[o.progress.last.step],
      ")"
    ] }) }),
    /* @__PURE__ */ c.jsx(gf, { m: i, practice: s }),
    /* @__PURE__ */ c.jsx("h2", { children: "Harjoitukset" }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "practice-summary", children: [
      "Harjoiteltu ",
      h,
      "/",
      Wt.length,
      " riffiä. Kaikki harjoitukset ovat auki: järjestystä ei tarvitse noudattaa."
    ] }),
    De.map((v) => {
      const k = v.riffs.filter((E) => E.id in o.progress.marked).length;
      return /* @__PURE__ */ c.jsxs("section", { className: "riff-set", "aria-labelledby": `riff-set-${v.number}`, children: [
        /* @__PURE__ */ c.jsxs("h3", { id: `riff-set-${v.number}`, children: [
          v.name,
          " – ",
          v.title,
          " ",
          /* @__PURE__ */ c.jsxs("span", { className: "riff-set-count", children: [
            "Harjoiteltu ",
            k,
            "/",
            v.riffs.length
          ] })
        ] }),
        /* @__PURE__ */ c.jsx("ol", { className: "riff-set-list", children: v.riffs.map((E, _) => {
          const S = kf(o, E.id);
          return /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: `riff-set-item${S.marked ? " marked" : ""}`, onClick: () => s.openRiff(E.id), children: [
            /* @__PURE__ */ c.jsx("span", { className: "riff-set-mark", "aria-hidden": "true", children: S.marked ? "✓" : _ + 1 }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { children: E.title }),
              S.text && /* @__PURE__ */ c.jsx("small", { children: S.text })
            ] })
          ] }) }, E.id);
        }) })
      ] }, v.number);
    }),
    p > 0 && /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "legacy-mic", children: [
      "Aiemman version mikrofonipelin tulokset ovat tallessa (",
      p,
      " läpäistyä riffiä). Niitä ei lasketa tämän harjoituksen kuittauksiksi."
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "Haluatko pelata ilman kitaraa? ",
      /* @__PURE__ */ c.jsx("a", { href: $s("peli"), children: "Riffikaiku-peli – virtuaalikitara" }),
      "."
    ] })
  ] });
}
function gm({ s: o, m: i, practice: s, titleRef: u, stepRef: d }) {
  const [h, p] = ie.useState(null), v = ie.useRef();
  ie.useEffect(() => () => clearTimeout(v.current), []), ie.useEffect(() => {
    p(null);
  }, [o.step, o.riff.id]);
  const k = Wt.findIndex((C) => C.id === o.riff.id), E = kf(o, o.riff.id), _ = i.status === "on" && i.muted === null && !i.calibrating && i.heard?.status === "pitch" ? i.heard.midi : void 0, S = o.step !== "recall";
  function M(C) {
    s.tap(C.midi) && (clearTimeout(v.current), p((H) => ({ p: C, n: (H?.n ?? 0) + 1 })), v.current = setTimeout(() => p(null), 600));
  }
  const L = i.status === "on", O = o.step === "learn" || o.step === "recall" && !L && o.revealed ? Fa(o.riff, o.playing) : o.step === "recall" && L ? Fa(o.riff, o.playing, (C) => o.complete || o.found[C] || o.nextHint && C === o.index, (C) => o.found[C] || o.complete ? String(C + 1) : "?") : [], T = _ !== void 0 && o.step === "learn" ? o.riff.spots[o.riff.midi.indexOf(_)] : void 0;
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
    /* @__PURE__ */ c.jsx(dm, { s: o, practice: s }),
    /* @__PURE__ */ c.jsx(gf, { m: i, practice: s }),
    /* @__PURE__ */ c.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ c.jsx(mm, { s: o, m: i, practice: s, headingRef: d }),
      o.step === "learn" && i.status === "on" && /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", "data-testid": "learn-heard", children: [
        "Kuulen nyt: ",
        /* @__PURE__ */ c.jsx("strong", { children: _ !== void 0 ? ke(_) : "–" }),
        _ !== void 0 && !o.riff.midi.includes(_) ? " (ei kuulu tähän riffiin)" : ""
      ] }),
      /* @__PURE__ */ c.jsx(
        df,
        {
          focus: o.level.strings,
          marks: O,
          disabled: !S || o.modelPlaying,
          onAnswer: M,
          caption: S ? "Otelauta: painamalla kuulet sävelen (ei arvioida)" : "Otelauta: soita oikealla kitaralla – mikrofoni kuulee vain sävelkorkeuden, ei kieltä"
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-practice-footer", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": E.marked, onClick: () => s.toggleMarked(), "data-testid": "mark-practiced", className: E.marked ? "marked" : "", children: E.marked ? "✓ Harjoiteltu – poista kuittaus" : "Kuittaa harjoitelluksi" }),
        k > 0 && /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => s.moveRiff(-1), children: [
          /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "←" }),
          " Edellinen riffi"
        ] }),
        k < Wt.length - 1 && /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => s.moveRiff(1), children: [
          "Seuraava riffi ",
          /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.home(), children: "Kaikki harjoitukset" }) })
    ] })
  ] });
}
function ym({ practice: o }) {
  const i = ie.useSyncExternalStore(o.subscribe, o.getState), s = ie.useSyncExternalStore(o.mic.subscribe, o.mic.getState), u = ie.useRef(null), d = ie.useRef(null), h = ie.useRef(null);
  return Kc(i.panel ? "panel" : `${i.view}:${i.riff.id}`, i.panel ? h : u), Kc(i.step, d), ie.useEffect(() => {
    const p = () => {
      document.visibilityState === "hidden" && o.hidden();
    }, v = () => o.dispose(), k = () => {
      o.mic.refreshDevices();
    };
    return document.addEventListener("visibilitychange", p), window.addEventListener("pagehide", v), navigator.mediaDevices?.addEventListener?.("devicechange", k), () => {
      document.removeEventListener("visibilitychange", p), window.removeEventListener("pagehide", v), navigator.mediaDevices?.removeEventListener?.("devicechange", k);
    };
  }, [o]), /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-mode": "harjoitus", "data-view": i.panel ? "panel" : i.view, "aria-labelledby": i.panel ? void 0 : "riff-title", "aria-label": i.panel ? "Riffiharjoitus – oikea kitara" : void 0, children: [
    /* @__PURE__ */ c.jsx(ki, { mode: "harjoitus" }),
    i.panel ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(Tr, { mode: "harjoitus" }),
      /* @__PURE__ */ c.jsx(fm, { m: s, mic: o.mic, practice: o, panel: i.panel, headingRef: h })
    ] }) : i.view === "home" ? /* @__PURE__ */ c.jsx(vm, { s: i, m: s, practice: o, titleRef: u }) : /* @__PURE__ */ c.jsx(gm, { s: i, m: s, practice: o, titleRef: u, stepRef: d })
  ] });
}
function km({ store: o }) {
  const i = gp(o), s = ie.useSyncExternalStore(o.subscribePractice, o.getPractice), u = Wt.filter((h) => h.id in s.marked).length, d = {
    harjoitus: u ? `Harjoiteltu ${u}/${Wt.length} riffiä (itse kuitattu)` : "Mikrofoni on vapaaehtoinen: harjoitella voi myös ilman sitä.",
    peli: i.started ? `Läpäisty ${i.passed}/${i.total} riffiä · tähdet ${i.stars}/${i.total}` : "Aloita lyhyellä kahden sävelen opastuksella."
  };
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-view": "start", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(ki, { mode: null }),
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx("h1", { id: "riff-title", tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ c.jsx("p", { children: "Lyhyitä, neljän sävelen kitarariffejä kuunneltavaksi ja soitettavaksi. Valitse, harjoitteletko omalla kitaralla vai pelaatko virtuaalikitaralla." })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "learning-grid riff-modes", children: ["harjoitus", "peli"].map((h, p) => /* @__PURE__ */ c.jsxs("a", { className: `learning-card riff-mode-card ${h}`, href: $s(h), "data-testid": `mode-${h}`, children: [
      /* @__PURE__ */ c.jsx("span", { className: "learning-number", "aria-hidden": "true", children: String(p + 1).padStart(2, "0") }),
      /* @__PURE__ */ c.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ c.jsx("strong", { children: _r[h].card }),
        /* @__PURE__ */ c.jsx("span", { children: _r[h].description }),
        /* @__PURE__ */ c.jsx("span", { className: "riff-card-progress", children: d[h] }),
        /* @__PURE__ */ c.jsx("small", { children: _r[h].action })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, h)) }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Mikrofonin lupaa kysytään vasta, kun otat sen käyttöön harjoituksessa. Ääntä ei tallenneta eikä lähetetä mihinkään. Edistyminen tallentuu vain tähän selaimeen, ja harjoituksen ja pelin tulokset pidetään erillään." })
  ] });
}
const qn = "musiikin-kartta:riffikaiku:v1", Rn = "musiikin-kartta:riffikaiku:harjoitus:v1", xm = ["mic", "board"], wm = ["listen", "learn", "recall"], xf = "kotitreenit", wf = () => ({
  version: 1,
  structure: xf,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] },
  practice: { marked: {}, heard: {}, last: null }
}), fn = (o) => typeof o == "number" && Number.isFinite(o) && o >= 0, Sf = (o) => o === "mic" || o === "board", za = (o) => Number.isInteger(o) && De.some((i) => i.number === o), Sm = (o) => {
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
function jf(o) {
  const i = { marked: {}, heard: {}, last: null }, s = o;
  if (!s || typeof s != "object") return i;
  for (const d of ["marked", "heard"]) {
    const h = s[d];
    if (h && typeof h == "object")
      for (const [p, v] of Object.entries(h)) gi(p) && fn(v) && (i[d][p] = v);
  }
  const u = s.last;
  return u && typeof u == "object" && typeof u.riff == "string" && gi(u.riff) && wm.includes(u.step) && (i.last = { riff: u.riff, step: u.step }), i;
}
const jm = (o) => {
  const i = o;
  return !!i && typeof i == "object" && typeof i.riff == "string" && Sf(i.input) && typeof i.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((s) => fn(i[s])) && (i.passed === void 0 || typeof i.passed == "boolean") && (i.level === void 0 || Number.isInteger(i.level) && i.level > 0);
};
function Em(o) {
  const i = wf();
  if (!o) return i;
  let s;
  try {
    s = JSON.parse(o);
  } catch {
    return i;
  }
  const u = s;
  if (!u || u.version !== 1) return i;
  i.tutorialDone = u.tutorialDone === !0, i.fullBoard = u.fullBoard === !0, typeof u.device == "string" && (i.device = u.device.slice(0, 256)), Sf(u.input) && (i.input = u.input);
  const d = u.structure !== xf;
  for (const h of xm) {
    const p = u.stats?.[h];
    if (p && typeof p == "object")
      for (const [E, _] of Object.entries(p)) Sm(_) && (i.stats[h][E] = { ..._ });
    const v = u.run?.[h];
    if (d) {
      v && v.level === 1 && Array.isArray(v.passed) && (i.run[h] = { level: 1, passed: De[0].riffs.map((E) => E.id).filter((E) => v.passed.includes(E)) });
      continue;
    }
    if (v && za(v.level) && Array.isArray(v.passed)) {
      const E = De.find((_) => _.number === v.level).riffs.map((_) => _.id);
      i.run[h] = { level: v.level, passed: E.filter((_) => v.passed.includes(_)) };
    }
    const k = u.levels?.[h];
    Array.isArray(k) && (i.levels[h] = [...new Set(k.filter(za))].sort((E, _) => E - _));
  }
  return i.practice = jf(u.practice), Array.isArray(u.results) && (i.results = u.results.filter(jm).slice(-300).map((h) => d && !h.legacy ? { ...h, legacy: !0 } : h)), i;
}
class _m {
  /** storage puuttuu tai heittää (yksityinen ikkuna, estetty tallennus): peli toimii ilman tallennusta. */
  constructor(i, s) {
    this.storage = i, this.locks = s, this.data = wf(), this.data = this.read().data;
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
      return this.storage.getItem(qn);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(i = this.current()) {
    if (!this.storage || this.memoryOnly) return { data: this.data, fields: null };
    try {
      const s = i === null ? {} : JSON.parse(i);
      if (s && typeof s == "object" && (i === null || s.version === 1))
        return { data: { ...Em(i), practice: this.data.practice }, fields: s };
    } catch {
    }
    return { data: this.data, fields: null };
  }
  change(i, s) {
    const u = this.pendingWrites ? null : this.read();
    u && (this.data = u.data);
    const d = i(this.data);
    if (d === void 0) return;
    if (!this.ordered || !this.storage || this.memoryOnly)
      return this.save(u?.fields ?? null, this.data), s?.(d), d;
    this.pendingWrites++;
    let h = d, p;
    const v = (_, S) => {
      const M = this.read(_), L = M.fields ? i(M.data) : void 0;
      if (L === void 0) {
        M.fields ? p = M.data : this.warnGame();
        return;
      }
      h = L;
      const O = this.save(M.fields, M.data, S);
      return O !== void 0 && (p = M.data), O;
    }, k = () => La(qn, () => this.current(), v, this.locks);
    return (this.migration ? this.migration.then(k) : k()).catch(() => this.warnGame()).then(() => {
      this.pendingWrites--, !this.pendingWrites && !this.memoryOnly && p && (this.data = { ...p, practice: this.data.practice }), s?.(h);
    }), d;
  }
  get ordered() {
    return !!this.locks || typeof window < "u";
  }
  warnGame() {
    this.memoryOnly = !0, this.gameWarning = "Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tulokset voivat kadota, kun suljet sivun.", this.practiceListeners.forEach((i) => i());
  }
  save(i, s, u) {
    if (!i || !this.storage) {
      this.warnGame();
      return;
    }
    try {
      const d = { ...s };
      delete d.practice;
      const h = { ...i, ...d };
      if (Object.hasOwn(h, "practice")) {
        if (wr(this.storage.getItem(Rn))?.version !== 1) {
          this.warnGame();
          return;
        }
        delete h.practice;
      }
      const p = JSON.stringify(Ra(h, u));
      return this.storage.setItem(qn, p), p;
    } catch {
      this.warnGame();
    }
  }
  removeEmbeddedPractice() {
    const i = this.current(), s = wr(i);
    if (s?.version !== 1 || !Object.hasOwn(s, "practice") || !this.storage) return;
    const u = (d, h) => {
      const p = wr(d);
      if (!(p?.version !== 1 || !Object.hasOwn(p, "practice") || !this.storage))
        try {
          if (wr(this.storage.getItem(Rn))?.version !== 1) return;
          delete p.practice;
          const v = JSON.stringify(Ra(p, h));
          return this.storage.setItem(qn, v), v;
        } catch {
          this.warnGame();
        }
    };
    if (!this.ordered) {
      u(i);
      return;
    }
    return La(qn, () => this.current(), u, this.locks).catch(() => this.warnGame());
  }
  changeSetting(i, s) {
    this.change((u) => {
      if (u[i] !== s)
        return u[i] = s, !0;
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
    const s = Math.max(this.data.run[i].level, ...this.data.levels[i].map((u) => u + 1));
    return De.map((u) => u.number).filter((u) => u <= s);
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
    return De.find((s) => s.number === this.data.run[i].level);
  }
  /** Tasokierroksen seuraava läpäisemätön riffi, tai null kun kaikki kolme on läpäisty. */
  currentRiff(i) {
    const s = this.data.run[i];
    return this.level(i).riffs.find((u) => !s.passed.includes(u.id)) ?? null;
  }
  /** Aloittaa tason alusta (uusi kierros). Läpäistyt tasot säilyvät. */
  startLevel(i, s) {
    za(s) && this.change((u) => (u.run[i] = { level: s, passed: [] }, !0));
  }
  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(i, s) {
    return this.change((u) => {
      if (i.riff === hi.id)
        return u.tutorialDone = !0, { levelComplete: !1, firstPass: !1, firstStar: !1, newBest: !1 };
      const { input: d } = i, h = i.passed === !0, p = u.stats[d], v = p[i.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, k = h && !i.hint, E = h && (v.passed ?? 0) === 0, _ = k && v.solo === 0, S = v.best !== void 0 && i.wrong < v.best, M = v.best === void 0 ? i.wrong : Math.min(v.best, i.wrong);
      p[i.riff] = {
        ...v,
        done: v.done + 1,
        passed: (v.passed ?? 0) + (h ? 1 : 0),
        solo: v.solo + (k ? 1 : 0),
        lastAt: i.at,
        best: M
      }, u.results = [...u.results, { ...i, level: i.level ?? rf(i.riff)?.number }].slice(-300);
      let L = !1;
      const O = u.run[d], T = De.find((C) => C.number === O.level);
      return h && T.riffs.some((C) => C.id === i.riff) && !O.passed.includes(i.riff) && (O.passed = T.riffs.map((C) => C.id).filter((C) => C === i.riff || O.passed.includes(C)), O.passed.length === T.riffs.length && (L = !0, u.levels[d].includes(T.number) || (u.levels[d] = [...u.levels[d], T.number].sort((C, H) => C - H)))), { levelComplete: L, firstPass: E, firstStar: _, newBest: S };
    }, s);
  }
  practiceSnapshot(i = this.currentPractice()) {
    if (!this.storage || this.practiceInMemory) return { value: this.practiceFields, migrate: !1, writable: !1 };
    try {
      if (i !== null) {
        const d = wr(i);
        return d?.version !== 1 ? { value: {}, migrate: !1, writable: !1 } : { value: d, migrate: !1, writable: !0 };
      }
      const s = wr(this.storage.getItem(qn)), u = s?.version === 1 ? pi(s.practice) : null;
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
    this.practiceFields = i, this.data.practice = jf(i), this.practiceListeners.forEach((s) => s());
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
  changePractice(i, s = !1) {
    let u = !1;
    const d = (h, p) => {
      const v = this.practiceSnapshot(h), k = { ...v.value }, E = i(k);
      if (!v.migrate && (s || !E)) {
        this.showPractice(k);
        return;
      }
      let _;
      if (v.writable && this.storage)
        try {
          _ = JSON.stringify(Ra({ marked: {}, heard: {}, last: null, ...k, version: 1 }, p)), this.storage.setItem(Rn, _), u = v.migrate;
        } catch {
          _ = void 0, this.warnPractice();
        }
      else
        this.warnPractice();
      return this.showPractice(k), _;
    };
    if (!this.ordered || !this.storage || this.practiceInMemory) {
      d(this.currentPractice()), u && this.removeEmbeddedPractice();
      return;
    }
    return La(Rn, () => this.currentPractice(), d, this.locks).then(() => {
      if (u) return this.removeEmbeddedPractice();
    }).catch(() => this.warnPractice());
  }
  // ---- oikean kitaran riffiharjoitus ----
  /** Itse kuitattu (true) tai kuittaus poistettu (false). */
  setMarked(i, s, u = Date.now()) {
    gi(i) && this.changePractice((d) => {
      const h = { ...pi(d.marked) };
      return (s ? fn(h[i]) : !Object.hasOwn(h, i)) ? !1 : (s ? h[i] = u : delete h[i], d.marked = h, !0);
    });
  }
  /** Mikrofoni kuuli koko riffin oikeassa järjestyksessä. */
  addHeard(i) {
    gi(i) && this.changePractice((s) => {
      const u = pi(s.heard), d = u?.[i];
      return s.heard = { ...u, [i]: (fn(d) ? d : 0) + 1 }, !0;
    });
  }
  setPracticeLast(i, s) {
    gi(i) && this.changePractice((u) => {
      const d = pi(u.last);
      return d?.riff === i && d.step === s ? !1 : (u.last = { ...d, riff: i, step: s }, !0);
    });
  }
}
function Gc() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
function Nm({ store: o }) {
  const [i] = ie.useState(() => new vp(new tf(), o));
  return ie.useEffect(() => () => {
    i.dispose();
  }, [i]), /* @__PURE__ */ c.jsx(Qp, { game: i });
}
function Tm({ store: o }) {
  const [i] = ie.useState(() => {
    const s = new tf();
    return new rm(s, new em(s, o), o);
  });
  return ie.useEffect(() => (i.refreshProgress(), o.subscribePractice(i.refreshProgress)), [i, o]), ie.useEffect(() => () => {
    i.dispose();
  }, [i]), /* @__PURE__ */ c.jsx(ym, { practice: i });
}
function Mm({ mode: o }) {
  const [i] = ie.useState(() => new _m(Gc(), navigator.locks));
  ie.useEffect(() => {
    document.title = Fp(o);
  }, [o]), ie.useEffect(() => {
    const u = Gc();
    if (!u) return;
    const d = (p) => {
      p.storageArea !== u || ![Rn, qn, null].includes(p.key) || i.refreshPractice(p.key === null || p.key === Rn && p.newValue === null);
    }, h = (p) => {
      p.persisted && i.refreshPractice();
    };
    return window.addEventListener("storage", d), window.addEventListener("pageshow", h), () => {
      window.removeEventListener("storage", d), window.removeEventListener("pageshow", h);
    };
  }, [i]);
  const s = ie.useSyncExternalStore(i.subscribePractice, i.getWarning);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    s && /* @__PURE__ */ c.jsx("p", { role: "status", className: "riff-help", children: s }),
    o === "harjoitus" ? /* @__PURE__ */ c.jsx(Tm, { store: i }) : o === "peli" ? /* @__PURE__ */ c.jsx(Nm, { store: i }) : /* @__PURE__ */ c.jsx(km, { store: i })
  ] });
}
window.addEventListener("pagehide", () => rp());
const Qc = document.getElementById("riffikaiku");
Qc && Th.createRoot(Qc).render(/* @__PURE__ */ c.jsx(ie.StrictMode, { children: /* @__PURE__ */ c.jsx(Mm, { mode: Op(location.search) }) }));
//# sourceMappingURL=app.js.map
